# Fit Lab

Design, fit and print bodies, mounts and parts for tiny 1:64 RC trucks, right in your browser. It works on a phone, and you don't need an account.

**Open it: https://rc101fitlab.github.io/Fitlab/**

What you can do with it:

- **Make a canopy from photos** of a toy car (Fit Lab cuts the car out and builds a 3D shell from it).
- **Kitbash a body** from a shelf of parts, and grow arms that reach out with shapes on them.
- **Shape your own piece** in the 3D Studio: slice it, bend it, twist it.
- **Make the mounts** that hold any body on the truck, checked against the real chassis so nothing hits.
- **See it on the real truck** (Real view) before you print, and take the builds apart.
- **Print**: Print Prep lays the parts out, adds supports and saves files your slicer (and MakerWorld) accepts.

Stuck? Tap **?** for the guide and the **🧭 How do I…** guides, or tap **WICk** (the little glowing head on the right). She walks you through it on the real buttons.

Everything you make, and every photo you add, stays in your own browser on your device: Fit Lab doesn't upload it anywhere.

## What's in this repository

This is the published app, exactly as it runs:

| Path | What |
|---|---|
| `index.html` | the whole app (one page) |
| `help/` | the user guide and the how-to guides |
| `blob/`, `orbits/`, `models/`, `projects/`, `kp/`, `assets/`, `ps/`, `pp/`, `tt/`, `fig/`, `ort/`, `env/` | the parts, example builds, turntable videos, the cut-out model and the engines it loads |
| `wick/` | a pinned copy of WICk's everyday form from [Rules Engine](https://rc101fitlab.github.io/Rules-Engine-/) (used when Rules Engine's own copy can't be reached) |
| `VERSIONS.md` | every release, with a link to play that exact version |

## Credits

Fit Lab is made by Jason (RC101), with Astra (3D models, the kitbash packs and the blue canopy) and Claude (the app). WICk comes from Rules Engine.

Open-source parts it uses, each under its own licence: three.js (MIT), manifold-3d (Apache-2.0), onnxruntime-web (MIT), fflate (MIT), OpenCV.js (Apache-2.0), the U²-Net cut-out model (Apache-2.0).
