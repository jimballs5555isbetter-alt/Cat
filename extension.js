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
    { name: 'Khao Manee', body: '#fffdf4', shade: '#d6d2c7', light: '#ffffff', accent: '#e9a4ba', detail: '#6e6875', fur:'short', pattern:'odd-eyes', build:'slim', tail:'long', ears:'large' },
    { name: 'Turkish Van', body: '#f5eee2', shade: '#b76c45', light: '#ffffff', accent: '#d99aaa', detail: '#65402f', fur:'silky', pattern:'van', build:'athletic', tail:'plume', ears:'normal' },
    { name: 'Lykoi', body: '#77716e', shade: '#39383b', light: '#c6bdb1', accent: '#d7a0b7', detail: '#242328', fur:'sparse', pattern:'roan', build:'lean', tail:'whip', ears:'large' },
    { name: 'Korat', body: '#8998a8', shade: '#536273', light: '#e7edf1', accent: '#d88ca8', detail: '#364352', fur:'short', pattern:'solid', build:'muscular', tail:'thick', ears:'large' },
    { name: 'Forest Sprite', body: '#759b70', shade: '#3c654b', light: '#d8edb8', accent: '#e6a7bc', detail: '#294534', fur:'soft', pattern:'petals', build:'slim', tail:'wispy', ears:'tufted' },
    { name: 'Bubblegum', body: '#ed9fbe', shade: '#a95c89', light: '#ffe9f2', accent: '#9fe8e3', detail: '#69395c', fur:'plush', pattern:'rainbow', build:'round', tail:'plume', ears:'large' },
    { name: 'Void Kitty', body: '#242333', shade: '#10101a', light: '#b9b5df', accent: '#8c7be8', detail: '#080812', fur:'sleek', pattern:'stars', build:'sleek', tail:'long', ears:'pointed' },
    { name: 'Strawberry Cream', body: '#f1c7c0', shade: '#b8797e', light: '#fff0e6', accent: '#dc7185', detail: '#70434a', fur:'silky', pattern:'spots', build:'normal', tail:'plume', ears:'normal' },
    { name: 'Siberian', body: '#a98770', shade: '#5f493d', light: '#ead8c5', accent: '#d99aaa', detail: '#392a25', fur:'long', pattern:'classic', build:'giant', tail:'plume', ears:'tufted' },
    { name: 'Ocicat', body: '#c58b4d', shade: '#75432b', light: '#f4d49b', accent: '#d99aaa', detail: '#43271d', fur:'sleek', pattern:'spots', build:'muscular', tail:'ringed', ears:'normal' },
    { name: 'Havana Brown', body: '#80533e', shade: '#432b27', light: '#c99b79', accent: '#d99aaa', detail: '#2b1b19', fur:'sleek', pattern:'solid', build:'slim', tail:'whip', ears:'large' },
    { name: 'Somali Fox', body: '#c77a3d', shade: '#754126', light: '#f5c58c', accent: '#d99aaa', detail: '#46271b', fur:'long', pattern:'ticked', build:'athletic', tail:'plume', ears:'tufted' },
    { name: 'Snow Bengal', body: '#e7e0d4', shade: '#8a7b75', light: '#fff8ed', accent: '#d9a0b7', detail: '#4d4142', fur:'sleek', pattern:'rosettes', build:'athletic', tail:'ringed', ears:'normal' },
    { name: 'Cinnamon Curl', body: '#bd7950', shade: '#74452f', light: '#f1c39b', accent: '#e4a0b5', detail: '#45291f', fur:'curly', pattern:'mackerel', build:'round', tail:'plume', ears:'normal' },
    { name: 'Lilac Smoke', body: '#a69baa', shade: '#655d70', light: '#eee7f2', accent: '#d6a3bb', detail: '#393342', fur:'dense', pattern:'smoke', build:'cobby', tail:'thick', ears:'small' },
    { name: 'Copper Abyssinian', body: '#bd7040', shade: '#74402a', light: '#f3c18a', accent: '#d995a0', detail: '#44261d', fur:'short', pattern:'ticked', build:'slender', tail:'long', ears:'large' },
    { name: 'Black Smoke', body: '#383640', shade: '#171720', light: '#c5bfce', accent: '#b78ba8', detail: '#0c0b11', fur:'dense', pattern:'smoke', build:'sleek', tail:'plume', ears:'normal' },
    { name: 'White Tiger', body: '#e8e3d9', shade: '#74717b', light: '#ffffff', accent: '#d9a0b7', detail: '#3a3942', fur:'short', pattern:'bold-stripes', build:'athletic', tail:'thick', ears:'normal' },
    { name: 'Leopard Snow', body: '#d9d1c6', shade: '#786b70', light: '#fff8ec', accent: '#d99aaa', detail: '#40363d', fur:'sleek', pattern:'large-spots', build:'muscular', tail:'ringed', ears:'large' },
    { name: 'Apricot Paws', body: '#e6a16c', shade: '#a85f45', light: '#ffe0b9', accent: '#e6a0b4', detail: '#61382d', fur:'plush', pattern:'mitts', build:'round', tail:'plume', ears:'small' },
    { name: 'Blue Cream', body: '#a6a4b5', shade: '#686579', light: '#eeeaf2', accent: '#d8a1b6', detail: '#3d394c', fur:'short', pattern:'tortie', build:'normal', tail:'long', ears:'normal' },
    { name: 'Smoke Tuxedo', body: '#484751', shade: '#1c1b25', light: '#fffdf6', accent: '#d99aaa', detail: '#0b0b11', fur:'short', pattern:'tuxedo', build:'slim', tail:'long', ears:'normal' },
    { name: 'Silver Tabby', body: '#b7bdc5', shade: '#697585', light: '#f8fbff', accent: '#d9a0b7', detail: '#3d4653', fur:'short', pattern:'mackerel', build:'athletic', tail:'thick', ears:'normal' },
    { name: 'Chocolate Point', body: '#e7d2b7', shade: '#80533f', light: '#fff0d8', accent: '#d79bab', detail: '#4c3028', fur:'silky', pattern:'points', build:'slim', tail:'whip', ears:'large' },
    { name: 'Caramel Curl', body: '#d59b68', shade: '#875b3d', light: '#f7d3a7', accent: '#e2a1b4', detail: '#503425', fur:'curly', pattern:'solid', build:'round', tail:'plume', ears:'tufted' },
    { name: 'Piebald', body: '#f2eee4', shade: '#282831', light: '#ffffff', accent: '#d995aa', detail: '#12121a', fur:'short', pattern:'piebald', build:'stocky', tail:'thick', ears:'normal' },
    { name: 'Red Marble', body: '#c77942', shade: '#713b2b', light: '#f3c38e', accent: '#d99aaa', detail: '#45241c', fur:'short', pattern:'classic', build:'muscular', tail:'ringed', ears:'normal' },
    { name: 'Blue Tabby', body: '#8394a8', shade: '#4b5d72', light: '#e2eaf2', accent: '#d99aaa', detail: '#2c3a4c', fur:'dense', pattern:'mackerel', build:'normal', tail:'thick', ears:'normal' },
    { name: 'Lilac Point', body: '#e8dce0', shade: '#95879a', light: '#fff6f3', accent: '#dba4bb', detail: '#544657', fur:'silky', pattern:'points', build:'slender', tail:'plume', ears:'large' },
    { name: 'Golden Chinchilla', body: '#d5b66c', shade: '#947239', light: '#fff0c2', accent: '#d99aaa', detail: '#5a421f', fur:'plush', pattern:'tipped', build:'round', tail:'plume', ears:'small' },
    { name: 'Black Panther', body: '#20212a', shade: '#08090e', light: '#777f99', accent: '#8c78c7', detail: '#050509', fur:'sleek', pattern:'solid', build:'muscular', tail:'long', ears:'small' },
    { name: 'Marble Bengal', body: '#d9a66e', shade: '#74462e', light: '#ffe0ad', accent: '#d99aaa', detail: '#442a20', fur:'sleek', pattern:'marble', build:'athletic', tail:'ringed', ears:'normal' },
    { name: 'Vanilla Bean', body: '#e9d9bd', shade: '#a88d6d', light: '#fff4dc', accent: '#d99aaa', detail: '#62503b', fur:'soft', pattern:'freckles', build:'normal', tail:'plume', ears:'normal' },
    { name: 'Peach Blossom', body: '#e9a88f', shade: '#ad665e', light: '#ffe0d1', accent: '#e7a0b6', detail: '#663b39', fur:'silky', pattern:'petals', build:'slim', tail:'plume', ears:'large' },
    { name: 'Arctic Lynx', body: '#d6e0e8', shade: '#7e91a5', light: '#ffffff', accent: '#b8dff1', detail: '#43566c', fur:'double', pattern:'points', build:'large', tail:'plume', ears:'tufted' },
    { name: 'Marshmallow', body: '#fff2e9', shade: '#d8b8bd', light: '#ffffff', accent: '#eda8c3', detail: '#795c68', fur:'plush', pattern:'solid', build:'round', tail:'plume', ears:'small' },
    { name: 'Moss Tiger', body: '#8b9a69', shade: '#4b5c3d', light: '#d8e2b2', accent: '#dba1b4', detail: '#2f3a27', fur:'short', pattern:'bold-stripes', build:'athletic', tail:'long', ears:'tufted' },
    { name: 'Blueberry', body: '#5b5f92', shade: '#30345d', light: '#c7caff', accent: '#b69ce5', detail: '#1d2040', fur:'soft', pattern:'galaxy', build:'slim', tail:'wispy', ears:'large' },
    { name: 'Opal', body: '#a8c7c5', shade: '#5b858b', light: '#efffff', accent: '#e8b4d1', detail: '#31545b', fur:'silky', pattern:'iridescent', build:'slender', tail:'plume', ears:'large' },
    { name: 'Cocoa Bean', body: '#76513f', shade: '#3e2924', light: '#c99a79', accent: '#d99aaa', detail: '#291a17', fur:'plush', pattern:'solid', build:'cobby', tail:'thick', ears:'small' },
    { name: 'Panda', body: '#f0eee7', shade: '#25252b', light: '#ffffff', accent: '#d99aaa', detail: '#111116', fur:'short', pattern:'piebald', build:'round', tail:'short', ears:'normal' },
    { name: 'Dune Sand', body: '#c7a77b', shade: '#806548', light: '#f1d8ad', accent: '#d99aaa', detail: '#4b3828', fur:'short', pattern:'sand', build:'slim', tail:'whip', ears:'large' },
    { name: 'Neon Comet', body: '#5d5ab0', shade: '#30265f', light: '#e8e1ff', accent: '#ff8ac8', detail: '#1b173f', fur:'cosmic', pattern:'comet', build:'athletic', tail:'nebula', ears:'star' },
    { name: 'Rose Quartz', body: '#d9a8b8', shade: '#986477', light: '#fff0f5', accent: '#f4c4d5', detail: '#603b4b', fur:'silky', pattern:'crystal', build:'slim', tail:'plume', ears:'large' },
    { name: 'Storm Cloud', body: '#687887', shade: '#384957', light: '#dce7ef', accent: '#b8a4ca', detail: '#25323e', fur:'dense', pattern:'cloud', build:'stocky', tail:'thick', ears:'small' },
];

const CAT_EVENTS = [
'mouse','bat','snow-puff','flower','sparkle','tail-chase','fish','heart',
'fire','ice-breath','starlight','flame-dance','orbit','coin-flip','moonbeam',
'paw-tap','stretch','pounce','yarn','leaf-spin','bubble','shadow-blink','berry-pounce',
'mouse','bat','snow-puff','flower','sparkle','tail-chase','fish','heart',
'fire','ice-breath','starlight','flame-dance','orbit','coin-flip','moonbeam',
'paw-tap','stretch','pounce','yarn','leaf-spin','bubble','shadow-blink','berry-pounce',
'mouse','bat','snow-puff','flower','sparkle','tail-chase','fish','heart',
'fire','ice-breath','starlight','flame-dance','orbit','coin-flip','moonbeam',
'paw-tap','stretch','pounce'
];
SKINS.forEach((skin,index)=>{skin.event=CAT_EVENTS[index%CAT_EVENTS.length];});
const NAMED_EVENTS = {
'Classic Ginger':'mouse','Gingerbread':'cookie','Ember Dragon':'fire',
'Frost Dragon':'ice-breath','Celestial Dragon':'starlight','Phoenix':'flame-dance',
'Winter Frost':'snow-puff','Snowflake':'snow-puff','Reindeer':'hoof-dance',
'Pumpkin Jack':'bat','Ghost Kitty':'shadow-blink','Galaxy Nebula':'orbit',
'Treasure Hoard':'coin-flip','Sakura Blossom':'petal-dance','Forest Sprite':'leaf-spin',
'Bubblegum':'bubble','Void Kitty':'shadow-blink','Strawberry Cream':'berry-pounce'
};
SKINS.forEach(skin=>{if(NAMED_EVENTS[skin.name])skin.event=NAMED_EVENTS[skin.name];});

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

function actorVisible(actor) {
    try { return actor.visible && actor.get_paint_visibility(); } catch (e) { return !!actor.visible; }
}

function px(cr, x, y, color) {
    cr.setSourceRGBA(
        parseInt(color.slice(1, 3), 16) / 255,
        parseInt(color.slice(3, 5), 16) / 255,
        parseInt(color.slice(5, 7), 16) / 255, 1);
    cr.rectangle(x, y, 1, 1);
    cr.fill();
}


const ANIMAL_COLORS = {
 dogs:['#d99a45','#30343b','#805137','#d58a42','#d99b4d','#eee9df','#9daab9','#b77a43','#d8c5a7','#9a6742','#292d37','#f3eee4','#8c4b2e','#d78b45','#747b87','#b7a08b','#77716d','#a96d42','#9b623e','#778b9a'],
 mushrooms:['#d94b4b','#4b91d1','#9b68c9','#d9a64c','#6f9b63'],
 hamsters:['#d99a45','#e5e8ed','#c89a6b','#a98a70','#35343a','#d5a16a','#f0dfbd','#b97845','#73513f','#e8e4dc','#e8e5dd','#96969d','#d9bd98','#b96942','#c6c7ce','#a99ab3','#d5a04b','#d7b28a','#e9d7b8','#d29a52','#8c9cac','#a97855','#f2eee7','#795442','#e1a16e'],
 fish:['#ef813c','#398dc7','#e6a43f','#4c75d1','#d94e58','#46b9b2','#d7d2c5','#e5c83e','#343c4d','#eee9dc','#d95748','#34343b','#d9bd55','#b96b4b','#e68a42','#d86d69','#6c9bd2','#e0a34e','#343940','#b7a8a0','#6e9bba','#d5bd4e','#e5a84a','#d17b42','#a98c70','#b9c2c9','#c65a5e','#7e9a56','#a8c5e5','#7867c9']
};

function drawOtherAnimal(cr, width, height, state, frame, type, index, facing, fishOptions = null) {
    cr.save();
    cr.setOperator(0);
    cr.paint();
    cr.setOperator(2);
    cr.scale(width / GRID, height / GRID_HEIGHT);
    if (state === 'jump') {
        cr.translate(GRID / 2, GRID_HEIGHT / 2);
        cr.rotate(((frame % 30) / 30) * Math.PI * 2);
        cr.translate(-GRID / 2, -GRID_HEIGHT / 2);
    }

    const palette = ANIMAL_COLORS[type] ?? ANIMAL_COLORS.dogs;
    const body = palette[index] ?? palette[0];
    const ink = '#292630';
    const shadow = '#765b50';
    const cream = '#fff0d8';
    const blush = '#e99b9b';
    const white = '#ffffff';
    const pixel = (x, y, color) => px(cr, x, y, color);
    const row = (y, left, right, color) => {
        for (let x = left; x <= right; x++) pixel(x, y, color);
    };
    const rows = (data, x, y, color) => {
        data.forEach((span, dy) => {
            if (span) row(y + dy, x + span[0], x + span[1], color);
        });
    };

    const walking = state === 'walk' || state === 'chase';
    const dragging = state === 'drag';
    const phase = frame % 32;
    const idleWave = Math.sin(frame * 0.16);
    const struggle = Math.sin(frame * 0.95);
    const sleeping = state === 'sleep' || state === 'sleep-start';
    const sleepBreath = sleeping ? Math.sin(frame * 0.10) * 0.22 : 0;
    const bob = sleeping ? sleepBreath :
        dragging ? Math.sin(frame * 1.15) * 0.8 :
        walking ? [0, -0.35, -0.7, -0.35][frame % 4] :
        (state === 'jump' || state === 'fall') ? -1 :
        type === 'mushrooms' ? Math.sin(frame * 0.12) * 0.35 :
        type === 'fish' ? Math.sin(frame * 0.22) * 0.45 :
        type === 'hamsters' ? Math.sin(frame * 0.10) * 0.12 :
        Math.sin(frame * 0.13) * 0.15;

    // Each companion has its own idle, movement, sleep and dragged-struggle animation.
    cr.translate(0, bob);
    if (sleeping) {
        const settle = state === 'sleep-start' ? Math.min(1, frame / 24) : 1;
        cr.translate(0, 3 * settle);
        if (type === 'dogs' || type === 'hamsters') {
            cr.translate(12, 15);
            cr.scale(1 + sleepBreath * 0.025, 0.88 + settle * 0.02);
            cr.translate(-12, -15);
        } else if (type === 'mushrooms') {
            cr.translate(12, 19);
            cr.scale(1 + sleepBreath * 0.02, 0.96);
            cr.rotate(Math.sin(frame * 0.055) * 0.012);
            cr.translate(-12, -19);
        } else {
            cr.translate(12, 10);
            cr.scale(1 + sleepBreath * 0.025, 0.94);
            cr.rotate(Math.sin(frame * 0.07) * 0.018);
            cr.translate(-12, -10);
        }
    } else if (state === 'jump' || state === 'fall') {
        const kick = Math.sin(frame * 0.72);
        cr.translate(12, 13);
        cr.rotate((facing >= 0 ? -1 : 1) * (0.10 + kick * 0.035));
        cr.scale(1.08, 0.88 + Math.abs(kick) * 0.035);
        cr.translate(-12, -13);
    } else if (type === 'dogs') {
        cr.translate(12, 10);
        cr.rotate(dragging ? struggle * 0.16 : (walking ? Math.sin(frame * 0.8) : idleWave) * 0.025);
        cr.translate(-12, -10);
    } else if (type === 'hamsters') {
        // Keep the hamster's body stable: subtle breathing when idle, quick foot scurry when walking.
        const squash = dragging ? 1 + Math.abs(struggle) * 0.055 :
            walking ? 1 + Math.sin(frame * 1.2) * 0.018 : 1 + idleWave * 0.006;
        cr.translate(12, 14);
        cr.scale(1 / squash, squash);
        cr.translate(-12, -14);
        if (dragging) {
            cr.translate(12, 13);
            cr.rotate(struggle * 0.20);
            cr.translate(-12, -13);
        }
    } else if (type === 'mushrooms') {
        cr.translate(12, 12);
        cr.rotate(dragging ? struggle * 0.20 : Math.sin(frame * 0.11) * 0.035);
        cr.translate(-12, -12);
    } else if (type === 'fish') {
        cr.translate(12, 10);
        cr.rotate(dragging ? struggle * 0.24 : Math.sin(frame * 0.2) * (walking ? 0.07 : 0.035));
        cr.translate(-12, -10);
    }
    if (facing < 0) {
        cr.translate(GRID, 0);
        cr.scale(-1, 1);
    }

    if (type === 'dogs') {
        // Front-facing puppy with a broad chest, floppy ears and a detailed rounded face.
        // Ears sit behind the head.
        rows([[5,7],[4,8],[3,8],[3,8],[4,8],[5,8],[6,8]], 0, 3, ink);
        rows([[5,7],[4,7],[4,7],[4,7],[5,7]], 0, 3, shadow);
        rows([[16,18],[16,20],[16,20],[16,20],[16,19],[15,18],[15,18]], 0, 3, ink);
        rows([[17,18],[17,19],[17,19],[17,19],[16,18]], 0, 3, shadow);

        // Full, rounded body and broad shoulders.
        rows([[8,15],[6,17],[5,18],[4,19],[4,19],[4,19],[5,18],[6,17],[7,16]], 0, 8, ink);
        rows([[8,15],[7,16],[6,17],[5,18],[5,18],[5,18],[6,17],[7,16]], 0, 8, body);
        // Front legs connect into the chest; rear paws peek out at the sides.
        rows([[5,8],[5,8],[5,8],[5,8],[6,8]], 0, 14, ink);
        rows([[6,7],[6,7],[6,7],[6,7]], 0, 14, body);
        rows([[15,18],[15,18],[15,18],[15,18],[15,17]], 0, 14, ink);
        rows([[16,17],[16,17],[16,17],[16,17]], 0, 14, body);
        // Cream bib on the chest.
        rows([[10,13],[9,14],[9,14],[10,13],[11,12]], 0, 11, cream);

        // Rounded head, slightly wider than the neck.
        rows([[8,15],[6,17],[5,18],[5,18],[5,18],[6,17],[7,16]], 0, 1, ink);
        rows([[8,15],[7,16],[6,17],[6,17],[6,17],[7,16]], 0, 1, body);
        // Warm inner-ear pixels.
        rows([[5,6],[5,6],[6,6]], 0, 4, blush);
        rows([[17,18],[17,18],[16,17]], 0, 4, blush);
        // Pale muzzle pads and forehead blaze.
        rows([[11,12],[10,13],[9,14]], 0, 3, cream);
        rows([[8,10],[7,11],[7,11]], 0, 7, cream);
        rows([[13,16],[12,16],[12,16]], 0, 7, cream);
        // Two expressive eyes with tiny highlights.
        pixel(8, 6, ink); pixel(9, 6, ink); pixel(8, 5, white);
        pixel(15, 6, ink); pixel(16, 6, ink); pixel(15, 5, white);
        // Nose and short smile marks; no line across the face.
        pixel(11, 9, ink); pixel(12, 9, ink); pixel(13, 9, ink);
        pixel(12, 10, ink);
        pixel(10, 11, shadow); pixel(14, 11, shadow);
        // Small tail peeking from behind one side.
        rows([[18,20],[19,21],[19,20]], 0, 11, ink);
        rows([[19,20],[20,20]], 0, 11, body);
    } else if (type === 'mushrooms') {
        // Preserve the existing mushroom silhouette; only refine cap shine, spots and stem shading.
        rows([[8,15],[5,18],[3,20],[2,21],[1,22],[0,23],[0,23],[1,22],[3,20]], 0, 2, ink);
        rows([[8,15],[5,18],[3,20],[2,21],[1,22],[0,23],[0,23],[1,22]], 0, 1, body);
        rows([[5,10],[4,11],[3,12]], 0, 2, cream);
        pixel(6, 5, cream); pixel(7, 4, cream);
        pixel(17, 4, cream); pixel(18, 5, cream);
        // Stem.
        rows([[8,15],[8,15],[7,16],[7,16],[7,16],[6,17],[6,17],[6,17]], 0, 10, ink);
        rows([[9,14],[9,14],[8,15],[8,15],[8,15],[7,16],[7,16]], 0, 10, cream);
        rows([[14,15],[14,15],[13,15]], 0, 11, shadow);
        // Face and little rosy cheeks.
        pixel(9, 15, ink); pixel(10, 15, white);
        pixel(15, 15, ink); pixel(16, 15, white);
        pixel(11, 17, blush); pixel(12, 17, blush);
        pixel(13, 17, blush); pixel(8, 16, blush); pixel(17, 16, blush);
    } else if (type === 'hamsters') {
        // Small head above a much wider, rounded hamster body.
        rows([[9,14],[7,16],[6,17],[6,17],[7,16],[9,14]], 0, 4, ink);
        rows([[9,14],[8,15],[7,16],[7,16],[8,15]], 0, 4, body);
        // Tiny rounded ears sit on top of the head.
        rows([[7,9],[6,10]], 0, 3, ink);
        rows([[7,9]], 0, 4, blush);
        rows([[14,16],[13,17]], 0, 3, ink);
        rows([[14,16]], 0, 4, blush);
        // Broad oval body, joined directly beneath the smaller head.
        rows([[8,15],[5,18],[3,20],[2,21],[2,21],[2,21],[3,20],[4,19],[5,18],[7,16]], 0, 9, ink);
        rows([[8,15],[6,17],[4,19],[3,20],[3,20],[3,20],[4,19],[5,18],[6,17]], 0, 9, body);
        // Cream belly and cheek puffs.
        rows([[9,14],[7,16],[6,17],[6,17],[7,16]], 0, 13, cream);
        rows([[7,9],[6,10]], 0, 10, cream);
        rows([[14,16],[13,17]], 0, 10, cream);
        // Eyes and tiny nose.
        pixel(9, 8, ink); pixel(10, 8, white);
        pixel(15, 8, ink); pixel(16, 8, white);
        pixel(12, 11, ink); pixel(13, 11, blush);
        // Feet are attached to the lower edge of the body.
        rows([[6,9],[15,18]], 0, 17, ink);
        rows([[7,9],[15,17]], 0, 18, body);
    } else {
        // All fish use the configurable clownfish-style variant.
        const primary = fishOptions?.primary ?? '#f28c28';
        const secondary = fishOptions?.secondary ?? '#fff0d8';
        const tertiary = fishOptions?.tertiary ?? '#292630';
        const pattern = fishOptions?.pattern ?? 'classic';
        const stripes = fishOptions?.stripes ?? true;
        const silhouette = [[13,16],[8,19],[4,20],[2,20],[1,19],[2,20],[4,20],[8,19],[13,16]];
        const outline = (data, y, color) => rows(data, 0, y, color);
        outline(silhouette, 3, tertiary);
        outline(silhouette.map(([l,r]) => [l+1,r-1]), 3, primary);
        // Three fins/tail accents use the tertiary colour.
        rows([[10,14],[9,15]],0,1,tertiary);
        rows([[10,14]],0,2,primary);
        // Optional stripe layouts; all patterns stay clipped to the fish body.
        if (stripes) {
            if (pattern === 'classic') {
                rows([[5,6],[5,6],[5,6],[5,6]],0,6,secondary);
                rows([[11,12],[11,12],[11,12],[11,12]],0,6,secondary);
            } else if (pattern === 'wide') {
                rows([[4,7],[4,7],[4,7],[4,7],[4,7]],0,6,secondary);
                rows([[10,13],[10,13],[10,13],[10,13],[10,13]],0,6,secondary);
            } else if (pattern === 'thin') {
                for (let y=5;y<13;y++) { pixel(6,y,secondary); pixel(12,y,secondary); }
            } else if (pattern === 'diagonal') {
                for (let i=0;i<6;i++) { pixel(5+i,6+i,secondary); pixel(11+i,6+i,secondary); }
            } else if (pattern === 'triple') {
                rows([[4,5],[4,5],[4,5]],0,7,secondary);
                rows([[8,9],[8,9],[8,9]],0,7,secondary);
                rows([[12,13],[12,13],[12,13]],0,7,secondary);
            }
        }
        // Tertiary trim and a bright belly patch.
        rows([[10,14],[9,15]],0,1,tertiary);
        rows([[12,14],[11,15]],0,13,secondary);
        pixel(17,7,tertiary); pixel(18,7,white); pixel(10,8,secondary);

    }

    // Dragging becomes a distinct playful struggle animation for every companion.
    if (dragging && type === 'dogs') {
        const kick = Math.sin(frame * 1.35) > 0 ? 1 : 0;
        pixel(5, 16 + kick, ink); pixel(6, 17 + kick, body);
        pixel(17, 16 + 1 - kick, ink); pixel(18, 17 + 1 - kick, body);
        pixel(20, 11 + kick, ink); pixel(21, 10 + kick, body);
        if (phase % 12 < 4) { pixel(7, 2, cream); pixel(17, 2, cream); }
    } else if (dragging && type === 'hamsters') {
        // Alternating tiny kicks and flailing paws, without stretching the sprite.
        const kick = Math.sin(frame * 1.4) > 0 ? 1 : 0;
        pixel(6, 17 + kick, ink); pixel(7, 18 + kick, body);
        pixel(16, 17 + 1 - kick, ink); pixel(17, 18 + 1 - kick, body);
        pixel(8, 12 - kick, cream); pixel(16, 12 + kick, cream);
        if (phase % 10 < 3) { pixel(10, 6, blush); pixel(15, 6, blush); }
    } else if (dragging && type === 'mushrooms') {
        // The mushroom wobbles hard and shakes loose a few spores.
        const side = Math.sin(frame * 1.1) > 0 ? 1 : -1;
        pixel(side > 0 ? 22 : 1, 4, cream);
        pixel(side > 0 ? 23 : 0, 7, white);
        if (phase % 8 < 4) { pixel(4, 1, cream); pixel(19, 1, cream); }
    } else if (dragging && type === 'fish') {
        // Rapid fin and tail flicks while being carried.
        const flick = Math.sin(frame * 1.5) > 0 ? 2 : 0;
        pixel(2, 8 + flick, ink); pixel(3, 9 + flick, shadow);
        pixel(12, 2 + (flick ? 1 : 0), shadow);
        pixel(12, 15 - (flick ? 1 : 0), shadow);
        if (phase % 9 < 4) { pixel(21, 5, white); pixel(22, 4, white); }
    }

    // Small character-specific details make the motion readable at pixel scale.
    if (type === 'dogs') {
        const wag = Math.sin(frame * 0.75);
        pixel(20, 12 + (wag > 0.25 ? -1 : wag < -0.25 ? 1 : 0), ink);
        pixel(21, 12 + (wag > 0.25 ? -1 : wag < -0.25 ? 1 : 0), body);
        if (phase % 32 < 3) { pixel(11, 10, blush); pixel(13, 10, blush); }
    } else if (type === 'hamsters') {
        // Nose twitch and whiskers; little feet flick faster while walking.
        if (phase % 16 < 4) { pixel(11, 11, blush); pixel(14, 11, blush); }
        if (walking && phase % 4 < 2) {
            pixel(7, 19, ink); pixel(17, 19, ink);
        }
    } else if (type === 'mushrooms') {
        // Tiny spores drift up beside the cap in short, repeating bursts.
        if (phase % 32 < 10) {
            const rise = Math.floor((phase % 32) / 4);
            pixel(2, 5 - rise, cream);
            pixel(21, 7 - rise, white);
        }
        if (phase % 48 < 3) { pixel(6, 6, white); pixel(18, 6, white); }
    } else if (type === 'fish') {
        // Tail-tip flicks and bubbles appear as the fish swims.
        const flick = Math.sin(frame * 0.7) > 0 ? 1 : 0;
        pixel(2, 9 + flick, ink); pixel(3, 8 + flick, shadow);
        if (phase % 28 < 12) {
            const rise = Math.floor((phase % 28) / 4);
            pixel(22, 8 - rise, white);
            if (phase % 28 < 6) pixel(20, 11 - rise, cream);
        }
    }

    if (sleeping) {
        // Relaxed closed eyes, a slow breathing pulse and occasional floating Zs.
        if (type === 'dogs') {
            pixel(8, 6, ink); pixel(9, 6, ink);
            pixel(15, 6, ink); pixel(16, 6, ink);
        } else if (type === 'hamsters') {
            pixel(9, 8, ink); pixel(10, 8, ink);
            pixel(15, 8, ink); pixel(16, 8, ink);
        } else if (type === 'mushrooms') {
            pixel(9, 15, ink); pixel(10, 15, ink);
            pixel(15, 15, ink); pixel(16, 15, ink);
        } else {
            pixel(17, 7, ink); pixel(18, 7, ink);
        }
        if (phase % 64 < 48) {
            const rise = Math.floor((phase % 64) / 16);
            pixel(19, 4 - rise, '#8b9bb8');
            if (phase % 64 < 16) pixel(21, 1, '#a9b6ce');
        }
    }

    if (state === 'jump' || state === 'fall') {
        // Species-specific airborne poses; frame advances during the jump.
        const kick = frame % 6 < 3 ? 1 : 0;
        if (type === 'dogs') {
            pixel(7, 18 + kick, ink); pixel(10, 19 + kick, ink);
            pixel(15, 19 - kick, ink); pixel(18, 18 - kick, ink);
            pixel(5, 12, cream); pixel(20, 12, cream);
        } else if (type === 'hamsters') {
            pixel(8, 19 + kick, ink); pixel(10, 20 + kick, blush);
            pixel(15, 20 - kick, blush); pixel(17, 19 - kick, ink);
        } else if (type === 'mushrooms') {
            pixel(5, 7 - kick, white); pixel(19, 7 + kick, cream);
            pixel(4, 9, blush); pixel(20, 9, blush);
        } else if (type === 'fish') {
            pixel(3, 8 + kick, ink); pixel(4, 7 + kick, body);
            pixel(18, 6 - kick, cream); pixel(19, 7 - kick, white);
        }
    }

    cr.restore();
}
function drawCat(cr, width, height, state, frame, skinIndex, facing, jumpProgress, grabPoint = null, musicPlaying = false, fatness = 'average', snowStage = '', danceStyle = 0) {
    cr.save();
    cr.setOperator(0);
    cr.paint();
    cr.setOperator(2);
    cr.scale(width / GRID, height / GRID_HEIGHT);
    if (state === 'dance') {
        const phase = frame * 0.22;
        cr.translate(12, 12);
        switch (danceStyle % 10) {
        case 0: cr.translate(0, -Math.abs(Math.sin(phase * 1.7)) * 3.2); cr.scale(1, 1 + Math.sin(phase * 1.7) * 0.10); break;
        case 1: cr.rotate(Math.sin(phase) * 0.24); break;
        case 2: cr.rotate(frame * 0.16); break;
        case 3: cr.translate(Math.sin(phase * 1.3) * 3.2, 0); break;
        case 4: cr.scale(1 + Math.sin(phase * 2) * 0.12, 1 - Math.sin(phase * 2) * 0.08); break;
        case 5: cr.rotate(Math.sin(phase * 0.65) * 0.36); cr.translate(0, -Math.abs(Math.sin(phase)) * 1.5); break;
        case 6: cr.translate(0, -Math.abs(Math.sin(phase * 1.5)) * 5); cr.rotate(Math.sin(phase * 1.5) * 0.08); break;
        case 7: cr.rotate(Math.sin(phase * 2.4) * 0.14); cr.scale(1 + Math.sin(phase * 2.4) * 0.07, 1); break;
        case 8: cr.rotate(Math.sin(phase * 0.8) * 0.22 + (frame % 48 < 24 ? -0.16 : 0.16)); break;
        case 9: cr.translate(Math.sin(phase) * 2, -Math.abs(Math.sin(phase * 2)) * 3); cr.rotate(Math.sin(phase * 1.5) * 0.30); break;
        }
        cr.translate(-12, -12);
    }
    if (state === 'jump') {
        cr.translate(GRID / 2, GRID_HEIGHT / 2);
        cr.rotate((Math.max(0, Math.min(1, jumpProgress)) * Math.PI * 2));
        cr.translate(-GRID / 2, -GRID_HEIGHT / 2);
    }

    const s = SKINS[skinIndex] ?? SKINS[0];
    const t = frame;
    const sleeping = state === 'sleep' || state === 'sleep-start';
    const dragging = state === 'drag';
    const jumping = state === 'jump' || state === 'fall';
    const grooming = state === 'groom';
    const walking = state === 'walk' || state === 'chase';
    const ink = '#211d25';
    const pxAt = (x, y, color) => px(cr, x, y, color);
    const dots = (coords, color) => coords.forEach(([x,y]) => pxAt(x,y,color));
    const shape = (rows, x, y, color) => rows.forEach((row, ry) => {
        for (let rx = 0; rx < row.length; rx++)
            if (row[rx] === '#') pxAt(x + rx, y + ry, color);
    });

    // Keep the existing playful resistance animation: the whole cat twists,
    // while its tail and paws wriggle independently.
    const bob = jumping ? -0.45 : walking ? [0,-0.12,-0.2,-0.12,0,0.08][t % 6] : 0;
    cr.translate(12, bob);
    cr.scale(facing < 0 ? -1 : 1, 1);
    cr.translate(-12, 0);
    if (dragging) {
        const twist = Math.sin(t * 0.72) * 0.20 + Math.sin(t * 1.31) * 0.07;
        cr.translate(12, 10);
        cr.rotate(twist);
        cr.translate(-12, -10);
    }

    if (sleeping) {
        const settle = state === 'sleep-start' ? Math.min(1, t / 24) : 1;
        // Lower the curled pose onto its support instead of leaving a visible gap.
        cr.translate(0, 2 + (1 - settle) * -3);
        cr.scale(1, 0.82 + 0.18 * settle);
        // A proper low, curled sleeping cat: tucked head, rounded back,
        // closed eyes and a tail wrapped around the paws.
        const breath = Math.round(Math.sin(t * 0.12) * 0.35);
        const twitch = (t % 180 >= 174 && t % 180 <= 178) ? 1 : 0;
        const tail = [[17,15],[19,15],[20,14],[21,13],[21,11-twitch],[20,10-twitch],[19,10],[18,11],[18,12]];
        tail.forEach(([x,y],i) => {
            pxAt(x,y,ink);
            pxAt(x,y-1,i%3===0?s.shade:s.body);
        });
        if (s.tail === 'plume' || s.tail === 'thick')
            dots([[19,9],[20,9],[21,10]],s.light);
        const bodyWidth = fatness === 'skinny' ? 0.84 : fatness === 'fat' ? 1.18 : 1;
        cr.save(); cr.translate(12, 0); cr.scale(bodyWidth, 1); cr.translate(-12, 0);

        shape([
            '.....############...',
            '..#################.',
            '.###################',
            '####################',
            '####################',
            '.##################.',
            '..################..'
        ],2,10+breath,ink);
        shape([
            '.....############...',
            '..#################.',
            '.###################',
            '.###################',
            '..################..'
        ],3,11+breath,s.body);
        dots([[8,14+breath],[9,14+breath],[10,14+breath],
              [13,14+breath],[14,14+breath],[15,14+breath]],s.light);
        cr.restore();

        // Head rests sideways against the front paws, with two small ears.
        shape([
            '..##......##..',
            '.####....####.',
            '##############',
            '##############',
            '##############',
            '.############.',
            '..##########..'
        ],2,5,ink);
        shape([
            '..##......##..',
            '.####....####.',
            '.############.',
            '.############.',
            '..##########..'
        ],3,6,s.body);
        dots([[5,6],[6,6],[13,6],[14,6]],s.accent);
        // Relaxed closed eyes, tiny nose and short muzzle.
        dots([[6,10],[7,10],[12,10],[13,10]],ink);
        if (t % 240 >= 232 && t % 240 <= 236) dots([[5,5],[14,5]],s.light);
        pxAt(10,11,s.accent);
        dots([[9,12],[10,12],[11,12]],s.light);

        // Preserve each coat's visual identity without cluttering the pose.
        const sleepMarks = {
            mackerel:[[7,13],[10,14],[15,13]], classic:[[7,13],[12,14],[16,13]],
            tabby:[[7,13],[11,14],[15,13]], rosettes:[[7,13],[12,14],[16,13]],
            spots:[[7,13],[12,14],[16,13]], galaxy:[[7,13],[12,14],[16,13]],
            stars:[[7,13],[12,14],[16,13]], rainbow:[[7,13],[10,13],[13,13],[16,13]],
            tuxedo:[[10,14],[11,14]], calico:[[7,13],[8,14],[15,13]],
            tortie:[[7,13],[11,14],[16,13]], frost:[[7,13],[12,14],[16,13]],
            dragon:[[7,13],[11,14],[15,13]], 'ice-scales':[[7,13],[11,14],[15,13]]
        }[s.pattern] ?? [];
        sleepMarks.forEach(([x,y],i)=>pxAt(x,y,i%2?s.detail:s.shade));
        if (musicPlaying) {
            dots([[4,6],[4,5],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,4]],'#252532');
            dots([[4,6],[4,7],[14,6],[14,7]],'#6ed6df');
        }
        if (s.rarity === 'rare') dots([[9,8],[10,7],[11,8]],s.accent);
        cr.restore();
        return;
    }

    if (state === 'wake') {
        const rise = Math.min(1, t / 18);
        cr.translate(0, (1 - rise) * 7);
        cr.scale(1, 0.82 + 0.18 * rise);
    }

    // Tail is clearly separate from the haunches, with a cat-like upright curl.
    const tailSwing = dragging ? Math.round(Math.sin(t * 0.75) * 3) :
        Math.round(Math.sin(t * 0.18) * 1);
    let tail = [[18,14],[19,13+tailSwing],[20,12+tailSwing],[20,10+tailSwing],[19,9+tailSwing],[18,9+tailSwing]];
    if (s.tail === 'plume') tail = [[18,14],[19,13+tailSwing],[20,12+tailSwing],[20,10+tailSwing],[19,9+tailSwing],[18,8+tailSwing],[17,8+tailSwing]];
    if (s.tail === 'bob') tail = [[18,15],[19,14+tailSwing],[19,13+tailSwing]];
    if (s.tail === 'whip') tail = [[18,14],[19,13+tailSwing],[20,12+tailSwing],[20,10+tailSwing],[21,9+tailSwing]];
    if (s.tail === 'spade') tail = [[18,14],[19,13+tailSwing],[20,12+tailSwing],[20,10+tailSwing],[21,9+tailSwing],[22,10+tailSwing]];
    if (s.tail === 'flame' || s.tail === 'wispy' || s.tail === 'nebula')
        tail = [[18,14],[19,13+tailSwing],[20,12+tailSwing],[20,10+tailSwing],[21,9+tailSwing]];
    tail.forEach(([x,y],i) => {
        pxAt(x,y,ink);
        pxAt(x,y-1,i%3===0?s.shade:s.body);
    });
    if (s.tail === 'spade') dots([[21,8+tailSwing],[22,9+tailSwing],[22,10+tailSwing]],s.accent);
    if (s.tail === 'flame') dots([[20,8+tailSwing],[21,9+tailSwing]],s.light);
    if (s.tail === 'plume') dots([[17,7+tailSwing],[18,7+tailSwing]],s.light);

    // Main seated silhouette: distinct neck, chest, haunches and two front paws.
    const bodyWidth = fatness === 'skinny' ? 0.84 : fatness === 'fat' ? 1.18 : 1;
    cr.save(); cr.translate(12, 0); cr.scale(bodyWidth, 1); cr.translate(-12, 0);
    shape([
        '......########......',
        '....############....',
        '...##############...',
        '..################..',
        '.##################.',
        '.##################.',
        '..################..',
        '...##############...',
        '....############....'
    ],2,9,ink);
    shape([
        '......########......',
        '....############....',
        '...##############...',
        '..################..',
        '..################..',
        '...##############...',
        '....############....'
    ],3,10,s.body);
    // Chest bib and belly shading.
    dots([[9,11],[10,11],[11,11],[12,11],[13,11],[14,11],
          [10,12],[11,12],[12,12],[13,12]],s.light);
    if (['cobby','round','stocky','large','giant','regal'].includes(s.build))
        dots([[5,15],[6,16],[7,16],[16,16],[17,16],[18,15]],s.shade);
    if (['long','shaggy','double','plush','woolly','soft','velvet','feathered'].includes(s.fur))
        dots([[4,12],[5,11],[17,12],[18,13],[6,16],[17,16]],s.light);
    if (['curly','rex','wavy','scales','cosmic'].includes(s.fur))
        dots([[7,11],[16,11],[8,14],[15,14],[10,15],[14,15]],s.light);
    if (s.fur === 'hairless') dots([[8,12],[9,13],[16,12],[15,13]],s.shade);

    // Coat markings remain subtle and follow the rounded body.
    const coatMarks = {
        mackerel:[[7,11],[9,12],[15,11],[17,12]], classic:[[7,12],[12,11],[17,13]],
        tabby:[[8,11],[12,13],[16,11]], 'bold-stripes':[[7,11],[8,11],[16,11],[17,11]],
        rosettes:[[8,12],[12,14],[16,12]], spots:[[7,11],[12,13],[17,11]],
        'large-spots':[[8,12],[13,11],[17,14]], ticked:[[7,11],[9,12],[15,12],[17,11]],
        calico:[[7,11],[8,12],[16,11],[17,12]], tortie:[[7,12],[11,11],[16,13]],
        tuxedo:[[11,15],[12,15],[13,15]], van:[[15,11],[16,11]],
        points:[[7,12],[17,12]], mitted:[[7,12],[17,12]], smoke:[[8,12],[12,11],[16,12]],
        tipped:[[7,11],[11,11],[15,11],[17,11]], frost:[[8,11],[12,13],[16,11]],
        holly:[[7,11],[16,12],[17,11]], candy:[[8,11],[12,13],[16,11]],
        snow:[[8,12],[12,11],[16,13]], icing:[[7,11],[9,11],[15,11],[17,11]],
        antlers:[[8,12],[12,11],[16,12]], pumpkin:[[7,11],[11,13],[16,11]],
        stars:[[7,11],[12,13],[17,11]], ghost:[[8,11],[16,12]], cape:[[7,11],[8,13],[9,14]],
        dragon:[[7,11],[9,13],[13,11],[16,13]], 'ice-scales':[[7,11],[9,13],[13,11],[16,13]],
        constellation:[[7,11],[11,13],[16,11]], flame:[[7,11],[9,12],[13,11],[16,12]],
        galaxy:[[7,11],[11,13],[16,11]], filigree:[[7,11],[11,12],[16,11]],
        moon:[[8,11],[12,13],[16,11]], petals:[[7,11],[11,13],[16,11]],
        coins:[[8,11],[12,13],[16,11]], rainbow:[[7,11],[9,12],[12,11],[15,12],[17,11]]
    }[s.pattern] ?? [];
    coatMarks.forEach(([x,y],i)=>pxAt(x,y,i%2?s.detail:s.shade));
    if (['dragon','ice-scales','constellation','galaxy'].includes(s.pattern))
        dots([[9,10],[13,10],[17,12]],s.light);
    if (s.pattern === 'holly') dots([[16,10],[17,10],[17,9]],s.accent);
    if (s.pattern === 'pumpkin') dots([[10,10],[11,10],[12,10],[13,10]],s.light);
    cr.restore();

    // Head is a compact cat head with tall ears and a softer cheek shape.
    shape([
        '....##......##....',
        '...####....####...',
        '..################..',
        '.##################.',
        '####################',
        '####################',
        '####################',
        '.##################.',
        '..################..',
        '....############....'
    ],2,0,ink);
    shape([
        '....##......##....',
        '...####....####...',
        '..##############..',
        '.################.',
        '.################.',
        '.################.',
        '..##############..',
        '....############..'
    ],3,1,s.body);
    // Inner ears.
    dots([[6,2],[7,2],[16,2],[17,2]],s.accent);
    if (s.ears === 'folded') dots([[5,2],[6,3],[17,3],[18,2]],s.shade);
    if (s.ears === 'tufted' || s.ears === 'huge')
        dots([[4,1],[5,0],[18,0],[19,1]],s.light);
    if (s.ears === 'horns')
        dots([[5,1],[6,0],[7,1],[16,1],[17,0],[18,1]],s.accent);
    if (s.ears === 'crown')
        dots([[8,1],[9,0],[10,1],[14,1],[15,0],[16,1]],s.light);

    // Friendly, readable face: smaller round eyes, clear pupils, tiny nose,
    // curved mouth and whiskers. Avoids the wide, fixed stare of the old sprite.
    const blink = (t % 96 >= 92 && t % 96 <= 94);
    if (blink) {
        dots([[8,6],[9,6],[15,6],[16,6]],ink);
    } else {
        dots([[8,5],[9,5],[15,5],[16,5]],s.light);
        dots([[9,6],[16,6]],ink);
    }
    pxAt(12,7,s.accent);
    dots([[11,8],[12,8],[13,8]],s.light);
    pxAt(12,9,ink);
    dots([[4,7],[5,7],[6,7],[18,7],[19,7],[20,7]],s.light);
    if (state === 'curious') {
        dots([[8,5],[9,5],[15,5],[16,5]],s.light);
        pxAt(12,6,s.accent);
    }
    if (state === 'scratch') {
        dots([[8,6],[9,6],[15,6],[16,6]],ink);
        pxAt(12,8,s.accent);
    }
    if (state === 'dance') {
        const beat = t % 12;
        const style = danceStyle % 10;
        const lift = Math.round(Math.abs(Math.sin(t * (0.16 + style * 0.012))) * 2);
        dots([[6,16-lift],[7,17-lift],[8,17-lift],[16,17-lift],[17,16-lift],[18,16-lift]],s.light);
        if (beat < 6) dots([[8,4],[9,3],[10,4],[14,4],[15,3],[16,4]],s.accent);
        if (style === 2 || style === 8) dots([[3,7],[4,5],[20,5],[21,7]],s.light);
        if (style === 5 || style === 9) dots([[5,10],[6,8],[18,8],[19,10]],s.accent);
        if (style === 0 || style === 6) dots([[10,1],[12,0],[14,1]],'#ffe17a');
    }
    if (state === 'play') {
        const paw = t % 8 < 4 ? 0 : 1;
        dots([[5,15-paw],[6,14-paw],[7,15-paw],[18,15-paw],[19,14-paw],[20,15-paw]],s.light);
        if (t % 12 < 6) dots([[10,4],[12,3],[14,4]],s.accent);
    } else if (state === 'spar') {
        const paw = t % 6 < 3 ? 0 : 1;
        dots([[5,12-paw],[6,11-paw],[7,12-paw],[18,12-paw],[19,11-paw],[20,12-paw]],s.body);
        dots([[8,3],[9,2],[10,3],[14,3],[15,2],[16,3]],s.light);
        if (t % 8 < 4) dots([[11,5],[12,4],[13,5]],'#ffe17a');
    }

    // Separate little front toes and rear feet make the paws read as cat paws.
    dots([[8,17],[9,17],[10,17],[14,17],[15,17],[16,17]],s.light);
    dots([[8,18],[10,18],[14,18],[16,18]],s.shade);

    // Music headphones sit around the ears without hiding the expression.
    if (musicPlaying) {
        dots([[5,3],[5,2],[6,1],[7,1],[8,1],[9,1],[10,1],[11,1],[12,1],[13,1],[14,1],[15,1],[16,1],[17,1],[18,2]],'#252532');
        dots([[5,3],[5,4],[18,3],[18,4]],'#6ed6df');
        pxAt(5,4,'#b5f4f5'); pxAt(18,4,'#b5f4f5');
    }

    if (s.rarity === 'rare') {
        dots([[10,10],[12,9],[14,10]],s.accent);
        if (s.pattern.includes('dragon')) dots([[5,0],[6,0],[17,0],[18,0]],s.shade);
    }
    if (s.pattern === 'stars' || s.pattern === 'galaxy' || s.pattern === 'constellation')
        dots([[6,10],[12,14],[18,10]],s.light);
    if (s.pattern === 'rainbow')
        dots([[7,10],[9,10],[12,10],[15,10],[17,10]],s.accent);
    if (grooming && t % 12 < 7) dots([[16,8],[17,7]],s.light);

    if (dragging) {
        // Preserve the requested playful "trying to get free" look.
        const kick = t % 6 < 3 ? 0 : 1;
        dots([[6,16+kick],[7,17+kick],[8,17+kick],
              [15,17+1-kick],[16,17+1-kick],[17,16+1-kick]],s.body);
        dots([[6,17+kick],[8,18+kick],[16,18+1-kick],[18,17+1-kick]],s.shade);
        dots([[7,18+kick],[17,18+1-kick]],s.light);
        // Annoyed squint, not an aggressive expression.
        dots([[8,6],[9,7],[15,7],[16,6]],s.detail);
        pxAt(12,9,s.detail);
    }
    if (walking && t % 6 < 3) dots([[7,18],[8,18],[15,18],[16,18]],s.light);
    if (state === 'jump') {
        const tucked = jumpProgress < 0.62;
        const pawY = tucked ? 15 : 17;
        dots([[7,pawY],[8,pawY+1],[9,pawY+1],[15,pawY+1],[16,pawY+1],[17,pawY]],s.body);
        dots([[8,pawY+2],[16,pawY+2]],s.light);
    } else if (state === 'fall') {
        dots([[5,16],[6,17],[7,18],[18,16],[19,17],[20,18]],s.body);
        dots([[6,19],[19,19]],s.light);
    }

    if (snowStage === 'cloud') {
        shape(['...####...','..######..','.########.','..######..'],7,0,'#eaf5ff');
        dots([[9,4],[12,4],[15,4]],'#ffffff');
    } else if (snowStage === 'covered') {
        shape(['....########....','..############..','.##############.','..############..'],4,7,'#eaf5ff');
        dots([[6,8],[9,7],[13,8],[16,7],[18,9]],'#ffffff');
    } else if (snowStage === 'shake') {
        dots([[3,7],[5,5],[8,4],[16,5],[19,7],[21,9],[6,12],[18,13]],'#eaf5ff');
    }


    if (state === 'eat') {
        const bob=Math.abs(Math.sin(t*0.32));
        const food=s.event==='snow-puff'?'#eaf7ff':s.rarity==='rare'?'#c9a7ff':'#e7b56e';
        shape(['..####..','.######.','########','.######.'],15,13-Math.round(bob*2),ink);
        shape(['..####..','.######.','########','.######.'],16,13-Math.round(bob*2),food);
        dots([[18,12-Math.round(bob*2)],[20,14-Math.round(bob*2)]],s.light);
        if(t%18<9)dots([[7,8],[8,7],[9,8]],s.accent);
    }

    if (state === 'special') {
        const event=s.event;
        if (event==='fire'||event==='flame-dance') {
            dots([[18,8],[19,8],[20,7],[21,7],[22,6]],'#ff8b35');
            dots([[20,8],[21,7],[22,7]],'#ffd65a');
            if(t%8<4)dots([[21,5],[22,4],[23,5]],'#ffcf62');
        } else if(event==='ice-breath'||event==='snow-puff') {
            dots([[18,7],[19,7],[20,6],[21,6],[22,7],[23,7]],'#d9f8ff');
            dots([[20,5],[22,5],[23,8]],'#ffffff');
        } else if(event==='mouse'||event==='berry-pounce'||event==='cookie') {
            const mx=2+Math.round((t%48)/6);
            dots([[mx,17],[mx+1,16],[mx+2,17],[mx+3,16]],event==='cookie'?'#d8a35f':'#a99aa9');
            dots([[mx+3,15]],'#f4c2cf');
        } else if(event==='bat') {
            dots([[3,4],[4,3],[5,4],[6,3],[7,4],[5,5],[18,3],[19,2],[20,3],[21,2],[22,3],[20,4]],'#51415f');
        } else if(['starlight','orbit','moonbeam'].includes(event)) {
            const ox=11+Math.round(Math.sin(t*0.18)*8), oy=3+Math.round(Math.cos(t*0.18)*2);
            dots([[ox,oy],[ox+1,oy],[ox,oy+1]],'#fff0a8'); dots([[4,8],[20,11]],'#d9d4ff');
        } else if(event==='coin-flip') {
            const cy=3+Math.round(Math.abs(Math.sin(t*0.2))*4);
            dots([[20,cy],[21,cy],[20,cy+1],[21,cy+1]],'#ffd75e');
        } else if(['petal-dance','flower','leaf-spin'].includes(event)) {
            dots([[2,6],[4,9],[20,5],[22,9],[3,13],[19,13]],event==='leaf-spin'?'#a8d78b':'#f4b9d0');
        } else if(event==='bubble') {
            dots([[3,5],[4,5],[3,6],[4,6],[20,3],[21,3],[20,4],[21,4]],'#a9e8f4');
        } else if(event==='shadow-blink') {
            dots([[5,3],[6,2],[7,3],[17,3],[18,2],[19,3]],'#aaa4d8');
        } else if(event==='hoof-dance') {
            dots([[5,18],[6,17],[7,18],[17,18],[18,17],[19,18]],'#e6c39b');
        } else {
            const ex=3+Math.round(Math.abs(Math.sin(t*0.2))*17), ey=4+(t%12<6?0:2);
            const color=event==='heart'?'#f29ab7':event==='fish'?'#9ed9e8':event==='yarn'?'#e5a1ce':'#fff0a8';
            dots([[ex,ey],[ex+1,ey],[ex,ey+1]],color);
        }
    }

    if(state==='pet'){
        const lift=Math.round(Math.abs(Math.sin(t*0.42))*1.5);
        dots([[4,5-lift],[5,4-lift],[6,5-lift],[5,6-lift],[17,4-lift],[18,5-lift],[19,4-lift],[18,6-lift]],'#f29ab7');
        dots([[11,3],[12,2],[13,3]],'#fff0a8');
    }
    const blanketCats=['Winter Frost','Christmas Elf','Candy Cane','Snowflake','Gingerbread','Reindeer','Highland Lynx','Arctic Lynx','Norwegian Forest','Siberian','Maine Coon','Persian Smoke','Mochi Ragdoll','Chinchilla Silver'];
    if(sleeping&&blanketCats.includes(SKINS[skinIndex]?.name)){
        const drop=state==='sleep-start'?Math.min(12,Math.max(0,Math.round(frame*0.7))):12,by=5-drop;
        shape(['..################..','.##################.','####################','####################','.##################.','..################..'],1,by,'#b8c9df');
        shape(['..##.............##.','.##...............##','##.................#'],1,by,'#e7f0ff');
        dots([[4,by+2],[5,by+2],[6,by+2],[17,by+3],[18,by+3],[19,by+3]],'#ffffff');
        shape(['####################'],1,by+5,'#718aa8');
        dots([[3,by+4],[7,by+4],[11,by+4],[15,by+4],[19,by+4]],'#8fa8c5');
    }
    if(dragging&&grabPoint){
        const gx=Math.max(1,Math.min(GRID-2,Math.round(grabPoint.x))),gy=Math.max(1,Math.min(GRID_HEIGHT-2,Math.round(grabPoint.y)));
        pxAt(gx,gy,s.accent);pxAt(gx,gy-1,s.light);
    }
    cr.restore();
}
const ThoughtBubble = GObject.registerClass(
class ThoughtBubble extends St.BoxLayout {
    _init() {
        super._init({
            reactive: false,
            visible: false,
            style: 'background-color: #fff8dc; color: #17131f; border: 2px solid #17131f; border-radius: 0; padding: 4px 7px; spacing: 0; box-shadow: 3px 3px 0 rgba(0,0,0,0.42);'
        });
        this.kind = '';
        this._label = new St.Label({
            text: '',
            y_align: Clutter.ActorAlign.CENTER,
            style: 'font-family: monospace; font-size: 12px; font-weight: 900; letter-spacing: 1px; color: #17131f;'
        });
        this.add_child(this._label);
    }

    setKind(kind) {
        if (this.kind === kind) return;
        this.kind = kind;
        this.visible = Boolean(kind);
        if (!kind) return;

        const labels = {
            music: '♪ MUSIC', sleep: 'Z Z Z', grab: '!!!', curious: '???', follow: 'FOLLOW!',
            love: '<3', play: 'PLAY?', idea: '?!', hungry: 'YUM?',
            groom: 'CLEAN!', dance: 'DANCE!', chase: 'FOLLOW!',
            social: 'FRIEND!', special: 'WOW!'
        };
        this._label.text = labels[kind] ?? '...';
    }
});

const PixelCat = GObject.registerClass(
class PixelCat extends St.DrawingArea {
    _init(extension, petConfig = null) {
        super._init({ width: SIZE, height: CAT_HEIGHT, reactive: true, can_focus: true, track_hover: true });
        this.extension = extension;
        this.petConfig = petConfig;
        this._petNextAction = GLib.get_monotonic_time() + 1800000;
        this._petTargetX = null;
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
            const cfg = this.petConfig;
            const type = cfg?.type ?? this.extension.settings.get_string('animal-type');
            const skin = cfg?.skin ?? this.extension.settings.get_int('skin');
            const fatness = cfg?.fatness ?? this.extension.settings.get_string('fatness');
            if(type==='cat') drawCat(cr,width,height,this.state,this.frame,skin,this.facing,this.jumpProgress,this.grabPoint,this.extension._musicPlaying,fatness,this.extension._snowStage??'',this._danceStyle??0);
            else drawOtherAnimal(cr,width,height,this.state,this.frame,type,skin,this.facing, type === 'fish' ? {
                primary: this.extension.settings.get_string('fish-primary-color'),
                secondary: this.extension.settings.get_string('fish-secondary-color'),
                tertiary: this.extension.settings.get_string('fish-tertiary-color'),
                stripes: this.extension.settings.get_boolean('fish-stripes-enabled'),
                pattern: this.extension.settings.get_string('fish-stripe-pattern'),
            } : null);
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
        if (event.get_button() === 3) {
            if (this.petConfig) { this.state = 'eat'; this.frame = 0; this._petNextAction = GLib.get_monotonic_time() + 2500000; }
            else this.extension.dropTreat();
            return Clutter.EVENT_STOP;
        }
        if (event.get_button() !== 1) return Clutter.EVENT_PROPAGATE;
        const [px0, py0] = event.get_coords();
        const [ax, ay] = this.get_transformed_position();
        const [ok, localX, localY] = this.transform_stage_point(px0, py0);
        this.grabPoint = ok ? { x: localX / SIZE * GRID, y: localY / CAT_HEIGHT * GRID_HEIGHT } : { x: GRID / 2, y: GRID / 2 };
        this._pressStart = { x: px0, y: py0, actorX: ax, actorY: ay };
        return Clutter.EVENT_STOP;
    }

    _motion(event) {
        const [px0, py0] = event.get_coords();
        if (this._pressStart && !this.dragging && Math.hypot(px0-this._pressStart.x,py0-this._pressStart.y)>7) {
            const start=this._pressStart; this._pressStart=null;
            if(this.state==='sleep'||this.state==='sleep-start'){if(!this.petConfig)this.extension._sleepUntil=0;this._sleepUntil=0;}
            this.dragging=true;this.dragTargetX=start.actorX;this.dragTargetY=start.actorY;
            this.state='drag';this.dragOffsetX=start.x-start.actorX;this.dragOffsetY=start.y-start.actorY;
            if(!this.petConfig)this.extension.stopMotion();
        }
        if (this.dragging) {
            const wantedX = px0 - this.dragOffsetX;
            const wantedY = py0 - this.dragOffsetY;
            // Dragging is allowed across the complete virtual desktop.
            // AI movement remains confined to the monitor where the pet is released.
            const monitors = Main.layoutManager.monitors;
            const left = Math.min(...monitors.map(m => m.x));
            const top = Math.min(...monitors.map(m => m.y));
            const right = Math.max(...monitors.map(m => m.x + m.width));
            const bottom = Math.max(...monitors.map(m => m.y + m.height));
            const ws = global.workspace_manager.get_active_workspace();
            const walls = global.get_window_actors()
                .filter(a => a.meta_window && !a.meta_window.minimized &&
                    a.meta_window.get_workspace() === ws && actorVisible(a))
                .map(a => a.meta_window.get_frame_rect())
                .filter(r => r.width > 40 && r.height > 40);
            const blocked = (x, y) => x < left || y < top ||
                x + SIZE > right || y + CAT_HEIGHT > bottom ||
                walls.some(r => x < r.x + r.width && x + SIZE > r.x &&
                    y < r.y + r.height && y + FOOT_OFFSET > r.y);
            let [currentX, currentY] = this.get_position();
            const dx = wantedX - currentX, dy = wantedY - currentY;
            const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 4));
            for (let i = 0; i < steps; i++) {
                const nextX = currentX + dx / steps;
                if (!blocked(nextX, currentY)) currentX = nextX;
                const nextY = currentY + dy / steps;
                if (!blocked(currentX, nextY)) currentY = nextY;
            }
            this.dragTargetX = currentX;
            this.dragTargetY = currentY;
            this.set_position(currentX, currentY);
            if (!this.petConfig) this.extension._positionThoughtBubble();
            else this.extension._positionExtraPetBubble(this);
        } else {
            const [cx] = this.get_transformed_position();
            this.facing = px0 >= cx + SIZE / 2 ? 1 : -1;
        }
        return Clutter.EVENT_STOP;
    }

    _release(event) {
        if(this._pressStart&&!this.dragging){
            this._pressStart=null;
            if(this.state==='sleep'||this.state==='sleep-start'){if(!this.petConfig)this.extension._sleepUntil=0;this._sleepUntil=0;}
            this.state='pet';this.frame=0;this._petGestureUntil=GLib.get_monotonic_time()+1200000;
            if(!this.petConfig)this.extension._lastAction=GLib.get_monotonic_time();
            return Clutter.EVENT_STOP;
        }
        this._pressStart=null;
        if (!this.dragging) return Clutter.EVENT_PROPAGATE;
        this.dragging = false;
        this._dragMonitor = null;
        this._movementMonitor = Main.layoutManager.findMonitorForActor(this) ?? Main.layoutManager.primaryMonitor;
        this.state = 'idle';
        if (this.petConfig) {
            this.state = 'idle';
            this.frame = 0;
            this._petTargetX = null;
            this._petNextAction = GLib.get_monotonic_time() + 1200000;
            this.extension._updateExtraPetBubble(this);
        } else {
            this.extension.savePosition();
            this.extension.beginIdle();
        }
        return Clutter.EVENT_STOP;
    }
});

export default class PixelPawsExtension extends Extension {
    enable() {
        this.settings = this.getSettings();
        this._lastAction = GLib.get_monotonic_time();
        this._sleepUntil = 0;
        this._snowStage = '';
        this._snowEventUntil = 0;
        this._lastSnowCheck = this._lastAction;
        this._actor = new PixelCat(this);
        this._petActors = [this._actor];
        this._extraPets = [];
        this._loadEquippedPets();
        this._thoughtBubble = new ThoughtBubble();
        Main.layoutManager.addChrome(this._thoughtBubble, { affectsStruts: false, trackFullscreen: false });
        this._thoughtUntil = 0;
        this._thoughtKind = '';
        this._musicPlaying = false;
        this._audioCheckBusy = false;
        this._lastMusicThought = GLib.get_monotonic_time();
        this._musicPoll = GLib.timeout_add(GLib.PRIORITY_DEFAULT, MUSIC_POLL_MS, () => { this._pollMusic(); return GLib.SOURCE_CONTINUE; });
        this._lastFocusWindow = null;
        this._lastFocusToken = '';
        const monitor = Main.layoutManager.primaryMonitor;
        const sx = this.settings.get_int('position-x');
        const sy = this.settings.get_int('position-y');
        this._actor.set_position(
            sx < 0 ? monitor.x + Math.floor((monitor.width - SIZE) / 2) : sx,
            sy < 0 ? monitor.y + monitor.height - CAT_HEIGHT - 16 : sy);
        Main.layoutManager.addChrome(this._actor, { affectsStruts: false, trackFullscreen: false });        this._positionThoughtBubble();
        this._skinChanged = this.settings.connect('changed::skin', () => this._actor?.queue_repaint());
        this._animalTypeChanged = this.settings.connect('changed::animal-type', () => this._actor?.queue_repaint());
        this._petsConfigChanged = this.settings.connect('changed::pets-config', () => this._loadEquippedPets());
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
        this._overviewSignal = Main.overview.connect('showing', () => {
            if (this._overviewCheck) GLib.source_remove(this._overviewCheck);
            this._overviewCheck = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 220, () => {
                this._overviewCheck = 0;
                if (!this._actor || this._actor.dragging) return GLib.SOURCE_REMOVE;
                const [x,y]=this._actor.get_position();
                const monitor=Main.layoutManager.findMonitorForActor(this._actor)??Main.layoutManager.primaryMonitor;
                const support=this._findSupport(x,y,monitor);
                if(!support||!support.window)this._startFall();
                return GLib.SOURCE_REMOVE;
            });
        });
        this._timer = GLib.timeout_add(GLib.PRIORITY_DEFAULT, TICK_MS, () => {
            this._tick();
            return GLib.SOURCE_CONTINUE;
        });
    }

    _loadEquippedPets() {
        // Retire old actors completely. Rebuilding the equipment list used to leave
        // destroyed companions in _petActors, causing stale social/collision checks.
        const oldPositions = new Map();
        for (const actor of this._extraPets ?? []) {
            oldPositions.set(actor.petConfig?.id, actor.get_position());
            if (this._catSocial?.a === actor || this._catSocial?.b === actor) {
                const partner = this._catSocial.a === actor ? this._catSocial.b : this._catSocial.a;
                if (partner && !partner.destroyed) {
                    partner._socialPartner = null;
                    partner.state = 'idle';
                    partner.frame = 0;
                }
                this._catSocial = null;
            }
            Main.layoutManager.removeChrome(actor);
            actor.destroy();
        }
        for (const bubble of this._extraPetBubbles ?? []) {
            Main.layoutManager.removeChrome(bubble);
            bubble.destroy();
        }
        this._extraPetBubbles = [];
        this._extraPets = [];
        this._petActors = this._actor ? [this._actor] : [];
        let pets = [];
        try {
            const parsed = JSON.parse(this.settings.get_string('pets-config') || '[]');
            if (Array.isArray(parsed)) pets = parsed;
        } catch (_) {}
        const monitor = Main.layoutManager.primaryMonitor;
        const equipped = pets.filter(p => p && p.enabled && Number.isInteger(Number(p.id)) &&
            Number(p.id) >= 2 && Number(p.id) <= 7).slice(0, 6);
        equipped.forEach((pet, index) => {
            const id = Number(pet.id);
            const type = ['cat','dogs','mushrooms','hamsters','fish'].includes(pet.type) ? pet.type : 'cat';
            const actor = new PixelCat(this, { id, type, skin: Math.max(0, Number(pet.skin) || 0), fatness: ['skinny','average','fat'].includes(pet.fatness) ? pet.fatness : 'average', playful: Math.max(0, Math.min(100, Number(pet.playful ?? 50))), sleepy: Math.max(0, Math.min(100, Number(pet.sleepy ?? 50))), energy: Math.max(0, Math.min(100, Number(pet.energy ?? 50))), extroversion: Math.max(0, Math.min(100, Number(pet.extroversion ?? 50))) });
            const col = index % 4;
            const row = Math.floor(index / 4);
            const fallback = [monitor.x + 24 + col * (SIZE + 18),
                monitor.y + monitor.height - CAT_HEIGHT - 16 - row * (CAT_HEIGHT + 12)];
            const saved = oldPositions.get(id);
            actor.set_position(...(saved ?? fallback));
            Main.layoutManager.addChrome(actor, { affectsStruts: false, trackFullscreen: false });
            actor._movementMonitor = Main.layoutManager.findMonitorForActor(actor) ?? monitor;
            this._extraPets.push(actor);
            this._petActors.push(actor);
            const bubble = new ThoughtBubble();
            Main.layoutManager.addChrome(bubble, { affectsStruts: false, trackFullscreen: false });
            this._extraPetBubbles.push(bubble);
        });
    }

    disable() {
        if (this._timer) GLib.source_remove(this._timer);
        for (const actor of this._extraPets ?? []) {
            Main.layoutManager.removeChrome(actor);
            actor.destroy();
        }
        this._extraPets = [];
        for (const bubble of this._extraPetBubbles ?? []) {
            Main.layoutManager.removeChrome(bubble);
            bubble.destroy();
        }
        this._extraPetBubbles = [];
        this._petActors = [];
        this._catSocial = null;
        if (this._musicPoll) GLib.source_remove(this._musicPoll);
        if (this._skinChanged) this.settings.disconnect(this._skinChanged);
        if (this._animalTypeChanged) this.settings.disconnect(this._animalTypeChanged);
        if (this._petsConfigChanged) this.settings.disconnect(this._petsConfigChanged);
        if (this._animationChanged) this.settings.disconnect(this._animationChanged);
        if (this._windowSignal) global.display.disconnect(this._windowSignal);
        if (this._workspaceSignal) global.workspace_manager.disconnect(this._workspaceSignal);
        if (this._overviewSignal) Main.overview.disconnect(this._overviewSignal);
        if (this._overviewCheck) GLib.source_remove(this._overviewCheck);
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
        this._thoughtBubble.set_position(x + SIZE / 2 - 58, y - 48);
    }

    _positionExtraPetBubble(pet) {
        const index = (this._extraPets ?? []).indexOf(pet);
        const bubble = this._extraPetBubbles?.[index];
        if (!bubble) return;
        const [x, y] = pet.get_position();
        bubble.set_position(x + SIZE / 2 - 58, y - 48);
    }

    _thoughtForActor(actor, now) {
        if (!this.settings.get_boolean('thought-bubbles-enabled')) return '';
        if (actor.dragging) return 'grab';
        if (actor._followTarget) return 'follow';
        if ((actor.petConfig?.type ?? this.settings.get_string('animal-type')) !== 'cat') return '';
        if (actor.state === 'sleep' || actor.state === 'sleep-start') return 'sleep';
        if (actor.state === 'dance') return 'dance';
        if (actor.state === 'chase') return 'chase';
        if (actor.state === 'special') return 'special';
        if (actor._socialPartner) return 'social';
        if (this._musicPlaying) return 'music';
        const [x, y] = actor.get_position();
        const [pointerX, pointerY] = global.get_pointer();
        const distance = Math.hypot(pointerX - (x + SIZE / 2), pointerY - (y + FOOT_OFFSET / 2));
        if (distance < 185) return 'curious';
        if (['play', 'spar'].includes(actor.state)) return 'play';
        if (actor.state === 'groom') return 'groom';
        if (now < (actor._thoughtUntil ?? 0)) return actor._thoughtKind ?? '';
        const sociability=Math.max(0,Math.min(100,Number(actor.petConfig?.extroversion ?? this.settings.get_int('extroversion-level'))))/100;
        if (now >= (actor._nextThought ?? 0) && Math.random() < 0.006+sociability*0.024) {
            const thoughts = ['love', 'play', 'idea', 'hungry'];
            actor._thoughtKind = thoughts[Math.floor(Math.random() * thoughts.length)];
            actor._thoughtUntil = now + (2.2 + Math.random() * 2.5) * 1000000;
            actor._nextThought = now + (12 + Math.random() * 18) * 1000000;
            return actor._thoughtKind;
        }
        return '';
    }

    _updateExtraPetBubble(pet) {
        const index = (this._extraPets ?? []).indexOf(pet);
        const bubble = this._extraPetBubbles?.[index];
        if (!bubble) return;
        bubble.setKind(this._thoughtForActor(pet, GLib.get_monotonic_time()));
        this._positionExtraPetBubble(pet);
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
                        const active = /Corked:\s*no/i.test(block);
                        const role = /media\.role\s*=\s*["']music["']/i.test(block);
                        const app = /application\.name\s*=\s*["'][^"']*(spotify|rhythmbox|amberol|lollypop|elisa|music|tidal|deezer)[^"']*["']/i.test(block);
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


    dropTreat() {
        if(!this._actor||this._actor.dragging||['fall','jump','climb'].includes(this._actor.state))return;
        const animalType=this.settings.get_string('animal-type');
        const skin=animalType==='cat'?(SKINS[this.settings.get_int('skin')]??SKINS[0]):{name:animalType};
        const treats={'Winter Frost':'snowflake','Christmas Elf':'candy-cane','Candy Cane':'candy-cane','Snowflake':'snowflake','Gingerbread':'gingerbread','Reindeer':'carrot','Pumpkin Jack':'pumpkin','Midnight Witch':'moon-cookie','Ghost Kitty':'spirit-cookie','Vampire Velvet':'berry','Ember Dragon':'ember-crystal','Frost Dragon':'ice-crystal','Celestial Dragon':'star-cookie','Phoenix':'sunberry','Galaxy Nebula':'stardust','Royal Gold':'golden-fish','Lunar Spirit':'moon-cookie','Sakura Blossom':'flower','Treasure Hoard':'golden-fish','Rainbow Prism':'rainbow-candy','Forest Sprite':'berry','Void Kitty':'shadow-cookie','Blueberry':'blueberry','Opal':'opal-drop','Neon Comet':'comet-candy'};
        this._treatType=treats[skin.name]??(skin.rarity==='rare'?'rare-crystal':'fish');
        this._treatUntil=GLib.get_monotonic_time()+2600000;
        this._actor.state='eat';this._actor.frame=0;this._lastAction=GLib.get_monotonic_time();this._actor.queue_repaint();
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
        const ws=global.workspace_manager.get_active_workspace();
        const actors=global.get_window_actors();
        const stack=actors.map((actor,index)=>({window:actor.meta_window,actor,index}))
            .filter(item=>item.window&&!item.window.minimized&&item.window.get_workspace()===ws&&actorVisible(item.actor));
        const rects=stack.map(item=>{const r=item.window.get_frame_rect();return{x:r.x,y:r.y,right:r.x+r.width,bottom:r.y+r.height,width:r.width,height:r.height,index:item.index};})
            .filter(r=>r.width>=180&&r.height>=100);
        const visible=[];
        for(const r of rects){
            let spans=[[r.x,r.right]];
            for(const top of rects){
                if(top.index<=r.index||top.y>r.y+3||top.bottom<=r.y+2)continue;
                const next=[];
                for(const [left,right] of spans){
                    if(top.right<=left||top.x>=right)next.push([left,right]);
                    else{if(top.x>left)next.push([left,Math.min(top.x,right)]);if(top.right<right)next.push([Math.max(top.right,left),right]);}
                }
                spans=next;if(!spans.length)break;
            }
            for(const [left,right] of spans)if(right-left>=SIZE*0.8)visible.push({x:left,y:r.y,right,bottom:r.bottom,width:right-left,height:r.height});
        }
        return visible;
    }
    _platforms(monitor) {
        const windows = this._visibleWindows()
            .filter(r => r.right > monitor.x && r.x < monitor.x + monitor.width &&
                r.y > monitor.y && r.y < monitor.y + monitor.height)
            .map(r => ({ x: Math.max(r.x, monitor.x), right: Math.min(r.right, monitor.x + monitor.width),
                top: r.y, bottom: Math.min(r.bottom, monitor.y + monitor.height), window: true }));
        // By default each monitor edge is a wall. When enabled, extend the
        // desktop-floor perch across monitors that directly touch and share
        // the same vertical geometry, allowing pets to walk between them.
        let floorLeft = monitor.x;
        let floorRight = monitor.x + monitor.width;
        if (this.settings.get_boolean('cross-monitor-walking')) {
            const aligned = Main.layoutManager.monitors.filter(m =>
                m.y === monitor.y && m.height === monitor.height);
            let changed = true;
            while (changed) {
                changed = false;
                for (const m of aligned) {
                    const left = m.x;
                    const right = m.x + m.width;
                    if (right === floorLeft) { floorLeft = left; changed = true; }
                    if (left === floorRight) { floorRight = right; changed = true; }
                }
            }
        }
        windows.push({
            x: floorLeft,
            right: floorRight,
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
            window: p.window,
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
        this._lastPhysicsTick=GLib.get_monotonic_time();
        this._climb = null;
        this._target = null;
        this._actor.state = 'fall';
        this._actor.frame = 0;
    }
    _chooseDestination(x, y, monitor) {
        // Score reachable perches instead of always selecting the nearest one.
        // Recent destinations are remembered so roaming feels deliberate rather
        // than like a short loop between the same two window edges.
        const perches = this._perches(monitor);
        const current = this._findSupport(x, y, monitor);
        const preferWindows = this.settings.get_boolean('window-love-enabled');
        let choices = perches.filter(p =>
            Math.hypot(p.x - x, p.y - y) > 110);
        if (preferWindows) {
            const windowPerches = choices.filter(p => p.window);
            if (windowPerches.length)
                choices = windowPerches;
        }
        if (!choices.length)
            return null;

        const history = this._destinationHistory ?? [];
        const scored = choices.map(p => {
            const distance = Math.hypot(p.x - x, p.y - y);
            const repeated = history.filter(h =>
                Math.hypot(h.x - p.x, h.y - p.y) < 90).length;
            const sameLevel = Math.abs(p.y - y) < 45;
            const windowBonus = p.window ? -95 : (preferWindows ? 180 : 0);
            const varietyBonus = sameLevel ? 0 : -35;
            const distanceCost = Math.abs(distance - 360) * 0.22;
            const crowd = (this._petActors ?? []).filter(actor => actor !== this._actor &&
                actor && !actor.destroyed && !actor.dragging).reduce((penalty, actor) => {
                    const [ox, oy] = actor.get_position();
                    const gap = Math.hypot((p.x + SIZE / 2) - (ox + SIZE / 2),
                        (p.y + FOOT_OFFSET / 2) - (oy + FOOT_OFFSET / 2));
                    return penalty + (gap < 190 ? (190 - gap) * 1.8 : 0);
                }, 0);
            return { perch: p, score: distanceCost + repeated * 520 +
                windowBonus + varietyBonus + crowd + Math.random() * 75 };
        });
        scored.sort((a, b) => a.score - b.score);
        return scored[0]?.perch ?? null;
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
        // Give each equipped companion its own lightweight behaviour loop.
        const petNow = GLib.get_monotonic_time();
        const petDt = Math.max(0.008, Math.min(0.055,
            this._lastPetTick ? (petNow - this._lastPetTick) / 1000000 : TICK_MS / 1000));
        this._lastPetTick = petNow;
        this._updateCatSocial(petNow);
        const companionMonitor = Main.layoutManager.primaryMonitor;
        for (const pet of this._extraPets ?? []) {
            // Keep the grab animation moving even while the pointer is holding the pet.
            pet.frame++;
            if (!pet.dragging) {
                if(pet.state==='pet'){if(pet.frame>=36){pet.state='idle';pet.frame=0;}pet.queue_repaint();continue;}
                if (!this.settings.get_boolean('animations-enabled')) {
                    pet.state = 'idle'; pet.frame = 0;
                    pet._petTargetX = null; pet._petJump = null; pet._petClimb = null;
                    this._updateExtraPetBubble(pet);
                    pet.queue_repaint();
                    continue;
                }
                if (['play', 'spar'].includes(pet.state)) {
                    this._updateExtraPetBubble(pet);
                    pet.queue_repaint();
                    continue;
                }
                let [px, py] = pet.get_position();

                // Equipped fish use the same free-swimming physics as the main fish.
                // Window rectangles and monitor edges are solid surfaces; fish bounce
                // independently and keep their own velocity between ticks.
                if (pet.petConfig?.type === 'fish') {
                    const monitor = Main.layoutManager.findMonitorForActor(pet) ?? companionMonitor;
                    const ws = global.workspace_manager.get_active_workspace();
                    const obstacles = global.get_window_actors()
                        .filter(a => a.meta_window && !a.meta_window.minimized &&
                            a.meta_window.get_workspace() === ws && actorVisible(a))
                        .map(a => a.meta_window.get_frame_rect())
                        .filter(r => r.width > 40 && r.height > 40 &&
                            r.x < monitor.x + monitor.width && r.x + r.width > monitor.x &&
                            r.y < monitor.y + monitor.height && r.y + r.height > monitor.y)
                        .map(r => ({ left: r.x - 3, top: r.y - 3, right: r.x + r.width + 3, bottom: r.y + r.height + 3 }));
                    const minX = monitor.x, minY = monitor.y;
                    const maxX = monitor.x + monitor.width - SIZE;
                    const maxY = monitor.y + monitor.height - SIZE;
                    const blocked = (fx, fy) => fx < minX || fy < minY || fx > maxX || fy > maxY ||
                        obstacles.some(r => fx < r.right && fx + SIZE > r.left &&
                            fy < r.bottom && fy + SIZE > r.top);

                    if (blocked(px, py)) {
                        let clear = null;
                        for (let radius = 24; radius <= Math.max(monitor.width, monitor.height) && !clear; radius += 24) {
                            for (let oy = -radius; oy <= radius && !clear; oy += 24) {
                                for (let ox = -radius; ox <= radius; ox += 24) {
                                    if (Math.abs(ox) !== radius && Math.abs(oy) !== radius) continue;
                                    const nx = Math.max(minX, Math.min(maxX, px + ox));
                                    const ny = Math.max(minY, Math.min(maxY, py + oy));
                                    if (!blocked(nx, ny)) { clear = [nx, ny]; break; }
                                }
                            }
                        }
                        if (clear) { px = clear[0]; py = clear[1]; }
                    }
                    if (!Number.isFinite(pet._fishVX) || !Number.isFinite(pet._fishVY)) {
                        const angle = Math.random() * Math.PI * 2;
                        pet._fishVX = Math.cos(angle) * 92;
                        pet._fishVY = Math.sin(angle) * 72;
                        pet._fishNextTurn = petNow + 1800000;
                    }
                    if (petNow >= (pet._fishNextTurn ?? 0)) {
                        const angle = Math.atan2(pet._fishVY, pet._fishVX) + (Math.random() - 0.5) * 1.25;
                        const speed = 75 + Math.random() * 48;
                        pet._fishVX = Math.cos(angle) * speed;
                        pet._fishVY = Math.sin(angle) * speed;
                        pet._fishNextTurn = petNow + (900000 + Math.random() * 2200000);
                    }
                    const elapsed = petDt;
                    pet._lastFishTick = petNow;
                    const dx = pet._fishVX * elapsed, dy = pet._fishVY * elapsed;
                    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 4));
                    let hitX = false, hitY = false;
                    for (let i = 0; i < steps; i++) {
                        const nx = px + dx / steps;
                        if (!blocked(nx, py)) px = nx; else hitX = true;
                        const ny = py + dy / steps;
                        if (!blocked(px, ny)) py = ny; else hitY = true;
                    }
                    if (hitX) pet._fishVX = -pet._fishVX;
                    if (hitY) pet._fishVY = -pet._fishVY;
                    if (hitX && hitY) {
                        const angle = Math.random() * Math.PI * 2;
                        pet._fishVX = Math.cos(angle) * 95;
                        pet._fishVY = Math.sin(angle) * 75;
                    }
                    pet.set_position(Math.round(px), Math.round(py));
                    pet.state = 'swim';
                    pet.facing = pet._fishVX >= 0 ? 1 : -1;
                    pet.queue_repaint();
                    continue;
                }

                const monitor = pet._movementMonitor ??
                    (pet._movementMonitor = Main.layoutManager.findMonitorForActor(pet) ?? companionMonitor);
                const platforms = this._platforms(monitor);
                const floor = monitor.y + monitor.height - CAT_HEIGHT;
                // Emergency recovery for old/out-of-bounds positions: never leave a
                // companion below its monitor where it can become permanently invisible.
                if (py > floor + 8) {
                    py = floor;
                    pet._petJump = null; pet._petClimb = null;
                    pet.jumpProgress = 0; pet._petFallVelocity = 0;
                    pet.state = 'land'; pet.frame = 0;
                    pet.set_position(Math.round(px), Math.round(py));
                }
                const [pointerX, pointerY] = global.get_pointer();
                const petCenterX = px + SIZE / 2;
                const petCenterY = py + FOOT_OFFSET / 2;
                const pointerDistance = Math.hypot(pointerX - petCenterX, pointerY - petCenterY);
                const currentSupport = platforms.find(p =>
                    petCenterX >= p.x + 2 && petCenterX <= p.right - 2 &&
                    Math.abs(py + FOOT_OFFSET - p.top) <= 8) ?? null;
                if (pet.state === 'idle' && pointerDistance < CURSOR_SCRATCH_DISTANCE &&
                    petNow > (pet._cursorCooldown ?? 0)) {
                    pet.state = 'scratch'; pet.frame = 0;
                    pet._cursorCooldown = petNow + 1800000;
                } else if (pet.state === 'idle' && pointerDistance < CURSOR_NOTICE_DISTANCE && currentSupport) {
                    pet.state = 'chase'; pet.frame = 0;
                }
                const previousFeet = py + FOOT_OFFSET;

                // Hop between desktop and window-top platforms.
                if (pet.state === 'jump' && pet._petJump) {
                    pet._petJump.elapsed += petDt;
                    const t = Math.min(1, pet._petJump.elapsed / pet._petJump.duration);
                    pet.jumpProgress = t;
                    const arc = Math.sin(Math.PI * t) * 168;
                    px = pet._petJump.x0 + (pet._petJump.x1 - pet._petJump.x0) * t;
                    py = pet._petJump.y0 + (pet._petJump.y1 - pet._petJump.y0) * t - arc;
                    pet.facing = pet._petJump.x1 >= pet._petJump.x0 ? 1 : -1;
                    if (t >= 1) {
                        px = pet._petJump.x1; py = pet._petJump.y1;
                        pet._petJump = null; pet.jumpProgress = 0; pet.state = 'land'; pet.frame = 0;
                        pet._petNextAction = petNow + 900000;
                    }
                    pet.set_position(Math.round(px), Math.round(py));
                } else if (pet.state === 'climb' && pet._petClimb) {
                    pet._petClimb.elapsed += petDt;
                    const t = Math.min(1, pet._petClimb.elapsed / CLIMB_DURATION);
                    const eased = t * t * (3 - 2 * t);
                    py = pet._petClimb.y0 + (pet._petClimb.y1 - pet._petClimb.y0) * eased;
                    px = pet._petClimb.x;
                    pet.set_position(Math.round(px), Math.round(py));
                    if (t >= 1) {
                        pet._petClimb = null; pet.state = 'land'; pet.frame = 0;
                        pet._petNextAction = petNow + 800000;
                    }
                } else if (pet.state === 'fall') {
                    pet._petFallVelocity = Math.min(420, (pet._petFallVelocity ?? 0) + 820 * petDt);
                    py += pet._petFallVelocity * petDt;
                    const nextFeet = py + FOOT_OFFSET;
                    const center = px + SIZE / 2;
                    const landing = platforms.find(p =>
                        center >= p.x + 2 && center <= p.right - 2 &&
                        previousFeet <= p.top + 3 && nextFeet >= p.top);
                    if (landing) {
                        py = landing.top - FOOT_OFFSET;
                        pet._petFallVelocity = 0;
                        pet.state = 'land';
                        pet.frame = 0;
                        pet._petNextAction = petNow + (landing.window ? 45000000 : 1800000);
                    } else if (py >= floor) {
                        py = floor;
                        pet._petJump = null; pet._petClimb = null;
                        pet.jumpProgress = 0;
                        pet._petFallVelocity = 0;
                        pet.state = 'land';
                        pet.frame = 0;
                        pet._petNextAction = petNow + 1800000;
                    }
                    pet.set_position(Math.round(px), Math.round(py));
                } else if (pet.state === 'follow') {
                    const leader = pet._followTarget;
                    if (!leader || leader.destroyed || leader.dragging || leader === pet) {
                        pet._followTarget = null; pet.state = 'idle'; pet.frame = 0;
                    } else {
                        const [lx, ly] = leader.get_position();
                        const leaderMonitor = Main.layoutManager.findMonitorForActor(leader);
                        const sameMonitor = leaderMonitor && monitor.x === leaderMonitor.x && monitor.y === leaderMonitor.y;
                        const leaderSupport = sameMonitor ? platforms.find(p => lx + SIZE / 2 >= p.x + 2 && lx + SIZE / 2 <= p.right - 2 && Math.abs(ly + FOOT_OFFSET - p.top) <= 8) : null;
                        const mySupport = platforms.find(p => px + SIZE / 2 >= p.x + 2 && px + SIZE / 2 <= p.right - 2 && Math.abs(py + FOOT_OFFSET - p.top) <= 8);
                        if (!leaderSupport || !mySupport || leaderSupport.top !== mySupport.top) {
                            pet._followTarget = null; pet.state = 'idle'; pet.frame = 0;
                        } else if (Math.abs(lx - px) > 82) {
                            pet._petTargetX = lx + (px < lx ? -82 : 82);
                            pet.state = 'walk'; pet.frame = 0;
                        }
                    }
                } else if (pet.state === 'walk' && pet._petTargetX !== null) {
                    if (pet._followTarget && !pet._followTarget.destroyed) {
                        const [leaderX] = pet._followTarget.get_position();
                        pet._petTargetX = leaderX + (px < leaderX ? -82 : 82);
                    }
                    const dx = pet._petTargetX - px;
                    const energy=Math.max(0,Math.min(100,Number(pet.petConfig?.energy??50)))/100;
                    const step = Math.sign(dx) * Math.min(0.65+energy*1.35, Math.abs(dx));
                    const nextX = px + step;
                    const support = platforms.find(p =>
                        nextX + SIZE / 2 >= p.x + 2 && nextX + SIZE / 2 <= p.right - 2 &&
                        Math.abs(py + FOOT_OFFSET - p.top) <= 8);
                    if (support) {
                        px = nextX;
                        py = support.top - FOOT_OFFSET;
                        pet.facing = Math.sign(dx) || pet.facing;
                        pet.set_position(Math.round(px), Math.round(py));
                        if (Math.abs(dx) <= 1.5) {
                            pet._petTargetX = null;
                            pet.state = pet._followTarget ? 'follow' : 'idle';
                            pet.frame = 0;
                            pet._petNextAction = petNow + (2 + Math.random() * 5) * 1000000;
                        }
                    } else {
                        pet._petTargetX = null;
                        pet.state = 'fall';
                        pet.frame = 0;
                        pet._petFallVelocity = 0;
                    }
                } else if (pet.state === 'chase') {
                    const dx = pointerX - (px + SIZE / 2);
                    const dy = pointerY - (py + FOOT_OFFSET / 2);
                    const support = platforms.find(p =>
                        px + SIZE / 2 >= p.x + 2 && px + SIZE / 2 <= p.right - 2 &&
                        Math.abs(py + FOOT_OFFSET - p.top) <= 8) ?? null;
                    if (support && dy < -22 && Math.abs(dx) < 270 &&
                        petNow > (pet._cursorJumpCooldown ?? 0)) {
                        const targets = platforms.filter(p => p.top < support.top - 12 &&
                            support.top - p.top <= 180 && pointerX >= p.x - 28 && pointerX <= p.right + 28)
                            .map(p => ({ x: Math.max(p.x, Math.min(p.right - SIZE, pointerX - SIZE / 2)),
                                y: p.top - FOOT_OFFSET,
                                score: Math.abs((p.x + p.right) / 2 - pointerX) +
                                    Math.abs((support.top - p.top) - Math.min(165, -dy)) * 1.4 }));
                        targets.sort((a, b) => a.score - b.score);
                        if (targets.length) {
                            const target = targets[0];
                            pet._petJump = { x0: px, y0: py, x1: target.x, y1: target.y, elapsed: 0,
                                duration: Math.max(0.55, Math.min(1.15, 0.55 + Math.hypot(target.x - px, target.y - py) / 900)) };
                            pet.jumpProgress = 0;
                            pet.state = 'jump'; pet.frame = 0;
                            pet._cursorJumpCooldown = petNow + 1800000;
                        } else { pet.state = 'idle'; pet.frame = 0; }
                    } else if (Math.abs(dx) < 24 || pointerDistance > CURSOR_NOTICE_DISTANCE + 70) {
                        pet.state = 'scratch'; pet.frame = 0;
                    } else {
                        const nextX = px + Math.sign(dx) * 2.6;
                        const nextSupport = platforms.find(p =>
                            nextX + SIZE / 2 >= p.x + 2 && nextX + SIZE / 2 <= p.right - 2 &&
                            Math.abs(py + FOOT_OFFSET - p.top) <= 8);
                        if (nextSupport) {
                            px = nextX; py = nextSupport.top - FOOT_OFFSET;
                            pet.facing = Math.sign(dx);
                            pet.set_position(Math.round(px), Math.round(py));
                        } else { pet.state = 'idle'; pet.frame = 0; }
                    }
                } else if (pet.state === 'idle' || pet.state === 'land') {
                    const support = platforms.find(p =>
                        px + SIZE / 2 >= p.x + 2 && px + SIZE / 2 <= p.right - 2 &&
                        Math.abs(py + FOOT_OFFSET - p.top) <= 8);
                    pet._petAwakeSince ??= petNow;
                    if (!support && pet.state !== 'land') {
                        pet.state = 'fall'; pet.frame = 0; pet._petFallVelocity = 0;
                        pet._petJump = null; pet._petClimb = null;
                    } else if (pet.state === 'land' && pet.frame >= 5) {
                        pet.state = 'idle'; pet.frame = 0; pet._petNextAction = petNow + 700000;
                    } else if (pet.state === 'idle' && !pet.hovered &&
                        petNow - pet._petAwakeSince >= (240 - Math.max(0,Math.min(100,Number(pet.petConfig?.sleepy??50))) * 2.4) * 1000000) {
                        pet.state = 'sleep-start'; pet.frame = 0;
                        pet._petTargetX = null; pet._petJump = null; pet._followTarget = null;
                    } else if (pet.state === 'idle' && petNow >= (pet._petNextAction ?? 0) && !pet.hovered) {
                        const petPlayfulness=Math.max(0,Math.min(100,Number(pet.petConfig?.playful??50)))/100;
                        const petSleepiness=Math.max(0,Math.min(100,Number(pet.petConfig?.sleepy??50)))/100;
                        const petExtroversion=Math.max(0,Math.min(100,Number(pet.petConfig?.extroversion??50)))/100;
                        if (petSleepiness >= 0.99) { pet.state = 'sleep-start'; pet.frame = 0; pet._followTarget = null; continue; }
                        const followCandidates = (this._petActors ?? []).filter(other => other !== pet && !other.destroyed && !other.dragging && other.petConfig?.type !== 'fish');
                        if (followCandidates.length && Math.random() < 0.025 + petExtroversion * 0.30) {
                            const target = followCandidates[Math.floor(Math.random() * followCandidates.length)];
                            const [tx, ty] = target.get_position();
                            const targetMonitor = Main.layoutManager.findMonitorForActor(target);
                            const targetPlatform = targetMonitor && targetMonitor.x === monitor.x && targetMonitor.y === monitor.y ? this._platforms(targetMonitor).find(p => tx + SIZE / 2 >= p.x + 2 && tx + SIZE / 2 <= p.right - 2 && Math.abs(ty + FOOT_OFFSET - p.top) <= 8) : null;
                            const myPlatform = platforms.find(p => px + SIZE / 2 >= p.x + 2 && px + SIZE / 2 <= p.right - 2 && Math.abs(py + FOOT_OFFSET - p.top) <= 8);
                            if (targetPlatform && myPlatform && targetPlatform.top === myPlatform.top && Math.abs(tx - px) > 85) {
                                pet._followTarget = target; pet.state = 'follow'; pet.frame = 0; pet._petNextAction = petNow + 5000000; continue;
                            }
                        }
                        if (pet.petConfig?.type === 'cat' && Math.random() < 0.03+petPlayfulness*0.14) {
                            pet._danceStyle = Math.floor(Math.random() * 10);
                            pet.state = 'dance'; pet.frame = 0;
                            pet._petNextAction = petNow + 3200000;
                            continue;
                        }
                        if (Math.random() < 0.16) {
                            pet.state = 'groom'; pet.frame = 0;
                            pet._petNextAction = petNow + 1600000;
                            continue;
                        }
                        if (pet.petConfig?.type === 'cat' && Math.random() < 0.08) {
                            pet.state = 'special'; pet.frame = 0;
                            pet._petNextAction = petNow + 2000000;
                            continue;
                        }
                        if (!this.settings.get_boolean('wander-enabled')) {
                            pet._petNextAction = petNow + 1200000;
                            continue;
                        }
                        const climbSide = this._findClimbableSide(px, py, monitor);
                        if (climbSide && Math.random() < 0.18) {
                            pet._petClimb = { x: climbSide.x, y0: py, y1: climbSide.y, elapsed: 0 };
                            pet._petFallVelocity = 0; pet.state = 'climb'; pet.frame = 0;
                            pet._petNextAction = petNow + 1800000;
                            pet.set_position(Math.round(climbSide.x), Math.round(py));
                            this._updateExtraPetBubble(pet); pet.queue_repaint();
                            continue;
                        }
                        const others = (this._petActors ?? [])
                            .filter(other => other !== pet && !other.dragging)
                            .map(other => {
                                const [ox, oy] = other.get_position();
                                return { x: ox + SIZE / 2, y: oy + FOOT_OFFSET / 2 };
                            });
                        const candidates = [];
                        const windowPlatforms = this.settings.get_boolean('window-love-enabled')
                            ? platforms.filter(platform => platform.window) : [];
                        const preferredPlatforms = windowPlatforms.length ? windowPlatforms : platforms;
                        for (const platform of preferredPlatforms) {
                            const left = platform.x + 10, right = platform.right - SIZE - 10;
                            if (right <= left) continue;
                            for (let n = 0; n < 5; n++) {
                                const tx = left + Math.random() * (right - left);
                                const ty = platform.top - FOOT_OFFSET;
                                if (Math.hypot(tx - px, ty - py) < 100) continue;
                                const cx = tx + SIZE / 2, cy = ty + FOOT_OFFSET / 2;
                                if (others.some(other => Math.hypot(cx - other.x, cy - other.y) < SIZE + 62))
                                    continue;
                                candidates.push({ x: tx, y: ty, platform });
                            }
                        }
                        if (candidates.length) {
                            // Pick a destination using distance, platform variety,
                            // other pets' space, and a short memory of recent stops.
                            const history = pet._destinationHistory ?? [];
                            const target = candidates.map(candidate => {
                                const distance = Math.hypot(candidate.x - px, candidate.y - py);
                                const repeats = history.filter(h =>
                                    Math.hypot(h.x - candidate.x, h.y - candidate.y) < 90).length;
                                const score = Math.abs(distance - 300) * 0.25 +
                                    repeats * 600 + (candidate.platform.window ? -35 : 0) +
                                    Math.random() * 100;
                                return { candidate, score };
                            }).sort((a, b) => a.score - b.score)[0].candidate;
                            pet._destinationHistory = [...history, { x: target.x, y: target.y }].slice(-5);
                            if (support && support.x === target.platform.x &&
                                support.right === target.platform.right && support.top === target.platform.top) {
                                pet._petTargetX = target.x; pet.state = 'walk';
                            } else {
                                pet._petJump = {
                                    x0: px, y0: py, x1: target.x, y1: target.y, elapsed: 0,
                                    duration: Math.max(0.55, Math.min(1.25,
                                        0.55 + Math.hypot(target.x - px, target.y - py) / 850)),
                                };
                                pet.jumpProgress = 0;
                                pet.state = 'jump';
                            }
                            pet.frame = 0;
                        }
                        pet._petNextAction = petNow + (2 + Math.random() * 3) * 1000000;
                    }
                } else if (pet.state === 'dance' && pet.frame >= 96) {
                    pet.state = 'idle'; pet.frame = 0;
                    pet._petNextAction = petNow + (4 + Math.random() * 7) * 1000000;
                } else if (pet.state === 'sleep-start' && pet.frame >= 24) {
                    pet.state = 'sleep';
                    pet.frame = 0;
                    pet._petNextAction = petNow + (60 + Math.random() * 240) * 1000000;
                } else if (pet.state === 'sleep') {
                    const sleepSupport = platforms.find(p =>
                        px + SIZE / 2 >= p.x + 2 && px + SIZE / 2 <= p.right - 2 &&
                        Math.abs(py + FOOT_OFFSET - p.top) <= 8);
                    if (!sleepSupport) {
                        pet.state = 'fall'; pet.frame = 0; pet._petFallVelocity = 0;
                    } else if (Number(pet.petConfig?.sleepy ?? 50) >= 99) {
                        pet._petNextAction = petNow + 600000000;
                    } else if (petNow >= pet._petNextAction) {
                        pet.state = 'wake'; pet.frame = 0;
                        pet._petAwakeSince = petNow;
                        pet._petNextAction = petNow + 600000;
                    }
                } else if (pet.state === 'wake' && pet.frame >= 18) {
                    pet.state = 'idle'; pet.frame = 0;
                    pet._petNextAction = petNow + 900000;
                } else if (pet.state === 'eat' && petNow >= pet._petNextAction) {
                    pet.state = 'idle';
                    pet.frame = 0;
                    pet._petNextAction = petNow + (2 + Math.random() * 5) * 1000000;
                } else if (pet.state === 'special' && pet.frame >= 60) {
                    pet.state = 'idle'; pet.frame = 0;
                    pet._petNextAction = petNow + (2 + Math.random() * 5) * 1000000;
                } else if (pet.state === 'groom' && pet.frame >= 48) {
                    pet.state = 'idle';
                    pet.frame = 0;
                    pet._petNextAction = petNow + (2 + Math.random() * 5) * 1000000;
                } else if (pet.state === 'scratch' && pet.frame >= 30) {
                    pet.state = 'idle';
                    pet.frame = 0;
                    pet._petNextAction = petNow + (2 + Math.random() * 5) * 1000000;
                }
            }
            this._updateExtraPetBubble(pet);
            pet.queue_repaint();
        }
        if (!this._actor) return GLib.SOURCE_REMOVE;
        this._actor.frame++;
        if (this._actor.state === 'pet' && this._actor.frame >= 36) { this._actor.state = 'idle'; this._actor.frame = 0; }
        const now = GLib.get_monotonic_time();
        const dt=Math.max(0.008,Math.min(0.055,this._lastPhysicsTick?(now-this._lastPhysicsTick)/1000000:TICK_MS/1000));
        this._lastPhysicsTick=now;
        if (this._actor.dragging) {
            const [dx, dy] = this._actor.get_position();
            const tx = this._actor.dragTargetX ?? dx;
            const ty = this._actor.dragTargetY ?? dy;
            this._actor.set_position(tx, ty);
            this._actor.queue_repaint();
            this._positionThoughtBubble();
            if (this._thoughtBubble) this._thoughtBubble.setKind(
                this.settings.get_boolean('thought-bubbles-enabled') ? 'grab' : '');
            return GLib.SOURCE_CONTINUE;
        }
        if (!this.settings.get_boolean('animations-enabled')) {
            if (this._thoughtBubble) {
                this._thoughtBubble.setKind(this.settings.get_boolean('thought-bubbles-enabled') &&
                    now < this._thoughtUntil ? this._thoughtKind : '');
                this._positionThoughtBubble();
            }
            this._actor.queue_repaint();
            return GLib.SOURCE_CONTINUE;
        }

        const idleFor = (now - this._lastAction) / 1000000;
        if(this._actor.state==='special'&&now>=(this._specialUntil??0)){this._actor.state='idle';this._actor.frame=0;this._lastAction=now;}
        const skinIndex = this.settings.get_int('skin');
        const winterCat = skinIndex >= 35 && skinIndex <= 40;
        if (this._snowStage && now >= this._snowEventUntil) this._snowStage = '';
        if (now - this._lastSnowCheck >= 20000000) {
            this._lastSnowCheck = now;
            const canSnow = winterCat && !this._snowStage && !this._actor.dragging &&
                ['idle','walk','scratch','groom'].includes(this._actor.state);
            if (canSnow && Math.random() < 0.10) {
                this._snowStage = 'cloud';
                this._snowEventStart = now;
                this._snowEventUntil = now + 3400000;
            }
        }
        if (this._snowStage) {
            const elapsed = now - (this._snowEventStart ?? now);
            this._snowStage = elapsed < 700000 ? 'cloud' : elapsed < 2700000 ? 'covered' : 'shake';
        }
        if (this._musicPlaying && now - this._lastMusicThought > 60000000 && now - this._thoughtUntil > 0 && Math.random() < 0.002) {
            this._thoughtKind = 'music';
            this._thoughtUntil = now + 3000000;
            this._lastMusicThought = now;
        }
        let [x, y] = this._actor.get_position();
        const monitor = this._actor._movementMonitor ??= (Main.layoutManager.findMonitorForActor(this._actor) ?? Main.layoutManager.primaryMonitor);
        const platforms = this._platforms(monitor);
        const floor = monitor.y + monitor.height - CAT_HEIGHT;
        if (y > floor + 8) {
            y = floor;
            this._jump = null; this._climb = null;
            this._fallVelocity = 0; this._actor.jumpProgress = 0;
            this._actor.set_position(Math.max(monitor.x, Math.min(x, monitor.x + monitor.width - SIZE)), y);
            this._actor.state = 'land'; this._actor.frame = 0;
            this._lastAction = now;
        }

        // Read the real desktop pointer. A nearby pointer wakes a sleeping cat;
        // otherwise the cat will approach it or playfully paw at it.
        const [pointerX, pointerY] = global.get_pointer();

        // Fish swim freely through open desktop space. Every visible window on the
        // active workspace is treated as a solid rectangle, not a perch.
        if (this.settings.get_string('animal-type') === 'fish' &&
            !['sleep', 'sleep-start'].includes(this._actor.state)) {
            const ws = global.workspace_manager.get_active_workspace();
            const obstacles = global.get_window_actors()
                .filter(a => a.meta_window && !a.meta_window.minimized &&
                    a.meta_window.get_workspace() === ws && actorVisible(a))
                .map(a => a.meta_window.get_frame_rect())
                .filter(r => r.width > 40 && r.height > 40 &&
                    r.x < monitor.x + monitor.width && r.x + r.width > monitor.x &&
                    r.y < monitor.y + monitor.height && r.y + r.height > monitor.y)
                .map(r => ({left:r.x-3, top:r.y-3, right:r.x+r.width+3, bottom:r.y+r.height+3}));

            const minX = monitor.x, minY = monitor.y;
            const maxX = monitor.x + monitor.width - SIZE;
            const maxY = monitor.y + monitor.height - SIZE;
            const blocked = (px, py) => px < minX || py < minY || px > maxX || py > maxY ||
                obstacles.some(r => px < r.right && px + SIZE > r.left &&
                    py < r.bottom && py + SIZE > r.top);

            // If the selected fish starts inside a window, relocate it to the
            // nearest open spot before beginning its flight.
            if (blocked(x, y)) {
                let found = null;
                for (let radius=24; radius<=Math.max(monitor.width,monitor.height) && !found; radius+=24) {
                    for (let oy=-radius; oy<=radius && !found; oy+=24) {
                        for (let ox=-radius; ox<=radius; ox+=24) {
                            if (Math.abs(ox)!==radius && Math.abs(oy)!==radius) continue;
                            const nx=Math.max(minX,Math.min(maxX,x+ox));
                            const ny=Math.max(minY,Math.min(maxY,y+oy));
                            if(!blocked(nx,ny)){found=[nx,ny];break;}
                        }
                    }
                }
                if(found){x=found[0];y=found[1];this._actor.set_position(x,y);}
            }

            if (!Number.isFinite(this._fishVX) || !Number.isFinite(this._fishVY)) {
                const angle = Math.random() * Math.PI * 2;
                this._fishVX = Math.cos(angle) * 92;
                this._fishVY = Math.sin(angle) * 72;
                this._fishNextTurn = now + 1800000;
            }
            if (now >= (this._fishNextTurn ?? 0)) {
                const angle=Math.atan2(this._fishVY,this._fishVX)+(Math.random()-0.5)*1.25;
                const speed=75+Math.random()*48;
                this._fishVX=Math.cos(angle)*speed;
                this._fishVY=Math.sin(angle)*speed;
                this._fishNextTurn=now+(900000+Math.random()*2200000);
            }

            // Substep movement so a fast frame cannot tunnel through a window.
            const moveX=this._fishVX*dt, moveY=this._fishVY*dt;
            const steps=Math.max(1,Math.ceil(Math.max(Math.abs(moveX),Math.abs(moveY))/4));
            let hitX=false, hitY=false;
            for(let i=0;i<steps;i++){
                const nx=x+moveX/steps;
                if(!blocked(nx,y)) x=nx; else hitX=true;
                const ny=y+moveY/steps;
                if(!blocked(x,ny)) y=ny; else hitY=true;
            }
            if(hitX) this._fishVX=-this._fishVX;
            if(hitY) this._fishVY=-this._fishVY;
            if(hitX && hitY){
                const angle=Math.random()*Math.PI*2;
                this._fishVX=Math.cos(angle)*95;
                this._fishVY=Math.sin(angle)*75;
            }
            this._actor.set_position(Math.round(x),Math.round(y));
            this._actor.state='swim';
            this._actor.facing=this._fishVX>=0?1:-1;
            this._actor.queue_repaint();
            if(this._thoughtBubble) {
                this._thoughtBubble.setKind(this._actor.dragging ? 'grab' : '');
                this._positionThoughtBubble();
            }
            return GLib.SOURCE_CONTINUE;
        }

        const catCX = x + SIZE / 2;
        const catCY = y + FOOT_OFFSET / 2;
        const pointerDistance = Math.hypot(pointerX - catCX, pointerY - catCY);
        if (!['sleep', 'wake', 'drag', 'jump', 'fall', 'climb', 'land', 'groom', 'dance', 'play', 'spar'].includes(this._actor.state) &&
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
            this._jump.elapsed += dt;
            const t = Math.min(1, this._jump.elapsed / Math.max(0.48,JUMP_DURATION + Math.abs(this._jump.x1-this._jump.x0)/900));
            const hopDistance=Math.abs(this._jump.x1-this._jump.x0);
            const arc=Math.sin(Math.PI*t)*Math.min(180,48+Math.abs(this._jump.y1-this._jump.y0)*0.45+hopDistance*0.12);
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
            this._climb.elapsed += dt;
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
            this._fallVelocity = Math.min(360, (this._fallVelocity ?? 0) + 760 * dt);
            y += this._fallVelocity * dt;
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
                this._jump = null; this._climb = null;
                this._fallVelocity = 0; this._actor.jumpProgress = 0;
                this._actor.set_position(
                    Math.max(monitor.x, Math.min(x, monitor.x + monitor.width - SIZE)), y);
                this._actor.state = 'land';
                this._actor.frame = 0;
                this._fallVelocity = 0;
                this._lastAction = now;
            } else {
                this._actor.set_position(x, y);
            }
        } else if (this._actor.state === 'dance') {
            if (this._actor.frame >= 96) {
                this._actor.state = 'idle'; this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'scratch') {
            if (this._actor.frame >= 30) {
                this._actor.state = 'idle';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'chase') {
            const dx = pointerX - (x + SIZE / 2);
            const dy = pointerY - (y + FOOT_OFFSET / 2);
            const currentSupport = this._findSupport(x, y, monitor);
            if (currentSupport && dy < -22 && Math.abs(dx) < 270 &&
                now > (this._cursorJumpCooldown ?? 0)) {
                const candidates = platforms
                    .filter(p => p.top < currentSupport.top - 12 &&
                        currentSupport.top - p.top <= 180 &&
                        pointerX >= p.x - 28 && pointerX <= p.right + 28)
                    .map(p => ({
                        x: Math.max(p.x, Math.min(p.right - SIZE, pointerX - SIZE / 2)),
                        y: p.top - FOOT_OFFSET,
                        score: Math.abs((p.x + p.right) / 2 - pointerX) +
                            Math.abs((currentSupport.top - p.top) - Math.min(165, -dy)) * 1.4,
                    }))
                    .filter(t => t.x >= monitor.x && t.x + SIZE <= monitor.x + monitor.width);
                candidates.sort((a, b) => a.score - b.score);
                if (candidates.length) {
                    this._cursorJumpCooldown = now + 1800000;
                    this._startJump(candidates[0]);
                } else {
                    this._actor.state = 'idle';
                    this._actor.frame = 0;
                }
            } else if (Math.abs(dx) < 24 || pointerDistance > CURSOR_NOTICE_DISTANCE + 70) {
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
        } else if (this._actor.state === 'special') {
            if (this._actor.frame >= 60) this.beginIdle();
        } else if (this._actor.state === 'eat') {
            if (this._actor.frame >= 78 || now >= (this._treatUntil ?? 0)) this.beginIdle();
        } else if (this._actor.state === 'sleep-start') {
            if(this._actor.frame>=24){this._actor.state='sleep';this._actor.frame=0;}
        } else if (this._actor.state === 'sleep') {
            if (this.settings.get_int('sleepy-level') >= 99 && this._findSupport(x, y, monitor)) {
                this._sleepUntil = now + 600000000;
            } else if (!this._findSupport(x, y, monitor)) {
                this._actor.state = 'fall';
                this._actor.frame = 0;
                this._fallVelocity = 0;
                this._sleepUntil = 0;
            } else if (now >= (this._sleepUntil || (this._lastAction + 300000000))) {
                this._actor.state = 'wake';
                this._actor.frame = 0;
                this._lastAction = now;
                this._sleepUntil = 0;
            }
        } else if (this._actor.state === 'walk' && this._target) {
            const dx = this._target.x - x;
            const mainEnergy = Math.max(0, Math.min(100, this.settings.get_int('energy-level'))) / 100;
            const mainWalkSpeed = WALK_SPEED * (0.55 + mainEnergy * 0.9);
            const nextX = x + Math.sign(dx) * Math.min(mainWalkSpeed, Math.abs(dx));
            const support = this._findSupport(nextX, y, monitor);
            if (!support) {
                this._actor.set_position(nextX, y);
                this._startFall();
            } else {
                this._actor.set_position(nextX, support.top - FOOT_OFFSET);
                if (dx) this._actor.facing = Math.sign(dx);
                if (Math.abs(dx) <= mainWalkSpeed) {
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
            } else if (this.settings.get_int('sleepy-level') >= 99) {
                this._actor.state = 'sleep-start'; this._actor.frame = 0;
                this._target = null; this._sleepUntil = now + 600000000;
            } else if (this.settings.get_boolean('wander-enabled') &&
                idleFor > (9 - this.settings.get_int('energy-level') / 100 * 4) + Math.random() * 8) {
                const climb=this._findClimbableSide(x,y,monitor);
                if(climb&&Math.random()<0.22){this._startClimb(climb,y);}
                else if(this.settings.get_string('animal-type') === 'cat' &&
                    Math.random() < 0.025+this.settings.get_int('playful-level')/100*0.15){
                    this._actor._danceStyle = Math.floor(Math.random() * 10);
                    this._actor.state = 'dance'; this._actor.frame = 0;
                    this._lastAction = now;
                }
                else if(Math.random()<0.16){this._actor.state='special';this._actor.frame=0;this._specialUntil=now+2000000;this._lastAction=now;}
                else {
                const idleChoice = Math.random();
                const sleepy=this.settings.get_int('sleepy-level')/100;
                const playful=this.settings.get_int('playful-level')/100;
                if (idleChoice < 0.12 * (1 - sleepy)) {
                    this._actor.state = 'groom';
                    this._actor.frame = 0;
                    this._lastAction = now;
                } else if (idleChoice < 0.12 * (1 - sleepy) + 0.08 + sleepy * 0.72) {
                    this._actor.state = 'sleep-start';
                    this._actor.frame = 0;
                    this._lastAction = now;
                    this._sleepUntil = now + Math.round((60+Math.random()*240)*(0.65+sleepy*0.8)*1000000);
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
                        this._destinationHistory = [
                            ...(this._destinationHistory ?? []),
                            { x: target.x, y: target.y },
                        ].slice(-6);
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
        }

        this._resolvePetCollisions();
        this._actor.queue_repaint();
        if (this._thoughtBubble) {
            const kind = this._thoughtForActor(this._actor, now) ||
                (this.settings.get_boolean('thought-bubbles-enabled') && now < this._thoughtUntil ? this._thoughtKind : '');
            this._thoughtBubble.setKind(kind);
            this._positionThoughtBubble();
        }
        return GLib.SOURCE_CONTINUE;
    }

    _updateCatSocial(now) {
        if (!this.settings.get_boolean('animations-enabled') ||
            !this.settings.get_boolean('social-interactions-enabled')) {
            if (this._catSocial) {
                for (const actor of [this._catSocial.a, this._catSocial.b]) {
                    if (actor && !actor.destroyed) {
                        actor.state = 'idle'; actor.frame = 0; actor._socialPartner = null;
                    }
                }
                this._catSocial = null;
            }
            return;
        }
        const actors = (this._petActors ?? []).filter(actor => actor && !actor.destroyed &&
            !actor.dragging && Number(actor.petConfig?.sleepy ?? this.settings.get_int('sleepy-level')) < 99 &&
            (actor.petConfig?.type ?? this.settings.get_string('animal-type')) === 'cat');

        if (this._catSocial) {
            const social = this._catSocial;
            const { a, b } = social;
            if (!a || !b || a.destroyed || b.destroyed || a.dragging || b.dragging ||
                now - social.started >= social.duration) {
                if (a && !a.destroyed && !a.dragging) a.set_position(social.aX, social.aY);
                if (b && !b.destroyed && !b.dragging) b.set_position(social.bX, social.bY);
                for (const actor of [a, b]) {
                    if (!actor || actor.destroyed) continue;
                    actor.state = 'idle'; actor.frame = 0; actor._socialPartner = null;
                    actor._socialNext = now + (12 + Math.random() * 18) * 1000000;
                    if (actor.petConfig) actor._petNextAction = now + 1200000;
                    else this._lastAction = now;
                }
                this._catSocial = null;
            } else {
                const [ax] = a.get_position();
                const [bx] = b.get_position();
                const wobble = Math.sin((now - social.started) / 150000) * 2.5;
                a.facing = bx >= ax ? 1 : -1; b.facing = ax >= bx ? 1 : -1;
                a.set_position(social.aX, social.aY + wobble);
                b.set_position(social.bX, social.bY - wobble);
                a.queue_repaint(); b.queue_repaint();
            }
            return;
        }

        for (let i = 0; i < actors.length; i++) {
            const a = actors[i];
            if (now < (a._socialNext ?? 0) ||
                !['idle', 'land', 'scratch', 'groom'].includes(a.state)) continue;
            const [ax, ay] = a.get_position();
            const monitorA = Main.layoutManager.findMonitorForActor(a);
            for (let j = i + 1; j < actors.length; j++) {
                const b = actors[j];
                if (now < (b._socialNext ?? 0) ||
                    !['idle', 'land', 'scratch', 'groom'].includes(b.state)) continue;
                const monitorB = Main.layoutManager.findMonitorForActor(b);
                if (!monitorA || !monitorB || monitorA.x !== monitorB.x ||
                    monitorA.y !== monitorB.y || monitorA.width !== monitorB.width ||
                    monitorA.height !== monitorB.height) continue;
                const [bx, by] = b.get_position();
                if (Math.hypot(ax - bx, ay - by) > 205 || Math.abs(ay - by) > 35) continue;
                const extroA = Math.max(0, Math.min(100, Number(a.petConfig?.extroversion ?? this.settings.get_int('extroversion-level')))) / 100;
                const extroB = Math.max(0, Math.min(100, Number(b.petConfig?.extroversion ?? this.settings.get_int('extroversion-level')))) / 100;
                if (Math.random() > 0.08 + ((extroA + extroB) / 2) * 0.82) continue;
                const playfulA = Math.max(0, Math.min(100, Number(a.petConfig?.playful ?? this.settings.get_int('playful-level')))) / 100;
                const playfulB = Math.max(0, Math.min(100, Number(b.petConfig?.playful ?? this.settings.get_int('playful-level')))) / 100;
                const kind = Math.random() < 0.25 + ((playfulA + playfulB) / 2) * 0.70 ? 'play' : 'spar';
                a.state = kind; b.state = kind; a.frame = 0; b.frame = 0;
                a._socialPartner = b; b._socialPartner = a;
                this._catSocial = { a, b, kind, started: now, aX: ax, aY: ay, bX: bx, bY: by,
                    duration: (kind === 'play' ? 3.8 : 2.9) * 1000000 };
                return;
            }
        }
    }

    _resolvePetCollisions() {
        const actors = (this._petActors ?? []).filter(actor => actor && !actor.destroyed);
        const dt = TICK_MS / 1000;

        // Let any previous collision impulse carry the pets apart, then damp it
        // so they settle naturally instead of vibrating forever.
        for (const actor of actors) {
            if (actor.dragging) {
                actor._bounceVX = 0;
                actor._bounceVY = 0;
                continue;
            }
            const vx = actor._bounceVX ?? 0;
            const vy = actor._bounceVY ?? 0;
            if (Math.abs(vx) > 1 || Math.abs(vy) > 1) {
                const [x, y] = actor.get_position();
                actor.set_position(x + vx * dt, y + vy * dt);
                actor._bounceVX = vx * 0.86;
                actor._bounceVY = vy * 0.86;
            } else {
                actor._bounceVX = 0;
                actor._bounceVY = 0;
            }
        }

        // Pet sprites have rectangular hit areas. Resolve the smallest overlap
        // axis and give both pets an equal-and-opposite bounce impulse.
        for (let i = 0; i < actors.length; i++) {
            for (let j = i + 1; j < actors.length; j++) {
                const a = actors[i], b = actors[j];
                if (a.dragging || b.dragging || a._socialPartner === b || b._socialPartner === a) continue;
                const [ax, ay] = a.get_position();
                const [bx, by] = b.get_position();
                const overlapX = Math.min(ax + SIZE, bx + SIZE) - Math.max(ax, bx);
                const overlapY = Math.min(ay + CAT_HEIGHT, by + CAT_HEIGHT) - Math.max(ay, by);
                if (overlapX <= 0 || overlapY <= 0) continue;

                const acx = ax + SIZE / 2, bcx = bx + SIZE / 2;
                const acy = ay + CAT_HEIGHT / 2, bcy = by + CAT_HEIGHT / 2;
                if (overlapX <= overlapY) {
                    const direction = acx <= bcx ? -1 : 1;
                    const push = overlapX / 2 + 0.75;
                    a.set_position(ax + direction * push, ay);
                    b.set_position(bx - direction * push, by);
                    const impulse = 155;
                    a._bounceVX = direction * impulse;
                    b._bounceVX = -direction * impulse;
                } else {
                    const direction = acy <= bcy ? -1 : 1;
                    const push = overlapY / 2 + 0.75;
                    a.set_position(ax, ay + direction * push);
                    b.set_position(bx, by - direction * push);
                    const impulse = 105;
                    a._bounceVY = direction * impulse;
                    b._bounceVY = -direction * impulse;
                }
                a.queue_repaint();
                b.queue_repaint();
            }
        }
    }

    _refreshRoofs() {
        if (this._actor?.state === 'walk') {
            this.stopMotion();
            this.beginIdle();
        }
    }
}