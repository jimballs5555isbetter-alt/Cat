import Clutter from 'gi://Clutter';
import Gio from 'gi://Gio';
import GObject from 'gi://GObject';
import GLib from 'gi://GLib';
import Meta from 'gi://Meta';
import St from 'gi://St';

import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const SKINS = [
    { name: 'Classic Ginger', body: '#d98235', shade: '#a94f24', light: '#ffe0a6', ear: '#f4a0a0' },
    { name: 'Midnight',       body: '#343746', shade: '#171923', light: '#aeb9d8', ear: '#b66c9c' },
    { name: 'Snowball',       body: '#e9edf2', shade: '#aeb8c6', light: '#ffffff', ear: '#e99db7' },
    { name: 'Void',           body: '#24212e', shade: '#0d0b13', light: '#c5a8ff', ear: '#a87de0' },
    { name: 'Mochi',          body: '#d6b9a1', shade: '#9b7867', light: '#fff0d8', ear: '#d98e9e' },
    { name: 'Mint',           body: '#83cbb2', shade: '#438c78', light: '#d8fff0', ear: '#ed9fba' },
    { name: 'Lavender',       body: '#aa91d8', shade: '#7155a5', light: '#eee3ff', ear: '#f0a6cb' },
    { name: 'Cyber',          body: '#50d8df', shade: '#197e9a', light: '#d8ffff', ear: '#ff71c8' },
    { name: 'Tuxedo',         body: '#303039', shade: '#111116', light: '#f5f3ee', ear: '#d88da7' },
    { name: 'Golden',         body: '#e9bd50', shade: '#a87b24', light: '#fff0b4', ear: '#ed9b9b' },
];

const CAT_W = 64;
const CAT_H = 48;
const PIXEL = 4;
const WALK_SPEED = 2.0;

function rgba(hex) {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16) / 255,
        parseInt(h.slice(2, 4), 16) / 255,
        parseInt(h.slice(4, 6), 16) / 255, 1];
}

function paintPixel(cr, x, y, color) {
    const [r, g, b, a] = rgba(color);
    cr.setSourceRGBA(r, g, b, a);
    cr.rectangle(x * PIXEL, y * PIXEL, PIXEL, PIXEL);
    cr.fill();
}

function drawCat(area, cr, width, height, state, frame, skinIndex, facing) {
    cr.setOperator(0);
    cr.paint();
    cr.setOperator(2);
    cr.scale(width / CAT_W, height / CAT_H);

    const skin = SKINS[skinIndex] ?? SKINS[0];
    const dark = skin.shade;
    const body = skin.body;
    const light = skin.light;

    // Tail: two-frame wag, with a curled tip.
    const tailY = state === 'sleep' ? 7 : (frame % 2 ? 5 : 6);
    const tail = [
        [12, 7], [10, tailY], [8, tailY - 1], [6, tailY - 1],
        [5, tailY], [6, tailY + 1], [8, tailY + 1],
    ];
    for (const [x, y] of tail)
        paintPixel(cr, x, y, dark);

    // Body and head silhouette.
    const bodyPixels = [
        '....########....',
        '...##########...',
        '..############..',
        '.##############.',
        '.##############.',
        '################',
        '################',
        '.##############.',
        '..############..',
        '...##########...',
    ];
    const bodyY = state === 'sleep' ? 5 : 4;
    bodyPixels.forEach((row, ry) => {
        [...row].forEach((ch, rx) => {
            if (ch === '#')
                paintPixel(cr, rx, bodyY + ry, body);
        });
    });

    // Ears.
    [[3, 2], [4, 1], [5, 2], [10, 2], [11, 1], [12, 2]].forEach(([x, y]) => paintPixel(cr, x, y, dark));
    [[4, 2], [11, 2]].forEach(([x, y]) => paintPixel(cr, x, y, skin.ear));

    // Cheeks / muzzle.
    [[5, 8], [6, 9], [7, 9], [8, 9], [9, 8]].forEach(([x, y]) => paintPixel(cr, x, y, light));

    // Eyes blink occasionally; face direction follows cursor.
    const blink = state === 'sleep' || (state !== 'drag' && frame % 19 === 0);
    const eyeX = facing < 0 ? [5, 9] : [6, 10];
    eyeX.forEach(x => paintPixel(cr, x, 6, blink ? dark : '#25202b'));
    if (!blink) {
        eyeX.forEach(x => paintPixel(cr, x, 5, light));
    }

    // Nose.
    paintPixel(cr, 8, 8, skin.ear);

    // Paws.
    if (state === 'walk' && frame % 2 === 0) {
        [[4, 13], [6, 14], [9, 14], [11, 13]].forEach(([x, y]) => paintPixel(cr, x, y, dark));
    } else {
        [[4, 13], [5, 13], [10, 13], [11, 13]].forEach(([x, y]) => paintPixel(cr, x, y, dark));
    }

    // Small sleep Zs.
    if (state === 'sleep') {
        paintPixel(cr, 14, 1, light);
        paintPixel(cr, 15, 0, light);
    }
}

const PixelCat = GObject.registerClass(
class PixelCat extends St.DrawingArea {
        _init(extension) {
            super._init({
                width: CAT_W,
                height: CAT_H,
                reactive: true,
                can_focus: true,
                track_hover: true,
            });
            this.extension = extension;
            this.frame = 0;
            this.state = 'idle';
            this.facing = 1;
            this.dragging = false;
            this.hovered = false;
            this.set_draw_func((area, cr, width, height) => {
                drawCat(area, cr, width, height, this.state, this.frame,
                    this.extension.settings.get_int('skin'), this.facing);
            });
            this.connect('button-press-event', (_actor, event) => this._press(event));
            this.connect('button-release-event', (_actor, event) => this._release(event));
            this.connect('motion-event', (_actor, event) => this._motion(event));
            this.connect('enter-event', () => {
                this.hovered = true;
                if (!this.dragging && this.state !== 'sleep')
                    this.state = 'curious';
                this.queue_repaint();
                return Clutter.EVENT_PROPAGATE;
            });
            this.connect('leave-event', () => {
                this.hovered = false;
                if (!this.dragging && this.state === 'curious')
                    this.state = 'idle';
                return Clutter.EVENT_PROPAGATE;
            });
        }

        _press(event) {
            if (event.get_button() !== 1)
                return Clutter.EVENT_PROPAGATE;
            const [x, y] = event.get_coords();
            const [ax, ay] = this.get_transformed_position();
            this.dragging = true;
            this.state = 'drag';
            this.dragOffsetX = x - ax;
            this.dragOffsetY = y - ay;
            this.extension.stopWalking();
            this.queue_repaint();
            return Clutter.EVENT_STOP;
        }

        _motion(event) {
            const [x, y] = event.get_coords();
            if (this.dragging) {
                this.set_position(x - this.dragOffsetX, y - this.dragOffsetY);
                this.extension.savePosition();
            } else {
                const [cx] = this.get_transformed_position();
                this.facing = x >= cx + CAT_W / 2 ? 1 : -1;
                if (this.state !== 'sleep')
                    this.queue_repaint();
            }
            return Clutter.EVENT_STOP;
        }

        _release(event) {
            if (!this.dragging)
                return Clutter.EVENT_PROPAGATE;
            this.dragging = false;
            this.state = 'idle';
            this.extension.savePosition();
            this.queue_repaint();
            return Clutter.EVENT_STOP;
        }
    }
);

export default class PixelPawsExtension extends Extension {
    enable() {
        this.settings = this.getSettings();
        this._frame = 0;
        this._direction = 1;
        this._targetX = null;
        this._targetY = null;
        this._lastAction = GLib.get_monotonic_time();
        this._actor = new PixelCat(this);
        const x = this.settings.get_int('position-x');
        const y = this.settings.get_int('position-y');
        const monitor = Main.layoutManager.primaryMonitor;
        this._actor.set_position(
            x < 0 ? monitor.x + monitor.width / 2 : x,
            y < 0 ? monitor.y + monitor.height - CAT_H - 12 : y
        );
        Main.layoutManager.addChrome(this._actor, {
            affectsStruts: false,
            trackFullscreen: false,
        });
        this._skinChanged = this.settings.connect('changed::skin', () => this._actor.queue_repaint());
        this._timer = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 120, () => {
            this._tick();
            return GLib.SOURCE_CONTINUE;
        });
        this._windowSignal = global.display.connect('restacked', () => this._actor.queue_repaint());
    }

    disable() {
        if (this._timer) GLib.source_remove(this._timer);
        if (this._skinChanged) this.settings.disconnect(this._skinChanged);
        if (this._windowSignal) global.display.disconnect(this._windowSignal);
        if (this._actor) {
            this.savePosition();
            Main.layoutManager.removeChrome(this._actor);
            this._actor.destroy();
        }
        this._actor = null;
        this.settings = null;
    }

    savePosition() {
        if (!this._actor || !this.settings) return;
        const [x, y] = this._actor.get_position();
        this.settings.set_int('position-x', Math.round(x));
        this.settings.set_int('position-y', Math.round(y));
    }

    stopWalking() {
        this._targetX = null;
        this._targetY = null;
    }

    _visibleWindows() {
        const workspace = global.workspace_manager.get_active_workspace();
        return global.display.get_tab_list(Meta.TabList.NORMAL_ALL, workspace)
            .filter(w => !w.minimized && w.get_compositor_private())
            .map(w => {
                const r = w.get_frame_rect();
                return { x: r.x, y: r.y, width: r.width, height: r.height };
            })
            .filter(r => r.width > 160 && r.height > 100);
    }

    _findRoof(x, currentY) {
        const roofs = this._visibleWindows()
            .filter(r => x + CAT_W / 2 >= r.x && x + CAT_W / 2 <= r.x + r.width)
            .map(r => ({ x: Math.max(r.x, Math.min(x, r.x + r.width - CAT_W)), y: r.y - CAT_H }))
            .filter(r => r.y >= 0);
        if (!roofs.length) return null;
        roofs.sort((a, b) => Math.abs(a.y - currentY) - Math.abs(b.y - currentY));
        return roofs[0];
    }

    _tick() {
        if (!this._actor) return;
        this._frame++;
        const [x, y] = this._actor.get_position();
        const monitor = Main.layoutManager.findMonitorForActor(this._actor) ?? Main.layoutManager.primaryMonitor;
        const now = GLib.get_monotonic_time();
        const elapsed = (now - this._lastAction) / 1000000;

        if (this._actor.dragging) {
            this._actor.queue_repaint();
            return;
        }

        // Occasionally wake, stretch, then choose a nearby rooftop to explore.
        if (this._actor.state === 'sleep') {
            if (elapsed > 12 + Math.random() * 24) {
                this._actor.state = 'idle';
                this._lastAction = now;
            }
        } else if (this._actor.state === 'idle' && elapsed > 7 + Math.random() * 12) {
            if (Math.random() < 0.28) {
                this._actor.state = 'sleep';
                this._lastAction = now;
            } else {
                this._actor.state = 'walk';
                this._lastAction = now;
                this._chooseDestination(x, y, monitor);
            }
        } else if (this._actor.state === 'walk') {
            const dx = (this._targetX ?? x) - x;
            if (Math.abs(dx) < 3 && Math.abs((this._targetY ?? y) - y) < 3) {
                this._actor.state = 'idle';
                this._lastAction = now;
                this._targetX = null;
                this._targetY = null;
            } else {
                const stepX = Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED);
                const dy = (this._targetY ?? y) - y;
                const stepY = Math.sign(dy) * Math.min(Math.abs(dy), WALK_SPEED * 1.8);
                this._actor.set_position(x + stepX, y + stepY);
                if (dx !== 0) this._actor.facing = Math.sign(dx);
            }
        }

        // If the cat is close to a window edge, prefer the top edge as a perch.
        if (this._actor.state === 'idle' && !this._actor.hovered) {
            const roof = this._findRoof(x, y);
            if (roof && Math.abs(roof.y - y) < 20 && Math.random() < 0.08)
                this._actor.set_position(x, roof.y);
        }

        this._actor.queue_repaint();
    }

    _chooseDestination(x, y, monitor) {
        const windows = this._visibleWindows();
        const candidates = windows.map(r => ({
            x: Math.max(monitor.x, Math.min(
                r.x + Math.random() * Math.max(1, r.width - CAT_W),
                monitor.x + monitor.width - CAT_W)),
            y: Math.max(monitor.y, r.y - CAT_H),
        }));
        candidates.push({
            x: monitor.x + Math.random() * Math.max(1, monitor.width - CAT_W),
            y: monitor.y + monitor.height - CAT_H - 12,
        });
        candidates.sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x));
        const pick = candidates[Math.floor(Math.random() * Math.min(candidates.length, 4))];
        this._targetX = pick.x;
        this._targetY = pick.y;
    }
}
