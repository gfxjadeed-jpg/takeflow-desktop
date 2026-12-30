/* TakeFlow Tv - تصميم وتطوير محمد قندقلي
   ═════════════════════════════════════════════════════════════════
   work.js — v2263 · يد لوحة After Effects على هذا الكمبيوتر (Node داخل الإضافة)
   ─────────────────────────────────────────────────────────────────
   صفحة TakeFlow لا تلمس الجهاز: تطلب أمراً باسمه من هذه اللائحة وحدها، وكلّ أمرٍ يحرس نفسه:
     ae      ما يقوله After Effects (takeflow.jsx): دورٌ واحد، أمرٌ بعد أمر، ولا نصّ برمجيّ يأتي من الصفحة
     shot    صورة الكومب: يكتبها After Effects في مجلّدنا المؤقّت وتُقرأ منه وتُمحى
     render  الرندر إلى قرص هذا الجهاز أوّلاً، ثمّ يُقرأ الملفّ: موجودٌ ومكتمل وبمدّته
     place   نسخٌ إلى مجلّد الطلب باسمٍ مؤقّت (~) ثمّ اسمه حين يساوي حجمه حجم الأصل. لا يكتب فوق ملفٍّ أبداً
     pic     صورة المحرّر تُحفظ بجانب المشروع
     tool    v2416: أدوات المصمّم (jsx/tools.jsx): اسم أداةٍ من لائحتها وقِيَمها، وكلّها خطوة تراجعٍ واحدة
   لا يُمحى هنا إلّا ما كتبته هذه الدوالّ نفسها في مجلّدها المؤقّت.
   محرّك الإضافة قديم (Node 17 داخل After Effects 25): لا شيء أحدث منه، والمكتبات بأسمائها القديمة.
   ═════════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), F = fs.promises;
const MEDIA = /^(?:mov|mp4|mxf|avi|png|tif|tiff|tga|exr|jpg|jpeg)$/, KEY = /^[a-z0-9]{6,40}$/, BASE = /^[a-z0-9][a-z0-9_-]{2,150}$/i, DAY = 86400000;
const nap = ms => new Promise(r => setTimeout(r, ms));
const err = (code, why) => Object.assign(new Error(code), { tf: code, why: why || '' });
/* مسار ويندوز يُقرأ بقواعد ويندوز، ومسار الشبكة أيضاً */
const PX = p => (/^(?:[A-Za-z]:[\\/]|\\\\)/.test(p) ? path.win32 : path);
/* على الماك: \\\\server\\news\\… هو /Volumes/news/… حين يُفتح المجلّد المشترك. يُكتب هناك، ويبقى في الطلب كما يعرفه الجميع */
const UNC = /^\\\\[^\\/]+[\\/]([^\\/]+)([\\/].*)?$/, local = (p, mac) => { const m = mac && UNC.exec(p); return m ? '/Volumes/' + m[1] + (m[2] || '').replace(/\\/g, '/') : p; };
const absolute = p => typeof p === 'string' && p.length < 1000 && !/[\u0000-\u001f]/.test(p) && (/^(?:[A-Za-z]:[\\/]|\\\\[^\\/]+[\\/][^\\/]+)/.test(p) || (process.platform !== 'win32' && p.startsWith('/')));
const errOf = e => { const c = String((e && e.code) || ''); return e && e.tf ? e.tf : c === 'ENOSPC' ? 'full' : /^E(?:ACCES|PERM|ROFS)$/.test(c) ? 'denied' : /^E(?:BUSY|TXTBSY)$/.test(c) ? 'busy' : c === 'EEXIST' ? 'exists' : 'offline'; };
/* قرصٌ شبكيّ مقطوع قد يسكت دقائق: لا ننتظره أكثر من مهلته */
const within = (p, ms) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(err('offline')), ms); })]).finally(() => clearTimeout(t)); };
const stat = (p, ms) => within(F.stat(p), ms || 8000).catch(e => { if (e && (e.code === 'ENOENT' || e.code === 'ENOTDIR')) return null; throw e; });

/* مدّة ملفّ MOV أو MP4 من فهرسه (moov · mvhd). بلا فهرسٍ لم يكتمل الملفّ: After Effects يكتبه في الآخر ← الثواني، أو 0 */
async function filmLength(f) {
  const h = await F.open(f, 'r');
  try {
    const size = (await h.stat()).size, B = Buffer.alloc(32), at = async (p, n) => (await h.read(B, 0, n, p)).bytesRead === n;
    const box = async (from, to, name) => {
      for (let p = from, i = 0; p + 8 <= to && i < 4000; i++) {
        if (!(await at(p, 16)) && !(await at(p, 8))) return null;
        let n = B.readUInt32BE(0), head = 8; const t = B.toString('latin1', 4, 8);
        if (n === 1) { n = Number(B.readBigUInt64BE(8)); head = 16; } else if (n === 0) n = to - p;
        if (n < head || p + n > to) return null;
        if (t === name) return [p + head, p + n];
        p += n;
      }
      return null;
    };
    const moov = await box(0, size, 'moov'), m = moov && await box(moov[0], moov[1], 'mvhd'); if (!m || !(await at(m[0], 32))) return 0;
    const v1 = B[0] === 1, scale = B.readUInt32BE(v1 ? 20 : 12), dur = v1 ? Number(B.readBigUInt64BE(24)) : B.readUInt32BE(16); return scale ? dur / scale : 0;
  } finally { await h.close(); }
}
const wholePng = b => b.length > 24 && b.readUInt32BE(0) === 0x89504e47 && b.toString('latin1', b.length - 8, b.length - 4) === 'IEND';

/* تطبيق TakeFlow على الكمبيوتر نفسه (desktop/ae-set.js): سؤالٌ بسطرٍ وجوابٌ بسطر. مغلق؟ no_app، واللوحة تعمل بدونه */
const desk = (d, c, ms) => new Promise((ok, no) => {
  if (!d || !d.pipe || !d.key) return no(err('no_app')); let s = '', done = false; const k = require('net').connect(String(d.pipe)), end = (f, x) => { if (done) return; done = true; clearTimeout(t); k.destroy(); f(x); }, t = setTimeout(() => end(no, err('timeout')), ms || 4000);
  k.setEncoding('utf8'); k.on('connect', () => k.write(JSON.stringify({ k: d.key, c }) + '\n')); k.on('error', () => end(no, err('no_app'))); k.on('close', () => end(no, err('no_app')));
  k.on('data', x => { s += x; const i = s.indexOf('\n'); if (i < 0) return s.length > 4000 && end(no, err('bad')); let r = null; try { r = JSON.parse(s.slice(0, i)); } catch (e) {} if (r && r.data) end(ok, r.data); else end(no, err((r && r.error) || 'bad')); });
});

/* o: { mac على ماك · door() ← { pipe, key } · ev(script) ← نصّ · emit(ev, data) · dir مجلّد الإضافة · cache · docs · open(p) · reveal(p) · url(u) · pick(title, from) } */
function make(o) {
  const cache = o.cache, renders = path.join(cache, 'renders'), shots = path.join(cache, 'shots');
  let line = Promise.resolve(), queued = 0, busyAt = 0, rendering = false, last = '', lastState = '', lastComp = 0, stateAt = 0, rev = '', timer = 0;

  /* ═══ الكلام مع After Effects: أمرٌ باسمه وقيمُه، والأحرف العربيّة برموزها (يقرؤها خطأً كما هي) ═══ */
  const lit = v => JSON.stringify(v === undefined ? null : v).replace(/[\u007f-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  const ask = (cmd, arg) => o.ev(`(typeof TakeFlowAE === 'undefined') ? '{"ok":false,"error":"no_jsx"}' : TakeFlowAE.run(${lit(cmd)}, ${lit(arg || {})})`);
  const askTool = (t, arg) => o.ev(`(typeof TakeFlowTools === 'undefined') ? '{"ok":false,"error":"no_jsx"}' : TakeFlowTools.run(${lit(t)}, ${lit(arg || {})})`);
  const load = f => o.ev(`$.evalFile(new File(${lit(path.join(o.dir, 'jsx', f).replace(/\\/g, '/'))}))`);
  function ae(cmd, arg, tool) {
    queued++; const run = async () => {
      busyAt = Date.now();
      try {
        const say = tool ? askTool : ask; let s = String(await say(cmd, arg)); if (/no_jsx/.test(s)) { await load('takeflow.jsx'); if (tool) await load('tools.jsx'); s = String(await say(cmd, arg)); }
        let r = null; try { r = JSON.parse(s); } catch (e) {} if (!r) throw err('ae', s.slice(0, 200)); if (!r.ok) throw err(String(r.error || 'ae'), r.why); return r.data;
      } finally { busyAt = 0; queued--; }
    };
    const p = line.then(run, run); line = p.catch(() => {}); return p;
  }

  /* ═══ ما يفعله الآن: سطرٌ كلّ ثانيةٍ ونصف. تغيّر؟ فهو يعمل (لمسة). وتغيّر الكومب أو المشروع؟ تُقرأ الحال ═══ */
  async function state() { const s = await ae('state', { last: lastComp }); stateAt = Date.now(); if (s && s.open) lastComp = s.open.id; const k = JSON.stringify(s); if (k !== lastState) { lastState = k; o.emit('comp', s); } return s; }
  async function look() {
    if (queued) { if (busyAt && Date.now() - busyAt > 20000 && !rendering) o.emit('busy', { ms: Date.now() - busyAt }); return; }
    let s; try { s = String(await ae('peek')); } catch (e) { return; }
    const [r, id, , name] = s.split('|'); if (s !== last) { if (last) o.emit('touch'); last = s; }
    const k = (Number(id) || lastComp) + '|' + name; if (k !== rev || (r !== look.r && Date.now() - stateAt > 6000)) { rev = k; look.r = r; try { await state(); } catch (e) {} }
  }

  /* ═══ الصورة: After Effects يكتبها على مهله ═══ */
  async function shot(a) {
    await F.mkdir(shots, { recursive: true }); const f = path.join(shots, 'c' + (Number(a.id) || 0) + '-' + Date.now().toString(36) + '.png');
    try {
      const r = await ae('shot', { id: a.id, t: a.t, file: f.replace(/\\/g, '/') });
      for (let i = 0; i < 60; i++) { await nap(150); const b = await F.readFile(f).catch(() => null); if (b && wholePng(b)) return { src: 'data:image/png;base64,' + b.toString('base64'), t: r.t }; }
      throw err('no_shot');
    } finally { F.unlink(f).catch(() => {}); }
  }

  /* ═══ الرندر إلى قرص الجهاز، ثمّ قراءة ما خرج منه ═══ */
  const made = async d => { const L = []; for (const n of await F.readdir(d).catch(() => [])) if (MEDIA.test(path.extname(n).slice(1).toLowerCase())) L.push(n); return L.sort(); };
  async function weigh(d, q) {
    const L = await made(d); if (!L.length) throw err('no_file'); let z = 0; const S = []; for (const n of L) { const s = (await F.stat(path.join(d, n))).size; if (!s) throw err('empty'); z += s; S.push([n, s]); }
    if (!q) S.sort((a, b) => b[1] - a[1]); const x = path.extname(S[0][0]).slice(1).toLowerCase(); return { q, x, n: q ? L.length : 1, z: q ? z : S[0][1], files: q ? L : [S[0][0]] };
  }
  async function read(d, q) {
    let w = await weigh(d, q), same = 0; for (let i = 0; i < 200 && same < 2; i++) { await nap(250); const v = await weigh(d, q); same = v.z === w.z && v.n === w.n ? same + 1 : 0; w = v; }
    if (!q && /^(?:mov|mp4)$/.test(w.x)) { w.d = Math.round((await filmLength(path.join(d, w.files[0]))) * 1000) / 1000; if (!w.d) throw err('cut'); } return w;
  }
  async function render(a) {
    if (!KEY.test(a.key) || !MEDIA.test(a.x)) throw err('bad'); if (rendering) throw err('busy'); const d = path.join(renders, a.key);
    await F.rm(d, { recursive: true, force: true }); await F.mkdir(d, { recursive: true }); rendering = true;
    const t = setInterval(async () => { const L = await made(d); let z = 0; if (!a.q && L[0]) z = (await F.stat(path.join(d, L[0])).catch(() => ({ size: 0 }))).size; o.emit('prog', { key: a.key, at: 'render', n: a.q ? L.length : 0, z }); o.emit('touch'); }, 700);
    try {
      const r = await ae('render', { id: a.id, tpl: a.tpl, wa: !!a.wa, file: path.join(d, a.q ? 'f_[#####].' + a.x : 'film.' + a.x).replace(/\\/g, '/') });
      if (r.st !== 'done') throw err(r.st === 'stopped' ? 'stopped' : 'render', r.err); const w = await read(d, !!a.q); return { x: w.x, q: w.q, n: w.n, z: w.z, d: w.d || 0, want: r.d };
    } catch (e) { await F.rm(d, { recursive: true, force: true }).catch(() => {}); throw e; } finally { clearInterval(t); rendering = false; }
  }

  /* ═══ إلى مجلّد الطلب ═══ */
  async function copy(from, to, tick) {
    let done = 0, seen = Date.now(); const R = fs.createReadStream(from, { highWaterMark: 1 << 20 }), W = fs.createWriteStream(to, { flags: 'wx' }), t = setInterval(() => { if (Date.now() - seen > 60000) { R.destroy(err('offline')); W.destroy(err('offline')); } }, 5000);
    try { await new Promise((ok, no) => { R.on('data', b => { done += b.length; seen = Date.now(); if (tick) tick(done); }); R.on('error', no); W.on('error', no); W.on('close', () => ok()); R.pipe(W); }); } finally { clearInterval(t); R.destroy(); W.destroy(); }
    const [a, b] = [await F.stat(from), await stat(to)]; if (!b || a.size !== b.size) throw err('offline');
  }
  /* النسخة التالية إن كان الاسم مأخوذاً، بأيّ امتداد: …_v1 ثمّ …_v2 */
  async function free(X, dir, base) {
    const L = new Set((await within(F.readdir(dir), 12000)).map(n => (MEDIA.test(X.extname(n).slice(1).toLowerCase()) ? n.slice(0, -X.extname(n).length) : n).toLowerCase())); let b = base;
    for (let i = 0; i < 200 && L.has(b.toLowerCase()); i++) b = /_v\d+(?=_|$)/i.test(b) ? b.replace(/_v(\d+)(?=_|$)/i, (_, v) => '_v' + (Number(v) + 1)) : b + '_v2'; return b;
  }
  /* لا مجلّد: أقُطع القرص أم لم يعد المجلّد هناك؟ المجلّد الرئيسيّ غائبٌ (أو القرص نفسه على الماك) ← مقطوع، والملفّ ينتظره. وإلّا فقد نُقل أو حُذف */
  async function gone(X, dir, root) {
    const top = [absolute(root) ? local(root, o.mac) : '', (/^\/Volumes\/[^/]+/.exec(dir) || [''])[0]].filter(Boolean); for (const t of top) if (!(await stat(t, 12000))) return 'offline';
    for (let p = X.dirname(dir), i = 0; i < 20 && p !== X.dirname(p); i++) { p = X.dirname(p); if (await stat(p, 12000)) return 'no_dir'; } return 'offline';
  }
  /* المجلّد نفسه، أو ما يسبقه إن كان موجوداً: لا نبني شجرةً في مكانٍ خطأ لأنّ القرص مقطوع */
  async function folder(X, dir, root) {
    const s = await stat(dir, 12000); if (s) { if (!s.isDirectory()) throw err('no_dir'); return; }
    if (!(await stat(X.dirname(dir), 12000))) throw err(await gone(X, dir, root));
    await within(F.mkdir(dir), 12000);
  }
  async function place(a) {
    if (!KEY.test(a.key) || !BASE.test(a.base) || !absolute(a.dir)) throw err('bad'); const dir0 = a.dir, back = p => (dir === dir0 ? p : PX(dir0).join(dir0, path.relative(dir, p).replace(/\//g, '\\'))), dir = local(a.dir, o.mac), from = path.join(renders, a.key), X = PX(dir), w = await weigh(from, !!a.q).catch(() => { throw err('lost'); }); await folder(X, dir, a.root);
    let said = 0; const tmp = X.join(dir, '~tf_' + a.key + (a.q ? '' : '.' + w.x)), say = n => { if (n >= w.z || Date.now() - said > 300) { said = Date.now(); o.emit('prog', { key: a.key, at: 'copy', n, z: w.z }); } }; await within(F.rm(tmp, { recursive: true, force: true }), 12000);
    try {
      let to;
      if (a.q) {
        await within(F.mkdir(tmp), 12000); const b = await free(X, dir, a.base), at = new Map(); let i = 0, sum = 0;
        const hand = async () => { while (i < w.files.length) { const k = i++; await copy(path.join(from, w.files[k]), X.join(tmp, b + '_' + String(k + 1).padStart(5, '0') + '.' + w.x), n => { sum += n - (at.get(k) || 0); at.set(k, n); say(sum); }); } };
        await Promise.all([hand(), hand(), hand(), hand()]);   /* أربعٌ معاً: الصورة صغيرة، والشبكة تنتظر بين صورةٍ وأخرى */
        const d = X.join(dir, b); if (await stat(d)) throw err('exists'); await within(F.rename(tmp, d), 15000); to = X.join(d, b + '_00001.' + w.x);
      } else { await copy(path.join(from, w.files[0]), tmp, say); to = X.join(dir, (await free(X, dir, a.base)) + '.' + w.x); await within(F.rename(tmp, to), 15000); }
      return { path: back(to), n: w.n, z: w.z };
    } catch (e) { await within(F.rm(tmp, { recursive: true, force: true }), 8000).catch(() => {}); throw e; }
  }
  /* ما سُلّم يُمحى من القرص، وما انتظر صاحبَه يبقى: لا يُمحى رندرٌ لم يصل */
  async function clean(a) {
    const keep = new Set((a.keep || []).map(String)); let n = 0;
    for (const k of await F.readdir(renders).catch(() => [])) { if (!KEY.test(k) || keep.has(k)) continue; const d = path.join(renders, k), s = await F.stat(d).catch(() => null); if (s && (a.key === k || (!a.key && Date.now() - s.mtimeMs > 3 * DAY))) { await F.rm(d, { recursive: true, force: true }).catch(() => {}); n++; } } return { n };
  }
  /* v2418 — قطعةٌ من ملفّ الرندر الذي كتبناه، لترسلها اللوحة عبر الإنترنت من البيت. لا مسار من الصفحة: مفتاح الرندر ومكان القطعة وحدهما */
  async function part(a) {
    if (!KEY.test(a.key)) throw err('bad'); const d = path.join(renders, a.key), w = await weigh(d, false), from = Math.floor(Number(a.from) || 0), to = Math.min(w.z, Math.floor(Number(a.to) || 0));
    if (from < 0 || to < from || to - from > 8 * 1048576) throw err('bad'); const h = await F.open(path.join(d, w.files[0]), 'r');
    try { const B = Buffer.alloc(to - from); let n = 0; while (n < B.length) { const r = await h.read(B, n, B.length - n, from + n); if (!r.bytesRead) throw err('cut'); n += r.bytesRead; } return { b: B.toString('base64'), z: w.z }; } finally { await h.close(); }
  }
  const kept = async a => { if (!KEY.test(a.key)) throw err('bad'); const w = await weigh(path.join(renders, a.key), !!a.q).catch(() => null); return { ok: !!w, x: w && w.x, n: w && w.n }; };

  /* ═══ صورة المحرّر: بجانب المشروع إن حُفظ، وإلّا في «المستندات»، مرّةً واحدة ═══ */
  async function pic(a) {
    const b = Buffer.from(String(a.b64 || ''), 'base64'), x = b.length > 12 && b.readUInt32BE(0) === 0x89504e47 ? 'png' : b[0] === 0xff && b[1] === 0xd8 ? 'jpg' : b.toString('latin1', 0, 4) === 'GIF8' ? 'gif' : /^(?:II\*\0|MM\0\*)/.test(b.toString('latin1', 0, 4)) ? 'tif' : ''; if (!x || b.length > 60e6) throw err('type');
    const s = await ae('state', { last: lastComp }), nm = v => String(v || '').replace(/[^A-Za-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60), home = s && s.proj && s.proj.p ? path.dirname(s.proj.p) : o.docs, dir = path.join(home, 'TakeFlow', nm(a.slug) || 'request'); await F.mkdir(dir, { recursive: true });
    let f = ''; for (let i = 1; i < 100 && !f; i++) { const y = path.join(dir, (nm(a.name) || 'picture') + (i > 1 ? '_' + i : '') + '.' + x), z = await stat(y); if (!z) { await F.writeFile(y, b, { flag: 'wx' }); f = y; } else if (z.size === b.length && (await F.readFile(y)).equals(b)) f = y; }
    return Object.assign({ path: f }, await ae('pic', { file: f.replace(/\\/g, '/'), n: String(a.title || '') }));
  }
  /* صورةٌ في مجلّد الطلب أصلاً: تدخل المشروع من مكانها بلا نسخةٍ ثانية */
  async function bring(a) {
    if (!absolute(a.p)) throw err('bad'); if (!/\.(?:png|jpe?g|gif|tiff?|psd|ai|eps)$/i.test(a.p)) throw err('type'); const f = local(a.p, o.mac), s = await stat(f, 12000); if (!s || !s.isFile()) throw err('gone');
    return ae('pic', { file: f.replace(/\\/g, '/'), n: String(a.title || '') });
  }

  /* إطارٌ من الكومب كما هو الآن، صورةً في مجلّد TakeFlow بجانب المشروع، ثمّ يُدلّ عليها */
  async function still(a) {
    const s = await ae('state', { last: lastComp }), home = s && s.proj && s.proj.p ? path.dirname(s.proj.p) : o.docs, dir = path.join(home, 'TakeFlow', 'stills'); await F.mkdir(dir, { recursive: true });
    const d = new Date(), two = n => String(n).padStart(2, '0'), f = path.join(dir, 'frame_' + String(d.getFullYear()).slice(2) + two(d.getMonth() + 1) + two(d.getDate()) + '_' + two(d.getHours()) + two(d.getMinutes()) + two(d.getSeconds()) + '.png');
    if (await stat(f)) throw err('exists'); await ae('still', { id: a.id, file: f.replace(/\\/g, '/') }, true);
    for (let i = 0; i < 60; i++) { await nap(150); const b = await F.readFile(f).catch(() => null); if (b && wholePng(b)) { o.reveal(f); return { p: f }; } }
    throw err('no_shot');
  }
  /* أداةٌ من لائحة tools.jsx. القِيَم تمرّ نصّاً مرمّزاً، والمسار لا تختاره الصفحة */
  async function tool(a) {
    const t = String(a.t || ''); if (!/^[a-z]{2,12}$/.test(t) || JSON.stringify(a).length > 20000) throw err('bad'); if (t === 'still') return still(a);
    const r = await ae(t, Object.assign({}, a, { file: undefined }), true); setTimeout(() => { state().catch(() => {}); }, 60); return r;
  }
  const only = cmd => async a => { const r = await ae(cmd, a); setTimeout(() => { state().catch(() => {}); }, 60); return r; };   /* تغيّر المشروع بيدنا: تُقرأ الحال فوراً */
  const C = {
    state: () => state(), look: a => ae('look', a), outs: a => ae('outs', a), make: only('make'), tie: only('tie'), untie: only('untie'), mark: only('mark'), show: only('show'),
    shot, render, place, part, clean, kept, pic, bring, tool,
    pick: async a => { const p = await o.pick(String(a.title || ''), absolute(a.from) ? local(a.from, o.mac) : ''); return { p: absolute(p) ? p : '' }; },
    /* أيُكتب فيه؟ ملفٌّ فارغ يُكتب ويُمحى. ومجلّدٌ لم يُنشأ بعد يُنشأ عند الحفظ إن كان ما فوقه موجوداً */
    can: async a => { if (!absolute(a.dir)) return { ok: false, e: 'no_dir' }; try { const d = local(a.dir, o.mac), X = PX(d), s = await stat(d, 12000); if (!s) { if (!(await stat(X.dirname(d), 12000))) throw err(await gone(X, d, a.root)); return { ok: true, made: true }; } const t = X.join(d, '~tf_try' + Date.now().toString(36)); await within(F.writeFile(t, ''), 12000); await within(F.unlink(t), 12000); return { ok: true }; } catch (e) { return { ok: false, e: errOf(e) }; } },
    /* المجلّد يُفتح، والملفّ يُدلّ عليه ولا يُشغَّل */
    open: async a => { if (!absolute(a.p)) throw err('bad_path'); const p = local(a.p, o.mac), s = await stat(p, 12000); if (!s) throw err('not_found'); (s.isDirectory() ? o.open : o.reveal)(p); return { ok: true, revealed: !s.isDirectory() }; },
    reveal: async a => { if (!absolute(a.p)) throw err('bad_path'); const p = local(a.p, o.mac); if (!(await stat(p, 12000))) throw err('not_found'); o.reveal(p); return { ok: true, revealed: true }; },
    has: async a => { if (!absolute(a.p)) throw err('bad_path'); const s = await stat(local(a.p, o.mac), 12000); return { ok: true, exists: !!s }; },
    url: async a => { if (!/^https?:\/\/[^\s"'<>]+$/i.test(String(a.url || ''))) throw err('bad'); o.url(a.url); return {}; }
  };
  ['idle', 'who', 'pass'].forEach(c => { C[c] = () => desk(o.door ? o.door() : null, c, c === 'pass' ? 18000 : 3500); });
  return {
    async call(cmd, arg) { if (!Object.prototype.hasOwnProperty.call(C, cmd)) return { error: 'no_cmd' }; try { return { data: await C[cmd](arg && typeof arg === 'object' ? arg : {}) }; } catch (e) { return { error: errOf(e), why: String((e && (e.why || e.message)) || '').slice(0, 300) }; } },
    info: () => ae('info').catch(() => ({ ver: '' })), watch() { if (!timer) { last = lastState = rev = ''; const go = async () => { try { await look(); } catch (e) {} timer = setTimeout(go, 1500); }; timer = setTimeout(go, 200); } }, stop() { clearTimeout(timer); timer = 0; }, cmds: Object.keys(C)
  };
}
const caches = () => (process.platform === 'win32' ? path.join(process.env.LOCALAPPDATA || os.tmpdir(), 'TakeFlow') : process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Caches', 'TakeFlow') : path.join(os.tmpdir(), 'TakeFlow'));
module.exports = { make, filmLength, caches, absolute, local };
