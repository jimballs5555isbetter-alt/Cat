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
const WALK_SPEED = 2.0;
const JUMP_DURATION = 0.72;
const FOOT_OFFSET = 56;
const GRAVITY = 0.62;
const MAX_FALL_SPEED = 9;
const CLIMB_DURATION = 0.95;
const CURSOR_NOTICE_DISTANCE = 230;
const CURSOR_SCRATCH_DISTANCE = 92;

function px(cr, x, y, color) {
    cr.setSourceRGBA(
        parseInt(color.slice(1, 3), 16) / 255,
        parseInt(color.slice(3, 5), 16) / 255,
        parseInt(color.slice(5, 7), 16) / 255, 1);
    cr.rectangle(x, y, 1, 1);
    cr.fill();
}

function drawCat(cr, width, height, state, frame, skinIndex, facing, jumpProgress, grabPoint = null) {
    cr.save();
    cr.setOperator(0);
    cr.paint();
    cr.setOperator(2);
    cr.scale(width / GRID, height / GRID);

    const s = SKINS[skinIndex] ?? SKINS[0];
    const t = frame;
    const walk = state === 'walk';
    const sleeping = state === 'sleep';
    const jumping = state === 'jump';
    const falling = state === 'fall';
    const climbing = state === 'climb';
    const grooming = state === 'groom';
    const landing = state === 'land';

    let bob = 0;
    let squash = 1;
    let stretch = 1;
    if (walk) bob = [0, -0.15, -0.45, -0.15][t % 4];
    else if (jumping || falling) {
        stretch = 1.08 + Math.sin(Math.PI * jumpProgress) * 0.12;
        squash = 0.94;
    } else if (climbing) bob = [0, -0.15, 0, 0.15][t % 4];
    else if (landing) squash = [0.78, 0.88, 0.96, 1][Math.min(t, 3)];
    else if (sleeping) { bob = Math.sin(t * 0.16) * 0.08; squash = 1.08; stretch = 0.92; }
    else bob = Math.sin(t * 0.12) * 0.08;

    cr.translate(8, 8 + bob);
    cr.scale(facing < 0 ? -1 : 1, 1);
    cr.scale(1 / squash, stretch);
    cr.translate(-8, -8);

    // Long raised tail with a swishing tip.
    const swish = sleeping ? Math.round(Math.sin(t * 0.12)) : Math.round(Math.sin(t * (walk ? 0.7 : 0.2)) * 1.2);
    const tail = sleeping
        ? [[12,10],[13,10],[14,9],[14,8],[13,8],[12,9]]
        : [[12,9],[13,8],[14,7 + swish],[14,6 + swish],[13,5 + swish]];
    tail.forEach(([x,y], i) => px(cr,x,y,i < 2 ? s.shade : s.body));
    px(cr, sleeping ? 12 : 13, sleeping ? 9 : 5 + swish, s.light);

    // Full feline torso: long back, chest, belly and haunches.
    const torso = [
        '.....########...',
        '....##########..',
        '...###########..',
        '...###########..',
        '....##########..',
    ];
    torso.forEach((row, ry) => [...row].forEach((c, rx) => {
        if (c === '#') px(cr,rx,ry + 7,s.body);
    }));
    [[6,8],[7,8],[8,8],[9,8],[6,9],[7,9]].forEach(([x,y]) => px(cr,x,y,s.light));
    [[10,10],[11,10],[5,10]].forEach(([x,y]) => px(cr,x,y,s.shade));
    // Extra coat markings, chest fur and tiny pixel highlights.
    [[8,7],[9,7],[10,8],[11,8]].forEach(([x,y]) => px(cr,x,y,s.light));
    [[5,9],[5,8],[6,7]].forEach(([x,y]) => px(cr,x,y,s.shade));
    px(cr,8,10,s.light); px(cr,9,10,s.light);

    // Four separate legs, animated in alternating pairs.
    const legPoses = [
        [[5,11],[6,12],[10,11],[11,12]],
        [[5,12],[6,11],[10,12],[11,11]],
        [[5,11],[6,12],[10,11],[11,12]],
        [[5,12],[6,11],[10,12],[11,11]],
    ];
    let legs = legPoses[t % 4];
    if (!walk) {
        if (jumping || falling) legs = [[5,10],[6,11],[10,10],[11,11]];
        else if (climbing) legs = [[5,10],[6,9],[10,9],[11,10]];
        else if (sleeping) legs = [[5,11],[6,11],[10,11],[11,11]];
        else legs = [[5,12],[6,12],[10,12],[11,12]];
    }
    legs.forEach(([x,y], i) => {
        px(cr,x,y,i % 2 === 0 ? s.shade : s.body);
        px(cr,x,y + 1,s.shade);
    });

    // Neck and distinct feline head, with two pointed ears.
    const head = [
        '..#...#.........',
        '.###.###........',
        '.########.......',
        '.########.......',
        '.########.......',
        '..######........',
    ];
    head.forEach((row, ry) => [...row].forEach((c, rx) => {
        if (c === '#') px(cr,rx,ry + 3,s.body);
    }));
    [[2,4],[3,4],[6,4],[7,4]].forEach(([x,y]) => px(cr,x,y,s.accent));
    [[4,5],[5,5]].forEach(([x,y]) => px(cr,x,y,s.light));
    [[3,8],[7,8]].forEach(([x,y]) => px(cr,x,y,s.shade));

    // Eye, muzzle, triangular nose and whiskers.
    const blink = sleeping || (t % 96 >= 92 && t % 96 <= 94);
    if (blink) {
        [[4,6],[5,6]].forEach(([x,y]) => px(cr,x,y,s.detail));
    } else {
        px(cr,4,6,'#211923');
        px(cr,5,6,s.light);
    }
    [[3,7],[4,7],[5,7]].forEach(([x,y]) => px(cr,x,y,s.light));
    px(cr,2,7,s.accent);
    // Muzzle freckles and cheek fluff.
    [[2,6],[3,6],[6,7],[7,7]].forEach(([x,y]) => px(cr,x,y,s.light));
    [[0,7],[1,8],[2,8],[3,8]].forEach(([x,y]) => px(cr,x,y,s.light));
    if (state === 'curious' || state === 'scratch') {
        px(cr,4,5,s.accent);
        px(cr,5,5,s.accent);
    }
    if (state === 'chase') {
        px(cr,4,6,s.light);
        px(cr,5,6,s.light);
    }

    // Grooming paw reaches the cheek; climbing paws reach upward.
    if (grooming && Math.floor(t / 7) % 2 === 0)
        [[6,8],[7,7],[7,6]].forEach(([x,y]) => px(cr,x,y,s.light));
    if (climbing) {
        [[5,10],[6,9],[10,9],[11,10]].forEach(([x,y]) => px(cr,x,y,s.light));
    }
    if (state === 'drag') [[3,5],[7,5]].forEach(([x,y]) => px(cr,x,y,s.accent));
    if (sleeping) {
        const z = Math.floor(t / 9) % 3;
        // Closed eyes, relaxed ears and floating Z pixels.
        [[4,6],[5,6]].forEach(([x,y]) => px(cr,x,y,s.detail));
        px(cr,2,3,s.shade);
        px(cr,7,3,s.shade);
        px(cr,12,3 - z,s.light);
        px(cr,13,2 - z,s.light);
    }
    if (state === 'scratch') {
        const pawY = 7 + (Math.floor(t / 3) % 2);
        [[6,pawY],[7,pawY - 1],[8,pawY - 2]].forEach(([x,y]) => px(cr,x,y,s.light));
        if (t % 8 < 4) { px(cr,1,5,s.accent); px(cr,2,4,s.accent); }
    }
    if (state === 'chase' && t % 10 < 5) {
        px(cr,13,4,s.accent);
        px(cr,14,3,s.accent);
    }
    if (jumping) {
        px(cr,1,11,s.light);
        px(cr,2,12,s.light);
    }
    if (state === 'drag' && grabPoint) {
        // A small local stretch at the grabbed patch makes the contact point
        // appear to lift ahead of the rest of the cat while it is carried.
        const gx = Math.max(1, Math.min(GRID - 2, Math.round(grabPoint.x)));
        const gy = Math.max(2, Math.min(GRID - 2, Math.round(grabPoint.y)));
        px(cr, gx, gy - 1, s.light);
        px(cr, gx, gy, s.accent);
        px(cr, gx - 1, gy, s.body);
        px(cr, gx + 1, gy, s.body);
        if (t % 4 < 2) px(cr, gx, gy - 2, s.light);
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
        this._cursorCooldown = 0;
        this.connect('repaint', area => {
            const cr = area.get_context();
            const [width, height] = area.get_surface_size();
            drawCat(
                cr, width, height, this.state, this.frame,
                this.extension.settings.get_int('skin'), this.facing, this.jumpProgress, this.grabPoint);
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
        const [ok, localX, localY] = this.transform_stage_point(px0, py0);
        this.grabPoint = ok ? { x: localX / SIZE * GRID, y: localY / SIZE * GRID } : { x: GRID / 2, y: GRID / 2 };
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
        this._climb = null;
        this._fallVelocity = 0;
    }

    beginIdle() {
        this._lastAction = GLib.get_monotonic_time();
        if (this._actor) {
            this._actor.state = 'idle';
            this._actor.frame = 0;
            this._jump = null;
            this._climb = null;
            this._fallVelocity = 0;
        }
    }

    _visibleWindows() {
        const ws = global.workspace_manager.get_active_workspace();
        return global.display.get_tab_list(Meta.TabList.NORMAL_ALL, ws)
            .filter(w => !w.minimized && w.get_compositor_private())
            .map(w => {
                const r = w.get_frame_rect();
                return { x: r.x, y: r.y, right: r.x + r.width, bottom: r.y + r.height,
                    width: r.width, height: r.height };
            })
            .filter(r => r.width >= 180 && r.height >= 100);
    }

    _platforms(monitor) {
        const windows = this._visibleWindows()
            .filter(r => r.right > monitor.x && r.x < monitor.x + monitor.width &&
                r.y > monitor.y && r.y < monitor.y + monitor.height)
            .map(r => ({ x: Math.max(r.x, monitor.x), right: Math.min(r.right, monitor.x + monitor.width),
                top: r.y, bottom: Math.min(r.bottom, monitor.y + monitor.height), window: true }));
        windows.push({
            x: monitor.x,
            right: monitor.x + monitor.width,
            top: monitor.y + monitor.height - 8,
            bottom: monitor.y + monitor.height,
            window: false,
        });
        return windows;
    }

    _perches(monitor) {
        return this._platforms(monitor).map(p => ({
            x: Math.max(p.x, Math.min((p.x + p.right) / 2 - SIZE / 2, p.right - SIZE)),
            y: p.top - FOOT_OFFSET,
        }));
    }

    _findSupport(x, y, monitor) {
        const center = x + SIZE / 2;
        const feet = y + FOOT_OFFSET;
        return this._platforms(monitor).find(p =>
            center >= p.x + 2 && center <= p.right - 2 &&
            Math.abs(feet - p.top) <= 7) ?? null;
    }

    _findClimbableSide(x, y, monitor) {
        const feet = y + FOOT_OFFSET;
        let best = null;
        for (const p of this._platforms(monitor)) {
            if (!p.window || feet <= p.top + 8 || y >= p.bottom - 8)
                continue;
            const leftX = p.x - SIZE + 8;
            const rightX = p.right - 8;
            const leftGap = Math.abs(x - leftX);
            const rightGap = Math.abs(x - rightX);
            if (leftGap <= 18 && (!best || leftGap < best.gap))
                best = { x: leftX, y: p.top - FOOT_OFFSET, gap: leftGap };
            if (rightGap <= 18 && (!best || rightGap < best.gap))
                best = { x: rightX, y: p.top - FOOT_OFFSET, gap: rightGap };
        }
        return best;
    }

    _startClimb(target, currentY) {
        this._climb = { x: target.x, y0: currentY, y1: target.y, elapsed: 0 };
        this._fallVelocity = 0;
        this._target = null;
        this._actor.state = 'climb';
        this._actor.frame = 0;
    }

    _startFall() {
        this._fallVelocity = 0;
        this._climb = null;
        this._target = null;
        this._actor.state = 'fall';
        this._actor.frame = 0;
    }
    _chooseDestination(x, y, monitor) {
        // Choose the nearest known roof/floor, not a random perch. This keeps
        // wandering predictable and reduces long, surprising drops.
        const choices = this._perches(monitor)
            .filter(p => Math.abs(p.x - x) + Math.abs(p.y - y) > 110)
            .sort((a, b) => (Math.abs(a.x - x) + Math.abs(a.y - y)) -
                (Math.abs(b.x - x) + Math.abs(b.y - y)));
        return choices[0] ?? null;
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
        if (this._actor.dragging) {
            this._actor.queue_repaint();
            return GLib.SOURCE_CONTINUE;
        }
        if (!this.settings.get_boolean('animations-enabled')) {
            this._actor.queue_repaint();
            return GLib.SOURCE_CONTINUE;
        }

        const now = GLib.get_monotonic_time();
        const idleFor = (now - this._lastAction) / 1000000;
        let [x, y] = this._actor.get_position();
        const monitor = Main.layoutManager.findMonitorForActor(this._actor) ?? Main.layoutManager.primaryMonitor;
        const platforms = this._platforms(monitor);
        const floor = monitor.y + monitor.height - FOOT_OFFSET - 8;

        // Read the real desktop pointer. A nearby pointer wakes a sleeping cat;
        // otherwise the cat will approach it or playfully paw at it.
        const [pointerX, pointerY] = global.get_pointer();
        const catCX = x + SIZE / 2;
        const catCY = y + FOOT_OFFSET / 2;
        const pointerDistance = Math.hypot(pointerX - catCX, pointerY - catCY);
        if (this._actor.state === 'sleep' && pointerDistance < CURSOR_NOTICE_DISTANCE) {
            this._actor.state = 'wake';
            this._actor.frame = 0;
            this._lastAction = now;
        } else if (!['sleep', 'wake', 'drag', 'jump', 'fall', 'climb', 'land', 'groom'].includes(this._actor.state) &&
            pointerDistance < CURSOR_SCRATCH_DISTANCE && now > (this._cursorCooldown ?? 0)) {
            this._actor.state = 'scratch';
            this._actor.frame = 0;
            this._cursorCooldown = now + 1800000;
            this._lastAction = now;
        } else if (this._actor.state === 'idle' && pointerDistance < CURSOR_NOTICE_DISTANCE &&
            pointerDistance >= CURSOR_SCRATCH_DISTANCE && this._findSupport(x, y, monitor)) {
            this._actor.state = 'chase';
            this._actor.frame = 0;
        }

        if (this._actor.state === 'jump' && this._jump) {
            this._jump.elapsed += TICK_MS / 1000;
            const t = Math.min(1, this._jump.elapsed / JUMP_DURATION);
            const arc = Math.sin(Math.PI * t) * Math.min(112, Math.abs(this._jump.y1 - this._jump.y0) * 0.5 + 48);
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
        } else if (this._actor.state === 'climb' && this._climb) {
            this._climb.elapsed += TICK_MS / 1000;
            const t = Math.min(1, this._climb.elapsed / CLIMB_DURATION);
            const eased = t * t * (3 - 2 * t);
            this._actor.set_position(
                this._climb.x,
                this._climb.y0 + (this._climb.y1 - this._climb.y0) * eased);
            if (t >= 1) {
                this._actor.set_position(this._climb.x, this._climb.y1);
                this._climb = null;
                this._actor.state = 'land';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'fall') {
            const previousFeet = y + FOOT_OFFSET;
            this._fallVelocity = Math.min(MAX_FALL_SPEED, (this._fallVelocity ?? 0) + GRAVITY);
            y += this._fallVelocity;
            const nextFeet = y + FOOT_OFFSET;
            const center = x + SIZE / 2;
            const landingPlatform = platforms.find(p =>
                center >= p.x + 2 && center <= p.right - 2 &&
                previousFeet <= p.top + 3 && nextFeet >= p.top);
            const side = landingPlatform ? null : this._findClimbableSide(x, y, monitor);
            if (side) {
                this._startClimb(side, y);
            } else if (landingPlatform) {
                y = landingPlatform.top - FOOT_OFFSET;
                this._actor.set_position(x, y);
                this._actor.state = 'land';
                this._actor.frame = 0;
                this._fallVelocity = 0;
                this._lastAction = now;
            } else if (y >= floor) {
                y = floor;
                this._actor.set_position(
                    Math.max(monitor.x, Math.min(x, monitor.x + monitor.width - SIZE)), y);
                this._actor.state = 'land';
                this._actor.frame = 0;
                this._fallVelocity = 0;
                this._lastAction = now;
            } else {
                this._actor.set_position(x, y);
            }
        } else if (this._actor.state === 'scratch') {
            if (this._actor.frame >= 30) {
                this._actor.state = 'idle';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'chase') {
            const dx = pointerX - (x + SIZE / 2);
            if (Math.abs(dx) < 24 || pointerDistance > CURSOR_NOTICE_DISTANCE + 70) {
                this._actor.state = 'scratch';
                this._actor.frame = 0;
            } else {
                const nextX = x + Math.sign(dx) * 2.6;
                const support = this._findSupport(nextX, y, monitor);
                if (support) {
                    this._actor.set_position(nextX, support.top - FOOT_OFFSET);
                    this._actor.facing = Math.sign(dx);
                } else {
                    this._actor.state = 'idle';
                    this._actor.frame = 0;
                }
            }
        } else if (this._actor.state === 'land') {
            if (this._actor.frame >= 5) this.beginIdle();
        } else if (this._actor.state === 'wake') {
            if (this._actor.frame >= 18) this.beginIdle();
        } else if (this._actor.state === 'groom') {
            if (this._actor.frame >= 48) this.beginIdle();
        } else if (this._actor.state === 'sleep') {
            if (idleFor > 18 + Math.random() * 18) {
                this._actor.state = 'wake';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'walk' && this._target) {
            const dx = this._target.x - x;
            const nextX = x + Math.sign(dx) * Math.min(WALK_SPEED, Math.abs(dx));
            const support = this._findSupport(nextX, y, monitor);
            if (!support) {
                this._actor.set_position(nextX, y);
                this._startFall();
            } else {
                this._actor.set_position(nextX, support.top - FOOT_OFFSET);
                if (dx) this._actor.facing = Math.sign(dx);
                if (Math.abs(dx) <= WALK_SPEED) {
                    this._actor.set_position(this._target.x, this._target.y);
                    this._target = null;
                    this._actor.state = 'idle';
                    this._actor.frame = 0;
                    this._lastAction = now;
                }
            }
        } else if (this._actor.state === 'idle' && !this._actor.hovered) {
            // If a window closes or moves away, gravity takes over instead of leaving
            // the cat suspended in mid-air.
            if (!this._findSupport(x, y, monitor)) {
                this._startFall();
            } else if (this.settings.get_boolean('wander-enabled') && idleFor > 5 + Math.random() * 8) {
                const idleChoice = Math.random();
                if (idleChoice < 0.18) {
                    this._actor.state = 'groom';
                    this._actor.frame = 0;
                    this._lastAction = now;
                } else if (idleChoice < 0.38) {
                    this._actor.state = 'sleep';
                    this._actor.frame = 0;
                    this._lastAction = now;
                } else {
                    const target = this._chooseDestination(x, y, monitor);
                    if (target) {
                        this._lastAction = now;
                        const currentPlatform = this._findSupport(x, y, monitor);
                        const targetCenter = target.x + SIZE / 2;
                        const targetPlatform = platforms.find(p =>
                            targetCenter >= p.x + 2 && targetCenter <= p.right - 2 &&
                            Math.abs(target.y + FOOT_OFFSET - p.top) <= 7);
                        const samePlatform = currentPlatform && targetPlatform &&
                            currentPlatform.x === targetPlatform.x &&
                            currentPlatform.right === targetPlatform.right &&
                            currentPlatform.top === targetPlatform.top;
                        if (!samePlatform) {
                            this._startJump(target);
                        } else {
                            this._target = target;
                            this._actor.state = 'walk';
                            this._actor.frame = 0;
                        }
                    }
                }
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
