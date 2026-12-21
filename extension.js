import Clutter from 'gi://Clutter';
import GObject from 'gi://GObject';
import GLib from 'gi://GLib';
import Meta from 'gi://Meta';
import St from 'gi://St';

import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const SKINS = [
    { name: 'Classic Ginger', body: '#d98235', shade: '#a94f24', light: '#ffe0a6', accent: '#f4a0a0', detail: '#6f351e' },
    { name: 'Midnight', body: '#343746', shade: '#171923', light: '#cbd5ef', accent: '#b66c9c', detail: '#10121a' },
    { name: 'Snowball', body: '#e9edf2', shade: '#aeb8c6', light: '#ffffff', accent: '#e99db7', detail: '#707d91' },
    { name: 'Void', body: '#292334', shade: '#100d18', light: '#d9c9ff', accent: '#a87de0', detail: '#08070d' },
    { name: 'Mochi', body: '#d6b9a1', shade: '#9b7867', light: '#fff0d8', accent: '#d98e9e', detail: '#735447' },
    { name: 'Mint', body: '#83cbb2', shade: '#438c78', light: '#d8fff0', accent: '#ed9fba', detail: '#285d51' },
    { name: 'Lavender', body: '#aa91d8', shade: '#7155a5', light: '#eee3ff', accent: '#f0a6cb', detail: '#4c3679' },
    { name: 'Cyber', body: '#50d8df', shade: '#197e9a', light: '#d8ffff', accent: '#ff71c8', detail: '#10536b' },
    { name: 'Tuxedo', body: '#303039', shade: '#111116', light: '#f5f3ee', accent: '#d88da7', detail: '#08080b' },
    { name: 'Golden', body: '#e9bd50', shade: '#a87b24', light: '#fff0b4', accent: '#ed9b9b', detail: '#765018' },
];
const SIZE = 64;
const GRID = 16;
const TICK_MS = 33; // 30 FPS target; real frame delivery depends on GNOME scheduling.
const WALK_SPEED = 2.2;
const JUMP_DURATION = 0.72;

function px(cr, x, y, color) {
    cr.setSourceRGBA(
        parseInt(color.slice(1, 3), 16) / 255,
        parseInt(color.slice(3, 5), 16) / 255,
        parseInt(color.slice(5, 7), 16) / 255, 1);
    cr.rectangle(x, y, 1, 1);
    cr.fill();
}

function drawCat(cr, width, height, state, frame, skinIndex, facing, jumpProgress) {
    cr.save();
    cr.setOperator(0);
    cr.paint();
    cr.setOperator(2);
    cr.scale(width / GRID, height / GRID);
    const s = SKINS[skinIndex] ?? SKINS[0];
    let bob = 0, squash = 1, stretch = 1;
    if (state === 'walk') bob = [0, -0.25, -0.6, -0.25, 0, 0][frame % 6];
    if (state === 'jump') {
        stretch = 1 + Math.sin(Math.PI * jumpProgress) * 0.24;
        squash = 1 - Math.sin(Math.PI * jumpProgress) * 0.10;
    }
    if (state === 'land') squash = [0.78, 0.88, 0.96, 1][Math.min(frame, 3)];
    if (state === 'sleep') squash = 0.95 + Math.sin(frame * 0.15) * 0.025;
    if (state === 'wake') stretch = [0.82, 0.92, 1.08, 1.02, 1][Math.min(frame, 4)];
    if (state === 'idle' || state === 'curious') bob = Math.sin(frame * 0.12) * 0.12;

    cr.translate(8, 8 + bob);
    cr.scale(facing < 0 ? -1 : 1, 1);
    cr.scale(1 / squash, stretch);
    cr.translate(-8, -8);

    const wag = state === 'sleep' ? 0 : Math.round(Math.sin(frame * (state === 'walk' ? 0.9 : 0.22)) * 1.5);
    [[3, 9], [2, 8], [2, 7 - wag], [3, 6 - wag], [4, 6 - wag]].forEach(([x, y]) => px(cr, x, y, s.shade));
    px(cr, 2, 7 - wag, s.body);

    [[5, 3], [5, 2], [6, 3], [10, 3], [10, 2], [11, 3]].forEach(([x, y]) => px(cr, x, y, s.shade));
    [[6, 3], [10, 3]].forEach(([x, y]) => px(cr, x, y, s.accent));

    const rows = [
        '....########....',
        '...##########...',
        '..############..',
        '..############..',
        '..############..',
        '..############..',
        '...##########...',
        '....########....',
    ];
    rows.forEach((row, ry) => [...row].forEach((c, rx) => {
        if (c === '#') px(cr, rx, ry + 4, s.body);
    }));

    [[7, 10], [8, 10], [9, 10], [6, 8], [10, 8]].forEach(([x, y], i) =>
        px(cr, x, y, i < 3 ? s.light : s.accent));
    const blink = state === 'sleep' || (frame % 37 >= 35 && state !== 'wake');
    [[6, 7], [10, 7]].forEach(([x, y]) => px(cr, x, y, blink ? s.detail : '#25202b'));
    if (!blink) [[6, 6], [10, 6]].forEach(([x, y]) => px(cr, x, y, s.light));
    px(cr, 8, 9, s.accent);
    px(cr, 7, 9, s.light);
    px(cr, 9, 9, s.light);

    // Small signature markings distinguish the individual skins.
    if (skinIndex === 0 || skinIndex === 9)
        [[5, 5], [6, 4], [10, 4], [11, 5]].forEach(([x, y]) => px(cr, x, y, s.detail));
    if (skinIndex === 8)
        [[7, 5], [8, 5], [9, 5], [8, 6]].forEach(([x, y]) => px(cr, x, y, s.light));
    if (skinIndex === 7 || skinIndex === 3)
        [[5, 5], [11, 5], [8, 4]].forEach(([x, y]) => px(cr, x, y, s.accent));

    if (state === 'walk') {
        const poses = [
            [[5, 12], [6, 13], [9, 13], [10, 12]],
            [[5, 13], [6, 12], [9, 12], [10, 13]],
            [[4, 12], [6, 13], [9, 13], [11, 12]],
            [[5, 13], [6, 12], [9, 12], [10, 13]],
            [[5, 12], [6, 13], [9, 13], [10, 12]],
            [[4, 13], [6, 12], [9, 12], [11, 13]],
        ];
        poses[frame % 6].forEach(([x, y]) => px(cr, x, y, s.shade));
    } else if (state === 'jump') {
        [[5, 12], [6, 13], [9, 13], [10, 12]].forEach(([x, y]) => px(cr, x, y, s.shade));
    } else {
        [[5, 12], [6, 12], [9, 12], [10, 12]].forEach(([x, y]) => px(cr, x, y, s.shade));
    }
    if (state === 'sleep') {
        px(cr, 13, 2 + (Math.floor(frame / 8) % 2), s.light);
        px(cr, 14, 1 + (Math.floor(frame / 8) % 2), s.light);
    }
    if (state === 'curious') {
        px(cr, 12, 5, s.light);
        px(cr, 13, 4, s.light);
    }
    cr.restore();
}

const PixelCat = GObject.registerClass(
class PixelCat extends St.DrawingArea {
    _init(extension) {
        super._init({ width: SIZE, height: SIZE, reactive: true, can_focus: true, track_hover: true });
        this.extension = extension;
        this.state = 'idle';
        this.frame = 0;
        this.facing = 1;
        this.dragging = false;
        this.hovered = false;
        this.jumpProgress = 0;
        this.connect('repaint', area => {
            const cr = area.get_context();
            const [width, height] = area.get_surface_size();
            drawCat(
                cr, width, height, this.state, this.frame,
                this.extension.settings.get_int('skin'), this.facing, this.jumpProgress);
            area.release_context(cr);
        });
        this.connect('button-press-event', (_a, event) => this._press(event));
        this.connect('button-release-event', (_a, event) => this._release(event));
        this.connect('motion-event', (_a, event) => this._motion(event));
        this.connect('enter-event', () => {
            this.hovered = true;
            if (!this.dragging && !['sleep', 'wake'].includes(this.state)) this.state = 'curious';
            return Clutter.EVENT_PROPAGATE;
        });
        this.connect('leave-event', () => {
            this.hovered = false;
            if (this.state === 'curious') this.state = 'idle';
            return Clutter.EVENT_PROPAGATE;
        });
    }

    _press(event) {
        if (event.get_button() !== 1) return Clutter.EVENT_PROPAGATE;
        const [px0, py0] = event.get_coords();
        const [ax, ay] = this.get_transformed_position();
        this.dragging = true;
        this.state = 'drag';
        this.dragOffsetX = px0 - ax;
        this.dragOffsetY = py0 - ay;
        this.extension.stopMotion();
        return Clutter.EVENT_STOP;
    }

    _motion(event) {
        const [px0, py0] = event.get_coords();
        if (this.dragging) {
            this.set_position(px0 - this.dragOffsetX, py0 - this.dragOffsetY);
            this.extension.savePosition();
        } else {
            const [cx] = this.get_transformed_position();
            this.facing = px0 >= cx + SIZE / 2 ? 1 : -1;
        }
        return Clutter.EVENT_STOP;
    }

    _release(event) {
        if (!this.dragging) return Clutter.EVENT_PROPAGATE;
        this.dragging = false;
        this.state = 'idle';
        this.extension.savePosition();
        this.extension.beginIdle();
        return Clutter.EVENT_STOP;
    }
});

export default class PixelPawsExtension extends Extension {
    enable() {
        this.settings = this.getSettings();
        this._lastAction = GLib.get_monotonic_time();
        this._actor = new PixelCat(this);
        const monitor = Main.layoutManager.primaryMonitor;
        const sx = this.settings.get_int('position-x');
        const sy = this.settings.get_int('position-y');
        this._actor.set_position(
            sx < 0 ? monitor.x + Math.floor((monitor.width - SIZE) / 2) : sx,
            sy < 0 ? monitor.y + monitor.height - SIZE - 16 : sy);
        Main.layoutManager.addChrome(this._actor, { affectsStruts: false, trackFullscreen: false });
        this._skinChanged = this.settings.connect('changed::skin', () => this._actor?.queue_repaint());
        this._animationChanged = this.settings.connect('changed::animations-enabled', () => {
            if (!this.settings.get_boolean('animations-enabled')) {
                this._actor.state = 'idle';
                this._actor.frame = 0;
                this._jump = null;
                this._target = null;
            }
        });
        this._windowSignal = global.display.connect('restacked', () => this._refreshRoofs());
        this._workspaceSignal = global.workspace_manager.connect('active-workspace-changed', () => this._refreshRoofs());
        this._timer = GLib.timeout_add(GLib.PRIORITY_DEFAULT, TICK_MS, () => {
            this._tick();
            return GLib.SOURCE_CONTINUE;
        });
    }

    disable() {
        if (this._timer) GLib.source_remove(this._timer);
        if (this._skinChanged) this.settings.disconnect(this._skinChanged);
        if (this._animationChanged) this.settings.disconnect(this._animationChanged);
        if (this._windowSignal) global.display.disconnect(this._windowSignal);
        if (this._workspaceSignal) global.workspace_manager.disconnect(this._workspaceSignal);
        if (this._actor) {
            this.savePosition();
            Main.layoutManager.removeChrome(this._actor);
            this._actor.destroy();
        }
        this._actor = null;
        this.settings = null;
        this._timer = null;
    }

    savePosition() {
        if (!this._actor || !this.settings) return;
        const [x, y] = this._actor.get_position();
        this.settings.set_int('position-x', Math.round(x));
        this.settings.set_int('position-y', Math.round(y));
    }

    stopMotion() {
        this._target = null;
        this._jump = null;
    }

    beginIdle() {
        this._lastAction = GLib.get_monotonic_time();
        if (this._actor) {
            this._actor.state = 'idle';
            this._actor.frame = 0;
        }
    }

    _visibleWindows() {
        const ws = global.workspace_manager.get_active_workspace();
        return global.display.get_tab_list(Meta.TabList.NORMAL_ALL, ws)
            .filter(w => !w.minimized && w.get_compositor_private())
            .map(w => {
                const r = w.get_frame_rect();
                return { x: r.x, y: r.y, width: r.width, height: r.height };
            })
            .filter(r => r.width >= 180 && r.height >= 100);
    }

    _perches(monitor) {
        const points = this._visibleWindows().map(r => ({
            x: Math.max(monitor.x, Math.min(r.x + r.width / 2 - SIZE / 2, monitor.x + monitor.width - SIZE)),
            y: Math.max(monitor.y + 8, r.y - SIZE + 12),
        }));
        points.push({
            x: monitor.x + (monitor.width - SIZE) / 2,
            y: monitor.y + monitor.height - SIZE - 16,
        });
        return points;
    }

    _chooseDestination(x, y, monitor) {
        const choices = this._perches(monitor)
            .filter(p => Math.abs(p.x - x) + Math.abs(p.y - y) > 110)
            .sort((a, b) => (Math.abs(a.x - x) + Math.abs(a.y - y)) -
                (Math.abs(b.x - x) + Math.abs(b.y - y)));
        return choices.length ? choices[Math.floor(Math.random() * Math.min(choices.length, 3))] : null;
    }

    _startJump(target) {
        const [x, y] = this._actor.get_position();
        this._jump = { x0: x, y0: y, x1: target.x, y1: target.y, elapsed: 0 };
        this._actor.jumpProgress = 0;
        this._actor.state = 'jump';
        this._actor.frame = 0;
        this._actor.facing = target.x >= x ? 1 : -1;
    }

    _tick() {
        if (!this._actor) return GLib.SOURCE_REMOVE;
        this._actor.frame++;
        if (this._actor.dragging) return GLib.SOURCE_CONTINUE;
        if (!this.settings.get_boolean('animations-enabled')) {
            this._actor.queue_repaint();
            return GLib.SOURCE_CONTINUE;
        }

        const now = GLib.get_monotonic_time();
        const idleFor = (now - this._lastAction) / 1000000;
        const [x, y] = this._actor.get_position();
        const monitor = Main.layoutManager.findMonitorForActor(this._actor) ?? Main.layoutManager.primaryMonitor;

        if (this._actor.state === 'jump' && this._jump) {
            this._jump.elapsed += TICK_MS / 1000;
            const t = Math.min(1, this._jump.elapsed / JUMP_DURATION);
            const arc = Math.sin(Math.PI * t) * Math.min(100, Math.abs(this._jump.y1 - this._jump.y0) * 0.45 + 42);
            this._actor.jumpProgress = t;
            this._actor.set_position(
                this._jump.x0 + (this._jump.x1 - this._jump.x0) * t,
                this._jump.y0 + (this._jump.y1 - this._jump.y0) * t - arc);
            if (t >= 1) {
                this._actor.set_position(this._jump.x1, this._jump.y1);
                this._jump = null;
                this._actor.state = 'land';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'land') {
            if (this._actor.frame >= 5) this.beginIdle();
        } else if (this._actor.state === 'wake') {
            if (this._actor.frame >= 18) this.beginIdle();
        } else if (this._actor.state === 'sleep') {
            if (idleFor > 18 + Math.random() * 18) {
                this._actor.state = 'wake';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'idle' && !this._actor.hovered &&
            this.settings.get_boolean('wander-enabled') && idleFor > 5 + Math.random() * 8) {
            if (Math.random() < 0.3) {
                this._actor.state = 'sleep';
                this._actor.frame = 0;
                this._lastAction = now;
            } else {
                const target = this._chooseDestination(x, y, monitor);
                if (target) {
                    this._lastAction = now;
                    if (Math.abs(target.y - y) > 48) this._startJump(target);
                    else {
                        this._target = target;
                        this._actor.state = 'walk';
                        this._actor.frame = 0;
                    }
                }
            }
        } else if (this._actor.state === 'walk' && this._target) {
            const dx = this._target.x - x;
            const dy = this._target.y - y;
            this._actor.set_position(
                x + Math.sign(dx) * Math.min(WALK_SPEED, Math.abs(dx)),
                y + Math.sign(dy) * Math.min(1.1, Math.abs(dy)));
            if (dx) this._actor.facing = Math.sign(dx);
            if (Math.abs(dx) <= WALK_SPEED && Math.abs(dy) <= 2) {
                this._actor.set_position(this._target.x, this._target.y);
                this._target = null;
                this._actor.state = 'idle';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        }

        this._actor.queue_repaint();
        return GLib.SOURCE_CONTINUE;
    }

    _refreshRoofs() {
        if (this._actor?.state === 'walk') {
            this.stopMotion();
            this.beginIdle();
        }
    }
}
