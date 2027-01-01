// vendor/astra-photoshell-2026-11-14_2116/src/profiles.mjs
(function(root) {
  "use strict";
  function profilesFromMasks(masks, dimensions, review, opts = {}) {
    const { width: W, height: H } = dimensions;
    const samples = opts.samples ?? 155, threshold = opts.threshold ?? 100;
    if (!Number.isInteger(samples) || samples < 9 || samples > 1025) throw Error("Invalid profile sample count.");
    function band(mask, byRow, n, axisLow, axisHigh, reverse = false, fallback = null) {
      const { w, h, a } = mask || {};
      if (!Number.isInteger(w) || !Number.isInteger(h) || w < 3 || h < 3 || !a || a.length !== w * h) throw Error("Missing or malformed registered mask.");
      const outer = byRow ? h : w, inner = byRow ? w : h, out = [];
      for (let i = 0; i < n; i++) {
        const pos = Math.round(i * (outer - 1) / (n - 1));
        let first = -1, last = -1;
        for (let j = 0; j < inner; j++) {
          const k = byRow ? pos * w + j : j * w + pos;
          if (a[k] >= threshold) {
            if (first < 0) first = j;
            last = j;
          }
        }
        if (first < 0) {
          out.push(null);
          continue;
        }
        const unit = (axisHigh - axisLow) / (inner - 1);
        out.push([axisLow + unit * (reverse ? inner - 1 - last : first), axisLow + unit * (reverse ? inner - 1 - first : last)]);
      }
      if (fallback) return out.map((pair, i) => pair ?? fallback[i]);
      const known = out.map((v, i) => v ? i : -1).filter((i) => i >= 0);
      if (known.length < n * 0.72) throw Error("Insufficient foreground coverage; check the view registration.");
      for (let i = 0; i < n; i++) if (!out[i]) {
        let a2 = i - 1, b = i + 1;
        while (a2 >= 0 && !out[a2]) a2--;
        while (b < n && !out[b]) b++;
        if (b - a2 > Math.max(6, 0.08 * n)) throw Error("Mask contains a large empty span; review the cutout.");
        if (a2 < 0) out[i] = out[b].slice();
        else if (b >= n) out[i] = out[a2].slice();
        else out[i] = out[a2].map((v, k) => v + (out[b][k] - v) * (i - a2) / (b - a2));
      }
      return out;
    }
    const top = band(masks.top, true, samples, -W / 2, W / 2);
    const under = masks.bottom ? band(masks.bottom, true, samples, -W / 2, W / 2, false, top) : top;
    const roof = (k) => band(masks[k], false, samples, 0, H, true).map((v) => v[1]);
    return {
      body: dimensions,
      topLeft: top.map((p) => p[0]),
      topRight: top.map((p) => p[1]),
      underLeft: under.map((p) => p[0]),
      underRight: under.map((p) => p[1]),
      roofA: roof("sideA"),
      roofB: roof("sideB"),
      frontRoof: roof("front"),
      rearRoof: roof("rear"),
      ...review,
      parameters: { wall: 1.1, style: "smooth", bottomEnvelopeWeight: masks.bottom ? 0.2 : 0, ...review.parameters }
    };
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { profilesFromMasks };
  else root.RC101ShellProfiles = { profilesFromMasks };
})(globalThis);

// vendor/astra-photoshell-2026-11-14_2116/src/registered-cards.mjs
function basis(q) {
  if (!Array.isArray(q) || q.length !== 4 || q.some((p) => p.length !== 3 || !p.every(Number.isFinite))) throw Error("Missing final card quad.");
  const sub = (a, b) => a.map((v2, i) => v2 - b[i]), dot = (a, b) => a.reduce((s, v2, i) => s + v2 * b[i], 0);
  const u = sub(q[1], q[0]), v = sub(q[3], q[0]), aa = dot(u, u), ab = dot(u, v), bb = dot(v, v), det = aa * bb - ab * ab;
  if (det < 1e-10) throw Error("Degenerate card quad.");
  return { o: q[0], u, v, project: (p) => {
    const d = sub(p, q[0]), a = dot(d, u), b = dot(d, v);
    return [(bb * a - ab * b) / det, (aa * b - ab * a) / det];
  } };
}
function underPoint(q, { u, v }, nose) {
  if (![u, v, nose].every(Number.isFinite) || u < 0 || u > 1 || v < 0 || v > 1) throw Error("Point outside displayed underside.");
  const b = basis(q);
  const p = b.o.map((o, i) => o + u * b.u[i] + (1 - v) * b.v[i]);
  return { x: p[0], y: p[1] - nose };
}
function canonical(src, quad, key, job, withColor = false) {
  const { w, h, a } = src;
  if (!Number.isInteger(w) || !Number.isInteger(h) || w < 2 || h < 2 || a?.length !== w * h) throw Error("Invalid alpha for " + key);
  const { nose, roofZ, P } = job, L = P.carL, W = P.carW, H = P.carH, b = basis(quad);
  const side = key === "side" || key === "side2", plan = key === "top" || key === "under";
  const stride = 241, rows = 157, alpha = new Uint8Array(stride * rows);
  const d = withColor && src.d?.length === w * h * 4 ? new Uint8Array(stride * rows * 4) : null;
  for (let j = 0; j < rows; j++) for (let i = 0; i < stride; i++) {
    const s = i / (stride - 1), t = j / (rows - 1);
    const p = side ? [0, nose + s * L, roofZ - t * H] : plan ? [(s - 0.5) * W, nose + t * L, b.o[2]] : [(s - 0.5) * W, b.o[1], roofZ - t * H];
    const [u, v] = b.project(p);
    if (u >= -1e-7 && u <= 1 + 1e-7 && v >= -1e-7 && v <= 1 + 1e-7) {
      const x = Math.min(w - 1, Math.max(0, Math.floor(w * u))), y = Math.min(h - 1, Math.max(0, Math.floor(h * (1 - v))));
      const to = j * stride + i, from = y * w + x;
      alpha[to] = a[from];
      if (d) {
        for (let c = 0; c < 3; c++) d[4 * to + c] = src.d[4 * from + c];
        d[4 * to + 3] = a[from];
      }
    }
  }
  return { w: stride, h: rows, a: alpha, d };
}
function shelfFromTaps(job, a, b, { id, bottom, source = "caliper", thickness }) {
  if (!Number.isFinite(bottom)) throw Error("Enter shelf Z up from the front rim.");
  const p = underPoint(job.CQ.under, a, job.nose), q = underPoint(job.CQ.under, b, job.nose);
  const width = Math.abs(q.x - p.x), length = Math.abs(q.y - p.y);
  if (Math.min(length, width) <= 0.25) throw Error("Tap opposite corners of the flat.");
  const pad = { id, x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, width, length, bottom, source };
  if (thickness != null) {
    if (!(Number.isFinite(thickness) && thickness > 0)) throw Error("Invalid thickness.");
    pad.thickness = thickness;
  }
  return pad;
}

// vendor/astra-photoshell-2026-11-14_2116/src/auto-review.mjs
var clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
var quantile = (values, f) => {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.round((sorted.length - 1) * f)];
};
var rounded = (v) => Math.round(100 * v) / 100;
function spans(line, minLength = 1) {
  const out = [];
  let start = -1;
  for (let i = 0; i <= line.length; i++) {
    if (i < line.length && line[i]) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      if (i - start >= minLength) out.push([start, i - 1]);
      start = -1;
    }
  }
  return out;
}
function lowerEdge(mask, height) {
  const z = [];
  for (let x = 0; x < mask.w; x++) {
    let y = mask.h - 1;
    while (y >= 0 && mask.a[y * mask.w + x] < 100) y--;
    z.push(y < 0 ? 0 : (1 - y / (mask.h - 1)) * height);
  }
  return z;
}
function findArch(mask, L, H, axle) {
  const { w, h, a, d } = mask, lo = lowerEdge(mask, H);
  const base = quantile(lo.slice(Math.floor(0.28 * w), Math.ceil(0.72 * w)), 0.18);
  const edge = new Float32Array(w * h), verticalGap = Math.max(1, Math.round(h * 9e-3));
  for (let y = verticalGap; y < h - verticalGap; y++) for (let x = 1; x < w - 1; x++) {
    const p = y * w + x, up = p - verticalGap * w, dn = p + verticalGap * w;
    const silhouette = Math.max(0, (a[up] - a[dn]) / 255);
    let contrast = 0;
    if (d && a[up] > 100) {
      const ci = 4 * up, cj = 4 * dn;
      contrast = Math.hypot(d[ci] - d[cj], d[ci + 1] - d[cj + 1], d[ci + 2] - d[cj + 2]);
    }
    edge[p] = Math.max(silhouette, Math.min(1, contrast / 96) * 0.88);
  }
  const angles = Array.from({ length: 23 }, (_, i) => Math.PI * (0.08 + i * 0.84 / 22));
  const curves = [1.65, 2.15, 2.85].map((e) => ({ e, q: angles.map((t) => [Math.cos(t), Math.sqrt(1 - Math.abs(Math.cos(t)) ** e)]) }));
  const px = 75e-4 * L, left = axle === "front" ? 0.12 : 0.61, right = axle === "front" ? 0.38 : 0.89;
  let best = null;
  for (let center = left * L; center <= right * L; center += px)
    for (let radius = 0.066 * L; radius <= 0.176 * L; radius += 9e-3 * L)
      for (let lift = Math.max(2, 0.037 * L); lift <= Math.min(H * 0.69, L * 0.165); lift += Math.max(0.45, H / 50)) {
        if (center - radius < 0.01 * L || center + radius > 0.99 * L || lift / radius < 0.42 || lift / radius > 1.65) continue;
        for (const { e, q } of curves) {
          let edgeSum = 0, edgeHits = 0, matched = 0, air = 0;
          const thirds = [0, 0, 0];
          for (let n = 0; n < q.length; n++) {
            const [ca, sa] = q[n], x = clamp(Math.round((center + radius * ca) * (w - 1) / L), 1, w - 2);
            const z = base + lift * sa, y = clamp(Math.round((1 - z / H) * (h - 1)), 2, h - 3);
            const p = y * w + x;
            const es = Math.max(edge[p], edge[p - w] * 0.87, edge[p + w] * 0.87, edge[p + 1] * 0.82, edge[p - 1] * 0.82);
            const onBoundary = 1 - clamp(Math.abs(lo[x] - z) / Math.max(0.8, H * 0.055), 0, 1);
            edgeSum += es;
            edgeHits += es > 0.32 ? 1 : 0;
            matched += onBoundary;
            if (es > 0.28 || onBoundary > 0.33) thirds[Math.floor(n * 3 / q.length)]++;
            air += a[Math.min(h - 1, y + Math.max(2, Math.round(lift / H * h * 0.22))) * w + x] < 80 ? 1 : 0;
          }
          const N = q.length, balanced = Math.min(...thirds) / 7;
          const colorScore = 0.58 * edgeSum / N + 0.22 * edgeHits / N + 0.2 * Math.min(1, balanced);
          const score = 0.67 * colorScore + 0.27 * matched / N + 0.06 * air / N;
          if (!best || score > best.score) best = { center, radius, lift, base, e, score, edgeHits: edgeHits / N, match: matched / N, balanced, air: air / N };
        }
      }
  if (!best) return null;
  const b = best;
  const foot = (y) => quantile(lo.slice(Math.max(0, Math.round(w * y / L) - 3), Math.min(w, Math.round(w * y / L) + 4)), 0.4);
  const floatingLip = Math.max(foot(b.center - b.radius - 0.016 * L), foot(b.center + b.radius + 0.016 * L)) - base > 0.55 * b.lift;
  const conf = clamp(b.score + 0.1 * b.match - 0.27 * floatingLip, 0, 1);
  return {
    tuple: [b.center - b.radius, b.center + b.radius, b.base + b.lift, b.e].map(rounded),
    confidence: rounded(conf),
    evidence: { bothFeet: !floatingLip, edge: rounded(b.edgeHits), silhouette: rounded(b.match), visibleAir: rounded(b.air), balanced: rounded(b.balanced) },
    base: rounded(base)
  };
}
function archPairs(sides, L, H, items) {
  const result = { sideA: [], sideB: [] };
  for (const axle of ["front", "rear"]) {
    const picks = Object.fromEntries(Object.entries(sides).map(([s, m]) => [s, findArch(m, L, H, axle)]));
    const A = picks.sideA, B = picks.sideB;
    const aligned = A && B && Math.abs((A.tuple[0] + A.tuple[1] - B.tuple[0] - B.tuple[1]) / 2) < 0.085 * L && Math.abs(A.tuple[2] - B.tuple[2]) < Math.max(2, H * 0.16);
    const accepted = {};
    for (const k of ["sideA", "sideB"]) {
      const p = picks[k];
      if (!p) continue;
      const reliable = p.evidence.bothFeet && (p.confidence >= 0.68 || aligned && p.confidence >= 0.42 && p.evidence.edge >= 0.57 && p.evidence.balanced >= 0.57);
      if (reliable) accepted[k] = p;
    }
    if (accepted.sideA && accepted.sideB) {
      const high = A.confidence >= B.confidence ? "sideA" : "sideB", low = high === "sideA" ? "sideB" : "sideA";
      const hi = accepted[high], weaker = accepted[low];
      if (hi.confidence - weaker.confidence > 0.15 && Math.abs(hi.tuple[2] - weaker.tuple[2]) > Math.max(2, 0.25 * hi.tuple[2])) delete accepted[low];
    }
    if (!Object.keys(accepted).length) {
      items.push({ kind: "arch", axle, status: "check", confidence: Math.max(A?.confidence ?? 0, B?.confidence ?? 0), candidates: picks, reason: "Neither flank resolves a supported opening." });
      continue;
    }
    for (const k of ["sideA", "sideB"]) {
      const own = accepted[k], op = accepted[k === "sideA" ? "sideB" : "sideA"];
      const candidate = own ?? op;
      result[k].push(candidate.tuple.slice());
      items.push({
        kind: "arch",
        axle,
        flank: k,
        tuple: candidate.tuple,
        confidence: own ? candidate.confidence : rounded(0.55 * candidate.confidence),
        status: own ? "applied" : "inferred",
        evidence: candidate.evidence
      });
    }
  }
  return result;
}
function rimBase(mask, arches, L, H) {
  const z = lowerEdge(mask, H), n = z.length;
  const trace = Array.from({ length: 81 }, (_, i) => {
    const y = i * L / 80, x = clamp(Math.round(y / L * (n - 1)), 3, n - 4);
    return quantile(z.slice(x - 3, x + 4), 0.25);
  });
  for (const [a, b] of arches) {
    const l = clamp(Math.floor(a / L * 80) - 1, 0, 79), r = clamp(Math.ceil(b / L * 80) + 1, 1, 80);
    for (let i = l + 1; i < r; i++) trace[i] = trace[l] + (trace[r] - trace[l]) * (i - l) / (r - l);
  }
  return trace.map(rounded);
}
function hue(rgb, i) {
  const r = rgb[i], g = rgb[i + 1], b = rgb[i + 2], v = Math.max(r, g, b), m = Math.min(r, g, b), delta = v - m;
  if (delta < 27 || v < 48 || delta / (v || 1) < 0.24) return -1;
  let u = v === r ? (g - b) / delta : v === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return (Math.round(u * 3) + 18) % 18;
}
function ornaments(top, ends, sides, items) {
  const groupsAt = (m2, level) => {
    const row = Math.round((1 - level) * (m2.h - 1));
    return spans(m2.a.slice(row * m2.w, (row + 1) * m2.w).map((v) => v > 100 ? 1 : 0), 3);
  };
  const candidates = ends.map((m2) => {
    const groups2 = groupsAt(m2, 0.84);
    const widths = groups2.map(([a, b]) => (b - a + 1) / m2.w);
    return { m: m2, groups: groups2, split: groups2.length >= 2 && widths.reduce((a, b) => a + b, 0) < 0.6 && Math.max(...widths) < 0.36 };
  });
  const split = candidates.filter((c) => c.split).sort((a, b) => b.groups.length - a.groups.length);
  if (!split.length) {
    if (candidates.some(({ m: m2, groups: groups2 }) => groups2.length === 1 && (groups2[0][1] - groups2[0][0]) / m2.w < 0.14))
      items.push({ kind: "ornament", status: "check", confidence: 0.3, action: "inspect-top-and-end", reason: "A narrow tip is visible in one end. Its plan position is uncertain." });
    return null;
  }
  const { m, groups } = split[0], base = 0.59;
  const cap = { baseFraction: base, lobes: [], confidence: 0 };
  const flanks = Object.values(sides);
  for (const [left, right] of groups) {
    const center = (left + right) / 2 / (m.w - 1), half = (right - left + 1) / 2 / m.w;
    const hues = new Uint32Array(18);
    if (m.d) for (let y = 0; y < 0.23 * m.h; y++) for (let x = left; x <= right; x++) {
      const i = y * m.w + x;
      if (m.a[i] > 120) {
        const h = hue(m.d, 4 * i);
        if (h >= 0) hues[h]++;
      }
    }
    const most = Math.max(...hues);
    const match = (d, i) => {
      const h = d ? hue(d, 4 * i) : -1;
      return h >= 0 && most > 0 && hues[h] >= most * 0.32;
    };
    const edge = flanks.map((s) => {
      const line = [], bottoms = [];
      for (let x = 0; x < s.w; x++) {
        let topRow = 0;
        while (topRow < s.h && s.a[topRow * s.w + x] < 100) topRow++;
        let height = base, low = base;
        for (let y = topRow; y < Math.min(s.h * 0.41, topRow + 0.1 * s.h); y++) {
          const i = y * s.w + x;
          if (s.a[i] > 100 && match(s.d, i)) {
            height = 1 - y / (s.h - 1);
            let last = y, gaps = 0;
            for (let k = y + 1; k < s.h * (1 - base + 0.06); k++) {
              const n = k * s.w + x;
              if (s.a[n] > 100 && match(s.d, n)) {
                last = k;
                gaps = 0;
              } else if (++gaps > 2) break;
            }
            low = 1 - last / (s.h - 1);
            break;
          }
        }
        line.push(height);
        bottoms.push(low);
      }
      return { line, bottoms };
    });
    const trace = [], bottom = [], active = [], lateral = [];
    for (let j = 0; j < top.h; j++) {
      const k = Math.round(j * (flanks[0].w - 1) / (top.h - 1));
      const best = edge.reduce((a, b) => a.line[k] >= b.line[k] ? a : b);
      const upper = best.line[k];
      bottom.push(best.bottoms[k]);
      let hits = 0, sum = 0;
      for (let x = Math.max(0, Math.floor((center - half - 0.065) * top.w)); x < Math.min(top.w, (center + half + 0.065) * top.w); x++) {
        const i = j * top.w + x;
        if (top.a[i] > 100 && match(top.d, i)) {
          hits++;
          sum += x / (top.w - 1);
        }
      }
      const seen = hits >= Math.max(2, half * top.w * 0.12) && upper > base + 0.055;
      active.push(seen);
      lateral.push(seen ? sum / hits : center);
      trace.push(seen ? upper : base);
    }
    for (const [a, b] of spans(active.map((v) => !v))) if (a > 0 && b + 1 < active.length && b - a < 0.045 * top.h) {
      for (let j = a; j <= b; j++) {
        active[j] = true;
        trace[j] = Math.min(trace[a - 1], trace[b + 1]);
      }
    }
    const runs = spans(active, Math.max(3, Math.round(0.04 * top.h)));
    for (const [a, b] of runs) {
      if (Math.max(...trace.slice(a, b + 1)) < 0.77) continue;
      const centers = lateral.slice(a, b + 1);
      const h = trace.slice(a, b + 1), low = bottom.slice(a, b + 1), third = Math.max(2, Math.round(h.length / 3));
      const tipAtFront = quantile(h.slice(0, third), 0.7) >= quantile(h.slice(-third), 0.7);
      const tipZ = quantile(h, 0.9), footZ = quantile(low, 0.2);
      cap.lobes.push({
        kind: "spike",
        x: (2 * center + quantile(centers, 0.5)) / 3,
        radius: Math.min(0.2, half * 1.35),
        y0: a / (top.h - 1),
        y1: b / (top.h - 1),
        tipAtFront,
        tipZ,
        footZ
      });
    }
  }
  const ridge = [], ridgeActive = [];
  for (let j = 0; j < top.h; j++) {
    const y = j / (top.h - 1);
    const high = [];
    for (const side of flanks) {
      const x = Math.round(y * (side.w - 1));
      let r = 0;
      while (r < side.h && side.a[r * side.w + x] < 110) r++;
      const hgt = 1 - r / (side.h - 1), i = Math.min(side.h - 1, r + 2) * side.w + x;
      if (side.d && hgt > base + 0.025) {
        const h = hue(side.d, 4 * i);
        if (h >= 0) high.push({ h, hgt });
      }
    }
    const ok = high.filter(({ h }) => {
      let overlap = 0;
      for (let x = Math.round(0.43 * top.w); top.d && x <= 0.57 * top.w; x++) {
        const i = j * top.w + x, v = hue(top.d, 4 * i);
        if (top.a[i] > 110 && v >= 0 && Math.min(Math.abs(v - h), 18 - Math.abs(v - h)) <= 1) overlap++;
      }
      return overlap > top.w * 0.024;
    });
    const covered = cap.lobes.some((l) => Math.abs(l.x - 0.5) < 0.18 && y >= l.y0 - 0.012 && y <= l.y1 + 0.012);
    ridgeActive.push(ok.length > 0 && !covered);
    ridge.push(ok.length ? Math.min(0.89, Math.max(...ok.map((o) => o.hgt))) : base);
  }
  for (const [a, b] of spans(ridgeActive, Math.max(4, Math.round(0.05 * top.h)))) {
    const heights = ridge.slice(a, b + 1).map((v, i, arr) => quantile(arr.slice(Math.max(0, i - 2), Math.min(arr.length, i + 3)), 0.5));
    cap.lobes.push({ kind: "ridge", x: 0.5, radius: 0.105, y0: a / (top.h - 1), y1: b / (top.h - 1), heights, bottoms: heights.map(() => base - 0.04) });
  }
  const centerBands = groups.map(([a, b]) => [rounded(a / (m.w - 1)), rounded(b / (m.w - 1))]);
  const confidence = rounded(Math.min(0.82, 0.35 + 0.1 * split.length + 0.08 * Math.min(groups.length, cap.lobes.length)));
  const hasLocation = cap.lobes.length > 0;
  items.push({
    kind: "ornament",
    status: "check",
    confidence,
    detectedEndLobes: groups.length,
    localizedLobes: cap.lobes.length,
    endBands: centerBands,
    action: hasLocation ? "confirm-or-remove-cap" : "inspect-top-and-end",
    reason: "Confirm narrow features using the top and angled photos. Side silhouettes can hide the bases and overhangs."
  });
  cap.confidence = confidence;
  return hasLocation ? cap : null;
}
function separateBackdrop(raw) {
  const { w, h, d } = raw;
  if (!d || d.length !== 4 * w * h) return null;
  const border = [];
  for (let y = 0; y < h; y += Math.max(1, Math.floor(h / 55))) for (const x of [0, w - 1]) border.push(4 * (y * w + x));
  for (let x = 0; x < w; x += Math.max(1, Math.floor(w / 55))) for (const y of [0, h - 1]) border.push(4 * (y * w + x));
  const median = [0, 1, 2].map((k) => quantile(border.map((i) => d[i + k]), 0.5));
  const distance = (i) => Math.hypot(...median.map((v, k) => v - d[i + k]));
  const spread = quantile(border.map(distance), 0.8);
  if (spread > 76) return null;
  const cut = Math.max(30, spread * 1.8 + 12), a = new Uint8Array(w * h);
  for (let i = 0; i < a.length; i++) if (distance(4 * i) > cut) a[i] = 255;
  return { ...raw, a };
}
function rimFromCard(raw, quad, top, job, items) {
  if (!raw || !quad) {
    items.push({ kind: "underRim", status: "check", confidence: 0, reason: "Straight underside missing." });
    return null;
  }
  const { w, h } = raw;
  let a = raw.a, source = "alpha";
  if (!a || a.length !== w * h) throw Error("Invalid underside alpha.");
  let fg = 0;
  for (const v of a) if (v > 100) fg++;
  let fraction = fg / a.length;
  if (fraction > 0.985) {
    const extracted = separateBackdrop(raw);
    if (extracted) {
      raw = extracted;
      a = raw.a;
      source = "border-colour";
      fg = 0;
      for (const v of a) if (v > 100) fg++;
      fraction = fg / a.length;
    }
  }
  if (fraction > 0.985 || fraction < 0.09) {
    items.push({ kind: "underRim", status: "check", confidence: 0.1, reason: "Underside cutout is opaque or mostly empty." });
    return null;
  }
  const c = canonical(raw, quad, "under", job);
  let valid = 0, similar = 0;
  for (let y = 2; y < c.h - 2; y++) {
    const span = (im) => {
      const xs = [];
      for (let x = 0; x < im.w; x++) if (im.a[y * im.w + x] > 100) xs.push(x);
      return xs.length >= 4 ? [xs[0], xs.at(-1)] : null;
    };
    const u = span(c), t = span(top);
    if (!u || !t) continue;
    valid++;
    if (Math.abs((u[1] + u[0] - t[1] - t[0]) / (2 * c.w)) < 0.16 && Math.abs((u[1] - u[0] - t[1] + t[0]) / c.w) < 0.33) similar++;
  }
  const agreement = similar / Math.max(1, valid), coverage = valid / (c.h - 4);
  const confidence = rounded(coverage * agreement);
  if (coverage < 0.65 || agreement < 0.68) {
    items.push({ kind: "underRim", status: "check", confidence, reason: "Underside footprint disagrees with the registered plan." });
    return null;
  }
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const runs = spans(a.subarray(y * w, (y + 1) * w).map((v) => v > 100 ? 1 : 0), Math.max(2, Math.round(9e-3 * w)));
    if (runs.length) out.fill(255, y * w + runs[0][0], y * w + runs.at(-1)[1] + 1);
  }
  items.push({ kind: "underRim", status: "applied", source, confidence, agreement: rounded(agreement), coverage: rounded(coverage) });
  return { w, h, a: out };
}
function autoReview(job) {
  const { P, CQ, alphas } = job;
  if (!P || ![P.carL, P.carW, P.carH].every((v) => Number.isFinite(v) && v > 0)) throw Error("Missing positive shell dimensions.");
  const items = [], sides = {}, ends = [];
  const get = (k) => job.images?.[k] ?? alphas[k];
  for (const k of ["side", "side2", "front", "rear"]) {
    const raw = get(k);
    if (!raw) continue;
    const m = canonical(raw, CQ[k], k, job, true);
    if (k === "front" || k === "rear") ends.push(m);
    else {
      const flank = job.flanks?.[k] ?? (k === "side" ? "right" : "left");
      if (!["left", "right"].includes(flank)) throw Error("Invalid flank.");
      const key = flank === "right" ? "sideB" : "sideA";
      if (sides[key]) throw Error("Duplicate flank.");
      sides[key] = m;
    }
  }
  if (!get("top") || !Object.keys(sides).length || !ends.length) throw Error("Need top, one side and one end.");
  const top = canonical(get("top"), CQ.top, "top", job, true), arches = archPairs(sides, P.carL, P.carH, items);
  const roofConstraint = ornaments(top, ends, sides, items);
  const underRim = rimFromCard(get("under"), CQ.under, top, job, items);
  const rimBaseA = rimBase(sides.sideA ?? sides.sideB, arches.sideA, P.carL, P.carH);
  const rimBaseB = rimBase(sides.sideB ?? sides.sideA, arches.sideB, P.carL, P.carH);
  return { arches, rimBaseA, rimBaseB, roofConstraint, underRim, items, parameters: { style: "smooth", wall: 1.1, photoFairing: true, ...job.review?.parameters } };
}

// vendor/astra-photoshell-2026-11-14_2116/src/fitlab-client.mjs
function photoShellClient({
  manifoldURL,
  workerURL = new URL("./photo-shell.worker.mjs", import.meta.url),
  makeWorker = (url) => new Worker(url, { type: "module" })
}) {
  let worker = null, active = null, seq = 0;
  const stop = (reason) => {
    if (worker) {
      worker.terminate();
      worker = null;
    }
    const old = active;
    active = null;
    if (old) old.reject(reason);
  };
  const cancel = () => stop(new DOMException("Photo-shell build cancelled", "AbortError"));
  function build(job) {
    if (active) cancel();
    return new Promise((resolve, reject) => {
      try {
        if (!worker) {
          const w = makeWorker(workerURL);
          worker = w;
          w.onmessage = ({ data }) => {
            if (w !== worker || data.id !== active?.id) return;
            const pending = active;
            active = null;
            if (data.ok) pending.resolve(data);
            else pending.reject(new Error(data.error));
          };
          w.onerror = (e) => {
            if (w === worker) stop(new Error(e.message || "Photo-shell worker could not run."));
          };
          w.onmessageerror = () => {
            if (w === worker) stop(new Error("Photo-shell reply could not be decoded."));
          };
        }
        const id = ++seq;
        active = { id, reject, resolve };
        worker.postMessage({ id, manifoldURL, job });
      } catch (error) {
        stop(error);
        reject(error);
      }
    });
  }
  return { build, cancel, dispose: cancel };
}
function shellGeometry(THREE, out, { nose, roofZ }) {
  if (![nose, roofZ, out.roofLocal].every(Number.isFinite)) throw Error("Invalid shell datum.");
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(out.positions.slice(), 3));
  geometry.setIndex(new THREE.BufferAttribute(out.indices, 1));
  if (out.colors) geometry.setAttribute("color", new THREE.BufferAttribute(out.colors, 3));
  geometry.computeVertexNormals();
  geometry.translate(0, nose, roofZ - out.roofLocal);
  geometry.computeBoundingBox();
  return geometry;
}
function shellPrintBuffers(geometry, { offset, postY, postZ, pitchDeg, orientation = "up" }) {
  if (![...offset, postY, postZ, pitchDeg].every(Number.isFinite) || offset.length !== 3) throw Error("Invalid print pose.");
  if (!["up", "down"].includes(orientation)) throw Error("Unknown print orientation.");
  const p = geometry.getAttribute("position"), ix = geometry.getIndex();
  const vertices = new Float32Array(3 * p.count), faces = new Uint32Array(ix.array);
  const radians = pitchDeg * Math.PI / 180, cos = Math.cos(radians), sin = Math.sin(radians), sign = orientation === "down" ? -1 : 1;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + offset[0], y = p.getY(i) + offset[1] - postY, z = p.getZ(i) + offset[2] - postZ;
    vertices[3 * i] = sign * x;
    vertices[3 * i + 1] = postY + cos * y - sin * z;
    vertices[3 * i + 2] = sign * (postZ + sin * y + cos * z);
  }
  return [vertices, faces];
}
function shellModelEntry(soup, out) {
  if (!out.colors) return soup;
  if (soup.length !== out.indices.length * 3 || out.colors.length !== out.positions.length) throw Error("Photo colours do not match shell.");
  const col = new Float32Array(soup.length);
  for (let i = 0; i < out.indices.length; i++) {
    const at = 3 * out.indices[i];
    for (let k = 0; k < 3; k++) col[3 * i + k] = out.colors[at + k];
  }
  return { pos: soup, col };
}

// vendor/astra-photoshell-2026-11-14_2116/src/fitlab-snapshot.mjs
function boundedImage(raw) {
  const { w, h, a, d } = raw, scale = Math.min(1, 640 / Math.max(w, h));
  if (scale === 1) return { w, h, a, d };
  const width = Math.max(2, Math.round(w * scale)), height = Math.max(2, Math.round(h * scale));
  const alpha = new Uint8Array(width * height), rgba = d ? new Uint8Array(4 * width * height) : null;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const src = Math.min(h - 1, Math.floor((y + 0.5) * h / height)) * w + Math.min(w - 1, Math.floor((x + 0.5) * w / width));
    const dst = y * width + x;
    alpha[dst] = a[src];
    if (rgba) rgba.set(d.subarray(4 * src, 4 * src + 4), 4 * dst);
  }
  return { w: width, h: height, a: alpha, d: rgba };
}
function scaleDepthReview(options, scales) {
  const ref = structuredClone(options);
  const coord = (p, [sx, sy]) => [(p[0] + 0.5) * sx - 0.5, (p[1] + 0.5) * sy - 0.5];
  for (const [i, key] of ["planQuad", "angleQuad"].entries()) if (ref[key]) ref[key] = ref[key].map((p) => coord(p, scales[i]));
  for (const mark of ref.labels ?? []) for (const k of ["tip", "root"]) if (mark[k]) mark[k] = mark[k].map((p, i) => coord(p, scales[i]));
  if (ref.cameras) ref.cameras = ref.cameras.map((P, i) => {
    const [sx, sy] = scales[i];
    return Array.from(P, (v, j) => j < 4 ? sx * v + (sx - 1) * P[8 + j] / 2 : j < 8 ? sy * v + (sy - 1) * P[4 + j] / 2 : v);
  });
  if (ref.rimCameras) for (const [i, c] of ref.rimCameras.entries()) {
    const scale = scales[i];
    c.uv = c.uv.map((p) => coord(p, scale));
    c.check.uv = coord(c.check.uv, scale);
    [c.cx, c.cy] = coord([c.cx, c.cy], scale);
    c.fx *= scale[0];
    c.fy *= scale[1];
  }
  return ref;
}
async function snapshotCards({ CARDS, CQ, P, G, alphaOf, review, flanks, underRim, auto = false, angleRef = null, depthReview = null }) {
  const { carL, carW, carH } = P;
  const job = { P: { carL, carW, carH }, nose: G.nose, roofZ: G.car.hi[2], CQ: {}, alphas: {}, review: structuredClone(review), flanks: { ...flanks } };
  job.angleRef = angleRef ?? CARDS.underAngle?.id ?? null;
  const keys = ["side", "side2", "front", "rear", "top"].filter((k) => CARDS[k]);
  const useUnder = auto && !!CARDS.under?.url && !!CQ.under;
  const quads = keys.concat(underRim || useUnder ? ["under"] : []);
  for (const k of quads) {
    if (!CQ[k]) throw Error("Missing final quad: " + k);
    job.CQ[k] = CQ[k].map((p) => p.slice());
  }
  const readKeys = useUnder ? [...keys, "under"] : keys;
  const urls = readKeys.map((k) => CARDS[k].url), angleURL = CARDS.underAngle?.url, reviewCopy = depthReview ? structuredClone(depthReview) : null;
  let planScale = [1, 1];
  if (underRim) job.alphas.under = { w: underRim.w, h: underRim.h, a: underRim.a.slice() };
  if (auto) job.images = {};
  const read = async (k, i) => {
    const decoded = await alphaOf(urls[i]);
    const { a, w, h, d } = auto ? boundedImage(decoded) : decoded;
    if (k === "under") planScale = [w / decoded.w, h / decoded.h];
    if (k !== "under") job.alphas[k] = { w, h, a };
    if (auto) job.images[k] = { a, w, h, d };
  };
  if (auto) {
    for (let i = 0; i < readKeys.length; i++) await read(readKeys[i], i);
  } else await Promise.all(readKeys.map(read));
  if (auto && angleURL) {
    const raw = await alphaOf(angleURL);
    job.images.underAngle = boundedImage(raw);
    if (reviewCopy) {
      const im = job.images.underAngle;
      job.depthReview = scaleDepthReview(reviewCopy, [planScale, [im.w / raw.w, im.h / raw.h]]);
    }
  }
  return job;
}

// vendor/astra-photoshell-2026-11-14_2116/src/check-fixture.mjs
function checkFixture(observed, reference) {
  const s = observed.stats;
  if (!s || !Number.isFinite(s.volume) || Math.abs(s.volume - reference.volume) > reference.volume * 5e-3)
    throw Error("Fixture volume outside \xB10.5%");
  for (const side of ["min", "max"]) for (let i = 0; i < 3; i++) {
    const v = s.bounds?.[side]?.[i];
    if (!Number.isFinite(v) || Math.abs(v - reference.bounds[side][i]) > 0.08) throw Error("Fixture local bounds outside 0.08 mm");
  }
  if (observed.features?.length !== reference.features || observed.roofLocal !== reference.roofLocal)
    throw Error("Unexpected feature count or local roof datum");
}
export {
  autoReview,
  checkFixture,
  photoShellClient,
  shelfFromTaps,
  shellGeometry,
  shellModelEntry,
  shellPrintBuffers,
  snapshotCards,
  underPoint
};
