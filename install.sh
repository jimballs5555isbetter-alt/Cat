#!/usr/bin/env bash
set -euo pipefail
UUID="pixel-paws@jimballs5555isbetter-alt"
DEST="$HOME/.local/share/gnome-shell/extensions/$UUID"
SOURCE="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p "$DEST"
cp -a "$SOURCE/." "$DEST/"
glib-compile-schemas "$DEST/schemas"
echo "Pixel Paws installed. Log out and back in, then enable it in GNOME Extensions."
