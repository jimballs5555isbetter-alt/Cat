# Pixel Pets

```text
7MM"""Mq.`7MMF'`YMM'   `MP' `7MM"""YMM  `7MMF'          `7MM"""Mq.`7MM"""YMM MMP""MM""YMM  .M"""bgd
  MM   `MM. MM    VMb.  ,P     MM    `7    MM              MM   `MM. MM    `7 P'   MM   `7 ,MI    "Y
  MM   ,M9  MM     `MM.M'      MM   d      MM              MM   ,M9  MM   d        MM      `MMb.
  MMmmdM9   MM       MMb       MMmmMM      MM              MMmmdM9   MMmmMM        MM        `YMMNq.
  MM        MM     ,M'`Mb.     MM   Y  ,   MM      ,       MM        MM   Y  ,     MM      .     `MM
  MM        MM    ,P   `MM.    MM     ,M   MM     ,M       MM        MM     ,M     MM      Mb     dM
.JMML.    .JMML..MM:.  .:MMa..JMMmmmmMMM .JMMmmmmMMM     .JMML.    .JMMmmmmMMM   .JMML.    P"Ybmmd"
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
- Preferences include all cat and species designs, three body shapes (Skinny, Average, Fat), equipped companion slots, animations, automatic wandering, window preference, cross-monitor walking, social interactions and thought bubbles.
- Every skin receives a signature idle event animation. Named examples include Ember Dragon's fire puff, Frost Dragon's icy breath, Classic Ginger's tiny mouse chase, Gingerbread's cookie play, Reindeer's hoof dance, and themed effects for other event and rare cats.
- Sleep transitions gradually into a curled pose, with slow breathing and occasional ear/tail twitches; waking unfolds back into the sitting pose.
- Window detection uses compositor stacking order and subtracts covered sections of window tops so the cat does not treat hidden roof edges as walkable. The cat can climb near exposed window sides and jump between visible perches.
- When GNOME Overview opens (usually with the Super key), the cat rechecks whether a window is supporting it and falls if there is no window-only support.
- Sleep sessions last a random 1–5 minutes. Clicking or dragging wakes the cat; losing support while asleep wakes it into a fall.
- Up to six extra equipped companions have independent movement, jumping, climbing, cursor reactions, sleep/wake, grooming and idle behaviour. Companion cats use the same full spin-jump animation as the main cat.
- Cats can approach one another for gentle cartoon play or sparring interactions. Social play and thought bubbles each have independent on/off controls in Preferences.
- Cats can occasionally perform one of ten distinct dance animations, selected at random for the main cat and equipped companion cats.
- Monitor-edge recovery keeps cats on their assigned monitor floor and resets stale jump/climb state if a pet ever slips below the visible desktop.
- Cat thought bubbles react to a nearby cursor (???), play, affection, grooming, ideas, snacks and sleep. Each cat tracks its own thought timing.
- Winter skins (Winter Frost, Christmas Elf, Candy Cane, Snowflake, Gingerbread and Reindeer) have a 10% snowfall chance on each 20-second check when no snow event is active. A cloud appears, snow covers the cat, and after two seconds the cat shakes it off.
- Jumping uses tucked paws during ascent and extended paws during descent/landing.

## Install on Bazzite / Fedora GNOME
```bash
git clone https://github.com/jimballs5555isbetter-alt/Pixel-Pets.git
cd Pixel-Pets
bash install.sh
```
Log out and back in, open **Extensions**, and enable **Pixel Pets**.

## Install on Windows 10 / 11 (early preview)

The Windows version is a separate app. It does not replace or modify the Linux GNOME extension.

### 1. Install the .NET 8 SDK
Download and install the **.NET 8 SDK for Windows** from:
https://dotnet.microsoft.com/en-us/download/dotnet/8.0

Choose the Windows x64 installer if you use a typical 64-bit PC.

### 2. Download Pixel Pets
1. Open the [Pixel Pets repository](https://github.com/jimballs5555isbetter-alt/Cat/tree/animal-types-v1).
2. Select **Code** → **Download ZIP**.
3. Extract the ZIP file somewhere easy to find, such as your Desktop.

Alternatively, if Git is installed, open PowerShell and run:

```powershell
git clone -b animal-types-v1 https://github.com/jimballs5555isbetter-alt/Cat.git
```

### 3. Launch Pixel Pets
1. Open the extracted `Cat` folder.
2. Open the `windows` folder inside it.
3. Click the folder address bar, type `powershell`, and press Enter.
4. In PowerShell, run:

```powershell
dotnet run
```

The Pixel Pets Settings window should open. Select **Show desktop pet** to display the prototype desktop companion.

### 4. Build a standalone app (optional)
To publish a self-contained Windows build, run this in the same PowerShell window:

```powershell
dotnet publish .\\PixelPets.Windows.csproj -c Release -r win-x64 --self-contained true
```

When publishing finishes, look in:

```text
bin\\Release\\net8.0-windows\\win-x64\\publish\\
```

**Windows preview status:** This is an early prototype. It currently has a basic desktop pet overlay and starter settings window. The full Linux pet designs, species, animation system, saved settings, and a normal Windows installer are not implemented yet. A finished installer is not available at this stage.

## Update
From the cloned repository directory:
```bash
cd ~/Cat
bash update.sh
```
This pulls the latest GitHub version, copies the extension and compiles its schema. On Wayland, log out and back in to load changed extension code. GNOME Extensions does not automatically pull arbitrary GitHub commits; use this update script for repository updates.

## Limitations
This is an early project, not yet published or certified on extensions.gnome.org. Window frame rectangles and compositor stacking are still approximations; unusual decorations, multi-monitor layouts, Overview transitions and some overlapping-window arrangements need real-device testing. Cursor play is limited to the cat's current supported surface. Music detection checks active PipeWire/PulseAudio sink streams through `pactl`; it recognizes streams tagged as music or common music-player apps. Other audio may not trigger headphones, and a missing `pactl` simply disables that feature. 

The 30 FPS value is a target update cadence, not a promise that every frame will render on time. The larger 120×96 cat, 63-skin art, body-shape settings, themed events, window climbing, Overview reactions, jumping, sleep timing and snowfall event need testing on the target GNOME session.

- Thought bubbles use a crisp pixel-art style with monospaced pixel-like labels and square borders. Their messages react to dancing, chasing the cursor, social play, music, sleeping, and other cat states.
- Cat roaming scores destinations using recent stops and nearby companion spacing, helping cats avoid repetitive routes and crowding.

- Personality controls tune playfulness, sleepiness, energy and extroversion for the main pet and each equipped companion.
- A quick left-click pets a companion; dragging begins only after the pointer moves beyond a small threshold.
- Selected winter/event, lynx and long-haired cat designs pull a pixel-quilt blanket over themselves when they sleep.

- Personality sliders now drive actual decisions: 100 sleepiness keeps a supported pet asleep instead of allowing autonomous play or wandering; lower sleepiness shortens and reduces naps. Energy changes movement speed and activity cadence, playfulness changes playful actions, and extroversion affects social behavior.
- Extroverted companions can choose another pet as a leader, display a **FOLLOW!** thought, and walk after it while keeping a small gap. Following updates as the leader moves; pets stop following if the leader changes monitor or platform.
- Companion personality values are now passed into the live pet actors, so the saved slot sliders affect their behavior rather than being ignored.
