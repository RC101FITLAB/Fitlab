# RC101 Fit Lab: user guide

Design bodies, canopies and mounts for the RC101 truck, see them on the real truck, and print them. Everything you make stays in your project.

## Getting around
- **Bottom bar:** 🛠 **Build** (make things), 👀 **Preview** (look at them), 🖨 **Print** (get the files). The row above it picks *how*.
- **In Preview that row is everything:** 🎞 **Real view** / 🧊 **3D view** choose the picture; 🎨 **Texture**, 👁 **Show** and ⚙ **Simulate** open their settings under it (outlined when open).
- **Button rows always stay on one line and fit the screen** (header, the view buttons on the picture, the rows at the bottom). On a narrow phone they tighten up; if that's still not enough, buttons show just their icon (for example 👁 for Show, ⇄ for Tire sizes, 💾 for Save).
- **Header:**
  - ☰: projects and examples.
  - The project name: tap to rename or open another project.
  - 💾 **Save**: saves the project.
  - ↩ **Back**: goes back through the places you visited.
  - ⚙: settings.
  - ⇄ **Tire sizes**: the same view with the other tires.
  - ⏸ / ⟳: stops or starts the turntable.
  - **?**: this guide. Its two tabs: **📖 What everything does** (this page) and **🧭 How do I…**: step-by-step guides for the main jobs (mounts for a body, canopy from photos, kitbash with long arms, your own shape sliced/bent/twisted, a clip-on piece, printing, the real truck, saving). Type what you want to do in its search line to jump to the right guide. At the bottom of this page, **🐢 Slow spots on this phone** lists any moment the page froze for 0.15 s or more and the job that was running, with **📋 Copy for the chat**.
  - **✦ WICk** (the little glowing head with purple hair on the right, over her light emitter): WICk from Rules Engine, visiting. She comes in once the app has settled and parks where she covers no button. She looks at whatever you touch, and the little block of code under her lights up when Fit Lab really works. **Tap her** and say what you want to make: she walks you through it on the real buttons, one step at a time, waiting for each job to finish (**Stop** any time; steps only you can do get a **Done** button). **Look around** shows you the main buttons; **Go home** sends her away (bring her back with **✦ WICk** in the ? header, or **✦ Show me, WICk** under any how-to guide). Drag her anywhere or flick her and she bounces off the edges. Left alone for a while, she naps. Add `?wick=0` to the address to keep her out.
  - **The line just above the bottom buttons is the loading bar for everything** (phone and computer). It is made from Fit Lab's own code: taps make a faint flicker, heavy work (cutting out, loading tools, building solids, Print check) flashes bright, and an open job that is only waiting shows a slow faint pulse. Green = working, amber = reading/loading/saving, red = something went wrong (the message still shows where it always did). Buttons keep their name while they work, and nothing opens or resizes. During heavy work it gets brighter and fires hardest exactly while the work is running (it is drawn separately from the page, so it keeps going even when the page itself is too busy to respond; the photo cut-out's network now runs on its own too, so the whole page keeps moving while a photo is cut out), the 3D view lights up behind the model, and the row you started it from (for example the photo tiles) glows.
  - **The dotted line under the header is Fit Lab's code core:** all of Fit Lab's own code (about 1.8 MB, 78 files) as dots, grouped by part of the app, left to right: **3D view & play** (blue, coarse dots) · **Mounts & arms** (green, dense) · **Kitbash** (amber, staggered) · **Photos to canopy** (sand, short strokes) · **Studio** (violet) · **Print** (copper, layer lines) · **Projects & saving** (teal, fine) · **App frame & help** (steel). Each block is as wide as that part's code. A spot lights only when that code really runs: what you tap, drag or type lights the exact bit of code that handles it (a drag is a steady stream; frames the 3D view draws while you work light too), busy work lights the code doing it, sparks run along the block, and faint lines run to the part of the screen it is updating. While a part of the app does heavy work (cutting out a photo), its block swells and the other blocks make room, then it flows back when the work is done; downloaded bytes (the cut-out model, the first time) drop into it as small light dots. Nothing lights when nothing runs.
  - Behind the header buttons, faint nerve fibres connect the core to them: a tapped header button sends a spark down into the core, and real work (and your taps elsewhere) sends one back up from that part of the code.
- **Settings panels:** 🎨 Texture (colours and finishes), 👁 Show (what is drawn on the picture), ⚙ Simulate (turntable, exploded view, take apart).
  - Texture finishes look like real prints: fine layer lines, contour rings on curved tops, and **Weathered** = black print with brass dry-brush on the edges. Silver silk, Brushed aluminium, Tire rubber and Stringing are gone from the lists (old projects that use them still show them).
- **Take apart:** works on kit vehicles (War Rig, Pole Cat…). Your own canopy and mounts are one piece each, so the panel says so; tap **Chassis only** to take the chassis apart.

## Projects
- 💾 **Save** keeps your work under a name. ☰ opens saved projects and the examples (War Rig, Pole Cat, Ecto-1…).
- **Blue truck by Astra** (☰): Astra's painted blue truck canopy, built from caliper measurements of the real truck, on the twin with stock tires. It shows in the Real view, the 3D view and take-apart; Texture can swap the paint for a print finish. It is a display model; the printable copy is the next project.
- **Blue truck by Astra: printable** (☰): the print version of the same canopy (by BT3, checked by an independent critic): 1.6 mm walls inside, open underneath, and it mounts like the real body, sliding onto the front tongue and screwing in at the back. No printed mounts. It shows blue on the twin. In **Print**, a blue box at the top saves the reviewed files exactly as checked (3MF + STL each). **Print the mount test strip first**: it slides onto the tongue, its post sits on the rear seat and the screw goes in from below. Print the canopy only after the strip fits. Notes from the review: clean the rear screw hole with a 1.5 mm drill; the centre strip under the bed needs its supports; the right-side tire gap may be a little tighter if your kingpins differ; no real slicer run has been done yet.
- A new blank project says "not saved yet" until you save it.
- **Build › Car › ▸ More** has one save: **💾 Save project**. Below it, **Saved mount designs ▸** opens the mounts-only list (Save, New, Open) for reusing mounts in another project.
- **On a phone, Preview keeps the view clear:** the project box under Real view / 3D view shows just the project name. Tap **Save · Open · New ▸** (or the project name at the top) for Save, New, Open and the example projects; **Hide ▴** folds it again.
- **Same name warning:** saving a project or a mount design under a name another one already uses asks first. Tap Save again to replace it, or **Keep both** to save it as "Name (2)".
- **♻ Recently removed:** anything you delete or save over (projects, mount designs) is kept for 30 days. Projects: in ☰ under the saved-projects list. Mount designs: under Mounts › Car › ▸ More › **Saved mount designs ▸**, below "Open a saved design…". Pick one to bring it back (as "Name (restored)" if that name is taken). Kept on this device only.
- **Saved projects stay saved:** if a project ever drops out of ☰ without Delete, the app puts it back by itself and tells you (it keeps a second copy of each project on this device).

## Real view (🎞 Real)
The real truck on the turntable, with your design drawn on it.
- **Drag sideways:** turn the table.
- **Drag up or down:** slide between the side view and the angled view. The in-between views are a rebuilt 3D room, so they're close but not perfect. They load the first time you slide.
- **Pinch or scroll:** zoom from close-up to wide.
- **⇄ Tire sizes:** switch the tire set the truck is filmed on. The app always opens on 40 / 40 tires, unless the project you open has its own tire size. A project you save remembers the tire size you were on, and opens on it.
- **👁 Show › On the picture:** Truck twin (tap to cycle: all, no tires, tires only, off; *no tires* also hides your model's own tires), Overlays, Mounts.
- **👁 Show** starts with a two-line reminder of the gestures. The turntable clip chips, tracked videos and spin speed are folded into **More** at the bottom (the gestures and ⇄ Tire sizes do the same job).
- **Overlays** (ghost chassis, ghost wheels, keep-outs, wireframe) stay off unless you turn them on; the app remembers your choice.
- **3D view:** the chassis twin wears the same photo-real colours as the Real view (board, battery and wires keep their own look). `?twinTex=0` shows the plain-colour twin.
- **Truck hides model** (was "Tires hide model") switches itself: on in the Real view, off in the 3D view. In the Real view the truck itself (tires, frame, battery, gearbox, motor, springs) covers any arm, mount or canopy part that goes behind it.
- The Doof Wagon on the right of the table is now a 3D model with its real paint from videos of the real truck.
- The blue truck on the left of the table now wears Astra's detailed blue canopy (built from caliper measurements of the real truck).
- Both room trucks and the turntable truck now stand on the same photo-real chassis (colours from videos of the real trucks).

## 3D view (🧊 3D)
Your design on a 3D truck. Drag to orbit, pinch to zoom. The buttons on the picture are ⌖ fit, Side / Front / Top / 3D cameras (tap again for the other side), ↶ ↷ undo/redo, and 👁 for what to show.
- The chassis is twin v1.8: the board sits level on the printed board adapter v8.
- **🔋 Battery**: in Build (Photo, Mounts) and the 3D view, **tap the battery** to pick it (it glows), then drag it front/back, or use its strip: slider, ⇅ Flip, ⌂ Home, ✓ Mounts (mounts must clear it; switch to ✗ if your battery sits somewhere else). Tap empty space to let go. A drag that starts on an unpicked battery just moves the view. The 🔋 button in the mount status line picks it too. It rides over the board parts; a canopy or mount squishes it a little or pushes it to the nearest spot that fits, and it springs back when there's room. Mount checks use the battery where it is now. Kept per project on this device. In the 3D view a mouse can still drag it directly; the pill at the bottom right opens the strip there.

## Full screen
- **⛶** on the picture fills the screen. The buttons move next to the picture, so they don't cover it.
- The buttons are ✕ (leave), ⇄ Tire sizes, ⏸/⟳ turntable, 🧊 3D / 🎞 Real, ⌖ (3D only) and Fit/Fill.
- **Fill** zooms the picture to fill the screen. In Fill the buttons sit along the bottom edge.
- Phone **Back** or **Esc** also leaves full screen.

## Build
- **Phone held sideways:** the 3D view sits on the left and the Build sheet on the right, so you can see the truck while you edit.
- **The Build row:** 📷 Photo · 🔩 Mounts · 📦 Kitbash · 🎨 Studio │ 👁 **Show**.
- **The truck twin is on** whenever you enter Build, even if you turned it off in Preview. Leaving Build puts your Preview choice back.
- **👁 Show** (in the row, or the 👁 on the picture) opens a strip of switches over the bottom sheet, never over the model:
  - **Truck twin:** tap to cycle all / no tires / tires only / off.
  - **See-through:** solid or see-through twin.
  - **Overlays, Mounts, Tires, Body, Keep-outs, Car box, Mirror left/right, 📏 Measure:** tap to turn on or off.
  - **Picture visibility / 3D canopy visibility** sliders (Photo and Mounts).
  - **🧱 Plain plastic: see what prints** (once you have a 3D shell): the shell in plain gray with every printed triangle showing, the way Print Prep shows it. The photo paint makes it look smoother than it will print. Tap **🎨 Back to photo paint** to return.
  - ✕, tapping 👁 Show again, or Esc closes it. In the Studio it points to 🛠 Tools (truck, turntable, slices).
- **🔩 Mounts:** design the mount that holds a body on the truck. Tap a coloured dot to pick it, then drag it; the bottom sheet has Car / Grip / Arms / Print.
- **The Build panel (phone):** its top line is one thin status line: **✓ Clear · F 9.4 · R 9.4 mm** (front and rear tip heights), or a ⚠ problem, plus the **🔋** battery chip, **ⓘ** (tap for the notes and problem list; tapping the line does the same) and **▴ / ▾** (raise / lower the panel).
  - **Two positions:** the middle one stops right under the header, so the header buttons and the code core line stay in sight and the 3D view keeps its full size; the top one gives the panel almost the whole screen.
  - **Move it:** drag the handle (the grey bar) or the status line up or down a little, or tap the handle.
- **Only the picked dot moves.** A drag or pinch that starts on any other dot just moves or zooms the view; a quick tap on a dot picks it (the yellow Car position and orange Rear height dots too). If a second finger lands while you drag a dot, the dot goes back and the two fingers zoom. To drag the picked dot, start right on it; a drag that starts even a little beside it moves the view instead. A dot moves exactly as far as your finger does; it never jumps to your finger.
- **Tap a dot → one small toolbar** (in the bottom sheet, never over the model): **🌱 Grow · 🔷 Shape · 🦾 Follow · ⋯**. It works the same in Mounts and Kitbash.
  - Each chip opens one small row; tap the chip again to fold it. **✓** folds the open row first; tap ✓ again to unpick the dot.
  - **🌱 Grow:** **+ Point** adds a point after this dot (on the last dot of a Blank-end arm it grows straight out). **− Point** removes it. **⑂ Branch** starts a new arm on this dot: it shares the dot (no second dot on top), its first dot appears a few mm out, and it moves when you drag the dot. **🗑 Arm** deletes an extra arm.
  - **⚠ Loose bit** shows when a piece has a part that doesn't touch the rest. Tap it for the list.
  - **Tap a dot to Grow, Shape or bend it.** (This tip used to sit in the panel; it lives here now.)
  - **Dot colours:** yellow = car + front height, orange = rear height, teal = front arm, purple = rear tower, orange-red = extra arms.
  - While a dot is picked (or you drag it), the tires turn see-through, so you can see an arm that sits behind a tire in Side view. Put the dot down (✓) and they're solid again. 👁 Show › Tires still hides them completely.
  - In **Grip**, picking a dot brings that end's box (Front or Rear attachment) to the top, outlined for a moment.
  - **Fewer dots:** with nothing picked, only the main dots (yellow Car position, orange Rear height, green wheel-well pads) are full size; arm bend dots are small specks you can still tap.
  - **Many arms?** Once a dot is picked, only that arm's dots stay big; every other dot turns into a small faint speck. Tap one to switch to that arm.
  - **Move the whole canopy up or down:** tap the canopy itself (it says "Canopy: drag it up or down"; the yellow and orange dots grow), then drag it. Front and rear heights move together. Tap a dot, or off the canopy, to put it down.
  - **🧊 3D view:** dots move there too. The picked dot gets three arrows: red = left/right, green = front/back, blue = up/down. Drag an arrow to move the dot only that way, by as much as your finger moves, whatever the camera angle. Drag the dot itself to move it freely. Drag anywhere else (other dots too) to turn the view; pinch to zoom.
  - **See-through or solid body:** 👁 Show › **Body** (◐ see-through, ○ hidden, ● solid). Your choice is remembered on this device.
- **Blank ends (Grip › Type › Blank):** no car feature at all. Only the tongue socket (front) or the screw seat (rear) is printed.
  - Build off it with **🌱 Grow › + Point** (or + Bend in Arms): the arm grows from the socket or seat and ends free at its last dot. With the last dot picked, it grows straight out of the end. Drag the dots and add shapes to make any piece you like.
  - A Blank end has no yellow post / orange fin dot (nothing prints there). The heights are still in Car › Stance (Front / Rear tip height).
  - **Join front + rear** links the two bases with a connecting arm. The Print check still shows what hits the truck.
- **Arms follow your finger (like the Studio):** drag a picked dot on an arm (front arms, rear tower, connecting arms, extra arms, pad arms) and the dots next to it follow, each link keeping its length.
  - **🦾 Follow** (toolbar chip; tap to change): *this dot* (only that dot moves) · 1 · 2 · 3 · all = how many dots on each side follow. Your choice is remembered on this device.
  - Ends fixed to the truck or the car (socket, screw seat, attachments) never move. An extra arm's tip swings along.
  - Dots move only in the view's plane (Right/Left: up-down and front-back, Top: across and front-back, Front: across and up-down). One ↶ undoes a whole drag.
- **Shapes on any arm dot (the Studio's shapes):** pick a dot on an arm, then **🔷 Shape**: ⚪ Ball, ▢ Box, 💊 Capsule, 🛢 Cylinder, 🔺 Cone, ⭕ Ring, ◣ Wedge.
  - The shape sits on the dot and moves with it when you drag the dot (the arm follows).
  - Tap a shape's chip to pick it. Then **Size / Turn / Shift** show three sliders at a time: Width, Length, Height · Turn, Tilt, Lean · Shift across, front-back, up-down. **✕ Remove** deletes it.
  - Shapes become part of that mount piece. They show in red like the arm if they hit something, and they print. A mirrored arm gets a mirrored shape.
  - Pad arms (wheel-well layout) take shapes too: pick a green pad-arm dot. With Sym on, the shape is mirrored to the other side.
- **📷 Photo:** make a canopy from photos.
  - **📋 Paste:** "✓ Use these" sits above the box, so it is on screen after you paste.
  - **Your photo rows** (Flip, ✂ Fix cutout, Remove) sit inside the card under the photo tiles.
  - **Edges** (next to 🛻 Open bed): sharp, a little round or rounder. Change it, then tap 🧊 Build 3D shell.
  - **▸ More** holds the photo log, the project box and the older tools.
  - **✎ All ▾** (next to MEASUREMENTS) opens every measurement inside the card: posts, fins, heights. Edit or type them; **✎ All ▴** closes it.
  - Pasted notes like "Rear post width 4" (= post diameter) and "Post lowest point below bumper 0" are understood.
  - Lines you leave empty in your notes (like "Front post usable grip" with no number) are skipped; they no longer swallow the next line.
  - Notes on one line work too: "Length 75 mm, width 32 mm, height 25 mm", "75 x 32 x 25 mm" or "L 75 W 32 H 25". If nothing is recognised, or a size is impossible, nothing is changed and it tells you.
  - A photo that is only partly downloaded is refused ("the photo file is incomplete"); pick it again from Files.
  - Everything is on **one card**: **1 · Your photos** (six tiles: Side, Front, Top are needed, Other side, Rear, Under help). Tap an empty tile to add that photo; a filled tile shows its cut-out with ✓, and tapping it highlights that photo's row below (Flip, ✂ Fix cutout, Remove). **2 · Measurements**: length × width × height in mm, **📋 Paste** your caliper notes, or **📏 ▾** a saved car. **3 · 3D shell**: **🧊 Build 3D shell**, with **Shape keeps** next to it.
  - **Shape keeps**: what the rough 3D keeps from your photos. *Body + posts* (default), *Car shell only* (cuts the dark stand, legs and adapters under the body), *Everything* (no trimming, windows stay open). Your photos are never changed; switch and build again any time.
  - Photos framed tight on the car now cut out correctly; a small car in a big photo gets a sharper second cut automatically. ✂️ Fix cutout is still there if a cut-out looks wrong.
  - **🛻 Open bed** (under Build 3D shell; off until you tick it): for pickups and dump trucks. A shape from photos puts a flat lid over an open bed; this hollows the bed behind the cab from your side photos (walls and floor 1.6 mm, still one printable piece). The card says how long a bed it found. Untick it and build again to get the closed shape back.
  - If a cut-out grabs something at the edge of the photo (another toy, the turntable box), it now cuts again around the car automatically.
  - Photos on the turntable: the turntable under the car is cut off, also for a black car on the black turntable.
  - **▸ More** opens everything else (photo log, attachment sizes, canopy height and tilt, bumper, older tools). `?photo=old` shows the older layout; `?canopy=app` the older cut-out.
  - If a photo won't load, two buttons appear right under the photo buttons: **📁 Pick the … photo from Files** (usually works: Camera or Download folder) and **↻ Try again**. Your other photos stay. **▸ What went wrong** says which step failed.
- **📦 Kitbash:** build a body from shelf parts.
  - **🎲 Surprise me** builds a whole random vehicle in one tap from the shelf: a car, truck or loco plus engines, armour, spikes, cargo, speakers and more, placed to fit. Every tap is different.
  - The chips under it narrow it down: Anything · Car · Truck · Train (adds towed cars) · War · Show · Clean.
  - **↶ Back** puts back what was there before your last tap. Every piece it adds is a normal Kitbash piece: pick it to move, turn or remove it.
  - Run **Join check** before printing. The older shuffle buttons are under **⚙ Older shuffles**.
  - The mount's arm dots work here too: tap one to pick it (same dot toolbar: 🌱 Grow, 🔷 Shape, 🦾 Follow), then drag it; the arm follows. A dot in front of a body piece moves the dot, not the piece.
  - **🦾 Arms into the body** (one line in the Kitbash sheet; tap it to open): arms that join the body's posts to the spots on the parts made for them.
    - **🦾 Grow arms** grows them now, as violet dots. Drag the dots (the arm follows), tap one for 🔷 Shape or 🌱 Grow (+ Point / − Point). They print with the body, exactly as you left them. **✕ Remove grown arms** takes them away.
    - **Auto arms when printing: On / Off.** On: if you didn't grow arms, the print grows them for you. Off: only what you build prints (straight posts, your own arms and shapes).
    - They grow only from Collar or Fin-slot ends, to parts that have attach spots (most chunky shelf parts). Flat pad, Blank and wheel-well mounts have no posts to grow from.
- **🎨 Studio:** free 3D modelling: arms you drag (the chain follows), shapes, Meld, and tools like bend and twist.
  - On a phone the Studio looks like the rest of Build: the header (☰, project, 💾, ↩, ⚙, Tire sizes, ?) sits between the 3D view and the panel, and your design is framed above the view buttons so they don't cover it.

## Print
- **A photo canopy prints upright** (open side down) unless you switch it to upside down.
- **📂 Save to a folder…** in Print Prep › Save: on a computer you pick the folder; on a phone the share sheet lets you send it to Files or Drive and pick the folder there.
**🖨 Print** lists what can be printed. For each plate you get two files:
1. `1_UPLOAD_FIRST_model_….stl`: upload this to MakerWorld first.
2. `2_UPLOAD_SECOND_print_profile_….3mf`: then add it with "add print profile".

**Print Prep** (v2.9.1, the full-screen print bed) now also has:
- Drag a picked part to move it on the bed. **Arrange on the bed** packs them again.
- **Part › Split into separate pieces** (↶ Undo split), size, turn, mirror, cut, copies.
- **Supports:** tap a support tree to remove it, or tap the underside to add support. The trees are drawn the way the Bambu printer builds them.
- **How many trees / how easy to remove** live in the **Supports** tab (Settings points there). With one part on the plate, the **Part** tab opens on it.
- **▤ Layers:** slide through the print layer by layer (approximate).
- Printer, material, quality and strength in **Plate › Quick setup**. Only the Bambu A1 has a tested MakerWorld profile; other printers get a "Save for any slicer" pack.
- **Pause at a layer**, **variable layer height** (two heights on one plate), **engraved text** (5 mm or bigger prints crisp), per-part **settings boxes**, seam position (v2.8).
- **Plate › Filaments** (AMS, up to 4): add a filament (PLA or PETG, any colour), pick each part's filament in **Part › Filament**, a **support release layer** (e.g. PETG under PLA for smooth undersides; Shape: trees with a 0.1 mm gap, or a solid block), purge per swap (280/140/70) and a swap estimate. Tested on MakerWorld (MM1). Don't rely on a PLA/PETG joint for strength.
- **⇄** in the layer bar: switch everything to another filament from that layer up (only when every part on the plate uses one filament).

## If something looks wrong
- Reload the page; your saved projects stay.
- Add `?one=0` to the address for the older v2.16 screens, or `?real1=0` for the Real view without the slide/zoom.
- Tell the chat what you saw (a screenshot helps).

## Credits
- **Fit Lab** is made by Jason (RC101), with Astra (3D models, the kitbash packs, the blue canopy) and Claude (the app). WICk and Rules Engine: https://rc101fitlab.github.io/Rules-Engine-/ . Open-source parts: three.js (MIT), manifold-3d (Apache-2.0), onnxruntime-web (MIT), fflate (MIT), OpenCV.js (Apache-2.0), U²-Net (Apache-2.0).

---
*For chats: update this guide whenever you change something a user sees. Keep it short: what it is, how to use it, one line per thing. Master copy: mailbox `shared/fitlab-help/USER_GUIDE.md`. Publish it as `help/guide.md` on Fit Lab One; no rebuild needed. Screenshots go in `help/` and are linked as `![what](name.jpg)`.*
