import Adw from 'gi://Adw';
import Gtk from 'gi://Gtk';
import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

const SKINS = ["Classic Ginger","Midnight Bombay","Snowshoe","Persian Smoke","Mochi Ragdoll","Mint Devon Rex","Lilac British Shorthair","Cyber Sphynx","Tuxedo","Golden Somali","Maine Coon","Siamese","Bengal Rosette","Calico Patchwork","Russian Blue","Scottish Fold","Norwegian Forest","Turkish Angora","Abyssinian","American Shorthair","Bicolor Van","Japanese Bobtail","Manx","Selkirk Curly","Cornish Rex","Toyger","Egyptian Mau","Tortoiseshell","Chinchilla Silver","Oriental Shorthair","Birman","Chartreux","LaPerm","Savannah","Highland Lynx","Winter Frost","Christmas Elf","Candy Cane","Snowflake","Gingerbread","Reindeer","Pumpkin Jack","Midnight Witch","Ghost Kitty","Vampire Velvet","Ember Dragon","Frost Dragon","Celestial Dragon","Phoenix","Galaxy Nebula","Royal Gold","Lunar Spirit","Sakura Blossom","Treasure Hoard","Rainbow Prism","Khao Manee","Turkish Van","Lykoi","Korat","Forest Sprite","Bubblegum","Void Kitty","Strawberry Cream","Siberian","Ocicat","Havana Brown","Somali Fox","Snow Bengal","Cinnamon Curl","Lilac Smoke","Copper Abyssinian","Black Smoke","White Tiger","Leopard Snow","Apricot Paws","Blue Cream","Smoke Tuxedo","Silver Tabby","Chocolate Point","Caramel Curl","Piebald","Red Marble","Blue Tabby","Lilac Point","Golden Chinchilla","Black Panther","Marble Bengal","Vanilla Bean","Peach Blossom","Arctic Lynx","Marshmallow","Moss Tiger","Blueberry","Opal","Cocoa Bean","Panda","Dune Sand","Neon Comet","Rose Quartz","Storm Cloud"];

export default class PixelPawsPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const page = new Adw.PreferencesPage({ title: 'Pixel Paws', icon_name: 'preferences-desktop-theme-symbolic' });
        const appearance = new Adw.PreferencesGroup({
            title: 'Appearance',
            description: '100 designs: breed-inspired, seasonal, fantasy and rare cats. Choose a body shape below.',
        });
        const model = Gtk.StringList.new(SKINS);
        const skin = new Adw.ComboRow({
            title: 'Cat skin', subtitle: '100 cats: breed, seasonal, fantasy and rare designs', model,
            selected: settings.get_int('skin'),
        });
        skin.connect('notify::selected', () => settings.set_int('skin', skin.selected));
        appearance.add(skin);
        const fatnessModel = Gtk.StringList.new(['Skinny', 'Average', 'Fat']);
        const fatness = new Adw.ComboRow({
            title: 'Fatness level', subtitle: 'Choose your cat’s body shape.', model: fatnessModel,
            selected: ['skinny','average','fat'].indexOf(settings.get_string('fatness')) < 0 ? 1 : ['skinny','average','fat'].indexOf(settings.get_string('fatness')),
        });
        fatness.connect('notify::selected', () => settings.set_string('fatness', ['skinny','average','fat'][fatness.selected] ?? 'average'));
        appearance.add(fatness);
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
        page.add(behaviour);

        const controls = new Adw.PreferencesGroup({ title: 'Controls', description: 'Right-click your cat to drop a snack or a skin-specific special treat.' });
        controls.add(new Adw.ActionRow({
            title: 'Move your cat', subtitle: 'Left-click and drag to move him. Right-click to drop a snack or a special skin-themed treat.',
        }));
        controls.add(new Adw.ActionRow({
            title: 'Enable or disable', subtitle: 'Use the switch in GNOME Extensions. Disabling removes the cat and stops its timer.',
        }));
        page.add(controls);
        window.add(page);
    }
}
