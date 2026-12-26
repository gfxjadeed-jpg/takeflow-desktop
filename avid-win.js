/* TakeFlow Tv - تصميم وتطوير محمد قندقلي
   ═════════════════════════════════════════════════════════════════
   avid-win.js — 1.9.33 (v2267) · نافذة TakeFlow فوق Avid
   ─────────────────────────────────────────────────────────────────
   محمد: «بصير المونتاج بالافيد بيشوف الطلب وتحته المادة دغري بينزلها بسرعة».
   نافذةٌ صغيرة تفتح panel.html?for=avid من موقع المحطّة، وتبقى فوق Avid. ما فيها كلّه في الصفحة (js/tf-bench-av.js)، وهنا النافذة وحدها:
     open   تُفتح أو تعود إلى الواجهة، وعلى طلبٍ بعينه إن طُلب
     call   ما تطلبه الصفحة من الكمبيوتر، بأسمائه المعروفة وحدها (CMD). لا يجيب غير صفحة هذه النافذة، ومن موقع المحطّة
     say    ما يُقال للصفحة: win حال النافذة · open طلبٌ يُفتح · media المعاينة
   حجمها ومكانها كما تُركت، ولا تعود على شاشةٍ لم تعد موصولة. وهي صغيرة: سطرٌ واحد فوق Avid.
   لا يمرّ من هنا ختم الحساب ولا كلمة مرور: الدخول في الصفحة نفسها.
   ═════════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const SIZE = { w: 412, h: 900, minW: 360, minH: 480, mini: 84, miniW: 300, edge: 12, grip: 80 }, BG = '#1d1e21', RID = /^[0-9a-f-]{36}$/i;
const num = v => typeof v === 'number' && Number.isFinite(v);

/* أين تُفتح: مكانها المحفوظ إن بقي منه ما يُمسك على شاشةٍ موصولة، وإلّا يمين الشاشة الرئيسيّة */
function place(b, areas) {
  const A = areas.length ? areas : [{ x: 0, y: 0, width: 1440, height: 900 }], ok = b && [b.x, b.y, b.width, b.height].every(num);
  if (ok) {
    const w = Math.max(SIZE.minW, Math.round(b.width)), h = Math.max(SIZE.minH, Math.round(b.height)), on = A.find(a => b.y >= a.y - 4 && b.y < a.y + a.height - 40 && Math.min(b.x + w, a.x + a.width) - Math.max(b.x, a.x) >= SIZE.grip);
    if (on) return { x: Math.round(b.x), y: Math.max(on.y, Math.min(Math.round(b.y), on.y + on.height - Math.min(h, on.height))), width: Math.min(w, on.width), height: Math.min(h, on.height) };
  }
  const a = A[0], h = Math.min(SIZE.h, a.height - 2 * SIZE.edge); return { x: a.x + a.width - SIZE.w - SIZE.edge, y: a.y + Math.max(SIZE.edge, Math.round((a.height - h) / 2)), width: SIZE.w, height: h };
}

/* o: { BrowserWindow · areas() الشاشات، الرئيسيّة أوّلاً · store ملفّ ما يُحفظ · web webPreferences · icon · url() · isApp(u) · ext(u) خارج TakeFlow · menu(wc) · offline(u, code, desc) · ver · pc
       ask { idle, who, pass, open, reveal, files, view, drag, url } } */
function make(o) {
  let W = null, M = null, mini = false, todo = '', crash = [], hang = null;
  function mem() {
    if (M) return M; let x = {}; try { x = JSON.parse(fs.readFileSync(o.store, 'utf8')) || {}; } catch (e) {}
    M = { dev: /^[a-f0-9]{24}$/.test(x.dev) ? x.dev : crypto.randomBytes(12).toString('hex'), on: x.on === true, auto: x.auto === true, pin: x.pin !== false, b: x.b && typeof x.b === 'object' ? x.b : null }; if (x.dev !== M.dev) keep(); return M;
  }
  function keep() { try { fs.writeFileSync(o.store, JSON.stringify(M), { mode: 0o600 }); } catch (e) {} }
  const live = () => !!W && !W.isDestroyed(), say = (ev, data) => { if (live()) try { W.webContents.send('tf-host-ev', { ev, data }); } catch (e) {} }, state = () => ({ pin: mem().pin, mini });
  /* حجمها وهي كبيرة وحده يُحفظ، ومكانها دائماً */
  function saveB() { if (!live()) return; try { const b = W.getBounds(); mem().b = mini && M.b ? Object.assign({}, M.b, { x: b.x, y: b.y }) : b; keep(); } catch (e) {} }

  function open(rid, quiet) {
    const r = RID.test(String(rid || '')) ? String(rid) : '';
    if (live()) { if (W.isMinimized()) W.restore(); if (mini) setMini(false); W.show(); W.focus(); if (r) say('open', { rid: r }); return true; }
    const m = mem(), w = W = new o.BrowserWindow(Object.assign(place(m.b, o.areas()), { minWidth: SIZE.minW, minHeight: SIZE.minH, title: 'TakeFlow · Avid', icon: o.icon, backgroundColor: BG, show: false, frame: false, alwaysOnTop: m.pin, maximizable: false, fullscreenable: false, autoHideMenuBar: true,
      webPreferences: Object.assign({ preload: path.join(__dirname, 'preload-avid.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: true, backgroundThrottling: false }, o.web) }));
    mini = false; todo = r; crash = []; const wc = w.webContents, mine = () => W === w && !w.isDestroyed(), url = o.url();
    try { if (process.platform !== 'darwin') w.removeMenu(); } catch (e) {}   /* اختصارات قائمة البرنامج (إعادة التحميل والتكبير) لنافذته هو */
    onTop(m.pin); w.once('ready-to-show', () => { if (!mine()) return; if (quiet && typeof w.showInactive === 'function') w.showInactive(); else { w.show(); w.focus(); } });
    w.on('close', saveB); w.on('closed', () => { clearTimeout(hang); if (W === w) W = null; });
    /* هذه الصفحة وحدها هنا. طلبٌ في TakeFlow يُفتح في نافذته، وأيّ رابطٍ آخر في المتصفّح */
    const here = u => { try { return o.isApp(u) && new URL(u).pathname === '/panel.html'; } catch (e) { return false; } };
    wc.setWindowOpenHandler(({ url: u }) => { o.ask.url(u); return { action: 'deny' }; });
    ['will-navigate', 'will-redirect'].forEach(n => wc.on(n, (ev, u) => { if (!here(u)) { ev.preventDefault(); if (n === 'will-navigate') o.ask.url(u); } }));
    /* الموقع لا يجيب: صفحةٌ تقول ذلك وتعيد المحاولة وحدها */
    wc.on('did-fail-load', (ev, code, desc, u, isMain) => { if (isMain && code !== -3 && mine()) w.loadURL(o.offline(url, code, desc)); });
    /* تعطّلت الصفحة: تعود وحدها، ثلاث مرّاتٍ في خمس دقائق على الأكثر. وجمدت دقيقة: تُعاد */
    wc.on('render-process-gone', (ev, d) => { if (!d || d.reason === 'clean-exit' || !mine()) return; const t = Date.now(); crash = crash.filter(x => t - x < 300000).concat(t); if (crash.length <= 3) setTimeout(() => { if (mine()) w.loadURL(url); }, 1500); });
    w.on('unresponsive', () => { clearTimeout(hang); hang = setTimeout(() => { if (mine()) wc.reload(); }, 60000); }); w.on('responsive', () => clearTimeout(hang));
    if (o.menu) try { o.menu(wc); } catch (e) {} w.loadURL(url); return true;
  }
  function onTop(v) { if (!live()) return; try { W.setAlwaysOnTop(v, 'floating'); } catch (e) {} if (process.platform === 'darwin') try { W.setVisibleOnAllWorkspaces(v, { visibleOnFullScreen: true }); } catch (e) {} }
  /* صغيرة: ارتفاعها سطر، ومكانها كما هو. وحين تكبر لا ينزل آخرها تحت الشاشة */
  function setMini(on) {
    if (!live() || mini === on) return; if (on) { saveB(); mini = true; const b = W.getBounds(); W.setMinimumSize(SIZE.miniW, SIZE.mini); W.setBounds({ x: b.x, y: b.y, width: b.width, height: SIZE.mini }); W.setMaximumSize(4000, SIZE.mini); }
    else { const b = W.getBounds(), was = mem().b || {}; mini = false; W.setMaximumSize(0, 0); W.setBounds(place({ x: b.x, y: b.y, width: Math.max(b.width, SIZE.minW), height: was.height || SIZE.h }, o.areas())); W.setMinimumSize(SIZE.minW, SIZE.minH); }
    say('win', state());
  }

  const CMD = {
    hello: () => { setTimeout(() => { say('win', state()); if (todo) { say('open', { rid: todo }); todo = ''; } }, 0); return { app: 'Avid', ver: '', ext: '', dev: mem().dev, desk: o.ver, pc: o.pc, caps: { idle: true, open: true, url: true, pass: true, act: true, files: true, drag: true, view: true, win: true } }; },
    idle: () => o.ask.idle(), who: () => o.ask.who(), pass: () => o.ask.pass(), url: a => ({ ok: o.ask.url(a.url) }), open: a => o.ask.open(a.p), reveal: a => o.ask.reveal(a.p), files: async a => ({ files: await o.ask.files(a.p) }),
    view: a => o.ask.view(W.webContents, { path: a.p, proxy: a.proxy === true }), drag: a => ({ n: o.ask.drag(W.webContents, a.p) }),
    pin: a => { mem().pin = a.on === true; keep(); onTop(M.pin); return state(); }, mini: a => { setMini(a.on === true); return state(); }, close: () => { shut(); return {}; }, out: () => ({})
  };
  async function call(ev, cmd, arg) {
    if (!live() || !ev || ev.sender !== W.webContents) return { error: 'origin' }; const f = Object.prototype.hasOwnProperty.call(CMD, cmd) ? CMD[cmd] : null; if (!f) return { error: 'bad_cmd' };
    if (cmd !== 'close' && !(ev.senderFrame && o.isApp(ev.senderFrame.url))) return { error: 'origin' };   /* صفحة «لا اتّصال» تُغلق النافذة ولا شيء غيره */
    try { return (await f(arg && typeof arg === 'object' ? arg : {})) || {}; } catch (e) { return { error: String((e && e.code) || 'failed').slice(0, 40) }; }
  }
  function shut() { if (live()) W.close(); }
  /* من صفحة TakeFlow ومن الأيقونة بجانب الساعة: هل شغّلها الأدمن، وهل تُفتح مع تشغيل البرنامج على هذا الكمبيوتر */
  function set(k, v) { const m = mem(); if (m[k] === v) return false; m[k] = v; keep(); return true; }
  return { open, shut, call, say, set, state: () => ({ on: mem().on, auto: M.auto, open: live() }), wake: () => (mem().on && M.auto ? open('', true) : false), get win() { return W; } };
}
module.exports = { make, place, SIZE };
