// Writes one page per project (<slug>/index.html) from the list below. Run: node tools/pages.mjs
import { createHash } from 'crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const PROJECTS = [
  {
    slug: 'spin-the-block', name: 'Spin the Block', accent: '#FFC93C', verb: 'Play', url: 'https://anaydbcp.github.io/spin-the-block/',
    alt: 'A blocky player building a plank bridge to an island where a gold lucky block spins, while another player falls and a storm closes in',
    blurb: 'Start on your own tall pillar with a few planks, bridge to the middle, and knock everyone else off. Last one standing wins.',
    about: [
      'A first-person block game for up to eight players, online with friends or against bots. Everyone starts on a pillar with a handful of planks and one life, and gets a random item every so often.',
      'The closer you are to the middle, the better the items. Dig up the lucky blocks, grab a key to open the chests on empty towers, or place a bouncy block under you to launch into the air. Besides swords and axes there is a hedgehog that explodes, a chick that lays a bridge, a pig that blasts you off, and a fence that barely hurts but sends people flying.',
      'Falling off is how most people lose, and a storm closes in to keep things moving. Make a private lobby, share the link, and pick free for all or teams, how many bots, how many planks, and whether the storm and chests are on.',
    ],
    credits: [
      ['3D models', 'The blocks, characters, animals, tools and trees are from the <a href="https://quaternius.com/packs/cubeworldkit.html">Cube World Kit</a> by Quaternius. Free to use (CC0).'],
      ['Sound', 'Made in code. No sound files.'],
      ['Built with', '<a href="https://threejs.org">three.js</a>, with Cloudflare Workers for online play.'],
    ],
  },
  {
    slug: 'restaurant', name: 'Restaurant', accent: '#3DD6B5', verb: 'Play', url: 'https://anaydbcp.github.io/restaurant/',
    alt: 'A rabbit chef with a knife behind a sushi conveyor belt, next to a steaming bowl of ramen',
    blurb: 'Run a sushi kitchen with up to three friends. Make nigiri, rolls and ramen, and see how many nights you can last.',
    about: [
      'A co-op cooking game for one to four players in the browser. Open a restaurant, send friends the invite link, and pick a rabbit or a panda to play as.',
      'Ring the front bell to start a night. Grab fish, rice and nori from the fridges, slice them on the chopping boards, cook noodles in the pots, and serve each dish to the guest who ordered it, at the bar or on the conveyor belt. Dirty plates need washing too.',
      'Guests lose patience, pots burn and catch fire, and the belt breaks down. You lose a heart for a wrong dish, an angry guest or a fire that spreads. Every night brings more guests, and quicker service means bigger tips.',
    ],
    credits: [
      ['3D models', 'The kitchen, food, rabbits and panda come from the <a href="https://quaternius.com/packs/sushirestaurantkit.html">Sushi Restaurant Kit</a> by Quaternius. Free to use (CC0). The conveyor belt is built in code.'],
      ['Sound', 'Made in code. No sound files.'],
      ['Built with', '<a href="https://threejs.org">three.js</a> and <a href="https://peerjs.com">PeerJS</a> for online play, with no game server.'],
    ],
  },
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
  {
    slug: 'notchbeat', name: 'NotchBeat', accent: '#FF5A4E', verb: 'Get the code', url: 'https://github.com/anaydbcp/notch-beat',
    alt: 'A laptop notch opening into a two-lane rhythm game, with the D, F, J and K keys below',
    blurb: 'A rhythm game that lives in your MacBook notch and plays along with whatever you have on Spotify.',
    shot: { file: 'notchbeat.webp', w: 1256, h: 450, alt: 'NotchBeat open under the notch: two lanes, D F and J K to hit, Space to start, and a Play button', caption: 'NotchBeat opened up from the notch.' },
    about: [
      'A Mac app that turns the MacBook notch into a little Spotify "now playing" island. Click it and it drops down into a two-lane rhythm game whose notes follow the song you are listening to.',
      'Hit the top lane with D or F and the bottom lane with J or K. There are held notes, drumrolls to mash and chords to hit on both lanes at once. The notes follow the song\u2019s drums: kicks on one lane, snares and claps on the other, with busier patterns in the loud parts.',
      'The lanes take their colours from the album cover, the effects grow with your combo up to FEVER at 100, and the game never makes a sound of its own: you only hear the song.',
      'It needs a Mac with a notch and Spotify, and you build it from the code.',
    ],
    credits: [
      ['Art and sound', 'None. It plays no sounds of its own, and the colours come from the album cover of whatever you are listening to.'],
      ['Built with', '<a href="https://tauri.app">Tauri</a>, Rust, React and TypeScript.'],
    ],
  },
  {
    slug: 'mission-control', name: 'Mission Control', accent: '#FFC93C', verb: 'Get the code', url: 'https://github.com/anaydbcp/claude-usage-bar',
    alt: 'A chat window beside a live dashboard of progress bars, agent rows and usage limits',
    blurb: 'A Claude Code mod that docks a live dashboard beside the chat: progress, agents, tasks, usage limits and git stats.',
    shot: { file: 'mission-control.webp', w: 960, h: 796, alt: 'The Mission Control dashboard: a big block-letter banner, a progress bar at 99 percent, the main agent, 5-hour and 7-day limit bars, and git stats', caption: 'The dashboard while a task is running.' },
    about: [
      'A mod for Claude Code that puts a live dashboard on the right of the chat while the conversation stays on the left.',
      'Claude forecasts its work as checkpoints, and a progress bar fills in as each one lands, with the time left. Each helper agent gets its own row saying what it is doing right now, next to a live task list.',
      'It also shows your 5-hour and 7-day usage limits with when they reset, and git stats like the branch, unpushed commits and lines of code. When you hit a limit, it can pick the work back up by itself once the limit resets.',
      'You install it as a Claude Code plugin from the GitHub repo.',
    ],
    credits: [
      ['Art and sound', 'None. The banner is block letters drawn in the terminal.'],
      ['Built with', 'TypeScript, as a Claude Code plugin.'],
    ],
  },
];

const ver = (f) => createHash('sha1').update(readFileSync(new URL(`../${f}`, import.meta.url))).digest('hex').slice(0, 8);
const CSS_V = ver('style.css'), JS_V = ver('letters.js');
const button = (p) => p.url ? `<a class="play" href="${p.url}">${p.verb === 'Get the code' ? 'Get the code on GitHub' : `${p.verb} ${esc(p.name)}`}</a>` : '';
const neighbour = (p, label) => !p ? '' : `<a class="next-card ${label.toLowerCase()}" href="../${p.slug}/" style="--accent: ${p.accent}">
        <img src="../covers/${p.slug}.svg" alt="" width="640" height="400" loading="lazy">
        <span><small>${label}</small><b>${esc(p.name)}</b></span>
      </a>`;

const page = (p, prev, next) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.name)} · slop</title>
  <meta name="description" content="${esc(p.blurb)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../style.css?v=${CSS_V}">
</head>
<body>
  <main class="project" style="--accent: ${p.accent}">
    <a class="back" href="../">← All the slop</a>
    <header class="hero-row">
      <div class="hero-text">
        <h1 class="project-title" data-letters="${esc(p.name)}" data-face="${p.accent}">${esc(p.name)}</h1>
        <p class="lead">${esc(p.blurb)}</p>
        <div class="actions">
          ${button(p)}
          <a class="ghost" href="#credits">See the credits</a>
        </div>
      </div>
      <img class="hero" src="../covers/${p.slug}.svg" alt="${esc(p.alt)}" width="640" height="400">
    </header>
    <div class="details">
      <section class="about" aria-labelledby="about">
        <h2 id="about" class="section-title" data-letters="About">About</h2>
        ${p.about.map((t) => `<p>${esc(t)}</p>`).join('\n        ')}
        ${p.shot ? `<figure class="shot"><img src="../screenshots/${p.shot.file}" alt="${esc(p.shot.alt)}" width="${p.shot.w}" height="${p.shot.h}" loading="lazy"><figcaption>${esc(p.shot.caption)}</figcaption></figure>` : ''}
      </section>
      <aside class="credits" aria-labelledby="credits">
        <h2 id="credits" class="credits-title" data-letters="Credits" data-face="#FFF8EC">Credits</h2>
        <dl>
          ${p.credits.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('\n          ')}
        </dl>
      </aside>
    </div>
    <nav class="more-slop" aria-label="More projects">
      ${neighbour(prev, 'Newer')}
      ${neighbour(next, 'Older')}
    </nav>
    <footer class="foot">Made with AI and a lot of trial and error. <a href="../">Back to all the slop</a></footer>
  </main>
  <script type="module" src="../letters.js?v=${JS_V}"></script>
</body>
</html>
`;


// Homepage cards, newest project first (by when each GitHub repo was created;
// Mission Control by the commit that added it, since its repo is older).
// Lit Roadmap and Impromptu Drills have no repo to date them, so they go last.
export const ORDER = ['spin-the-block', 'restaurant', 'sci-fi-shooter', 'memorizer', 'city-drive', 'halo', 'boatrunners', 'takraw', 'mission-control', 'notchbeat', 'wordless', 'lit-roadmap', 'impromptu-drills'];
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
  ORDER.forEach((slug, i) => {
    const p = bySlug[slug];
    const dir = new URL(`../${p.slug}/`, import.meta.url);
    mkdirSync(dir, { recursive: true });
    writeFileSync(new URL('index.html', dir), page(p, bySlug[ORDER[i - 1]], bySlug[ORDER[i + 1]]));
  });
  const cards = ORDER.map((s) => card(bySlug[s])).join('\n\n');
  const out = html.replace(/(<section class="grid" aria-label="Projects">)[\s\S]*?(\n    <\/section>)/, `$1\n${cards}$2`)
    .replace(/(<span class="count-num" data-letters=")\d+(" data-face="[^"]*">)\d+/, `$1${ORDER.length}$2${ORDER.length}`)
    .replace(/href="style\.css(\?v=\w+)?"/, `href="style.css?v=${CSS_V}"`).replace(/src="letters\.js(\?v=\w+)?"/, `src="letters.js?v=${JS_V}"`);
  if (out === html && !html.includes(cards)) throw new Error('could not find the project grid in index.html');
  writeFileSync(home, out);
}
console.log('pages written');
