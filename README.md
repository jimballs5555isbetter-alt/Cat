# Pixel Paws 🐾

A GNOME Shell extension prototype that adds a draggable pixel cat above desktop windows.

## Features

- 10 selectable colour skins in Extension Preferences.
- Drag-and-drop positioning; the position is saved.
- Cursor-aware facing and a curious hover state.
- Idle, walking and sleeping states.
- Random wandering between visible window-top positions and the bottom of the monitor.
- Enable/disable using GNOME Extensions or Extension Manager.

## Compatibility

Targets GNOME Shell 45–50. This is an early prototype; compositor behaviour differs between GNOME releases and multi-monitor layouts.

## Install on Bazzite / Fedora GNOME

Open Ptyxis or another terminal and run:

```bash
git clone https://github.com/jimballs5555isbetter-alt/Cat.git
mkdir -p ~/.local/share/gnome-shell/extensions/pixel-paws@jimballs5555isbetter-alt
cp -r Cat/* ~/.local/share/gnome-shell/extensions/pixel-paws@jimballs5555isbetter-alt/
glib-compile-schemas ~/.local/share/gnome-shell/extensions/pixel-paws@jimballs5555isbetter-alt/schemas
```

Then log out and back in (Wayland does not support the old Alt+F2, `r` Shell restart). Open **Extensions**, enable **Pixel Paws**, and open its preferences to choose a skin.

To update later, run:

```bash
cd ~/Cat
git pull
cp -r ./* ~/.local/share/gnome-shell/extensions/pixel-paws@jimballs5555isbetter-alt/
glib-compile-schemas ~/.local/share/gnome-shell/extensions/pixel-paws@jimballs5555isbetter-alt/schemas
```

## Notes / current limitations

- GNOME Shell extensions cannot reliably detect every application's visual surface or animate across every window transition. The current movement logic uses Meta window frame rectangles as approximate rooftop positions.
- The cat is a programmatically drawn pixel sprite, not the commercial sprite sheet linked as inspiration.
- This version does not yet implement collision-aware jumping, pathfinding, multiple cats, or a full sprite-sheet animation system.
- If the cat becomes stuck after a display/workspace change, disable and re-enable the extension.

## Development

```bash
journalctl --user -f -o cat
```

Look for GNOME Shell extension errors after enabling.
