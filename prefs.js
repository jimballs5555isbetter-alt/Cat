import Adw from 'gi://Adw';
import Gtk from 'gi://Gtk';
import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

const SKINS = ['Classic Ginger', 'Midnight', 'Snowball', 'Void', 'Mochi', 'Mint', 'Lavender', 'Cyber', 'Tuxedo', 'Golden'];

export default class PixelPawsPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const page = new Adw.PreferencesPage({ title: 'Pixel Paws', icon_name: 'preferences-desktop-theme-symbolic' });
        const appearance = new Adw.PreferencesGroup({
            title: 'Appearance',
            description: 'All animation states use the selected coordinated palette.',
        });
        const model = Gtk.StringList.new(SKINS);
        const skin = new Adw.ComboRow({
            title: 'Cat skin', subtitle: 'Ten pixel-art styles', model,
            selected: settings.get_int('skin'),
        });
        skin.connect('notify::selected', () => settings.set_int('skin', skin.selected));
        appearance.add(skin);
        page.add(appearance);

        const behaviour = new Adw.PreferencesGroup({
            title: 'Behaviour', description: 'Animation update target: 30 FPS (best effort).',
        });
        const animations = new Adw.SwitchRow({
            title: 'Animations', subtitle: 'Blink, breathe, sleep, wake, groom, chase, scratch, walk, jump, climb and land.',
            active: settings.get_boolean('animations-enabled'),
        });
        animations.connect('notify::active', () => settings.set_boolean('animations-enabled', animations.active));
        behaviour.add(animations);
        const wander = new Adw.SwitchRow({
            title: 'Automatic wandering', subtitle: 'Find nearby window roofs and move between supported surfaces.',
            active: settings.get_boolean('wander-enabled'),
        });
        wander.connect('notify::active', () => settings.set_boolean('wander-enabled', wander.active));
        behaviour.add(wander);
        page.add(behaviour);

        const controls = new Adw.PreferencesGroup({ title: 'Controls' });
        controls.add(new Adw.ActionRow({
            title: 'Move your cat', subtitle: 'Drag with the left mouse button. Its position is saved.',
        }));
        controls.add(new Adw.ActionRow({
            title: 'Enable or disable', subtitle: 'Use the switch in GNOME Extensions. Disabling removes the cat and stops its timer.',
        }));
        page.add(controls);
        window.add(page);
    }
}
