# Pixel Pets

```text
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
```

A small pixel-art cat GNOME Shell extension.

## Included
- 63 skins: 35 breed-inspired cats plus exactly 20 seasonal and rare designs, including winter, Christmas, Halloween, dragon, phoenix, celestial, and galaxy themes. Event and rare skins are included in the picker; they are not currently time-locked.
- Refined pixel-art animation: breathing, blinking, sleeping, waking, grooming, curious reactions, cursor chase, playful scratching, a six-phase alternating-leg walk cycle, jump, climb, fall, landing and direct pointer-locked dragging with a saved grab offset.
- 30 FPS target animation tick (33 ms). Actual frame delivery depends on GNOME Shell load and display scheduling; this is not a hard real-time guarantee.
- Continuously re-checks visible window frames for approximate roof platforms; selects the nearest known perch and uses a parabolic jump between vertically displaced surfaces.
- Drag to reposition: the cat follows the pointer directly using the original grab offset, with no spring lag, and saves its position. The cat chases the pointer along supported surfaces and playfully scratches near it.
- ChatGPT thinking bubbles have been removed. Music playback can still add headphones and an occasional music thought.
- GNOME Extensions controls enable/disable and opens preferences.
- Preferences include all 63 skins, three body shapes (Skinny, Average, Fat), animations and automatic wandering.
- Every skin receives a signature idle event animation. Named examples include Ember Dragon's fire puff, Frost Dragon's icy breath, Classic Ginger's tiny mouse chase, Gingerbread's cookie play, Reindeer's hoof dance, and themed effects for other event and rare cats.
- Sleep transitions gradually into a curled pose, with slow breathing and occasional ear/tail twitches; waking unfolds back into the sitting pose.
- Window detection uses compositor stacking order and subtracts covered sections of window tops so the cat does not treat hidden roof edges as walkable. The cat can climb near exposed window sides and jump between visible perches.
- When GNOME Overview opens (usually with the Super key), the cat rechecks whether a window is supporting it and falls if there is no window-only support.
- Sleep sessions last a random 1–5 minutes. Clicking or dragging wakes the cat; losing support while asleep wakes it into a fall.
- Winter skins (Winter Frost, Christmas Elf, Candy Cane, Snowflake, Gingerbread and Reindeer) have a 10% snowfall chance on each 20-second check when no snow event is active. A cloud appears, snow covers the cat, and after two seconds the cat shakes it off.
- Jumping uses tucked paws during ascent and extended paws during descent/landing.

## Install on Bazzite / Fedora GNOME
```bash
git clone https://github.com/jimballs5555isbetter-alt/Pixel-Pets.git
cd Pixel-Pets
bash install.sh
```
Log out and back in, open **Extensions**, and enable **Pixel Pets**.

## Update
From the cloned repository directory:
```bash
cd ~/Pixel-Pets
bash update.sh
```
This pulls the latest GitHub version, copies the extension and compiles its schema. On Wayland, log out and back in to load changed extension code. GNOME Extensions does not automatically pull arbitrary GitHub commits; use this update script for repository updates.

## Limitations
This is an early project, not yet published or certified on extensions.gnome.org. Window frame rectangles and compositor stacking are still approximations; unusual decorations, multi-monitor layouts, Overview transitions and some overlapping-window arrangements need real-device testing. Cursor play is limited to the cat's current supported surface. Music detection checks active PipeWire/PulseAudio sink streams through `pactl`; it recognizes streams tagged as music or common music-player apps. Other audio may not trigger headphones, and a missing `pactl` simply disables that feature. 

The 30 FPS value is a target update cadence, not a promise that every frame will render on time. The larger 120×96 cat, 63-skin art, body-shape settings, themed events, window climbing, Overview reactions, jumping, sleep timing and snowfall event need testing on the target GNOME session.
