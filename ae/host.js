/* TakeFlow Tv - تصميم وتطوير محمد قندقلي
   ═════════════════════════════════════════════════════════════════
   host.js — v2264 · الباب بين صفحة TakeFlow وAfter Effects
   ─────────────────────────────────────────────────────────────────
   يفتح صفحة المحطّة في إطار، ويسمع منها وحدها (العنوان نفسه والإطار نفسه)، ويسلّم الأمر إلى work.js ويعيد جوابه.
   config.json يكتبه تطبيق الكمبيوتر حين يركّب الإضافة (desktop/ae-set.js): عنوان المحطّة واسم الجهاز وباب التطبيق. ركّبها أحدٌ بيده؟ يُسأل عن العنوان مرّةً ويُحفظ.
   ═════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var cep = window.__adobe_cep__, node = window.cep_node ? window.cep_node.require : window.require, say = document.getElementById('say'), frame = null, origin = '', heard = false, wait = 0, tries = 0, W = null, info = null;
  var mem = { get: function (k) { try { return localStorage.getItem('tf_ae_' + k) || ''; } catch (e) { return ''; } }, set: function (k, v) { try { localStorage.setItem('tf_ae_' + k, v); } catch (e) {} } };
  /* 1.9.37 — الإنكليزيّة هي الأصل، والعربيّة لمن اختارها من زرّ اللغة في اللوحة */
  var en1 = function () { return mem.get('tongue') !== 'ar'; };
  var L = function (ar, en) { return en1() ? en : ar; };
  function show(html) { var en = en1(); document.documentElement.lang = en ? 'en' : 'ar'; document.documentElement.dir = en ? 'ltr' : 'rtl'; say.innerHTML = html; document.body.className = ''; }
  function stationOf(v) { var m = /^(?:(https):\/\/)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)\/?$/i.exec(String(v || '').trim()) || /^(http):\/\/((?:localhost|127\.0\.0\.1)(?::\d+)?)\/?$/i.exec(String(v || '').trim()); return m ? (m[1] || 'https').toLowerCase() + '://' + m[2].toLowerCase() : ''; }

  function post(m) { if (frame && origin) try { frame.contentWindow.postMessage(m, origin); } catch (e) {} }
  function emit(ev, data) { post({ tfp: 1, ev: ev, data: data }); }
  function up() {
    var path = node('path'), os = node('os'), cp = node('child_process'), dir = String(cep.getSystemPath('extension')).replace(/^file:\/{2,3}(?=[A-Za-z]:)/, '').replace(/^file:\/\//, ''); try { dir = decodeURIComponent(dir); } catch (e) {} dir = path.normalize(dir);
    var win = process_().platform === 'win32', run = function (f, a) { try { cp.execFile(f, a, { windowsHide: false }, function () {}); } catch (e) {} };
    var work = node(path.join(dir, 'work.js')), docs = path.join(os.homedir(), 'Documents');
    W = work.make({
      dir: dir, cache: work.caches(), docs: docs, emit: emit, door: function () { return { pipe: CFG.pipe, key: CFG.key }; }, mac: process_().platform === 'darwin',
      ev: function (s) { return new Promise(function (ok) { cep.evalScript(s, function (r) { ok(r); }); }); },
      open: function (p) { run(win ? 'explorer.exe' : 'open', [p]); }, reveal: function (p) { run(win ? 'explorer.exe' : 'open', win ? ['/select,' + p] : ['-R', p]); },
      url: function (u) { window.cep.util.openURLInDefaultBrowser(u); },
      pick: function (title, from) { var r = window.cep.fs.showOpenDialogEx(false, true, title, from || ''); return r && r.data && r.data[0] ? path.normalize(decodeURIComponent(String(r.data[0]).replace(/^file:\/{2,3}(?=[A-Za-z]:)/, '').replace(/^file:\/\//, ''))) : ''; }
    });
    return dir;
  }
  function hostVer() { try { return String(JSON.parse(cep.getHostEnvironment()).appVersion || ''); } catch (e) { return ''; } }
  /* 1.9.37 — نسخة ملفّ التركيب (لكلّ المستخدمين) لا تعرف باب تطبيق TakeFlow. والتطبيق يكتبه في مجلّد هذا المستخدم: يُقرأ من هناك إن كان للمحطّة نفسها، فيعمل «تابع باسم» وساعة الجهاز */
  function borrow() {
    if (CFG.pipe) return; try { var p = process_(), path = node('path'), base = p.platform === 'win32' ? path.join(p.env.APPDATA, 'Adobe', 'CEP', 'extensions') : path.join(node('os').homedir(), 'Library', 'Application Support', 'Adobe', 'CEP', 'extensions'), c = JSON.parse(node('fs').readFileSync(path.join(base, 'tv.takeflow.ae', 'config.json'), 'utf8')) || {};
      if (c.pipe && c.key && stationOf(c.station) === CFG.station) { CFG.pipe = c.pipe; CFG.key = c.key; CFG.dev = CFG.dev || c.dev; CFG.desk = CFG.desk || c.desk; } } catch (e) {}
  }
  /* 1.9.39 — اسمٌ ثابت لهذا الكمبيوتر في ملفٍّ لنا: بلاه كان الاسم في ذاكرة اللوحة وحدها، فيضيع حين يمحوها After Effects ويُطلب رمز تيليغرام من جديد */
  function device() {
    if (CFG.dev) return; try { var p = process_(), path = node('path'), fs = node('fs'), home = node('os').homedir(), d = path.join(p.platform === 'win32' ? p.env.APPDATA || home : p.platform === 'darwin' ? path.join(home, 'Library', 'Application Support') : path.join(home, '.config'), 'TakeFlow AE'), f = path.join(d, 'device'), v = '';
      try { v = String(fs.readFileSync(f, 'utf8')).trim(); } catch (e) {} if (!/^[a-f0-9]{24}$/.test(v)) { v = node('crypto').randomBytes(12).toString('hex'); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(f, v); } CFG.dev = v; } catch (e) {}
  }
  function process_() { return window.cep_node ? window.cep_node.process : window.process; }

  window.addEventListener('message', function (e) {
    var m = e.data; if (!frame || e.source !== frame.contentWindow || e.origin !== origin || !m || m.tfp !== 1 || !m.id) return;
    var back = function (o) { post(o.error ? { tfp: 1, id: m.id, ok: false, error: o.error, why: o.why || '' } : { tfp: 1, id: m.id, ok: true, data: o.data }); };
    if (m.cmd === 'hello') {
      heard = true; clearTimeout(wait); document.body.className = 'on'; if (m.arg && m.arg.lang) mem.set('tongue', m.arg.lang === 'en' ? 'en' : 'ar');
      /* لا ينتظر الجواب After Effects المشغول: الصفحة تنتظره ثانيتين ونصفاً لا غير */
      Promise.race([Promise.resolve(info || W.info()), new Promise(function (ok) { setTimeout(function () { ok(null); }, 1500); })]).then(function (i) { if (i && i.ver) info = i; back({ data: { app: 'ae', ver: String((i && i.ver) || hostVer()), ext: EXT, dev: String(CFG.dev || ''), desk: String(CFG.desk || ''), pc: String(node('os').hostname() || '').slice(0, 60), caps: { act: true, open: true, url: true, ae: true, tools: true, part: true, idle: !!CFG.pipe, pass: !!CFG.pipe } } }); W.watch(); }); return;
    }
    if (m.cmd === 'out') { W.stop(); return back({ data: {} }); }
    W.call(String(m.cmd), m.arg).then(back);
  });

  ['dragover', 'drop'].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }); });   /* ملفٌّ أُفلت هنا لا يحلّ محلّ اللوحة */

  var EXT = '1.0.0';
  /* النت البطيء ليس انقطاعاً: ما دامت الصفحة تُحمَّل تُترك تُكمل (كان يُقطع التحميل بعد ١٢ ثانية ويبدأ من الأوّل).
     «لا جواب» حين ينتهي التحميل ولا تتكلّم الصفحة، أو بعد دقيقتين. وإن تكلّمت متأخّرةً فُتحت. */
  var SLOW = 8000, MUTE = 5000, LONG = 120000;
  function load() {
    heard = false; clearTimeout(wait); if (frame) frame.remove(); show('<i class="ld"></i><b>' + L('لحظة', 'One Moment') + '</b><p id="slow"></p>');
    var f = frame = document.createElement('iframe'); f.title = 'TakeFlow'; f.allow = 'microphone; clipboard-write; autoplay'; f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads');
    f.addEventListener('load', function () { if (f !== frame || heard) return; clearTimeout(wait); wait = setTimeout(silent, MUTE); });
    f.src = origin + '/panel.html?for=ae' + '&l=' + (en1() ? 'en' : 'ar'); document.body.appendChild(f);
    wait = setTimeout(function () {
      var p = document.getElementById('slow'); if (p) p.textContent = L('الشبكة بطيئة، والتحميل مستمر. المرة القادمة تفتح أسرع.', 'The network is slow. Still loading. It opens faster next time.');
      wait = setTimeout(silent, LONG - SLOW);
    }, SLOW);
  }
  function silent() {
    if (heard) return; tries++;
    show('<b>' + L('لا جواب من TakeFlow', 'No Answer from TakeFlow') + '</b><p>' + L('تأكد من الشبكة. نعيد المحاولة وحدنا كل ربع دقيقة، وعملك في After Effects لا يتأثر.', 'Check the network. We try again by ourselves every fifteen seconds, and your work in After Effects is not touched.') + '</p><button type="button" id="again">' + L('أعد المحاولة', 'Try Again') + '</button>' + (tries > 2 && !CFG.station ? '<button type="button" id="other">' + L('غيّر عنوان المحطة', 'Change the Station Address') + '</button>' : ''));
    document.getElementById('again').onclick = load; var o = document.getElementById('other'); if (o) o.onclick = where; wait = setTimeout(load, 15000);
  }
  function where(bad) {
    clearTimeout(wait); show('<form><b>' + L('عنوان المحطة', 'Station Address') + '</b><p>' + L('العنوان الذي تفتح به TakeFlow في المتصفح.', 'The address you open TakeFlow with in the browser.') + '</p><input dir="ltr" autocapitalize="none" spellcheck="false" placeholder="station.example.com" aria-label="' + L('عنوان المحطة', 'Station address') + '">' + (bad === true ? '<p role="alert">' + L('هذا ليس عنوان موقع. مثال: station.example.com', 'This is not a site address. Example: station.example.com') + '</p>' : '') + '<button type="submit">' + L('احفظ العنوان', 'Save the Address') + '</button></form>');
    var i = say.querySelector('input'); i.value = mem.get('station'); i.focus(); say.querySelector('form').onsubmit = function (e) { e.preventDefault(); var v = stationOf(i.value); if (!v) return where(true); mem.set('station', v); origin = v; tries = 0; load(); };
  }

  var CFG = {}; if (!cep || !node) { show('<b>TakeFlow</b><p>' + L('تُفتح هذه اللوحة من داخل After Effects.', 'This panel opens inside After Effects.') + '</p>'); return; }
  try { var dir = up(), fs = node('fs'), path = node('path'); try { CFG = JSON.parse(fs.readFileSync(path.join(dir, 'config.json'), 'utf8')) || {}; } catch (e) {} try { EXT = (/ExtensionBundleVersion="([\d.]+)"/.exec(fs.readFileSync(path.join(dir, 'CSXS', 'manifest.xml'), 'utf8')) || [])[1] || EXT; } catch (e) {} }
  catch (e) { show('<b>' + L('اللوحة لم تفتح', 'The Panel Did Not Open') + '</b><p>' + L('ملف من الإضافة ناقص. افتح TakeFlow على هذا الكمبيوتر فيعيد تركيبها، ثم أغلق اللوحة وافتحها.', 'A file of the extension is missing. Open TakeFlow on this computer and it installs it again, then close the panel and open it.') + '</p>'); return; }
  CFG.station = stationOf(CFG.station); borrow(); device(); origin = CFG.station || stationOf(mem.get('station')); if (origin) load(); else where();
})();
