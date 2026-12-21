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
'mouse','bat','snow-puff','flower','sparkle','stretch','fish','heart',
'fire','ice-breath','starlight','flame-dance','orbit','coin-flip','moonbeam',
'paw-tap','stretch','pounce','yarn','leaf-spin','bubble','shadow-blink','berry-pounce',
'mouse','bat','snow-puff','flower','sparkle','stretch','fish','heart',
'fire','ice-breath','starlight','flame-dance','orbit','coin-flip','moonbeam',
'paw-tap','stretch','pounce','yarn','leaf-spin','bubble','shadow-blink','berry-pounce',
'mouse','bat','snow-puff','flower','sparkle','stretch','fish','heart',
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

function drawCat(cr, width, height, state, frame, skinIndex, facing, jumpProgress, grabPoint = null, musicPlaying = false, fatness = 'average', snowStage = '', bowl = null, loveHearts = 0) {
    const s = SKINS[skinIndex] ?? SKINS[0];
    const time = frame / 30;
    const TAU = Math.PI * 2;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const smooth = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
    const mix = (a, b, p) => a + (b - a) * p;

    cr.save();
    cr.setOperator(0);
    cr.paint();
    cr.setOperator(2);
    cr.scale(width / 120, height / 96);

    const color = hex => {
        if (hex.startsWith('rgba(')) {
            const values = hex.slice(5, -1).split(',').map(v => Number(v.trim()));
            cr.setSourceRGBA(values[0] / 255, values[1] / 255, values[2] / 255, values[3]);
            return;
        }
        const n = parseInt(hex.slice(1), 16);
        cr.setSourceRGBA(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1);
    };
    const ellipse = (x, y, rx, ry, fill, rotation = 0) => {
        cr.save();
        cr.translate(x, y);
        cr.rotate(rotation);
        cr.scale(rx, ry);
        cr.arc(0, 0, 1, 0, TAU);
        color(fill);
        cr.fill();
        cr.restore();
    };
    const path = (points, stroke, lineWidth = 4, cap = 'round') => {
        cr.save();
        cr.newPath();
        cr.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++)
            cr.curveTo(points[i][0], points[i][1], points[i][0], points[i][1], points[i][0], points[i][1]);
        color(stroke);
        cr.setLineWidth(lineWidth);
        cr.setLineCap(cap);
        cr.setLineJoin(1);
        cr.stroke();
        cr.restore();
    };
    const limb = (ax, ay, bx, by, pawX, pawY, coat, shade, widthPx = 7) => {
        cr.save();
        cr.newPath();
        cr.moveTo(ax, ay);
        cr.lineTo(bx, by);
        color(shade);
        cr.setLineWidth(widthPx + 2);
        cr.setLineCap(1);
        cr.stroke();
        cr.newPath();
        cr.moveTo(ax, ay);
        cr.lineTo(bx, by);
        color(coat);
        cr.setLineWidth(widthPx);
        cr.setLineCap(1);
        cr.stroke();
        ellipse(pawX, pawY, widthPx * 0.72, widthPx * 0.48, coat);
        ellipse(pawX, pawY + 1, widthPx * 0.42, 1.2, s.light);
        cr.restore();
    };
    const triangle = (a, b, c, fill) => {
        cr.newPath();
        cr.moveTo(a[0], a[1]); cr.lineTo(b[0], b[1]); cr.lineTo(c[0], c[1]); cr.closePath();
        color(fill); cr.fill();
    };

    const isSleep = state === 'sleep' || state === 'sleep-start';
    const isWalk = ['walk', 'chase', 'feed-walk'].includes(state);
    const isJump = state === 'jump';
    const isFall = state === 'fall';
    const isClimb = state === 'climb';
    const isGroom = state === 'groom';
    const isDrag = state === 'drag';
    const isEat = state === 'eat' || state === 'feed-walk';
    const bodyScale = fatness === 'skinny' ? 0.91 : fatness === 'fat' ? 1.10 : 1;
    const dir = facing < 0 ? -1 : 1;

    let bob = 0, lean = 0, bodyTilt = 0, headTilt = 0, squash = 1, stretch = 1;
    let cycle = time * TAU * 1.45;
    let frontL = 0, frontR = 0, rearL = 0, rearR = 0;
    let tailWag = Math.sin(time * 2.1) * 0.20;
    let headX = 0, headY = 0;

    if (isWalk) {
        frontL = Math.sin(cycle) * 0.78;
        frontR = Math.sin(cycle + Math.PI) * 0.78;
        rearL = Math.sin(cycle + Math.PI) * 0.68;
        rearR = Math.sin(cycle) * 0.68;
        bob = Math.abs(Math.sin(cycle)) * 2.1;
        lean = 0.045;
        tailWag = Math.sin(cycle * 0.5) * 0.26;
    } else if (isJump) {
        const p = clamp(jumpProgress, 0, 1);
        const takeoff = 1 - smooth(p / 0.22);
        const tuck = smooth((p - 0.08) / 0.20) * (1 - smooth((p - 0.64) / 0.30));
        const reach = smooth((p - 0.64) / 0.25);
        squash = 1 - takeoff * 0.11 + reach * 0.06;
        stretch = 1 + tuck * 0.12;
        frontL = mix(0.12, -0.82, tuck) + reach * 0.45;
        frontR = mix(0.12, -0.82, tuck) + reach * 0.45;
        rearL = mix(-0.05, 0.72, tuck) - reach * 0.48;
        rearR = mix(-0.05, 0.72, tuck) - reach * 0.48;
        bodyTilt = -0.10 + p * 0.16;
        headY = -2 * tuck;
        tailWag = -0.42 + p * 0.7;
    } else if (isFall) {
        frontL = -0.82; frontR = -0.82; rearL = 0.78; rearR = 0.78;
        bodyTilt = 0.13;
        tailWag = Math.sin(time * 8) * 0.48;
        headTilt = -0.08;
    } else if (isClimb) {
        const climbPhase = time * TAU * 1.7;
        frontL = Math.sin(climbPhase) * 0.9 - 0.5;
        frontR = Math.sin(climbPhase + Math.PI) * 0.9 - 0.5;
        rearL = Math.sin(climbPhase + Math.PI) * 0.52;
        rearR = Math.sin(climbPhase) * 0.52;
        lean = -0.12;
        bob = Math.sin(climbPhase * 2) * 1.1;
        tailWag = Math.sin(climbPhase) * 0.32;
    } else if (isGroom) {
        headTilt = 0.17 + Math.sin(time * 7) * 0.035;
        frontR = -1.15 + Math.sin(time * 8) * 0.10;
        bob = Math.sin(time * 5) * 0.7;
        tailWag = Math.sin(time * 3) * 0.24;
    } else if (state === 'scratch') {
        rearR = Math.sin(time * 13) * 0.8 - 0.2;
        bob = Math.abs(Math.sin(time * 13)) * 1.0;
        headTilt = 0.04;
    } else if (isEat) {
        headTilt = 0.18 + Math.abs(Math.sin(time * 5)) * 0.10;
        headY = 3 + Math.abs(Math.sin(time * 5)) * 1.8;
        frontL = 0.12; frontR = 0.12;
        tailWag = Math.sin(time * 2.4) * 0.16;
    } else if (isSleep) {
        const settle = state === 'sleep-start' ? smooth(frame / 24) : 1;
        squash = mix(1, 0.90, settle);
        stretch = mix(1, 0.94, settle);
        bob = Math.sin(time * 1.1) * 1.0;
        bodyTilt = 0.05;
        headTilt = 0.25;
        tailWag = Math.sin(time * 0.75) * 0.13;
    } else if (state === 'wake') {
        const unfold = smooth(frame / 18);
        squash = mix(0.90, 1, unfold);
        stretch = mix(0.94, 1, unfold);
        headY = mix(5, 0, unfold);
        headTilt = mix(0.25, 0, unfold);
        bob = -2 * (1 - unfold);
    } else if (state === 'land') {
        const impact = Math.exp(-frame / 5);
        squash = 1 - impact * 0.13;
        stretch = 1 + impact * 0.04;
        bob = impact * 2;
        frontL = frontR = -0.18 * impact;
        rearL = rearR = 0.12 * impact;
    } else if (state === 'special') {
        bob = Math.sin(time * 8) * 1.6;
        bodyTilt = Math.sin(time * 4) * 0.045;
        tailWag = Math.sin(time * 5) * 0.38;
    } else if (isDrag) {
        bodyTilt = Math.sin(time * 5) * 0.035;
        frontL = -0.45 + Math.sin(time * 8) * 0.20;
        frontR = -0.45 - Math.sin(time * 8) * 0.20;
        rearL = 0.55 + Math.sin(time * 7) * 0.18;
        rearR = 0.55 - Math.sin(time * 7) * 0.18;
        tailWag = Math.sin(time * 6) * 0.42;
    } else {
        bob = Math.sin(time * 2.2) * 0.75;
        headY = Math.sin(time * 1.1) * 0.35;
    }

    if (isSleep) {
        const settle = state === 'sleep-start' ? smooth(frame / 24) : 1;
        // A compact, stable loaf with the tail curled around the paws.
        ellipse(61, 85, 34, 4, 'rgba(0,0,0,0.16)');
        ellipse(64, 66 + bob, 29 * bodyScale, 18 * squash, s.shade, 0.10);
        ellipse(62, 63 + bob, 27 * bodyScale, 16 * squash, s.body, 0.10);
        ellipse(51, 70 + bob, 13, 7, s.light);
        cr.save(); cr.translate(42, 64 + bob); cr.rotate(0.4);
        ellipse(0, 0, 14, 13, s.shade); ellipse(0, -1, 12, 11, s.body);
        triangle([-10,-9],[-7,-21],[-1,-10],s.shade);
        triangle([1,-10],[8,-21],[10,-7],s.shade);
        ellipse(-4, 2, 2.5, 1.0, s.detail); ellipse(5, 2, 2.5, 1.0, s.detail);
        ellipse(1, 5, 2, 1.5, s.accent);
        cr.restore();
        path([[77,72],[91,68],[99,58],[96,51],[88,52],[84,59]],s.shade,8);
        path([[77,70],[90,66],[97,58],[94,53],[88,54]],s.body,5);
        if (frame % 240 > 232) { ellipse(34,45,2,2,s.light); ellipse(51,43,2,2,s.light); }
        cr.restore();
        return;
    }

    // Ground shadow and tail are drawn behind the body; tail curvature stays
    // attached to the rump instead of stretching the whole sprite.
    ellipse(60, 88, 27, 4, 'rgba(0,0,0,0.17)');
    cr.save();
    cr.translate(77, 67 + bob);
    cr.scale(dir, 1);
    const tailLift = tailWag * 13;
    cr.newPath();
    cr.moveTo(0, 0);
    cr.curveTo(17, -2 + tailWag * 4, 21, -18 + tailLift, 13, -28 + tailLift);
    cr.curveTo(7, -36 + tailLift, -1, -29 + tailLift, 4, -23 + tailLift);
    color(s.shade); cr.setLineWidth(s.tail === 'plume' || s.tail === 'thick' ? 12 : 7);
    cr.setLineCap(1); cr.setLineJoin(1); cr.stroke();
    cr.newPath(); cr.moveTo(1, -2);
    cr.curveTo(16, -5 + tailWag * 4, 17, -19 + tailLift, 11, -27 + tailLift);
    cr.curveTo(7, -31 + tailLift, 2, -27 + tailLift, 5, -23 + tailLift);
    color(s.body); cr.setLineWidth(s.tail === 'plume' || s.tail === 'thick' ? 7 : 4);
    cr.setLineCap(1); cr.stroke();
    if (s.tail === 'spade') ellipse(10,-28+tailLift,6,4,s.accent,-0.5);
    if (s.tail === 'flame') { ellipse(11,-30+tailLift,4,5,s.light); ellipse(15,-34+tailLift,2,3,s.accent); }
    cr.restore();

    cr.save();
    cr.translate(60, 62 + bob);
    cr.rotate(bodyTilt + lean);
    cr.scale(bodyScale, squash * stretch);
    // Hind legs are separate joints with small, readable paws.
    limb(-13, 5, -17 + Math.sin(rearL) * 7, 22 + Math.cos(rearL) * 2, -17 + Math.sin(rearL) * 7, 23 + Math.cos(rearL) * 2, s.body, s.shade, 9);
    limb(13, 5, 17 + Math.sin(rearR) * 7, 22 + Math.cos(rearR) * 2, 17 + Math.sin(rearR) * 7, 23 + Math.cos(rearR) * 2, s.body, s.shade, 9);

    // Rounded torso with a restrained chest bib and coat markings.
    ellipse(0, 0, 23, 25, s.shade);
    ellipse(-1, -2, 21, 23, s.body);
    ellipse(-3, 8, 10, 12, s.light, -0.15);
    if (['cobby','round','stocky','large','giant','regal'].includes(s.build))
        ellipse(0, 5, 18, 14, s.body);
    if (['long','shaggy','double','plush','woolly','soft','velvet','feathered'].includes(s.fur)) {
        for (let i = 0; i < 5; i++) ellipse(-16 + i * 8, 13 + (i % 2) * 2, 3, 4, s.light);
    }
    const marks = {
        mackerel:[[-12,-8],[-8,-1],[11,-8],[14,1]], classic:[[-12,-5],[0,-10],[13,4]],
        tabby:[[-10,-9],[0,6],[11,-8]], 'bold-stripes':[[-13,-8],[-10,-8],[10,-8],[13,-8]],
        rosettes:[[-11,-3],[0,8],[12,-3]], spots:[[-12,-8],[0,5],[13,-7]],
        'large-spots':[[-10,-4],[5,-10],[13,5]], ticked:[[-12,-8],[-7,0],[8,0],[13,-8]],
        calico:[[-12,-8],[-9,-2],[11,-8],[14,1]], tortie:[[-11,-4],[0,-10],[12,4]],
        tuxedo:[[0,12],[4,12],[8,12]], van:[[10,-8],[14,-8]], points:[[-14,0],[14,0]],
        mitted:[[-14,0],[14,0]], smoke:[[-10,-3],[0,-10],[12,-3]], frost:[[-10,-8],[0,5],[12,-8]],
        holly:[[-12,-8],[12,-2],[14,-9]], candy:[[-10,-8],[0,5],[12,-8]],
        snow:[[-10,-3],[0,-10],[12,4]], icing:[[-12,-8],[-7,-8],[8,-8],[13,-8]],
        antlers:[[-10,-3],[0,-10],[12,-3]], pumpkin:[[-10,-8],[0,5],[10,-8]],
        stars:[[-10,-8],[0,5],[13,-8]], ghost:[[-10,-8],[12,-3]], cape:[[-12,-8],[-9,0],[-6,8]],
        dragon:[[-11,-8],[-8,5],[4,-9],[12,5]], 'ice-scales':[[-11,-8],[-8,5],[4,-9],[12,5]],
        constellation:[[-10,-8],[0,5],[12,-8]], flame:[[-11,-8],[-8,0],[4,-9],[12,0]],
        galaxy:[[-10,-8],[0,5],[12,-8]], filigree:[[-10,-8],[0,-2],[12,-8]],
        moon:[[-10,-8],[0,5],[12,-8]], petals:[[-10,-8],[0,5],[12,-8]],
        coins:[[-10,-8],[0,5],[12,-8]], rainbow:[[-12,-8],[-8,0],[0,-8],[8,0],[12,-8]]
    }[s.pattern] ?? [];
    for (const [mx,my] of marks) ellipse(mx,my,2.0,2.5,s.shade);
    if (['dragon','ice-scales','constellation','galaxy'].includes(s.pattern)) {
        ellipse(-7,-15,1.5,1.5,s.light); ellipse(5,-11,1.5,1.5,s.light); ellipse(13,1,1.5,1.5,s.light);
    }
    // Front legs are animated independently from the torso.
    limb(-10, 3, -12 + Math.sin(frontL) * 9, 22 + Math.cos(frontL) * 3, -12 + Math.sin(frontL) * 9, 23 + Math.cos(frontL) * 3, s.body, s.shade, 8);
    limb(10, 3, 12 + Math.sin(frontR) * 9, 22 + Math.cos(frontR) * 3, 12 + Math.sin(frontR) * 9, 23 + Math.cos(frontR) * 3, s.body, s.shade, 8);
    cr.restore();

    // Head pivot is independent: gait and jumps no longer squash the face.
    cr.save();
    cr.translate(58 + headX, 35 + bob * 0.45 + headY);
    cr.rotate(headTilt + (isWalk ? Math.sin(cycle) * 0.025 : 0));
    cr.scale(dir, 1);
    ellipse(0, 0, 21, 20, s.shade);
    ellipse(0, -1, 19, 18, s.body);
    // Ear shapes with inner-ear color.
    triangle([-16,-12],[-14,-29],[-3,-16],s.shade);
    triangle([3,-16],[15,-30],[17,-10],s.shade);
    triangle([-13,-15],[-13,-24],[-7,-16],s.accent);
    triangle([7,-16],[14,-25],[14,-13],s.accent);
    if (s.ears === 'tufted' || s.ears === 'huge') {
        triangle([-16,-23],[-21,-31],[-11,-26],s.light);
        triangle([12,-25],[21,-32],[17,-21],s.light);
    }
    if (s.ears === 'horns') {
        triangle([-12,-20],[-11,-34],[-3,-19],s.accent);
        triangle([5,-19],[13,-34],[14,-19],s.accent);
    }
    // Cheeks, muzzle and nose.
    ellipse(-9, 7, 8, 6, s.light);
    ellipse(9, 7, 8, 6, s.light);
    ellipse(0, 10, 4, 2.8, s.accent);
    path([[-1,12],[0,14],[3,14]],s.detail,1.5);
    const blink = (frame % 150 >= 145 && frame % 150 <= 147) || (state === 'wake' && frame < 5);
    if (isFall || isJump && jumpProgress > 0.35 && jumpProgress < 0.72) {
        ellipse(-8, 1, 3.4, 4.2, s.light); ellipse(8, 1, 3.4, 4.2, s.light);
        ellipse(-7, 2, 1.5, 2.4, s.detail); ellipse(9, 2, 1.5, 2.4, s.detail);
    } else if (blink) {
        path([[-12,3],[-8,4],[-5,3]],s.detail,1.8);
        path([[5,3],[8,4],[12,3]],s.detail,1.8);
    } else {
        ellipse(-8, 2, 3.0, 3.8, s.light);
        ellipse(8, 2, 3.0, 3.8, s.light);
        ellipse(-7, 2.5, 1.35, 2.5, s.detail);
        ellipse(9, 2.5, 1.35, 2.5, s.detail);
        ellipse(-6.5,1.2,0.8,0.9,'#ffffff');
        ellipse(9.5,1.2,0.8,0.9,'#ffffff');
    }
    // Whiskers remain subtle and do not distort the cheeks.
    path([[-12,9],[-22,7],[-25,6]],s.light,1.1);
    path([[-12,11],[-22,12],[-25,13]],s.light,1.1);
    path([[12,9],[22,7],[25,6]],s.light,1.1);
    path([[12,11],[22,12],[25,13]],s.light,1.1);
    if (isGroom && frame % 12 < 7) ellipse(16,12,2,2,s.light);
    if (state === 'scratch') {
        path([[-10,3],[-7,5],[-4,3]],s.detail,2);
        path([[4,3],[7,5],[10,3]],s.detail,2);
    }
    if (musicPlaying) {
        path([[-19,-13],[-20,-23],[-12,-29],[0,-31],[12,-29],[20,-22],[19,-13]],'#292b3b',3.2);
        ellipse(-19,-12,3,5,'#69d5df'); ellipse(19,-12,3,5,'#69d5df');
    }
    cr.restore();

    // Small motion accents and state-specific effects.
    if (isClimb) {
        ellipse(43,48,3,2,s.light); ellipse(77,48,3,2,s.light);
    }
    if (isEat) {
        const food = s.event === 'snow-puff' ? '#eaf7ff' : s.rarity === 'rare' ? '#c9a7ff' : '#e7b56e';
        ellipse(92,77 + Math.abs(Math.sin(time * 5)) * 2,7,5,food);
        ellipse(89,74,2,1.5,s.light);
    }
    if (state === 'special') {
        const event = s.event;
        if (event === 'fire' || event === 'flame-dance') {
            ellipse(103,38,5,8,'#ff8b35'); ellipse(105,34,2.5,5,'#ffd65a');
        } else if (event === 'ice-breath' || event === 'snow-puff') {
            ellipse(103,40,7,4,'#d9f8ff'); ellipse(111,36,3,3,'#ffffff');
        } else if (['starlight','orbit','moonbeam'].includes(event)) {
            const ox = 92 + Math.sin(time * 2) * 10, oy = 25 + Math.cos(time * 2) * 5;
            ellipse(ox,oy,3,3,'#fff0a8'); ellipse(32,58,2,2,'#d9d4ff');
        } else if (['petal-dance','flower','leaf-spin'].includes(event)) {
            ellipse(28,35,3,5,event === 'leaf-spin' ? '#a8d78b' : '#f4b9d0',time);
            ellipse(96,50,3,5,event === 'leaf-spin' ? '#a8d78b' : '#f4b9d0',-time);
        } else {
            ellipse(100,36 + Math.sin(time * 3) * 5,3,3,s.accent);
            ellipse(28,48 + Math.cos(time * 3) * 5,2,2,s.light);
        }
    }
    if (snowStage === 'cloud') {
        ellipse(60,8,15,7,'#eaf5ff'); ellipse(48,11,8,5,'#ffffff'); ellipse(72,11,8,5,'#ffffff');
    } else if (snowStage === 'covered') {
        ellipse(60,37,25,18,'#eaf5ff');
        ellipse(48,25,2,2,'#ffffff'); ellipse(72,29,2,2,'#ffffff');
    } else if (snowStage === 'shake') {
        for (let i=0;i<8;i++) ellipse(25 + ((i*19)%72), 18 + ((i*13)%54), 1.8, 1.8,'#eaf5ff');
    }
    if (s.rarity === 'rare') {
        ellipse(60,8,2,2,s.accent);
        if (s.pattern.includes('dragon')) { triangle([42,19],[45,9],[51,19],s.shade); triangle([69,19],[76,9],[78,20],s.shade); }
    }
    if (loveHearts > 0) {
        for (let h=0;h<Math.min(5,loveHearts);h++) {
            const hx = 25 + ((h*17 + Math.floor(frame/5)) % 70);
            const hy = 8 + ((h*11 + Math.floor(frame/7)) % 16);
            ellipse(hx,hy,2.5,2.5,'#ff6f9f'); ellipse(hx+3,hy,2.5,2.5,'#ff6f9f');
            triangle([hx-2,hy+1],[hx+5,hy+1],[hx+1.5,hy+7],'#ff6f9f');
        }
    }
    if (isDrag && grabPoint) {
        const gx = clamp(grabPoint.x / 24 * 120, 5, 115);
        const gy = clamp(grabPoint.y / 20 * 96, 5, 91);
        ellipse(gx,gy,2.8,2.8,s.accent); ellipse(gx,gy-2,1.2,1.2,s.light);
    }
    cr.restore();
}
const ThoughtBubble = GObject.registerClass(
class ThoughtBubble extends St.BoxLayout {
    _init() {
        super._init({
            reactive: false,
            visible: false,
            style: 'background-color: rgba(250,250,252,0.97); color: #20212a; border: 1px solid rgba(70,70,85,0.22); border-radius: 16px; padding: 6px 9px; spacing: 6px;'
        });
        this.kind = '';
        this._icon = new St.Icon({ icon_size: 23, y_align: Clutter.ActorAlign.CENTER });
        this._label = new St.Label({
            text: '',
            y_align: Clutter.ActorAlign.CENTER,
            style: 'font-size: 13px; font-weight: 700; color: #20212a;'
        });
        this.add_child(this._icon);
        this.add_child(this._label);

        this._chatIcon = null;
    }

    setKind(kind) {
        if (this.kind === kind) return;
        this.kind = kind;
        this.visible = Boolean(kind);
        if (!kind) return;

        this._icon.gicon = null;
        if (kind === 'music') {
            this._icon.icon_name = 'audio-x-generic-symbolic';
            this._label.text = 'Music';
        } else if (kind === 'sleep') {
            this._icon.icon_name = 'weather-clear-night-symbolic';
            this._label.text = 'Zzz';
        } else if (kind === 'grab') {
            this._icon.icon_name = 'emblem-important-symbolic';
            this._label.text = '!!!';
        }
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
                this.extension.settings.get_int('skin'), this.facing, this.jumpProgress, this.grabPoint, this.extension._musicPlaying, this.extension.settings.get_string('fatness'), this.extension._snowStage ?? '', null, (() => { const [px,py]=global.get_pointer(); const [ax,ay]=this.get_position(); return Math.hypot(px-(ax+SIZE/2),py-(ay+CAT_HEIGHT/2)) < CURSOR_NOTICE_DISTANCE ? (this.extension._loveHearts ?? 0) : 0; })());
            cr.$dispose();
        });
        this.connect('button-press-event', (_a, event) => this._press(event));
        this.connect('button-release-event', (_a, event) => this._release(event));
        this.connect('motion-event', (_a, event) => this._motion(event));
        this.connect('enter-event', () => {
            this.hovered = true;
            if (!this.dragging && this.state === 'idle') this.state = 'curious';
            return Clutter.EVENT_PROPAGATE;
        });
        this.connect('leave-event', () => {
            this.hovered = false;
            if (this.state === 'curious') this.state = 'idle';
            return Clutter.EVENT_PROPAGATE;
        });
    }

    _press(event) {
        if (event.get_button() === 3) { this.extension.dropTreat(); return Clutter.EVENT_STOP; }
        if (event.get_button() !== 1) return Clutter.EVENT_PROPAGATE;
        const [px0, py0] = event.get_coords();
        const [ax, ay] = this.get_transformed_position();
        const [ok, localX, localY] = this.transform_stage_point(px0, py0);
        this.grabPoint = ok ? { x: localX / SIZE * GRID, y: localY / CAT_HEIGHT * GRID_HEIGHT } : { x: GRID / 2, y: GRID / 2 };
        if (this.state === 'sleep' || this.state === 'sleep-start') this.extension._sleepUntil = 0;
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
        this._sleepUntil = 0;
        this._snowStage = '';
        this._snowEventUntil = 0;
        this._lastSnowCheck = this._lastAction;
        this._actor = new PixelCat(this);
        this._thoughtBubble = new ThoughtBubble();
        Main.layoutManager.addChrome(this._thoughtBubble, { affectsStruts: false, trackFullscreen: false });
        this._thoughtUntil = 0;
        this._thoughtKind = '';
        this._musicPlaying = false;
        this._audioCheckBusy = false;
        this._loveHearts = 0;
        this._bowl = null;
        this._feeding = false;
        this._lastAffection = 0;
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

    disable() {
        if (this._timer) GLib.source_remove(this._timer);
        if (this._musicPoll) GLib.source_remove(this._musicPoll);
        if (this._skinChanged) this.settings.disconnect(this._skinChanged);
        if (this._animationChanged) this.settings.disconnect(this._animationChanged);
        if (this._windowSignal) global.display.disconnect(this._windowSignal);
        if (this._workspaceSignal) global.workspace_manager.disconnect(this._workspaceSignal);
        if (this._overviewSignal) Main.overview.disconnect(this._overviewSignal);
        if (this._overviewCheck) GLib.source_remove(this._overviewCheck);
        if (this._bowlActor) { Main.layoutManager.removeChrome(this._bowlActor); this._bowlActor.destroy(); this._bowlActor = null; }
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
        if (!this._actor || this._actor.dragging || this._bowl ||
            ['fall','jump','climb','eat','feed-walk'].includes(this._actor.state)) return;
        const [x,y] = this._actor.get_position();
        const direction = this._actor.facing || 1;
        this._bowl = { x: x + (direction > 0 ? SIZE - 10 : -8), y: y + FOOT_OFFSET - 12 };
        this._bowlActor = new St.DrawingArea();
        this._bowlActor.set_size(40, 22);
        this._bowlActor.connect('repaint', area => {
            const cr = area.get_context();
            cr.setSourceRGBA(0.12, 0.14, 0.19, 1);
            cr.moveTo(2, 5); cr.lineTo(38, 5); cr.lineTo(32, 20); cr.lineTo(8, 20); cr.closePath(); cr.fill();
            cr.setSourceRGBA(0.68, 0.76, 0.86, 1);
            cr.moveTo(5, 7); cr.lineTo(35, 7); cr.lineTo(30, 17); cr.lineTo(10, 17); cr.closePath(); cr.fill();
            cr.setSourceRGBA(0.91, 0.69, 0.35, 1);
            cr.arc(13, 9, 2.2, 0, Math.PI * 2); cr.arc(20, 10, 2.2, 0, Math.PI * 2); cr.arc(27, 9, 2.2, 0, Math.PI * 2); cr.fill();
            cr.$dispose();
        });
        Main.layoutManager.addChrome(this._bowlActor, { affectsStruts: false, trackFullscreen: false });
        this._bowlActor.set_position(this._bowl.x - 20, this._bowl.y - 5);
        this._feeding = true;
        this._feedTargetX = this._bowl.x - SIZE/2;
        this._actor.state = 'feed-walk';
        this._actor.frame = 0;
        this._lastAction = GLib.get_monotonic_time();
        this._actor.queue_repaint();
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
        // Meta's tab list is the authoritative window stack. Window actors can
        // report paint-invisible during normal Shell transitions, so do not use
        // actor visibility to decide whether a real window provides a perch.
        const ws = global.workspace_manager.get_active_workspace();
        const stack = global.display.get_tab_list(Meta.TabList.NORMAL, ws)
            .filter(window => window && !window.minimized() &&
                window.get_workspace() === ws)
            .map((window, index) => {
                const r = window.get_frame_rect();
                return {
                    x: r.x, y: r.y, top: r.y,
                    right: r.x + r.width, bottom: r.y + r.height,
                    width: r.width, height: r.height, index,
                };
            })
            .filter(r => r.width >= 180 && r.height >= 100);

        const visible = [];
        for (const r of stack) {
            let spans = [[r.x, r.right]];
            // The tab list is top-to-bottom: earlier windows obscure later ones.
            for (const top of stack) {
                if (top.index >= r.index || top.y > r.y + 3 || top.bottom <= r.y + 2)
                    continue;
                const next = [];
                for (const [left, right] of spans) {
                    if (top.right <= left || top.x >= right) {
                        next.push([left, right]);
                    } else {
                        if (top.x > left) next.push([left, Math.min(top.x, right)]);
                        if (top.right < right) next.push([Math.max(top.right, left), right]);
                    }
                }
                spans = next;
                if (!spans.length) break;
            }
            for (const [left, right] of spans) {
                if (right - left >= SIZE * 0.8) {
                    visible.push({
                        x: left, y: r.y, top: r.y, right,
                        bottom: r.bottom, width: right - left, height: r.height,
                    });
                }
            }
        }
        return visible;
    }
    _platforms(_monitor = null) {
        // Window roofs on every connected monitor are valid surfaces, not just
        // those on the monitor currently containing the cat.
        const monitors = Main.layoutManager.monitors ?? [Main.layoutManager.primaryMonitor];
        const windows = this._visibleWindows().map(r => ({ ...r, window: true }));
        for (const m of monitors) {
            windows.push({ x:m.x, right:m.x+m.width, top:m.y+m.height-8,
                bottom:m.y+m.height, window:false });
        }
        return windows;
    }

    _perches(monitor = null) {
        return this._platforms(monitor).map(p => ({
            x: Math.max(p.x + 4, Math.min((p.x + p.right) / 2 - SIZE / 2, p.right - SIZE - 4)),
            y: p.top - FOOT_OFFSET,
            window: !!p.window,
            platform: p,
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
            if (!p.window || feet <= p.top + 8)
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
        const platforms = this._platforms();
        const roof = platforms.find(p => p.window &&
            Math.abs(p.top - (target.y + FOOT_OFFSET)) <= 8 &&
            target.x + SIZE > p.x && target.x < p.right);
        const centerX = roof ? Math.max(roof.x + 4, Math.min((roof.x + roof.right)/2 - SIZE/2, roof.right - SIZE - 4)) : (target.centerX ?? target.x);
        const safeEdgeX = roof
            ? (target.x < (roof.x + roof.right) / 2 ? roof.x + 4 : roof.right - SIZE - 4)
            : target.x;
        this._climb = { x: target.x, y0: currentY, y1: target.y, finalX: safeEdgeX, centerX, elapsed: 0,
            duration: Math.max(0.65, Math.min(2.2, Math.abs(target.y - currentY) / 260)) };
        this._fallVelocity = 0;
        this._target = null;
        this._actor.facing = target.x < this._actor.get_position()[0] ? -1 : 1;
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
    _chooseDestination(x, y, monitor, preferWindows = true) {
        const choices = this._perches(monitor)
            .filter(p => Math.abs(p.x - x) + Math.abs(p.y - y) > 110)
            .map(p => {
                const platform = p.platform;
                const left = platform.x - SIZE + 8;
                const right = platform.right - 8;
                const approachX = p.window
                    ? (Math.abs(x - left) <= Math.abs(x - right) ? left : right)
                    : p.x;
                return { ...p, x: approachX, centerX: p.x,
                    score: Math.abs(approachX - x) + Math.abs(p.y - y) };
            });
        if (preferWindows && choices.some(p => p.window))
            choices.sort((a,b) => a.window === b.window ? a.score-b.score : a.window ? -1 : 1);
        else choices.sort((a,b) => a.score-b.score);
        return choices[0] ?? null;
    }

    _startJump(target) {
        const [x, y] = this._actor.get_position();
        const dx = target.x - x;
        const dy = target.y - y;
        const gravity = 1100;
        const apexHeight = Math.max(72, Math.min(168, 72 + Math.abs(dx) * 0.10 + Math.max(0, -dy) * 0.42));
        const initialVy = -Math.sqrt(2 * gravity * apexHeight);
        const discriminant = Math.max(1, initialVy * initialVy + 2 * gravity * dy);
        const duration = Math.max(0.42, (-initialVy + Math.sqrt(discriminant)) / gravity);
        this._jump = { x0: x, y0: y, x1: target.x, y1: target.y, elapsed: 0, duration, initialVy, gravity };
        this._actor.jumpProgress = 0;
        this._actor.state = 'jump';
        this._actor.frame = 0;
        this._actor.facing = target.x >= x ? 1 : -1;
    }

    _tick() {
        if (!this._actor) return GLib.SOURCE_REMOVE;
        this._actor.frame++;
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
            if (this._thoughtBubble) this._thoughtBubble.setKind('grab');
            return GLib.SOURCE_CONTINUE;
        }
        if (!this.settings.get_boolean('animations-enabled')) {
            if (this._thoughtBubble) {
                this._thoughtBubble.setKind(now < this._thoughtUntil ? this._thoughtKind : '');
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
            if (canSnow && Math.random() < 0.20) {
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
        const monitor = Main.layoutManager.findMonitorForActor(this._actor) ?? Main.layoutManager.primaryMonitor;
        const platforms = this._platforms(monitor);
        const floor = monitor.y + monitor.height - FOOT_OFFSET - 8;

        // Read the real desktop pointer. A nearby pointer wakes a sleeping cat;
        // otherwise the cat will approach it or playfully paw at it.
        const [pointerX, pointerY] = global.get_pointer();
        const catCX = x + SIZE / 2;
        const catCY = y + FOOT_OFFSET / 2;
        const pointerDistance = Math.hypot(pointerX - catCX, pointerY - catCY);
        if (!['sleep', 'wake', 'drag', 'jump', 'fall', 'climb', 'land', 'groom', 'eat', 'feed-walk'].includes(this._actor.state) &&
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
            const t = Math.min(1, this._jump.elapsed / this._jump.duration);
            const elapsed = Math.min(this._jump.elapsed, this._jump.duration);
            const vertical = this._jump.initialVy * elapsed + 0.5 * this._jump.gravity * elapsed * elapsed;
            this._actor.jumpProgress = t;
            this._actor.set_position(
                this._jump.x0 + (this._jump.x1 - this._jump.x0) * t,
                this._jump.y0 + vertical);
            if (t >= 1) {
                this._actor.set_position(this._jump.x1, this._jump.y1);
                this._jump = null;
                this._actor.state = 'land';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'climb' && this._climb) {
            this._climb.elapsed += dt;
            const t = Math.min(1, this._climb.elapsed / this._climb.duration);
            const eased = t * t * (3 - 2 * t);
            const step = t < 1 ? Math.sin(this._climb.elapsed * 17) * 2.2 : 0;
            this._actor.set_position(
                this._climb.x + Math.sin(this._climb.elapsed * 8) * 1.2,
                this._climb.y0 + (this._climb.y1 - this._climb.y0) * eased + step);
            if (t >= 1) {
                this._actor.set_position(this._climb.x, this._climb.y1);
                const finalX = this._climb.finalX;
                const centerX = this._climb.centerX;
                this._climb = null;
                if (finalX !== undefined && Math.abs(finalX - this._actor.get_position()[0]) > 5) {
                    this._target = { x: centerX ?? finalX, y: this._actor.get_position()[1], window: true };
                    this._actor.state = 'walk';
                    this._actor.frame = 0;
                } else {
                    this._actor.state = 'land';
                    this._actor.frame = 0;
                }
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
        } else if (this._actor.state === 'special') {
            if (this._actor.frame >= 60) this.beginIdle();
        } else if (this._actor.state === 'eat') {
            if (this._actor.frame >= 110) {
                this._bowl = null;
                if (this._bowlActor) { Main.layoutManager.removeChrome(this._bowlActor); this._bowlActor.destroy(); this._bowlActor = null; }
                this._feeding = false;
                this._loveHearts = Math.min(5, (this._loveHearts ?? 0) + 1);
                this._lastAffection = now;
                this._actor.state = 'idle';
                this._actor.frame = 0;
                this._lastAction = now;
            }
        } else if (this._actor.state === 'sleep-start') {
            if(this._actor.frame>=24){this._actor.state='sleep';this._actor.frame=0;}
        } else if (this._actor.state === 'sleep') {
            if (!this._findSupport(x, y, monitor)) {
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
        } else if (this._actor.state === 'feed-walk' && this._bowl) {
            const dx = this._feedTargetX - x;
            const nextX = x + Math.sign(dx) * Math.min(1.35, Math.abs(dx));
            const support = this._findSupport(nextX, y, monitor);
            if (support) {
                this._actor.set_position(nextX, support.top - FOOT_OFFSET);
                if (dx) this._actor.facing = Math.sign(dx);
            }
            if (!support) {
                this._bowl = null;
                if (this._bowlActor) { Main.layoutManager.removeChrome(this._bowlActor); this._bowlActor.destroy(); this._bowlActor = null; }
                this._actor.state = 'idle'; this._actor.frame = 0;
            } else if (Math.abs(dx) <= 2) {
                this._actor.state = 'eat'; this._actor.frame = 0; this._lastAction = now;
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
                    const destination = this._target;
                    this._target = null;
                    if (destination.window && !support.window) {
                        const side = this._findClimbableSide(destination.x, y, monitor);
                        if (side) this._startClimb(side, y);
                        else this.beginIdle();
                    } else {
                        this._actor.set_position(destination.x, destination.y);
                        this._actor.state = 'idle';
                        this._actor.frame = 0;
                        this._lastAction = now;
                    }
                }
            }
        } else if (this._actor.state === 'idle' && !this._actor.hovered) {
            // If a window closes or moves away, gravity takes over instead of leaving
            // the cat suspended in mid-air.
            if (!this._findSupport(x, y, monitor)) {
                this._startFall();
            } else {
                const hour = new Date().getHours();
                const lateNight = hour >= 22 || hour < 6;
                const evening = hour >= 20 && hour < 22;
                const sleepyMood = lateNight ? 0.78 : evening ? 0.48 : 0.24;
                const activeMood = lateNight ? 0.35 : evening ? 0.75 : 1.0;
                const currentPlatform = this._findSupport(x, y, monitor);
                const onWindow = !!currentPlatform?.window;
                const climb = this._findClimbableSide(x, y, monitor);

                // Climbing is a normal part of exploring, not an occasional event.
                if (climb && Math.random() < (lateNight ? 0.38 : 0.62)) {
                    this._startClimb(climb, y);
                    this._lastAction = now;
                } else if (this._musicPlaying && Math.random() < 0.34) {
                    const target = this._chooseDestination(x, y, monitor, false);
                    if (target) {
                        this._startJump(target);
                        this._lastAction = now;
                    }
                } else if (Math.random() < 0.28) {
                    this._actor.state = 'special';
                    this._actor.frame = 0;
                    this._specialUntil = now + 2400000;
                    this._lastAction = now;
                } else if (Math.random() < sleepyMood && onWindow) {
                    this._actor.state = 'sleep-start';
                    this._actor.frame = 0;
                    this._lastAction = now;
                    this._sleepUntil = now + Math.round((lateNight ? 180 : 90 + Math.random() * 150) * 1000000);
                } else if (!onWindow && Math.random() < 0.72) {
                    // If not already on a window roof, seek one instead of settling
                    // down on the desktop floor.
                    const target = this._chooseDestination(x, y, monitor, true);
                    if (target) {
                        this._target = target;
                        this._actor.state = 'walk';
                        this._actor.frame = 0;
                        this._lastAction = now;
                    }
                } else if (Math.random() < 0.18 * activeMood) {
                    this._actor.state = 'groom';
                    this._actor.frame = 0;
                    this._lastAction = now;
                } else {
                    const target = this._chooseDestination(x, y, monitor, true);
                    if (target) {
                        this._target = target;
                        this._actor.state = 'walk';
                        this._actor.frame = 0;
                        this._lastAction = now;
                    }
                }
            }
        }

        if (this._loveHearts > 0 && pointerDistance < CURSOR_NOTICE_DISTANCE && now - (this._lastAffection ?? 0) < 180000000) {
            this._loveHearts = Math.max(1, this._loveHearts);
        }
        this._actor.queue_repaint();
        if (this._thoughtBubble) {
            const special = this._actor.dragging ? 'grab' : this._actor.state === 'sleep' ? 'sleep' : '';
            const kind = special || (now < this._thoughtUntil ? this._thoughtKind : '');
            this._thoughtBubble.setKind(kind);
            this._positionThoughtBubble();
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
