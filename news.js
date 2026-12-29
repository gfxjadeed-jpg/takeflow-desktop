/* ══════════════════════════════════════════════════════════════
   TakeFlow Tv - تصميم وتطوير محمد قندقلي
   desktop/news.js — v2378 · صفحة أخبارٍ يقرؤها كمبيوتر المحطّة (للمواقع التي بلا RSS وتُبنى صفحتها في المتصفّح)
   ──────────────────────────────────────────────────────────────
   ① نافذةٌ مخفيّة تفتح الصفحة كما يفتحها أيّ زائر، وتقرأ العناوين المكتوبة فيها ثمّ لا تفعل شيئاً آخر.
   ② لا خداع: اسم التطبيق في تعريف المتصفّح، وrobots.txt يُحترم، والموقع الذي يمنع البرامج أو يطلب التحقّق يُترك ويُقال ذلك.
      إذنٌ مكتوب من الموقع (perm يؤكّده الأدمن) يغني عن robots.txt وحده، لا عن المنع.
   ③ لا صور ولا فيديو ولا تنزيل ولا أذونات، ولا طلبٌ إلى شبكة المحطّة الداخليّة.
   ══════════════════════════════════════════════════════════════ */
'use strict';
const BOT = 'takeflow';
const bareHost = (h) => String(h || '').toLowerCase().replace(/^www\./, '');
const sameSite = (a, b) => { a = bareHost(a); b = bareHost(b); return !!a && !!b && (a === b || a.endsWith('.' + b) || b.endsWith('.' + a)); };
/* عنوانٌ خاصّ أو محلّيّ (شبكة المحطّة): لا يُفتح أبداً */
function privIp(ip) {
  ip = String(ip || '').toLowerCase().replace(/^\[|\]$/g, '').replace(/^::ffff:/, '');
  if (/^\d+\.\d+\.\d+\.\d+$/.test(ip)) { const [a, b] = ip.split('.').map(Number); return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 198 && (b === 18 || b === 19)); }
  return ip.includes(':') && (ip === '::' || ip === '::1' || /^f[cd]|^fe[89ab]|^ff/.test(ip));
}
const localName = (h) => { h = String(h || '').toLowerCase(); return !h || h === 'localhost' || /\.(local|localhost|internal|lan|home|corp)$/.test(h) || (!h.includes('.') && !h.includes(':')) || privIp(h); };
function pageUrl(u) { try { const U = new URL(String(u || '')); return /^https?:$/.test(U.protocol) && !U.username && !U.password && (!U.port || U.port === '80' || U.port === '443') && !localName(U.hostname) ? U : null; } catch (e) { return null; } }
/* robots.txt ← هل يُسمح لنا بهذا المسار؟ مجموعتنا إن كُتبت وإلّا مجموعة الجميع، والقاعدة الأطول تغلب */
function robots(txt, path) {
  const G = []; let cur = null, open = false;
  for (const raw of String(txt || '').slice(0, 500000).split(/\r?\n/)) {
    const m = /^\s*([a-z-]+)\s*:\s*(.*?)\s*(?:#.*)?$/i.exec(raw); if (!m) continue; const k = m[1].toLowerCase(), v = m[2];
    if (k === 'user-agent') { if (!open) { cur = { a: [], r: [], d: 0 }; G.push(cur); } cur.a.push(v.toLowerCase()); open = true; continue; }
    if (!cur) continue; open = false;
    if ((k === 'allow' || k === 'disallow') && v) cur.r.push([k === 'allow', v]); else if (k === 'crawl-delay') cur.d = Math.max(0, Math.min(3600, Number(v) || 0));
  }
  const mine = G.filter((g) => g.a.some((a) => a.includes(BOT))), L = mine.length ? mine : G.filter((g) => g.a.includes('*'));
  let best = [-1, true];
  for (const g of L) for (const [ok, p] of g.r) {
    const re = new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));
    if (re.test(path) && (p.length > best[0] || (p.length === best[0] && ok))) best = [p.length, ok];
  }
  return { ok: best[1], delay: L.reduce((m, g) => Math.max(m, g.d), 0) };
}
/* صفحة «تحقّق أنّك لست برنامجاً» أو منع: نقف */
const WALL = /just a moment|attention required|access denied|verify (?:that )?you are (?:a )?human|are you a robot|unusual traffic|request blocked|bot verification|captcha/i;
/* ═══ تُنفَّذ داخل الصفحة: كلّ رابطٍ يشبه عنوان خبر، ومعه وقته وصورته إن كُتبا. لا تعتمد على شيءٍ خارجها ═══ */
function pageScan() {
  const bare = (h) => String(h || '').toLowerCase().replace(/^www\./, ''), here = bare(location.hostname), cl = (s) => String(s || '').replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim();
  const same = (h) => { h = bare(h); return h === here || h.endsWith('.' + here) || here.endsWith('.' + h); }, words = (s) => (s.match(/[\p{L}\p{N}]+/gu) || []).length;
  const BAD = 'nav,footer,[role="navigation"],[role="contentinfo"],[aria-hidden="true"],form,dialog', BRK = /breaking|urgent|3ajel|(?:^|[-_ ])ajel|3agel|news-?flash|news-?ticker/i, LAB = /^(?:عاجل|خبر عاجل|أخبار عاجلة|آخر الأخبار العاجلة|breaking(?: news)?|urgent|alerte?(?: info)?|son dakika)\s*:?$/i;
  const dig = (s) => String(s).replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[\u06f0-\u06f9]/g, (d) => d.charCodeAt(0) - 0x6f0), now = Date.now();
  const ago = (t) => {   /* «منذ ٥ دقائق» · «5 minutes ago» */
    t = dig(cl(t)); let m = /(?:منذ|قبل)\s*(\d{1,3})?\s*(ثاني|ثوان|دقيقتين|دقيق|دقائق|ساعتين|ساع)/.exec(t), n = 0;
    if (m) { n = m[1] ? +m[1] : /تين$/.test(m[2]) ? 2 : 1; return now - n * (/^ث/.test(m[2]) ? 1e3 : /^د/.test(m[2]) ? 6e4 : 36e5); }
    m = /(?:^|\s)(\d{1,3}|an?)\s*(sec|second|min|minute|hr|hour|h|m)s?\s+ago/i.exec(t); if (!m) return 0; n = /^\d/.test(m[1]) ? +m[1] : 1; return now - n * (/^s/i.test(m[2]) ? 1e3 : /^m/i.test(m[2]) ? 6e4 : 36e5);
  };
  const isBrk = (el) => { for (let n = el, i = 0; n && n !== document.body && i < 5; n = n.parentElement, i++) { if (BRK.test((n.id || '') + ' ' + (typeof n.className === 'string' ? n.className : ''))) return true; for (const c of n.parentElement ? n.parentElement.children : []) if (c !== n && c.childElementCount < 3 && LAB.test(cl(c.textContent).slice(0, 40))) return true; } return false; };
  const M = new Map();
  for (const a of Array.from(document.querySelectorAll('a[href]')).slice(0, 3000)) {
    let U; try { U = new URL(a.href, location.href); } catch (e) { continue; }
    if (!/^https?:$/.test(U.protocol) || !same(U.hostname) || U.pathname.replace(/\/+$/, '') === '' || (a.closest(BAD) && !isBrk(a))) continue;
    U.hash = ''; for (const k of Array.from(U.searchParams.keys())) if (/^(utm_|fbclid|gclid|ref$)/i.test(k)) U.searchParams.delete(k); const k = U.href;
    const h = a.querySelector('h1,h2,h3,h4,h5,[class*="title" i],[class*="headline" i]') || a.closest('h1,h2,h3,h4,h5'), t1 = h ? cl(h.textContent) : '', t2 = cl(a.textContent), t3 = cl(a.getAttribute('title') || a.getAttribute('aria-label') || '');
    const c = t1 ? [3, t1] : t2 ? [2, t2] : [1, t3], t = c[1]; if (!t || t.length > 260 || /^https?:/i.test(t)) continue;
    const b = isBrk(a), w = words(t); if (w < (b ? 3 : 4) || t.length < (b ? 10 : 16)) continue;
    const was = M.get(k); if (!was) M.set(k, { a, s: c[0], t, b }); else { if (c[0] > was.s) { was.s = c[0]; was.t = t; was.a = a; } if (b) was.b = true; }
  }
  const out = [], T = new Set();
  for (const [link, x] of M) {
    const key = x.t.toLowerCase(); if (T.has(key)) continue; T.add(key);
    let box = x.a, at = 0, img = '', sum = '';
    for (let n = x.a, i = 0; n && n !== document.body && i < 6; n = n.parentElement, i++) { const L = new Set(Array.from(n.querySelectorAll('a[href]')).slice(0, 40).map((y) => y.href.split('#')[0]).filter((y) => M.has(y))); if (L.size > 1) break; box = n; }
    const tm = box.querySelector('time[datetime]'); if (tm) at = Date.parse(tm.getAttribute('datetime')) || 0;
    if (!at) for (const e of Array.from(box.querySelectorAll('time,span,small,div,p')).slice(0, 40)) { if (e.childElementCount > 1) continue; const s = cl(e.textContent); if (s && s.length < 40 && (at = ago(s))) break; }
    const im = box.querySelector('img'); if (im) { const s = im.getAttribute('data-src') || im.getAttribute('data-original') || im.getAttribute('data-lazy-src') || im.getAttribute('src') || ''; try { const u = new URL(s, location.href); if (s && /^https?:$/.test(u.protocol)) img = u.href; } catch (e) {} }
    const p = Array.from(box.querySelectorAll('p')).map((e) => cl(e.textContent)).find((s) => s.length > 40 && s !== x.t); if (p) sum = p.slice(0, 400);
    out.push({ title: x.t, link, summary: sum, image: img.slice(0, 500), published: at && at < now + 3e5 && at > now - 30 * 864e5 ? new Date(at).toISOString() : null, b: x.b });
    if (out.length >= 60) break;
  }
  /* عاجلٌ مكتوبٌ بلا رابط */
  let nb = 0; for (const e of Array.from(document.querySelectorAll('li,p,span,div,marquee')).slice(0, 4000)) { if (nb >= 5) break; if (e.childElementCount || e.closest('a') || e.closest('script,style,form,dialog')) continue; const t = cl(e.textContent); if (t.length < 14 || t.length > 260 || words(t) < 4 || T.has(t.toLowerCase()) || !isBrk(e)) continue; T.add(t.toLowerCase()); nb++; out.push({ title: t, link: '', summary: '', image: '', published: null, b: true }); }
  return { items: out, title: cl(document.title).slice(0, 120), lang: String(document.documentElement.lang || '').slice(0, 2).toLowerCase(), text: out.length < 3 ? cl(document.body ? document.body.innerText || document.body.textContent : '').slice(0, 600) : '', wall: !!document.querySelector('iframe[src*="challenges.cloudflare.com"],iframe[src*="/recaptcha/"][title*="challenge" i],#challenge-form,#cf-challenge-running') };
}
/* ═══ القارئ: نافذتان في وقتٍ واحد كحدٍّ أقصى، ولا تُقرأ الصفحة نفسها أكثر من مرّةٍ كلّ عشرين ثانية ═══ */
function make({ BrowserWindow, session, fetch: get, lookup, agent, now = () => Date.now(), wait = (ms) => new Promise((r) => setTimeout(r, ms)), limit = 25000 }) {
  const RB = new Map(), LAST = new Map(); let ses = null, busy = 0;
  const S = () => {
    if (ses) return ses; ses = session.fromPartition('tf-news');   /* في الذاكرة: لا ملفّات تعريف تبقى بعد الإغلاق ولا جلسة التطبيق */
    ses.setUserAgent(agent(ses.getUserAgent())); ses.setPermissionRequestHandler((w, p, cb) => cb(false)); if (ses.setPermissionCheckHandler) ses.setPermissionCheckHandler(() => false);
    ses.on('will-download', (e) => e.preventDefault());
    ses.webRequest.onBeforeRequest((d, cb) => { let U = null; try { U = new URL(d.url); } catch (e) {} const web = U && /^(https?|wss?):$/.test(U.protocol); cb({ cancel: /^(image|media|font|object|ping|cspReport)$/.test(d.resourceType) || !(web ? !localName(U.hostname) : U && /^(data|blob|about):$/.test(U.protocol)) }); });
    return ses;
  };
  async function open(U) { try { const L = await lookup(U.hostname); return L.length > 0 && !L.some(privIp); } catch (e) { return null; } }
  async function allowed(U) {
    const k = U.origin, c = RB.get(k); if (c && now() - c.at < 6 * 36e5) return robots(c.t, U.pathname + U.search);
    let t = ''; try { const r = await get(k + '/robots.txt'); if (r.status === 401 || r.status === 403) return { ok: false, delay: 0 }; if (r.status >= 500) return { ok: null, delay: 0 }; t = r.status === 200 ? String(await r.text()) : ''; if (/^\s*</.test(t)) t = ''; } catch (e) { return { ok: null, delay: 0 }; }
    RB.set(k, { at: now(), t }); return robots(t, U.pathname + U.search);
  }
  async function read(o) {
    const U = pageUrl(o && o.url), t0 = now(); if (!U) return { ok: false, error: 'bad_url' };
    if (busy >= 2) return { ok: false, error: 'busy' }; if (t0 - (LAST.get(U.href) || 0) < 20000) return { ok: false, error: 'soon' };
    busy++; LAST.set(U.href, t0); let w = null, code = 0, fail = '', moved = '';
    try {
      const pub = await open(U); if (pub === null) return { ok: false, error: 'net' }; if (!pub) return { ok: false, error: 'bad_url' };
      const R = await allowed(U); if (R.ok === null) return { ok: false, error: 'net' }; if (!R.ok && o.perm !== true) return { ok: false, error: 'robots' };
      w = new BrowserWindow({ show: false, width: 1366, height: 2400, webPreferences: { session: S(), sandbox: true, contextIsolation: true, nodeIntegration: false, webSecurity: true, images: false, backgroundThrottling: false, spellcheck: false, enableWebSQL: false } });
      const C = w.webContents; C.setAudioMuted(true); C.setWindowOpenHandler(() => ({ action: 'deny' }));
      const guard = (e, u) => { const V = pageUrl(u || (e && e.url)); if (!V || !sameSite(V.hostname, U.hostname)) { moved = '1'; e.preventDefault(); } }; C.on('will-navigate', guard); C.on('will-redirect', (e, u, inPlace, main) => { if (main !== false) guard(e, u); });
      C.on('did-navigate', (e, u, st) => { code = Number(st) || 0; }); C.on('did-fail-load', (e, c, d, u, main) => { if (main && c !== -3) fail = 'net'; }); C.on('render-process-gone', () => { fail = 'net'; });
      let dom = false; C.once('dom-ready', () => { dom = true; }); C.loadURL(U.href).catch(() => {});
      const end = t0 + limit; let got = null, n = -1, calm = 0;
      while (now() < end) {
        await wait(500); if (fail) return { ok: false, error: fail }; if (moved && !dom) return { ok: false, error: 'moved' };
        if (code === 401 || code === 403 || code === 429 || code === 451) return { ok: false, error: 'blocked' }; if (code === 404 || code === 410) return { ok: false, error: 'gone' }; if (code >= 500) return { ok: false, error: 'down' };
        if (!dom) continue; const x = await C.executeJavaScriptInIsolatedWorld(917, [{ code: '(' + pageScan.toString() + ')()' }]).catch(() => null); if (!x || !Array.isArray(x.items)) continue; got = x;
        calm = x.items.length === n ? calm + 1 : 0; n = x.items.length; if (n >= 3 && calm >= 2) break; if (n < 3 && (x.wall || WALL.test(x.title)) && calm >= 6) break;   /* بعض الصفحات تكمل تحقّقها وحدها خلال ثوانٍ */
      }
      if (!got) return { ok: false, error: 'timeout' };
      if (got.items.length < 3 && (got.wall || WALL.test(got.title) || WALL.test(got.text))) return { ok: false, error: 'blocked' };
      if (!got.items.length) return { ok: false, error: 'empty' };
      return { ok: true, items: got.items, title: got.title, lang: got.lang, ms: now() - t0, delay: R.delay };
    } catch (e) { return { ok: false, error: 'net' }; }
    finally { busy--; try { if (w && !w.isDestroyed()) w.destroy(); } catch (e) {} }
  }
  return { read };
}
module.exports = { make, robots, pageScan, pageUrl, privIp, sameSite, WALL };
