import Adw from 'gi://Adw';
import Gtk from 'gi://Gtk';

import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

const SKINS = [
    'Classic Ginger', 'Midnight', 'Snowball', 'Void', 'Mochi',
    'Mint', 'Lavender', 'Cyber', 'Tuxedo', 'Golden',
];

export default class PixelPawsPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const page = new Adw.PreferencesPage({
            title: 'Pixel Paws',
            icon_name: 'preferences-desktop-theme-symbolic',
        });
        const group = new Adw.PreferencesGroup({
            title: 'Your cat',
            description: 'Choose the appearance of your desktop companion.',
        });

        const model = Gtk.StringList.new(SKINS);
        const row = new Adw.ComboRow({
            title: 'Cat skin',
            subtitle: '10 pixel-art colour styles',
            model,
            selected: settings.get_int('skin'),
        });
        row.connect('notify::selected', () => settings.set_int('skin', row.selected));
        group.add(row);

        const info = new Adw.ActionRow({
            title: 'How to interact',
            subtitle: 'Drag the cat to move it. Move your pointer near it to get its attention.',
        });
        group.add(info);

        page.add(group);
        window.add(page);
    }
}
