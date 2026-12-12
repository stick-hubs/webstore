/* Stick Hubs Web Store: pages are drawn from data.js; the address after # says which page. */
(function () {
  'use strict';
  var SERVER = 'https://stick-hubs-server.stickmanx2015.workers.dev';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var main = $('main');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var mb = function (n) { return Math.round(n / 1048576) + ' MB'; };
  var MY = (function () {
    var u = navigator.userAgent || '';
    if (/Android|iPhone|iPad|iPod/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'phone';
    if (/Windows/i.test(u)) return 'windows';
    if (/Mac OS X|Macintosh/i.test(u)) return 'mac';
    return '';
  })();
  // talk to the Stick Hubs server with your sign-in (Stick Hubs and the Web Store share it)
  function session() { try { return localStorage.getItem('stick-hubs-session'); } catch (e) { return null; } }
  function api(path, body) {
    var headers = { 'content-type': 'application/json' }, t = session();
    if (t) headers.authorization = 'Bearer ' + t;
    return fetch(SERVER + path, { method: 'POST', headers: headers, body: JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (b) {
        if (r.status === 401) { try { localStorage.removeItem('stick-hubs-session'); } catch (e) { /* ignore */ } }
        if (!r.ok) throw new Error(b.error || ('Error ' + r.status));
        return b;
      });
    });
  }

  // keep your Web Store look up to date (you buy and wear it in the Stick Hubs Catalog)
  if (session()) {
    fetch(SERVER + '/xp', { headers: { authorization: 'Bearer ' + session() } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (st) {
      if (!st || typeof st.xp !== 'number') return;
      try {
        var old = JSON.parse(localStorage.getItem('stick-hubs-xp') || '{}') || {};
        localStorage.setItem('stick-hubs-xp', JSON.stringify({ xp: st.xp, total: st.total, owned: st.owned, equipped: st.equipped, day: old.day || null }));
      } catch (e) { /* private mode */ }
      var it = st.equipped && st.equipped.storelook;
      if (it && st.owned.indexOf(it) >= 0) document.documentElement.setAttribute('data-look', it.replace('store-', ''));
      else document.documentElement.removeAttribute('data-look');
    }).catch(function () {});
  }
  var android = {};
  var items = STORE.items, games = STORE.games, community = null;
  var byId = function (id) { return items.filter(function (a) { return a.id === id; })[0]; };
  var gameById = function (id) { return games.filter(function (g) { return g.id === id; })[0]; };

  function icon(a, cls) {
    cls = cls || 'ic';
    if (a.iconSvg) return '<span class="' + cls + '">' + a.iconSvg + '</span>';
    return '<img class="' + cls + '" src="' + esc(a.icon) + '" alt="" loading="lazy">';
  }
  function tile(a) {
    return '<a class="tile" href="#/app/' + a.id + '">' + (a.isNew ? '<span class="badge">New</span>' : '') + icon(a) +
      '<b>' + esc(a.name) + '</b><span class="cat">' + esc(a.category) + '</span><span class="free">' + (a.kind === 'web' ? 'Free · opens in your browser' : 'Free') + '</span></a>';
  }
  function poster(g) {
    return '<a class="poster" href="#/game/' + g.id + '">' + (g.isNew ? '<span class="badge">New</span>' : '') + '<img src="' + esc(g.cover) + '" alt="" loading="lazy">' +
      '<div class="in"><b>' + esc(g.name) + '</b><span class="cat">' + esc(g.category) + ' · Free</span></div></a>';
  }
  function stars(n) { var f = Math.round(n || 0); return '<span class="stars">' + '★★★★★'.slice(0, f) + '<span style="color:#c9d6e6">' + '★★★★★'.slice(f) + '</span></span>'; }
  function ctile(c) {
    return '<a class="tile ctile" href="#/community/' + encodeURIComponent(c.id) + '"><img class="ic" src="' + esc(c.icon) + '" alt="" loading="lazy">' +
      '<b>' + esc(c.name) + '</b><span class="cat">by @' + esc(c.owner) + '</span>' +
      (c.votes ? '<span class="stars">' + '★★★★★'.slice(0, Math.round(c.stars)) + ' <span class="cat">(' + c.votes + ')</span></span>' : '') + '<span class="free">Free</span></a>';
  }
  function row(title, more, html) {
    return '<div class="row-head"><h2>' + title + '</h2>' + (more ? '<a href="' + more + '">See all ›</a>' : '') + '</div>' + html;
  }

  // ------------------------------------------------------------ pages
  var slides = [
    { tag: 'New app', title: 'MX Launcher', text: 'All your BluePixel games in one place, played in the Flash-style MX Client.', href: '#/app/mx-launcher',
      bg: 'linear-gradient(120deg, #3a0a0e, #8a1a1e 55%, #e0463c)', art: 'img/mx-launcher.png' },
    { tag: 'Web browser', title: 'SwiftNet', text: 'A fast browser made for Stick Hubs, with an offline game Arcade.', href: '#/app/swiftnet',
      bg: 'linear-gradient(120deg, #1c1f24, #9a3412 55%, #f97316)', art: '/downloads/swiftnet-icon.png?v=2' },
    { tag: 'Game', title: 'Zombie Survival 2009', text: 'Survive 5 nights of zombies, alone or online with up to 10 friends.', href: '#/game/zombie-survival',
      bg: 'url(/games/zombie2009.jpg) center/cover' },
    { tag: 'Game', title: 'Stick Physics', text: 'A ragdoll sandbox: drag, throw, slice and blow things up.', href: '#/game/stick-physics',
      bg: 'url(/games/physics.jpg) center/cover' },
  ];
  var heroTimer = null;
  function home() {
    var apps = items.filter(function (a) { return a.kind === 'app'; }), web = items.filter(function (a) { return a.kind === 'web'; });
    main.innerHTML =
      '<div class="hero">' + slides.map(function (s, i) {
        return '<a class="slide' + (i ? '' : ' on') + '" href="' + s.href + '" style="background:' + s.bg + '">' + (s.art ? '<img class="art" src="' + s.art + '" alt="">' : '') +
          '<div class="in"><span class="tag">' + s.tag + '</span><h1>' + s.title + '</h1><p>' + s.text + '</p><span class="btn">See more</span></div></a>';
      }).join('') + '<div class="dots">' + slides.map(function (s, i) { return '<button data-i="' + i + '"' + (i ? '' : ' class="on"') + ' aria-label="Slide ' + (i + 1) + '"></button>'; }).join('') + '</div></div>' +
      row('Apps from Helvetic Software', '#/apps', '<div class="tiles">' + apps.map(tile).join('') + '</div>') +
      row('Top free games', '#/games', '<div class="posters">' + games.slice(0, 5).map(poster).join('') + '</div>') +
      row('Open in your browser', '#/web', '<div class="tiles">' + web.map(tile).join('') + '</div>') +
      row('From the community', '#/community', '<div id="comm" class="tiles"><div class="empty">Loading…</div></div>');
    var at = 0, all = main.querySelectorAll('.slide'), dots = main.querySelectorAll('.dots button');
    var show = function (i) { at = (i + all.length) % all.length; all.forEach(function (s, j) { s.classList.toggle('on', j === at); }); dots.forEach(function (d, j) { d.classList.toggle('on', j === at); }); };
    dots.forEach(function (d) { d.addEventListener('click', function (e) { e.preventDefault(); show(+d.getAttribute('data-i')); restart(); }); });
    var restart = function () { clearInterval(heroTimer); heroTimer = setInterval(function () { show(at + 1); }, 6000); };
    restart();
    loadCommunity(function (list) {
      var box = $('#comm'); if (!box) return;
      box.innerHTML = list && list.length ? list.slice(0, 6).map(ctile).join('') : '<div class="empty">' + (list ? 'No community apps yet. ' : 'Community apps couldn\'t load right now. ') + '<a href="/store-submit.html">Put your app here</a></div>';
    });
  }
  function listPage(title, sub, html) {
    main.innerHTML = '<h1>' + title + '</h1><p class="sub">' + sub + '</p><div style="margin-top:16px">' + html + '</div>';
  }
  // Angles: the Web Store makes a one-time code, and the Angles app on your PC installs the app safely
  var ANGLES_APPS = ['gitflare', 'swiftnet', 'mx-launcher', 'helvetic', 'hvs-office', 'media-player', 'lock-in-prayer'];
  var ANGLES_API = 'https://stick-hubs-server.stickmanx2015.workers.dev/angles/code';
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-angles]'); if (!b) return;
    var box = b.nextElementSibling, id = b.getAttribute('data-angles');
    box.hidden = false; box.innerHTML = '<span class="sub">Making your code…</span>';
    fetch(ANGLES_API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ app: id }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'error'); return j; }); })
      .then(function (j) {
        box.innerHTML = '<div class="angles-code">' + esc(j.code) + '</div>' +
          '<div class="sub">Type this code in <b>Angles</b> on your PC. It works once and ends in 10 minutes.</div>' +
          '<div class="angles-line">Connect your Angles to Stick Hubs to download apps safely.</div>' +
          '<a class="btn light" href="angles://install/' + esc(id) + '">Open Angles</a> <a class="angles-get" href="#/app/angles">Don\'t have Angles? Get it here</a>';
      })
      .catch(function () { box.innerHTML = '<span class="sub">Couldn\'t make a code right now. Try again, or use Get for Windows.</span>'; });
  });
  function getButtons(a) {
    if (a.kind === 'web') {
      return '<a class="btn green big" href="' + esc(a.open) + '">Open</a>' + (a.more ? '<a class="btn light" href="' + esc(a.more) + '">Learn more</a>' : '');
    }
    var d = a.download, mac = { key: 'mac-arm64', label: 'Mac (Apple chip)' }, win = { key: 'windows', label: 'Windows' };
    var order = MY === 'mac' ? [mac, win] : [win, mac];
    var apk = android[a.id];
    order = order.filter(function (p) { return d[p.key]; });
    var btns = order.map(function (p, i) {
      return '<a class="btn ' + (i === 0 && MY !== 'phone' ? 'green big' : 'light') + '" href="download.html?app=' + d.app + '&file=' + p.key + '">Get for ' + p.label + ' <small>' + mb(d[p.key]) + '</small></a>';
    });
    if (apk) {
      var ab = '<a class="btn ' + (MY === 'phone' ? 'green big' : 'light') + '" href="downloads/android/' + apk.name + '" download>Get for Android <small>' + (apk.size / 1048576).toFixed(1) + ' MB</small></a>';
      if (MY === 'phone') btns.unshift(ab); else btns.push(ab);
    }
    if (d.windows && ANGLES_APPS.indexOf(d.app) >= 0) {
      btns.push('<button class="btn light angles-btn" type="button" data-angles="' + esc(d.app) + '">Install with Angles</button><div class="angles-box" hidden></div>');
    }
    return btns.join('') + '<span class="sub">' + (a.windowsOnly ? 'Windows only' : 'Mac (Intel): coming later') + '</span>';
  }
  function appPage(a) {
    if (!a) return notFound();
    document.title = a.name + ' · Stick Hubs Web Store';
    var help = a.kind === 'web' ? '' :
      '<div class="note"><b>Windows:</b> no install needed, just open it. If Windows says it protected your PC, click <b>More info</b>, then <b>Run anyway</b>.<br>' +
      (a.windowsOnly ? '' : '<b>Mac:</b> unzip, drag ' + esc(a.name) + ' to Applications, then right-click it and choose <b>Open</b> the first time.') + (a.note ? (a.windowsOnly ? '' : '<br>') + esc(a.note) : '') + '</div>' +
      (android[a.id] ? '<div class="note"><b>Android:</b> open the downloaded .apk. Your phone asks to allow installing apps from your browser: tap <b>Settings</b>, turn on <b>Allow</b>, then go back and tap <b>Install</b>. ' +
        'To update, remove the old version first.<br><b>Only download Helvetic Software apps here on Stick Hubs: this is the safe version.</b> Copies from other websites could be changed.' +
        '<br><small>SHA-256: ' + esc(android[a.id].sha256) + '</small></div>' : '');
    main.innerHTML = '<a class="back" href="#/">‹ Back</a><div class="app-top"><div class="card side-card">' + icon(a) + '<h1>' + esc(a.name) + '</h1>' +
      '<span class="pub">' + esc(a.publisher) + '</span><span class="sub">' + esc(a.category) + ' · Free</span>' +
      '<div class="gets">' + getButtons(a) + '</div>' + (a.kind === 'web' && a.note ? '<div class="note">' + esc(a.note) + '</div>' : help) + '</div>' +
      '<div>' + (a.shots && a.shots.length ? '<div class="card section" style="margin-top:0"><h2>Screenshots</h2><div class="shots">' + a.shots.map(function (s) { return '<a href="' + s + '" target="_blank"><img src="' + s + '" alt="Screenshot of ' + esc(a.name) + '"></a>'; }).join('') + '</div></div>' : '') +
      '<div class="card section"' + (a.shots && a.shots.length ? '' : ' style="margin-top:0"') + '><h2>Description</h2><p><b>' + esc(a.tagline) + '</b></p><p>' + esc(a.desc) + '</p>' +
      '<ul class="features">' + a.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
      (a.whatsnew ? '<div class="card section"><h2>What\'s new</h2><p>' + esc(a.whatsnew) + '</p></div>' : '') +
      '<div class="card section"><h2>Additional information</h2><div class="info">' +
      '<div><b>Published by</b>' + esc(a.publisher) + '</div><div><b>Version</b>' + esc(a.version) + '</div><div><b>Category</b>' + esc(a.category) + '</div>' +
      (a.download ? '<div><b>Works on</b>Windows 10 and 11 (64-bit)' + (a.windowsOnly ? '' : ', Mac with an Apple chip') + (android[a.id] ? ', Android 7 and newer' : '') + '</div><div><b>Size</b>Windows ' + mb(a.download.windows) + (a.download['mac-arm64'] ? ' · Mac ' + mb(a.download['mac-arm64']) : '') + '</div>' : '<div><b>Works on</b>Any modern web browser</div>') +
      '<div><b>Price</b>Free</div></div></div></div></div>';
  }
  function gamePage(g) {
    if (!g) return notFound();
    document.title = g.name + ' · Stick Hubs Web Store';
    var how = g.web ? 'Unzip it, then open <b>Zombie Survival 2009.html</b> in SwiftNet or your web browser.' :
      g.threeD ? 'A 3D game. Unzip it and open the .sl2 file in <a href="#/app/mx-launcher">MX Launcher</a>, or in <a href="/lab/">BluePixel</a>.' :
      'Unzip it and open the .sl2 file in <a href="#/app/mx-launcher">MX Launcher</a>, <a href="#/app/swiftnet">SwiftNet</a> or <a href="/lab/">BluePixel</a>. The zip has a guide inside.';
    main.innerHTML = '<a class="back" href="#/games">‹ Games</a><div class="app-top"><div class="card side-card"><img src="' + esc(g.cover) + '" alt="" style="border-radius:8px;aspect-ratio:1/1;object-fit:cover;width:100%">' +
      '<h1>' + esc(g.name) + '</h1><span class="pub">Helvetic Software · Stick Hubs</span><span class="sub">' + esc(g.category) + ' · Free</span>' +
      '<div class="gets"><a class="btn green big" href="' + esc(g.zip) + '" download>Download .zip</a></div><div class="note">' + how + '</div></div>' +
      '<div><div class="card section" style="margin-top:0"><h2>Description</h2><p>' + esc(g.desc) + '</p></div>' +
      '<div class="card section"><h2>More games</h2><div class="posters">' + games.filter(function (x) { return x !== g; }).slice(0, 4).map(poster).join('') + '</div></div></div></div>';
  }
  var PLAT = { web: 'Web', windows: 'Windows', mac: 'Mac', linux: 'Linux', android: 'Android', ios: 'iPhone/iPad' };
  function communityPage(id) {
    loadCommunity(function (list) {
      var c = (list || []).filter(function (x) { return String(x.id) === id; })[0];
      if (!c) return notFound();
      document.title = c.name + ' · Stick Hubs Web Store';
      var files = c.files || {}, btns = Object.keys(files).map(function (p, i) {
        var f = files[p];
        return '<a class="btn ' + (i ? 'light' : 'green big') + ' cget" href="' + esc(f.link || f.download) + '"' + (f.link ? ' target="_blank" rel="noopener nofollow"' : '') + '>' +
          (f.link ? 'Get it for ' : 'Download for ') + esc(PLAT[p] || p) + '</a>';
      }).join('') || (c.url ? '<a class="btn green big cget" href="' + esc(c.url) + '" target="_blank" rel="noopener nofollow">Get it</a>' : '');
      main.innerHTML = '<a class="back" href="#/community">‹ Community</a><div class="app-top"><div class="card side-card"><img class="ic" src="' + esc(c.icon) + '" alt="">' +
        '<h1>' + esc(c.name) + '</h1><a class="pub" href="/profile.html?u=' + encodeURIComponent(c.owner) + '">by @' + esc(c.owner) + '</a>' +
        '<span class="sub">' + esc((c.platforms || []).map(function (p) { return PLAT[p] || p; }).join(' · ')) + '</span><div class="gets">' + btns + '</div>' +
        '<div class="note">Made by @' + esc(c.owner) + ', not by Stick Hubs or Helvetic Software. The owner checked it, but ask a grown-up before you install programs.</div></div>' +
        '<div>' + (c.shots && c.shots.length ? '<div class="card section" style="margin-top:0"><h2>Screenshots</h2><div class="shots">' + c.shots.map(function (s) { return '<img src="' + esc(s) + '" alt="Screenshot">'; }).join('') + '</div></div>' : '') +
        '<div class="card section"' + (c.shots && c.shots.length ? '' : ' style="margin-top:0"') + '><h2>Description</h2>' + (c.tagline ? '<p><b>' + esc(c.tagline) + '</b></p>' : '') +
        '<p>' + esc(c.description).replace(/\n/g, '<br>') + '</p></div>' +
        '<div class="card section"><h2>Ratings</h2><p class="sub" id="avg">' + (c.votes ? stars(c.stars) + ' ' + (+c.stars).toFixed(1) + ' out of 5 · ' + c.votes + (c.votes === 1 ? ' rating' : ' ratings') : 'No ratings yet. Be the first!') + '</p>' +
        '<div class="rate" id="rate"><span>Rate it:</span>' + [1, 2, 3, 4, 5].map(function (n) { return '<button data-star="' + n + '" aria-label="' + n + ' stars">★</button>'; }).join('') + '<span class="sub" id="ratemsg"></span></div>' +
        (session() ? '' : '<p class="sub"><a href="/account.html">Sign in to Stick Hubs</a> to rate or report apps.</p>') +
        '<p style="margin-top:12px"><a href="#" id="report" class="reportlink">⚑ Report this app</a></p></div></div></div>';
      main.querySelector('#rate').addEventListener('click', function (e) {
        var b = e.target.closest('[data-star]'); if (!b) return;
        if (!session()) { $('#ratemsg').innerHTML = '<a href="/account.html">Sign in</a> to rate apps.'; return; }
        var n = +b.getAttribute('data-star');
        api('/store/rate', { id: c.id, stars: n }).then(function (r) {
          main.querySelectorAll('#rate [data-star]').forEach(function (x) { x.classList.toggle('on', +x.getAttribute('data-star') <= n); });
          $('#ratemsg').textContent = 'Thanks! You gave it ' + n + ' ★' + (r.stars ? ' · now ' + (+r.stars).toFixed(1) + ' ★' : '');
          community = null; // load fresh numbers next time
        }, function (err) { $('#ratemsg').textContent = err.message; });
      });
      main.querySelector('#report').addEventListener('click', function (e) {
        e.preventDefault();
        if (!session()) { alert('Sign in to Stick Hubs to report an app.'); return; }
        var why = prompt('What\'s wrong with this app? The owner of Stick Hubs will read it.');
        if (!why || !why.trim()) return;
        api('/store/report', { id: c.id, reason: why.trim() }).then(function (r) { alert(r.message || 'Thanks, the owner will check it.'); }, function (err) { alert(err.message); });
      });
      main.querySelectorAll('.cget').forEach(function (b) {
        b.addEventListener('click', function (e) {
          if (!confirm('This app is made by @' + c.owner + ', not by Stick Hubs or Helvetic Software. Only download things you trust, and ask a grown-up if you\'re not sure. Continue?')) e.preventDefault();
        });
      });
    });
  }
  function search(q) {
    var t = q.toLowerCase().trim();
    var hit = function (s) { return String(s || '').toLowerCase().indexOf(t) >= 0; };
    var a = items.filter(function (x) { return hit(x.name) || hit(x.category) || hit(x.tagline) || hit(x.desc); });
    var g = games.filter(function (x) { return hit(x.name) || hit(x.category) || hit(x.desc); });
    var c = (community || []).filter(function (x) { return hit(x.name) || hit(x.tagline) || hit(x.owner); });
    listPage('Results for "' + esc(q) + '"', (a.length + g.length + c.length) + ' found',
      (a.length ? row('Apps', '', '<div class="tiles">' + a.map(tile).join('') + '</div>') : '') +
      (g.length ? row('Games', '', '<div class="posters">' + g.map(poster).join('') + '</div>') : '') +
      (c.length ? row('Community', '', '<div class="tiles">' + c.map(ctile).join('') + '</div>') : '') +
      (a.length + g.length + c.length ? '' : '<div class="empty">Nothing found. Try another word.</div>'));
  }
  function notFound() { listPage('Not found', 'That isn\'t in the Web Store.', '<a class="btn" href="#/">Go to Home</a>'); }

  function loadCommunity(done) {
    if (community) return done(community);
    fetch(SERVER + '/store/apps').then(function (r) { return r.json(); }).then(function (r) {
      community = r && !r.off && r.apps ? r.apps : [];
      done(community);
    }).catch(function () { done(null); });
  }

  // ------------------------------------------------------------ router
  var OLD = { swiftnet: 1, 'hvs-office': 1, 'media-player': 1, 'lock-in-prayer': 1, 'mx-launcher': 1, bluepixel: 1, swiss: 1 };
  function route() {
    clearInterval(heroTimer);
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    if (OLD[h]) { location.replace('#/app/' + h); return; }
    if (h === 'community') h = 'community';
    var parts = h.split('/'), page = parts[0] || 'home';
    document.title = 'Web Store · Stick Hubs';
    document.querySelectorAll('.rail a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-page') === page || (page === 'app' && a.getAttribute('data-page') === 'apps') || (page === 'game' && a.getAttribute('data-page') === 'games')); });
    if (page === 'home') home();
    else if (page === 'apps') listPage('Apps', 'Free programs from Helvetic Software for Windows and Mac.', '<div class="tiles">' + items.filter(function (a) { return a.kind === 'app'; }).map(tile).join('') + '</div>');
    else if (page === 'games') listPage('Games', 'Free Stick Hubs games. Each one downloads as a .zip with a guide inside.', '<div class="posters">' + games.map(poster).join('') + '</div>');
    else if (page === 'web') listPage('Web apps', 'Nothing to download: these open right in your browser.', '<div class="tiles">' + items.filter(function (a) { return a.kind === 'web'; }).map(tile).join('') + '</div>');
    else if (page === 'community' && parts[1]) communityPage(parts.slice(1).join('/'));
    else if (page === 'community') {
      listPage('From the community', 'Apps made by people with a Stick Hubs account. The owner checks every app before it shows up here. <a href="/store-submit.html">Put your app here</a>', '<div id="comm" class="tiles"><div class="empty">Loading…</div></div>');
      loadCommunity(function (list) { var box = $('#comm'); if (box) box.innerHTML = list && list.length ? list.map(ctile).join('') : '<div class="empty">' + (list ? 'No community apps yet.' : 'Community apps couldn\'t load right now.') + '</div>'; });
    }
    else if (page === 'app') appPage(byId(parts[1]));
    else if (page === 'game') gamePage(gameById(parts[1]));
    else if (page === 'search') { $('#q').value = parts.slice(1).join('/'); loadCommunity(function () { search(parts.slice(1).join('/')); }); }
    else notFound();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  $('#searchform').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('#q').value.trim();
    if (q) location.hash = '#/search/' + encodeURIComponent(q);
  });
  // Android apps (.apk) built on GitHub, if there are any yet
  fetch('downloads/android/files.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
    .then(function (j) { android = j || {}; route(); });
})();
