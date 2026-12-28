// Pull app screenshots + the Scrummy mascot out of the public GitHub repos into
// public/screenshots/ and public/mascot/, and record them in src/data/screenshots.json
// so the store tiles can show real UI instead of the placeholder hatch pattern.
//
// Build-time only, unauthenticated works for public repos (GITHUB_TOKEN raises the
// rate limit). Committed output, so the site still builds with the network blocked.
//
// Run: node scripts/fetch-screenshots.mjs

import { mkdir, writeFile, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = new URL('..', import.meta.url);
const SHOT_DIR = new URL('public/screenshots/', ROOT);
const MASCOT_DIR = new URL('public/mascot/', ROOT);
const OUT = new URL('src/data/screenshots.json', ROOT);

// Curated per app: repo + the in-repo image paths worth showing, in order.
// Hand-picked rather than globbed so we never surface icons, sprites or noise.
const SOURCES = {
  mitystudio: { repo: 'mITyStudio', files: ['docs/screenshots/studio.png', 'docs/screenshots/voices.png', 'docs/screenshots/assets.png', 'docs/screenshots/onboarding.png'] },
  'music-agent': { repo: 'MusicAgent', files: ['Assets/WebApp/CreativeMode.png', 'Assets/WebApp/SonicPi_Visualisation.png', 'Assets/WebApp/samples_playback.png'] },
  mityguitar: { repo: 'mITyGuitar', files: ['docs/images/splashscreen.png', 'docs/images/controller.png', 'docs/images/dongle.png'] },
  pibeat: { repo: 'PiBeat', files: ['screenshots/timeline.png', 'screenshots/editor.png', 'screenshots/band-visualizer.png', 'screenshots/agent-chat.png'] },
  typix: { repo: 'Typix', files: ['docs/assets/discovery.png', 'docs/assets/enneagram.png', 'docs/assets/disc-profile-sample.png'] },
  hipster: {
    repo: 'Hipster',
    files: [
      { path: 'public/hipster.png', alt: 'Illustration: four people laughing around a table, one holding up a vinyl record, cards dated 2007 and tokens laid out in front of them' },
    ],
  },
  loveflix: { repo: 'LoveFlix', files: ['LoveFlix.png'] },
  mitylex: { repo: 'mITyLex', files: ['public/lexy.png'] },
  'scrum-programming': { repo: 'scrum', files: ['asset/banner.png'] },
  'please-do-not-throw-richie': {
    repo: 'PleaseDoNotThrowRichie',
    files: [
      { path: 'docs/screenshots/hero.jpg', alt: 'The exhibition floor at Devoxx Belgium: sponsor stands along the walls, a few developers, and Richie small and white in the middle of the carpet' },
      { path: 'docs/screenshots/voxxy.jpg', alt: 'Richie beside Voxxy on the exhibition floor, with the prompt E: Voxxy can help' },
      { path: 'docs/screenshots/staircase.jpg', alt: 'Richie at the foot of the grand staircase, which climbs to the foyer and cinema level' },
      { path: 'docs/screenshots/auditorium.jpg', alt: 'The auditorium: rows of red seats and an audience facing the lit screen, while security shouts Hey! No robots!' },
    ],
  },
  spritelab: {
    repo: 'SpriteLab',
    files: [
      { path: 'docs/screenshots/editor.png', alt: 'The pixel-art editor: drawing canvas in the middle, layer stack and colour palette either side' },
      { path: 'docs/screenshots/timeline.png', alt: 'The animation timeline, a row of frames with onion-skin preview' },
      { path: 'docs/screenshots/hitboxes.png', alt: 'Hitbox, hurtbox and pushbox overlays drawn on a sprite' },
      { path: 'docs/screenshots/ai-generation.png', alt: 'The AI generation panel: a text prompt, a quality selector and a live cost estimate' },
    ],
  },
};

// Apps with no images anywhere: not in the repo, not in the WordPress mirror.
// BullyOff is a web game, so the screenshots were captured from the running site
// with Playwright and committed straight to public/screenshots/. Listed here so
// this file stays the one place that says where every shot comes from, and so
// the alt text lives beside the others rather than in the JSON.
//
// To refresh: play through to the screen, capture at 1440x900 (device scale 2),
// resize to 560 wide and overwrite the webp. The entries below are not derived
// from anything, so nothing regenerates them.
const CAPTURED = {
  bullyoff: [
    { file: 'bullyoff-1.webp', alt: 'A match in progress: the pitch seen from the side with both teams as numbered discs, a tactics panel on the left and live possession, circle entries and shot counts on the right' },
    { file: 'bullyoff-2.webp', alt: 'The club picker: two tiers of invented clubs with their crests, founding years and squad levels, and a detail panel for the selected club' },
    { file: 'bullyoff-3.webp', alt: 'A generated world: 24 clubs, 698 players, 20 seasons and zero real names, beside a ledger of invented champions going back to 2010' },
    { file: 'bullyoff-4.webp', alt: 'The title screen: a floodlit pitch being watered at dusk, over the line "Take the bench on Saturday"' },
  ],
  // Runtime Rumble's repo keeps no screenshots — its browser checks keep theirs
  // as a CI artifact — so these were captured from the live game with Playwright.
  'runtime-rumble': [
    { file: 'runtime-rumble-1.webp', alt: 'The title screen: RUNTIME RUMBLE over the closed exhibition hall, the five robots lined up in front of the booths, and the arcade, versus and chaos modes on the right' },
    { file: 'runtime-rumble-2.webp', alt: 'Voxxy and Droid fighting in front of the Robo-Barista and Gadget Lab booths, health bars along the top and a 2 hit combo in the middle' },
    { file: 'runtime-rumble-3.webp', alt: 'The fighter select: Voxxy, Droid, Biggy, Richie Mini and Microduck side by side, with speed, power, mass and reach for the selected one' },
    { file: 'runtime-rumble-4.webp', alt: 'Two Biggys fighting in the auditorium in front of a seated crowd, under a sign reading Please silence your robots' },
  ],
  // AURA's release pipeline photographs a throwaway install for every release,
  // which is fresher than the copies kept in docs/screenshots. It runs without
  // an API key, so the console and settings captures show the echo provider;
  // those two are left out rather than shown as if that were how it talks.
  // Re-take from the latest release's 0N-*.png assets; the robot photo is
  // docs/screenshots/reachy-mini.webp.
  aura: [
    { file: 'aura-1.webp', alt: 'The knowledge graph of the fictional demo profile, Mila Kovač: her facts radiating out to the topics they mention — Java, espresso, trail running, Ljubljana — with shared topics drawn as nodes of their own' },
    { file: 'aura-2.webp', alt: 'Mila Kovač’s profile: what it knows about her as editable cards — age, profession, roots, languages, sport, habits — with tabs for memory, sources and skills' },
    { file: 'aura-3.webp', alt: 'The skills library: plain-language procedures for driving Chrome, Spotify, VS Code and AI chat apps on the desktop, each with the phrases that trigger it' },
    { file: 'aura-4.webp', alt: 'An assembled Reachy Mini: a white rounded body, a head with two dark camera eyes, and two coiled wire antennae' },
  ],
  // TankRush's repo is private and keeps no screenshots; captured from the live
  // game with the interface in English.
  tankrush: [
    { file: 'tankrush-1.webp', alt: 'The tank picker: a list of five aquariums beside a 3D view of the Amazon blackwater tank standing on its cabinet in a living room, planted with roots and sword plants' },
    { file: 'tankrush-2.webp', alt: 'A race in the Costa Rica terrarium: a small yellow buggy passing a striped checkpoint gate between tall green plants, with position, lap and time at the top, a course minimap bottom left and the speed in the middle' },
    { file: 'tankrush-3.webp', alt: 'The Coral Triangle reef tank selected in the picker: a curved-front aquarium glowing blue, with coral arches inside' },
    { file: 'tankrush-4.webp', alt: 'A race in the reef aquarium: a yellow mini submarine with a propeller heading for a striped checkpoint gate in deep blue water' },
  ],
  // Otto's Dark Factory's repo is private too; captured from the game with the
  // interface in English.
  'ottos-dark-factory': [
    { file: 'ottos-dark-factory-1.webp', alt: "A lit underground factory: programmers at wooden desks in front of a bookcase, a doctor, and a dashboard on the right saying how far the order for Vermicelli's Circus is" },
    { file: 'ottos-dark-factory-2.webp', alt: "Otto asks a question in a dark red panel over the factory: There are two of something. Shall I take one away? Below it two buttons, yes and no" },
    { file: 'ottos-dark-factory-3.webp', alt: "The heart of a larger factory seen from above, with a doctor, small white agents, a prompt temple and rooms labelled Schoolroom, Test Cellar, Coffee Corner and Skill Forge" },
    { file: 'ottos-dark-factory-4.webp', alt: "The lift screen: a modern office street above ground, and below it a shaft with numbered floors, starting with One cave, one client" },
  ],
  // HockeyEleven's repo is private, so the raw fetch above cannot reach its
  // screenshots — and the ones in it are in Dutch. Captured from the live build
  // with the interface set to English instead (Route 11 from a local build).
  hockeyeleven: [
    { file: 'hockeyeleven-1.webp', alt: 'The home screen: a quick match of Belgium against the Netherlands, a player in red with a stick in front of a blue pitch, pickers for ground, format, length and weather, and a Take the field button' },
    { file: 'hockeyeleven-2.webp', alt: 'An 11v11 match on a blue water pitch: both teams spread over the pitch, the scoreboard reading BEL 0 - 0 NED, a radar bottom right and the keyboard controls bottom left' },
    { file: 'hockeyeleven-3.webp', alt: 'Route 11: a blue pitch with five numbered places from your own circle to theirs and a final behind the goal, and below it a card to watch, a drill to practise outside and a challenge to play' },
    { file: 'hockeyeleven-4.webp', alt: 'The studio page for the drag: a 3D player in purple with camera and speed buttons, and beside it the movement step by step' },
  ],
};

// Apps whose repos hold no usable screenshot (only sprites/icons/frames). These
// come from the WordPress mirror instead — the same images the app's own page uses.
const LOCAL = {
  'ghosts-in-the-machine': [
    'wp-content/uploads/2026/07/gitm-01-main-menu-1024x576.png',
    'wp-content/uploads/2026/07/gitm-03-gameplay-1024x576.png',
    'wp-content/uploads/2026/07/gitm-02-campaign-1024x576.png',
  ],
  mityfighter: ['wp-content/uploads/2026/01/image-8-1024x714.png'],
  mitygarden: ['wp-content/uploads/2026/05/image-3-1024x572.png'],
  mitylaundry: ['wp-content/uploads/2026/02/image-9.png'],
  mitystories: ['wp-content/uploads/2026/01/image-7-768x624.png'],
  sportsmadness: ['wp-content/uploads/2025/11/51781271-e481-4a68-83ed-36a438f791fd-1-1024x768.jpg'],
};

// Subprojecten in deze monorepo genereren hun eigen screenshots
// (cards/scripts/screenshots.mjs). Die hoeven we niet op te halen — we schalen ze
// hier alleen naar kaartformaat, en naar paginaformaat voor de app-detailpagina.
const MONOREPO = {
  cards: {
    dir: 'cards/docs/screenshots/',
    card: [
      'start-desktop-light.png',
      'spel-desktop-dark.png',
      'gids-desktop-light.png',
      'scorebord-desktop-light.png',
    ],
    // Paginabeelden: gsm-shots blijven smal (ze zijn hoog), desktop mag breed.
    page: [
      ['start-mobile-light.png', 360],
      ['spel-desktop-dark.png', 900],
      ['gids-desktop-light.png', 900],
      ['hartenjagen-desktop-light.png', 900],
      ['boerenbridge-desktop-light.png', 900],
      ['tarot-desktop-light.png', 900],
    ],
  },
};

// Mascot art for the Scrum level (asset/ in the scrum repo).
const MASCOTS = [
  { repo: 'scrum', path: 'asset/scrummy_transparant.png', out: 'scrummy.png' },
  { repo: 'scrum', path: 'asset/scrummy_skate.png', out: 'scrummy-skate.png' },
];

const headers = { 'User-Agent': 'mityjohn-site-sync', Accept: 'application/vnd.github.raw' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const raw = (repo, path) => `https://raw.githubusercontent.com/janvanwassenhove/${repo}/HEAD/${path}`;

// Card art renders ~380px wide at 152px tall and is cropped with object-fit, so
// 560px is already generous. (1200px cost ~528 KiB of waste on the home page,
// 720px still ~56 KiB — both flagged by Lighthouse's responsive-images audit.)
async function grab(repo, path, destUrl, { width = 560 } = {}) {
  const local = fileURLToPath(destUrl);
  if (await stat(local).catch(() => null)) return 'cached';
  const res = await fetch(raw(repo, path), { headers, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const img = sharp(buf);
  const meta = await img.metadata();
  const pipeline = meta.width && meta.width > width ? img.resize({ width }) : img;
  // Keep alpha (mascot cut-outs) as PNG, flatten photos/screenshots to WebP.
  const out = local.endsWith('.png') ? await pipeline.png({ compressionLevel: 9 }).toBuffer() : await pipeline.webp({ quality: 76 }).toBuffer();
  await writeFile(local, out);
  return 'fetched';
}

await mkdir(SHOT_DIR, { recursive: true });
await mkdir(MASCOT_DIR, { recursive: true });

let previous = {};
try { previous = JSON.parse(await readFile(OUT, 'utf8')); } catch {}

const index = { ...previous };
let fetched = 0, cached = 0, failed = 0;

for (const [slug, { repo, files }] of Object.entries(SOURCES)) {
  const shots = [];
  for (const [i, entry] of files.entries()) {
    // A file is either a path, or a path with alt text. Alt matters where the
    // shot is shown large — app detail pages that have no images of their own —
    // and "aura screenshot 2" tells a screen reader nothing.
    const { path, alt } = typeof entry === 'string' ? { path: entry, alt: null } : entry;
    const name = `${slug}-${i + 1}.webp`;
    try {
      const r = await grab(repo, path, new URL(name, SHOT_DIR));
      r === 'fetched' ? fetched++ : cached++;
      shots.push({ src: `/screenshots/${name}`, alt: alt ?? `${slug} screenshot ${i + 1}` });
    } catch (e) {
      failed++;
      console.error(`  ${slug} <- ${repo}/${path}: ${e.message}`);
    }
  }
  if (shots.length) index[slug] = shots;
}

// Re-encode the WordPress-mirrored art to the same card size as the repo shots.
for (const [slug, paths] of Object.entries(LOCAL)) {
  const shots = [];
  for (const [i, rel] of paths.entries()) {
    const name = `${slug}-${i + 1}.webp`;
    const dest = fileURLToPath(new URL(name, SHOT_DIR));
    try {
      if (!(await stat(dest).catch(() => null))) {
        const srcFile = fileURLToPath(new URL('public/' + rel, ROOT));
        const img = sharp(await readFile(srcFile));
        const meta = await img.metadata();
        const out = await (meta.width > 560 ? img.resize({ width: 560 }) : img).webp({ quality: 76 }).toBuffer();
        await writeFile(dest, out);
        fetched++;
      } else cached++;
      shots.push({ src: `/screenshots/${name}`, alt: `${slug} screenshot ${i + 1}` });
    } catch (e) {
      failed++;
      console.error(`  ${slug} <- ${rel}: ${e.message}`);
    }
  }
  if (shots.length) index[slug] = shots;
}

// Monorepo-subprojecten: kaartformaat (560) + paginaformaat (900) uit dezelfde bron.
// Captured shots: already the right size and format, so this only records them.
for (const [slug, files] of Object.entries(CAPTURED)) {
  index[slug] = files.map(({ file, alt }) => ({ src: `/screenshots/${file}`, alt }));
}

for (const [slug, { dir, card, page }] of Object.entries(MONOREPO)) {
  const encode = async (rel, name, width) => {
    const dest = fileURLToPath(new URL(name, SHOT_DIR));
    if (await stat(dest).catch(() => null)) {
      cached++;
      return;
    }
    const img = sharp(await readFile(fileURLToPath(new URL(dir + rel, ROOT))));
    const meta = await img.metadata();
    const out = await (meta.width > width ? img.resize({ width }) : img)
      .webp({ quality: 76 })
      .toBuffer();
    await writeFile(dest, out);
    fetched++;
  };

  const shots = [];
  for (const [i, rel] of card.entries()) {
    const name = `${slug}-${i + 1}.webp`;
    try {
      await encode(rel, name, 560);
      shots.push({ src: `/screenshots/${name}`, alt: `${slug} screenshot ${i + 1}` });
    } catch (e) {
      failed++;
      console.error(`  ${slug} <- ${dir}${rel}: ${e.message}`);
    }
  }
  for (const [i, [rel, width]] of (page ?? []).entries()) {
    try {
      await encode(rel, `${slug}-page-${i + 1}.webp`, width);
    } catch (e) {
      failed++;
      console.error(`  ${slug} page <- ${dir}${rel}: ${e.message}`);
    }
  }
  if (shots.length) index[slug] = shots;
}

for (const m of MASCOTS) {
  try {
    const r = await grab(m.repo, m.path, new URL(m.out, MASCOT_DIR), { width: 600 });
    r === 'fetched' ? fetched++ : cached++;
  } catch (e) {
    failed++;
    console.error(`  mascot ${m.path}: ${e.message}`);
  }
}

await writeFile(OUT, JSON.stringify(index, null, 2) + '\n');
console.log(`screenshots: ${fetched} fetched, ${cached} cached, ${failed} failed; ${Object.keys(index).length} apps indexed`);
process.exit(0); // never break a build
