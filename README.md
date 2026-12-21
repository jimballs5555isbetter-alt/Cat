# Pixel Paws

A small pixel-art cat GNOME Shell extension.

## Included
- 35 breed-inspired skins with different silhouettes, body builds, coat lengths and textures, ear shapes, tails and markings—not just palette swaps.
- Refined pixel-art animation: breathing, blinking, sleeping, waking, grooming, curious reactions, cursor chase, playful scratching, a six-phase alternating-leg walk cycle, jump, climb, fall, landing and a spring-smoothed drag.
- 30 FPS target animation tick (33 ms). Actual frame delivery depends on GNOME Shell load and display scheduling; this is not a hard real-time guarantee.
- Continuously re-checks visible window frames for approximate roof platforms; selects the nearest known perch and uses a parabolic jump between vertically displaced surfaces.
- Drag to reposition with eased follow movement, a visible grabbed reaction and saved position. The cat wakes when approached, chases the pointer along supported surfaces and playfully scratches near it.
- A three-second floating thought bubble with a ChatGPT-inspired knot mark appears when a focused window or browser tab title identifies ChatGPT. Sleeping shows floating Zzz; grabbing shows !!!. GNOME exposes window identity/title, not whether a conversation is actively receiving speech or text.
- GNOME Extensions controls enable/disable and opens preferences.
- Preferences include all 35 skins, animations and automatic wandering.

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
This is an early project, not yet published or certified on extensions.gnome.org. Window frame rectangles are still an approximation of visible rooftops; overlapping windows, unusual decorations, multi-monitor layouts and workspace changes need real-device testing. Cursor play is limited to the cat's current supported surface. ChatGPT detection relies on the focused window's title or application class; browser title formats vary.

The 30 FPS value is a target update cadence, not a promise that every frame will render on time. New art, movement and window-title detection need testing on the target GNOME session.
