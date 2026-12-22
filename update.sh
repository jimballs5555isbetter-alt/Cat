#!/usr/bin/env bash
set -euo pipefail

cat <<'PIXEL_PETS_LOGO'
7MM"""Mq.`7MMF'`YMM'   `MP' `7MM"""YMM  `7MMF'          `7MM"""Mq.`7MM"""YMM MMP""MM""YMM  .M"""bgd
  MM   `MM. MM    VMb.  ,P     MM    `7    MM              MM   `MM. MM    `7 P'   MM   `7 ,MI    "Y
  MM   ,M9  MM     `MM.M'      MM   d      MM              MM   ,M9  MM   d        MM      `MMb.
  MMmmdM9   MM       MMb       MMmmMM      MM              MMmmdM9   MMmmMM        MM        `YMMNq.
  MM        MM     ,M'`Mb.     MM   Y  ,   MM      ,       MM        MM   Y  ,     MM      .     `MM
  MM        MM    ,P   `MM.    MM     ,M   MM     ,M       MM        MM     ,M     MM      Mb     dM
.JMML.    .JMML..MM:.  .:MMa..JMMmmmmMMM .JMMmmmmMMM     .JMML.    .JMMmmmmMMM   .JMML.    P"Ybmmd"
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
