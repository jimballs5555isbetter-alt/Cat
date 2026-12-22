import Adw from 'gi://Adw';
import Gtk from 'gi://Gtk';
import Gdk from 'gi://Gdk';
import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

const SKINS = ["Classic Ginger","Midnight Bombay","Snowshoe","Persian Smoke","Mochi Ragdoll","Mint Devon Rex","Lilac British Shorthair","Cyber Sphynx","Tuxedo","Golden Somali","Maine Coon","Siamese","Bengal Rosette","Calico Patchwork","Russian Blue","Scottish Fold","Norwegian Forest","Turkish Angora","Abyssinian","American Shorthair","Bicolor Van","Japanese Bobtail","Manx","Selkirk Curly","Cornish Rex","Toyger","Egyptian Mau","Tortoiseshell","Chinchilla Silver","Oriental Shorthair","Birman","Chartreux","LaPerm","Savannah","Highland Lynx","Winter Frost","Christmas Elf","Candy Cane","Snowflake","Gingerbread","Reindeer","Pumpkin Jack","Midnight Witch","Ghost Kitty","Vampire Velvet","Ember Dragon","Frost Dragon","Celestial Dragon","Phoenix","Galaxy Nebula","Royal Gold","Lunar Spirit","Sakura Blossom","Treasure Hoard","Rainbow Prism","Khao Manee","Turkish Van","Lykoi","Korat","Forest Sprite","Bubblegum","Void Kitty","Strawberry Cream","Siberian","Ocicat","Havana Brown","Somali Fox","Snow Bengal","Cinnamon Curl","Lilac Smoke","Copper Abyssinian","Black Smoke","White Tiger","Leopard Snow","Apricot Paws","Blue Cream","Smoke Tuxedo","Silver Tabby","Chocolate Point","Caramel Curl","Piebald","Red Marble","Blue Tabby","Lilac Point","Golden Chinchilla","Black Panther","Marble Bengal","Vanilla Bean","Peach Blossom","Arctic Lynx","Marshmallow","Moss Tiger","Blueberry","Opal","Cocoa Bean","Panda","Dune Sand","Neon Comet","Rose Quartz","Storm Cloud"];
const SPECIES = ['cat','dogs','mushrooms','hamsters','fish'];
const SPECIES_LABELS = ['Cats','Dogs','Mushrooms','Hamsters','Fish'];
const SPECIES_SKINS = {"dogs":["Golden Retriever","Black Labrador","Chocolate Lab","Shiba Inu","Corgi","Dalmatian","Husky","Beagle","Poodle","German Shepherd","Border Collie","Samoyed","Dachshund","Pomeranian","Great Dane","French Bulldog","Australian Shepherd","Boxer","Cocker Spaniel","Blue Heeler"],"mushrooms":["Red Toadstool","Blue Glowcap","Purple Shroom","Honey Mushroom","Forest Mosscap"],"hamsters":["Golden Syrian","Winter White","Roborovski","Campbell Dwarf","Black Bear","Teddy Bear","Cream Syrian","Cinnamon","Sable","Panda Hamster","Pearl Winter White","Dove Grey","Champagne","Rust","Platinum","Lilac","Honey Band","Spotted Syrian","Longhair Cream","Longhair Gold","Blue Dwarf","Mottled Brown","Snowflake","Mocha","Apricot"],"fish":["Clownfish","Blue Tang","Goldfish","Betta","Neon Tetra","Angelfish","Seahorse","Swordfish","Lionfish","Whale Shark","Koi","Pufferfish","Moorish Idol","Discus","Electric Eel","Moon Jellyfish","Manta Ray","Stingray","Hammerhead Shark","Great White Shark"]};


export default class PixelPawsPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const page = new Adw.PreferencesPage({ title: 'Pixel Pets', icon_name: 'preferences-desktop-theme-symbolic' });
        const appearance = new Adw.PreferencesGroup({
            title: 'Appearance',
            description: 'Choose the main companion’s species, design, and body shape.'
        });
        const animalType = new Adw.ComboRow({ title: 'Main companion species', subtitle: 'Choose the species for your main desktop companion.', model: Gtk.StringList.new(SPECIES_LABELS), selected: Math.max(0, SPECIES.indexOf(settings.get_string('animal-type'))) });
        appearance.add(animalType);
        const skin = new Adw.ComboRow({ title: 'Appearance design', subtitle: 'Choose the main companion’s design.', model: Gtk.StringList.new(SKINS), selected: settings.get_int('skin') });
        appearance.add(skin);
        const updateSkins = () => {
            const type = SPECIES[animalType.selected] || 'cat';
            const choices = type === 'cat' ? SKINS : (SPECIES_SKINS[type] || []);
            skin.model = Gtk.StringList.new(choices);
            skin.selected = Math.max(0, Math.min(settings.get_int('skin'), choices.length - 1));
            settings.set_int('skin', skin.selected);
            skin.title = type === 'cat' ? 'Cat design' : 'Animal design';
            skin.subtitle = choices.length + ' designs available';
        };
        animalType.connect('notify::selected', () => { const type = SPECIES[animalType.selected] || 'cat'; settings.set_string('animal-type', type); settings.set_int('skin', 0); updateSkins(); });
        skin.connect('notify::selected', () => settings.set_int('skin', skin.selected));
        updateSkins();
        const fatnessModel = Gtk.StringList.new(['Skinny', 'Average', 'Fat']);
        const fatness = new Adw.ComboRow({
            title: 'Cat body shape', subtitle: 'Only affects the main companion when it is a cat.', model: fatnessModel,
            selected: ['skinny','average','fat'].indexOf(settings.get_string('fatness')) < 0 ? 1 : ['skinny','average','fat'].indexOf(settings.get_string('fatness')),
        });
        fatness.connect('notify::selected', () => settings.set_string('fatness', ['skinny','average','fat'][fatness.selected] ?? 'average'));
        appearance.add(fatness);

        const fishGroup = new Adw.PreferencesGroup({
            title: 'Fish appearance',
            description: 'Customize the shared appearance of every equipped fish.',
        });
        const fishColorRow = (title, key, fallback) => {
            const row = new Adw.ActionRow({ title, subtitle: 'Choose a colour for the fish.' });
            const rgba = new Gdk.RGBA();
            rgba.parse(settings.get_string(key) || fallback);
            const button = new Gtk.ColorDialogButton({ dialog: new Gtk.ColorDialog({ title }) });
            button.rgba = rgba;
            button.connect('notify::rgba', () => {
                const c = button.rgba;
                const hex = '#' + [c.red, c.green, c.blue]
                    .map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
                settings.set_string(key, hex);
            });
            row.add_suffix(button);
            row.activatable_widget = button;
            return row;
        };
        fishGroup.add(fishColorRow('Primary colour', 'fish-primary-color', '#f28c28'));
        fishGroup.add(fishColorRow('Secondary colour', 'fish-secondary-color', '#fff0d8'));
        fishGroup.add(fishColorRow('Tertiary colour', 'fish-tertiary-color', '#292630'));
        const stripeSwitch = new Adw.SwitchRow({
            title: 'Stripes',
            subtitle: 'Turn the fish stripes on or off.',
            active: settings.get_boolean('fish-stripes-enabled'),
        });
        stripeSwitch.connect('notify::active', () => settings.set_boolean('fish-stripes-enabled', stripeSwitch.active));
        fishGroup.add(stripeSwitch);
        const stripePattern = new Adw.ComboRow({
            title: 'Stripe pattern',
            subtitle: 'Choose how the stripes are drawn.',
            model: Gtk.StringList.new(['Classic', 'Wide', 'Thin', 'Diagonal', 'Triple']),
            selected: Math.max(0, ['classic','wide','thin','diagonal','triple'].indexOf(settings.get_string('fish-stripe-pattern'))),
        });
        stripePattern.connect('notify::selected', () => settings.set_string('fish-stripe-pattern', ['classic','wide','thin','diagonal','triple'][stripePattern.selected] || 'classic'));
        fishGroup.add(stripePattern);
        const updateFishVisibility = () => {
            // Keep the Fish Variant Machine available even when fish are equipped
            // in slots 2–7 while the primary pet is another species.
            fishGroup.visible = true;
        };
        animalType.connect('notify::selected', updateFishVisibility);
        updateFishVisibility();
        page.add(fishGroup);


        const addTraitSlider=(group,title,subtitle,value,onChange)=>{
            const row=new Adw.ActionRow({title,subtitle});
            const scale=Gtk.Scale.new_with_range(Gtk.Orientation.HORIZONTAL,0,100,5);
            scale.set_value(Math.max(0,Math.min(100,value)));scale.set_size_request(170,-1);scale.set_draw_value(true);
            scale.connect('value-changed',()=>onChange(Math.round(scale.get_value())));
            row.add_suffix(scale);
            if (group instanceof Adw.ExpanderRow)
                group.add_row(row);
            else
                group.add(row);
        };
        const petsGroup = new Adw.PreferencesGroup({
            title: 'Pet Equipment',
            description: 'Equip up to seven companions. The main companion uses Appearance above; slots 2–7 have independent species and designs.',
        });
        let petConfigs = [];
        try { petConfigs = JSON.parse(settings.get_string('pets-config') || '[]'); } catch (_) {}
        const getPet = id => petConfigs.find(p => p.id === id) || { id, enabled: false, type: 'cat', skin: 0, fatness: 'average' };
        const savePets = () => settings.set_string('pets-config', JSON.stringify(petConfigs));
        for (let id = 2; id <= 7; id++) {
            const initial = getPet(id);
            const slotGroup = new Adw.ExpanderRow({ title: 'Companion slot ' + id, subtitle: initial.enabled ? 'Equipped' : 'Empty', expanded: false });
            const enabledRow = new Adw.SwitchRow({ title: 'Enabled', subtitle: 'Show this companion on your desktop.', active: !!initial.enabled });
            const typeRow = new Adw.ComboRow({ title: 'Species', model: Gtk.StringList.new(SPECIES_LABELS), selected: Math.max(0, SPECIES.indexOf(initial.type)) });
            const breedChoices = type => type === 'cat' ? SKINS : (SPECIES_SKINS[type] || []);
            const breedRow = new Adw.ComboRow({ title: 'Species design', model: Gtk.StringList.new(breedChoices(initial.type)), selected: Math.max(0, Math.min(initial.skin || 0, breedChoices(initial.type).length - 1)) });
            const traits={playful:Number(initial.playful??50),sleepy:Number(initial.sleepy??50),energy:Number(initial.energy??50),extroversion:Number(initial.extroversion??50)};
            const updatePet = () => {
                const cfg = { id, enabled: enabledRow.active, type: SPECIES[typeRow.selected] || 'cat', skin: breedRow.selected, fatness: 'average', ...traits };
                const old = petConfigs.findIndex(p => p.id === id);
                if (old >= 0) petConfigs[old] = cfg; else petConfigs.push(cfg);
                slotGroup.subtitle = cfg.enabled ? (SPECIES_LABELS[typeRow.selected] + ' · ' + breedChoices(cfg.type)[cfg.skin]) : 'Empty';
                savePets();
            };
            typeRow.connect('notify::selected', () => {
                const type = SPECIES[typeRow.selected] || 'cat';
                breedRow.model = Gtk.StringList.new(breedChoices(type));
                breedRow.selected = 0;
                updatePet();
            });
            breedRow.connect('notify::selected', updatePet);
            enabledRow.connect('notify::active', updatePet);
            slotGroup.add_row(enabledRow);slotGroup.add_row(typeRow);slotGroup.add_row(breedRow);
            addTraitSlider(slotGroup,'Playfulness','How often this pet chooses playful actions.',traits.playful,v=>{traits.playful=v;updatePet();});
            addTraitSlider(slotGroup,'Sleepiness','How often this pet prefers resting.',traits.sleepy,v=>{traits.sleepy=v;updatePet();});
            addTraitSlider(slotGroup,'Energy','How quickly this pet moves.',traits.energy,v=>{traits.energy=v;updatePet();});
            addTraitSlider(slotGroup,'Extroversion','Higher values make this pet more socially curious.',traits.extroversion,v=>{traits.extroversion=v;updatePet();});
            petsGroup.add(slotGroup);
        }
        page.add(petsGroup);

        page.add(appearance);

        const behaviour = new Adw.PreferencesGroup({
            title: 'Behaviour', description: 'Animation update target: 30 FPS (best effort).',
        });
        const animations = new Adw.SwitchRow({
            title: 'Animations', subtitle: 'Blink, breathe, sleep, wake, groom, chase, scratch, walking, jumping, climbing, landing and music headphones. Winter cats can trigger a snowfall event.',
            active: settings.get_boolean('animations-enabled'),
        });
        animations.connect('notify::active', () => settings.set_boolean('animations-enabled', animations.active));
        behaviour.add(animations);
        const wander = new Adw.SwitchRow({
            title: 'Automatic wandering', subtitle: 'Detect exposed window edges, climb and jump between supported surfaces.',
            active: settings.get_boolean('wander-enabled'),
        });
        wander.connect('notify::active', () => settings.set_boolean('wander-enabled', wander.active));
        behaviour.add(wander);
        const windowLove = new Adw.SwitchRow({
            title: 'Window-loving behaviour',
            subtitle: 'Strongly prefer window tops and stay on windows instead of wandering down to the desktop.',
            active: settings.get_boolean('window-love-enabled'),
        });
        windowLove.connect('notify::active', () => settings.set_boolean('window-love-enabled', windowLove.active));
        behaviour.add(windowLove);
        const crossMonitor = new Adw.SwitchRow({
            title: 'Walk between connected monitors',
            subtitle: 'Allow pets to cross directly touching monitor edges. Monitors must have matching vertical alignment and height.',
            active: settings.get_boolean('cross-monitor-walking'),
        });
        crossMonitor.connect('notify::active', () => settings.set_boolean('cross-monitor-walking', crossMonitor.active));
        behaviour.add(crossMonitor);
        const social = new Adw.SwitchRow({
            title: 'Cat friendships and play',
            subtitle: 'Let equipped cats approach each other, play and have gentle cartoon sparring matches.',
            active: settings.get_boolean('social-interactions-enabled'),
        });
        social.connect('notify::active', () => settings.set_boolean('social-interactions-enabled', social.active));
        behaviour.add(social);
        const thoughts = new Adw.SwitchRow({
            title: 'Thought bubbles',
            subtitle: 'Show ??? when the cursor is nearby, plus occasional personality thoughts.',
            active: settings.get_boolean('thought-bubbles-enabled'),
        });
        thoughts.connect('notify::active', () => settings.set_boolean('thought-bubbles-enabled', thoughts.active));
        behaviour.add(thoughts);
        page.add(behaviour);

        const personality=new Adw.PreferencesGroup({title:'Personality',description:'Tune the main pet’s temperament.'});
        addTraitSlider(personality,'Playfulness','How often your pet dances and chooses playful behaviour.',settings.get_int('playful-level'),v=>settings.set_int('playful-level',v));
        addTraitSlider(personality,'Sleepiness','How often it naps and how long it rests.',settings.get_int('sleepy-level'),v=>settings.set_int('sleepy-level',v));
        addTraitSlider(personality,'Energy','Movement speed and activity level.',settings.get_int('energy-level'),v=>settings.set_int('energy-level',v));
        addTraitSlider(personality,'Extroversion','Higher values encourage social curiosity; lower values are more reserved.',settings.get_int('extroversion-level'),v=>settings.set_int('extroversion-level',v));
        page.add(personality);

        const controls = new Adw.PreferencesGroup({ title: 'Controls', description: 'Right-click your cat to drop a snack or a skin-specific special treat.' });
        controls.add(new Adw.ActionRow({
            title: 'Pet your companion', subtitle: 'A quick left-click pets them. Move the pointer while pressed to drag them. Right-click drops a snack or special treat.',
        }));
        controls.add(new Adw.ActionRow({
            title: 'Enable or disable Pixel Pets', subtitle: 'Use the switch in GNOME Extensions. Disabling removes all companions and stops the extension.',
        }));
        page.add(controls);
        window.add(page);
    }
}
