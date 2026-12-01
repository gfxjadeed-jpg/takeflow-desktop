// TakeFlow Tv - تصميم وتطوير محمد قندقلي
/* ═══════════════════════════════════════════════════════════════════
   inews-demo.cjs — «جرّب بلا iNews» داخل تطبيق الكمبيوتر (الغلاف 1.9.24 · v1800)
   ─────────────────────────────────────────────────────────────────
   محمد: «كيف بجرّبه… خبرني بالظبط» — كان يحتاج Node وPowerShell وأمراً. الآن زرٌّ في إعداد iNews يشغّل هذا الخادم
   على 127.0.0.1 بمنفذٍ عشوائيّ وشجرة SHOW الوهميّة (inews-demo.json · أسماءٌ وهميّة كلّها)، فيعمل الاكتشاف والقراءة والطلب
   السريع كما في الحقيقة. نسخةٌ من _dev/fake-inews.cjs بلا سطر الأوامر — لا يكتب على القرص ولا يقبل إلّا من الجهاز نفسه.
   ═══════════════════════════════════════════════════════════════════ */
'use strict';
const net = require('net');
const fs = require('fs');
const path = require('path');

const DEFAULT_FIXTURE = path.join(__dirname, 'inews-demo.json');
function loadFixture(f) {
  if (f && typeof f === 'object') return f;
  return JSON.parse(fs.readFileSync(f || DEFAULT_FIXTURE, 'utf8'));
}
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* سطر LIST بأسلوب iNews: العلم الثاني f للقصّة العائمة · الطابور الفرعيّ يبدأ بـd */
function listLines(q) {
  const out = [];
  for (const s of q.stories || []) {
    const flags = '-' + (s.floated ? 'f' : 'A') + '---------';
    out.push(flags + ' 1 inews inews ' + (1024 + (Number(s.words) || 0) * 8) + ' ' + (s.date || 'Oct 24 10:05') + ' ' + s.id + ':' + s.locator + ' ' + s.slug);
  }
  for (const sq of q.subQueues || []) out.push('d--------- 1 inews inews 0 Oct 24 10:05 ' + sq);
  return out.join('\r\n') + (out.length ? '\r\n' : '');
}
function nsmlOf(s) {
  const f = Object.assign({}, s.fields || {});
  const fields = Object.keys(f).map((k) => '<f id="' + esc(k) + '">' + esc(f[k]) + '</f>').join('');
  const body = String(s.body || '').split(/\n+/).filter(Boolean).map((p) => '<p>' + esc(p) + '</p>').join('');
  const cues = (s.cues || []).map((grp, i) => '<ae id="' + i + '"><ap>]] S3.0 G 0 [[</ap>' + grp.map((l) => '<ap>' + esc(l) + '</ap>').join('') + '</ae>').join('');
  return '<nsml version="-//AVID//DTD NSML 1.0//EN"><head><meta words="' + (Number(s.words) || 0) + '" rate="150"><rgroup number="4"></rgroup><wgroup number="1"></wgroup><formname>default</formname>' +
    '<storyid>' + esc(s.id) + '</storyid><fields>' + fields + '</fields></head><story><fields>' + fields + '</fields><body>' + body + '</body><aeset>' + cues + '</aeset></story></nsml>';
}

function start(port, fixture, opts) {
  const FX = loadFixture(fixture); const O = opts || {};
  const calls = []; const sockets = new Set(); const dataServers = new Set();
  const srv = net.createServer((sock) => {
    sockets.add(sock); sock.on('close', () => sockets.delete(sock));
    sock.on('error', () => {});
    if (O.badHostMode === 'refuse') { sock.destroy(); return; }
    let user = '', authed = false, cwd = '', pasv = null, buf = '';
    const say = (s) => { try { sock.write(s + '\r\n'); } catch (e) {} };
    const openPasv = () => new Promise((res) => {
      if (pasv) { try { pasv.srv.close(); } catch (e) {} pasv = null; }
      const ds = net.createServer(); dataServers.add(ds);
      const slot = { srv: ds, conn: null, waiters: [] };
      ds.on('connection', (c) => { c.on('error', () => {}); slot.conn = c; while (slot.waiters.length) slot.waiters.shift()(c); try { ds.close(); } catch (e) {} dataServers.delete(ds); });
      ds.listen(0, '127.0.0.1', () => { pasv = slot; res(ds.address().port); });
    });
    const dataConn = () => new Promise((res) => { if (!pasv) return res(null); if (pasv.conn) return res(pasv.conn); pasv.waiters.push(res); setTimeout(() => res(null), 5000); });
    const sendData = async (payload) => {
      const c = await dataConn(); const slot = pasv; pasv = null;
      if (!c) { say('425 Can not open data connection'); return; }
      say('150 Opening BINARY mode data connection');
      await new Promise((res) => c.end(Buffer.from(payload, 'utf8'), res));
      c.once('close', () => say('226 Transfer complete')); setTimeout(() => { try { c.destroy(); } catch (e) {} }, 50);
      if (slot) { try { slot.srv.close(); } catch (e) {} }
    };
    if (O.badHostMode !== 'silent') say('220 TakeFlow fake iNews FTP server ready');
    sock.setEncoding('utf8');
    sock.on('data', async (d) => {
      buf += d; let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).replace(/\r$/, ''); buf = buf.slice(i + 1);
        const m = /^(\S+)(?:\s+(.*))?$/.exec(line); if (!m) continue;
        const cmd = m[1].toUpperCase(), arg = (m[2] || '').trim();
        calls.push(cmd === 'PASS' ? 'PASS' : (cmd + (arg ? ' ' + arg : '')));   /* كلمة المرور لا تُسجَّل */
        if (cmd === 'USER') { user = arg; authed = false; say('331 Password required'); continue; }
        if (cmd === 'PASS') { if (O.badHostMode !== 'login' && user === FX.user && arg === FX.password) { authed = true; say('230 User logged in'); } else say('530 Login incorrect'); continue; }
        if (cmd === 'QUIT') { say('221 Goodbye'); try { sock.end(); } catch (e) {} continue; }
        if (!authed) { say('530 Please login with USER and PASS'); continue; }
        if (cmd === 'FEAT') { say('211-Features:'); say(' UTF8'); say(' PASV'); say('211 End'); continue; }
        if (cmd === 'TYPE') { say('200 Type set to ' + (arg || 'I')); continue; }
        if (cmd === 'CWD') { if (Object.prototype.hasOwnProperty.call(FX.queues || {}, arg)) { cwd = arg; say('250 CWD command successful'); } else say('550 ' + arg + ': No such queue'); continue; }
        if (cmd === 'PASV' && O.deadPasv) { say('227 Entering Passive Mode (127,0,0,1,0,1)'); continue; }   /* 1.9.23 — منفذٌ مغلق */
        if (cmd === 'PASV') { const p = await openPasv(); say('227 Entering Passive Mode (127,0,0,1,' + Math.floor(p / 256) + ',' + (p % 256) + ')'); continue; }
        if (cmd === 'LIST') { if (!cwd) { say('550 No queue selected'); continue; } await sendData(listLines(FX.queues[cwd])); continue; }
        if (cmd === 'RETR') {
          const st = cwd ? (FX.queues[cwd].stories || []).find((s) => (s.id + ':' + s.locator).toUpperCase() === arg.toUpperCase()) : null;
          if (!st || (Array.isArray(O.failRetr) && O.failRetr.includes(st.id))) { if (pasv) { try { pasv.srv.close(); } catch (e) {} const c = pasv.conn; pasv = null; if (c) c.destroy(); } say('550 ' + arg + ': No such story'); continue; }
          await sendData(nsmlOf(st)); continue;
        }
        say('502 Command not implemented');
      }
    });
  });
  return new Promise((res, rej) => {
    srv.once('error', rej);
    srv.listen(Number(port) || 0, '127.0.0.1', () => {
      const p = srv.address().port;
      res({ port: p, calls, fixture: FX, close: () => new Promise((r) => { for (const s of sockets) { try { s.destroy(); } catch (e) {} } for (const d of dataServers) { try { d.close(); } catch (e) {} } srv.close(() => r()); }) });
    });
  });
}

module.exports = { start, listLines, nsmlOf, loadFixture };

