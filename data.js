/* Everything in the Stick Hubs Web Store. Files that live on the main Stick Hubs site use paths that start with "/". */
var STORE = {
  site: 'https://stick-hubs.github.io/',
  items: [
    {
      id: 'multics', kind: 'app', name: 'Multics Facility', category: 'Games', publisher: 'Connexion', version: '1.0', isNew: true, date: '14 Dec 2026',
      icon: 'img/multics.png', color: '#f06e14',
      tagline: 'Escape a nuclear research facility gone wrong. A first-person action game made with Open Tech.',
      desc: 'December 14, 2026, 02:13. John is the night technician at Multics Research\'s nuclear facility, and the SENTRY security robots were just updated... now they think he is the intruder. Fight through the facility with a wrench, a 9mm pistol, an SMG and a pump shotgun, use DOS/CX-11 terminals to open locked doors, and find out who is really behind it. Made with Open Tech, the free and open source game engine by Connexion.',
      features: [
        'Chapter 1: SENTRY lockdown. Escape the robots and reach the service lift.',
        'Chapter 2: Sector B, the reactor level. An explosion, the Militian Lab A1 Group, and something coming through the wall.',
        'Four weapons with magazines and reloading: wrench, 9mm pistol, SMG and pump shotgun (loads one shell at a time).',
        'A classic first-person HUD: health and armor, ammo, and a weapon-slot menu that pops up when you switch.',
        'Use the green DOS/CX-11 terminals (press E) to read logs and unlock doors.',
        'Robots break into scrap, aliens burst into green goo, soldiers fall and fade away. No blood.',
        'Your weapons carry over from Chapter 1 to Chapter 2.',
        'Free and open source: the code is inside the download (GNU GPL).',
        'Chapter 3, Lab A1, is coming later.'
      ],
      shots: ['img/multics-shot-1.jpg', 'img/multics-shot-2.jpg', 'img/multics-shot-3.jpg', 'img/multics-shot-4.jpg'],
      download: { app: 'multics', windows: 3402068 },
      windowsOnly: true,
      note: 'Unzip MulticsFacility.zip, then double-click Open Tech.exe inside the folder. Keys: WASD walk, mouse look, left click fire, R reload, E use, 1-3 weapons, Esc menu. Has cartoon fighting with robots, aliens and soldiers (no blood).'
    },
    {
      id: 'saxon', kind: 'app', name: 'Saxon', category: 'Security', publisher: 'Connexion', version: '1.0.0', isNew: true, date: '12 Dec 2026',
      icon: 'img/saxon.png', color: '#f97316',
      tagline: 'Guards your PC together with Windows Security.',
      desc: 'Saxon guards your Windows PC. It works together with Windows Security (Microsoft Defender), which does the real virus checking, and adds its own checks for tricky files: programs pretending to be pictures, scam names like free Robux generators, and scripts that start with Windows. Watch your files fly into the Saxon folder while it scans, with a check for safe files and a cross for threats. Saxon never turns Windows Security off and never deletes anything without you.',
      features: [
        'Quick scan, Full scan, or scan any folder.',
        'Windows Security looks inside every file for viruses; Saxon adds its own checks for tricky files.',
        'The flying-files scan: a green check for safe files, a red cross for threats, and a progress bar with everything you need to know.',
        'Quarantine: tricky files are scrambled so they can\'t run, and you can restore them any time.',
        '"It\'s mine" tells Saxon to stop warning about a file you trust.',
        '+10 XP once a day for a finished scan when you connect your Stick Hubs account.',
        'Free, no ads, and no scary "upgrade now" warnings, ever.'
      ],
      shots: ['img/saxon-shot-1.jpg', 'img/saxon-shot-2.jpg'],
      download: { app: 'saxon', windows: 107993967 },
      windowsOnly: true,
      note: 'Open Saxon-Setup-1.0.0.exe and follow the steps. If Windows says "Windows protected your PC", press More info, then Run anyway (Saxon isn\'t signed with a paid certificate). Keep Windows Security on: Saxon works together with it.'
    },
    {
      id: 'angles', kind: 'app', name: 'Angles', category: 'Utilities', publisher: 'Connexion', version: '1.0.1', isNew: true, date: '12 Dec 2026',
      icon: 'img/angles.png', color: '#f97316',
      tagline: 'Install and update Stick Hubs apps safely, and clean up old copies.',
      desc: 'Angles is the safe way to get Stick Hubs apps on Windows. It downloads apps only from the Web Store and checks every download against the Web Store\'s fingerprint before installing anything. Updates are put next to your old version first, so a broken update never leaves you without the app. Angles also finds old copies of Stick Hubs apps in your Downloads, Desktop and Documents, and fixes shortcuts and taskbar pins that still open an old version.',
      features: [
        'Install with Angles: press the button on any app in the Web Store, type the code into Angles, and it installs the app for you. A code works once and ends after 10 minutes.',
        'Fingerprint check: if even one byte of a download is wrong, Angles throws it away and installs nothing.',
        'Updates: one place to see and install updates for all your Stick Hubs apps.',
        'Old copies: finds old GitFlare, SwiftNet and other app files and moves the ones you tick to the Recycle Bin.',
        'Fixes shortcuts and taskbar pins that still open an old copy.',
        'The flying-files download panel, with Pause and Cancel.',
        'Apps with their own Setup (like GitFlare) open their Setup, so you read and agree to their Terms yourself.'
      ],
      shots: ['img/angles-shot-1.jpg', 'img/angles-shot-2.jpg'],
      download: { app: 'angles', windows: 108020458 },
      windowsOnly: true,
      note: 'Open Angles-Setup-1.0.1.exe and follow the steps. If Windows says "Windows protected your PC", press More info, then Run anyway (Angles isn\'t signed with a paid certificate).'
    },
    {
      id: 'gitflare', kind: 'app', name: 'GitFlare', category: 'Developer tools', publisher: 'Connexion', version: '2.1.1', isNew: true, date: '17 Dec 2026',
      icon: 'img/gitflare.png', color: '#f05032',
      tagline: 'A file explorer with Git superpowers: history, branches and time travel.',
      desc: 'GitFlare looks like the Windows 7 Explorer with a GitHub style, and it has three drives. Windows (C:) shows the folders you allow. CI/CD Cloud (D:) shows your Ci/Cd cloud files after you sign in with Skyclouds. GitFlare (G:) is Git storage: every change is saved, so you can see the history of any file, compare versions in green and red, try ideas on a branch, and time travel to how a project looked on any day. On G:, capital letters count, so File.txt and file.txt can live side by side, and GitFlare warns you before copying them to Windows. It can also clone, push and pull repositories on GitHub and Bitbucket.',
      features: [
        'Three drives: Windows (C:), CI/CD Cloud (D:) and the case-sensitive GitFlare (G:).',
        'History for every file, and "Bring back" for any old version.',
        'Compare: see what changed, with added lines in green and removed lines in red.',
        'Branches: try changes on a copy, then merge them when they work.',
        'Time travel: open a repository exactly as it was on any day.',
        'Classic toolbar: Up, Cut, Copy, Paste, Delete, Rename, New folder and Properties.',
        'Clone, Push and Pull with GitHub and Bitbucket (with a token you make yourself).',
        'Runs .hel files with the Helvetic Script app, edits text files and reads .md files.',
        'New in 1.1: a Preview pane for pictures, music (with play), Markdown and colored code, including Helvetic Script 2.',
        'New in 1.1: Back up a repository with all its history to Ci/Cd cloud (D:), and Restore it to G: any time.',
        'New in 1.1: its own taskbar button and icon, so a pinned GitFlare opens GitFlare (not Edge).',
        'New in 1.2: GitFlare Bot checks every Helvetic Script file and BluePixel project when you push, and publishes your code to a page anyone with the link can run.',
        'New in 1.3: GitFlare Setup, with Terms of Service, a Start menu entry, an uninstaller and safe updates.',
        'New in 1.3: FlareZip (.flz), GitFlare\'s own archive: smaller than zip, a fingerprint for every file, a note inside and an optional password lock. Ci/Cd cloud can open it too.',
        'New in 1.3: unpack .zip, .7z and .rar files.',
        'New in 1.3: Clean up junk. GitFlare Bot finds temporary files, crash reports and old caches, and you pick what to delete.',
        'New in 1.3: huge folders (50,000 files) scroll smoothly, drag files out to the desktop, and drop files in.',
        'New in 1.3: USB sticks, other drives, network folders, and phones and cameras plugged in with USB.',
        'New in 1.3: "Open with…" and the Windows right-click menu, GitFlare Inbox for Save windows, and an optional switch to use GitFlare as your file explorer.',
        'New in 2.0: GitFlare has its own window. It doesn\'t need Edge, no black terminal window pops up, and it opens fast.',
        'New in 2.0: the Modern Orange look, and real drag and drop like Explorer: drag files, and whole folders from Windows (C:), out to the desktop or any app.',
        'New in 2.1: Program Manager, a modern take on the Windows 3.1 classic. Your apps in groups (Connexion apps, Games, Tools and your own), filled in from the Start menu.',
        'New in 2.1: minimize a group and it becomes a little window icon at the bottom. Drag apps between groups, rename them, and search all your apps.',
        'New in 2.1: File holds Lock, Sign out, Sleep, Restart and Shut down, just like Exit Windows in Windows 3.1.',
        'New in 2.1: if you agree, Program Manager can be your Start menu. The Win key opens it, Shift + Win opens the Windows Start menu, and Ctrl + Space works too. Off until you turn it on, and easy to undo.',
        'Fixed in 2.1.1: with GitFlare as your file explorer, opening a folder now shows that folder every time (it sometimes showed the drives instead), and opening a whole drive like C: works too.'
      ],
      shots: ['img/gitflare-shot-3.jpg', 'img/gitflare-shot-1.jpg', 'img/gitflare-shot-2.jpg'],
      download: { app: 'gitflare', windows: 108190058 },
      windowsOnly: true,
      note: 'Open GitFlare-Setup-2.1.1.exe and follow the steps. If Windows says "Windows protected your PC", press More info, then Run anyway (GitFlare isn\'t signed with a paid certificate). Updating from an older GitFlare keeps your G: drive. Git logo by Jason Long, CC BY 3.0.'
    },
    {
      id: 'helvetic', kind: 'app', name: 'Helvetic Script', category: 'Developer tools', publisher: 'Connexion', version: '2.0.0', isNew: true, date: '11 Dec 2026',
      icon: 'img/helvetic.png', color: '#3a2a4a',
      tagline: 'Write and run Helvetic Script on your own computer, like Python.',
      desc: 'Helvetic Script is the Stick Hubs language. This app lets you use it outside BluePixel, the way Python works: open the Helvetic editor, write a program and press Run, or type "helvetic game.hel" in the Command Prompt. Mistakes are found before your code runs, with tips that explain how to fix them. The app runs only on your computer: it is not a website. Making games with sprites still happens in BluePixel.',
      features: [
        'New: Helvetic Script 2! / means inside (player/x), div divides, and /print, /cls, /wait and /color commands.',
        'Old code still runs as Helvetic Script 1, and the Upgrade button changes it to Helvetic Script 2 for you.',
        'Helvetic editor: line numbers, Run (F5), Stop, and the output below your code.',
        'Red line numbers show mistakes while you type, with a tip for each one.',
        'ask("Your name?") waits for an answer, so you can make quizzes and text games.',
        'Command Prompt: helvetic game.hel runs a program, helvetic check game.hel looks for mistakes.',
        'Press Install in the editor to add it to the Start menu and open .hel files with a double-click.',
        'Examples to start with: Hello, Types, Functions, Classes and Guess the number.',
        'Works without the internet.'
      ],
      shots: ['img/helvetic-shot-1.jpg', 'img/helvetic-shot-2.jpg'],
      download: { app: 'helvetic', windows: 87469056 },
      windowsOnly: true,
      note: 'Open helvetic.exe, then press Install at the top right of the editor to add it to your Start menu.'
    },
    {
      id: 'mx-launcher', kind: 'app', name: 'MX Launcher', category: 'Games', publisher: 'Connexion', version: '1.2.0', isNew: true, date: '11 Dec 2026',
      icon: 'img/mx-launcher.png', color: '#b3141b',
      tagline: 'All your BluePixel games in one place, played in the MX Client.',
      desc: 'MX Launcher keeps your BluePixel games together. Put your BluePixel games (.bpx or .sl2) in the MX launcher folder (MX Launcher makes it for you), pick one and press Play MX games. It opens in the MX Client, a game player in the style of the old Flash Player: the game in the middle with black on both sides.',
      features: [
        'Your own games folder: MX Launcher makes a folder called "MX launcher" in your home folder. New games show up by themselves.',
        'Drag and drop: drag .bpx or .sl2 games onto the window to add them.',
        'MX Client: File, View, Control and Help menus with Play, Restart, Pause, Mute sound and Full screen.',
        'Plays 2D and 3D BluePixel games, like Stick Physics and Age of War Mobile.',
        'Sharp, high quality picture and square screens, like Stick War and Stick Empires.',
        'Sign in with your Stick Hubs account, like Steam: win a game for +5 XP, come back each day for +1 XP. Spend XP in the Catalog on new looks, like a blue or black MX Launcher.',
        'Works without the internet (signing in and XP need it).'
      ],
      shots: ['img/mx-shot-1.jpg', 'img/mx-shot-2.jpg'],
      download: { app: 'mx-launcher', windows: 110742879, 'mac-arm64': 119015566 },
      whatsnew: 'Version 1.2: plays .bpx games from the new BluePixel, made with Helvetic Script 2. Old .sl2 games still play like before. Version 1.1: sign in with your Stick Hubs account and win games for XP.'
    },
    {
      id: 'swiftnet', kind: 'app', name: 'SwiftNet', category: 'Web browser', publisher: 'Connexion', version: '1.5', isNew: true, date: '12 Dec 2026',
      icon: '/downloads/swiftnet-icon.png?v=2', color: '#f97316',
      tagline: 'A fast web browser made for Stick Hubs, with an offline game Arcade.',
      desc: 'A fast web browser built on Chromium, the same engine as Chrome, made for Stick Hubs. It has tabs, tab groups, history, downloads, find on page and zoom, plus things only SwiftNet can do.',
      features: [
        'Arcade, plays offline: download Stick Physics and Age of War Mobile once, then play them with no internet.',
        'Opens BluePixel games: double-click a .bpx or .sl2 file and it plays right away.',
        'Stick Hubs built in: your messages, friend requests and notifications next to any page.',
        'Ad blocker: stops ads and trackers so pages load faster. Turn it off for any site.',
        'New tab page with a clock, the weather, search, your offline games and your favourite sites.',
        'Badges, screenshots, picture in picture and nine looks, from Windows 7 Aero to Stick Legions Carthage and Celts.',
        'Ribbon like File Explorer: Home, View and Tools tabs with Windows 7 style icons. The blue File tab opens your settings.',
        'Claude panel: chat with Claude next to any page (with a free claude.ai account).',
        'Private: your history stays on your computer.',
        'New in 1.5: tab groups. Right-click a tab, put it in a named, colored group, and click the group to fold it up.',
        'New in 1.5: sleeping tabs. Tabs you haven\'t looked at for a while rest to save memory, and wake up where you left them.',
        'New in 1.5: Dark Modern Orange, or Match Windows to switch between light and dark by itself. Plus a new logo and line icons everywhere.',
        'New in 1.4: the Modern Orange look, a new download page where you watch your files fly into a folder (with Pause), and a fix for tabs that kept loading forever.'
      ],
      download: { app: 'swiftnet', windows: 110318982, 'mac-arm64': 118360104 },
      shots: ['img/swiftnet-ribbon.jpg', 'img/swiftnet-dark.jpg'],
      whatsnew: 'Version 1.5: a new logo (Stick Hubs branching out into everything, inside a globe), Forgejo-style line icons, tab groups, sleeping tabs, and Dark Modern Orange. Bookmarks are gone: the bookmarks you saved stay on your computer, untouched. Version 1.4: the Modern Orange look is the new default (Aero is still in Settings). The Downloads page shows your files flying into a folder, with the percent, time left, Pause and Cancel. Fixed: a tab could load forever, even Stick Hubs; now a page that stops answering shows a Try again page after 30 seconds. Version 1.3: plays .bpx games (Helvetic Script 2) and the Arcade now has Stick Physics and Age of War Mobile. Version 1.2: a File Explorer style ribbon with Home, View and Tools tabs and Windows 7 style icons. The blue File tab opens your settings: look, search engine, ad blocker and bookmarks bar.'
    },
    {
      id: 'hvs-office', kind: 'app', name: 'HVS Office', category: 'Productivity', publisher: 'Connexion', version: '1.0', date: '2026',
      icon: '/downloads/hvs-office-icon.png', color: '#2f7d32',
      tagline: 'Writer, Calc and Slides in the classic 2010 ribbon style.',
      desc: 'Three office programs in the classic 2010 ribbon style: HVS Writer for documents, HVS Calc for spreadsheets and HVS Slides for presentations.',
      features: [
        'Real Office files: open and save Word (.docx), Excel (.xlsx) and PowerPoint (.pptx).',
        'HVS Writer: fonts, colors, styles, tables, pictures, find and replace, PDF.',
        'HVS Calc: formulas like =SUM, =AVERAGE and =IF, sorting, and column, line and pie charts.',
        'HVS Slides: themes, shapes, pictures, transitions and full-screen slide shows.',
        'Saves by itself as you go, and works without the internet.'
      ],
      shots: [],
      download: { app: 'hvs-office', windows: 109478841, 'mac-arm64': 117388331 },
      whatsnew: 'First version.'
    },
    {
      id: 'media-player', kind: 'app', name: 'Media Player', category: 'Music and video', publisher: 'Connexion', version: '1.0', date: '2026',
      icon: '/downloads/media-player-icon.png', color: '#1d5fa8',
      tagline: 'A classic glossy music and video player for your own files.',
      desc: 'A classic-style music and video player with a glossy blue look, made for the songs and videos on your computer.',
      features: [
        'Your library: add your Music folder and it finds every song, with titles, artists, albums and cover art.',
        'Playlists, shuffle and repeat. Browse by artist or album.',
        'Visualizations: Bars, Alchemy, Wave and Starfield dance to your music.',
        'Plays MP3, M4A, AAC, WAV, OGG, FLAC, Opus, MP4, WebM and MOV.',
        'Your keyboard\'s play and next keys work.'
      ],
      shots: [],
      download: { app: 'media-player', windows: 109487542, 'mac-arm64': 117391749 },
      whatsnew: 'First version.'
    },
    {
      id: 'lock-in-prayer', kind: 'app', name: 'Lock in: Prayer', category: 'Lifestyle', publisher: 'Connexion', version: '1.0', date: '2026',
      icon: '/downloads/lock-in-prayer-icon.png', color: '#0f7a5c',
      tagline: 'Never skip a prayer: it locks your computer until you pray.',
      desc: 'When it\'s time for Subuh, Dzuhur, Ashar, Maghrib or Isya, Lock in: Prayer locks your computer. Put your laptop or webcam at the side of your prayer mat and pray: the camera sees you berdiri, ruku\', sujud and duduk, counts your rakaat, and unlocks when you finish.',
      features: [
        'Prayer times for your city, anywhere in the world, with the Kemenag (Indonesia) method and 11 others.',
        'Counts your rakaat: 2 for Subuh, 4 for Dzuhur, Ashar and Isya, 3 for Maghrib.',
        'Your stats: your streak, how many prayers you\'ve done, and the last 7 days.',
        'Honest buttons for the mosque, travelling, or being sick or haid. Emergency opens it for 20 minutes.',
        'Private: the camera picture stays on your computer and is never saved or sent anywhere.',
        'Practice mode: try the camera any time without locking.'
      ],
      shots: [],
      download: { app: 'lock-in-prayer', windows: 106609886, 'mac-arm64': 119585958 },
      note: 'Allow the camera when it asks. It runs in the menu bar (Mac) or the tray (Windows) and starts with your computer.',
      whatsnew: 'First version.'
    },
    {
      id: 'bluepixel', kind: 'web', name: 'BluePixel', category: 'Game maker', publisher: 'Connexion', version: '1.5.1', date: '2026',
      iconSvg: '<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2a6ab8"/><path d="M26 12 h12 M28 12 v14 L16 48 a3.5 3.5 0 0 0 3 5 h26 a3.5 3.5 0 0 0 3-5 L36 26 V12" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M21 40 h22" stroke="#ffcf3f" stroke-width="4" stroke-linecap="round"/></svg>',
      color: '#2a6ab8',
      tagline: 'Make your own games with blocks or Helvetic Script code, in 2D and 3D.',
      desc: 'Make your own games with blocks or text code. Physics, ragdolls, effects, online multiplayer, the Stickman battle pack, Helvetic Script 2D and 3D, and Publish to share your game on the Game Hub.',
      features: [
        'Blocks or Helvetic Script: start with blocks, then write real code when you\'re ready.',
        'Helvetic Script 3D: make 3D games in the classic 2006 brick style.',
        'Physics, ragdolls, effects and online multiplayer.',
        'Save your game as a .sl2 file and play it in MX Launcher or SwiftNet.',
        'Publish to share your game on the Game Hub.'
      ],
      shots: [],
      open: '/lab/', more: '/bluepixel.html',
      note: 'Windows and Mac: BluePixel 2.0 coming soon.',
      whatsnew: 'Green Run button and square game screens.'
    },
    {
      id: 'swiss', kind: 'web', name: 'Swiss', category: 'Search', publisher: 'Connexion', version: 'Web', date: '2026',
      iconSvg: '<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#3f86c9"/><circle cx="28" cy="28" r="12" fill="none" stroke="#fff" stroke-width="5"/><path d="M37 37 L50 50" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>',
      color: '#3f86c9',
      tagline: 'A calm, simple search engine inside Stick Hubs.',
      desc: 'A calm, simple search engine right inside Stick Hubs, for everyone. Big clear text and no clutter. It has its own robot, SwissBot, that reads safe websites every day, plus quick answers for weather, maps, word meanings, books and sums.',
      features: ['Big clear text and no clutter.', 'SwissBot reads safe websites every day.', 'Quick answers for weather, maps, word meanings, books and sums.'],
      shots: [], open: '/swiss/'
    },
    {
      id: 'spelling-bee', kind: 'web', name: 'Spelling Bee', category: 'Education', publisher: 'Connexion', version: '1.0', isNew: true, date: '9 Dec 2026',
      iconSvg: '<svg viewBox="0 0 64 64">        <defs>          <radialGradient id="sbhx" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#fff7c4"/><stop offset=".6" stop-color="#ffd34d"/><stop offset="1" stop-color="#e09c00"/></radialGradient>          <linearGradient id="sbbd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#f0a800"/></linearGradient>          <linearGradient id="sbwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#bfe3ff" stop-opacity=".75"/></linearGradient>          <linearGradient id="sbsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>        </defs>        <path d="M32 3 L57 17.5 V46.5 L32 61 L7 46.5 V17.5 Z" fill="url(#sbhx)" stroke="#a87400" stroke-width="2.2" stroke-linejoin="round"/>        <path d="M32 6 L54 19 V28 C40 22 24 22 10 28 V19 Z" fill="url(#sbsh)"/>        <ellipse cx="24" cy="25" rx="8" ry="6" fill="url(#sbwg)" stroke="#5b8fc4" stroke-width="1.2" transform="rotate(-25 24 25)"/>        <ellipse cx="38" cy="23" rx="8" ry="6" fill="url(#sbwg)" stroke="#5b8fc4" stroke-width="1.2" transform="rotate(20 38 23)"/>        <ellipse cx="31" cy="37" rx="13" ry="10" fill="url(#sbbd)" stroke="#5a3a00" stroke-width="1.8"/>        <path d="M26 28.5 C24 33 24 41 26 45.5 M33 27.5 C31 32 31 42 33 47" stroke="#3a2600" stroke-width="3.4" fill="none" stroke-linecap="round"/>        <circle cx="43" cy="35" r="5.2" fill="#3a2600"/>        <circle cx="44.6" cy="33.6" r="1.4" fill="#fff"/>        <path d="M45 30 C47 25 50 24 51 24 M42 30 C43 25 45 23 46 23" stroke="#3a2600" stroke-width="1.4" fill="none" stroke-linecap="round"/>        <path d="M18 37 L14 38 L18 39.5 Z" fill="#3a2600"/>        <ellipse cx="29" cy="32" rx="7" ry="2.2" fill="#fff" opacity=".55"/>      </svg>',
      color: '#f4b400',
      tagline: 'Hear the word, spell it, and practise for your next spelling contest.',
      desc: 'Practise for a spelling bee like the real thing. Press the big yellow button to hear the word, then type how it is spelled. You can ask for the meaning, a sentence or the part of speech, just like at a real contest.',
      features: [
        'Practice: 10 words from Easy, Medium, Hard or Champion level.',
        'Contest: the words get harder and harder, and three mistakes means you are out. Win for +5 XP on Stick Hubs.',
        'My words: type or paste the word list from your school contest and practise it.',
        'Say it slowly, Meaning, Sentence and Part of speech buttons, with an American or British voice.',
        'Shows every mistake letter by letter, then lets you practise just your mistakes.',
        'Sound it out: write a word the way it sounds, like "seezer", and it finds the real word (Caesar) and shows the tricky letters.',
        'Read with me: tap any word to hear it, or hear it all while each word lights up. Words that might be spelled wrong get a wavy line.'
      ],
      shots: [], open: '/spelling-bee/',
      whatsnew: 'New: Sound it out and Read with me, for learning to write and read.'
    }
  ],
  games: [
    { id: 'stick-physics', name: 'Stick Physics', category: 'Ragdoll sandbox', cover: '/games/physics.jpg', zip: '/zips/Stick_Physics.zip',
      desc: 'A ragdoll sandbox like Melon Playground. Drop in stickmen, crates, melons, swords, cannons, bombs and TNT, then drag, throw, pin, slice and blow things up.' },
    { id: 'zombie-survival', name: 'Zombie Survival 2009', category: 'Survival', cover: '/games/zombie2009.jpg', zip: '/zips/Zombie_Survival_2009.zip', web: true,
      desc: 'Hold out against waves of zombies across 5 nights: the city, an old school, a dark forest, a shopping mall and a military base. Play alone or online with up to 10 friends.' },
    { id: 'age-of-war', name: 'Age of War Mobile', category: 'Strategy', cover: '/games/ageofwar.jpg', zip: '/zips/Age_of_War_Mobile.zip',
      desc: 'Train units through the Stone Age, Medieval and Modern ages, and call down a meteor.' }
  ]
};
