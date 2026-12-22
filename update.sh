#!/usr/bin/env bash
set -euo pipefail

cat <<'PIXEL_PETS_LOGO'
$$$$\  $\                     $\
$  __$\ \__|                    $ |
$ |  $ |$\ $\   $\  $$$\  $ |
$$$$  |$ |\$\ $  |$  __$\ $ |
$  ____/ $ | \$$  / $$$$ |$ |
$ |      $ | $  $<  $   ____|$ |
$ |      $ |$  /\$\ \$$$$\ $ |
\__|      \__|\__/  \__| \_______|\__|


$$$$\             $\
$  __$\            $ |
$ |  $ | $$$\ $$$\    $$$$\
$$$$  |$  __$\\_$  _|  $  _____|
$  ____/ $$$$ | $ |    \$$$\
$ |      $   ____| $ |$\  \____$\
$ |      \$$$$\  \$$  |$$$$  |
\__|       \_______|  \____/ \_______/
PIXEL_PETS_LOGO
echo
UUID="pixel-paws@jimballs5555isbetter-alt"
DEST="$HOME/.local/share/gnome-shell/extensions/$UUID"
SOURCE="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
if [[ ! -d "$SOURCE/.git" ]]; then
    echo "Run this script from inside your cloned Pixel Pets repository."
    exit 1
fi
git -C "$SOURCE" pull --ff-only
mkdir -p "$DEST/schemas"
install -m 644 "$SOURCE/metadata.json" "$DEST/metadata.json"
install -m 644 "$SOURCE/extension.js" "$DEST/extension.js"
install -m 644 "$SOURCE/prefs.js" "$DEST/prefs.js"
install -m 644 "$SOURCE/schemas/org.gnome.shell.extensions.pixel-paws.gschema.xml" "$DEST/schemas/org.gnome.shell.extensions.pixel-paws.gschema.xml"
glib-compile-schemas "$DEST/schemas"
echo "Pixel Pets updated. On Wayland, log out and back in to load the updated extension code."
