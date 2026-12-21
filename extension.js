import Clutter from 'gi://Clutter';
import GObject from 'gi://GObject';
import GLib from 'gi://GLib';
import Gio from 'gi://Gio';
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

    // Seasonal and rare unlock-style designs (kept selectable; no timed lockout).
    { name: 'Winter Frost', body: '#b8d9e8', shade: '#668aa7', light: '#ffffff', accent: '#9fe8ff', detail: '#38536f', fur:'double', pattern:'frost', build:'large', tail:'plume', ears:'tufted', rarity:'event' },
    { name: 'Christmas Elf', body: '#287c56', shade: '#174b3a', light: '#f2e7c9', accent: '#d84d4d', detail: '#103a2c', fur:'plush', pattern:'holly', build:'round', tail:'plume', ears:'tufted', rarity:'event' },
    { name: 'Candy Cane', body: '#f4e8df', shade: '#c64d57', light: '#ffffff', accent: '#e15b67', detail: '#7e3039', fur:'short', pattern:'candy', build:'slim', tail:'long', ears:'normal', rarity:'event' },
    { name: 'Snowflake', body: '#eaf7ff', shade: '#9fc9e2', light: '#ffffff', accent: '#8ad9ff', detail: '#547f9c', fur:'silky', pattern:'snow', build:'slender', tail:'plume', ears:'large', rarity:'event' },
    { name: 'Gingerbread', body: '#a76536', shade: '#6b3e2b', light: '#f7d9a8', accent: '#f2a1a1', detail: '#4a2a20', fur:'short', pattern:'icing', build:'cobby', tail:'thick', ears:'normal', rarity:'event' },
    { name: 'Reindeer', body: '#9b6848', shade: '#60402f', light: '#eacba6', accent: '#c84e55', detail: '#432b22', fur:'dense', pattern:'antlers', build:'large', tail:'thick', ears:'tufted', rarity:'event' },
    { name: 'Pumpkin Jack', body: '#e28a36', shade: '#a84d24', light: '#ffd18a', accent: '#5d9b5c', detail: '#61351f', fur:'short', pattern:'pumpkin', build:'round', tail:'curled', ears:'pointed', rarity:'event' },
    { name: 'Midnight Witch', body: '#343044', shade: '#171522', light: '#c9b9f5', accent: '#8f6ed0', detail: '#0e0c18', fur:'shaggy', pattern:'stars', build:'slim', tail:'plume', ears:'tufted', rarity:'event' },
    { name: 'Ghost Kitty', body: '#e9e9ed', shade: '#9c9eaa', light: '#ffffff', accent: '#a9b8d8', detail: '#626575', fur:'soft', pattern:'ghost', build:'floaty', tail:'wispy', ears:'pointed', rarity:'event' },
    { name: 'Vampire Velvet', body: '#4b243c', shade: '#211323', light: '#d8c1d8', accent: '#c44b64', detail: '#120b17', fur:'velvet', pattern:'cape', build:'sleek', tail:'long', ears:'pointed', rarity:'event' },
    { name: 'Ember Dragon', body: '#b74c32', shade: '#642a2c', light: '#ffcb78', accent: '#e47a45', detail: '#381b24', fur:'scales', pattern:'dragon', build:'muscular', tail:'spade', ears:'horns', rarity:'rare' },
    { name: 'Frost Dragon', body: '#70b8d1', shade: '#356d91', light: '#e4fbff', accent: '#9de7ef', detail: '#23465f', fur:'scales', pattern:'ice-scales', build:'muscular', tail:'spade', ears:'horns', rarity:'rare' },
    { name: 'Celestial Dragon', body: '#8c78c9', shade: '#493e83', light: '#fff0c7', accent: '#d8a9f2', detail: '#29224f', fur:'scales', pattern:'constellation', build:'large', tail:'spade', ears:'horns', rarity:'rare' },
    { name: 'Phoenix', body: '#e45b36', shade: '#9b2f35', light: '#ffe19a', accent: '#f6a64b', detail: '#5d2430', fur:'feathered', pattern:'flame', build:'athletic', tail:'flame', ears:'tufted', rarity:'rare' },
    { name: 'Galaxy Nebula', body: '#4f4b9b', shade: '#26244f', light: '#e8d8ff', accent: '#e18fc9', detail: '#171633', fur:'cosmic', pattern:'galaxy', build:'slim', tail:'nebula', ears:'star', rarity:'rare' },
    { name: 'Royal Gold', body: '#c69b39', shade: '#76511e', light: '#fff0b2', accent: '#e4b7c8', detail: '#493216', fur:'silky', pattern:'filigree', build:'regal', tail:'plume', ears:'crown', rarity:'rare' },
    { name: 'Lunar Spirit', body: '#aab4d8', shade: '#59658f', light: '#ffffff', accent: '#d3c2ff', detail: '#343d64', fur:'mist', pattern:'moon', build:'slender', tail:'wispy', ears:'moon', rarity:'rare' },
    { name: 'Sakura Blossom', body: '#e8a7bd', shade: '#a95d7b', light: '#fff0f4', accent: '#f4c7d9', detail: '#67344f', fur:'silky', pattern:'petals', build:'slim', tail:'plume', ears:'normal', rarity:'event' },
    { name: 'Treasure Hoard', body: '#b88935', shade: '#6d4b20', light: '#ffe9a6', accent: '#67b59a', detail: '#3f2b16', fur:'dense', pattern:'coins', build:'cobby', tail:'thick', ears:'tufted', rarity:'rare' },
    { name: 'Rainbow Prism', body: '#9c86d5', shade: '#5e4b9a', light: '#ffffff', accent: '#f2a7cf', detail: '#382c69', fur:'soft', pattern:'rainbow', build:'athletic', tail:'plume', ears:'large', rarity:'event' },
];
const SIZE = 120;
const CAT_HEIGHT = 96;
const GRID = 24;
const GRID_HEIGHT = 20;
const TICK_MS = 33; // 30 FPS target; real frame delivery depends on GNOME scheduling.
const WALK_SPEED = 2.0;
const JUMP_DURATION = 0.72;
const FOOT_OFFSET = 88;
const GRAVITY = 0.62;
const MAX_FALL_SPEED = 9;
const CLIMB_DURATION = 0.95;
const CURSOR_NOTICE_DISTANCE = 230;
const CURSOR_SCRATCH_DISTANCE = 92;
const MUSIC_POLL_MS = 4000;

function px(cr, x, y, color) {
    cr.setSourceRGBA(
        parseInt(color.slice(1, 3), 16) / 255,
        parseInt(color.slice(3, 5), 16) / 255,
        parseInt(color.slice(5, 7), 16) / 255, 1);
    cr.rectangle(x, y, 1, 1);
    cr.fill();
}

function drawCat(cr, width, height, state, frame, skinIndex, facing, jumpProgress, grabPoint = null, musicPlaying = false) {
    cr.save();
    cr.setOperator(0);
    cr.paint();
    cr.setOperator(2);
    cr.scale(width / GRID, height / GRID_HEIGHT);

    const s = SKINS[skinIndex] ?? SKINS[0];
    const t = frame;
    const walk = state === 'walk' || state === 'chase';
    const sleeping = state === 'sleep';
    const jumping = state === 'jump';
    const falling = state === 'fall';
    const climbing = state === 'climb';
    const grooming = state === 'groom';
    const landing = state === 'land';
    const gait = t % 6;
    const step = [-1, 0, 1, 1, 0, -1][gait];
    const lift = [0, 1, 1, 0, -1, -1][gait];
    const bob = walk ? [0, -0.25, -0.55, -0.25, 0, 0.15][gait] :
        sleeping ? Math.sin(t * 0.13) * 0.12 : jumping ? -1.2 : falling ? 0.8 :
        climbing ? Math.sin(t * 0.45) * 0.35 : landing ? [1,0.5,0.2,0][Math.min(t,3)] : Math.sin(t*0.08)*0.08;
    const swish = sleeping ? Math.round(Math.sin(t*0.12)) :
        Math.round(Math.sin(t*(walk ? 0.55 : 0.18))*1.5);

    cr.translate(12, 9 + bob);
    cr.scale(facing < 0 ? -1 : 1, 1);
    cr.translate(-12, -9);

    const pixel = (x,y,color) => px(cr,x,y,color);
    const furTuft = (coords,color) => coords.forEach(([x,y]) => pixel(x,y,color));

    // Tail silhouette first so it sits behind the long feline body.
    let tail = [[6,10],[4,10],[3,9+swish],[2,8+swish],[1,7+swish]];
    if (s.tail === 'plume') tail = [[6,10],[4,10],[3,9+swish],[2,8+swish],[1,7+swish],[0,7+swish],[1,6+swish],[2,6+swish]];
    if (s.tail === 'thick') tail = [[6,10],[4,10],[3,9+swish],[2,8+swish],[1,8+swish],[1,9+swish]];
    if (s.tail === 'bob') tail = [[6,10],[4,10],[3,9],[2,9]];
    if (s.tail === 'whip') tail = [[6,10],[4,10],[3,9+swish],[2,8+swish],[1,7+swish],[0,6+swish]];
    if (s.tail === 'ringed') tail = [[6,10],[4,10],[3,9+swish],[2,8+swish],[1,7+swish]];
    if (s.tail === 'spade') tail = [[6,10],[4,10],[3,9+swish],[2,8+swish],[1,7+swish],[0,6+swish],[1,5+swish],[2,6+swish]];
    if (s.tail === 'flame') tail = [[6,10],[4,10],[3,9+swish],[2,8+swish],[1,7+swish],[0,6+swish],[1,7+swish]];
    if (s.tail === 'wispy' || s.tail === 'nebula') tail = [[6,10],[4,10],[3,9+swish],[2,8+swish],[1,7+swish],[0,6+swish]];
    tail.forEach(([x,y],i) => pixel(x,y, i%3===0 ? s.shade : s.body));
    if (s.tail === 'spade') furTuft([[0,5+swish],[1,5+swish],[2,6+swish]],s.accent);
    if (s.tail === 'flame') furTuft([[0,5+swish],[1,6+swish],[2,7+swish]],s.light);
    if (s.tail === 'plume') furTuft([[0,5+swish],[1,5+swish],[2,6+swish],[1,7+swish]],s.light);

    // Four long, distinct legs with a diagonal six-step walking cycle.
    let legPose = [
        [7 + step, 12 + lift], [10 - step, 12 - lift],
        [16 - step, 12 - lift], [19 + step, 12 + lift],
    ];
    if (!walk) {
        if (sleeping) legPose = [[7,13],[10,13],[16,13],[19,13]];
        else if (jumping || falling) legPose = [[7,12],[10,14],[16,12],[19,14]];
        else if (climbing) legPose = [[7,12],[10,10],[16,10],[19,12]];
        else if (landing) legPose = [[7,13],[10,13],[16,13],[19,13]];
        else legPose = [[7,12],[10,12],[16,12],[19,12]];
    }
    legPose.forEach(([x,y],i) => {
        const col = (i===0 || i===3) ? s.shade : s.body;
        pixel(x,y,col); pixel(x,y+1,col); pixel(x,y+2,s.shade);
        pixel(x+(i<2?0:1),y+2,s.light);
        if (['long','shaggy','double','plush'].includes(s.fur)) pixel(x,y-1,s.body);
    });

    // Long, low torso with a lifted chest and a tapered waist.
    for (let x=5; x<=18; x++) {
        for (let y=8; y<=12; y++) {
            if ((x===5 || x===18) && (y===8 || y===12)) continue;
            if ((s.build==='slender' || s.build==='ultra-slim' || s.build==='lean') && y===12) continue;
            pixel(x,y,s.body);
        }
    }
    // Build variations are actual silhouette changes.
    if (['cobby','round','stocky','large','giant','regal'].includes(s.build))
        furTuft([[6,13],[7,13],[8,13],[9,13],[10,13],[11,13],[12,13],[13,13],[14,13],[15,13],[16,13],[17,13]],s.body);
    if (s.build==='giant' || s.build==='large')
        furTuft([[5,9],[5,10],[18,9],[18,10],[7,7],[8,7],[15,7],[16,7]],s.body);
    if (s.build==='floaty')
        furTuft([[6,7],[7,7],[8,7],[15,7],[16,7],[17,7]],s.light);

    // Breed-specific fur length and texture.
    if (['long','shaggy','double','plush','woolly','soft','velvet'].includes(s.fur))
        furTuft([[5,7],[6,7],[7,7],[8,7],[10,7],[12,7],[14,7],[16,7],[17,7],[18,8],[18,9],[18,11],[17,13],[15,14],[12,14],[9,14],[6,14]],s.body);
    if (['shaggy','double','feathered'].includes(s.fur))
        furTuft([[4,8],[4,9],[5,6],[8,6],[11,6],[14,6],[17,6],[19,8],[19,10],[17,14],[13,14],[8,14]],s.light);
    if (['curly','rex','wavy','scales','cosmic'].includes(s.fur))
        furTuft([[6,8],[8,7],[10,9],[12,7],[14,9],[16,8],[7,12],[11,11],[15,12]],s.light);
    if (s.fur==='hairless')
        furTuft([[7,9],[9,10],[12,9],[14,10],[16,9]],s.shade);

    // Coat markings distributed along the flank.
    const markings = {
        mackerel:[[7,8],[9,9],[11,8],[13,9],[15,8]],
        classic:[[7,8],[10,10],[13,8],[16,10]],
        tabby:[[7,8],[9,10],[12,8],[15,10]],
        'bold-stripes':[[7,8],[8,8],[11,8],[12,8],[15,8],[16,8]],
        rosettes:[[7,9],[11,9],[15,9]], spots:[[7,8],[10,10],[13,8],[16,10]],
        'large-spots':[[7,9],[12,8],[16,10]], ticked:[[7,8],[9,9],[11,8],[13,9],[15,8]],
        calico:[[7,8],[8,9],[14,8],[15,9]], tortie:[[7,8],[10,9],[14,8],[16,10]],
        tuxedo:[[11,11],[12,11]], van:[[14,8],[15,8]],
        points:[[7,9],[16,9]], mitted:[[7,9],[16,9]],
        smoke:[[8,9],[11,8],[14,9]], tipped:[[7,8],[10,8],[13,8],[16,8]],
        rosettes:[[7,9],[11,9],[15,9]], frost:[[7,8],[10,10],[14,8]],
        holly:[[7,8],[13,9],[16,8]], candy:[[8,8],[11,8],[14,8]],
        snow:[[8,8],[12,9],[16,8]], icing:[[7,8],[9,8],[11,8],[13,8],[15,8]],
        antlers:[[7,9],[11,8],[15,9]], pumpkin:[[7,8],[10,9],[13,8],[16,9]],
        stars:[[7,8],[11,10],[15,8]], ghost:[[9,8],[13,9]],
        cape:[[6,8],[7,9],[8,10],[9,11]], dragon:[[7,8],[9,10],[11,8],[13,10],[15,8]],
        'ice-scales':[[7,8],[9,10],[11,8],[13,10],[15,8]],
        constellation:[[7,8],[10,10],[13,8],[16,10]], flame:[[7,8],[9,9],[11,8],[13,9],[15,8]],
        galaxy:[[7,8],[10,10],[13,8],[16,10]], filigree:[[7,8],[10,9],[13,8],[16,9]],
        moon:[[8,8],[12,9],[16,8]], petals:[[7,8],[10,9],[13,8],[16,9]],
        coins:[[7,8],[10,9],[13,8],[16,9]], rainbow:[[7,8],[9,9],[11,8],[13,9],[15,8]],
    }[s.pattern] ?? [];
    markings.forEach(([x,y],i) => pixel(x,y,i%2 ? s.detail : s.shade));
    if (['dragon','ice-scales','constellation','galaxy'].includes(s.pattern))
        furTuft([[8,7],[12,7],[16,7]],s.light);
    if (s.pattern==='pumpkin') furTuft([[8,7],[9,7],[10,7],[11,7],[12,7]],s.light);
    if (s.pattern==='holly') furTuft([[15,7],[16,7],[16,6]],s.accent);
    if (s.pattern==='candy' || s.pattern==='icing') furTuft([[8,10],[9,10],[12,10],[13,10]],s.light);

    // Neck and shoulder transition.
    for (let x=16;x<=19;x++) for (let y=7;y<=12;y++) pixel(x,y,s.body);
    furTuft([[17,6],[18,6],[19,7],[19,8]],s.light);

    // Small feline head, visibly separate from the torso.
    furTuft([[17,5],[18,4],[19,4],[20,4],[21,5],[22,6],[22,7],[22,8],[21,9],[20,10],[19,10],[18,9],[17,8]],s.body);
    // Pointed ears, or special ear silhouettes for event/rare cats.
    furTuft([[18,5],[18,4],[19,3],[20,4],[20,5],[21,5],[21,4],[22,3],[23,4],[23,5]],s.body);
    furTuft([[19,4],[19,5],[22,4],[22,5]],s.accent);
    if (s.ears==='tufted' || s.ears==='huge' || s.ears==='horns' || s.ears==='crown')
        furTuft([[17,3],[18,2],[19,3],[22,3],[23,2]],s.light);
    if (s.ears==='folded') furTuft([[18,4],[19,5],[21,4],[22,5]],s.shade);
    if (s.ears==='horns') furTuft([[18,2],[19,1],[20,2],[22,2],[23,1]],s.accent);
    if (s.ears==='crown') furTuft([[19,2],[20,1],[21,2],[22,1],[23,2]],s.light);
    if (s.ears==='moon' || s.ears==='star') furTuft([[19,2],[22,2]],s.accent);

    // Face, eye shine, nose, muzzle and three whiskers.
    const blink = sleeping || (t%110>=106 && t%110<=108);
    pixel(20,7,blink?s.detail:'#17151c'); pixel(21,7,s.light);
    pixel(22,8,s.accent);
    furTuft([[20,8],[21,9],[22,9]],s.light);
    furTuft([[22,7],[23,6],[23,8],[22,10],[21,10]],s.light);
    if (state==='curious' || state==='scratch') pixel(20,6,s.accent);
    if (s.fur==='hairless') furTuft([[19,8],[20,9],[21,8]],s.shade);

    // Headphones are drawn over the ears while an active music stream is detected.
    if (musicPlaying) {
        furTuft([[18,3],[19,2],[20,2],[21,2],[22,2],[23,3]],'#252532');
        furTuft([[18,3],[18,4],[18,5],[23,3],[23,4],[23,5]],'#252532');
        furTuft([[17,4],[17,5],[18,5],[22,5],[23,5],[23,4]],'#6ed6df');
        pixel(18,4,'#b5f4f5'); pixel(23,4,'#b5f4f5');
    }

    // Small decorative traits for rare/event species.
    if (s.rarity==='rare') {
        furTuft([[12,6],[13,5],[14,6]],s.accent);
        if (s.pattern.includes('dragon')) furTuft([[17,2],[18,1],[19,2],[21,2],[22,1],[23,2]],s.shade);
    }
    if (s.pattern==='stars' || s.pattern==='galaxy' || s.pattern==='constellation')
        furTuft([[6,6],[11,6],[15,7]],s.light);
    if (s.pattern==='rainbow') furTuft([[6,7],[9,7],[12,7],[15,7]],s.accent);

    if (sleeping) {
        furTuft([[20,7],[21,7]],s.detail);
        pixel(22,3,s.light); pixel(23,2,s.light);
    }
    if (state==='drag') {
        furTuft([[19,3],[20,2],[21,3]],s.accent);
    }
    if (grooming && t%12<7) furTuft([[19,9],[18,8],[17,7]],s.light);
    if (climbing) furTuft([[16,11],[17,10],[18,9]],s.light);
    if (jumping) furTuft([[7,15],[8,16],[17,15],[18,16]],s.light);
    if (state==='scratch' && t%8<4) furTuft([[22,5],[23,4]],s.accent);

    // Tiny floating accent near the tail makes its movement readable.
    if (walk && gait%3===0) pixel(3,12,s.light);
    if (state==='drag' && grabPoint) {
        const gx=Math.max(1,Math.min(GRID-2,Math.round(grabPoint.x)));
        const gy=Math.max(1,Math.min(GRID_HEIGHT-2,Math.round(grabPoint.y)));
        pixel(gx,gy,s.accent); pixel(gx,gy-1,s.light);
    }
    cr.restore();
}

const ThoughtBubble = GObject.registerClass(
class ThoughtBubble extends St.DrawingArea {
    _init() {
        super._init({ width: 62, height: 48, reactive: false });
        this.kind = '';
        this.visible = false;
        this.connect('repaint', area => {
            const cr = area.get_context();
            const [w,h] = area.get_surface_size();
            cr.save();
            cr.scale(w/62,h/48);
            cr.setSourceRGBA(0.99,0.99,1,0.98);
            cr.arc(31,18,15,Math.PI,Math.PI*2);
            cr.arc(31,18,15,-Math.PI/2,Math.PI/2);
            cr.closePath(); cr.fill();
            cr.arc(20,34,3,0,Math.PI*2); cr.arc(14,40,2,0,Math.PI*2); cr.fill();
            if (this.kind==='sleep' || this.kind==='grab') {
                cr.setSourceRGBA(0.20,0.22,0.30,1);
                cr.selectFontFace('Sans',0,1);
                cr.setFontSize(this.kind==='sleep'?15:18);
                cr.moveTo(18,24); cr.showText(this.kind==='sleep'?'Zzz':'!!!');
            } else if (this.kind==='music') {
                cr.setSourceRGBA(0.18,0.23,0.32,1);
                cr.setLineWidth(3.2); cr.setLineCap(1);
                cr.moveTo(29,11); cr.lineTo(29,26); cr.lineTo(25,26);
                cr.stroke();
                cr.arc(23,27,4,0,Math.PI*2); cr.fill();
                cr.moveTo(29,11); cr.lineTo(40,8); cr.lineTo(40,22);
                cr.stroke();
                cr.arc(35,23,4,0,Math.PI*2); cr.fill();
            } else if (this.kind==='chatgpt') {
                // Interlocking rounded loops forming the six-part ChatGPT blossom mark.
                cr.setSourceRGBA(0.12,0.14,0.17,1);
                cr.setLineWidth(2.25); cr.setLineCap(1); cr.setLineJoin(1);
                const cx=31, cy=19, r=8.1;
                for (let i=0;i<6;i++) {
                    const a=i*Math.PI/3;
                    const b=a+Math.PI/3;
                    const p1x=cx+Math.cos(a)*r, p1y=cy+Math.sin(a)*r;
                    const p2x=cx+Math.cos(b)*r, p2y=cy+Math.sin(b)*r;
                    cr.moveTo(p1x,p1y);
                    cr.curveTo(cx+Math.cos(a+0.28)*15,cy+Math.sin(a+0.28)*15,
                        cx+Math.cos(b-0.28)*15,cy+Math.sin(b-0.28)*15,p2x,p2y);
                }
                cr.stroke();
            }
            cr.restore();
            area.release_context(cr);
        });
    }
    setKind(kind) {
        if (this.kind===kind) return;
        this.kind=kind;
        this.visible=Boolean(kind);
        if (this.visible) this.queue_repaint();
    }
});

const PixelCat = GObject.registerClass(
class PixelCat extends St.DrawingArea {
    _init(extension) {
        super._init({ width: SIZE, height: CAT_HEIGHT, reactive: true, can_focus: true, track_hover: true });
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
                this.extension.settings.get_int('skin'), this.facing, this.jumpProgress, this.grabPoint, this.extension._musicPlaying);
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
        this.grabPoint = ok ? { x: localX / SIZE * GRID, y: localY / CAT_HEIGHT * GRID_HEIGHT } : { x: GRID / 2, y: GRID / 2 };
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
            this.set_position(this.dragTargetX, this.dragTargetY);
            this.extension._positionThoughtBubble();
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
        this._thoughtUntil = 0;
        this._thoughtKind = '';
        this._musicPlaying = false;
        this._audioCheckBusy = false;
        this._lastMusicThought = 0;
        this._musicPoll = GLib.timeout_add(GLib.PRIORITY_DEFAULT, MUSIC_POLL_MS, () => { this._pollMusic(); return GLib.SOURCE_CONTINUE; });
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
        if (this._musicPoll) GLib.source_remove(this._musicPoll);
        if (this._skinChanged) this.settings.disconnect(this._skinChanged);
        if (this._animationChanged) this.settings.disconnect(this._animationChanged);
        if (this._windowSignal) global.display.disconnect(this._windowSignal);
        if (this._workspaceSignal) global.workspace_manager.disconnect(this._workspaceSignal);
        if (this._thoughtBubble) {
            Main.layoutManager.removeChrome(this._thoughtBubble);
            this._thoughtBubble.destroy();
            this._thoughtBubble = null;
        }
        if (this._actor) {
            this.savePosition();
            Main.layoutManager.removeChrome(this._actor);
            this._actor.destroy();
        }
        this._actor = null;
        this.settings = null;
        this._musicPoll = null;
        this._timer = null;
    }

    _positionThoughtBubble() {
        if (!this._actor || !this._thoughtBubble) return;
        const [x,y] = this._actor.get_position();
        this._thoughtBubble.set_position(x + 30, y - 34);

    }

    _pollMusic() {
        if (this._audioCheckBusy) return;
        this._audioCheckBusy = true;
        try {
            const proc = Gio.Subprocess.new(
                ['pactl', 'list', 'sink-inputs'],
                Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_SILENCE);
            proc.communicate_utf8_async(null, null, (p, result) => {
                try {
                    const [ok, output] = p.communicate_utf8_finish(result);
                    const streams = (output ?? '').split(/Sink Input #/).slice(1);
                    this._musicPlaying = streams.some(block => {
                        const active = /Corked:\\s*no/i.test(block);
                        const role = /media\\.role\\s*=\\s*["']music["']/i.test(block);
                        const app = /application\\.name\\s*=\\s*["'][^"']*(spotify|rhythmbox|amberol|lollypop|elisa|music|tidal|deezer)[^"']*["']/i.test(block);
                        return active && (role || app);
                    });
                    if (this._actor) this._actor.queue_repaint();
                } catch (e) {
                    this._musicPlaying = false;
                } finally {
                    this._audioCheckBusy = false;
                }
            });
        } catch (e) {
            this._musicPlaying = false;
            this._audioCheckBusy = false;
        }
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
            this._thoughtKind = 'chatgpt';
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
            this._actor.set_position(tx, ty);
            this._actor.queue_repaint();
            this._positionThoughtBubble();
            if (this._thoughtBubble) this._thoughtBubble.setKind('grab');
            return GLib.SOURCE_CONTINUE;
        }
        this._checkFocusedApp(now);
        if (this._thoughtBubble) {
            const special = this._actor.dragging ? 'grab' : this._actor.state === 'sleep' ? 'sleep' : '';
            const kind = special || (now < this._thoughtUntil ? this._thoughtKind : '');
            this._thoughtBubble.setKind(kind);
            this._positionThoughtBubble();
        }
        if (!this.settings.get_boolean('animations-enabled')) {
            this._actor.queue_repaint();
            return GLib.SOURCE_CONTINUE;
        }

        const idleFor = (now - this._lastAction) / 1000000;
        if (this._musicPlaying && now - this._lastMusicThought > 60000000 && now - this._thoughtUntil > 0 && Math.random() < 0.002) {
            this._thoughtKind = 'music';
            this._thoughtUntil = now + 3000000;
            this._lastMusicThought = now;
        }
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
