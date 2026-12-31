/* TakeFlow Tv - تصميم وتطوير محمد قندقلي
   desktop/stlib.js (1.9.38 · v2434) — مجلد مكتبة المحطة على الشبكة: يقرأه كمبيوتر المحطة، ويضيف إليه ما أضافه الفريق، وينسخ منه نسخة ثانية.
   The station library folder: the station computer reads it, adds what the team added, and keeps a second copy.
   · test يفتح ويكتب؟ · pick اختر المجلد · mk مجلدات الأقسام · scan أسماء الصور وأحجامها · read صورة واحدة ببصمتها · put صورة جديدة · copy النسخة الثانية
   · لا يُمحى هنا ملف، ولا يُكتب فوق ملف: الاسم الموجود يأخذ رقما، وما تغير في المجلد تنقل نسخته القديمة إلى _old بتاريخ اليوم.
   · لا تُقرأ إلا صورة تحت أحد الأقسام، ولا يخرج مسار من المجلد. */
'use strict';
const fs = require('fs'), crypto = require('crypto');
const IMG = /\.(jpe?g|png|webp|gif|tiff?|heic|heif|bmp|avif)$/i, WEB = /\.(jpe?g|png|webp|gif|bmp|avif)$/i;
const BAD = /[\\/:*?"<>|\x00-\x1f]/, NAME = (n) => typeof n === 'string' && n.length > 0 && n.length <= 180 && !BAD.test(n) && !/^[.~]|[. ]$/.test(n);
const relOk = (r) => typeof r === 'string' && r.length <= 400 && r.split('/').length <= 8 && r.split('/').every(NAME);
const MAX = 60000, SEE = 100 * 1048576, OLD = '_old';

exports.make = function make(H) {   /* H: PX · within · errOf · stRoot · ffmpegPath · spawn · pick · test · land */
  const L = { busy: false }, C = { run: false, n: 0, all: 0, add: 0, old: 0, bad: 0, err: '', at: 0, root: '', to: '' };
  const pool = async (A, n, fn) => { let i = 0; await Promise.all(Array.from({ length: Math.min(n, A.length) }, async () => { while (i < A.length) { const k = i++; await fn(A[k], k); } })); };
  const at = (root, rel) => H.PX(root).join(root, ...rel.split('/'));
  const secs = (o) => (Array.isArray(o && o.dirs) ? o.dirs : []).map((d) => String(d || '')).filter((d, i, a) => NAME(d) && d !== OLD && a.indexOf(d) === i).slice(0, 40);
  const ls = (d) => H.within(fs.promises.readdir(d, { withFileTypes: true }), 20000);
  /* كل الصور تحت الأقسام: أربع درجات تكفي «قسم/شخص/سنة/مناسبة». مجلد داخلي لا يفتح يوقف القراءة: نصف قائمة تعني «اختفت صور» وهي لم تختف */
  async function walk(root, dirs) {
    if (!(await H.within(fs.promises.stat(root), 8000)).isDirectory()) throw Object.assign(new Error('dir'), { code: 'ENOTDIR' });
    const out = []; let more = false, q = [], none = [];
    for (const d of dirs) q.push([d, 1]);
    while (q.length) {
      const part = q.splice(0, 12), found = await Promise.all(part.map(async ([d, lv]) => { try { return [d, lv, await ls(at(root, d))]; } catch (e) { if (lv === 1 && e && e.code === 'ENOENT') { none.push(d); return [d, lv, []]; } throw e; } }));
      for (const [d, lv, E] of found) for (const e of E) {
        if (/^[.~]/.test(e.name) || !relOk(d + '/' + e.name)) continue;
        if (e.isFile()) { if (IMG.test(e.name)) { if (out.length >= MAX) more = true; else out.push([d + '/' + e.name, 0, 0]); } } else if (e.isDirectory() && lv < 5) q.push([d + '/' + e.name, lv + 1]);
      }
    }
    const lost = new Set(); let off = null;
    await pool(out, 16, async (r) => { if (off) return; try { const s = await H.within(fs.promises.stat(at(root, r[0])), 15000); r[1] = s.size; r[2] = Math.round(s.mtimeMs / 1000); if (!s.size) lost.add(r); } catch (e) { if (e && e.code === 'ENOENT') lost.add(r); else off = e; } });
    if (off) throw off;
    return { rows: out.filter((r) => !lost.has(r)), more, none };
  }
  const hashOf = (f) => new Promise((ok, no) => { const h = crypto.createHash('sha1'), s = fs.createReadStream(f, { highWaterMark: 1048576 }); let t = setTimeout(() => s.destroy(Object.assign(new Error('t'), { code: 'ETIMEOUT' })), 60000); s.on('data', (b) => { h.update(b); clearTimeout(t); t = setTimeout(() => s.destroy(Object.assign(new Error('t'), { code: 'ETIMEOUT' })), 60000); }); s.on('end', () => { clearTimeout(t); ok(h.digest('hex')); }); s.on('error', (e) => { clearTimeout(t); no(e); }); });
  /* نوع لا يفتحه المتصفح أو صورة كبيرة جدا: ffmpeg يعطي نسخة JPG تكفي للمصغرة */
  const viaFf = (f, w) => new Promise((ok) => { let p, B = [], z = 0, done = false; const end = (v) => { if (!done) { done = true; clearTimeout(t); ok(v); } }, t = setTimeout(() => { try { p.kill(); } catch (e) {} end(null); }, 30000);
    try { p = H.spawn(H.ffmpegPath(), ['-hide_banner', '-nostdin', '-loglevel', 'error', '-i', f, '-frames:v', '1', '-vf', "scale='min(" + w + ",iw)':-2", '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', w > 2000 ? '2' : '4', 'pipe:1'], { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { return end(null); }
    p.on('error', () => end(null)); p.stdout.on('data', (b) => { z += b.length; if (z < 40e6) B.push(b); }); p.on('close', (c) => end(c === 0 && z > 100 && z < 40e6 ? Buffer.concat(B) : null)); });
  async function read(root, rel, full) {
    const f = at(root, rel); try {
      const s = await H.within(fs.promises.stat(f), 10000); if (!s.isFile()) return { ok: false, error: 'not_found' };
      if (full && s.size > SEE) return { ok: false, error: 'big' };
      const web = WEB.test(rel) && s.size <= 40 * 1048576; let b = null, hash = '';
      if (WEB.test(rel) && (full || web)) { b = await H.within(fs.promises.readFile(f), 90000); hash = crypto.createHash('sha1').update(b).digest('hex'); } else { hash = await hashOf(f); b = await viaFf(f, full ? 4000 : 1600); }
      const z = await H.within(fs.promises.stat(f), 10000); if (z.size !== s.size || z.mtimeMs !== s.mtimeMs) return { ok: false, error: 'busy' };   /* تغير وهو يُقرأ */
      return { ok: true, hash, size: s.size, m: Math.round(s.mtimeMs / 1000), web: WEB.test(rel) && (full || web), b: b ? new Uint8Array(b) : null };
    } catch (e) { return { ok: false, error: H.errOf(e) }; }
  }
  /* ملف مؤقت بجانب مكانه، ثم يأخذ اسمه حين يكتمل. الاسم يُحجز فارغا أولا، فلا يُكتب فوق ملف أحد */
  async function put(root, dir, sub, name, b, hash) {
    const X = H.PX(root), d = sub ? X.join(root, dir, sub) : X.join(root, dir), part = X.join(d, '.tf-' + crypto.randomBytes(6).toString('hex') + '.part');
    const m = /^(.*?)(\.[A-Za-z0-9]{1,5})$/.exec(name), rel = (n) => [dir, sub, n].filter(Boolean).join('/');
    try {
      if (!(await H.within(fs.promises.stat(root), 8000)).isDirectory()) return { ok: false, error: 'not_dir' };
      await H.within(fs.promises.mkdir(d, { recursive: true }), 8000);
      if (crypto.createHash('sha1').update(b).digest('hex') !== hash) return { ok: false, error: 'cut' };
      await H.within(fs.promises.writeFile(part, b, { flag: 'wx' }), 120000);
      if ((await H.within(fs.promises.stat(part), 8000)).size !== b.length) throw Object.assign(new Error('size'), { code: 'ESIZE' });
      for (let i = 1; i < 500; i++) {
        const n = i === 1 ? name : m[1] + ' (' + i + ')' + m[2], f = X.join(d, n);
        try { await (await H.within(fs.promises.open(f, 'wx'), 8000)).close(); } catch (e) {
          if (!e || e.code !== 'EEXIST') throw e;
          const s = await H.within(fs.promises.stat(f), 8000); if (s.size === b.length && await hashOf(f) === hash) { await fs.promises.unlink(part).catch(() => {}); return { ok: true, rel: rel(n), name: n, m: Math.round(s.mtimeMs / 1000), was: true }; }   /* نزلت من قبل ولم يُعرف: هي نفسها */
          continue;
        }
        try { await H.within(fs.promises.rename(part, f), 15000); } catch (e) { await fs.promises.unlink(f).catch(() => {}); throw e; }
        const s = await H.within(fs.promises.stat(f), 8000); return { ok: true, rel: rel(n), name: n, m: Math.round(s.mtimeMs / 1000) };
      }
      throw Object.assign(new Error('names'), { code: 'EEXIST' });
    } catch (e) { await fs.promises.unlink(part).catch(() => {}); return { ok: false, error: e && (e.code === 'ENOSPC' || e.code === 'EDQUOT') ? 'no_space' : H.errOf(e) }; }
  }
  /* النسخة الثانية: الجديد والمتغير فقط. ما راح من المجلد يبقى هنا، وما تغير تبقى نسخته القديمة في _old/التاريخ */
  const inside = (a, b) => { const n = (v) => v.replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase() + '/'; return n(a).startsWith(n(b)) || n(b).startsWith(n(a)); };
  async function copy(root, to, dirs, day) {
    Object.assign(C, { run: true, n: 0, all: 0, add: 0, old: 0, bad: 0, err: '', root, to });
    try {
      if (!(await H.within(fs.promises.stat(to), 8000)).isDirectory()) throw Object.assign(new Error('dir'), { code: 'ENOTDIR' });
      const R = await walk(root, dirs), X = H.PX(to); C.all = R.rows.length; let stop = null;
      await pool(R.rows, 3, async ([rel, z, m]) => {
        if (stop) return; const f = at(root, rel), t = at(to, rel); let was = null;
        try { was = await H.within(fs.promises.stat(t), 15000); } catch (e) { if (!e || e.code !== 'ENOENT') { stop = e; return; } }
        if (was && was.size === z && Math.abs(was.mtimeMs / 1000 - m) <= 2) { C.n++; return; }
        const part = X.join(X.dirname(t), '.tf-' + crypto.randomBytes(6).toString('hex') + '.part');
        try {
          await H.within(fs.promises.mkdir(X.dirname(t), { recursive: true }), 8000); await H.within(fs.promises.copyFile(f, part), 180000);
          const s = await H.within(fs.promises.stat(part), 8000); if (s.size !== z) throw Object.assign(new Error('size'), { code: 'ESIZE' });
          await H.within(fs.promises.utimes(part, m, m), 8000);
          if (was) { let k = 0; for (;;) { const o = at(to, OLD + '/' + day + (k ? '-' + k : '') + '/' + rel); try { await fs.promises.access(o); if (++k > 50) throw Object.assign(new Error('old'), { code: 'EEXIST' }); } catch (e) { if (e && e.code === 'EEXIST') throw e; await H.within(fs.promises.mkdir(X.dirname(o), { recursive: true }), 8000); await H.within(fs.promises.rename(t, o), 15000); C.old++; break; } } }
          await H.within(fs.promises.rename(part, t), 15000); C.add++; C.n++;
        } catch (e) { await fs.promises.unlink(part).catch(() => {}); if (e && (e.code === 'ENOENT' || e.code === 'ESIZE')) C.bad++; else stop = e; }   /* راح أو يُكتب الآن: غدا */
      });
      if (stop) throw stop;
    } catch (e) { C.err = e && (e.code === 'ENOSPC' || e.code === 'EDQUOT') ? 'no_space' : e && e.code === 'ENOTDIR' ? 'not_dir' : H.errOf(e); }
    C.run = false; C.at = Date.now();
  }
  const say = () => ({ ok: true, run: C.run, n: C.n, all: C.all, add: C.add, old: C.old, bad: C.bad, err: C.err, at: C.at });
  return async function call(o) {
    const op = String((o && o.op) || '');
    if (op === 'pick') return H.pick();
    if (op === 'copyst') return say();
    const root = H.stRoot(o && o.root); if (!root) return { ok: false, error: 'bad_path' };
    if (op === 'test') return H.test(root);
    if (op === 'mk') { const made = []; try { if (!(await H.within(fs.promises.stat(root), 8000)).isDirectory()) return { ok: false, error: 'not_dir' }; for (const d of secs(o)) { const p = H.PX(root).join(root, d); try { await H.within(fs.promises.stat(p), 8000); } catch (e) { if (!e || e.code !== 'ENOENT') throw e; await H.within(fs.promises.mkdir(p), 8000); made.push(d); } } return { ok: true, made }; } catch (e) { return { ok: false, error: H.errOf(e), made }; } }
    if (op === 'scan') {
      if (L.busy) return { ok: false, error: 'busy' }; L.busy = true;
      try {
        const R = await walk(root, secs(o)), gen = crypto.createHash('sha1').update(R.rows.map((r) => r.join('|')).sort().join('\n')).digest('hex');
        return gen === String((o && o.gen) || '') ? { ok: true, same: true, gen, n: R.rows.length, none: R.none } : { ok: true, gen, n: R.rows.length, more: R.more, none: R.none, rows: R.rows };
      } catch (e) { return { ok: false, error: e && e.code === 'ENOTDIR' ? 'not_dir' : H.errOf(e) }; } finally { L.busy = false; }
    }
    if (op === 'read') { const rel = String(o.rel || ''); return relOk(rel) && IMG.test(rel) && secs(o).includes(rel.split('/')[0]) ? read(root, rel, o.full === true) : { ok: false, error: 'not_found' }; }
    if (op === 'put') {
      const dir = String(o.dir || ''), sub = String(o.sub || ''), name = String(o.name || ''), b = o.b ? Buffer.from(o.b) : null;
      if (!NAME(dir) || dir === OLD || (sub && !NAME(sub)) || !NAME(name) || !IMG.test(name) || !b || !b.length || b.length > SEE || !/^[0-9a-f]{40}$/.test(String(o.hash || ''))) return { ok: false, error: 'bad_name' };
      return put(root, dir, sub, name, b, String(o.hash));
    }
    if (op === 'copy') {
      const to = H.stRoot(o && o.to), day = String(o.day || ''); if (!to || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return { ok: false, error: 'bad_path' }; if (inside(root, to)) return { ok: false, error: 'same' };
      if (!C.run) copy(root, to, secs(o), day); return say();
    }
    return { ok: false, error: 'bad_op' };
  };
};
