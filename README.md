# Pixel Paws

A small pixel-art cat GNOME Shell extension.

## Included
- Ten coordinated skins: Classic Ginger, Midnight, Snowball, Void, Mochi, Mint, Lavender, Cyber, Tuxedo and Golden.
- Expanded pixel-art states: idle breathing, blink, sleep, wake, grooming, curious, cursor chase, playful scratching, walk, jump, climb, fall, landing and drag.
- 30 FPS target animation tick (33 ms). Actual frame delivery depends on GNOME Shell load and display scheduling; this is not a hard real-time guarantee.
- Continuously re-checks visible window frames for approximate roof platforms; selects the nearest known perch and uses a parabolic jump between vertically displaced surfaces.
- Drag to reposition; the cat reacts to the pointer, wakes when approached, chases it along supported surfaces and playfully scratches near it. Position is saved.
- GNOME Extensions controls enable/disable and opens preferences.
- Preferences include skin, animations and automatic wandering.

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
This is an early project, not yet published or certified on extensions.gnome.org. Window frame rectangles are still an approximation of visible rooftops; overlapping windows, unusual decorations, multi-monitor layouts and workspace changes need real-device testing. Cursor play is limited to the cat's current supported surface.

The 30 FPS value is a target update cadence, not a promise that every frame will render on time.
