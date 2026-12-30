/* TakeFlow Tv - تصميم وتطوير محمد قندقلي
   ═════════════════════════════════════════════════════════════════
   ae-set.js — 1.9.33 (v2264) · تطبيق الكمبيوتر يركّب لوحة After Effects ويحدّثها، ويكلّمها على الكمبيوتر نفسه
   ─────────────────────────────────────────────────────────────────
   محمد: «خلصها مرة واحدة… من أول مرة تشتغل»، و«كل واحد يحط الأكاونت اللي له».
     find   أيّ نسخةٍ من After Effects على هذا الكمبيوتر؟ من مجلّد البرامج، ثمّ من سجلّ Windows (قد يكون على قرصٍ آخر)
     set    ملفّات الإضافة إلى مجلّد إضافات Adobe لهذا المستخدم وحده. يُكتب ما تغيّر وحده، وملفّ التعريف آخراً:
            انقطع التركيب في وسطه؟ تبقى النسخة التي كانت تعمل، ويُعاد في المرّة القادمة
     drop   تُزال ملفّاتنا وحدها بأسمائها، ولا يُلمس ما ليس لنا. ومن أزالها بيده لا يعيدها التطبيق وحده
     door   بابٌ على هذا الكمبيوتر وحده (named pipe على Windows): منذ متى لم يُلمس، ومن المفتوح حسابه في TakeFlow، وتذكرة دخولٍ
            لمرّةٍ واحدة. يُسأل بمفتاحٍ مكتوبٍ في مجلّد الإضافة، ولا تمرّ فيه كلمة مرور ولا ختم الحساب
   After Effects لا يفتح إضافةً بلا توقيع إلّا بمفتاح PlayerDebugMode. يُكتب لهذا المستخدم وحده، وعلى الكمبيوتر الذي عليه After Effects وحده.
   ═════════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), net = require('net'), crypto = require('crypto');
const ID = 'tv.takeflow.ae', LIST = ['jsx/takeflow.jsx', 'jsx/tools.jsx', 'work.js', 'host.js', 'index.html', 'config.json', 'CSXS/manifest.xml'], KEYS = [11, 12, 13, 14], MIN = 25, ASKS = ['idle', 'who', 'pass'];
const F = fs.promises, fail = c => Object.assign(new Error(c), { code: c }), same = (a, b) => a.length === b.length && crypto.timingSafeEqual(a, b), sha = s => crypto.createHash('sha256').update(s).digest('hex');
const originOf = u => { try { const x = new URL(String(u || '')); return x.protocol === 'https:' || (x.protocol === 'http:' && /^(?:localhost|127\.0\.0\.1)$/.test(x.hostname)) ? x.origin : ''; } catch (e) { return ''; } };

/* o: { src مجلّد الإضافة داخل التطبيق · home · env · platform · ver نسخة التطبيق · store ملفّ ما يُحفظ · tmp · run(f, a) ← { code, out } · hears { idle, who, pass } } */
function make(o) {
  const win = o.platform === 'win32', mac = o.platform === 'darwin', P = win && !o.posix ? path.win32 : path, env = o.env || {};
  const base = win ? P.join(env.APPDATA || P.join(o.home, 'AppData', 'Roaming'), 'Adobe', 'CEP', 'extensions') : P.join(o.home, 'Library', 'Application Support', 'Adobe', 'CEP', 'extensions'), dir = P.join(base, ID);

  /* ═══ ما يُحفظ على الجهاز: اسمه في لائحة الإعدادات، ومفتاح الباب، وهل أزالها صاحبه بيده ═══ */
  let M = null;
  function mem() {
    if (M) return M; let x = {}; try { x = JSON.parse(fs.readFileSync(o.store, 'utf8')) || {}; } catch (e) {}
    M = { dev: /^[a-f0-9]{24}$/.test(x.dev) ? x.dev : crypto.randomBytes(12).toString('hex'), key: /^[a-f0-9]{64}$/.test(x.key) ? x.key : crypto.randomBytes(32).toString('hex'), off: x.off === true }; if (x.dev !== M.dev || x.key !== M.key) keep(); return M;
  }
  function keep() { try { fs.writeFileSync(o.store, JSON.stringify(M), { mode: 0o600 }); } catch (e) {} }

  /* ═══ أيّ After Effects هنا؟ ← [25, 26] بلا تكرار، والأقدم من ٢٠٢٥ معها ليُقال السبب ═══ */
  async function find() {
    const got = new Set(), add = y => { const n = +y > 2000 ? +y - 2000 : +y; if (n > 0 && n < 100) got.add(Math.floor(n)); };
    const from = win ? [...new Set([env.ProgramW6432, env.ProgramFiles].filter(Boolean))].map(x => P.join(x, 'Adobe')) : mac ? ['/Applications'] : (o.apps || []);
    for (const d of from) {
      let L = []; try { L = await F.readdir(d); } catch (e) {}
      for (const n of L) { const m = /^Adobe After Effects (?:CC )?(?:(\d{4})|\((Beta)\))$/i.exec(n); if (!m) continue; try { await F.access(win ? P.join(d, n, 'Support Files', 'AfterFX.exe') : P.join(d, n)); add(m[1] || MIN); } catch (e) {} }
    }
    if (win) { const r = await o.run('reg.exe', ['query', 'HKLM\\SOFTWARE\\Adobe\\After Effects', '/s', '/v', 'InstallPath']); let v = ''; for (const l of String((r && r.out) || '').split(/\r?\n/)) { const k = /\\After Effects\\(\d+)(?:\.\d+)?\s*$/i.exec(l), p = /InstallPath\s+REG_SZ\s+(.+?)\s*$/i.exec(l); if (k) v = k[1]; else if (p && v) { try { await F.access(P.join(p[1], 'AfterFX.exe')); add(v); } catch (e) {} } } }
    return [...got].sort((a, b) => a - b);
  }

  /* ═══ الملفّات كما يجب أن تكون: كما في التطبيق، ومعها عنوان المحطّة واسم الجهاز ومفتاح الباب ونسخة التطبيق الذي ركّبها ═══ */
  async function want(station) {
    const m = mem(), out = []; for (const n of LIST) {
      let b; try { b = await F.readFile(path.join(o.src, ...n.split('/'))); } catch (e) { throw fail('files'); }
      if (n === 'config.json') b = Buffer.from(JSON.stringify({ station, dev: m.dev, desk: o.ver, pipe: pipe(), key: m.key }));
      if (n === 'CSXS/manifest.xml') b = Buffer.from(b.toString('utf8').replace(/ExtensionBundleVersion="[\d.]+"/, `ExtensionBundleVersion="${o.ver}"`)); if (!b.length) throw fail('files'); out.push([n, b]);
    } return out;
  }
  const at = n => P.join(dir, ...n.split('/')), verIn = async () => { try { return (/ExtensionBundleVersion="([\d.]+)"/.exec(await F.readFile(at('CSXS/manifest.xml'), 'utf8')) || [])[1] || ''; } catch (e) { return ''; } };
  async function write(n, b) {   /* باسمٍ مؤقّت ثمّ اسمه: لا تقرأ اللوحة نصف ملفّ */
    const f = at(n), t = f + '.tf-new'; await F.mkdir(P.dirname(f), { recursive: true }); await F.writeFile(t, b, n === 'config.json' ? { mode: 0o600 } : {});
    for (let i = 0; ; i++) try { return await F.rename(t, f); } catch (e) { if (i >= 4) { await F.unlink(t).catch(() => {}); throw e; } await new Promise(r => setTimeout(r, 150 * (i + 1))); }   /* برنامج الحماية قد يمسك الملفّ لحظة */
  }
  /* مفتاح Adobe: يُقرأ أوّلاً، ولا يُكتب إلّا إن لم يكن */
  async function allow() {
    let ok = 0; for (const v of win || mac ? KEYS : []) {
      const k = win ? 'HKCU\\Software\\Adobe\\CSXS.' + v : 'com.adobe.CSXS.' + v, q = await o.run(win ? 'reg.exe' : 'defaults', win ? ['query', k, '/v', 'PlayerDebugMode'] : ['read', k, 'PlayerDebugMode']);
      if (win ? /PlayerDebugMode\s+REG_SZ\s+1\s*$/im.test(q.out) : q.out.trim() === '1') { ok++; continue; }
      const w = await o.run(win ? 'reg.exe' : 'defaults', win ? ['add', k, '/v', 'PlayerDebugMode', '/t', 'REG_SZ', '/d', '1', '/f'] : ['write', k, 'PlayerDebugMode', '1']); if (w.code === 0) ok++;
    } if ((win || mac) && ok < KEYS.length) throw fail('reg');
  }

  let line = Promise.resolve(); const one = f => { const p = line.then(f, f); line = p.catch(() => {}); return p; };   /* أمرٌ واحد في وقته */
  async function state() { const ae = await find(), ver = await verIn(), m = mem(); return { ok: true, ae, ver, set: !!ver, off: m.off, dev: m.dev, now: o.ver }; }
  /* hand: ضغطها بيده في الإعدادات (فيلغي «أزلتها بيدي») */
  const set = a => one(async () => {
    const station = originOf(a && a.station), m = mem(), had = await verIn(), ae = await find(), r = { ae, ver: had, set: !!had, dev: m.dev }; if (!station) return { ...r, ok: false, error: 'bad' };
    if (m.off && !(a && a.hand)) return { ...r, ok: false, error: 'removed' }; if (!ae.length) return { ...r, ok: false, error: 'none' }; if (ae[ae.length - 1] < MIN) return { ...r, ok: false, error: 'old' };
    try {
      const L = await want(station); let n = 0; for (const [f, b] of L) { let was = null; try { was = await F.readFile(at(f)); } catch (e) {} if (!was || !same(was, b)) { await write(f, b); n++; } }
      await allow(); if (m.off) { m.off = false; keep(); } listen(); return { ...r, ok: true, fresh: !had, n, ver: o.ver, set: true };
    } catch (e) { const c = /^(files|reg)$/.test(e.code) ? e.code : 'root'; return { ...r, ok: false, error: c, why: String(e.code || e.message || '').slice(0, 60) }; }
  });
  const drop = () => one(async () => {
    const m = mem(); m.off = true; keep(); shut(); let bad = ''; for (const n of LIST.slice().reverse()) try { await F.unlink(at(n)); } catch (e) { if (e.code !== 'ENOENT') bad = e.code; }
    for (const d of [at('CSXS'), at('jsx'), dir]) try { await F.rmdir(d); } catch (e) {}   /* فيه شيءٌ ليس لنا؟ يبقى المجلّد */
    return { ok: !bad, error: bad ? 'root' : '', why: bad, ver: await verIn() };
  });

  /* ═══ الباب ═══ */
  let srv = null; const pipe = () => { const n = 'takeflow-ae-' + sha(mem().dev + '|' + mem().key).slice(0, 20); return win && !o.posix ? '\\\\.\\pipe\\' + n : path.join(o.tmp, n + '.sock'); };
  function listen() {
    if (srv) return; const f = pipe(), S = srv = net.createServer(c => {
      let s = '', done = false; const end = x => { if (done) return; done = true; c.end(JSON.stringify(x) + '\n'); }; c.setTimeout(30000, () => c.destroy()); c.on('error', () => {}); c.setEncoding('utf8');
      c.on('data', async d => {
        if (done || s === null) return; s += d; if (s.length > 2000) return c.destroy(); const i = s.indexOf('\n'); if (i < 0) return; let q = null; try { q = JSON.parse(s.slice(0, i)); } catch (e) {} s = null;
        if (!q || typeof q.k !== 'string' || !same(Buffer.from(sha(q.k)), Buffer.from(sha(mem().key))) || !ASKS.includes(q.c)) return end({ error: 'no' });
        try { end({ data: await o.hears[q.c]() }); } catch (e) { end({ error: String((e && e.code) || 'failed').slice(0, 40) }); }
      });
    });
    S.on('error', () => { if (srv === S) srv = null; }); if (!win) try { fs.unlinkSync(f); } catch (e) {} S.listen(f); if (S.unref) S.unref();
  }
  function shut() { if (srv) try { srv.close(); } catch (e) {} srv = null; }
  /* من أوّل تشغيل التطبيق: الباب مفتوحٌ لمن رُكّبت عنده، قبل أن يدخل أحدٌ في TakeFlow */
  const wake = async () => { if (await verIn() && !mem().off) listen(); };
  return { find, state, set, drop, wake, shut, dir, pipe, open: () => !!srv };
}
module.exports = { make, originOf, LIST, ID, KEYS };
