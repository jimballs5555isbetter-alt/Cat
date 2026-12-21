import Adw from 'gi://Adw';
import Gtk from 'gi://Gtk';
import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

const SKINS = ["Classic Ginger","Midnight Bombay","Snowshoe","Persian Smoke","Mochi Ragdoll","Mint Devon Rex","Lilac British Shorthair","Cyber Sphynx","Tuxedo","Golden Somali","Maine Coon","Siamese","Bengal Rosette","Calico Patchwork","Russian Blue","Scottish Fold","Norwegian Forest","Turkish Angora","Abyssinian","American Shorthair","Bicolor Van","Japanese Bobtail","Manx","Selkirk Curly","Cornish Rex","Toyger","Egyptian Mau","Tortoiseshell","Chinchilla Silver","Oriental Shorthair","Birman","Chartreux","LaPerm","Savannah","Highland Lynx","[EVENT] Winter Frost","[EVENT] Christmas Elf","[EVENT] Candy Cane","[EVENT] Snowflake","[EVENT] Gingerbread","[EVENT] Reindeer","[EVENT] Pumpkin Jack","[EVENT] Midnight Witch","[EVENT] Ghost Kitty","[EVENT] Vampire Velvet","[RARE] Ember Dragon","[RARE] Frost Dragon","[RARE] Celestial Dragon","[RARE] Phoenix","[RARE] Galaxy Nebula","[RARE] Royal Gold","[RARE] Lunar Spirit","[EVENT] Sakura Blossom","[RARE] Treasure Hoard","[EVENT] Rainbow Prism","Cream Tabby","Blue Point","Silver Cloud","Calico Queen","Forest Sprite","Bubblegum","Void Kitty","Strawberry Cream"];

export default class PixelPawsPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const page = new Adw.PreferencesPage({ title: 'Pixel Paws', icon_name: 'preferences-desktop-theme-symbolic' });
        const appearance = new Adw.PreferencesGroup({
            title: 'Appearance',
            description: '63 designs: 43 breed-inspired cats plus 20 seasonal and rare event cats. Choose a body shape below.',
        });
        const model = Gtk.StringList.new(SKINS);
        const skin = new Adw.ComboRow({
            title: 'Cat skin', subtitle: '63 cats: breed, seasonal event and rare designs', model,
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
        page.add(behaviour);

        const controls = new Adw.PreferencesGroup({ title: 'Controls' });
        controls.add(new Adw.ActionRow({
            title: 'Move your cat', subtitle: 'Drag with the left mouse button. The cat tracks the pointer directly and saves its position.',
        }));
        controls.add(new Adw.ActionRow({
            title: 'Enable or disable', subtitle: 'Use the switch in GNOME Extensions. Disabling removes the cat and stops its timer.',
        }));
        page.add(controls);
        window.add(page);
    }
}
