# Builds the Android MX Client page (assets/player.html) from the desktop MX Client player.
import pathlib
SRC = pathlib.Path('/home/claude/sl/mx-launcher/pages/player.html')
OUT = pathlib.Path(__file__).resolve().parents[1] / 'mx-launcher/app/src/main/assets/player.html'
s = SRC.read_text()
s = s.replace("window.GAME_FILE = 'mx://player/game/' +", "window.GAME_FILE = '/games/' +")
s = s.replace('mx://player/', '')
assert "'/games/'" in s
css = '''
/* ---------- MX Client for phones ---------- */
html, body { background: #000 !important; overscroll-behavior: none; touch-action: none; -webkit-user-select: none; user-select: none; }
#app { left: 0; top: 0; }
#mxbar { position: fixed; top: max(8px, env(safe-area-inset-top)); right: 8px; z-index: 20; display: flex; gap: 8px; }
#mxbar button { width: 42px; height: 42px; border-radius: 50%; border: 1px solid rgba(255,255,255,.35); color: #fff; font: 18px system-ui, sans-serif;
  background: rgba(40,0,0,.55); display: flex; align-items: center; justify-content: center; padding: 0; }
#mxbar button:active { background: rgba(200,50,44,.8); }
#mxpad { position: fixed; z-index: 15; pointer-events: none; }
#mxpad.off { display: none; }
.mx-dpad { position: absolute; width: 150px; height: 150px; pointer-events: auto; }
.mx-dpad button, .mx-keys button { position: absolute; border-radius: 12px; border: 1px solid rgba(255,255,255,.4); color: #fff; background: rgba(200,50,44,.38);
  font: 600 15px system-ui, sans-serif; display: flex; align-items: center; justify-content: center; padding: 0; touch-action: none; }
.mx-dpad button { width: 52px; height: 52px; }
.mx-dpad button.on, .mx-keys button.on { background: rgba(255,120,100,.85); }
.mx-dpad [data-k=ArrowUp] { left: 49px; top: 0; } .mx-dpad [data-k=ArrowDown] { left: 49px; bottom: 0; }
.mx-dpad [data-k=ArrowLeft] { left: 0; top: 49px; } .mx-dpad [data-k=ArrowRight] { right: 0; top: 49px; }
.mx-keys { position: absolute; width: 168px; height: 150px; pointer-events: auto; }
.mx-keys .big { width: 74px; height: 74px; border-radius: 50%; right: 0; bottom: 8px; font-size: 14px; }
.mx-keys .small { width: 40px; height: 36px; font-size: 14px; }
'''
s = s.replace('  </style>\n  <meta name="theme-color"', css + '  </style>\n  <meta name="theme-color"', 1)
ui = '''
<div id="mxbar"><button id="mxpadbtn" aria-label="Show or hide the buttons">🎮</button><button id="mxhome" aria-label="Back to my games">✕</button></div>
<div id="mxpad">
  <div class="mx-dpad"><button data-k="ArrowUp">▲</button><button data-k="ArrowLeft">◀</button><button data-k="ArrowRight">▶</button><button data-k="ArrowDown">▼</button></div>
  <div class="mx-keys"><button class="small" data-k="1" style="left:0;top:0">1</button><button class="small" data-k="2" style="left:44px;top:0">2</button><button class="small" data-k="3" style="left:88px;top:0">3</button><button class="small" data-k="f" style="left:132px;top:0">F</button>
    <button class="small" data-k="Enter" style="left:0;top:44px;width:84px">Enter</button><button class="big" data-k=" ">Jump</button></div>
</div>
<script>
(function () {
  var FILE = new URLSearchParams(location.search).get('file') || '';
  var KEY = 'mx-pad:' + FILE;
  var pad = document.getElementById('mxpad'), app = document.getElementById('app');
  var padOn = true; try { padOn = localStorage.getItem(KEY) !== '0'; } catch (e) {}
  pad.classList.toggle('off', !padOn);
  document.getElementById('mxhome').onclick = function () { if (window.MXApp) MXApp.home(); else history.back(); };
  document.getElementById('mxpadbtn').onclick = function () {
    padOn = !padOn; pad.classList.toggle('off', !padOn);
    try { localStorage.setItem(KEY, padOn ? '1' : '0'); } catch (e) {}
    layout();
  };
  // the game fills the phone: full width when upright, full height when sideways; the buttons go in the space left over
  function layout() {
    var W = (window.mxReady && mxReady.width) || 480, H = (window.mxReady && mxReady.height) || 360;
    var vw = window.innerWidth, vh = window.innerHeight, portrait = vh >= vw;
    var gw, gh, gx, gy, need = padOn ? 170 : 0;
    if (portrait) {
      gw = vw; gh = gw * H / W;
      if (gh > vh - need) { gh = Math.max(vh * 0.55, vh - need); gw = Math.min(vw, gh * W / H); gh = gw * H / W; }
      gx = (vw - gw) / 2; gy = Math.max(0, Math.min((vh - gh - need) / 2, 60));
    } else {
      gh = vh; gw = gh * W / H;
      if (gw > vw) { gw = vw; gh = gw * H / W; }
      gx = (vw - gw) / 2; gy = (vh - gh) / 2;
    }
    app.style.width = gw + 'px'; app.style.height = gh + 'px'; app.style.left = gx + 'px'; app.style.top = gy + 'px';
    pad.style.left = '0'; pad.style.top = '0'; pad.style.width = vw + 'px'; pad.style.height = vh + 'px';
    var d = pad.querySelector('.mx-dpad'), k = pad.querySelector('.mx-keys');
    if (portrait) {
      var by = Math.max(gy + gh + 10, vh - 165);
      d.style.left = '16px'; d.style.top = by + 'px'; k.style.right = '16px'; k.style.left = ''; k.style.top = by + 'px';
    } else {
      var side = gx;
      d.style.left = Math.max(10, (side - 150) / 2) + 'px'; d.style.top = (vh - 170) + 'px';
      k.style.left = ''; k.style.right = Math.max(10, (side - 168) / 2) + 'px'; k.style.top = (vh - 165) + 'px';
    }
    if (window.scaffolding && scaffolding.relayout) scaffolding.relayout();
  }
  window.addEventListener('resize', layout);
  var iv = setInterval(function () { if (window.mxReady) { clearInterval(iv); layout(); } }, 200);
  layout();
  // buttons press keys in the game; several fingers at once work
  function send(k, down) { try { vm.postIOData('keyboard', {key: k, isDown: down}); } catch (e) {} }
  pad.querySelectorAll('[data-k]').forEach(function (b) {
    var k = b.getAttribute('data-k');
    var on = function (e) { e.preventDefault(); b.classList.add('on'); send(k, true); if (navigator.vibrate) navigator.vibrate(8); };
    var off = function (e) { e.preventDefault(); if (!b.classList.contains('on')) return; b.classList.remove('on'); send(k, false); };
    b.addEventListener('pointerdown', function (e) { b.setPointerCapture(e.pointerId); on(e); });
    b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
  });
})();
</script>
'''
i = s.rindex('</body>')
s = s[:i] + ui + s[i:]
OUT.write_text(s)
print('ok', len(s))
