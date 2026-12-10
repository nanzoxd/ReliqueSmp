(function(){
const RECIPES = [{"input":{"4":{"id":"string","count":1}},"output":{"id":"string","count":64}},{"input":{"3":{"id":"gold_ingot","count":1},"4":{"id":"apple","count":1},"5":{"id":"gold_ingot","count":1}},"output":{"id":"golden_apple","count":1}},{"input":{"0":{"id":"string","count":1},"2":{"id":"string","count":1},"4":{"id":"string","count":1},"6":{"id":"string","count":1},"8":{"id":"string","count":1}},"output":{"id":"cobweb","count":2}},{"input":{"0":{"id":"iron_ingot","count":1},"1":{"id":"iron_ingot","count":1},"2":{"id":"iron_ingot","count":1},"4":{"id":"iron_ingot","count":3},"6":{"id":"iron_ingot","count":1},"7":{"id":"iron_ingot","count":1},"8":{"id":"iron_ingot","count":1}},"output":{"id":"anvil","count":1}},{"input":{"1":{"id":"chorus_fruit","count":1},"3":{"id":"ender_pearl","count":1},"4":{"id":"chest","count":1},"5":{"id":"ender_pearl","count":1},"7":{"id":"chorus_fruit","count":1}},"output":{"id":"ender_chest","count":1}},{"input":{"0":{"id":"ender_pearl","count":1},"1":{"id":"ender_pearl","count":1},"2":{"id":"ender_pearl","count":1},"3":{"id":"ender_eye","count":1},"4":{"id":"ender_chest","count":1},"5":{"id":"ender_eye","count":1},"6":{"id":"ender_pearl","count":1},"7":{"id":"ender_pearl","count":1},"8":{"id":"ender_pearl","count":1}},"output":{"id":"black_shulker_box","count":1}},{"input":{"3":{"id":"redstone","count":1},"4":{"id":"glowstone_dust","count":1},"5":{"id":"redstone","count":1}},"output":{"id":"gunpowder","count":3}},{"input":{"1":{"id":"bread","count":1},"3":{"id":"bread","count":1},"4":{"id":"white_bed","count":1},"5":{"id":"bread","count":1},"7":{"id":"bread","count":1}},"output":{"id":"player_head","count":1,"name":"Villager","lore":"Right click to place the villager back.","skin":"https://textures.minecraft.net/texture/d14bff1a38c9154e5ec84ce5cf00c58768e068eb42b2d89a6bbd29787590106b","customData":true}},{"input":{"1":{"id":"stick","count":1},"3":{"id":"gold_ingot","count":1},"4":{"id":"blaze_rod","count":1},"5":{"id":"gold_ingot","count":1},"7":{"id":"stick","count":1}},"output":{"id":"blaze_rod","count":2}},{"input":{"4":{"id":"bone_meal","count":1},"5":{"id":"nether_wart","count":1}},"output":{"id":"nether_wart","count":3}},{"input":{"4":{"id":"ender_pearl","count":2}},"output":{"id":"chorus_fruit","count":1}},{"input":{"1":{"id":"charcoal","count":1},"4":{"id":"copper_ingot","count":1},"7":{"id":"charcoal","count":1}},"output":{"id":"breeze_rod","count":3}},{"input":{"1":{"id":"sunflower","count":1},"3":{"id":"sunflower","count":1},"4":{"id":"glass_bottle","count":1},"5":{"id":"sunflower","count":1},"7":{"id":"sunflower","count":1}},"output":{"id":"honey_block","count":4}},{"input":{"1":{"id":"oak_planks","count":1},"4":{"id":"iron_ingot","count":1},"7":{"id":"redstone","count":1}},"output":{"id":"piston","count":4}},{"input":{"0":{"id":"red_nether_bricks","count":1},"1":{"id":"gilded_blackstone","count":1},"2":{"id":"red_nether_bricks","count":1},"3":{"id":"gilded_blackstone","count":1},"4":{"id":"netherite_ingot","count":1},"5":{"id":"gilded_blackstone","count":1},"6":{"id":"red_nether_bricks","count":1},"7":{"id":"gilded_blackstone","count":1},"8":{"id":"red_nether_bricks","count":1}},"output":{"id":"wither_skeleton_skull","count":1}}];
const ICONS = {"anvil": {"uri": "/assets/img/embedded-9ba44245.png", "flat": false}, "apple": {"uri": "/assets/img/embedded-af186d05.png", "flat": true}, "bread": {"uri": "/assets/img/embedded-97cf0e54.png", "flat": true}, "breeze_rod": {"uri": "/assets/img/embedded-37f93898.png", "flat": true}, "charcoal": {"uri": "/assets/img/embedded-01599cbe.png", "flat": true}, "chest": {"uri": "/assets/img/embedded-671a21aa.png", "flat": false}, "chorus_fruit": {"uri": "/assets/img/embedded-1bf676a8.png", "flat": true}, "cobweb": {"uri": "/assets/img/embedded-f74d9342.png", "flat": true}, "copper_ingot": {"uri": "/assets/img/embedded-d021c1d5.png", "flat": true}, "ender_chest": {"uri": "/assets/img/embedded-05e1cc7a.png", "flat": false}, "ender_eye": {"uri": "/assets/img/embedded-5b7859f7.png", "flat": true}, "ender_pearl": {"uri": "/assets/img/embedded-468001f6.png", "flat": true}, "glowstone_dust": {"uri": "/assets/img/embedded-5ee89f24.png", "flat": true}, "gold_ingot": {"uri": "/assets/img/embedded-c6c50f83.png", "flat": true}, "golden_apple": {"uri": "/assets/img/embedded-dff5a73d.png", "flat": true}, "gunpowder": {"uri": "/assets/img/embedded-3a06e916.png", "flat": true}, "iron_ingot": {"uri": "/assets/img/embedded-34e7afcd.png", "flat": true}, "light_gray_shulker_box": {"uri": "/assets/img/embedded-31481c95.png", "flat": false}, "player_head": {"uri": "/assets/img/embedded-3a2bef12.png", "flat": false}, "redstone": {"uri": "/assets/img/embedded-a74b30de.png", "flat": true}, "string": {"uri": "/assets/img/embedded-09105d04.png", "flat": true}, "white_bed": {"uri": "/assets/img/embedded-5896b2b2.png", "flat": false}, "stick": {"uri": "/assets/img/embedded-729a2d26.png", "flat": true}, "blaze_rod": {"uri": "/assets/img/embedded-fdeb2fcd.png", "flat": true}, "trident": {"uri": "/assets/img/embedded-0d4fd8ac.png", "flat": true}, "nether_wart": {"uri": "/assets/img/embedded-be6591b8.png", "flat": true}, "netherite_scrap": {"uri": "/assets/img/embedded-dbd1ace0.png", "flat": true}, "quartz": {"uri": "/assets/img/embedded-0d9d199c.png", "flat": true}, "netherite_ingot": {"uri": "/assets/img/embedded-273f31c6.png", "flat": true}, "bone_meal": {"uri": "/assets/img/embedded-f909f5f9.png", "flat": true}, "enchanted_golden_apple": {"uri": "/assets/img/embedded-63aa40e4.png", "flat": true}, "diamond_block": {"uri": "/assets/img/embedded-0cde5b03.png", "flat": false}, "book": {"uri": "/assets/img/embedded-2dc15f44.png", "flat": true}, "reroll_token": {"uri": "/assets/img/embedded-0fa083b1.png", "flat": true}, "strength_item": {"uri": "/assets/img/embedded-9f97941a.png", "flat": false}};
const NEWICONS = {"feather":{"uri":"/assets/img/embedded-ac2be392.png","flat":true},"totem_of_undying":{"uri":"/assets/img/embedded-1dae4ff4.png","flat":true},"bow":{"uri":"/assets/img/embedded-714eaa94.png","flat":true},"end_crystal":{"uri":"/assets/img/embedded-ac90be8b.png","flat":true},"music_disc_precipice":{"uri":"/assets/img/embedded-7eb29fd0.png","flat":true},"iron_helmet":{"uri":"/assets/img/embedded-24c4e886.png","flat":true},"iron_boots":{"uri":"/assets/img/embedded-7cb47dcf.png","flat":true},"wind_charge":{"uri":"/assets/img/embedded-1745238d.png","flat":true},"flow_armor_trim_smithing_template":{"uri":"/assets/img/embedded-3e30f845.png","flat":true},"eye_armor_trim_smithing_template":{"uri":"/assets/img/embedded-5260fdcf.png","flat":true},"recovery_compass":{"uri":"/assets/img/embedded-aa196024.png","flat":true},"compass":{"uri":"/assets/img/embedded-b35b7a09.png","flat":true},"rabbit_foot":{"uri":"/assets/img/embedded-f87fb53a.png","flat":true},"nether_star":{"uri":"/assets/img/embedded-9ca49cb1.png","flat":true},"fermented_spider_eye":{"uri":"/assets/img/embedded-3ae4e207.png","flat":true},"experience_bottle":{"uri":"/assets/img/embedded-91e8a4e5.png","flat":true},"golden_pickaxe":{"uri":"/assets/img/embedded-996967ae.png","flat":true},"echo_shard":{"uri":"/assets/img/embedded-5d477641.png","flat":true},"amethyst_cluster":{"uri":"/assets/img/embedded-69bae6e7.png","flat":true},"lightning_rod":{"uri":"/assets/img/embedded-0ec6ad0a.png","flat":true},"strong_strength_potion":{"uri":"/assets/img/embedded-dfdc5478.png","flat":true},"extended_invisibility_potion":{"uri":"/assets/img/embedded-964d4bea.png","flat":true},"iron_block":{"uri":"/assets/img/embedded-8154630e.png","flat":false},"raw_copper_block":{"uri":"/assets/img/embedded-83ba4a6a.png","flat":false},"copper_block":{"uri":"/assets/img/embedded-3f81f6fc.png","flat":false},"crying_obsidian":{"uri":"/assets/img/embedded-40b3e590.png","flat":false},"redstone_block":{"uri":"/assets/img/embedded-c56d3d30.png","flat":false},"gold_block":{"uri":"/assets/img/embedded-517dbdc0.png","flat":false},"beacon":{"uri":"/assets/img/embedded-674ae258.png","flat":false},"lodestone":{"uri":"/assets/img/embedded-e550a89b.png","flat":false},"respawn_anchor":{"uri":"/assets/img/embedded-91344123.png","flat":false},"sculk_sensor":{"uri":"/assets/img/embedded-f0dab716.png","flat":false},"wither_skeleton_skull":{"uri":"/assets/img/embedded-c8ffd1a2.png","flat":false},"charm_warrior":{"uri":"/assets/img/embedded-562434a3.png","flat":true},"charm_archer":{"uri":"/assets/img/embedded-916ef8ce.png","flat":true},"charm_electric":{"uri":"/assets/img/embedded-3561ce3a.png","flat":true},"charm_trapper":{"uri":"/assets/img/embedded-5edb7e93.png","flat":true},"charm_adventurer":{"uri":"/assets/img/embedded-cf6cdcd9.png","flat":true},"charm_magnet":{"uri":"/assets/img/embedded-3550d82d.png","flat":true},"charm_grace":{"uri":"/assets/img/embedded-2ab063dc.png","flat":true},"charm_miner":{"uri":"/assets/img/embedded-6595685d.png","flat":true},"charm_stealth":{"uri":"/assets/img/embedded-f76e67c4.png","flat":true}};
Object.assign(ICONS, NEWICONS);
/* Ingredient icons from the vanilla texture pack */
Object.assign(ICONS, {"wild_armor_trim_smithing_template":{"uri":"/assets/img/embedded-80437428.png","flat":true},"ominous_bottle":{"uri":"/assets/img/embedded-26bffbaa.png","flat":true},"phantom_membrane":{"uri":"/assets/img/embedded-85b5dfbf.png","flat":true},"netherite_upgrade_smithing_template":{"uri":"/assets/img/embedded-aea29624.png","flat":true},"music_disc_pigstep":{"uri":"/assets/img/embedded-b02dab38.png","flat":true},"goat_horn":{"uri":"/assets/img/embedded-168004f5.png","flat":true},"music_disc_creator":{"uri":"/assets/img/embedded-246ed088.png","flat":true},"netherite_pickaxe":{"uri":"/assets/img/embedded-738821b1.png","flat":true},"beetroot":{"uri":"/assets/img/embedded-bee5399d.png","flat":true},"music_disc_5":{"uri":"/assets/img/embedded-9ef03a6f.png","flat":true},"silence_armor_trim_smithing_template":{"uri":"/assets/img/embedded-dee57f16.png","flat":true},"ominous_trial_key":{"uri":"/assets/img/embedded-5ce6d51f.png","flat":true},"tide_armor_trim_smithing_template":{"uri":"/assets/img/embedded-30ed0dab.png","flat":true},"heart_of_the_sea":{"uri":"/assets/img/embedded-5764eb01.png","flat":true},"axolotl_bucket":{"uri":"/assets/img/embedded-ab3c3980.png","flat":true},"music_disc_creator_music_box":{"uri":"/assets/img/embedded-4754f41d.png","flat":true},"saddle":{"uri":"/assets/img/embedded-d3285dbc.png","flat":true},"dune_armor_trim_smithing_template":{"uri":"/assets/img/embedded-dfc2fe42.png","flat":true},"diamond_horse_armor":{"uri":"/assets/img/embedded-d6b45f58.png","flat":true},"netherite_boots":{"uri":"/assets/img/embedded-edf3d8b7.png","flat":true},"rib_armor_trim_smithing_template":{"uri":"/assets/img/embedded-c115f367.png","flat":true},"netherite_sword":{"uri":"/assets/img/embedded-ca9b9f2f.png","flat":true},"netherite_axe":{"uri":"/assets/img/embedded-24a51442.png","flat":true},"bolt_armor_trim_smithing_template":{"uri":"/assets/img/embedded-f9fe97c3.png","flat":true},"spire_armor_trim_smithing_template":{"uri":"/assets/img/embedded-6450e8bd.png","flat":true},"heavy_core":{"uri":"/assets/img/embedded-0b70441b.png","flat":true},"dragon_egg":{"uri":"/assets/img/embedded-e0713db5.png","flat":true},"wither_rose":{"uri":"/assets/img/embedded-22117b14.png","flat":true},"conduit":{"uri":"/assets/img/embedded-5def5916.png","flat":true},"potion":{"uri":"/assets/img/embedded-d8776879.png","flat":true},"emerald_block":{"uri":"/assets/img/embedded-780e227d.png","flat":false},"deepslate_emerald_ore":{"uri":"/assets/img/embedded-ae71c6a0.png","flat":false},"honey_block":{"uri":"/assets/img/embedded-f8701891.png","flat":false},"verdant_froglight":{"uri":"/assets/img/embedded-ccb55290.png","flat":false},"enchanting_table":{"uri":"/assets/img/embedded-53dbff79.png","flat":false},"sniffer_egg":{"uri":"/assets/img/embedded-8a894dba.png","flat":false},"creeper_head":{"uri":"/assets/img/embedded-012484fc.png","flat":false},"dragon_head":{"uri":"/assets/img/embedded-26ffdad1.png","flat":false},"fx_ender":{"uri":"/assets/img/embedded-4be725cf.png","flat":true}});
/* Custom renders: conduit, dragon head, player head */
Object.assign(ICONS, {"conduit":{"uri":"/assets/img/embedded-db06fcbb.png","flat":false},"dragon_head":{"uri":"/assets/img/embedded-f7d848d9.png","flat":false},"player_head":{"uri":"/assets/img/embedded-f9718963.png","flat":false}});
/* Infuse pack icons: vanilla potion (potion + potion_overlay, Strength tint) and Infuse effects.png frames */
Object.assign(ICONS, {"strength_item":{"uri":"/assets/img/embedded-e284d365.png","flat":true},"fx_emerald":{"uri":"/assets/img/embedded-c18fca03.png","flat":true},"fx_feather":{"uri":"/assets/img/embedded-2206a0e3.png","flat":true},"fx_fire":{"uri":"/assets/img/embedded-ad492c16.png","flat":true},"fx_frost":{"uri":"/assets/img/embedded-e1c3f015.png","flat":true},"fx_haste":{"uri":"/assets/img/embedded-e881562d.png","flat":true},"fx_heart":{"uri":"/assets/img/embedded-5e385e57.png","flat":true},"fx_invisibility":{"uri":"/assets/img/embedded-b5890489.png","flat":true},"fx_ocean":{"uri":"/assets/img/embedded-c1576fe2.png","flat":true},"fx_regeneration":{"uri":"/assets/img/embedded-b83602ad.png","flat":true},"fx_speed":{"uri":"/assets/img/embedded-5c25f2cb.png","flat":true},"fx_strength":{"uri":"/assets/img/embedded-4edf3cd1.png","flat":true},"fx_thunder":{"uri":"/assets/img/embedded-680e212f.png","flat":true}});
Object.assign(ICONS, {"oak_planks": {"uri": "/assets/img/embedded-651816d0.png", "flat": false}, "piston": {"uri": "/assets/img/embedded-666b6008.png", "flat": false}, "sunflower": {"uri": "/assets/img/embedded-32932a53.png", "flat": true}, "glass_bottle": {"uri": "/assets/img/embedded-7fcb1467.png", "flat": true}});
/* Icons for updated recipes */
Object.assign(ICONS, {"red_nether_bricks":{"uri":"/assets/img/embedded-3d95a193.png"},"gilded_blackstone":{"uri":"/assets/img/embedded-328553a9.png"},"black_shulker_box":{"uri":"/assets/img/embedded-a47a0f60.png"}});
const ARROW = '/assets/img/embedded-3cd4668a.png';

/* Item icons come from the texture pack in /texture-pack (see tools/build_textures.py -> /textures/atlas.png + index.json). */
let ATLAS = null;
const title = id => (ATLAS && ATLAS.names && ATLAS.names[id]) || id.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
/* Entity-rendered / non-cube blocks the atlas can only approximate keep their hand-made render when one exists. */
const HAND_MADE = id => /^(chipped_anvil|damaged_anvil|anvil|chest|trapped_chest|ender_chest|enchanting_table|conduit|end_crystal|sculk_sensor|lightning_rod|respawn_anchor)$|shulker_box$|_bed$/.test(id);
function atlasIcon(id) {
  if (!ATLAS || !ATLAS.icons || !ATLAS.icons[id]) return null;
  const c = ATLAS.icons[id][0], r = ATLAS.icons[id][1], s = document.createElement('span');
  s.className = 'atl';
  s.style.backgroundSize = (ATLAS.cols * 100) + '% ' + (ATLAS.rows * 100) + '%';
  s.style.backgroundPosition = (ATLAS.cols > 1 ? c / (ATLAS.cols - 1) * 100 : 0) + '% ' + (ATLAS.rows > 1 ? r / (ATLAS.rows - 1) * 100 : 0) + '%';
  return s;
}
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
function nameNode(item) {
  if (item.colors) { const s = el('span'); s.style.fontWeight = '700'; [...item.name].forEach((ch, i) => { const c = el('span', null, ch); c.style.color = item.colors[Math.min(i, item.colors.length - 1)]; s.append(c); }); return s; }
  return el('span', item.name ? 'rc-custom' : null, item.name || title(item.id));
}

function iconImg(id) {
  const src = ICONS[id];
  if (!(src && HAND_MADE(id))) { const a = atlasIcon(id); if (a) return a; }
  if (!src) return null;
  const img = new Image(); img.src = src.uri; img.alt = ''; img.draggable = false;
  if (src.flat) img.className = 'px';
  return img;
}
function headCube(url, hat) {
  const c = el('span', 'rc-cube' + (hat ? ' hat' : ''));
  const pos = hat ? { fr: [5, 1], bk: [7, 1], rt: [4, 1], lf: [6, 1], tp: [5, 0] } : { fr: [1, 1], bk: [3, 1], rt: [0, 1], lf: [2, 1], tp: [1, 0] };
  for (const k in pos) {
    const f = el('span', 'f ' + k);
    f.style.backgroundImage = 'url(' + url + ')';
    f.style.backgroundPosition = 'calc(var(--c) * -' + pos[k][0] + ') calc(var(--c) * -' + pos[k][1] + ')';
    c.appendChild(f);
  }
  return c;
}
function icon(item) {
  const box = el('span', 'rc-item');
  const img = iconImg(item.icon || item.id);
  if (img) box.appendChild(img);
  else { const t = el('span', 'tile', item.id.split('_').map(w => w[0]).join('').slice(0, 2).toUpperCase()); t.textContent = ''; t.append(qmImg()); t.style.background = 'hsl(' + ([...item.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 0)) + ' 30% 30%)'; box.appendChild(t); }
  if (item.skin) {
    const probe = new Image();
    probe.onload = () => { box.textContent = ''; box.append(headCube(item.skin, false), headCube(item.skin, true)); };
    probe.src = item.skin;
  }
  return box;
}

const tip = document.getElementById('rc-tip');
function showTip(e, item) {
  tip.textContent = '';
  const nm = el('div', 'n'); nm.append(nameNode(item)); tip.append(nm);
  if (item.lore) tip.append(el('div', 'lo', item.lore));
  tip.append(el('div', 'ct', 'Amount: ' + item.count), el('div', 'id', item.mc || ('minecraft:' + item.id)));
  tip.style.display = 'block';
  moveTip(e.currentTarget.getBoundingClientRect(), e);
}
function moveTip(rect, e) {
  const x = e && e.clientX ? e.clientX + 18 : rect.right + 8;
  const y = e && e.clientY ? e.clientY - 40 : rect.top;
  const w = tip.offsetWidth, h = tip.offsetHeight;
  tip.style.left = Math.max(6, Math.min(x, innerWidth - w - 6)) + 'px';
  tip.style.top  = Math.max(6, Math.min(y, innerHeight - h - 6)) + 'px';
}

function slot(item, idx, cls) {
  const s = el('div', 'rc-slot' + (item ? ' has' : '') + (cls ? ' ' + cls : ''));
  if (idx !== null) s.append(el('span', 'rc-slot-no', idx));
  if (item) {
    s.tabIndex = 0;
    s.setAttribute('aria-label', (item.name || title(item.id)) + ', amount ' + item.count);
    s.append(icon(item));
    if (item.count > 1) s.append(el('span', 'rc-stack', item.count));
    s.addEventListener('mouseenter', e => showTip(e, item));
    s.addEventListener('mousemove', e => moveTip(s.getBoundingClientRect(), e));
    s.addEventListener('mouseleave', hideTip);
    s.addEventListener('focus', e => showTip(e, item));
    s.addEventListener('blur', hideTip);
  }
  return s;
}

function row(dt, node) {
  const r = el('div', 'rc-row'); const a = el('dt', null, dt); const b = el('dd'); b.append(node); r.append(a, b); return r;
}
const txt = s => document.createTextNode(s);

function hideTip() { tip.style.display = 'none'; }
const QM_IMG = '/assets/img/embedded-ef1b1d7c.png';
const qmImg = () => { const i = new Image(); i.src = QM_IMG; i.alt = '?'; i.className = 'qm-ico'; i.draggable = false; return i; };
const BACK_SVG = '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path d="M5 1h2v2h-1v2h5v2H6v2h1v2H5V10H4V9H3V8H2V7H1V5h1V4h1V3h1V2h1z" fill="currentColor"/></svg>';
const INFO_SVG = '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path d="M5 1h3v2H5zM4 4h3v5h1v2H3V9h1z" fill="currentColor"/></svg>';

/* ---- Download recipe GUI as PNG (drawn on a canvas, no external libs) ---- */
const DL_SVG = '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path d="M5 1h2v5h2v1H8v1H7v1H5V8H4V7H3V6h2zM1 10h10v1H1z" fill="currentColor"/></svg>';
let atlasImgP = null;
const loadImg = (src, cors) => new Promise(res => { const i = new Image(); if (cors) i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
const getAtlasImg = () => atlasImgP || (atlasImgP = loadImg('/assets/textures/atlas.png'));
async function drawItemIcon(ctx, item, x, y, size) {
  ctx.imageSmoothingEnabled = false;
  const id = item.icon || item.id;
  if (item.skin) {
    const sk = await loadImg(item.skin, true);
    if (sk) {
      const k = sk.width / 64;
      ctx.drawImage(sk, 8 * k, 8 * k, 8 * k, 8 * k, x, y, size, size);
      ctx.drawImage(sk, 40 * k, 8 * k, 8 * k, 8 * k, x - size * .04, y - size * .04, size * 1.08, size * 1.08);
      return;
    }
  }
  const src = ICONS[id];
  if (!(src && HAND_MADE(id)) && ATLAS && ATLAS.icons && ATLAS.icons[id]) {
    const at = await getAtlasImg();
    if (at) {
      const cw = at.width / ATLAS.cols, ch = at.height / ATLAS.rows, c = ATLAS.icons[id];
      ctx.drawImage(at, c[0] * cw, c[1] * ch, cw, ch, x, y, size, size);
      return;
    }
  }
  if (src) {
    const im = await loadImg(src.uri);
    if (im) { ctx.drawImage(im, x, y, size, size); return; }
  }
  ctx.fillStyle = '#000'; ctx.fillRect(x + size * .1, y + size * .1, size * .8, size * .8);
  ctx.fillStyle = '#E798FF'; ctx.font = (size * .5) + "px 'Press Start 2P',monospace"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('?', x + size / 2, y + size / 2); ctx.textAlign = 'left';
}
function bevel(ctx, x, y, w, h, fill, hi, lo, b) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = hi; ctx.fillRect(x, y, w, b); ctx.fillRect(x, y, b, h);
  ctx.fillStyle = lo; ctx.fillRect(x, y + h - b, w, b); ctx.fillRect(x + w - b, y, b, h);
}
function outlined(ctx, x, y, w, h, t, fill, hi, lo, b) {
  ctx.fillStyle = '#000'; ctx.fillRect(x - t, y - t, w + t * 2, h + t * 2);
  bevel(ctx, x, y, w, h, fill, hi, lo, b);
}
function pxText(ctx, str, x, y, size, color, align) {
  ctx.font = size + "px 'Press Start 2P',monospace"; ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillText(str, x + size / 8, y + size / 8);
  ctx.fillStyle = color; ctx.fillText(str, x, y);
}
function parseShadows(str) {
  const out = []; if (!str || str === 'none') return out;
  const re = /(rgba?\([^)]+\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px\s+(-?[\d.]+)px(\s+inset)?/g; let m;
  while ((m = re.exec(str))) out.push({ c: m[1], x: +m[2], y: +m[3], b: +m[4], sp: +m[5], inset: !!m[6] });
  return out;
}
function rrPath(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect && r > 0) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
/* Paint an element's background + hard (blur-free) box-shadows exactly as the page styles it. */
function paintBox(ctx, el, ox, oy, pan) {
  const R = el.getBoundingClientRect(), cs = getComputedStyle(el);
  const x = R.left - pan.left + ox, y = R.top - pan.top + oy, w = R.width, h = R.height, rad = parseFloat(cs.borderTopLeftRadius) || 0;
  const sh = parseShadows(cs.boxShadow);
  for (const o of sh) if (!o.inset && o.b === 0 && o.sp > 0) {
    ctx.save(); ctx.fillStyle = o.c; ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(x - o.sp, y - o.sp, w + o.sp * 2, h + o.sp * 2, rad + o.sp); ctx.roundRect(x, y, w, h, rad); } else { ctx.rect(x - o.sp, y - o.sp, w + o.sp * 2, h + o.sp * 2); ctx.rect(x, y, w, h); }
    ctx.fill('evenodd'); ctx.restore();
  }
  ctx.save(); rrPath(ctx, x, y, w, h, rad); ctx.fillStyle = cs.backgroundColor; ctx.fill(); ctx.clip();
  for (const o of sh) if (o.inset && o.b === 0) {
    ctx.fillStyle = o.c;
    if (o.x > 0) ctx.fillRect(x, y, o.x, h); if (o.y > 0) ctx.fillRect(x, y, w, o.y);
    if (o.x < 0) ctx.fillRect(x + w + o.x, y, -o.x, h); if (o.y < 0) ctx.fillRect(x, y + h + o.y, w, -o.y);
  }
  ctx.restore();
}
async function renderRecipePng(r, panel) {
  try { await Promise.all([document.fonts.load("16px 'Press Start 2P'"), document.fonts.load("600 15px Onest")]); } catch (e) {}
  const pan = panel.getBoundingClientRect(), out = r.output, PAD = 28, SC = 3;
  const q = s => panel.querySelector(s);
  const nameEl = q('.rcg-name'), nameR = nameEl.getBoundingClientRect();
  const PW = pan.width, PH = (nameR.bottom - pan.top) + 19;
  const W = PW + PAD * 2, H = PH + PAD * 2 + 17;
  const cv = document.createElement('canvas'); cv.width = Math.round(W * SC); cv.height = Math.round(H * SC);
  const ctx = cv.getContext('2d'); ctx.scale(SC, SC); ctx.imageSmoothingEnabled = false;
  const bgOf = e => { const c = getComputedStyle(e).backgroundColor; return c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent' ? c : null; };
  ctx.fillStyle = bgOf(document.body) || bgOf(document.documentElement) || '#050a18'; ctx.fillRect(0, 0, W, H);
  const ox = PAD, oy = PAD + 17;
  const fake = { left: pan.left, top: pan.top };
  paintBox(ctx, panel, ox, oy, fake);
  const pbg = bgOf(panel);
  paintBox(ctx, q('.rcg-title'), ox, oy, fake);
  const t = q('.rcg-t'), tR = t.getBoundingClientRect(), tcs = getComputedStyle(t);
  ctx.font = tcs.font; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
  const tcx = tR.left - pan.left + ox + tR.width / 2, tcy = tR.top - pan.top + oy + tR.height / 2;
  ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillText('RECIPE', tcx + 2, tcy + 2); ctx.fillStyle = tcs.color; ctx.fillText('RECIPE', tcx, tcy);
  // back + info buttons (with their pixel icons)
  for (const sel of ['.rcg-back', '.rcg-info']) {
    const b = q(sel); paintBox(ctx, b, ox, oy, fake);
    const svg = b.querySelector('svg'); if (!svg) continue;
    const sR = svg.getBoundingClientRect(), col = getComputedStyle(b).color;
    const src = svg.outerHTML.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/currentColor/g, col);
    const im = await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src));
    if (im) ctx.drawImage(im, sR.left - pan.left + ox, sR.top - pan.top + oy, sR.width, sR.height);
  }
  // slots + items
  const slots = [...q('.rcg-craft').querySelectorAll('.rc-slot')];
  const pending = [];
  slots.forEach((sl, k) => {
    paintBox(ctx, sl, ox, oy, fake);
    const isOut = sl.classList.contains('out'), it = isOut ? out : r.input[k];
    if (!it) return;
    const ic = sl.querySelector('.rc-item'), R = (ic || sl).getBoundingClientRect();
    pending.push({ it, x: R.left - pan.left + ox, y: R.top - pan.top + oy, s: Math.min(R.width, R.height), sl });
  });
  const arr = q('.rcg-craft .rc-arrow');
  if (arr) {
    const aR = arr.getBoundingClientRect(), im = await loadImg(arr.src);
    if (im) { ctx.save(); ctx.globalAlpha = parseFloat(getComputedStyle(arr).opacity) || 1; const f = getComputedStyle(arr).filter; if (f && f !== 'none') ctx.filter = f; ctx.drawImage(im, aR.left - pan.left + ox, aR.top - pan.top + oy, aR.width, aR.height); ctx.restore(); }
  }
  for (const p of pending) {
    await drawItemIcon(ctx, p.it, p.x, p.y, p.s);
    const st = p.sl.querySelector('.rc-stack');
    if (st) {
      const sR = st.getBoundingClientRect(), scs = getComputedStyle(st);
      ctx.font = scs.font; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      const sx = sR.right - pan.left + ox, sy = sR.bottom - pan.top + oy;
      ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillText(st.textContent, sx + 1.5, sy + 1.5); ctx.fillStyle = scs.color; ctx.fillText(st.textContent, sx, sy);
    }
  }
  // name + #n, per-letter colours kept
  const nameSpan = nameEl.firstElementChild;
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const walk = (node, inh) => {
    if (node.nodeType === 3) {
      const rg = document.createRange(); rg.selectNodeContents(node);
      const rr = rg.getBoundingClientRect(); if (!rr.width) return;
      const cs = getComputedStyle(node.parentElement);
      ctx.font = cs.font; ctx.fillStyle = cs.color;
      ctx.fillText(node.textContent, rr.left - pan.left + ox, rr.top - pan.top + oy + rr.height / 2);
    } else node.childNodes.forEach(c => walk(c));
  };
  walk(nameEl);
  return cv;
}
async function downloadRecipe(r, panel) {
  const views = [...panel.querySelectorAll('.rcg-view')], was = views.map(v => v.hidden);
  views.forEach(v => { v.hidden = !v.classList.contains('rcg-craft'); });
  const btn = document.createElement('i');
  try {
    let cv; try { cv = await renderRecipePng(r, panel); } finally { views.forEach((v, i) => { v.hidden = was[i]; }); }
    const blob = await new Promise((res, rej) => { try { cv.toBlob(b => b ? res(b) : rej(new Error('empty')), 'image/png'); } catch (e) { rej(e); } });
    const a = document.createElement('a'), nm = (r.output.name || r.output.id).toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'recipe';
    a.href = URL.createObjectURL(blob); a.download = 'relique-recipe-' + nm + '.png';
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    btn.classList.add('done'); setTimeout(() => btn.classList.remove('done'), 1500);
  } catch (e) { console.error(e); alert('Could not create the PNG for this recipe.'); }
  btn.classList.remove('busy');
}

let dlMenu = null;
function hideDlMenu() { if (dlMenu) { dlMenu.remove(); dlMenu = null; } }
function showDlMenu(x, y, r, panel) {
  hideDlMenu();
  const m = el('div', 'rc-ctx'); m.setAttribute('role', 'menu');
  const b = el('button', null, 'Download image'); b.type = 'button'; b.setAttribute('role', 'menuitem');
  b.addEventListener('click', () => { hideDlMenu(); downloadRecipe(r, panel); });
  m.append(b); document.body.append(m); dlMenu = m;
  m.style.left = Math.max(6, Math.min(x, innerWidth - m.offsetWidth - 6)) + 'px';
  m.style.top = Math.max(6, Math.min(y, innerHeight - m.offsetHeight - 6)) + 'px';
  b.focus();
}
['click', 'wheel', 'resize'].forEach(ev => window.addEventListener(ev, e => { if (e && e.target && e.target.closest && e.target.closest('.rc-ctx')) return; hideDlMenu(); }, true));
document.addEventListener('keydown', e => { if (e.key === 'Escape') hideDlMenu(); });
document.addEventListener('contextmenu', e => { if (dlMenu && !e.target.closest('.rcg-panel')) hideDlMenu(); });
/* Every recipe is shown directly as a Minecraft-style RECIPE gui */
function card(r, n) {
  const out = r.output;
  const art = el('article', 'rc-tile rcgui');
  art.dataset.search = [out.id, out.name || '', ...Object.values(r.input).map(i => i.id)].join(' ').replace(/_/g, ' ').toLowerCase();
  const panel = el('div', 'rcg-panel');
  const ttl = el('div', 'rcg-title'); ttl.append(el('span', 'rcg-t', 'RECIPE'));
  const back = el('button', 'rcg-btn rcg-back'); back.type = 'button'; back.setAttribute('aria-label', 'Back to recipe'); back.innerHTML = BACK_SVG;
  const info = el('button', 'rcg-btn rcg-info'); info.type = 'button'; info.setAttribute('aria-label', 'Show ingredients'); info.setAttribute('aria-pressed', 'false'); info.innerHTML = INFO_SVG;

  const craft = el('div', 'rcg-view rcg-craft');
  const grid = el('div', 'rc-grid');
  for (let i = 0; i < 9; i++) grid.append(slot(r.input[i] || null, i));
  const arrow = new Image(); arrow.src = ARROW; arrow.alt = 'makes'; arrow.className = 'rc-arrow';
  const outSlot = slot(out, null, 'out');
  craft.append(grid, arrow, outSlot);
  const abil = el('div', 'rcg-view rcg-abil'); abil.hidden = true;

  const tot = new Map();
  for (const it of Object.values(r.input)) tot.set(it.id, (tot.get(it.id) || 0) + it.count);
  const list = el('div', 'rcg-view rcg-ilist'); list.hidden = true;
  if (out.lore) list.append(el('div', 'rcl-lore', out.lore));
  if (out.skin || out.customData || out.customModel) {
    const t = el('div', 'rcl-tags');
    if (out.skin) t.append(el('span', 'rc-tag', 'custom skin'));
    if (out.customData) t.append(el('span', 'rc-tag', 'custom NBT'));
    if (out.customModel) t.append(el('span', 'rc-tag', 'custom model'));
    list.append(t);
  }
  list.append(el('div', 'rcl-h', 'INGREDIENTS'));
  const ul = el('ul', 'rcl-ing');
  for (const [id, c] of tot) {
    const li = el('li'); const sl = el('span', 'rt-slot sm'); const im = iconImg(id);
    if (im) { const w = el('span', 'rc-item'); w.append(im); sl.append(w); } else sl.append(el('span', 'rt-ph', id.slice(0, 2).toUpperCase()));
    li.append(sl, el('span', 'x', '×' + c), el('span', 'nm', title(id))); ul.append(li);
  }
  list.append(ul);

  const body = el('div', 'rcg-body'); body.append(craft, list, abil);
  const nm = el('div', 'rcg-name'); nm.append(nodeWithCount(out), el('small', 'rt-n', '#' + n));
  const view = mode => { craft.hidden = mode !== 'craft'; list.hidden = mode !== 'info'; abil.hidden = mode !== 'abil'; info.setAttribute('aria-pressed', mode === 'info'); ttl.firstChild.textContent = mode === 'info' ? 'INFO' : mode === 'abil' ? 'ABILITY' : 'RECIPE'; hideTip(); };
  info.addEventListener('click', () => view(list.hidden || !abil.hidden ? 'info' : 'craft'));
  back.addEventListener('click', () => view('craft'));
  if (r.key) {
    outSlot.classList.add('abil-btn'); outSlot.setAttribute('role', 'button');
    outSlot.setAttribute('aria-label', out.name + ' - show ability');
    const open = () => { fillAbility(abil, r.key, out); view('abil'); };
    outSlot.addEventListener('click', open);
    outSlot.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  }
  panel.append(ttl, back, info, body, nm);
  panel.addEventListener('contextmenu', e => { e.preventDefault(); hideTip(); showDlMenu(e.clientX, e.clientY, r, panel); });
  if (r.key) { const hint = el('div', 'rcg-hint'); hint.append(qmImg(), txt(' Click the effect icon to see its ability')); panel.append(hint); }
  art.append(panel);
  return art;
}
/* Ability text is read from the Concept page effect cards so there is one source of truth */
const ABIL_CARD = {};
function fillAbility(box, key, out) {
  box.textContent = '';
  const want = (ABIL_CARD[key] || key).toLowerCase();
  const card = [...document.querySelectorAll('#s-effects-list .cls')].find(c => { const h = c.querySelector('h3'); return h && h.textContent.trim().toLowerCase() === want; });
  const head = el('div', 'abil-head');
  const ic = iconImg(out.id); if (ic) { const w = el('span', 'abil-ico'); w.append(ic); head.append(w); }
  const t = el('div'); t.append(el('div', 'abil-name', out.name || title(key)));
  const tag = card && card.querySelector('.tag'); if (tag) t.append(el('div', 'abil-tag', tag.textContent.trim()));
  head.append(t); box.append(head);
  if (!card) { box.append(el('p', 'abil-p', 'Ability details are not available for this effect yet.')); return; }
  card.querySelectorAll('.blk').forEach(b => {
    const lab = b.querySelector('b'), em = lab && lab.querySelector('em'), p = b.querySelector('p'), lis = [...b.querySelectorAll('li')];
    const d = el('div', 'abil-blk');
    const h = el('div', 'abil-h', lab ? lab.childNodes[0].textContent.trim() : '');
    if (em) h.append(el('span', 'abil-meta', em.textContent.trim()));
    d.append(h);
    if (lis.length) { const ul = el('ul', 'abil-ul'); lis.forEach(li => ul.append(el('li', null, li.textContent.trim()))); d.append(ul); }
    else d.append(el('p', 'abil-p', p ? p.textContent.trim() : ''));
    box.append(d);
  });
}
function nodeWithCount(out) { const s = el('span'); s.append(nameNode(out)); if (out.count > 1) s.append(txt('  ×' + out.count)); return s; }

/* ---- Infuse SMP Effect recipes ---- */
const CHARM_ITEMS = {
  strength: {shape:["PRP", "SWA", "PRP"], k:{"P": "player_head", "R": "rib_armor_trim_smithing_template", "S": "netherite_sword", "W": "wither_rose", "A": "netherite_axe"}},
  heart: {shape:["PTP", "EBE", "PTP"], k:{"P": "potion", "E": "enchanted_golden_apple", "B": "beetroot", "T": "totem_of_undying"}},
  invisibility: {shape:["EME", "SOS", "ERE"], k:{"E": "ender_eye", "M": "music_disc_5", "R": "recovery_compass", "S": "silence_armor_trim_smithing_template", "O": "ominous_trial_key"}},
  thunder: {shape:["BLB", "TCT", "BLB"], k:{"B": "bolt_armor_trim_smithing_template", "L": "lodestone", "C": "creeper_head", "T": "trident"}},
  speed: {shape:["RSR", "DHE", "RNR"], k:{"R": "rabbit_foot", "S": "saddle", "D": "dune_armor_trim_smithing_template", "H": "diamond_horse_armor", "E": "eye_armor_trim_smithing_template", "N": "netherite_boots"}},
  regeneration: {shape:["EHE", "PAP", "EME"], k:{"E": "end_crystal", "H": "honey_block", "P": "verdant_froglight", "A": "axolotl_bucket", "M": "music_disc_creator_music_box"}},
  frost: {shape:["TPT", "HDH", "TPT"], k:{"P": "verdant_froglight", "T": "flow_armor_trim_smithing_template", "H": "goat_horn", "D": "music_disc_creator"}},
  feather: {shape:["BPB", "FHF", "BPB"], k:{"B": "breeze_rod", "P": "phantom_membrane", "H": "heavy_core", "F": "feather"}},
  haste: {shape:["DBD", "GEG", "DND"], k:{"D": "diamond_block", "B": "beacon", "G": "gold_block", "E": "deepslate_emerald_ore", "N": "netherite_pickaxe"}},
  ocean: {shape:["EHE", "TCT", "EHE"], k:{"E": "tide_armor_trim_smithing_template", "H": "heart_of_the_sea", "T": "trident", "C": "conduit"}},
  fire: {shape:["URU", "NPN", "URU"], k:{"U": "netherite_upgrade_smithing_template", "R": "respawn_anchor", "N": "netherite_ingot", "P": "music_disc_pigstep"}},
  emerald: {shape:["WSW", "OEO", "CTC"], k:{"W": "wild_armor_trim_smithing_template", "S": "sniffer_egg", "E": "emerald_block", "O": "ominous_bottle", "C": "ender_chest", "T": "enchanting_table"}},
  ender: {shape:["HSH", "SDS", "HSH"], k:{"S": "spire_armor_trim_smithing_template", "D": "dragon_egg", "H": "dragon_head"}}
};
const POTION_IDS = {};
const CHARM_RECIPES = Object.keys(CHARM_ITEMS).map(key => {
  const c = CHARM_ITEMS[key], input = {};
  c.shape.forEach((rowStr, r) => [...rowStr].forEach((ch, col) => {
    const id = c.k[ch]; if (!id) return;
    const it = {id, count: 1}; if (POTION_IDS[id]) it.mc = 'minecraft:potion';
    input[r * 3 + col] = it;
  }));
  const nm = key[0].toUpperCase() + key.slice(1);
  const OUTPUT_ICONS = {
    strength:'fx_strength', heart:'fx_heart', invisibility:'fx_invisibility', thunder:'fx_thunder', speed:'fx_speed', regeneration:'fx_regeneration', frost:'fx_frost', feather:'fx_feather', haste:'fx_haste', ocean:'fx_ocean', fire:'fx_fire', emerald:'fx_emerald', ender:'fx_ender'
  };
  return {key, input, output: {id: OUTPUT_ICONS[key] || 'glowstone_dust', name: nm + ' Effect', count: 1, mc: 'Infuse SMP effect'}};
});

/* Recipes are read live from the server (/relique/api/recipes <- NgaRecipes). The list baked into this page is only a fallback. */
function fetchLive() {
  const ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ctl && ctl.abort(), 7000);
  return fetch((window.RQ_API_URL || '/relique') + '/api/recipes?_=' + Date.now(), { cache: 'no-store', headers: { Accept: 'application/json' }, signal: ctl ? ctl.signal : undefined })
    .then(r => { clearTimeout(tm); return r.ok ? r.json() : null; }).catch(() => { clearTimeout(tm); return null; });
}
const atlasP = fetch('/assets/textures/index.json').then(r => r.ok ? r.json() : null).catch(() => null);
Promise.all([atlasP, fetchLive()]).then(res => { ATLAS = res[0]; init(res[1]); });
function init(live) {
const list = document.getElementById('rc-list');
const liveNote = document.getElementById('rc-live');
let cards = [], lastSig = '';
const empty = el('p', 'rc-empty', 'No recipes match that search. Try an item name like "ender" or "string".'); empty.hidden = true; list.append(empty);
function fillStd(recipes, isLive) {
  cards.forEach(c => c.remove());
  cards = recipes.map((r, i) => card(r, i + 1));
  cards.forEach(c => list.insertBefore(c, empty));
  if (rcSets[0]) { rcSets[0].cards = cards; filter(); }
  liveNote.textContent = isLive ? 'Live from the server \u00b7 recipes added in-game show up here automatically.' : 'The server could not be reached, so this is the last saved list.';
  liveNote.className = 'rc-live' + (isLive ? ' ok' : '');
  const tot = document.getElementById('stat-recipes'); if (tot) tot.textContent = cards.length + cardsC.length;
}

const listC = document.getElementById('rc-list-charm');
const cardsC = CHARM_RECIPES.map((r, i) => { const c = card(r, i + 1); c.id = 'rc-charm-' + r.key; c.dataset.charm = r.key; return c; });
cardsC.forEach(c => listC.append(c));
const emptyC = el('p', 'rc-empty', 'No effect recipes match that search. Try an ingredient name like "blaze" or "ender".'); emptyC.hidden = true; listC.append(emptyC);

const q = document.getElementById('rc-q'), count = document.getElementById('rc-count');
const rcTabs = [document.getElementById('rc-tab-std'), document.getElementById('rc-tab-charm')];
const rcPanes = [document.getElementById('rc-pane-std'), document.getElementById('rc-pane-charm')];
const rcSets = [{cards, empty}, {cards: cardsC, empty: emptyC}];
let rcActive = 0;
const rcHead = document.querySelector('#page-recipes .phead');
function filter() {
  const v = q.value.trim().toLowerCase(); const set = rcSets[rcActive]; let n = 0;
  set.cards.forEach(c => { const show = !v || c.dataset.search.includes(v); c.hidden = !show; if (show) n++; });
  set.empty.hidden = n > 0; count.textContent = n + ' of ' + set.cards.length + ' recipes';
}
function setRcTab(i, focus) {
  rcActive = i;
  rcTabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
  rcPanes.forEach((p, j) => { p.hidden = j !== i; });
  rcHead.querySelector('h1').textContent = rcTabs[i].dataset.title;
  rcHead.querySelector('.lede').textContent = rcTabs[i].dataset.lede;
  filter();
  if (focus) rcTabs[i].focus();
}
rcTabs.forEach((t, i) => {
  t.addEventListener('click', () => setRcTab(i));
  t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { if (window.RELIQUE_INFUSE !== true) return; e.preventDefault(); setRcTab(i ? 0 : 1, true); } });
});
q.addEventListener('input', filter); setRcTab(0);
const useLive = !!(live && live.available && Array.isArray(live.recipes));
lastSig = useLive ? JSON.stringify(live.recipes) : '';
fillStd(useLive ? live.recipes : RECIPES, useLive);
setInterval(() => {
  if (document.hidden || location.hash !== '#recipes') return;
  fetchLive().then(d => {
    if (!d || !d.available || !Array.isArray(d.recipes)) return;
    const sig = JSON.stringify(d.recipes);
    if (sig !== lastSig) { lastSig = sig; fillStd(d.recipes, true); }
  });
}, 20000);
/* Open one charm's recipe (called from the Concept page charm cards) */
window.openCharmRecipe = function (key) {
  q.value = ''; setRcTab(1);
  const target = document.getElementById('rc-charm-' + key);
  if (location.hash !== '#recipes') location.hash = '#recipes';
  setTimeout(function() {
    if (!target) return;
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: 'center'});
    target.classList.remove('rc-flash'); void target.offsetWidth; target.classList.add('rc-flash');
  }, 120);
};
document.getElementById('rc-nums').addEventListener('change', e => { document.getElementById('rc-root').classList.toggle('show-nums', e.target.checked); });
}
})();
