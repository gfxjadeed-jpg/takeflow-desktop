// TakeFlow Tv - تصميم وتطوير محمد قندقلي
/* ═══════════════════════════════════════════════════════════════════
   inews.js — جسر iNews (الغلاف 1.9.6 · v752): عميل FTP صغير وقارئ NSML — بلا أيّ تبعيّة
   ─────────────────────────────────────────────────────────────────
   خادم iNews يعرض الرن داون عبر FTP: كلّ طابورٍ (queue) مجلّد، وكلّ قصّةٍ ملفٌّ باسم
   <المعرّف>:<الموقع>:<الموقع> ونصٌّ بصيغة NSML. هذا الملفّ يقرأ ولا يكتب:
     • connect(opts)   اتصالٌ واحد (USER · PASS · FEAT · TYPE I) — الوضع السلبيّ (PASV) وحده، ومهلٌ واضحة
     • parseList(text) سطور LIST ← قصص (المعرّف · الموقع · العنوان · العائمة) والطوابير الفرعيّة تُبلَّغ ولا تُقرأ
     • parseNsml(text) النصّ ← المعرّف والحقول والعداد وجسم النصّ وأسطر الإشارات
     • pollOnce(opts)  دورةٌ كاملة: اتصالٌ واحد، كلّ الطوابير، ثمّ QUIT — وتعيد لقطةً مرتّبةً بترتيب iNews
   الأمان: كلمة المرور لا تُسجَّل ولا تُعاد في أيّ رسالة · جسم القصّة لا يخرج من اللقطة (عدد الكلمات وحده) ·
   سقف ٢٠٠ قصّة لكلّ طابور و٤ ميغابايت لكلّ دورة · فشل قصّةٍ واحدة لا يُسقط الدورة.
   يعمل في Node 18 فما فوق بلا Electron — فيُفحص في tf-desk وtf-edge كما هو.
   ═══════════════════════════════════════════════════════════════════ */
'use strict';
const net = require('net');

const CONNECT_MS = 8000;
const CMD_MS = 15000;
const MAX_STORIES = 200;
const MAX_BYTES = 4 * 1048576;
const MAX_CUE_LINES = 40;
const FILE_RE = /[A-Z0-9]{8}:[A-Z0-9]{8}:[A-Z0-9]{8}/i;
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };

function err(code, msg) { const e = new Error(msg || code); e.code = code; return e; }

/* ── 1.9.25 (v1878) — ترميز النصّ: خوادم iNews القديمة ترسل العربيّة بـWindows-1256 لا بـUTF-8، فتصل حروفاً مكسورة.
   decodeText: ما كان UTF-8 صحيحاً يُقرأ كما هو، وما لم يكن يُقرأ بـWindows-1256 (الجدول هنا — بلا تبعيّة ولا ICU).
   enc: 'auto' (الافتراض) · 'utf8' · 'cp1256' — ويُعاد معه الترميز الذي استُعمل فيقوله الفحص. */
const CP1256 = [0x20AC, 0x067E, 0x201A, 0x0192, 0x201E, 0x2026, 0x2020, 0x2021, 0x02C6, 0x2030, 0x0679, 0x2039, 0x0152, 0x0686, 0x0698, 0x0688,
  0x06AF, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2013, 0x2014, 0x06A9, 0x2122, 0x0691, 0x203A, 0x0153, 0x200C, 0x200D, 0x06BA,
  0x00A0, 0x060C, 0x00A2, 0x00A3, 0x00A4, 0x00A5, 0x00A6, 0x00A7, 0x00A8, 0x00A9, 0x06BE, 0x00AB, 0x00AC, 0x00AD, 0x00AE, 0x00AF,
  0x00B0, 0x00B1, 0x00B2, 0x00B3, 0x00B4, 0x00B5, 0x00B6, 0x00B7, 0x00B8, 0x00B9, 0x061B, 0x00BB, 0x00BC, 0x00BD, 0x00BE, 0x061F,
  0x06C1, 0x0621, 0x0622, 0x0623, 0x0624, 0x0625, 0x0626, 0x0627, 0x0628, 0x0629, 0x062A, 0x062B, 0x062C, 0x062D, 0x062E, 0x062F,
  0x0630, 0x0631, 0x0632, 0x0633, 0x0634, 0x0635, 0x0636, 0x00D7, 0x0637, 0x0638, 0x0639, 0x063A, 0x0640, 0x0641, 0x0642, 0x0643,
  0x00E0, 0x0644, 0x00E2, 0x0645, 0x0646, 0x0647, 0x0648, 0x00E7, 0x00E8, 0x00E9, 0x00EA, 0x00EB, 0x0649, 0x064A, 0x00EE, 0x00EF,
  0x064B, 0x064C, 0x064D, 0x064E, 0x00F4, 0x064F, 0x0650, 0x00F7, 0x0651, 0x00F9, 0x0652, 0x00FB, 0x00FC, 0x200E, 0x200F, 0x06D2];
function isUtf8(buf) {
  const b = buf; let i = 0; const n = b.length;
  while (i < n) {
    const c = b[i];
    if (c < 0x80) { i++; continue; }
    let k = 0, min = 0;
    if (c >= 0xC2 && c <= 0xDF) { k = 1; min = 0x80; } else if (c >= 0xE0 && c <= 0xEF) { k = 2; min = 0x800; } else if (c >= 0xF0 && c <= 0xF4) { k = 3; min = 0x10000; } else return false;
    if (i + k >= n) return false;   /* الحرف مقطوعٌ في آخر الملفّ */
    let cp = c & (0x3F >> k);
    for (let j = 1; j <= k; j++) { const d = b[i + j]; if (d === undefined || (d & 0xC0) !== 0x80) return false; cp = (cp << 6) | (d & 0x3F); }
    if (cp < min || cp > 0x10FFFF || (cp >= 0xD800 && cp <= 0xDFFF)) return false;
    i += k + 1;
  }
  return true;
}
function cp1256(buf) { let s = ''; for (let i = 0; i < buf.length; i++) { const c = buf[i]; s += c < 0x80 ? String.fromCharCode(c) : String.fromCharCode(CP1256[c - 0x80]); } return s; }
function decodeText(buf, enc) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf || '');
  const e = enc === 'utf8' || enc === 'cp1256' ? enc : 'auto';
  if (e === 'utf8') return { text: b.toString('utf8'), enc: 'utf8' };
  if (e === 'cp1256') return { text: cp1256(b), enc: 'cp1256' };
  return isUtf8(b) ? { text: b.toString('utf8'), enc: 'utf8' } : { text: cp1256(b), enc: 'cp1256' };
}

/* ── النصّ ── */
/* page-number ← pageNumber · modify-date ← modifyDate · video-id ← videoId */
function camel(k) {
  return String(k || '').trim().toLowerCase().replace(/[^a-z0-9]+([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/[^a-z0-9]+$/g, '');
}
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
function unesc(s) {
  return String(s == null ? '' : s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    const low = e.toLowerCase();
    if (low[0] === '#') {
      const n = low[1] === 'x' ? parseInt(low.slice(2), 16) : parseInt(low.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
    }
    return Object.prototype.hasOwnProperty.call(ENT, low) ? ENT[low] : m;
  });
}
/* نزع الوسوم: نهاية الفقرة سطرٌ جديد، والباقي يُحذف */
function stripTags(s) {
  return String(s == null ? '' : s).replace(/<\/p\s*>|<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').replace(/\r/g, '');
}
function attrs(s) {
  const out = {}; const re = /([A-Za-z_][\w.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g; let m;
  while ((m = re.exec(String(s || '')))) out[m[1].toLowerCase()] = unesc(m[2] != null ? m[2] : m[3] != null ? m[3] : m[4]);
  return out;
}

/* ── LIST ── */
/* "Oct 24 10:05" (هذه السنة، أو الماضية إن وقع التاريخ في المستقبل) أو "Oct 24 2025" — وما لا يُقرأ null */
function parseListDate(line, now) {
  const m = / ([A-Za-z]{3,4})[ ]+([0-9]{1,2})[ ]+(?:([0-9]{4})|([0-9]{1,2}):([0-9]{2}))(?= )/.exec(line);
  if (!m) return null;
  const mo = MONTHS[m[1].toLowerCase()]; if (mo === undefined) return null;
  const d = new Date(now || Date.now());
  let t;
  if (m[3]) t = new Date(Number(m[3]), mo, Number(m[2]), 0, 0, 0, 0);
  else {
    t = new Date(d.getFullYear(), mo, Number(m[2]), Number(m[4]), Number(m[5]), 0, 0);
    if (t.getTime() > d.getTime() + 36e5) t.setFullYear(d.getFullYear() - 1);
  }
  const ms = t.getTime();
  return Number.isFinite(ms) ? ms : null;
}
/* سطور LIST ← مصفوفة قصص بترتيبها، وعليها خاصّيّة subQueues بأسماء الطوابير الفرعيّة (سطورٌ تبدأ بـd) */
function parseList(text, now) {
  const items = []; const subQueues = [];
  for (const raw of String(text || '').split(/\r?\n/)) {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) continue;
    const flags = (line.match(/^\S+/) || [''])[0];
    if (flags[0] === 'd') {
      const q = (line.match(/ ([^\s/]+)$/) || [])[1] || '';
      if (q) subQueues.push(q);
      continue;
    }
    const fm = FILE_RE.exec(line);
    if (!fm) continue;
    const file = fm[0].toUpperCase(); const parts = file.split(':');
    const storyName = line.slice(fm.index + fm[0].length).replace(/^\s+/, '');
    items.push({ file, identifier: parts[0], locator: parts[1] + ':' + parts[2], storyName, floated: flags[1] === 'f', modified: parseListDate(line, now), flags });
  }
  items.subQueues = subQueues;
  return items;
}

/* ── NSML ── */
/* <storyid> · <f id="…">نصّ</f> (مفاتيح camelCase) · <meta words rate> · <body> نصّاً بلا وسوم · <ae id><ap> أسطر الإشارات */
function parseNsml(text) {
  const s = String(text || '');
  const story = { id: '', fields: {}, meta: {}, body: '', cues: {} };
  const sid = /<storyid[^>]*>([\s\S]*?)<\/storyid>/i.exec(s); if (sid) story.id = unesc(stripTags(sid[1])).trim();
  const fre = /<f\s+([^>]*?)(\/>|>([\s\S]*?)<\/f\s*>)/gi; let m;
  while ((m = fre.exec(s))) {
    const a = attrs(m[1]); if (!a.id) continue;
    story.fields[camel(a.id)] = m[2] === '/>' ? '' : unesc(stripTags(m[3])).trim();
  }
  const meta = /<meta\s+([^>]*?)\/?>/i.exec(s);
  if (meta) { story.meta = attrs(meta[1]); if (story.meta.words !== undefined) story.meta.words = Number(story.meta.words) || 0; if (story.meta.rate !== undefined) story.meta.rate = Number(story.meta.rate) || 0; }
  const body = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(s);
  if (body) story.body = unesc(stripTags(body[1])).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  const are = /<ae\s+([^>]*)>([\s\S]*?)<\/ae\s*>/gi;
  while ((m = are.exec(s))) {
    const a = attrs(m[1]); const id = a.id != null ? String(a.id) : String(Object.keys(story.cues).length);
    const lines = []; const pre = /<ap[^>]*>([\s\S]*?)<\/ap\s*>/gi; let p;
    while ((p = pre.exec(m[2]))) { const ln = unesc(stripTags(p[1])).trim(); if (/^\]\]\s*S[\d.]+\b.*\[\[$/.test(ln)) continue; lines.push(ln); }
    story.cues[id] = lines;
  }
  return story;
}

/* ── FTP ── */
function parseHost(h, def) {
  const s = String(h || '').trim(); const m = /^(.+?)(?::(\d{1,5}))?$/.exec(s);
  if (!m) return null;
  const port = m[2] ? Number(m[2]) : (def || 21);
  if (!m[1] || !(port >= 1 && port <= 65535)) return null;
  return { host: m[1], port };
}
function withTimeout(p, ms, code) {
  let t; const to = new Promise((_, rej) => { t = setTimeout(() => rej(err(code || 'ETIMEOUT', 'timeout')), ms); });
  return Promise.race([p, to]).finally(() => clearTimeout(t));
}
function tcp(host, port, ms) {
  return new Promise((res, rej) => {
    let done = false; const s = net.createConnection({ host, port });
    const t = setTimeout(() => { if (done) return; done = true; s.destroy(); rej(err('ETIMEOUT', 'connect timeout ' + host + ':' + port)); }, ms);
    s.once('connect', () => { if (done) return; done = true; clearTimeout(t); res(s); });
    s.once('error', (e) => { if (done) return; done = true; clearTimeout(t); rej(err(e && e.code || 'ECONN', (e && e.message) || 'connect failed')); });
  });
}
/* قارئ الردود: السطر "NNN نصّ" ردٌّ كامل، و"NNN-" يبدأ ردّاً متعدّد الأسطر ينتهي بسطر "NNN " */
function replyReader(sock, cmdMs) {
  let buf = ''; const ready = []; const waiters = []; let cur = null; let closed = false; let closeErr = null;
  const push = (r) => { const w = waiters.shift(); if (w) w.res(r); else ready.push(r); };
  const fail = (e) => { closed = true; closeErr = e; while (waiters.length) waiters.shift().rej(e); };
  sock.setEncoding('latin1');
  sock.on('data', (d) => {
    buf += d; if (buf.length > 1048576) buf = buf.slice(-65536);
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).replace(/\r$/, ''); buf = buf.slice(i + 1);
      const m = /^(\d{3})([ -])(.*)$/.exec(line);
      if (!cur) {
        if (!m) continue;
        if (m[2] === '-') cur = { code: Number(m[1]), lines: [m[3]] };
        else push({ code: Number(m[1]), text: m[3], lines: [m[3]] });
      } else {
        if (m && Number(m[1]) === cur.code && m[2] === ' ') { cur.lines.push(m[3]); push({ code: cur.code, text: cur.lines[0], lines: cur.lines }); cur = null; }
        else cur.lines.push(line);
      }
    }
  });
  sock.on('error', (e) => fail(err((e && e.code) || 'ECONN', (e && e.message) || 'control error')));
  sock.on('close', () => fail(err('ECLOSED', 'control connection closed')));
  return {
    next(ms) {
      if (ready.length) return Promise.resolve(ready.shift());
      if (closed) return Promise.reject(closeErr);
      let w; const p = new Promise((res, rej) => { w = { res, rej }; waiters.push(w); });
      return withTimeout(p, ms || cmdMs).catch((e) => { const k = waiters.indexOf(w); if (k >= 0) waiters.splice(k, 1); throw e; });
    },
  };
}
function readAll(sock, ms, cap) {
  return new Promise((res, rej) => {
    const chunks = []; let n = 0, done = false;
    const t = setTimeout(() => { if (done) return; done = true; sock.destroy(); rej(err('ETIMEOUT', 'data timeout')); }, ms);
    sock.on('data', (d) => { if (done) return; n += d.length; if (n > cap) { done = true; clearTimeout(t); sock.destroy(); rej(err('ETOOBIG', 'transfer above the cap')); return; } chunks.push(d); });
    sock.on('error', (e) => { if (done) return; done = true; clearTimeout(t); rej(err((e && e.code) || 'ECONN', (e && e.message) || 'data error')); });
    sock.on('close', () => { if (done) return; done = true; clearTimeout(t); res(Buffer.concat(chunks)); });
  });
}
/* FTP على خادمٍ واحد — opts: { host, port, user, password, connectMs, cmdMs, log } */
async function connectOne(o) {
  const connectMs = o.connectMs || CONNECT_MS, cmdMs = o.cmdMs || CMD_MS;
  const log = typeof o.log === 'function' ? o.log : null;
  const sock = await tcp(o.host, o.port, connectMs);
  sock.setNoDelay(true);
  const rd = replyReader(sock, cmdMs);
  let alive = true; sock.on('close', () => { alive = false; });
  const send = async (cmd, ms) => {
    if (!alive) throw err('ECLOSED', 'control connection closed');
    const safe = /^PASS\b/i.test(cmd) ? 'PASS ****' : cmd;   /* كلمة المرور لا تُسجَّل أبداً */
    if (log) log('> ' + safe);
    sock.write(cmd + '\r\n');
    const r = await rd.next(ms);
    if (log) log('< ' + r.code + ' ' + r.text);
    return r;
  };
  const expect = (r, codes, what) => { if (!codes.includes(r.code)) throw err('E' + r.code, (what || 'ftp') + ': ' + r.code + ' ' + String(r.text || '').slice(0, 160)); return r; };
  const client = {
    host: o.host + ':' + o.port,
    destroy() { alive = false; try { sock.destroy(); } catch (e) {} },
    async login(user, password) {
      const u = await send('USER ' + user); if (u.code === 230) return;
      expect(u, [331, 332], 'USER');
      expect(await send('PASS ' + password), [230, 202], 'PASS');
    },
    async feat() { await send('FEAT'); },   /* أيّ ردٍّ مقبول: ٢١١ بقائمةٍ متعدّدة الأسطر أو ٥٠٠/٥٠٢ */
    async binary() { expect(await send('TYPE I'), [200], 'TYPE'); },
    async cwd(dir) { expect(await send('CWD ' + dir), [250], 'CWD'); },
    async pasv() {
      const r = expect(await send('PASV'), [227], 'PASV');
      const m = /(\d{1,3}),(\d{1,3}),(\d{1,3}),(\d{1,3}),(\d{1,3}),(\d{1,3})/.exec(r.text || '');
      if (!m) throw err('EPASV', 'PASV: unreadable reply');
      let host = m.slice(1, 5).join('.'); const port = Number(m[5]) * 256 + Number(m[6]);
      if (host === '0.0.0.0') host = sock.remoteAddress || o.host;
      return tcp(host, port, connectMs);
    },
    /* نقلٌ واحد: فتح قناة البيانات ثمّ الأمر، ١٥٠ أو ١٢٥، البيانات حتّى الإغلاق، ثمّ ٢٢٦ أو ٢٥٠ */
    async transfer(cmd, cap) {
      const data = await client.pasv();
      let r;
      try { r = await send(cmd); } catch (e) { data.destroy(); throw e; }
      if (![125, 150].includes(r.code)) { data.destroy(); throw err('E' + r.code, cmd.split(' ')[0] + ': ' + r.code + ' ' + String(r.text || '').slice(0, 160)); }
      let buf;
      try { buf = await readAll(data, cmdMs, cap || MAX_BYTES); }
      catch (e) { try { await rd.next(cmdMs); } catch (x) {} throw e; }
      const done = await rd.next(cmdMs);
      if (![226, 250].includes(done.code)) throw err('E' + done.code, cmd.split(' ')[0] + ': ' + done.code + ' ' + String(done.text || '').slice(0, 160));
      return buf;
    },
    enc: 'utf8',   /* 1.9.25 — آخر ترميزٍ قُرئ به (utf8 · cp1256) */
    async list(cap) { const d = decodeText(await client.transfer('LIST', cap), o.encoding); client.enc = d.enc; return d.text; },
    async retr(file, cap) {
      if (!FILE_RE.test(String(file)) || /[\r\n\s]/.test(String(file))) throw err('EFILE', 'RETR: bad file name');
      const d = decodeText(await client.transfer('RETR ' + file, cap), o.encoding); client.enc = d.enc; return d.text;
    },
    async quit() { try { await send('QUIT', 3000); } catch (e) {} client.destroy(); },
  };
  try {
    const g = await rd.next(cmdMs); expect(g, [220], 'greeting');
    if (log) log('< ' + g.code + ' ' + g.text);
    await client.login(String(o.user || ''), String(o.password || ''));
    await client.feat();
    await client.binary();
  } catch (e) { client.destroy(); throw e; }
  return client;
}
/* الخوادم بالترتيب: فشل الاتصال أو ٥٣٠ يمرّ إلى التالي، وآخر خطأٍ يُعاد إن فشلت كلّها */
async function connect(opts) {
  const o = opts || {};
  const hosts = (Array.isArray(o.hosts) ? o.hosts : [o.host]).map((h) => parseHost(h)).filter(Boolean);
  if (!hosts.length) throw err('EHOSTS', 'no hosts');
  let last = null;
  for (const h of hosts) {
    try { return await connectOne(Object.assign({}, o, h)); }
    catch (e) { last = e; if (e.code === 'E530' || !/^E\d{3}$/.test(String(e.code || ''))) continue; throw e; }   /* ردٌّ رقميّ آخر (مثل ٥٥٠) خطأٌ من الخادم نفسه لا من الشبكة */
  }
  throw last || err('ECONN', 'no host answered');
}

/* ── الدورة ── */
function storyOf(item, nsml, matKey) {
  const f = nsml.fields || {}; const words = Number(nsml.meta && nsml.meta.words) || 0;
  const cues = Object.keys(nsml.cues || {}).map((k) => ({ id: k, lines: nsml.cues[k].slice(0, MAX_CUE_LINES) }));
  return {
    id: item.identifier, locator: item.locator, slug: item.storyName, title: f.title || item.storyName, page: String(f.pageNumber || ''),
    mat: String((matKey && f[matKey]) || '').trim().toUpperCase(), floated: !!item.floated, modified: item.modified, words, est: Math.round(words / 2.5), cues,
  };
}
/* pollOnce({ hosts, user, password, queues: [{ q, bulletin }], matField, connectMs, cmdMs, log, cache })
   ← { at, ok, error, host, bytes, cached, results: [{ queue, bulletin, ok, error, n, skipped, subQueues, stories }] }
   1.9.23 (v1793) — cache (Map): القصّة التي لم يتغيّر ملفّها (المعرّف:الموقع، والموقع يتغيّر مع كلّ تعديل) لا تُقرأ ثانيةً —
   دورةٌ أسرع بكثير على رن داون من مئة قصّة؛ وما لم يظهر في الدورة يُحذف من الذاكرة. */
async function pollOnce(opts) {
  const o = opts || {}; const at = Date.now();
  const queues = (Array.isArray(o.queues) ? o.queues : []).map((x) => (typeof x === 'string' ? { q: x, bulletin: '' } : { q: String((x && x.q) || ''), bulletin: String((x && x.bulletin) || '') })).filter((x) => x.q);
  const matKey = camel(o.matField || 'video-id');
  const snap = { at, ok: false, error: '', host: '', bytes: 0, cached: 0, results: [] };
  const cache = (o.cache && typeof o.cache.get === 'function') ? o.cache : null; const seen = new Set();
  const withBody = o.withBody === true;   /* 1.9.23 (v1794) */
  if (!queues.length) { snap.error = 'no_queues'; return snap; }
  let c;
  try { c = await connect(o); }
  catch (e) { snap.error = String((e && e.message) || e); snap.code = e && e.code; return snap; }
  snap.host = c.host;
  let budget = MAX_BYTES;
  try {
    for (const q of queues) {
      const r = { queue: q.q, bulletin: q.bulletin, ok: false, error: '', n: 0, skipped: 0, subQueues: [], stories: [] };
      snap.results.push(r);
      try { await c.cwd(q.q); }
      catch (e) { r.error = String((e && e.message) || e); if (e.code === 'ECLOSED' || e.code === 'ETIMEOUT') throw e; continue; }
      let items;
      try { const txt = await c.list(budget); budget -= Buffer.byteLength(txt); snap.bytes += Buffer.byteLength(txt); items = parseList(txt, at); }
      catch (e) { r.error = String((e && e.message) || e); if (e.code === 'ECLOSED' || e.code === 'ETIMEOUT') throw e; continue; }
      r.subQueues = items.subQueues.slice(0, 50);
      const head = [];   /* 1.9.23 (v1794) — رأس الرن داون من أوائل قصصه: اسم النشرة · المنتج · المخرج · البداية */
      if (items.length > MAX_STORIES) { r.skipped += items.length - MAX_STORIES; items = items.slice(0, MAX_STORIES); }
      for (const it of items) {
        const ck = matKey + (withBody ? '|b|' : '|') + it.file;
        if (cache && cache.has(ck)) { seen.add(ck); const cs = cache.get(ck); r.stories.push(Object.assign({}, cs, { floated: !!it.floated, modified: it.modified, slug: it.storyName || cs.slug })); head.push({ item: it, nsml: { fields: cs._f || {} } }); snap.cached++; continue; }
        if (budget <= 0) { r.skipped++; r.error = r.error || 'bytes_cap'; continue; }
        try {
          const txt = await c.retr(it.file, budget);
          const n = Buffer.byteLength(txt); budget -= n; snap.bytes += n;
          const ns = parseNsml(txt), sty = storyOf(it, ns, matKey);
          sty.kind = storyKind(it, ns.fields); sty.writer = String(ns.fields.writer || ns.fields.reporter || '').trim().slice(0, 60);
          if (withBody) sty.text = storyText(ns);
          Object.defineProperty(sty, '_f', { value: ns.fields, enumerable: false });   /* الحقول للرأس وحده — لا تخرج في اللقطة */
          r.stories.push(sty); head.push({ item: it, nsml: ns });
          if (cache) { cache.set(ck, sty); seen.add(ck); }
        } catch (e) {
          if (e.code === 'ECLOSED' || e.code === 'ETIMEOUT') throw e;
          r.skipped++;   /* قصّةٌ واحدة تعذّرت: تُترك ويُعدّ، والباقي يصل */
        }
      }
      r.n = r.stories.length; r.ok = true;
      r.header = headerOf(head.slice(0, 8));
      r.stories.forEach((st) => { if (!st.kind && r.header.name && !st.page && st.title === r.header.name) st.kind = 'hdr'; });   /* سطر اسم النشرة رأسٌ أيضاً */
    }
    snap.ok = true;
  } catch (e) {
    snap.error = String((e && e.message) || e); snap.code = e && e.code;
    snap.ok = snap.results.some((r) => r.ok);
  } finally { snap.enc = c.enc || 'utf8'; await c.quit(); }   /* 1.9.25 (v1878) — الترميز الذي قُرئ به: utf8 · cp1256 */
  if (cache && snap.ok) for (const k of Array.from(cache.keys())) if (!seen.has(k)) cache.delete(k);
  return snap;
}

/* ═══ 1.9.23 (v1793) — «اكتشف النشرات»: المجلّدات تحت SHOW، ورن داون كلّ مجلّد، ورأسه ═══
   محمد: «لازم يقرأ كل النشرات… ممكن حدا يغيّر اسم… نشرة 7:45 مسجّلة عنده 18… بالـ24 مش بالـ12».
   في iNews المحطّة: SHOW ← مجلّدٌ لكلّ نشرة (14H30 · 20H00 · 530PM · NOON …) ← فيه الرن داون (RUNDOWN-ALL · RUNDOWN-ALL-… · RUNDOWN)
   وطوابير لا تُقرأ (MASTER · HOLD · SAVE · CG · SS · VIDEO · PILOT · BUMPERS · ARCHIVE). اسم المجلّد تلميحٌ لا أكثر:
   مجلّد 23H30 قد يحمل رن داون السابعة وأربعين دقيقة — فالرأس هو المرجع: اسم النشرة في أوّل قصّة، وأسطر Date: · Producer: ·
   P.A: · Director: قيمتها في FORMAT، والبداية في BACKTIME بنظام اثنتي عشرة ساعة (فتُعلَّم «غير مؤكّدة» وتُحسم في الموقع
   بمواعيد نشرات المحطّة). يقرأ ولا يكتب، ولا يُخرج نصّ قصّة. */
/* 1.9.23 (v1794) — نصّ القصّة لمن شغّل «انقل نصّ القصص» في إعداد المحطّة (withBody) — دالّةٌ وحدها خارج storyOf الذي لا يُخرج النصّ */
const MAX_TEXT = 8000;
function storyText(nsml) { return String((nsml && nsml.body) || '').slice(0, MAX_TEXT); }
/* نوع السطر في الرن داون: سطر رأس (Date: · Producer: …) أو قصّة العناوين أو قصّةٌ عاديّة */
function storyKind(item, f) {
  const title = String((f && f.title) || (item && item.storyName) || '').trim(), slug = String((item && item.storyName) || '').trim();
  if (headLabel(title) || headLabel(slug)) return 'hdr';
  if (/^(headlines|العناوين)$/i.test(title) || /^headlines$/i.test(slug)) return 'hl';
  return '';
}
const SKIP_Q = /(SAVE|MASTER|HOLD|BUMPER|PILOT|ARCHIV|BACKUP|TEMP|TRASH)/i;
const SKIP_EXACT = new Set(['CG', 'SS', 'VIDEO', 'OLD']);
/* اسم مجلّدٍ ← دقائق اليوم (0–1439) أو null: 14H30 · 19H · 530PM · 10PM · 6AM · 1130AM · 19:45 · 2000 · NOON · MIDNIGHT */
function parseShowTime(name) {
  const s = String(name || '').trim().toUpperCase();
  if (!s) return null;
  const hm = (h, m) => (h >= 0 && h < 24 && m >= 0 && m < 60 ? h * 60 + m : null);
  const ap = (h, m, p) => (h >= 1 && h <= 12 && m >= 0 && m < 60 ? (h % 12 + (p === 'PM' ? 12 : 0)) * 60 + m : null);
  const one = (t) => {
    if (/^(NOON|MIDDAY)$/.test(t)) return 720;
    if (t === 'MIDNIGHT') return 0;
    let m = /^(\d{1,2})H(\d{2})?$/.exec(t); if (m) return hm(+m[1], m[2] ? +m[2] : 0);
    m = /^(\d{1,2})(\d{2})?(AM|PM)$/.exec(t); if (m) return ap(+m[1], m[2] ? +m[2] : 0, m[3]);
    m = /^(\d{1,2})[:.](\d{2})\s*(AM|PM)?$/.exec(t); if (m) return m[3] ? ap(+m[1], +m[2], m[3]) : hm(+m[1], +m[2]);
    return undefined;
  };
  const w = one(s); if (w !== undefined) return w;
  if (/^([01]\d|2[0-3])[0-5]\d$/.test(s)) return hm(+s.slice(0, 2), +s.slice(2));   /* أربعة أرقام: الاسم كلّه وحده (ELECTIONS-2018 ليست 20:18) */
  for (const t of s.split(/[\s_-]+/)) { if (/^\d{4}$/.test(t)) continue; const v = one(t); if (v !== undefined && v !== null) return v; }
  return null;
}
/* BACKTIME ← { min, sure, raw }: 19:42 و 0:15 مؤكّدان · 7:42 PM مؤكَّد · 7:42:20 بلا AM/PM غير مؤكَّد (7:42 أو 19:42) */
function parseClock(raw) {
  const s = String(raw == null ? '' : raw).trim().toUpperCase();
  const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/.exec(s); if (!m) return null;
  let h = +m[1]; const mi = +m[2];
  if (mi > 59 || h > 23) return null;
  if (m[4]) { if (h < 1 || h > 12) return null; h = h % 12 + (m[4] === 'PM' ? 12 : 0); return { min: h * 60 + mi, sure: true, raw: s }; }
  return { min: h * 60 + mi, sure: h === 0 || h >= 13, raw: s };
}
function rundownRank(n) {
  const s = String(n || '').toUpperCase();
  if (!s || SKIP_EXACT.has(s) || SKIP_Q.test(s)) return 0;
  if (s === 'RUNDOWN-ALL') return 5;
  if (/^RUNDOWN-ALL/.test(s)) return 4;
  if (s === 'RUNDOWN') return 3;
  if (/^RUNDOWN/.test(s)) return 2;
  if (/RUNDOWN/.test(s)) return 1;
  return 0;
}
/* أسماء الطوابير داخل مجلّد ← { pick, alts (بالترتيب), skipped } */
function pickRundown(children) {
  const list = (Array.isArray(children) ? children : []).map(String);
  const c = list.map((n, i) => ({ n, i, r: rundownRank(n) })).filter((x) => x.r > 0).sort((a, b) => b.r - a.r || a.i - b.i);
  return { pick: c.length ? c[0].n : '', alts: c.map((x) => x.n), skipped: list.filter((n) => !rundownRank(n)) };
}
const HEAD_LABELS = [['date', /^(date|التاريخ)$/i], ['producer', /^(producer|المنتج|المنتجة)$/i], ['pa', /^(p\.?\s?a\.?|مساعد(ة)? (ال)?(منتج|إنتاج))$/i], ['director', /^(director|المخرج|المخرجة)$/i]];
const HEAD_META = /^(pageNumber|modifyDate|modBy|modified|backTime|read|vt|total|cg|approve|status|ch|airDate|lastWords|title)$/i;
function headLabel(v) {
  const s = String(v == null ? '' : v).trim().replace(/\*+$/, '').replace(/\s*:+\s*$/, '');
  for (const [k, re] of HEAD_LABELS) if (re.test(s)) return k;
  return '';
}
/* رأس الرن داون من أوائل قصصه — list: [{ item: { identifier, storyName }, nsml }] */
function headerOf(list) {
  const h = { name: '', date: '', producer: '', pa: '', director: '', start: null, headlines: '' };
  (Array.isArray(list) ? list : []).forEach((x, i) => {
    const it = (x && x.item) || {}, f = (x && x.nsml && x.nsml.fields) || {};
    const title = String(f.title || it.storyName || '').trim(), slug = String(it.storyName || '').trim();
    if (!h.start) { const bk = Object.keys(f).find((k) => /^back-?time$/i.test(k)); const c = bk ? parseClock(f[bk]) : null; if (c) h.start = c; }
    /* سطر الرأس: في العنوان أو الاسم المختصر، أو قيمةٌ تنتهي بنقطتين — لا «MOD BY: pa» */
    let lab = headLabel(title) || headLabel(slug), labKey = 'title';
    if (!lab) for (const k of Object.keys(f)) { const v = String(f[k] || '').trim(); if (/:\s*$/.test(v) && headLabel(v)) { lab = headLabel(v); labKey = k; break; } }
    if (lab) {
      if (!h[lab]) {
        const pick = (f.format && !headLabel(f.format)) ? f.format
          : (Object.keys(f).map((k) => [k, String(f[k] || '').trim()]).find(([k, v]) => v && k !== labKey && !HEAD_META.test(k) && !headLabel(v) && !parseClock(v)) || [])[1];
        h[lab] = String(pick || '').trim().slice(0, 80);
      }
      return;
    }
    if (/^(headlines|العناوين)$/i.test(title) || /^headlines$/i.test(slug)) { if (!h.headlines) h.headlines = String(it.identifier || ''); return; }
    if (!h.name && i < 3 && !String(f.pageNumber || '').trim() && title) h.name = title.slice(0, 80);
  });
  return h;
}
/* discover({ hosts, user, password, root = 'SHOW', headN = 8, maxFolders = 40, budgetMs = 90000, connectMs, cmdMs })
   ← { at, ok, step, code, error, host, root, folders, cut, ms, shows: [{ folder, time, queue, rundown, alts, skipped, n, header, error }] }
   step: login (اسمٌ أو كلمة مرورٍ خاطئة) · net (العنوان لا يجيب) · root (المجلّد الرئيسيّ غير موجود أو ممنوع) · pasv (قناة البيانات لا تُفتح) · server */
async function discover(opts) {
  const o = opts || {}; const t0 = Date.now();
  const root = String(o.root || 'SHOW').trim().toUpperCase();
  const headN = Math.max(1, Math.min(12, Number(o.headN) || 8)), maxF = Math.max(1, Math.min(60, Number(o.maxFolders) || 40)), budgetMs = Number(o.budgetMs) || 90000;
  const out = { at: t0, ok: false, step: '', code: '', error: '', host: '', root, folders: 0, cut: false, ms: 0, shows: [] };
  const dataErr = (e) => !/^E\d{3}$/.test(String((e && e.code) || '')) && (e && e.code) !== 'ECLOSED';
  const fail = (step, e) => { out.step = step; out.code = String((e && e.code) || ''); out.error = String((e && e.message) || e || '').slice(0, 200); out.ms = Date.now() - t0; return out; };
  let c;
  try { c = await connect(o); }
  catch (e) { const k = String((e && e.code) || ''); return fail(k === 'E530' ? 'login' : /^E\d{3}$/.test(k) ? 'server' : 'net', e); }
  out.host = c.host;
  try {
    try { await c.cwd(root); } catch (e) { if (e.code === 'ECLOSED' || e.code === 'ETIMEOUT') return fail('net', e); return fail('root', e); }
    let top;
    try { top = parseList(await c.list(), t0); } catch (e) { return fail(dataErr(e) ? 'pasv' : 'server', e); }
    out.folders = top.subQueues.length;
    for (const fd of top.subQueues.slice(0, maxF)) {
      if (Date.now() - t0 > budgetMs) { out.cut = true; break; }
      const sh = { folder: fd, time: parseShowTime(fd), queue: '', rundown: '', alts: [], skipped: [], n: 0, header: null, error: '' };
      out.shows.push(sh);
      try {
        await c.cwd(root + '.' + fd);
        const p = pickRundown(parseList(await c.list(), t0).subQueues);
        sh.alts = p.alts; sh.skipped = p.skipped;
        if (!p.alts.length) { sh.error = 'no_rundown'; continue; }
        /* أوّل رن داون فيه قصص بالترتيب — وإن كانت كلّها فارغة فالأوّل */
        let items = null, at = '';
        for (const q of p.alts) {
          at = root + '.' + fd + '.' + q; await c.cwd(at);
          const its = parseList(await c.list(), t0);
          if (!items || its.length) { items = its; sh.rundown = q; }
          if (its.length) break;
        }
        sh.queue = root + '.' + fd + '.' + sh.rundown; sh.n = items.length;
        if (!items.length) continue;
        if (at !== sh.queue) await c.cwd(sh.queue);
        const head = [];
        for (const it of items.slice(0, headN)) {
          try { head.push({ item: it, nsml: parseNsml(await c.retr(it.file, 262144)) }); }
          catch (e) { if (e.code === 'ECLOSED' || e.code === 'ETIMEOUT') throw e; }
        }
        sh.header = headerOf(head);
      } catch (e) {
        if (e.code === 'ECLOSED' || e.code === 'ETIMEOUT') { sh.error = 'net'; throw e; }
        sh.error = String((e && e.message) || e).slice(0, 160);
      }
    }
    out.ok = true;
  } catch (e) {
    fail(dataErr(e) && e.code !== 'ETIMEOUT' ? 'pasv' : 'net', e);
    out.ok = false;
  } finally { await c.quit(); }
  out.ms = Date.now() - t0;
  return out;
}

module.exports = { connect, parseList, parseNsml, pollOnce, camel, unesc, stripTags, parseHost, LIMITS: { CONNECT_MS, CMD_MS, MAX_STORIES, MAX_BYTES } };
/* 1.9.24 (v1800) — «فحصٌ شامل»: خطوات الاتّصال كلّها (discover: العنوان · الدخول · المجلّد · قناة البيانات) ثمّ قراءة كلّ طابورٍ محفوظ
   (pollOnce) — لكلّ نشرة: قُرئت أم لا، عدد قصصها، ومن رأسها اسمها ومنتجها وهل فيها قصّة عناوين. قراءةٌ وحدها. */
async function fullCheck(opts) {
  const o = opts || {};
  const d = await discover(o);
  const out = { at: d.at, ok: false, step: d.step, code: d.code, error: d.error, host: d.host, root: d.root, folders: d.folders, rundowns: (d.shows || []).filter((x) => x.queue).length, queues: [] };
  if (!d.ok) return out;
  const qs = Array.isArray(o.queues) ? o.queues : [];
  if (!qs.length) { out.ok = true; out.noQueues = true; return out; }
  const snap = await pollOnce(Object.assign({}, o, { queues: qs, withBody: false }));
  out.queues = (snap.results || []).map((r) => {
    const h = r.header || {};
    return { queue: r.queue, bulletin: r.bulletin, ok: !!r.ok, n: r.n || 0, skipped: r.skipped || 0, error: String(r.error || '').slice(0, 160), name: String(h.name || '').slice(0, 80), producer: String(h.producer || '').slice(0, 80), headlines: !!h.headlines };
  });
  if (!snap.ok && !out.queues.length) { out.step = 'net'; out.error = String(snap.error || '').slice(0, 200); return out; }
  out.enc = snap.enc || 'utf8';   /* 1.9.25 (v1878) */
  out.ok = out.queues.every((q) => q.ok);
  return out;
}
Object.assign(module.exports, { discover, parseShowTime, parseClock, pickRundown, headerOf });   /* 1.9.23 (v1793) */
Object.assign(module.exports, { fullCheck });   /* 1.9.24 (v1800) */
Object.assign(module.exports, { decodeText, isUtf8, CP1256 });   /* 1.9.25 (v1878) — Windows-1256 */
