# Pixel Paws

A small pixel-art cat GNOME Shell extension.

## Included

- Ten coordinated skins: Classic Ginger, Midnight, Snowball, Void, Mochi, Mint, Lavender, Cyber, Tuxedo and Golden.
- Procedural pixel-art animation states: idle, blink, walk, jump, land, sleep, wake, curious and drag.
- 30 FPS target animation tick (33 ms). Actual frame delivery depends on GNOME Shell load and display scheduling; this is not a hard real-time guarantee.
- Approximate window-top perches, with a visible parabolic jump when the target is vertically displaced.
- Drag to reposition; position is saved.
- GNOME Extensions controls enable/disable and opens preferences.
- Preferences include skin, animations and automatic wandering.

## Install on Bazzite / Fedora GNOME

Run:

```bash
git clone https://github.com/jimballs5555isbetter-alt/Cat.git
cd Cat
./install.sh
```

Then log out and back in to GNOME, open **Extensions**, and enable **Pixel Paws**. The GNOME Extensions app is the controller for enabling, disabling and opening settings.

## Update

From the cloned repository directory:

```bash
./update.sh
```

The script pulls the latest GitHub version, copies the extension files and compiles the settings schema. On Wayland, log out and back in to load changed extension code. The Extensions app does not automatically pull arbitrary GitHub commits; use this update script when you want the latest repository version.

## Notes

This is an early community project, not yet published or certified on extensions.gnome.org. Window frame rectangles are only approximate rooftop locations: GNOME Shell does not expose a universal API for detecting every application's visible top surface. Jumping is an animation between those estimated perches, not collision-aware platform physics. Multi-monitor and workspace edge cases still need real-device testing.

The 30 FPS value is a target update cadence, not a promise that every frame will be rendered on time.
