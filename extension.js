import Clutter from 'gi://Clutter';
import GObject from 'gi://GObject';
import GLib from 'gi://GLib';
import Meta from 'gi://Meta';
import St from 'gi://St';

import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const SKINS = [
    // Breed-inspired silhouettes, coats, markings and tails; each entry changes more than its palette.
    { name: 'Classic Ginger', body: '#d98235', shade: '#a94f24', light: '#ffe0a6', accent: '#f4a0a0', detail: '#6f351e', fur:'short', pattern:'mackerel', build:'athletic', tail:'long', ears:'normal' },
    { name: 'Midnight Bombay', body: '#252631', shade: '#101117', light: '#7f879c', accent: '#a879a9', detail: '#08090e', fur:'sleek', pattern:'solid', build:'sleek', tail:'long', ears:'large' },
    { name: 'Snowshoe', body: '#e9edf2', shade: '#aeb8c6', light: '#ffffff', accent: '#e99db7', detail: '#707d91', fur:'short', pattern:'points', build:'normal', tail:'long', ears:'normal' },
    { name: 'Persian Smoke', body: '#625b70', shade: '#302b3c', light: '#d9c9e9', accent: '#b68cae', detail: '#201c2a', fur:'long', pattern:'smoke', build:'cobby', tail:'plume', ears:'small' },
    { name: 'Mochi Ragdoll', body: '#d6b9a1', shade: '#9b7867', light: '#fff0d8', accent: '#d98e9e', detail: '#735447', fur:'silky', pattern:'mitted', build:'large', tail:'plume', ears:'normal' },
    { name: 'Mint Devon Rex', body: '#83cbb2', shade: '#438c78', light: '#d8fff0', accent: '#ed9fba', detail: '#285d51', fur:'rex', pattern:'solid', build:'slim', tail:'long', ears:'large' },
    { name: 'Lilac British Shorthair', body: '#aa91d8', shade: '#7155a5', light: '#eee3ff', accent: '#f0a6cb', detail: '#4c3679', fur:'plush', pattern:'solid', build:'cobby', tail:'thick', ears:'small' },
    { name: 'Cyber Sphynx', body: '#b77d91', shade: '#754b63', light: '#f4c5c8', accent: '#ff71c8', detail: '#513044', fur:'hairless', pattern:'wrinkles', build:'lean', tail:'whip', ears:'large' },
    { name: 'Tuxedo', body: '#303039', shade: '#111116', light: '#f5f3ee', accent: '#d88da7', detail: '#08080b', fur:'short', pattern:'tuxedo', build:'athletic', tail:'long', ears:'normal' },
    { name: 'Golden Somali', body: '#e9bd50', shade: '#a87b24', light: '#fff0b4', accent: '#ed9b9b', detail: '#765018', fur:'long', pattern:'ticked', build:'athletic', tail:'plume', ears:'tufted' },
    { name: 'Maine Coon', body: '#8b7768', shade: '#51443d', light: '#e5d4bd', accent: '#d89aa7', detail: '#352b28', fur:'shaggy', pattern:'classic', build:'giant', tail:'plume', ears:'tufted' },
    { name: 'Siamese', body: '#ead8bb', shade: '#8b6a62', light: '#fff4df', accent: '#b77f8e', detail: '#57404a', fur:'short', pattern:'points', build:'slender', tail:'whip', ears:'large' },
    { name: 'Bengal Rosette', body: '#d69b55', shade: '#75452c', light: '#ffe0a1', accent: '#df9b9d', detail: '#482c20', fur:'sleek', pattern:'rosettes', build:'muscular', tail:'long', ears:'small' },
    { name: 'Calico Patchwork', body: '#f0e5d4', shade: '#8e5137', light: '#fff9e9', accent: '#d88e9d', detail: '#392c29', fur:'short', pattern:'calico', build:'normal', tail:'long', ears:'normal' },
    { name: 'Russian Blue', body: '#78899e', shade: '#435367', light: '#dce8f2', accent: '#c38ca5', detail: '#293544', fur:'dense', pattern:'solid', build:'slim', tail:'long', ears:'large' },
    { name: 'Scottish Fold', body: '#b9a5a0', shade: '#75615f', light: '#f4e5dd', accent: '#d994a8', detail: '#4a3b3c', fur:'plush', pattern:'classic', build:'round', tail:'thick', ears:'folded' },
    { name: 'Norwegian Forest', body: '#a5a09a', shade: '#5b5a5b', light: '#f1e9df', accent: '#d79eaa', detail: '#3e3d40', fur:'double', pattern:'tabby', build:'large', tail:'plume', ears:'tufted' },
    { name: 'Turkish Angora', body: '#f1eee8', shade: '#b9b4b1', light: '#ffffff', accent: '#e5a3bd', detail: '#77717b', fur:'silky', pattern:'solid', build:'slender', tail:'plume', ears:'large' },
    { name: 'Abyssinian', body: '#b87943', shade: '#71452d', light: '#f3c78e', accent: '#d995a0', detail: '#482e23', fur:'short', pattern:'ticked', build:'athletic', tail:'long', ears:'large' },
    { name: 'American Shorthair', body: '#a5a9ad', shade: '#626c78', light: '#f0f0eb', accent: '#d59aaa', detail: '#3d4651', fur:'dense', pattern:'classic', build:'stocky', tail:'thick', ears:'normal' },
    { name: 'Bicolor Van', body: '#f3eee5', shade: '#9e6250', light: '#ffffff', accent: '#d992a4', detail: '#5a3a35', fur:'silky', pattern:'van', build:'normal', tail:'plume', ears:'normal' },
    { name: 'Japanese Bobtail', body: '#f1e8dd', shade: '#34313a', light: '#ffffff', accent: '#d990a7', detail: '#27232d', fur:'short', pattern:'calico', build:'slim', tail:'bob', ears:'large' },
    { name: 'Manx', body: '#c6b9a8', shade: '#796b60', light: '#f7ead6', accent: '#d69aaa', detail: '#4d433e', fur:'double', pattern:'mackerel', build:'round', tail:'bob', ears:'normal' },
    { name: 'Selkirk Curly', body: '#9b8290', shade: '#5f4b5c', light: '#ead9e6', accent: '#dfa1b6', detail: '#3e3040', fur:'curly', pattern:'solid', build:'cobby', tail:'plume', ears:'small' },
    { name: 'Cornish Rex', body: '#c28b6e', shade: '#805643', light: '#f4d0b5', accent: '#d99aab', detail: '#52382e', fur:'wavy', pattern:'solid', build:'slender', tail:'whip', ears:'huge' },
    { name: 'Toyger', body: '#d98b42', shade: '#713d28', light: '#ffe1aa', accent: '#d993a2', detail: '#43271e', fur:'short', pattern:'bold-stripes', build:'muscular', tail:'thick', ears:'round' },
    { name: 'Egyptian Mau', body: '#a8a9a2', shade: '#62655f', light: '#eff0dc', accent: '#d89cac', detail: '#3c403c', fur:'short', pattern:'spots', build:'athletic', tail:'ringed', ears:'large' },
    { name: 'Tortoiseshell', body: '#a96a42', shade: '#44302c', light: '#e6bd83', accent: '#d98ea2', detail: '#302126', fur:'short', pattern:'tortie', build:'normal', tail:'long', ears:'normal' },
    { name: 'Chinchilla Silver', body: '#c4c8cf', shade: '#777f8d', light: '#ffffff', accent: '#e3a4bb', detail: '#505966', fur:'plush', pattern:'tipped', build:'round', tail:'plume', ears:'small' },
    { name: 'Oriental Shorthair', body: '#5c596d', shade: '#302d3d', light: '#c9c2d9', accent: '#d99ab5', detail: '#211f2c', fur:'sleek', pattern:'solid', build:'ultra-slim', tail:'whip', ears:'huge' },
    { name: 'Birman', body: '#ead7bd', shade: '#8a7066', light: '#fff4e2', accent: '#d99aaa', detail: '#57434a', fur:'silky', pattern:'mitted-points', build:'large', tail:'plume', ears:'normal' },
    { name: 'Chartreux', body: '#718397', shade: '#3d5065', light: '#d5e0e8', accent: '#c48fa4', detail: '#2b3949', fur:'woolly', pattern:'solid', build:'cobby', tail:'thick', ears:'normal' },
    { name: 'LaPerm', body: '#c28d62', shade: '#79533e', light: '#f5d6ae', accent: '#d99bad', detail: '#4b332a', fur:'curly', pattern:'mackerel', build:'slim', tail:'plume', ears:'tufted' },
    { name: 'Savannah', body: '#d5b477', shade: '#755738', light: '#f7e2b4', accent: '#d79aa6', detail: '#493522', fur:'short', pattern:'large-spots', build:'tall', tail:'ringed', ears:'huge' },
    { name: 'Highland Lynx', body: '#b88e6e', shade: '#71513f', light: '#f1d7b6', accent: '#d99aaa', detail: '#4a342c', fur:'shaggy', pattern:'classic', build:'stocky', tail:'bob', ears:'tufted' },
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
    let tail = sleeping
        ? [[12,10],[13,10],[14,9],[14,8],[13,8],[12,9]]
        : [[12,9],[13,8],[14,7 + swish],[14,6 + swish],[13,5 + swish]];
    if (s.tail === 'plume') tail = [[12,9],[13,8],[14,7+swish],[15,6+swish],[15,5+swish],[14,4+swish],[13,5+swish],[14,6+swish]];
    if (s.tail === 'bob') tail = [[12,9],[13,8],[14,8],[14,9]];
    if (s.tail === 'whip') tail = [[12,9],[13,8],[14,7+swish],[15,6+swish],[15,5+swish]];
    if (s.tail === 'thick') tail = [[12,9],[13,8],[14,7+swish],[15,6+swish],[15,7+swish],[14,8+swish]];
    if (s.tail === 'ringed') tail = [[12,9],[13,8],[14,7+swish],[15,6+swish],[15,5+swish]];
    tail.forEach(([x,y], i) => px(cr,x,y,(i % 3 === 1 && s.pattern !== 'solid') ? s.shade : (i < 2 ? s.shade : s.body)));
    px(cr, sleeping ? 12 : 13, sleeping ? 9 : 5 + swish, s.light);
    if (s.tail === 'plume') [[13,4+swish],[14,3+swish],[15,4+swish]].forEach(([x,y]) => px(cr,x,y,s.light));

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
    // Breed-specific silhouette and coat texture.
    if (['cobby','round','stocky','large','giant'].includes(s.build)) {
        [[4,8],[4,9],[12,8],[12,9],[7,11],[8,11]].forEach(([x,y]) => px(cr,x,y,s.body));
    } else if (['slender','ultra-slim','lean','tall','slim'].includes(s.build)) {
        [[4,9],[12,9],[6,11],[11,11]].forEach(([x,y]) => px(cr,x,y,s.shade));
    }
    if (s.fur === 'long' || s.fur === 'shaggy' || s.fur === 'double' || s.fur === 'plush') {
        [[4,7],[5,6],[6,6],[7,6],[9,6],[10,6],[11,6],[12,7],[4,10],[12,10]].forEach(([x,y]) => px(cr,x,y,s.body));
        [[5,11],[7,11],[9,11],[11,11]].forEach(([x,y]) => px(cr,x,y,s.shade));
    }
    if (s.fur === 'rex' || s.fur === 'curly' || s.fur === 'wavy') {
        [[5,7],[7,6],[9,7],[11,6],[6,10],[8,11],[10,10]].forEach(([x,y],i) => px(cr,x,y,i%2?s.light:s.shade));
    }
    if (s.fur === 'hairless') {
        [[6,7],[8,7],[10,7],[7,9],[9,9]].forEach(([x,y]) => px(cr,x,y,s.shade));
    }
    const marks = {
        mackerel:[[7,7],[9,8],[11,9]], classic:[[6,7],[9,8],[11,7]],
        tabby:[[6,7],[8,8],[10,7]], 'bold-stripes':[[6,7],[8,7],[10,8],[12,7]],
        rosettes:[[7,8],[10,8],[8,9]], spots:[[6,7],[9,8],[11,7],[7,10]],
        'large-spots':[[6,8],[9,7],[11,9]], ticked:[[6,7],[8,8],[10,7],[11,9]],
        calico:[[5,7],[10,8],[7,10]], tortie:[[5,8],[8,7],[11,9]],
        classic:[[6,7],[9,8],[11,7]], tuxedo:[[8,9],[9,9]],
        van:[[9,8],[10,8]], 'mitted-points':[[5,8],[11,8]],
        points:[[5,8],[11,8]], 'smoke':[[6,8],[8,9],[10,8]],
        'tipped':[[6,7],[8,7],[10,7],[11,8]], wrinkles:[[6,8],[8,9],[10,8]],
    }[s.pattern] ?? [];
    marks.forEach(([x,y],i) => px(cr,x,y,i%2===0?s.shade:s.detail));
    if (s.pattern === 'tuxedo' || s.pattern === 'mitted-points') {
        [[7,8],[8,8],[9,8],[8,9]].forEach(([x,y]) => px(cr,x,y,s.light));
    }
    if (s.pattern === 'calico' || s.pattern === 'tortie') {
        [[5,8],[6,7],[10,9],[11,8]].forEach(([x,y],i) => px(cr,x,y,i%2?s.body:s.shade));
    }
    if (s.pattern === 'rosettes' || s.pattern === 'large-spots') {
        [[6,8],[10,8]].forEach(([x,y]) => { px(cr,x,y,s.shade); px(cr,x+1,y,s.light); });
    }
    [[6,8],[7,8],[8,8],[9,8],[6,9],[7,9]].forEach(([x,y]) => px(cr,x,y,s.light));
    [[10,10],[11,10],[5,10]].forEach(([x,y]) => px(cr,x,y,s.shade));
    // Extra coat markings, chest fur and tiny pixel highlights.
    [[8,7],[9,7],[10,8],[11,8]].forEach(([x,y]) => px(cr,x,y,s.light));
    [[5,9],[5,8],[6,7]].forEach(([x,y]) => px(cr,x,y,s.shade));
    px(cr,8,10,s.light); px(cr,9,10,s.light);

    // Four separate legs, animated in alternating pairs.
    // Six-frame diagonal gait: fore and hind legs alternate with a clear stride.
    const phase = t % 6;
    const stride = [-1, 0, 1, 1, 0, -1][phase];
    const lift = [0, 1, 1, 0, -1, -1][phase];
    let legs = [
        [5, 11 + lift], [6, 12 - lift],
        [10, 11 - lift], [11, 12 + lift],
    ];
    if (walk) {
        legs = [
            [5, 11 + lift], [6, 12 - lift],
            [10, 11 - lift], [11, 12 + lift],
        ];
        if (s.build === 'tall' || s.build === 'giant') legs = legs.map(([x,y]) => [x, y + (x < 8 ? 0 : 0)]);
    } else if (jumping || falling) {
        legs = [[5,10],[6,11],[10,10],[11,11]];
    } else if (climbing) {
        legs = [[5,10],[6,9],[10,9],[11,10]];
    } else if (sleeping) {
        legs = [[5,11],[6,11],[10,11],[11,11]];
    } else {
        legs = [[5,12],[6,12],[10,12],[11,12]];
    }
    legs.forEach(([x,y], i) => {
        const legColor = (i === 0 || i === 3) ? s.shade : s.body;
        px(cr,x,y,legColor);
        px(cr,x,y+1,s.shade);
        if (s.fur === 'long' || s.fur === 'shaggy' || s.fur === 'double')
            px(cr,x,y-1,s.body);
        // Tiny paw/toe highlight makes each foot read as a moving limb.
        if (walk && phase % 3 === 0) px(cr,x + (i < 2 ? -1 : 1),y+1,s.light);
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
    if (s.ears === 'folded') {
        [[2,3],[3,3],[6,3],[7,3]].forEach(([x,y]) => px(cr,x,y,s.shade));
    } else if (s.ears === 'tufted' || s.ears === 'huge') {
        [[1,2],[2,2],[7,2],[8,2],[1,3],[8,3]].forEach(([x,y]) => px(cr,x,y,s.body));
    } else if (s.ears === 'small') {
        [[2,4],[6,4]].forEach(([x,y]) => px(cr,x,y,s.body));
    }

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
    // Three fine whiskers extend from the muzzle; mirror follows the facing.
    [[0,6],[1,6],[0,9],[1,9],[2,10]].forEach(([x,y]) => px(cr,x,y,s.light));
    if (s.fur === 'hairless' || s.fur === 'rex') {
        [[1,5],[2,5],[7,5],[8,5]].forEach(([x,y]) => px(cr,x,y,s.shade));
    }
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
    if (state === 'drag') {
        // Raised scruff and alert ears while being picked up.
        [[3,5],[7,5],[4,4],[6,4]].forEach(([x,y]) => px(cr,x,y,s.accent));
        [[11,2],[12,1],[13,2],[12,3]].forEach(([x,y]) => px(cr,x,y,s.light));
        px(cr,13,1,s.accent); // !!! marker
    }
    if (sleeping) {
        const z = Math.floor(t / 9) % 3;
        // Closed eyes, relaxed ears and floating Z pixels.
        [[4,6],[5,6]].forEach(([x,y]) => px(cr,x,y,s.detail));
        px(cr,2,3,s.shade);
        px(cr,7,3,s.shade);
        px(cr,12,3 - z,s.light);
        px(cr,13,2 - z,s.light);
        px(cr,14,1 - z,s.light); // floating Zzz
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

const ThoughtBubble = GObject.registerClass(
class ThoughtBubble extends St.DrawingArea {
    _init() {
        super._init({ width: 54, height: 43, reactive: false });
        this.visible = false;
        this.connect('repaint', area => {
            const cr = area.get_context();
            const [w,h] = area.get_surface_size();
            cr.save();
            cr.scale(w/54,h/43);
            cr.setSourceRGBA(0.98,0.98,1,0.98);
            cr.moveTo(15,5); cr.lineTo(39,5);
            cr.arc(39,13,8,-Math.PI/2,0);
            cr.lineTo(47,21); cr.arc(39,21,8,0,Math.PI/2);
            cr.lineTo(15,29); cr.arc(15,21,8,Math.PI/2,Math.PI);
            cr.lineTo(7,13); cr.arc(15,13,8,Math.PI,Math.PI*1.5);
            cr.closePath(); cr.fill();
            cr.arc(18,32,3,0,Math.PI*2); cr.arc(12,38,2,0,Math.PI*2); cr.fill();
            // Compact six-loop OpenAI-inspired knot mark.
            cr.setSourceRGBA(0.10,0.12,0.16,1);
            cr.setLineWidth(1.65); cr.setLineCap(1); cr.setLineJoin(1);
            for (let i=0;i<6;i++) {
                const a=i*Math.PI/3;
                const x=27+Math.cos(a)*5.4, y=17+Math.sin(a)*5.4;
                const b=a+Math.PI/3;
                cr.moveTo(x,y);
                cr.curveTo(27+Math.cos(a+0.42)*10,17+Math.sin(a+0.42)*10,
                    27+Math.cos(b-0.42)*10,17+Math.sin(b-0.42)*10,
                    27+Math.cos(b)*5.4,17+Math.sin(b)*5.4);
            }
            cr.stroke();
            cr.restore();
            area.release_context(cr);
        });
    }
});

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
        this.dragTargetX = ax;
        this.dragTargetY = ay;
        this.state = 'drag';
        this.dragOffsetX = px0 - ax;
        this.dragOffsetY = py0 - ay;
        this.extension.stopMotion();
        return Clutter.EVENT_STOP;
    }

    _motion(event) {
        const [px0, py0] = event.get_coords();
        if (this.dragging) {
            this.dragTargetX = px0 - this.dragOffsetX;
            this.dragTargetY = py0 - this.dragOffsetY;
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
        this._thoughtBubble = new ThoughtBubble();
        Main.layoutManager.addChrome(this._thoughtBubble, { affectsStruts: false, trackFullscreen: false });
        this._moodLabel = new St.Label({
            text: '',
            style: 'color: #24202c; background-color: rgba(255,255,255,0.96); border: 1px solid rgba(70,60,85,0.25); border-radius: 12px; padding: 2px 7px; font-size: 15px; font-weight: 900;'
        });
        Main.layoutManager.addChrome(this._moodLabel, { affectsStruts: false, trackFullscreen: false });
        this._thoughtUntil = 0;
        this._lastFocusWindow = null;
        this._lastFocusToken = '';
        const monitor = Main.layoutManager.primaryMonitor;
        const sx = this.settings.get_int('position-x');
        const sy = this.settings.get_int('position-y');
        this._actor.set_position(
            sx < 0 ? monitor.x + Math.floor((monitor.width - SIZE) / 2) : sx,
            sy < 0 ? monitor.y + monitor.height - SIZE - 16 : sy);
        Main.layoutManager.addChrome(this._actor, { affectsStruts: false, trackFullscreen: false });
        this._positionThoughtBubble();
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
        if (this._thoughtBubble) {
            Main.layoutManager.removeChrome(this._thoughtBubble);
            this._thoughtBubble.destroy();
            this._thoughtBubble = null;
        }
        if (this._moodLabel) {
            Main.layoutManager.removeChrome(this._moodLabel);
            this._moodLabel.destroy();
            this._moodLabel = null;
        }
        if (this._actor) {
            this.savePosition();
            Main.layoutManager.removeChrome(this._actor);
            this._actor.destroy();
        }
        this._actor = null;
        this.settings = null;
        this._timer = null;
    }

    _positionThoughtBubble() {
        if (!this._actor || !this._thoughtBubble) return;
        const [x,y] = this._actor.get_position();
        this._thoughtBubble.set_position(x + 30, y - 34);
        if (this._moodLabel) this._moodLabel.set_position(x + 18, y - 28);
    }

    _checkFocusedApp(now) {
        const win = global.display.focus_window;
        const title = (win?.get_title?.() ?? '').toLowerCase();
        const wmClass = (win?.get_wm_class?.() ?? '').toLowerCase();
        const token = String(win) + '|' + title + '|' + wmClass;
        if (token === this._lastFocusToken) return;
        this._lastFocusWindow = win;
        this._lastFocusToken = token;
        if (title.includes('chatgpt') || wmClass.includes('chatgpt')) {
            this._thoughtUntil = now + 3000000;
        }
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
        const now = GLib.get_monotonic_time();
        if (this._actor.dragging) {
            const [dx, dy] = this._actor.get_position();
            const tx = this._actor.dragTargetX ?? dx;
            const ty = this._actor.dragTargetY ?? dy;
            this._actor.set_position(dx + (tx - dx) * 0.42, dy + (ty - dy) * 0.42);
            this._actor.queue_repaint();
            this._positionThoughtBubble();
            if (this._thoughtBubble) {
                this._thoughtBubble.visible = now < this._thoughtUntil;
                if (this._thoughtBubble.visible) this._thoughtBubble.queue_repaint();
            }
            if (this._moodLabel) {
                this._moodLabel.text = '!!!';
                this._moodLabel.visible = true;
            }
            return GLib.SOURCE_CONTINUE;
        }
        this._checkFocusedApp(now);
        if (this._thoughtBubble) {
            this._thoughtBubble.visible = now < this._thoughtUntil;
            this._positionThoughtBubble();
            if (this._thoughtBubble.visible) this._thoughtBubble.queue_repaint();
        }
        if (this._moodLabel) {
            this._moodLabel.text = this._actor.state === 'sleep' ? 'Zzz' : '';
            this._moodLabel.visible = this._actor.state === 'sleep';
        }
        if (!this.settings.get_boolean('animations-enabled')) {
            this._actor.queue_repaint();
            return GLib.SOURCE_CONTINUE;
        }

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
        if (this._thoughtBubble) {
            this._thoughtBubble.visible = now < this._thoughtUntil;
            this._positionThoughtBubble();
            if (this._thoughtBubble.visible) this._thoughtBubble.queue_repaint();
        }
        if (this._moodLabel) {
            this._moodLabel.text = this._actor.state === 'sleep' ? 'Zzz' : '';
            this._moodLabel.visible = this._actor.state === 'sleep';
        }
        return GLib.SOURCE_CONTINUE;
    }
    _refreshRoofs() {
        if (this._actor?.state === 'walk') {
            this.stopMotion();
            this.beginIdle();
        }
    }
}
