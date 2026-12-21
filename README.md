# Pixel Paws

A small pixel-art cat GNOME Shell extension.

## Included
- 101 skins: 35 breed-inspired cats plus exactly 20 seasonal and rare designs, including winter, Christmas, Halloween, dragon, phoenix, celestial, and galaxy themes. Event and rare skins are included in the picker; they are not currently time-locked.
- Pixel-art animation set: idle breathing and blinking, a new full-body stretch with alternating extended paws, sleeping, waking, grooming, curious reactions, cursor chase, playful scratching, a six-phase alternating-leg walk cycle, jump, climb, fall, landing and direct pointer-locked dragging with a saved grab offset.
- New Pixel Grey Tabby skin with a cool grey coat, darker mackerel stripes and pale highlights, inspired by classic 8-bit cat art.
- Separate 30 Hz movement/physics updates and 12.5 FPS pixel-sprite animation updates. Sprite repainting is paced independently to avoid redrawing the full pixel cat on every physics tick; actual delivery still depends on GNOME Shell scheduling.
- Continuously re-checks visible window frames for approximate roof platforms; selects the nearest known perch and uses a parabolic jump between vertically displaced surfaces.
- Left-drag to reposition with direct pointer tracking. Right-click to drop a food bowl; the cat crawls over, eats, removes the bowl when finished, and gains affection. Up to five affection hearts appear around the cat when the cursor comes close.
- Window awareness spans all connected monitors on the active workspace. The cat prefers window-top perches, climbs at a window edge, and settles near the middle of the window roof.
- ChatGPT thinking bubbles have been removed. Music playback can still add headphones and an occasional music thought.
- GNOME Extensions controls enable/disable and opens preferences.
- Preferences include all 100 skins, three body shapes (Skinny, Average, Fat), animations and automatic wandering.
- Every skin receives a signature idle event animation. Named examples include Ember Dragon's fire puff, Frost Dragon's icy breath, Classic Ginger's tiny mouse chase, Gingerbread's cookie play, Reindeer's hoof dance, and themed effects for other event and rare cats.
- Sleep transitions gradually into a curled pose, with slow breathing and occasional ear/tail twitches; waking unfolds back into the sitting pose.
- Window detection uses compositor stacking order and subtracts covered sections of window tops so the cat does not treat hidden roof edges as walkable. The cat can climb near exposed window sides and jump between visible perches.
- When GNOME Overview opens (usually with the Super key), the cat rechecks whether a window is supporting it and falls if there is no window-only support.
- Sleep sessions last a random 1–5 minutes. Clicking or dragging wakes the cat; losing support while asleep wakes it into a fall.
- Winter skins (Winter Frost, Christmas Elf, Candy Cane, Snowflake, Gingerbread and Reindeer) have a 10% snowfall chance on each 20-second check when no snow event is active. A cloud appears, snow covers the cat, and after two seconds the cat shakes it off.
- Jumping uses tucked paws during ascent and extended paws during descent/landing.

## Install on Bazzite / Fedora GNOME
```bash
git clone https://github.com/jimballs5555isbetter-alt/Cat.git
cd Cat
bash install.sh
```
Log out and back in, open **Extensions**, and enable **Pixel Paws**.

## Update
From the cloned repository directory:
```bash
cd ~/Cat
bash update.sh
```
This pulls the latest GitHub version, copies the extension and compiles its schema. On Wayland, log out and back in to load changed extension code. GNOME Extensions does not automatically pull arbitrary GitHub commits; use this update script for repository updates.

## Limitations
This is an early project, not yet published or certified on extensions.gnome.org. Window frame rectangles and compositor stacking are still approximations; unusual decorations, multi-monitor layouts, Overview transitions and some overlapping-window arrangements need real-device testing. Cursor play is limited to the cat's current supported surface. Music detection checks active PipeWire/PulseAudio sink streams through `pactl`; it recognizes streams tagged as music or common music-player apps. Other audio may not trigger headphones, and a missing `pactl` simply disables that feature. 

Movement uses a 30 Hz target update cadence while pixel-art animation is paced at 12.5 FPS; neither is a hard real-time guarantee. Multi-monitor window sensing depends on GNOME exposing the other monitor's visible windows in the active workspace. The larger 120×96 cat, 100-skin art, body-shape settings, themed events, treats, updated physics, window climbing, Overview reactions, jumping, sleep timing and snowfall event need testing on the target GNOME session.
