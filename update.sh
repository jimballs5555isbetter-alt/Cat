#!/usr/bin/env bash
set -euo pipefail
UUID="pixel-paws@jimballs5555isbetter-alt"
DEST="$HOME/.local/share/gnome-shell/extensions/$UUID"
SOURCE="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
if [[ ! -d "$SOURCE/.git" ]]; then
    echo "Run this script from inside your cloned Pixel Paws repository."
    exit 1
fi
git -C "$SOURCE" pull --ff-only
mkdir -p "$DEST/schemas"
install -m 644 "$SOURCE/metadata.json" "$DEST/metadata.json"
install -m 644 "$SOURCE/extension.js" "$DEST/extension.js"
install -m 644 "$SOURCE/prefs.js" "$DEST/prefs.js"
install -m 644 "$SOURCE/schemas/org.gnome.shell.extensions.pixel-paws.gschema.xml" "$DEST/schemas/org.gnome.shell.extensions.pixel-paws.gschema.xml"
glib-compile-schemas "$DEST/schemas"
echo "Pixel Paws updated. On Wayland, log out and back in to load the updated extension code."
