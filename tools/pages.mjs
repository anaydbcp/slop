// Writes one page per project (<slug>/index.html) from the list below. Run: node tools/pages.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'fs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const PROJECTS = [
  {
    slug: 'city-drive', name: 'City Drive', accent: '#FF5A4E', verb: 'Play', url: 'https://anaydbcp.github.io/city-drive/',
    alt: 'A magenta car carrying a parcel through a blocky city, with a police car close behind',
    blurb: 'Deliver parcels around a blocky city to pay off your debt. Smash too much and the police come after you. Everyone online shares the same city.',
    about: [
      'You drive a magenta car around a stacked, low-poly city. Smashing things adds to your debt, and the deeper it gets, the harder the police chase you.',
      'Arrows on the road lead you to parcels. Every delivery clears some debt and lets you pick an upgrade, like nitro, springs for hopping over traffic, a wrecking ball on a chain or a glider.',
      'Everyone who opens the page drives in the same city and shares one debt. Pull up next to another player to race them.',
    ],
    credits: [
      ['3D models', 'All the cars, buildings, roads, trains and boats are from <a href="https://kenney.nl">Kenney</a>: Car Kit, City Kit Commercial, City Kit Industrial, City Kit Roads, City Kit Suburban, Train Kit (with Guus Vermeulen and Tony Schaer) and Watercraft Kit. Free to use (CC0).'],
      ['Sound', 'Made in code. No sound files.'],
      ['Built with', '<a href="https://threejs.org">three.js</a>.'],
    ],
  },
  {
    slug: 'takraw', name: 'Takraw', accent: '#FFC93C', verb: 'Play', url: 'https://anaydbcp.github.io/takraw/',
    alt: 'A player doing a scissor kick over the net in a temple courtyard',
    blurb: 'Kick volleyball in a Thai temple courtyard. Set, spike, block and dig your way to 7 points against friends online or the computer.',
    about: [
      'Sepak takraw is volleyball played with your feet, a woven ball and a lot of acrobatics. Each side gets three touches to set, spike or save the ball, and the first to 7 points wins.',
      'Play 1v1, 2v2 or 3v3 online with friends, or against a computer player from Easy up to Unbeatable. There is a practice mode with a ball machine too.',
      'There are twelve courts to pick from, day or night, from a temple courtyard at dusk to a lotus pond, a night market and a Bangkok rooftop.',
    ],
    credits: [
      ['3D models', 'None from outside. The temples, players, trees, lanterns and skies are all built in code.'],
      ['Textures', 'Floor, wall, roof, wood, sand and rock textures from <a href="https://polyhaven.com">Poly Haven</a>, including Large Grey Tiles and Rough Wood by Rob Tuytel and Roof Tiles by Stephan Seeliger. Free to use (CC0). The water ripple texture comes from the <a href="https://threejs.org">three.js</a> examples (MIT licence).'],
      ['Sound', 'Made in code. No sound files.'],
      ['Built with', '<a href="https://threejs.org">three.js</a> and <a href="https://peerjs.com">PeerJS</a> for online play.'],
    ],
  },
  {
    slug: 'boatrunners', name: 'Boatrunners', accent: '#3DD6B5', verb: 'Play', url: 'https://anaydbcp.github.io/boatrunners/',
    alt: 'A rower in a round basket boat off a green island, with a pirate ship near the shore',
    blurb: 'Row a round basket boat around an island off Vietnam, explore the village with friends, and keep an eye out for pirates.',
    about: [
      'A co-op exploring game set on an island inspired by Lý Sơn, off the coast of Vietnam, with two old volcano craters, a harbour and a village.',
      'Row a round woven basket boat or a rowboat, gather and craft, and share one world with friends.',
      'Pirate ships turn up offshore and send raiding parties onto the island, so keep a bow handy.',
    ],
    credits: [
      ['3D models', 'All the models are by <a href="https://quaternius.com">Quaternius</a>: the Medieval Village, Stylized Nature and Fantasy Props MegaKits, Universal Base Characters, Modular Character Outfits (Fantasy), Universal Animation Library, the Pirate Kit, Ultimate Fantasy RTS, Ultimate Animated Animals, Lowpoly Animated Animals, the Fish Pack, Ultimate RPG Items and Quaternius’ boats. Free to use (CC0).'],
      ['Sound effects', 'From <a href="https://kenney.nl">Kenney</a>’s RPG Audio and Impact Sounds packs. Free to use (CC0).'],
      ['Music', 'Made in code. No music files.'],
      ['Built with', '<a href="https://threejs.org">three.js</a> and <a href="https://rapier.rs">Rapier</a> physics.'],
    ],
  },
  {
    slug: 'lit-roadmap', name: 'Lit Roadmap', accent: '#7B8CFF', verb: 'Open', url: 'https://lit-roadmap.netlify.app/',
    alt: 'A road winding out of an open book, with flags along the way',
    blurb: 'A study roadmap. Make an account to keep track of where you are.',
    about: ['A study roadmap. Make an account to keep track of where you are.'],
    credits: [['Credits', 'Not listed yet.']],
  },
  {
    slug: 'memorizer', name: 'Memorizer', accent: '#FF5A4E', verb: 'Open', url: 'https://anaydbcp.github.io/memorizer/',
    alt: 'A script whose words fade away line by line, beside a microphone and a row of keys',
    blurb: 'Learn a speech, poem or script by heart. Paste it in, then let the words fade away until you can type it all from memory.',
    about: [
      'Paste in a speech, poem or script, and blank lines split it into sections.',
      'Read it through, then let Fade hide more and more of the words. Drill has you type just the first letter of each word. Recall has you type the whole thing from memory, shows every mistake, and then has you retype each line you missed until you get it right a few times in a row.',
      'If you type in steno, Chords shows the keys for the next word, taken from Plover\u2019s dictionary.',
    ],
    credits: [
      ['Art and sound', 'None. Everything on screen is drawn in code.'],
      ['Font', '<a href="https://fonts.google.com/specimen/Newsreader">Newsreader</a>, from Google Fonts.'],
      ['Steno chords', 'From the default dictionary of <a href="https://www.openstenoproject.org/plover/">Plover</a>, the free steno program by the Open Steno Project.'],
    ],
  },
  {
    slug: 'impromptu-drills', name: 'Impromptu Drills', accent: '#FFC93C', verb: 'Open', url: 'https://impromptu-drills.netlify.app/',
    alt: 'A prize wheel to spin for a theme, a stopwatch and a speech bubble',
    blurb: 'Practice for NSDA Impromptu speaking. Spin for a theme, get your prompts and a clock, and say it out loud.',
    about: [
      'Practice drills for NSDA Impromptu, the speech event where you get a prompt and a few minutes to build a speech on the spot.',
      'Spin is the real thing: spin for a theme, get three prompts, pick one, prep and give the speech. The short drills each train one skill: Link It connects a random prompt to an unrelated thesis, Keep Talking has you prove a thesis with one example for as long as you can, Prove It is one full body point, and Roadmap is the opening with a hook and a preview.',
      'It comes with over 11,000 themed prompts in 65 themes, plus theses and real-world examples to work with. You get the material and a clock, and you do the talking.',
    ],
    credits: [
      ['Art and sound', 'None. It is all text and a timer.'],
    ],
  },
  {
    slug: 'wordless', name: 'Wordless', accent: '#3DD6B5', verb: 'Get the code', url: 'https://github.com/anaydbcp/wordless',
    alt: 'A terminal text editor with a live preview, sharing a file with a second laptop',
    blurb: 'A minimalist text editor that runs in your terminal, with a live preview and real-time sharing across your local network.',
    about: [
      'A minimalist text editor that runs in the terminal, made as an alternative to Verbatim for Google Docs.',
      'Write in Markdown and switch between the editor, a live preview or both side by side. Save, load, rename and start files from the home screen, and keep an eye on the word and character count at the bottom.',
      'On the Network tab, one person hosts a file and others on the same network join it, and everyone sees the changes in real time.',
      'It runs on your own computer rather than in a browser: install Python 3.11 or newer and Textual, then run main.py.',
    ],
    credits: [
      ['Art and sound', 'None. The big WORDLESS banner is text art in the code.'],
      ['Built with', '<a href="https://textual.textualize.io">Textual</a>, by Textualize.'],
    ],
  },
  {
    slug: 'sci-fi-shooter', name: 'Sci-Fi Shooter', accent: '#7B8CFF', verb: 'Play', url: 'https://anaydbcp.github.io/scifi-shooter/',
    alt: 'Floating neon rooftops at night, a rival mid-dash in your crosshair, and your gun in the corner',
    blurb: 'A fast first-person shooter on floating neon rooftops. Free-for-all or team deathmatch, online or against bots.',
    about: [
      'A fast first-person shooter across floating neon rooftops. Play free-for-all or team deathmatch, online with other people or offline against bots.',
      'You get a sniper, a pistol and a knife. Jump, and jump again in the air, climb onto crates and ledges, and dash on the ground or mid-air. Falling off kills you, so watch the edges.',
      'Kills earn style points: chain tricks to climb from Dusty all the way to SSSingularity. It is just for show and does not count toward the score. The knife can parry, and a good parry stuns whoever swung.',
    ],
    credits: [
      ['3D models', 'By <a href="https://quaternius.com">Quaternius</a>: Universal Animation Library (the character and animations), Sci-Fi Modular Guns and the Cyberpunk Game Kit (the rooftops). Free to use (CC0).'],
      ['Sound', 'From <a href="https://opengameart.org">OpenGameArt</a>: sci-fi, interface, RPG and digital sounds by Kenney, sound effects by rubberduck, gun reloads by SpringySpringo, a heartbeat by bart, ambience by Fun Gi Development and the menu music by HaelDB. Free to use (CC0).'],
      ['Font', '<a href="https://fonts.google.com/specimen/Tektur">Tektur</a>, under the SIL Open Font License.'],
      ['Built with', '<a href="https://threejs.org">three.js</a>.'],
    ],
  },
  {
    slug: 'halo', name: 'Halo', accent: '#7B8CFF',
    alt: 'A browser window with its tabs down the left side and a search bar in the middle, under a glowing ring',
    blurb: 'A simple web browser for the Mac, with its tabs down the side and one bar for searching or typing an address.',
    about: [
      'A simple web browser for the Mac, built on the same engine as Chrome.',
      'Tabs sit in a sidebar down the left that folds away when you want more room. A new tab opens to a single bar where you search or type an address, with the usual shortcuts for new, closed and reopened tabs.',
      'It is a personal project, so there is nothing to download here.',
    ],
    credits: [
      ['Art and sound', 'None. The ring icon is drawn by a script in the project.'],
      ['Built with', 'Electron and TypeScript.'],
    ],
  },
];

const page = (p) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.name)} · slop</title>
  <meta name="description" content="${esc(p.blurb)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../style.css">
</head>
<body>
  <main class="project" style="--accent: ${p.accent}">
    <a class="back" href="../">← All the slop</a>
    <h1 class="project-title" data-letters="${esc(p.name)}" data-face="${p.accent}">${esc(p.name)}</h1>
    <img class="hero" src="../covers/${p.slug}.svg" alt="${esc(p.alt)}" width="640" height="400">
    <section class="about">
      ${p.about.map((t) => `<p>${esc(t)}</p>`).join('\n      ')}
      ${p.url ? `<a class="play" href="${p.url}">${p.verb === 'Get the code' ? 'Get the code on GitHub' : `${p.verb} ${esc(p.name)}`}</a>` : ''}
    </section>
    <section class="credits" aria-labelledby="credits">
      <h2 id="credits" class="credits-title" data-letters="Credits" data-face="#FFF8EC">Credits</h2>
      <dl>
        ${p.credits.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('\n        ')}
      </dl>
    </section>
    <footer class="foot">Made with AI and a lot of trial and error. <a href="../">Back to all the slop</a></footer>
  </main>
  <script type="module" src="../letters.js"></script>
</body>
</html>
`;

for (const p of PROJECTS) {
  const dir = new URL(`../${p.slug}/`, import.meta.url);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('index.html', dir), page(p));
}

// Homepage cards, newest project first (by when each GitHub repo was created).
// Lit Roadmap and Impromptu Drills have no repo to date them, so they go last.
export const ORDER = ['sci-fi-shooter', 'memorizer', 'city-drive', 'halo', 'boatrunners', 'takraw', 'wordless', 'lit-roadmap', 'impromptu-drills'];
const card = (p) => `      <a class="card" href="${p.slug}/" style="--accent: ${p.accent}">
        <img class="cover" src="covers/${p.slug}.svg" alt="${esc(p.alt)}" width="640" height="400">
        <div class="body">
          <h2 class="name" data-letters="${esc(p.name)}" data-face="${p.accent}">${esc(p.name)}</h2>
          <p>${esc(p.blurb)}</p>
          <span class="more">See more</span>
        </div>
      </a>`;
{
  const home = new URL('../index.html', import.meta.url);
  const html = readFileSync(home, 'utf8');
  const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
  if (ORDER.length !== PROJECTS.length || ORDER.some((s) => !bySlug[s])) throw new Error('ORDER must list every project once');
  const cards = ORDER.map((s) => card(bySlug[s])).join('\n\n');
  const out = html.replace(/(<section class="grid" aria-label="Projects">)[\s\S]*?(\n    <\/section>)/, `$1\n${cards}$2`);
  if (out === html && !html.includes(cards)) throw new Error('could not find the project grid in index.html');
  writeFileSync(home, out);
}
console.log('pages written');
