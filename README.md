# Pixel Paws

A small pixel-art cat GNOME Shell extension.

## Included
- 55 skins: 35 breed-inspired cats plus exactly 20 seasonal and rare designs, including winter, Christmas, Halloween, dragon, phoenix, celestial, and galaxy themes. Event and rare skins are included in the picker; they are not currently time-locked.
- Refined pixel-art animation: breathing, blinking, sleeping, waking, grooming, curious reactions, cursor chase, playful scratching, a six-phase alternating-leg walk cycle, jump, climb, fall, landing and direct pointer-locked dragging with a saved grab offset.
- 30 FPS target animation tick (33 ms). Actual frame delivery depends on GNOME Shell load and display scheduling; this is not a hard real-time guarantee.
- Continuously re-checks visible window frames for approximate roof platforms; selects the nearest known perch and uses a parabolic jump between vertically displaced surfaces.
- Drag to reposition: the cat follows the pointer directly using the original grab offset, with no spring lag, and saves its position. The cat wakes when approached, chases the pointer along supported surfaces and playfully scratches near it.
- One thought bubble is shown at a time. A three-second ChatGPT thought appears when a focused window or browser tab title identifies ChatGPT; the bubble looks up the installed ChatGPT desktop/PWA icon when available. Sleeping shows Zzz; grabbing shows !!!. Detected music playback adds headphones and an occasional music-note thought. GNOME exposes window identity/title, not whether a conversation is actively receiving speech or text.
- GNOME Extensions controls enable/disable and opens preferences.
- Preferences include all 55 skins, animations and automatic wandering.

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
This is an early project, not yet published or certified on extensions.gnome.org. Window frame rectangles are still an approximation of visible rooftops; overlapping windows, unusual decorations, multi-monitor layouts and workspace changes need real-device testing. Cursor play is limited to the cat's current supported surface. Music detection checks active PipeWire/PulseAudio sink streams through `pactl`; it recognizes streams tagged as music or common music-player apps. Other audio may not trigger headphones, and a missing `pactl` simply disables that feature. ChatGPT detection relies on the focused window's title or application class; browser title formats vary.

The 30 FPS value is a target update cadence, not a promise that every frame will render on time. The larger 120×96 cat, 55-skin art, direct drag tracking, audio polling and thought bubble need testing on the target GNOME session. If no ChatGPT desktop/PWA icon is installed, the thought bubble uses a generic app-symbol fallback. The ChatGPT thought is triggered by a matching focused window title or app class, not by detecting message activity.
