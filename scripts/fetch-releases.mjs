// §9 — GitHub Releases → src/data/releases.json (build-time; apps store).
// Unauthenticated works for public repos; pass GITHUB_TOKEN to raise the rate limit.
// Whitelisted fields only (R5). On any error: keep previous JSON, exit 0.
// Run: node scripts/fetch-releases.mjs

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const ROOT = new URL('..', import.meta.url);
const OUT = new URL('src/data/releases.json', ROOT);

// Repo list derived from apps frontmatter — single source of truth.
const repos = new Set();
for (const f of readdirSync(new URL('src/content/apps/', ROOT))) {
  const m = readFileSync(new URL('src/content/apps/' + f, ROOT), 'utf8').match(/^repo:\s*"([^"]+)"/m);
  if (m) repos.add(m[1]);
}

const PLATFORM = [
  [/\.(exe|msi)$/i, 'Windows'],
  [/\.(dmg|pkg)$/i, 'macOS'],
  [/\.(AppImage|deb|rpm)$/i, 'Linux'],
  [/\.apk$/i, 'Android'],
  // archives that name their platform, such as scrum-windows-x64.zip
  [/-windows-[^/]*\.zip$/i, 'Windows'],
  [/-macos-[^/]*\.(zip|tar\.gz)$/i, 'macOS'],
  [/-linux-[^/]*\.(zip|tar\.gz)$/i, 'Linux'],
];
const platformOf = (name) => PLATFORM.find(([re]) => re.test(name))?.[1];

// Which installer leads when downloads cannot decide. A fresh release has zero
// of everything, so without this the headline button is whatever GitHub happens
// to list first — alphabetically, which means a .deb.
const PREFERENCE = ['Windows', 'macOS', 'Linux', 'Android'];
const preferenceOf = (p) => { const i = PREFERENCE.indexOf(p); return i === -1 ? PREFERENCE.length : i; };

const isArchive = (name) => /\.(zip|tar\.gz)$/i.test(name);

const headers = { 'User-Agent': 'mityjohn-site-sync', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

let previous = {};
try { previous = JSON.parse(readFileSync(OUT, 'utf8')); } catch {}

const out = { ...previous };
let ok = 0, misses = 0, failures = 0;

for (const repo of repos) {
  try {
    const res = await fetch(`https://api.github.com/repos/janvanwassenhove/${repo}/releases/latest`, { headers });
    if (res.status === 404) { misses++; delete out[repo]; continue; } // no releases — designed fallback CTA
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const r = await res.json();
    // R5: whitelisted shape only — never serialize the API response wholesale.
    out[repo] = {
      tag: r.tag_name,
      date: r.published_at,
      changelog: (r.body || '').slice(0, 2000),
      // install.ps1 / install.sh on a release: the app page shows the one-line command
      installers: (r.assets || [])
        .filter((a) => /^install\.(ps1|sh)$/.test(a.name))
        .map((a) => a.name),
      assets: (r.assets || [])
        // real user downloads only — drop electron-updater metadata and blockmaps,
        // the screenshots some releases attach for their notes, and a web game's
        // zipped build (its Play link is the way in). Counted as downloads, those
        // put a Get button on a card that has nothing to install.
        .filter((a) => !/\.(yml|yaml|blockmap|sig|txt|png|jpe?g|webp|gif)$/i.test(a.name))
        .filter((a) => !/-web\.zip$/i.test(a.name))
        .filter((a) => !/^install\.(ps1|sh)$/.test(a.name))
        .filter((a) => a.name !== 'package-managers.zip') // for winget and Homebrew, not for people
        .map((a) => ({
          name: a.name,
          url: a.browser_download_url,
          size: a.size,
          downloads: a.download_count,
          platform: platformOf(a.name),
        }))
        // installers with a recognised platform first, before archives: install scripts download
        // those, which would push the setup wizard off the headline button. Then what people actually
        // download, and only then the fixed preference above
        .sort(
          (a, b) =>
            (b.platform ? 1 : 0) - (a.platform ? 1 : 0) ||
            (isArchive(a.name) ? 1 : 0) - (isArchive(b.name) ? 1 : 0) ||
            b.downloads - a.downloads ||
            preferenceOf(a.platform) - preferenceOf(b.platform),
        ),
    };
    ok++;
  } catch (e) {
    failures++;
    console.error(`  ${repo}: ${e.message} (keeping previous data)`);
  }
}

writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
console.log(`releases.json: ${ok} with releases, ${misses} without, ${failures} errors (previous kept)`);
process.exit(0); // a failed sync must never break a deploy
