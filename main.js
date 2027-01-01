// TakeFlow Tv - تصميم وتطوير محمد قندقلي
/* ═══════════════════════════════════════════════════════════════════
   TakeFlow TV — تطبيق سطح المكتب (Electron) · v557 · الغلاف 1.1 (v567)
   ─────────────────────────────────────────────────────────────────
   غلافٌ خفيف: النافذة تفتح موقع المحطة (config.json → url) فتصل كلّ
   تحديثات الويب فوراً بلا تنزيلٍ جديد. الغلاف نفسه لا يتغيّر إلّا نادراً.
   ما يزيده على المتصفّح:
     • نافذةٌ خاصّة بالبرنامج تبقى مفتوحة وتعود من شريط المهامّ
     • فتح مجلّد NEWS من مسار الطلب (tfOpenPath) — المتصفّح يمنعه
     • إشعارات النظام من البرنامج نفسه (القناة الحيّة) — لا يحتاج Web Push
     • نافذة ربط Gmail/Outlook وبوت تيليغرام تُفتح في المتصفّح الافتراضيّ
   الغلاف 1.1:
     • أيقونةٌ بجانب الساعة: الإغلاق يُخفي النافذة ولا يوقف الإشعارات (الخروج من قائمتها)
     • شارة غير المقروء على أيقونة البرنامج، ووميضٌ في شريط المهامّ حين يصل جديد والنافذة في الخلف
     • «ابدأ مع تشغيل الجهاز» — يبدأ مخفيّاً بجانب الساعة
     • النافذة تعود بحجمها ومكانها كما تُركت
     • التنزيلات إلى مجلّد «التنزيلات» مباشرةً، وإشعارٌ يفتح مكان الملفّ
     • الضغط على إشعار النظام يعيد النافذة إلى الواجهة
   الغلاف 1.2 (v578) — مساحة التصميم والمونتاج على الجهاز:
     • المسار التلقائيّ: مجلّدٌ منظَّم (اليوم ← النشرة ← رقم المادّة والعنوان ← المسار) تحت جذرٍ
       يحدّده config.json (media.root) — يُنشأ بضغطةٍ من نافذة التسليم ويُملأ حقله
     • التحقّق من المسار قبل الإرسال: موجود؟ مجلّد أم ملفّ؟ كم ملفّاً؟ — لا بعد أن يشكو المستلم
     • مراقبة مجلّد التسليم: حين يستقرّ ملفٌّ جديد فيه (حجمه ثابت بين فحصين) يُقال للصفحة
     • المعاينة: tfmedia:// يبثّ الملفّ من القرص أو الشبكة إلى <video> بالمدى (Range)، وMXF وما
       لا يقرؤه Chromium يُحوَّل إلى نسخةٍ خفيفة (proxy) بـffmpeg المرفق وتُحفظ فلا تُعاد
     • إلى Avid: نسخٌ إلى مجلّد المراقبة (media.avidWatch) باسمٍ مؤقّت ثمّ إعادة تسمية بعد مطابقة
       الحجم — فلا يلتقط Avid نصف ملفّ
   الغلاف 1.4 (v622) — شريط عنوانٍ من البرنامج نفسه:
     • النافذة بلا إطار النظام (titleBarStyle: hidden) وأزرار التصغير والتكبير والإغلاق من ويندوز نفسه فوقها
       (Windows Controls Overlay) — والشريط تحتها ترسمه الصفحة: القوائم (ملف · تحرير · عرض · انتقال · مساعدة)
       من سجلّ أوامر ☰ نفسه، بالعربيّة من اليمين وبالإنكليزيّة من اليسار، وبألوان الهويّة
     • الصفحة تبلّغ ألوان شريطها (tf-titlebar) فيتلوّن معها شريط الأزرار · وأوامر النافذة (tf-win-cmd) من قائمةٍ مسموحة
     • صفحةٌ أقدم لا ترسم الشريط ← بعد عشر ثوانٍ يُحقن شريط سحبٍ بسيط فلا تبقى النافذة بلا مقبض
     • config.json → titleBar: "system" يعيد إطار النظام كما كان (لمن يفضّله أو لجهازٍ لا يعرضه)
     • الأيقونة الجديدة (build/icon.ico بسبعة مقاسات لويندوز)
   الغلاف 1.4.2 (v652) — الأمان:
     • ما يُفتح خارج التطبيق روابط الويب والبريد وحدها (http · https · mailto) — لا file: ولا مخطّطات تشغّل برامج
     • فتح مسار الطلب: المجلّد يُفتح، وملفّ الوسائط والمستندات يُفتح، وما سواها (exe · bat · lnk · ps1 · msi …)
       يُعرض في مجلّده ولا يُشغَّل أبداً
     • أدوات المطوّر مقفلة في النسخة المثبّتة (تُفتح بـ devTools: true في config.json على الجهاز وحده)
     • النوافذ في صندوقٍ معزول (sandbox) · مصدر التحديث من قائمةٍ ثابتة في التطبيق: مستودع takeflow-desktop على GitHub
       أو تخزين مشروع المحطة المعروف — والصفحة تختار منها ولا تضيف إليها
   الغلاف 1.6.0 (v661) — جهاز المحطّة:
     • الذكاء المحلّيّ: Ollama على الجهاز نفسه (127.0.0.1) — الحالة والنماذج والتنزيل والتوليد (tf-llm)
     • التفريغ: whisper.cpp يختاره صاحب الجهاز (برنامجٌ ونموذج) ويُشغَّل بوسائط ثابتة (tf-asr · tf-asr-pick)
     • الذاكرة والمساحة (tf-sys) — والطابور نفسه في القاعدة: الجهاز يسأل ولا يُفتح فيه منفذ
   الغلاف 1.9.0 (v700) — التوليد والنصّ فوق البرامج:
     • «النصّ فوق البرامج»: نافذة النصّ الكامل (tf-text-pin) تُفتح نافذةً صغيرة تبقى فوق برنامج المونتاج والتصميم
       (alwaysOnTop) — كانت تُمنع فتظهر لوحةً داخل الصفحة. نافذةٌ فارغة باسمها وحده، بلا تنقّلٍ ولا نوافذ منها
     • ComfyUI على الشبكة الداخليّة: عنوانٌ خاصّ (10.x · 172.16–31.x · 192.168.x) في config.json أو من الصفحة
       بعد موافقة صاحب الجهاز في نافذة النظام نفسها — الصفحة تقترح ولا تقرّر · /object_info: العقد والنماذج المثبّتة
       (فحص القوالب قبل التوليد)
     • نماذج whisper.cpp في مجلّد النموذج المختار — يُبدَّل بينها بلا نافذة ملفّات (من المجلّد نفسه وحده)
   الغلاف 1.9.3 (v742) — مجلّد الجرافيك على الشاشة: صوره ومقاطعه بمعايناتها (tf-fs-list) والسحب منه إلى Avid
     أو أيّ برنامج (tf-drag-out · startDrag) — لما عُرض للصفحة وحده
   الغلاف 1.9.5 (v751) — نافذة لوحة الهواء من الصفحة: زرّ اللوحة كان يفتحها منبثقةً صغيرة (560×720) تُبطَّأ في الخلف. صارت نافذةً
     كبيرة تُكبَّر حين تجهز، لا تُبطَّأ، وتمنع الشاشة من النوم ما دامت مفتوحة، وتنتقل داخل المحطّة وحدها — والضغط ثانيةً يعيد المفتوحة
     إلى الواجهة بدل نافذةٍ ثانية. و«شاشة لوحة الهواء» (1.9.1 · --onair) لجهاز التلفزيون كما هي
   الغلاف 1.9.7 (v756) — النافذة المنبثقة العامّة مقفلة: تنتقل بين أصول الربط والمحطّة وحدها ولا تفتح نوافذ · مجلّد الطلب بيوم بثّه.
   الغلاف 1.9.6 (v752) — جسر iNews: جهازٌ واحد في المحطّة يقرأ الرن داون من خادم iNews عبر FTP (desktop/inews.js: عميلٌ مدمج
     بلا تبعيّات · الوضع السلبيّ · قراءةٌ وحدها) كلّ عشر ثوانٍ ويسلّم اللقطة للصفحة (tf-inews-rundown) فتنشرها لباقي الأجهزة.
     الإعداد في config.json (inews) وكلمة المرور مشفّرةٌ بمفتاح النظام (safeStorage) ولا تُعاد للصفحة أبداً. ما يخرج من الجهاز:
     أسماء الطوابير والعناوين وأرقام الصفحات وأرقام المادّة وعدد الكلمات — لا جسم القصّة. tf-inews-set · -state · -test · -stop
   الغلاف 1.9.9 (v935) — شاشة البداية: نافذةٌ صغيرة (splash.html) تظهر فوراً بلون وقت النهار وتقول الخطوة الجارية (الاتّصال · الصفحة ·
     حسابك · طلباتك · جاهز) على طريقة Avid، والنافذة الكبيرة لا تظهر إلّا حين تقول الصفحة «جاهز» (tf-boot) — فلا «صفحة فاضية مع أزرار
     النافذة». لا شبكة: «أعد المحاولة» و«افتح على أيّ حال». و«ابدأ مع تشغيل الجهاز» في أسفلها، معطّلٌ ما لم يُفعَّل
     v936: صورة وقت النهار من إعدادات «الباب» محفوظةً على الجهاز (tf-splash-photos · من تخزين المحطّة العامّ وحده) · التحيّة من آخر
     دخول · وصندوق الدخول الصغير في شاشة البداية (الاسم وكلمة المرور تُسلَّم للصفحة كما لو كُتبت فيها)
   الأمان: contextIsolation، لا nodeIntegration، الروابط الخارجيّة في المتصفّح،
   وفتح المسارات مقيّدٌ بشكل مسارٍ محلّيّ/شبكيّ لا رابط. وكلّ قنوات 1.2 من صفحة المحطة وحدها،
   والمعاينة برمزٍ عشوائيّ يصدره الغلاف لملفٍّ بعينه — لا مسار في الرابط.
   ═══════════════════════════════════════════════════════════════════ */
const { app, BrowserWindow, shell, ipcMain, Menu, session, dialog, Tray, nativeImage, Notification, protocol, powerMonitor, powerSaveBlocker, safeStorage } = require('electron');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { spawn, execFile } = require('child_process');
const { Readable } = require('stream');

const CFG_DEFAULT = { url: 'https://aljadeedtv.takeflowtv.com', openPaths: true, zoom: 1.0, closeToTray: true, updates: { enabled: false } };
function loadConfig() {
  const out = Object.assign({}, CFG_DEFAULT);
  for (const p of [path.join(app.getPath('userData'), 'config.json'), path.join(__dirname, 'config.json')]) {
    try { if (fs.existsSync(p)) { Object.assign(out, JSON.parse(fs.readFileSync(p, 'utf8'))); break; } } catch (e) { console.error('config', p, e.message); }
  }
  if (!/^https:\/\//.test(String(out.url || ''))) out.url = CFG_DEFAULT.url;   /* https فقط */
  return out;
}
const CFG = loadConfig();
const APP_ORIGIN = new URL(CFG.url).origin;
/* 1.4.1 — أصول البرنامج: أصل config.json · وtakeflowtv.vercel.app · ونطاقات المحطّات <المحطّة>.takeflowtv.com
   (لا الجذر ولا www — موقع المنتج يُفتح في المتصفّح). كانت الفحوص «يبدأ بـAPP_ORIGIN» نصّاً: فيمرّ
   https://takeflowtv.vercel.app.example.com — صار الأصل يُقارن كاملاً. وانتقال المحطّة إلى نطاقها الخاصّ
   (الإعدادات ← عنوان البرنامج) يبقى داخل التطبيق ويُحفظ للتشغيل التالي. */
function isAppOrigin(o) {
  try {
    const u = new URL(String(o || ''));
    if (u.origin === APP_ORIGIN) return true;
    if (u.protocol !== 'https:' || u.port) return false;
    const h = u.hostname.toLowerCase();
    return h === 'takeflowtv.vercel.app' || (/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.takeflowtv\.com$/.test(h) && !/^www\./.test(h));
  } catch (e) { return false; }
}
const isAppUrl = (u) => isAppOrigin(u);
/* 1.4.2 — خارج التطبيق: http · https · mailto وحدها. كان أيّ رابطٍ تطلبه الصفحة يُسلَّم للنظام كما هو —
   file:///…exe أو ms-msdt: أو search-ms: تُشغّل برامج أو تفتح ما لا يُرى. */
function openExt(url) {
  try {
    const u = new URL(String(url || ''));
    if (!/^(https?:|mailto:)$/i.test(u.protocol) || u.username || u.password) return false;
    shell.openExternal(u.href); return true;
  } catch (e) { return false; }
}
/* 1.4.2 — أدوات المطوّر: من المصدر (غير مثبّت) أو حين يكتب صاحب الجهاز devTools: true في config.json — لا من الصفحة */
const DEVTOOLS = !app.isPackaged || CFG.devTools === true;
/* 1.2 — المسارات: root للمسار التلقائيّ · avidWatch مجلّد مراقبة Avid · ffmpeg مسارٌ بديل للمرفق */
const MEDIA = Object.assign({ root: '', avidWatch: '', ffmpeg: '', proxyHeight: 540 }, (CFG.media && typeof CFG.media === 'object') ? CFG.media : {});
/* tfmedia:// قبل الجاهزيّة: مخطّطٌ آمن يبثّ (stream) ويُقرأ بـfetch — شرطٌ لـ<video> بالمدى */
try { protocol.registerSchemesAsPrivileged([{ scheme: 'tfmedia', privileges: { standard: true, secure: true, stream: true, supportFetchAPI: true, corsEnabled: true } }]); } catch (e) { console.error('tfmedia scheme', e.message); }
/* أصولٌ يُسمح لها بنافذةٍ منبثقة داخل التطبيق (رجوع OAuth يحتاج opener) */
const POPUP_OK = [APP_ORIGIN, 'https://accounts.google.com', 'https://login.microsoftonline.com', 'https://login.live.com'];

let win = null, tray = null, quitting = false, lastBadge = 0;
const START_HIDDEN = process.argv.includes('--hidden');
/* 1.9.1 (v717) — «شاشة لوحة الهواء»: جهازٌ موصولٌ بتلفزيون غرفة الأخبار أو البثّ أو الإدارة يفتح اللوحة وحدها بملء الشاشة،
   لا ينطفئ ولا ينام، ويعود وحده بعد انقطاع الشبكة أو تعطّل الصفحة. بالقائمة بجانب الساعة (تُحفظ في إعداد الجهاز) أو --onair */
const SCREEN = CFG.screen === true || process.argv.includes('--onair');
let screenBlock = -1;
function screenUrl() { try { const u = new URL(CFG.url); u.searchParams.set('mode', 'onair'); return u.toString(); } catch (e) { return CFG.url; } }
/* 1.9.5 (v751) — نافذة لوحة الهواء من الصفحة (window.open('?mode=onair')): واحدةٌ لكلّ عرض (اللوحة · الجدار view=wall) —
   المفتوحة تُحفظ هنا فيعيدها الضغط الثاني إلى الواجهة بدل نافذةٍ ثانية. موقع المحطّة وحده يُعدّ لوحة */
const BOARDS = new Map();
function boardOf(u) { try { const x = new URL(String(u || '')); return isAppOrigin(x.origin) && x.searchParams.get('mode') === 'onair' ? (x.searchParams.get('view') || 'board') : ''; } catch (e) { return ''; } }
const ICON = path.join(__dirname, 'build', 'icon.png');
/* 1.4 — ويندوز يأخذ ICO بمقاساته (١٦…٢٥٦) فلا تُصغَّر صورةٌ كبيرة في شريط المهامّ وبجانب الساعة */
const ICON_WIN = path.join(__dirname, 'build', process.platform === 'win32' && fs.existsSync(path.join(__dirname, 'build', 'icon.ico')) ? 'icon.ico' : 'icon.png');
/* 1.4 — شريط العنوان من الصفحة (الافتراضيّ) أو إطار النظام (titleBar: "system") */
const CHROME = CFG.titleBar !== 'system';
const CHROME_H = 36;
let titlebarSeen = false, titlebarTimer = null;
/* شارة غير المقروء على ويندوز (أيقونةٌ فوق أيقونة البرنامج في شريط المهامّ) — نقطةٌ حمراء 32×32 */
const DOT_PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAzUlEQVR4nO2XQQ6DMAwECc/oj3rhsVz4Ub+R3iLXsWNv7aKIstcku6ONALMs/66CHqi11qFhKZCne7MV/C2IuQkNRkGGi1r467mJ+x/HDkOoCzxcC9XEYTSI9Rfh0hmtzQ4gIxyBEBvICPd6fABQwoxwyYu3MGzgDDWA6POOiGaJDWTWb3nOcwU3wA1ApX3VItI8GwA6yUREs+a6AkqWeQ3Uizc9bCADwvLoADhhBMIzFYkNZEB4R7J5h1ILwqvQWB4BSfsxQUHOfKFdQ29G8Wsw7O8PeQAAAABJRU5ErkJggg==';

/* ── حجم النافذة ومكانها كما تُركت ── */
const STATE_FILE = () => path.join(app.getPath('userData'), 'window-state.json');
function loadState() {
  try { const s = JSON.parse(fs.readFileSync(STATE_FILE(), 'utf8')); if (s && s.width >= 800 && s.height >= 560) return s; } catch (e) {}
  return { width: 1440, height: 900 };
}
function saveState() {
  if (!win || win.isDestroyed()) return;
  try { const b = win.getNormalBounds(); fs.writeFileSync(STATE_FILE(), JSON.stringify({ x: b.x, y: b.y, width: b.width, height: b.height, maximized: win.isMaximized() })); } catch (e) {}
}
function showWin() {
  if (!win) { createWindow(); return; }
  if (bootPending()) { bootShow('user'); return; }   /* 1.9.9 — طُلبت النافذة وشاشة البداية قائمة: تظهر الآن */
  if (win.isMinimized()) win.restore();
  win.show(); win.focus();
}

function createWindow() {
  const st = loadState();
  /* 1.4 — بلا إطار النظام: أزرار النافذة من ويندوز فوق شريطٍ ترسمه الصفحة (ماك: الأزرار الثلاثة في مكانها) */
  const frame = !CHROME ? {} : process.platform === 'darwin'
    ? { titleBarStyle: 'hiddenInset' }
    : { titleBarStyle: 'hidden', titleBarOverlay: { color: '#0a0e1a', symbolColor: '#e8eef8', height: CHROME_H } };
  win = new BrowserWindow(Object.assign({
    width: st.width, height: st.height, x: st.x, y: st.y, minWidth: 1024, minHeight: 680,
    title: 'TakeFlow TV', backgroundColor: '#0a0e1a', autoHideMenuBar: true, show: false,
    icon: ICON_WIN, fullscreen: SCREEN,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, devTools: DEVTOOLS, spellcheck: true, backgroundThrottling: !SCREEN,
      additionalArguments: ['--tf-chrome=' + (CHROME ? (process.platform === 'darwin' ? 'mac' : 'wco') : 'off')] },
  }, frame));
  bootShown = false; bootFailed = false;
  splashOpen();   /* 1.9.9 — شاشة البداية فوراً (إن كانت مفعّلة) — والنافذة الكبيرة مخفيّة حتّى «جاهز» */
  /* 1.4 — الصفحة تبلّغ شريطها بعد كلّ تحميل؛ صفحةٌ أقدم لا تفعل ← شريط سحبٍ بسيط بعد عشر ثوانٍ */
  win.webContents.on('did-start-loading', () => { titlebarSeen = false; bootFailed = false; splashSend({ stage: 'net' }); });
  win.webContents.on('did-finish-load', () => {
    /* 1.9.9 — الصفحة وصلت: صفحةٌ أقدم لا تقول «جاهز» ← تظهر بعد عشرين ثانية. صفحة «لا شبكة» (بعد did-fail-load) لا تُعدّ وصولاً */
    if (!bootFailed) { splashSend({ stage: 'page' }); if (bootPending() && !splashLast.login) { clearTimeout(bootSoft); bootSoft = setTimeout(() => bootShow('timeout'), SPLASH_WAIT); unrefT(bootSoft); } }
    if (!CHROME) return;
    clearTimeout(titlebarTimer);
    titlebarTimer = setTimeout(() => { if (!titlebarSeen && win && !win.isDestroyed()) titlebarFallback(); }, 10000);
  });
  win.once('ready-to-show', () => {
    /* 1.9.9 — خلف شاشة البداية: التكبير والإظهار يُؤجَّلان إلى bootShow (التكبير يُظهر نافذةً مخفيّة في ويندوز) */
    if (st.maximized) { if (bootPending()) win._tfMax = true; else win.maximize(); }
    if (SCREEN || (!START_HIDDEN && !bootPending())) win.show();
    if (SCREEN) { try { win.setFullScreen(true); } catch (e) {} try { if (screenBlock < 0) screenBlock = powerSaveBlocker.start('prevent-display-sleep'); } catch (e) {} }
    if (CFG.zoom && CFG.zoom !== 1) win.webContents.setZoomFactor(Number(CFG.zoom));
  });
  /* الإغلاق يُخفي إلى جانب الساعة — الإشعارات تبقى تصل. الخروج من قائمة الأيقونة أو «خروج» */
  win.on('close', (ev) => {
    saveState();
    if (!quitting && CFG.closeToTray && tray && !SCREEN) {
      ev.preventDefault(); win.hide();
      if (!app._toldTray) {
        app._toldTray = true;
        try { new Notification({ title: 'TakeFlow TV', body: 'البرنامج يعمل بجانب الساعة وتصلك إشعاراته. للخروج: الأيقونة ← خروج.', icon: ICON }).show(); } catch (e) {}
      }
    }
  });
  win.on('focus', () => { try { win.flashFrame(false); } catch (e) {} });
  /* 1.9.35 (v2351) — القراءة بحساب المحرّر تعيش مع نافذته: أُغلقت (ولو بقيت الأيقونة بجانب الساعة) تقف فوراً، وفُتحت تعود. وصفحةٌ جديدة تبدأ من جديد */
  win.on('hide', () => inlivePause(true));
  win.on('show', () => inlivePause(false));
  win.webContents.on('did-start-navigation', (ev, url, same, main) => { const d = ev && typeof ev.isMainFrame === 'boolean' ? ev : { isMainFrame: main, isSameDocument: same }; if (d.isMainFrame && !d.isSameDocument) inliveStop(); });
  /* الروابط: داخل التطبيق لموقع المحطة، ونافذةٌ منبثقة لربط البريد، والباقي في المتصفّح */
  win.webContents.setWindowOpenHandler(({ url, frameName }) => {
    /* 1.9.0 — «النصّ فوق البرامج»: نافذةٌ فارغة باسمها وحده (tf-pin.js يكتب فيها) تبقى فوق البرامج.
       about:blank وحدها — أيّ رابطٍ آخر بهذا الاسم يمرّ بالقاعدة العامّة تحت */
    if (frameName === 'tf-text-pin' && (url === 'about:blank' || url === '')) {
      return { action: 'allow', overrideBrowserWindowOptions: { width: 460, height: 720, minWidth: 320, minHeight: 300, alwaysOnTop: true, autoHideMenuBar: true,
        title: 'TakeFlow TV', backgroundColor: '#0f1320', icon: ICON, webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, devTools: DEVTOOLS } } };
    }
    /* 1.9.5 (v751) — لوحة الهواء: نافذةٌ كبيرة مخفيّة حتّى تجهز (تُكبَّر وتُعرض في did-create-window) · لا تُبطَّأ في الخلف ·
       والمفتوحة لهذا العرض تعود إلى الواجهة بدل ثانية (الصفحة تتلقّى null). بلا electron.screen: التكبير يملأ الشاشة */
    const bv = boardOf(url);
    if (bv) {
      const b = BOARDS.get(bv);
      if (b && !b.isDestroyed()) { try { if (b.isMinimized()) b.restore(); b.show(); b.focus(); } catch (e) {} return { action: 'deny' }; }
      return { action: 'allow', overrideBrowserWindowOptions: { width: 1440, height: 900, minWidth: 1024, minHeight: 640, show: false, title: 'TakeFlow TV', backgroundColor: '#0a0e1a', icon: ICON_WIN, autoHideMenuBar: true,
        webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, devTools: DEVTOOLS, backgroundThrottling: false } } };
    }
    try {
      const o = new URL(url).origin;
      if (POPUP_OK.includes(o) || isAppOrigin(o)) return { action: 'allow', overrideBrowserWindowOptions: { width: 560, height: 720, autoHideMenuBar: true, webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, devTools: DEVTOOLS } } };
    } catch (e) {}
    openExt(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (ev, url) => {
    try { if (!isAppUrl(url)) { ev.preventDefault(); openExt(url); } } catch (e) { ev.preventDefault(); }
  });
  /* 1.9.0 — نافذة النصّ: فوق البرامج كلّها (وفوق ملء الشاشة في ماك) · لا تنتقل إلى أيّ مكان ولا تفتح نوافذ · نسخٌ ولصقٌ بالنقر الأيمن */
  win.webContents.on('did-create-window', (child, d) => {
    if (!d || d.frameName !== 'tf-text-pin') return;
    PINWIN = child;   /* 1.9.8 — نافذة العمل: الشفافيّة والشريط المصغّر (tf-pin-set) */
    try { if (typeof child.on === 'function') child.on('closed', () => { if (PINWIN === child) PINWIN = null; }); } catch (e) {}
    try { child.setAlwaysOnTop(true, 'floating'); } catch (e) {}
    try { if (process.platform === 'darwin') child.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true }); } catch (e) {}
    try { child.setMenuBarVisibility(false); } catch (e) {}
    child.webContents.setWindowOpenHandler(({ url }) => { try { openExt(url); } catch (e) {} return { action: 'deny' }; });
    child.webContents.on('will-navigate', (ev) => ev.preventDefault());
    try { wireContextMenu(child.webContents); } catch (e) {}
  });
  /* 1.9.5 (v751) — نافذة لوحة الهواء: تُكبَّر وتُعرض حين تجهز (show: false فوق) · تنتقل داخل المحطّة وحدها وغيرها في المتصفّح ·
     لا تفتح نوافذ (الرابط إلى المتصفّح) · الشاشة لا تنام ما دامت مفتوحة (يُطلق عند الإغلاق) · تُسجَّل لعرضها فلا تُفتح ثانية */
  win.webContents.on('did-create-window', (child, d) => {
    const bv = d ? boardOf(d.url) : ''; if (!bv) return;
    BOARDS.set(bv, child);
    child.once('ready-to-show', () => { try { child.maximize(); } catch (e) {} try { child.show(); } catch (e) {} });
    child.webContents.on('will-navigate', (ev, url) => { try { if (!isAppUrl(url)) { ev.preventDefault(); openExt(url); } } catch (e) { ev.preventDefault(); } });
    child.webContents.setWindowOpenHandler(({ url }) => { try { openExt(url); } catch (e) {} return { action: 'deny' }; });
    let blk = -1; try { blk = powerSaveBlocker.start('prevent-display-sleep'); } catch (e) {}
    child.on('closed', () => { if (BOARDS.get(bv) === child) BOARDS.delete(bv); try { if (blk >= 0) powerSaveBlocker.stop(blk); } catch (e) {} blk = -1; });
    /* 1.9.5 — تعطّل صفحة اللوحة (نفاد الذاكرة · انهيار): تُعاد وحدها — ثلاث مرّاتٍ في خمس دقائق حدٌّ أقصى · والمجمّدة دقيقةً تُعاد وتُلغى إن عادت تستجيب.
       عند الخروج أو بعد الإغلاق لا إعادة: النافذة لم تعد مسجّلة في BOARDS (قوائم الإغلاق تسبق المهلة) */
    const bcr = []; const alive = () => BOARDS.get(bv) === child && !child.isDestroyed();
    child.webContents.on('render-process-gone', (ev, d) => {
      if (!d || d.reason === 'clean-exit' || !alive()) return;
      const now = Date.now(); while (bcr.length && now - bcr[0] > 300000) bcr.shift(); bcr.push(now);
      console.error('board render-process-gone', d.reason, d.exitCode);
      if (bcr.length > 3) return;
      setTimeout(() => { try { if (alive()) child.webContents.reload(); } catch (e) {} }, 1500);
    });
    let bhang = null;
    child.on('unresponsive', () => { clearTimeout(bhang); bhang = setTimeout(() => { try { if (alive()) child.webContents.reload(); } catch (e) {} }, 60000); });
    child.on('responsive', () => { clearTimeout(bhang); bhang = null; });
    try { wireContextMenu(child.webContents); } catch (e) {}
  });
  /* 1.9.7 (v756) — النافذة المنبثقة العامّة (ربط البريد عبر Google وMicrosoft · صفحةٌ من المحطّة) كانت بلا قفل: تنتقل إلى أيّ موقع
     وتفتح نوافذ. الآن تنتقل بين أصول الربط والمحطّة وحدها (POPUP_OK · isAppOrigin) وما سواها في المتصفّح، ولا تفتح نوافذ.
     نافذة النصّ ولوحة الهواء لهما قفلهما تحت */
  win.webContents.on('did-create-window', (child, d) => {
    if (!d || d.frameName === 'tf-text-pin' || boardOf(d.url)) return;
    const ok = (u) => { try { const o = new URL(u).origin; return POPUP_OK.includes(o) || isAppOrigin(o); } catch (e) { return false; } };
    child.webContents.on('will-navigate', (ev, url) => { if (!ok(url)) { ev.preventDefault(); try { openExt(url); } catch (e) {} } });
    child.webContents.on('will-redirect', (ev, url) => { if (!ok(url)) { ev.preventDefault(); try { openExt(url); } catch (e) {} } });
    child.webContents.setWindowOpenHandler(({ url }) => { try { openExt(url); } catch (e) {} return { action: 'deny' }; });
  });
  /* 1.4.1 — انتقلت المحطّة إلى نطاقها الخاصّ: يُحفظ العنوان الجديد فيفتح التطبيق عليه في المرّة التالية */
  win.webContents.on('did-navigate', (ev, url) => { try { rememberAppUrl(url); } catch (e) {} });
  win.on('closed', () => { win = null; splashClose(); });
  /* 1.9.1 (v717) — تعطّل الصفحة (نفاد الذاكرة · انهيار) يُعاد تحميلها وحدها — ثلاث مرّاتٍ في خمس دقائق حدٌّ أقصى ثمّ صفحة الخطأ */
  const crashes = [];
  win.webContents.on('render-process-gone', (ev, d) => {
    if (!d || d.reason === 'clean-exit' || quitting) return;
    const now = Date.now(); while (crashes.length && now - crashes[0] > 300000) crashes.shift(); crashes.push(now);
    console.error('render-process-gone', d.reason, d.exitCode);
    if (crashes.length > 3) { setTimeout(() => { try { if (win && !win.isDestroyed()) win.loadURL(offlineHTML('crash', SCREEN ? screenUrl() : CFG.url)); } catch (e) {} }, 1600); return; }   /* 1.9.28 (v2150) — كان: لا شيء، شاشةٌ فارغة */
    setTimeout(() => { try { if (win && !win.isDestroyed()) win.loadURL(SCREEN ? screenUrl() : CFG.url); } catch (e) {} }, 1500);
  });
  /* الصفحة لا تستجيب عشرين ثانية: تُعاد (اللوحة على الشاشة لا أحد يضغط عليها) — وتُلغى إن عادت تستجيب */
  let hang = null;
  win.on('unresponsive', () => { clearTimeout(hang); hang = setTimeout(() => { try { if (win && !win.isDestroyed()) win.webContents.reload(); } catch (e) {} }, SCREEN ? 20000 : 60000); });
  win.on('responsive', () => { clearTimeout(hang); hang = null; });
  win.loadURL(SCREEN ? screenUrl() : CFG.url);
  /* لا شبكة عند التشغيل: صفحةٌ تقول ذلك وتعيد المحاولة */
  win.webContents.on('did-fail-load', (ev, code, desc, url, isMain) => {
    if (!isMain || code === -3) return;
    bootFailed = true; splashSend({ stage: 'fail', code: Number(code) || 0, desc: String(desc || '').slice(0, 80) });   /* 1.9.9 — شاشة البداية تقول ذلك */
    win.loadURL(offlineHTML('net', SCREEN ? screenUrl() : CFG.url, code, desc));   /* 1.9.28 (v2150) — بلغتين، ما حدث وما يُفعل، ومحاولةٌ وحدها كلّ ١٥ ثانية وحين تعود الشبكة (كانت بالعربيّة وحدها) */
  });
}

/* ── الأيقونة بجانب الساعة ── */
/* 1.8.1 — القائمة السياقيّة: ما تحت المؤشّر يقرّر ما يظهر. الرابط يُنسخ أو يُفتح في المتصفّح (لا داخل التطبيق إلّا لموقع المحطة) */
function wireContextMenu(wc) {
  if (!wc || wc._tfCtx) return;
  wc._tfCtx = true;
  wc.on('context-menu', (_ev, p) => {
    const it = [];
    const ed = p.editFlags || {};
    if (p.misspelledWord && Array.isArray(p.dictionarySuggestions) && p.dictionarySuggestions.length) {
      p.dictionarySuggestions.slice(0, 5).forEach(w => it.push({ label: w, click: () => wc.replaceMisspelling(w) }));
      it.push({ type: 'separator' });
    }
    if (p.isEditable) {
      it.push({ label: 'تراجع', role: 'undo', enabled: !!ed.canUndo }, { label: 'إعادة', role: 'redo', enabled: !!ed.canRedo }, { type: 'separator' },
        { label: 'قصّ', role: 'cut', enabled: !!ed.canCut }, { label: 'نسخ', role: 'copy', enabled: !!ed.canCopy },
        { label: 'لصق', role: 'paste', enabled: !!ed.canPaste }, { label: 'لصقٌ بلا تنسيق', role: 'pasteAndMatchStyle', enabled: !!ed.canPaste },
        { type: 'separator' }, { label: 'تحديد الكلّ', role: 'selectAll', enabled: !!ed.canSelectAll });
    } else if (p.selectionText && String(p.selectionText).trim()) {
      it.push({ label: 'نسخ', role: 'copy' }, { label: 'تحديد الكلّ', role: 'selectAll' });
    }
    if (p.linkURL && /^https?:/i.test(p.linkURL)) {
      if (it.length) it.push({ type: 'separator' });
      it.push({ label: 'انسخ الرابط', click: () => { try { require('electron').clipboard.writeText(p.linkURL); } catch (e) {} } });
      it.push({ label: 'افتح في المتصفّح', click: () => { try { openExt(p.linkURL); } catch (e) {} } });   /* openExt وحدها: الويب والبريد (v652) */
    }
    if (p.mediaType === 'image' && p.srcURL) {
      if (it.length) it.push({ type: 'separator' });
      it.push({ label: 'انسخ الصورة', click: () => { try { wc.copyImageAt(p.x, p.y); } catch (e) {} } });
    }
    if (!it.length) it.push({ label: 'تحديد الكلّ', role: 'selectAll' });
    let w = null; try { w = BrowserWindow.fromWebContents(wc) || null; } catch (e) { w = null; }
    try { Menu.buildFromTemplate(it).popup(w ? { window: w } : {}); } catch (e) {}
  });
}
/* 1.9.21 (v1749) — محمد: «ابدأ مع تشغيل الجهاز ما عليها علامة — ما بعرف شغّالة أو لا» و«القائمة إنكليزي؟». على ويندوز لا يظهر شيءٌ
   للصندوق غير المؤشَّر، فالحال مكتوبةٌ في الاسم نفسه (مفعّل · مطفأ) — والقائمة بلغة البرنامج (splash.json lang) */
function trayEn() { try { const m = splashMeta(); return m.lang === 'en'; } catch (e) { return false; } }
function TL(a, e) { return trayEn() ? e : a; }
/* 1.9.22 (v1784) — محمد: «قصة التفعيل وقت الإقلاع ما عم تتعلّم». على ويندوز تُقرأ «ابدأ مع تشغيل الجهاز» بالوسائط نفسها التي حُفظت بها:
   كانت تُحفظ بـ--hidden وتُقرأ بلا وسائط فتعود «مطفأ» وهي مفعّلة، ولا تبقى علامتها في القائمة ولا في شاشة البداية.
   الآن قراءةٌ واحدة تعرف الطريقتين (المخفيّة · وشاشة لوحة الهواء الظاهرة) وكتابةٌ واحدة تمحو الأخرى فلا يبقى تسجيلان */
function autoOn() { for (const a of [['--hidden'], []]) { try { if (app.getLoginItemSettings({ args: a }).openAtLogin) return true; } catch (e) {} } return false; }
function autoSet(on) { try { app.setLoginItemSettings({ openAtLogin: false, args: on ? [] : ['--hidden'] }); } catch (e) {} app.setLoginItemSettings({ openAtLogin: !!on, args: on ? ['--hidden'] : [] }); }
function trayMenu() {
  const auto = autoOn();
  return Menu.buildFromTemplate([
    { label: TL('افتح TakeFlow TV', 'Open TakeFlow TV'), click: showWin },
    ...avidMenu(),   /* 1.9.33 (v2267) */
    { type: 'separator' },
    { label: TL('ابدأ مع تشغيل الجهاز', 'Start with the computer') + (auto ? TL(' — مفعّل', ' — on') : TL(' — مطفأ', ' — off')), type: 'checkbox', checked: !!auto, click: (it) => {
        autoSet(!!it.checked);
        tray && tray.setContextMenu(trayMenu());
      } },
    { label: TL('افتح مجلّد التنزيلات', 'Open the downloads folder'), click: () => shell.openPath(app.getPath('downloads')) },
    /* 1.9.1 (v717) — هذا الجهاز شاشة لوحة الهواء: يُحفظ ويُعاد التشغيل عليه */
    { label: TL('شاشة لوحة الهواء (ملء الشاشة · لا ينام)', 'On-air board screen (full screen · never sleeps)') + (SCREEN ? TL(' — مفعّل', ' — on') : ''), type: 'checkbox', checked: SCREEN, click: (it) => setScreen(!!it.checked) },
    { label: TL('المسارات', 'Paths'), submenu: pathsMenu() },   /* 1.2 */
    { type: 'separator' },
    { label: TL('خروج', 'Quit'), click: () => { quitting = true; app.quit(); } },
  ]);
}
function setScreen(on) {
  try {
    const f = path.join(app.getPath('userData'), 'config.json');
    let cur = null;   /* كما rememberAppUrl: إعداد المستخدم، وإلّا إعداد المثبّت — لا تُجمَّد القيم الافتراضيّة فيه */
    for (const p of [f, path.join(__dirname, 'config.json')]) { if (cur) break; try { if (fs.existsSync(p)) cur = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { cur = null; } }
    cur = (cur && typeof cur === 'object') ? cur : {};
    cur.screen = !!on;
    fs.writeFileSync(f, JSON.stringify(cur, null, 2));
    if (on) app.setLoginItemSettings({ openAtLogin: true, args: [] });   /* الشاشة تعود وحدها بعد انقطاع الكهرباء */
  } catch (e) { console.error('setScreen', e.message); return false; }
  quitting = true; app.relaunch({ args: process.argv.slice(1).filter((a) => a !== '--onair' && a !== '--hidden') }); app.exit(0);
  return true;
}
/* 1.2 — الجذر ومجلّد Avid يُختاران بنافذة النظام ويُحفظان في إعداد المستخدم (userData/config.json) — لا تحرير JSON باليد */
function pathsMenu() {
  return [
    { label: TL('جذر المسارات التلقائيّة…', 'Automatic paths root…') + (MEDIA.root ? '  (' + MEDIA.root + ')' : ''), click: () => pickFolder('root') },
    { label: TL('مجلّد مراقبة Avid…', 'Avid watch folder…') + (MEDIA.avidWatch ? '  (' + MEDIA.avidWatch + ')' : ''), click: () => pickFolder('avidWatch') },
  ];
}
async function pickFolder(key) {
  try {
    const r = await dialog.showOpenDialog(win && !win.isDestroyed() ? win : undefined, {
      title: key === 'root' ? 'جذر المسارات التلقائيّة' : 'مجلّد مراقبة Avid', properties: ['openDirectory', 'createDirectory'], defaultPath: MEDIA[key] || undefined });
    if (!r || r.canceled || !r.filePaths || !r.filePaths[0]) return false;
    const v = r.filePaths[0];
    if (!PATH_OK.test(v)) { dialog.showMessageBox({ type: 'warning', message: 'المسار ليس مجلّداً محلّياً أو شبكيّاً' }); return false; }
    MEDIA[key] = v;
    const f = path.join(app.getPath('userData'), 'config.json');
    let cur = {};
    try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
    cur.media = Object.assign({}, cur.media || {}, { [key]: v });
    fs.writeFileSync(f, JSON.stringify(cur, null, 2));
    if (tray) tray.setContextMenu(trayMenu());
    try { new Notification({ title: 'TakeFlow TV', body: (key === 'root' ? 'جذر المسارات: ' : 'مجلّد Avid: ') + v, icon: ICON }).show(); } catch (e) {}
    return true;
  } catch (e) { console.error('pickFolder', e.message); return false; }
}
/* 1.4.1 — العنوان الذي انتقلت إليه المحطّة (نطاقٌ من isAppOrigin غير الحاليّ) يُحفظ في إعداد المستخدم */
function rememberAppUrl(url) {
  if (!isAppUrl(url)) return false;
  const o = new URL(url).origin;
  if (o === new URL(CFG.url).origin) return false;
  if (!/\.takeflowtv\.com$/.test(new URL(o).hostname)) return false;   /* إلى النطاق الخاصّ وحده — لا رجوع إلى القديم */
  const f = path.join(app.getPath('userData'), 'config.json');
  let cur = null;
  /* إعداد المستخدم إن وُجد، وإلّا إعداد المثبّت — كي لا يضيع ما فيه حين يُكتب إعداد المستخدم أوّل مرّة */
  for (const p of [f, path.join(__dirname, 'config.json')]) { if (cur) break; try { if (fs.existsSync(p)) cur = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { cur = null; } }
  cur = (cur && typeof cur === 'object') ? cur : {};
  if (cur.url === o + '/') return false;
  cur.url = o + '/';
  CFG.url = cur.url;
  fs.writeFileSync(f, JSON.stringify(cur, null, 2));
  return true;
}
/* 1.1.1 — «أيقونة شريط المهام فارغة»: build/icon.png لم يكن ضمن ملفّات الحزمة (files)،
   فكانت الصورة فارغة في النسخة المثبّتة (تعمل من المصدر فقط). أُضيفت للحزمة، وإن غابت
   لأيّ سبب نأخذ أيقونة البرنامج نفسه بدل مربّعٍ فارغ. */
function trayImage() {
  const img = nativeImage.createFromPath(ICON_WIN);   /* 1.4 — ICO على ويندوز: مقاس ١٦ مرسومٌ لا مصغَّر */
  return img.isEmpty() ? img : img.resize({ width: 16, height: 16 });
}
function createTray() {
  try {
    const img = trayImage();
    tray = new Tray(img);
    if (img.isEmpty()) {
      app.getFileIcon(process.execPath, { size: 'small' })
        .then(i => { try { if (tray && i && !i.isEmpty()) tray.setImage(i); } catch (e) {} })
        .catch(() => {});
    }
    tray.setToolTip('TakeFlow TV');
    tray.setContextMenu(trayMenu());
    tray.on('click', showWin);
  } catch (e) { console.error('tray', e.message); tray = null; }
}
/* ── شارة غير المقروء ── */
function setBadge(n) {
  n = Math.max(0, Math.min(999, Number(n) || 0));
  try { app.setBadgeCount(n); } catch (e) {}                       /* ماك ولينكس */
  if (process.platform === 'win32' && win && !win.isDestroyed()) {
    try { win.setOverlayIcon(n ? nativeImage.createFromDataURL(DOT_PNG) : null, n ? n + ' غير مقروء' : ''); } catch (e) {}
  }
  if (tray) tray.setToolTip(n ? 'TakeFlow TV — ' + n + ' غير مقروء' : 'TakeFlow TV');
  if (n > lastBadge && win && !win.isFocused()) { try { win.flashFrame(true); } catch (e) {} }
  lastBadge = n;
}
/* ── التنزيلات: إلى «التنزيلات» مباشرةً باسمٍ لا يدهس ملفّاً موجوداً ── */
function uniquePath(dir, name) {
  const safe = String(name || 'file').replace(/[\\/:*?"<>|\r\n]+/g, '_').slice(0, 180) || 'file';
  const ext = path.extname(safe), base = safe.slice(0, safe.length - ext.length);
  let p = path.join(dir, safe), i = 1;
  while (fs.existsSync(p) && i < 500) p = path.join(dir, `${base} (${i++})${ext}`);
  return p;
}
function wireDownloads() {
  session.defaultSession.on('will-download', (ev, item) => {
    const to = uniquePath(app.getPath('downloads'), item.getFilename());
    item.setSavePath(to);
    item.once('done', (e, state) => {
      if (state !== 'completed') return;
      try {
        const n = new Notification({ title: 'نزل الملفّ', body: path.basename(to) + ' — اضغط لفتح مكانه', icon: ICON });
        n.on('click', () => shell.showItemInFolder(to));
        n.show();
      } catch (err) {}
    });
  });
}

/* نسخةٌ واحدة تعمل — الثانية تعيد الأولى إلى الواجهة */
if (!app.requestSingleInstanceLock()) { app.quit(); }
else {
  app.on('second-instance', () => showWin());
  app.on('before-quit', () => { quitting = true; saveState(); });
  if (process.platform === 'win32') app.setAppUserModelId('tv.takeflow.desktop');   /* إشعارات ويندوز باسم البرنامج */
  app.whenReady().then(() => {
    idleWatch();   /* 1.9.31 */
    aeWake();      /* 1.9.33 — باب لوحة After Effects */
    /* الإشعارات والحافظة مسموحة لموقع المحطة وحده — الباقي يُرفض.
       1.4.1 — والكتابة في مجلّدٍ يختاره المستخدم (fileSystem — File System Access في Electron 30+): كان يُرفض بصمت،
       فـ«اختر مجلّداً» في الاستوديو لا يختار شيئاً وتنزل الصور مضغوطةً إلى التنزيلات. المستخدم يختار المجلّد بنفسه
       من نافذة النظام — والإذن لموقع المحطة وحده كالباقي. */
    session.defaultSession.setPermissionRequestHandler((wc, permission, cb, details) => {
      const ok = ['notifications', 'clipboard-read', 'clipboard-sanitized-write', 'fullscreen', 'media', 'fileSystem'].includes(permission) && isAppUrl(details && details.requestingUrl);
      cb(ok);
    });
    /* 1.8.1 — «ما في نسخ بالزرّ اليمين»: Electron لا يرسم قائمةً سياقيّة وحده، وقائمة التطبيق كانت بلا «تحرير» —
       فلا قائمة عند الزرّ اليمين، وعلى الماك لا نسخ ولا لصق بالاختصار أصلاً. الآن قائمةٌ بحسب ما تحت المؤشّر في كلّ نافذة
       (النصّ المحدَّد · الحقل · الرابط · الصورة · اقتراح الإملاء)، و«تحرير» بأدوار النظام نفسها. */
    app.on('web-contents-created', (_e, wc) => { try { wireContextMenu(wc); } catch (e) {} });
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: 'تحرير', submenu: [
        { label: 'تراجع', role: 'undo' }, { label: 'إعادة', role: 'redo' }, { type: 'separator' },
        { label: 'قصّ', role: 'cut' }, { label: 'نسخ', role: 'copy' }, { label: 'لصق', role: 'paste' },
        { label: 'لصقٌ بلا تنسيق', role: 'pasteAndMatchStyle' }, { label: 'تحديد الكلّ', role: 'selectAll' },
      ] },
      { label: 'عرض', submenu: [
        { label: 'إعادة تحميل', accelerator: 'CmdOrCtrl+R', click: () => win && win.webContents.reload() },
        { label: 'تكبير', accelerator: 'CmdOrCtrl+=', click: () => win && win.webContents.setZoomFactor(Math.min(2, win.webContents.getZoomFactor() + 0.1)) },
        { label: 'تصغير', accelerator: 'CmdOrCtrl+-', click: () => win && win.webContents.setZoomFactor(Math.max(0.6, win.webContents.getZoomFactor() - 0.1)) },
        { label: 'الحجم الأصليّ', accelerator: 'CmdOrCtrl+0', click: () => win && win.webContents.setZoomFactor(1) },
        { label: 'ملء الشاشة', accelerator: 'F11', click: () => win && win.setFullScreen(!win.isFullScreen()) },
        { type: 'separator' },
        ...(DEVTOOLS ? [{ label: 'أدوات المطوّر', accelerator: 'F12', click: () => win && win.webContents.toggleDevTools() }] : []),
        { label: 'خروج', accelerator: 'CmdOrCtrl+Q', click: () => { quitting = true; app.quit(); } },
      ] },
      { label: 'المسارات', submenu: pathsMenu() },   /* 1.2 */
      { label: 'حول', submenu: [
        { label: 'TakeFlow TV — الإصدار ' + app.getVersion(), click: () => dialog.showMessageBox({ message: 'TakeFlow TV', detail: 'تطبيق سطح المكتب ' + app.getVersion() + '\n' + CFG.url + '\n\nTakeFlow Tv - تصميم وتطوير محمد قندقلي' }) },
        /* 1.3 — من قائمة النظام أيضاً: النتيجة تُقال في الصفحة (tf-update-state) */
        { label: 'تحقّق من التحديثات', click: async () => { const s = await updateCheck('menu'); if (!s.configured) dialog.showMessageBox({ message: 'التحديث التلقائيّ غير مضبوط بعد', detail: 'يُضبط وحده بعد الدخول إلى البرنامج: المصدر من إعدادات المحطة (الإعدادات ← حول ← التطبيق المكتبيّ).' }); else if (s.state === 'ready') dialog.showMessageBox({ message: 'إصدارٌ جديد جاهز ' + s.version, detail: 'يُثبَّت عند إغلاق التطبيق — أو من «أعد التشغيل الآن» في الصفحة.' }); } },
      ] },
    ]));
    wireDownloads();
    try { protocol.handle('tfmedia', serveMedia); } catch (e) { console.error('tfmedia', e.message); }   /* 1.2 */
    setTimeout(proxySweep, 20000);
    avidWake();   /* 1.9.33 (v2267) — قبل القائمة بجانب الساعة، ففيها بندها */
    createTray();
    createWindow();
    app.on('activate', () => showWin());
    /* 1.3 — التحديث التلقائيّ: يُفحص بعد نصف دقيقة ثمّ كلّ ستّ ساعات، والبرنامج يسأل متى شاء */
    updaterInit();
    setTimeout(() => updateCheck('auto'), 30000);
    setInterval(() => updateCheck('auto'), 6 * 3600e3);
  });
}

/* ═══ 1.3 — التحديث بلا إعادة تثبيت ═══
   المثبّت الجديد يُنشر مرّةً فينزّله الغلاف في الخلفيّة ويُثبّته عند الإغلاق — أو فوراً من «أعد التشغيل الآن».
   الحالة تصل الصفحة عبر tf-update-state: checking · none · available · downloading · ready · error.

   1.3.1 — المصدر من المحطة لا من المثبّت: كان 1.3.0 يقرأ owner/repo من config.json، والفارغ فيه
   يعني «لا تحديث» حتّى يُعاد البناء. الآن تُرسل الصفحة (بعد الدخول) رابط المصدر — مجلّد
   desktop-releases في Supabase المحطة، يرفع الأدمن إليه المثبّت من الإعدادات ← «حول» — فيُحفظ في
   إعداد المستخدم ويُستعمل من الإقلاع التالي قبل أن تُفتح الصفحة.
   ولا يُقبل أيّ رابط: https وحده، ومن Supabase (مجلّدٌ عامّ) أو GitHub أو مضيفٍ في updates.allowHosts —
   فمن عبث بإعدادات المحطة لا يستطيع أن يدفع برنامجاً غريباً إلى أجهزة الغرفة. */
let UPD = { state: 'idle', version: '', percent: 0, error: '', at: 0, configured: false, updater: null, feed: '', wired: false, ready: Promise.resolve(), via: '' };
function updSend() { try { if (win && !win.isDestroyed()) win.webContents.send('tf-update-state', updState()); } catch (e) {} }
function updState() { return { state: UPD.state, version: UPD.version, percent: UPD.percent, got: UPD.got || 0, total: UPD.total || 0, error: UPD.error, at: UPD.at, configured: UPD.configured, current: app.getVersion(), feed: UPD.feed, why: UPD.why || '' }; }
/* 1.4.2 — المصدر من قائمةٍ ثابتة في التطبيق لا من الصفحة: كان يُقبل أيّ مستودعٍ على GitHub وأيّ مشروعٍ على Supabase —
   فمن يصل إلى إعدادات المحطّة (أو إلى صفحتها بثغرة) يدفع مثبّتاً من حسابه إلى كلّ أجهزة الغرفة، وelectron-updater
   يتحقّق من بصمة latest.yml القادم من المصدر نفسه. الآن: مستودع TakeFlow وحده، وتخزين مشروع المحطة المعروف وحده
   (مجلّد desktop-releases) — ومن يريد غيرهما يكتبه صاحب الجهاز في config.json (updates.allowRepos · updates.allowHosts). */
const UPD_REPOS = ['takeflowtv/takeflow-desktop'];   /* 1.9.36 (v2384) — المؤسّسة وحدها: اسم الحساب القديم قد يأخذه غيرنا بعد تغييره */
const UPD_SB = ['iktjfdwqatlamqmqvefq.supabase.co'];
function feedOk(u) {
  let x; try { x = new URL(String(u || '')); } catch (e) { return false; }
  if (x.protocol !== 'https:' || x.username || x.password || x.port) return false;
  const U = (CFG.updates && typeof CFG.updates === 'object') ? CFG.updates : {};
  const extra = (Array.isArray(U.allowHosts) ? U.allowHosts : []).map(String).filter((h) => /^[a-z0-9.*-]+$/i.test(h));
  const repos = UPD_REPOS.concat((Array.isArray(U.allowRepos) ? U.allowRepos : []).map(String)).map((r) => r.toLowerCase());
  const hostRe = (h) => new RegExp('^' + h.replace(/\./g, '\\.').replace(/\*/g, '[a-z0-9-]+') + '$', 'i');
  const host = x.hostname.toLowerCase();
  if (/\.supabase\.co$/i.test(host)) return (UPD_SB.includes(host) || extra.some((h) => hostRe(h).test(host))) && /^\/storage\/v1\/object\/public\/desktop-releases\//.test(x.pathname);
  if (/^github\.com$/i.test(host)) {
    const m = x.pathname.match(/^\/([^/]+)\/([^/]+)(?:\/|$)/);
    if (!m || !repos.includes((m[1] + '/' + m[2].replace(/\.git$/i, '')).toLowerCase())) return false;
    return !!ghRepo(u) || /^\/[^/]+\/[^/]+\/releases\//.test(x.pathname);
  }
  return extra.some((h) => hostRe(h).test(host));
}
/* 1.3.2 — رابط مستودع GitHub كما يُنسخ من المتصفّح (https://github.com/owner/repo · …/releases · …/releases/latest · …/releases/tag/v1)
   يصير مزوّد github: electron-updater يقرأ آخر إصدارٍ منشور (ومعه latest.yml) من المستودع العامّ. ومجلّد تنزيلٍ صريح
   (…/releases/download/… · …/releases/latest/download/) يبقى مصدراً عامّاً كما كان. لا غير github.com، ولا أسماء غريبة. */
function ghRepo(u) {
  let x; try { x = new URL(String(u || '')); } catch (e) { return null; }
  if (x.protocol !== 'https:' || x.username || x.password || !/^github\.com$/i.test(x.hostname) || x.search || x.hash) return null;
  const m = x.pathname.match(/^\/([A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))\/([A-Za-z0-9._-]{1,100})(\/.*)?$/);
  if (!m) return null;
  const repo = m[2].replace(/\.git$/i, ''), rest = (m[3] || '').replace(/\/+$/, '');
  if (!repo || /^\.+$/.test(repo)) return null;
  if (rest && !/^\/releases(?:\/latest|\/tag\/[A-Za-z0-9._-]{1,60})?$/.test(rest)) return null;
  return { owner: m[1], repo };
}
function updWire() {
  if (UPD.wired) return true;
  try {
    const { autoUpdater } = require('electron-updater');
    autoUpdater.autoDownload = true; autoUpdater.autoInstallOnAppQuit = true; autoUpdater.allowPrerelease = false;
    autoUpdater.on('checking-for-update', () => { UPD.state = 'checking'; UPD.error = ''; updSend(); });
    autoUpdater.on('update-available', (i) => { UPD.state = 'downloading'; UPD.version = String((i && i.version) || ''); UPD.percent = 0; updSend(); });
    autoUpdater.on('update-not-available', () => { UPD.state = 'none'; UPD.at = Date.now(); updSend(); });
    autoUpdater.on('download-progress', (p) => { UPD.state = 'downloading'; UPD.percent = Math.round((p && p.percent) || 0); UPD.got = Number(p && p.transferred) || 0; UPD.total = Number(p && p.total) || 0; updSend(); });
    autoUpdater.on('update-downloaded', (i) => { UPD.state = 'ready'; UPD.version = String((i && i.version) || UPD.version); UPD.percent = 100; updSend(); });
    autoUpdater.on('error', (e) => { UPD.state = 'error'; UPD.error = String((e && e.message) || e || '').slice(0, 200); updSend(); });
    UPD.updater = autoUpdater; UPD.wired = true;
    return true;
  } catch (e) { UPD.state = 'error'; UPD.error = String(e.message || e); console.error('updates', e.message); return false; }
}
/* المصدر: المحفوظ من المحطة (updates.feed) ← رابطٌ عامّ (updates.url) ← GitHub (owner/repo) */
function updaterInit() {
  const u = (CFG.updates && typeof CFG.updates === 'object') ? CFG.updates : {};
  if (u.enabled === false) { UPD.configured = false; return; }
  let feed = null, gh = null;
  if (u.feed && feedOk(u.feed) && (gh = ghRepo(u.feed))) feed = { provider: 'github', owner: gh.owner, repo: gh.repo, src: String(u.feed) };   /* 1.3.2 */
  else if (u.feed && feedOk(u.feed)) feed = { provider: 'generic', url: String(u.feed) };
  else if (u.provider === 'generic' && feedOk(u.url)) feed = { provider: 'generic', url: String(u.url) };
  else if (u.provider !== 'generic' && u.owner && u.repo && feedOk('https://github.com/' + u.owner + '/' + u.repo)) feed = { provider: 'github', owner: String(u.owner), repo: String(u.repo) };
  /* 1.9.36 (v2384) — إعدادٌ محفوظ في الجهاز من نسخةٍ أقدم يحمل المستودع القديم (المصدر والمالك معاً): كان يبقى بلا مصدر. الآن: المستودع الرسميّ */
  if (!feed && u.provider !== 'generic') { const [o, r] = UPD_REPOS[0].split('/'); feed = { provider: 'github', owner: o, repo: r }; }
  if (!feed) { UPD.configured = false; return; }
  if (!updWire()) { UPD.configured = false; return; }
  try {
    UPD.feed = feed.src || feed.url || ('github:' + feed.owner + '/' + feed.repo);
    if (feed.src) feed = { provider: 'github', owner: feed.owner, repo: feed.repo };   /* ما يصل المحدِّث: المزوّد وحده */
    if (feed.provider === 'generic' && /\.supabase\.co$/i.test(new URL(feed.url).hostname)) {
      /* تخزين Supabase: عبر الوسيط المحلّيّ (المثبّت قد يكون أجزاءً — القسم أدناه) */
      UPD.configured = true;
      UPD.ready = feedProxy(feed.url).then((local) => {
        UPD.updater.disableDifferentialDownload = true;
        UPD.updater.setFeedURL({ provider: 'generic', url: local, useMultipleRangeRequest: false });
        UPD.via = local;
      }).catch((e) => { UPD.configured = false; UPD.state = 'error'; UPD.error = 'feed proxy: ' + String((e && e.message) || e).slice(0, 160); });
    } else {
      UPD.updater.setFeedURL(feed); UPD.configured = true; UPD.via = ''; UPD.ready = Promise.resolve();
    }
  } catch (e) { UPD.configured = false; UPD.state = 'error'; UPD.error = String(e.message || e); }
}

/* ═══ 1.3.1 — الوسيط المحلّيّ: المثبّت أجزاءً على خطّة Supabase المجانيّة ═══
   الخطّة المجانيّة لا تقبل ملفّاً أكبر من ٥٠ ميغابايت، والمثبّت ~١٠٠. فترفعه الصفحة (الإعدادات ← حول)
   أجزاءً ≤ ٤٥ ميغابايت مع بيانها ‎<name>.parts.json‎. وelectron-updater يطلب ملفّاً واحداً برابطٍ واحد —
   فيسأل هنا وسيطاً على 127.0.0.1 بمنفذٍ عشوائيّ: latest.yml يمرّ كما هو من المحطة، والمثبّت إن وُجد
   ملفّاً واحداً يمرّ كما هو، وإلّا تُجمع أجزاؤه بترتيب بيانها في جوابٍ واحد بطوله الكامل.
   الأمان لا يتغيّر: البصمة SHA-512 في latest.yml (يكتبه الأدمن وحده) يتحقّق منها electron-updater بعد
   التنزيل — فجزءٌ ناقص أو مبدَّل يُرفض ولا يُثبَّت. والوسيط لا يطلب إلّا من مصدر المحطة المقبول (feedOk)،
   بأسماء ملفّاتٍ بسيطة، وبـGET وحده. والتنزيل كاملٌ دائماً (لا فرق blockmap عبر الأجزاء). */
const FEEDPX = { server: null, port: 0, base: '' };
const PX_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,150}$/;
const feedGet = (url) => fetch(url, { redirect: 'follow', cache: 'no-store' });
async function pipeWeb(body, res) {
  let n = 0;
  if (body) for await (const chunk of body) { n += chunk.length; if (!res.write(chunk)) await new Promise((r) => res.once('drain', r)); }
  return n;
}
async function feedParts(base, name) {
  let r; try { r = await feedGet(base + encodeURIComponent(name) + '.parts.json'); } catch (e) { return null; }
  if (!r.ok) return null;
  let j; try { j = await r.json(); } catch (e) { return null; }
  if (!j || j.name !== name || !Array.isArray(j.parts) || !j.parts.length || j.parts.length > 64 || !Number.isInteger(j.size)) return null;
  let sum = 0;
  for (const p of j.parts) {
    if (!p || typeof p.p !== 'string' || !PX_NAME.test(p.p) || p.p.indexOf(name + '.p') !== 0 || !Number.isInteger(p.size) || p.size <= 0) return null;
    sum += p.size;
  }
  return sum === j.size ? j : null;
}
async function feedServe(req, res) {
  const fail = (c) => { try { res.writeHead(c); res.end(); } catch (e) {} };
  try {
    if (req.method !== 'GET') return fail(405);
    let name = ''; try { name = decodeURIComponent(String(req.url || '').split('?')[0].replace(/^\/+/, '')); } catch (e) { return fail(400); }
    if (!PX_NAME.test(name) || !FEEDPX.base || !feedOk(FEEDPX.base)) return fail(404);
    if (/\.blockmap$/i.test(name)) return fail(404);                 /* التنزيل كاملٌ دائماً */
    const up = await feedGet(FEEDPX.base + encodeURIComponent(name));
    if (up.ok) {
      const h = { 'Content-Type': up.headers.get('content-type') || 'application/octet-stream', 'Cache-Control': 'no-store' };
      const len = up.headers.get('content-length'); if (len && /^\d+$/.test(len)) h['Content-Length'] = len;
      res.writeHead(200, h); await pipeWeb(up.body, res); return res.end();
    }
    if (!/\.exe$/i.test(name)) return fail(404);
    const man = await feedParts(FEEDPX.base, name);
    if (!man) return fail(404);
    res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': String(man.size), 'Cache-Control': 'no-store' });
    for (const p of man.parts) {
      const r = await feedGet(FEEDPX.base + encodeURIComponent(p.p));
      if (!r.ok) throw new Error('part ' + p.p + ': ' + r.status);
      if (await pipeWeb(r.body, res) !== p.size) throw new Error('part ' + p.p + ': size');
    }
    res.end();
  } catch (e) { try { res.destroy(e); } catch (x) {} }   /* جوابٌ مقطوع: electron-updater يعدّه فشلاً ويعيد لاحقاً */
}
function feedProxy(base) {
  FEEDPX.base = String(base || '');
  if (FEEDPX.server) return Promise.resolve('http://127.0.0.1:' + FEEDPX.port + '/');
  return new Promise((resolve, reject) => {
    const srv = require('http').createServer((q, r) => { feedServe(q, r); });
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => { FEEDPX.server = srv; FEEDPX.port = srv.address().port; resolve('http://127.0.0.1:' + FEEDPX.port + '/'); });
  });
}
function updSaveFeed(url) {
  try {
    const f = path.join(app.getPath('userData'), 'config.json');
    let cur = {}; try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
    cur.updates = Object.assign({}, (cur.updates && typeof cur.updates === 'object') ? cur.updates : {}, { feed: url });
    CFG.updates = Object.assign({}, (CFG.updates && typeof CFG.updates === 'object') ? CFG.updates : {}, { feed: url });
    fs.writeFileSync(f, JSON.stringify(cur, null, 2));
  } catch (e) { console.error('update feed', e.message); }
}
ipcMain.handle('tf-update-feed', (ev, url) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const v = String(url || '').trim();
  if (!feedOk(v)) return Object.assign(updState(), { ok: false, error: 'bad_feed' });   /* الترتيب: updState فيه error أيضاً */
  if ((CFG.updates || {}).enabled === false) return Object.assign(updState(), { ok: false, error: 'disabled' });
  const was = UPD.configured;
  if (v !== UPD.feed) { updSaveFeed(v); updaterInit(); }
  if (!was && UPD.configured) setTimeout(() => updateCheck('feed'), 5000);   /* أوّل مرّة: لا ننتظر ستّ ساعات */
  return Object.assign(updState(), { ok: UPD.configured });
});

async function updateCheck(why) {
  if (!UPD.configured || !UPD.updater) return updState();
  try { await UPD.ready; } catch (e) {}                              /* الوسيط المحلّيّ يُفتح أوّلاً */
  if (!UPD.configured) return updState();
  if (UPD.state === 'ready' || UPD.state === 'downloading' || UPD.state === 'checking') return updState();
  UPD.why = String(why || '');   /* 1.9.38 — من طلب الفحص: الصفحة تقول النتيجة لمن ضغط، وتسكت عن الفحص الذي يجري وحده */
  try { await UPD.updater.checkForUpdates(); } catch (e) { UPD.state = 'error'; UPD.error = String((e && e.message) || e).slice(0, 200); updSend(); }
  return updState();
}
ipcMain.handle('tf-update-check', async (ev) => fromApp(ev) ? await updateCheck('user') : { ok: false, error: 'origin' });
ipcMain.handle('tf-update-state', (ev) => fromApp(ev) ? updState() : { ok: false, error: 'origin' });
ipcMain.handle('tf-update-install', (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  if (UPD.state !== 'ready' || !UPD.updater) return { ok: false, error: 'not_ready' };
  quitting = true;
  setTimeout(() => { try { UPD.updater.quitAndInstall(false, true); } catch (e) { console.error('install', e.message); } }, 200);
  return { ok: true };
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

/* فتح مسار NEWS: مسارٌ محلّيّ (C:\…) أو شبكيّ (\\NEWS\…) أو /… — لا روابط ولا أوامر */
const PATH_OK = /^(?:[a-zA-Z]:[\\/]|\\\\[^\\/]+\\|\/)[^\r\n"<>|*?]{1,600}$/;
/* 1.4.2 — المسار يُفتح ولا يُشغَّل: shell.openPath يشغّل الملفّ بتطبيقه — ومسارٌ في طلبٍ يشير إلى
   \\srv\share\x.exe كان يُشغّل برنامجاً على جهاز من يضغطه. الآن: المجلّد يُفتح · ملفّ الوسائط والصور والمستندات
   يُفتح بتطبيقه · وأيّ ملفٍّ آخر يُعرض في مجلّده محدَّداً (showItemInFolder) ولا يُشغَّل. */
const OPEN_EXT = new Set(['mp4', 'm4v', 'mov', 'mxf', 'mpg', 'mpeg', 'mts', 'm2ts', 'ts', 'avi', 'mkv', 'wmv', 'webm', 'dv', 'vob', 'flv',
  'mp3', 'm4a', 'aac', 'wav', 'ogg', 'flac', 'aif', 'aiff', 'png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'tif', 'tiff', 'psd', 'ai', 'eps', 'svg',
  'pdf', 'txt', 'srt', 'vtt', 'xml', 'csv', 'docx', 'xlsx', 'pptx', 'odt', 'ods', 'rtf', 'aep', 'prproj', 'avp', 'avb', 'zip']);
/* 1.9.25 (v1853) — محمد: «يضغط من خلال برنامج الكمبيوتر ياخدو على الفولدر، ما يفتح الملفّ الفيديو حتى يقدر ينزّلو داخل الأفيد»:
   mode = 'reveal' ← الملفّ يُعرض في مجلّده محدَّداً (showItemInFolder) ولا يُشغَّل أبداً، والمجلّد يُفتح · بلا mode كما كان */
ipcMain.handle('tf-open-path', async (ev, p, mode) => {   /* v1853 — mode الثالث: 'reveal' */
  if (!CFG.openPaths) return { ok: false, error: 'disabled' };
  if (!ev.senderFrame || !isAppUrl(ev.senderFrame.url)) return { ok: false, error: 'origin' };
  return openPath(p, mode);
});
async function openPath(p, mode) {   /* 1.9.33 (v2267) — ومن نافذة Avid أيضاً */
  if (!CFG.openPaths) return { ok: false, error: 'disabled' };
  const v = String(p || '').trim();
  if (!PATH_OK.test(v)) return { ok: false, error: 'bad_path' };
  let st = null;
  try { st = await within(fs.promises.stat(v), 6000); } catch (e) { return { ok: false, error: errOf(e) }; }
  if (mode === 'reveal' && !st.isDirectory()) {
    try { shell.showItemInFolder(v); } catch (e) { return { ok: false, error: 'unreachable' }; }
    return { ok: true, revealed: true };
  }
  if (!st.isDirectory() && !(st.isFile() && OPEN_EXT.has(extOf(v)))) {
    try { shell.showItemInFolder(v); } catch (e) { return { ok: false, error: 'unreachable' }; }
    return { ok: true, revealed: true };
  }
  const err = await shell.openPath(v);
  return err ? { ok: false, error: err } : { ok: true };
}
ipcMain.handle('tf-desktop-info', (ev) => fromApp(ev) ? ({ version: app.getVersion(), platform: process.platform, url: CFG.url, host: seg(require('os').hostname() || '', 60) }) : { ok: false, error: 'origin' });   /* 1.3.1 — اسم الجهاز: الوكيل يُعرَف به في الغرفة */
/* الغلاف 1.1 — من صفحة المحطة وحدها */
const fromApp = (ev) => !!(ev.senderFrame && isAppUrl(ev.senderFrame.url));   /* 1.4.1 — الأصل كاملاً لا بادئته */
ipcMain.on('tf-badge', (ev, n) => { if (fromApp(ev)) setBadge(n); });
/* 1.9.2 (v735) — «تذكّر الاسم وكلمة المرور على هذا الجهاز»: مشفّرَين بمفتاح نظام التشغيل (safeStorage: DPAPI في ويندوز ·
   سلسلة المفاتيح في ماك · خزنة سطح المكتب في لينكس) في userData/tf-cred.bin، مربوطَين بنطاق المحطّة الذي حُفظا منه.
   لا تخزين بلا تشفير النظام (لينكس بلا خزنة: basic_text ← لا يُعرض الخيار). الصفحة تطلب وتمسح، ولا تقرأ لغير نطاقها. */
const CRED_FILE = () => path.join(app.getPath('userData'), 'tf-cred.bin');
function credCan() {
  try {
    if (!safeStorage.isEncryptionAvailable()) return false;
    if (process.platform === 'linux' && typeof safeStorage.getSelectedStorageBackend === 'function' && safeStorage.getSelectedStorageBackend() === 'basic_text') return false;
    return true;
  } catch (e) { return false; }
}
function credHost(ev) { try { return new URL(ev.senderFrame.url).host; } catch (e) { return ''; } }
ipcMain.handle('tf-cred', (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const op = String((o && o.op) || ''), can = credCan(), host = credHost(ev);
  if (op === 'can') return { ok: true, can };
  if (op === 'clear') { try { fs.rmSync(CRED_FILE(), { force: true }); } catch (e) {} return { ok: true }; }
  if (!can || !host) return { ok: false, error: 'no_crypto' };
  if (op === 'get') {
    try {
      if (!fs.existsSync(CRED_FILE())) return { ok: true };
      const c = JSON.parse(safeStorage.decryptString(fs.readFileSync(CRED_FILE())));
      return c && c.host === host && c.u && c.p ? { ok: true, u: String(c.u), p: String(c.p) } : { ok: true };
    } catch (e) { return { ok: true }; }   /* ملفٌّ تالف أو من مستخدم نظامٍ آخر: كأن لا شيء محفوظ */
  }
  if (op === 'set') {
    const u = String((o && o.u) || '').trim().slice(0, 64), p = String((o && o.p) || '').slice(0, 256);
    if (!u || !p) return { ok: false, error: 'empty' };
    try { fs.writeFileSync(CRED_FILE(), safeStorage.encryptString(JSON.stringify({ host, u, p, at: Date.now() })), { mode: 0o600 }); return { ok: true }; }
    catch (e) { return { ok: false, error: 'write' }; }
  }
  return { ok: false, error: 'op' };
});
ipcMain.on('tf-focus', (ev) => { if (fromApp(ev)) showWin(); });

/* ═══ الغلاف 1.4 (v622) — شريط العنوان من الصفحة ═══
   tf-titlebar: الصفحة ترسم شريطها وتبلّغ لونيه فيتلوّن شريط أزرار ويندوز معه (لونان بصيغة #rrggbb وحدها، والارتفاع ٢٨–٤٨).
   tf-win-cmd: أوامر القوائم التي لا تملكها الصفحة — من قائمةٍ مسموحة بأسمائها، ومن صفحة المحطة وحدها. */
const HEX = /^#[0-9a-fA-F]{6}$/;
ipcMain.on('tf-titlebar', (ev, o) => {
  if (!fromApp(ev) || !CHROME || !win || win.isDestroyed()) return;
  titlebarSeen = true; clearTimeout(titlebarTimer);
  if (process.platform === 'darwin' || typeof win.setTitleBarOverlay !== 'function') return;
  const color = HEX.test(String(o && o.color)) ? String(o.color) : '#0a0e1a';
  const symbolColor = HEX.test(String(o && o.symbolColor)) ? String(o.symbolColor) : '#e8eef8';
  const height = Math.max(28, Math.min(48, Math.round(Number(o && o.height) || CHROME_H)));
  try { win.setTitleBarOverlay({ color, symbolColor, height }); } catch (e) { console.error('titlebar', e.message); }
});
const WIN_CMD = {
  reload: () => win.webContents.reload(),
  devtools: () => { if (DEVTOOLS) win.webContents.toggleDevTools(); },
  fullscreen: () => win.setFullScreen(!win.isFullScreen()),
  quit: () => { quitting = true; app.quit(); },
  undo: () => win.webContents.undo(), redo: () => win.webContents.redo(),
  cut: () => win.webContents.cut(), copy: () => win.webContents.copy(), paste: () => win.webContents.paste(),
  selectAll: () => win.webContents.selectAll(),
  pickRoot: () => pickFolder('root'), pickAvid: () => pickFolder('avidWatch'),
  downloads: () => shell.openPath(app.getPath('downloads')),
};
/* ═══ 1.9.8 (v838) — نافذة العمل فوق البرامج: الشفافيّة (٣٠–١٠٠٪) · الشريط المصغّر وعودته · البقاء فوق البرامج أو لا ═══
   من صفحة المحطّة وحدها، وعلى نافذة tf-text-pin وحدها (PINWIN). الشريط: ٦٨٠×٦٤ في مكانه، والعودة إلى المقاس السابق. */
let PINWIN = null;
const PIN_BAR = { width: 680, height: 64 };
/* 1.9.30 (v2199) — زجاج نافذة «النص كاملا»: الإبهام من النظام نفسه (ويندوز 11 من 22H2: acrylic · ماك: vibrancy). ما خلف النافذة يُبهَم والنصّ يبقى معتماً —
   بخلاف setOpacity التي تبهت النافذة كلّها. حيث لا يقدر النظام يبقى الجواب false والنافذة صلبة. القوّة نفسها ترسمها الصفحة (لون اللوحة فوق الزجاج) */
function pinGlassKind() {
  if (process.platform === 'darwin') return 'mac';
  if (process.platform === 'win32' && Number(String(require('os').release()).split('.')[2] || 0) >= 22621) return 'win';
  return '';
}
function pinGlassSet(p, on) {
  const k = pinGlassKind(); if (!k || !!p._tfGlass === on) return;
  p._tfGlass = on;
  p.setBackgroundColor(on ? '#00000000' : '#0f1320');
  if (k === 'win') p.setBackgroundMaterial(on ? 'acrylic' : 'none'); else p.setVibrancy(on ? 'under-window' : null);
}
ipcMain.handle('tf-pin-glass', (ev) => fromApp(ev) && pinGlassKind() !== '');
ipcMain.on('tf-pin-set', (ev, o) => {
  if (!fromApp(ev)) return;
  const p = PINWIN; if (!p || (typeof p.isDestroyed === 'function' && p.isDestroyed())) return;
  o = (o && typeof o === 'object') ? o : {};
  try {
    const op = Number(o.opacity);
    if (isFinite(op) && op > 0) p.setOpacity(Math.max(0.3, Math.min(1, op)));
    if (o.mode === 'compact') {
      if (!p._tfFull) p._tfFull = p.getBounds();
      /* v839 — المقاس للمحتوى لا للإطار: شريط العنوان لا يأكل الشريط */
      const b = p.getBounds(), cb = p.getContentBounds(), fh = Math.max(0, b.height - cb.height), fw = Math.max(0, b.width - cb.width);
      p.setMinimumSize(360 + fw, 56 + fh);
      p.setContentBounds({ x: cb.x, y: cb.y, width: PIN_BAR.width, height: PIN_BAR.height });
    } else if (o.mode === 'full' && p._tfFull) {
      const f = p._tfFull; p._tfFull = null;
      p.setMinimumSize(320, 300); p.setBounds(f);
    }
    if (o.top === true || o.top === false) p.setAlwaysOnTop(o.top, 'floating');
    if (typeof o.glass === 'number' && isFinite(o.glass)) pinGlassSet(p, o.glass > 0);
  } catch (e) { console.error('pin-set', e.message); }
});
ipcMain.on('tf-win-cmd', (ev, name) => {
  if (!fromApp(ev) || !win || win.isDestroyed()) return;
  const f = Object.prototype.hasOwnProperty.call(WIN_CMD, String(name)) ? WIN_CMD[String(name)] : null;
  if (f) { try { f(); } catch (e) { console.error('win-cmd', name, e.message); } }
});
/* صفحةٌ لا ترسم الشريط (أقدم من v622): شريط سحبٍ رفيع تحت أزرار النافذة ويُزاح المحتوى تحته — النافذة تبقى قابلةً للسحب */
function titlebarFallback() {
  try {
    win.webContents.insertCSS(`html{--tf-fb-h:${CHROME_H}px}body{margin-top:var(--tf-fb-h)!important}
      body::before{content:'TakeFlow TV';position:fixed;top:0;left:0;right:0;height:var(--tf-fb-h);z-index:2147483647;display:flex;align-items:center;
      padding:0 12px;font:600 12px system-ui;color:#e8eef8;background:#0a0e1a;-webkit-app-region:drag;app-region:drag}`);
  } catch (e) { console.error('titlebar fallback', e.message); }
}

/* ═══ الغلاف 1.9.9 (v935) — شاشة البداية ═══
   محمد: «الصفحة فاضية مع أزرار النافذة» عند التشغيل، وتحميلٌ لا يقول ما يجري. الآن نافذةٌ صغيرة (desktop/splash.html) تظهر فوراً
   بلون وقت النهار وتقول الخطوة الجارية (الاتّصال · الصفحة · حسابك · طلباتك · جاهز) على طريقة Avid، والنافذة الكبيرة تبقى مخفيّةً
   حتّى تقول الصفحة «جاهز» (tf-boot من صفحة المحطّة وحدها) — أو حتّى يُطلب الدخول فتظهر ليدخل. صفحةٌ أقدم لا تقول شيئاً: تظهر
   بعد عشرين ثانية من اكتمال التحميل، وفي كلّ حالٍ بعد ٤٥ ثانية. لا شبكة: شاشة البداية تقول ذلك مع «أعد المحاولة» و«افتح على أيّ حال».
   لا شاشة بداية حين يبدأ مخفيّاً (--hidden) أو على شاشة لوحة الهواء أو بإطار النظام أو بـsplash: false في config.json.
   «ابدأ مع تشغيل الجهاز» في أسفلها — معطّلٌ ما لم يُفعَّل (كما في القائمة بجانب الساعة)، وأوامرها من نافذتها وحدها. */
const SPLASH_ON = CHROME && !SCREEN && !START_HIDDEN && CFG.splash !== false;
const SPLASH_FILE = path.join(__dirname, 'splash.html');
const SPLASH_WAIT = 20000, SPLASH_MAX = 45000;
let splashLangWant = '';   /* 1.9.12 (v971) — لغةٌ اختيرت في شاشة البداية قبل أن تجهز الصفحة: تُعاد إليها حين تتكلّم */
let SPLASH = null, splashLast = {}, bootShown = false, bootFailed = false, bootSoft = null, bootHard = null;
const unrefT = (t) => { try { if (t && typeof t.unref === 'function') t.unref(); } catch (e) {} };
function splashOpen() {
  if (!SPLASH_ON) return false;
  if (SPLASH && !SPLASH.isDestroyed()) return true;
  /* v936 — من الجهاز قبل أيّ شبكة: صور الباب المحفوظة والتحيّة واللغة وتوقيت المحطّة من آخر دخول · وتذكّر الاسم إن حُفظ */
  { const m = splashMeta(); splashLast = { photos: doorPhotos(), name: typeof m.name === 'string' ? m.name : '', lang: m.lang === 'en' ? 'en' : 'ar', tz: typeof m.tz === 'string' ? m.tz : 'Asia/Beirut', login: false }; }
  try {
    SPLASH = new BrowserWindow({ width: 880, height: 540, resizable: false, frame: false, show: true, center: true, title: 'TakeFlow TV', backgroundColor: '#0b1030', icon: ICON_WIN,
      autoHideMenuBar: true, fullscreenable: false, maximizable: false, minimizable: false,
      webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, devTools: DEVTOOLS, additionalArguments: ['--tf-splash'] } });
    try { SPLASH.setMenuBarVisibility(false); } catch (e) {}
    SPLASH.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    SPLASH.webContents.on('will-navigate', (ev) => ev.preventDefault());
    SPLASH.webContents.on('did-finish-load', () => splashSend({}));   /* ما وصل قبل أن تُرسم يُعاد */
    SPLASH.on('closed', () => { SPLASH = null; });
    SPLASH.loadFile(SPLASH_FILE);
  } catch (e) { console.error('splash', e.message); SPLASH = null; return false; }
  clearTimeout(bootHard); bootHard = setTimeout(() => bootShow('max'), SPLASH_MAX); unrefT(bootHard);
  return true;
}
/* الحال كاملةً في كلّ مرّة (الشاشة ترسم ما تعرفه): المرحلة · اللغة · توقيت المحطّة · الاسم · الإصدار · «ابدأ مع الجهاز» */
function splashSend(o) {
  splashLast = Object.assign({}, splashLast, (o && typeof o === 'object') ? o : {});
  if (!SPLASH || SPLASH.isDestroyed()) return false;
  let auto = false; try { auto = autoOn(); } catch (e) {}
  try { SPLASH.webContents.send('tf-splash-state', Object.assign({}, splashLast, { version: app.getVersion(), autostart: auto })); return true; } catch (e) { return false; }
}
function splashClose() { const s = SPLASH; SPLASH = null; try { if (s && !s.isDestroyed()) s.destroy(); } catch (e) {} }
function bootPending() { return SPLASH_ON && !bootShown && !!win && !win.isDestroyed(); }
/* النافذة الكبيرة تظهر مرّةً واحدة: جاهز · الدخول مطلوب · مهلة · طلب المستخدم — وشاشة البداية تُغلق */
function bootShow(why) {
  clearTimeout(bootSoft); clearTimeout(bootHard); bootSoft = bootHard = null;
  if (bootShown) return false;
  bootShown = true;
  try { if (win && !win.isDestroyed()) { if (win._tfMax) { win._tfMax = false; win.maximize(); } win.show(); win.focus(); } } catch (e) {}
  splashClose();
  return true;
}
const isSplash = (ev) => !!(SPLASH && !SPLASH.isDestroyed() && ev && ev.sender === SPLASH.webContents);
const BOOT_STAGES = ['page', 'auth', 'data', 'ready'];
/* الصفحة تقول أين وصلت — من صفحة المحطّة وحدها؛ «جاهز» يُظهر النافذة، و«الدخول مطلوب» كذلك (v936: صندوق الدخول في شاشة البداية) */
ipcMain.on('tf-boot', (ev, o) => {
  if (!fromApp(ev)) return;
  o = (o && typeof o === 'object') ? o : {};
  if (o.num === 'latn' || o.num === 'arab') { const m0 = splashMeta(); if (m0.num !== o.num) splashMetaSave({ num: o.num }); }   /* 1.9.29 (v2153) — نظام الأرقام من إعدادات البرنامج لصفحة «لا اتّصال» (قبل حارس الخطوات: كلّ خطوةٍ تحمله) */
  const stage = BOOT_STAGES.includes(o.stage) ? o.stage : '';
  if (!stage) return;
  if (BOOT_STAGES.indexOf(stage) < BOOT_STAGES.indexOf(splashLast.stage)) return;   /* لا رجوع إلى خطوةٍ سابقة في التحميل نفسه (إعادة التحميل تبدأ من net) */
  const st = { stage, busy: false };
  if (o.lang === 'ar' || o.lang === 'en') st.lang = o.lang;
  if (splashLangWant && st.lang && st.lang !== splashLangWant) { st.lang = splashLangWant; try { if (win && !win.isDestroyed()) win.webContents.send('tf-splash-lang', { lang: splashLangWant }); } catch (e) {} }
  else if (st.lang && st.lang === splashLangWant) splashLangWant = '';
  if (typeof o.tz === 'string' && /^[A-Za-z_]+\/[A-Za-z_]+$/.test(o.tz)) st.tz = o.tz;
  if (typeof o.name === 'string') st.name = o.name.slice(0, 40);
  /* v936 — صندوق الدخول: الصفحة تطلب الدخول وشاشة البداية قائمة ← يُدخَل منها (والنافذة تبقى مخفيّة) · الخطأ يُقال فيها ·
     show: الصفحة تحتاج المستخدم (رمز التحقّق · تغيير كلمة المرور) ← تظهر النافذة */
  if (stage === 'auth' && o.login === true) { st.login = true; st.name = ''; st.err = SPLASH_ERRS.includes(o.err) ? o.err : ''; const c = credSaved(); st.user = c ? c.u : ''; st.saved = !!c; st.keep = credCan(); clearTimeout(loginSafe);
    /* 1.9.10 (v959) — محمد: «لمّا نطرت شوي فتح صفحة دخول كبيرة». صندوق الدخول الصغير ينتظر صاحبه: لا مهلة تُظهر النافذة الكبيرة فوقه */
    clearTimeout(bootSoft); clearTimeout(bootHard); bootSoft = bootHard = null; }
  else st.login = false;
  splashSend(st);
  if (stage === 'data' || stage === 'ready') { if (st.name) { const _l0 = trayEn(); splashMetaSave({ name: st.name, lang: st.lang || 'ar', tz: st.tz || 'Asia/Beirut' }); if (_l0 !== trayEn()) { try { if (tray) tray.setContextMenu(trayMenu()); } catch (e) {} } } clearTimeout(loginSafe); }   /* 1.9.21 — لغة البرنامج تصل القائمة */
  else if (st.login) splashMetaSave({ name: '' });
  if (stage === 'ready') bootShow('ready');
  else if (stage === 'auth' && o.show === true) bootShow('page');
  else if (stage === 'auth' && o.login === true && !(SPLASH && !SPLASH.isDestroyed())) bootShow('login');
});
const SPLASH_ERRS = ['bad', 'empty', 'net', 'license'];
let loginSafe = null;
/* v936 — صندوق الدخول الصغير: الاسم وكلمة المرور من نافذة شاشة البداية وحدها، تُسلَّم لصفحة المحطّة كما لو كُتبت في بابها.
   كلمةٌ فارغة مع «محفوظة على هذا الجهاز» ← المحفوظة (تُقرأ هنا ولا تصل شاشة البداية أبداً). لا جواب خلال ١٥ ثانية ← تظهر النافذة */
function credSaved() {
  try {
    if (!credCan() || !fs.existsSync(CRED_FILE())) return null;
    const c = JSON.parse(safeStorage.decryptString(fs.readFileSync(CRED_FILE())));
    return c && c.host === new URL(CFG.url).host && c.u && c.p ? { u: String(c.u), p: String(c.p) } : null;
  } catch (e) { return null; }
}
ipcMain.on('tf-splash-login', (ev, o) => {
  if (!isSplash(ev) || !win || win.isDestroyed() || bootShown) return;
  let u = String((o && o.u) || '').trim().slice(0, 64), p = String((o && o.p) || '').slice(0, 256);
  if (!p) { const c = credSaved(); if (c && u && u.toLowerCase() === c.u.toLowerCase()) { u = c.u; p = c.p; } }
  if (!u || !p) { splashSend({ stage: 'auth', login: true, err: 'empty' }); return; }
  try { win.webContents.send('tf-splash-login', { u, p, keep: o && o.keep === true }); } catch (e) { bootShow('login'); return; }
  splashSend({ stage: 'auth', login: false, err: '', busy: true });
  clearTimeout(loginSafe); loginSafe = setTimeout(() => bootShow('login-wait'), 15000); unrefT(loginSafe);
});

/* ═══ v936 — صور «الباب» على الجهاز لشاشة البداية ═══
   الصفحة ترسل روابط صور الأوقات الأربعة (الصباح · الظهر · المساء · الليل) كما في إعدادات الباب، والغلاف ينزّلها مرّةً إلى
   userData/door ويعيد استعمالها من القرص في كلّ تشغيل — قبل أيّ شبكة. لا يُقبل إلّا مجلّد الباب العامّ في تخزين Supabase
   (https · *.supabase.co · /storage/v1/object/public/station-door/door/اسم.امتداد) · صورةٌ حقيقيّة (توقيع JPEG أو PNG أو WEBP) ·
   ٨ ميغابايت حدّاً · بلا تحويل (redirect) · الرابط نفسه لا يُنزَّل ثانيةً · الوقت الذي أُفرغ تُحذف صورته. */
const DOOR_DIR = () => path.join(app.getPath('userData'), 'door');
const DOOR_SLOTS = ['am', 'noon', 'pm', 'night'];
const DOOR_MAX = 8 * 1024 * 1024;
function doorUrlOk(u) {
  try {
    const x = new URL(String(u || ''));
    if (x.protocol !== 'https:' || x.port || x.username || x.password || x.search || x.hash) return '';
    if (!/^[a-z0-9-]{1,63}\.supabase\.(?:co|in)$/i.test(x.hostname)) return '';
    return /^\/storage\/v1\/object\/public\/station-door\/door\/[A-Za-z0-9_-]{1,80}\.(?:jpe?g|webp|png)$/i.test(x.pathname) ? x.href : '';
  } catch (e) { return ''; }
}
function doorKind(b) {
  if (!b || b.length < 12) return '';
  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'jpg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return 'png';
  if (b.slice(0, 4).toString('latin1') === 'RIFF' && b.slice(8, 12).toString('latin1') === 'WEBP') return 'webp';
  return '';
}
function splashMeta() { try { const m = JSON.parse(fs.readFileSync(path.join(DOOR_DIR(), 'splash.json'), 'utf8')); return (m && typeof m === 'object') ? m : {}; } catch (e) { return {}; } }
function splashMetaSave(o) { try { fs.mkdirSync(DOOR_DIR(), { recursive: true }); fs.writeFileSync(path.join(DOOR_DIR(), 'splash.json'), JSON.stringify(Object.assign(splashMeta(), o))); return true; } catch (e) { return false; } }
function doorPhotos() {
  const m = splashMeta(), out = {};
  for (const s of DOOR_SLOTS) {
    const f = m.files && m.files[s] && m.files[s].f;
    if (typeof f === 'string' && new RegExp('^door-' + s + '\\.(?:jpg|png|webp)$').test(f) && fs.existsSync(path.join(DOOR_DIR(), f))) out[s] = require('url').pathToFileURL(path.join(DOOR_DIR(), f)).href;
  }
  return out;
}
/* 1.9.13 (v991) — محمد: «ما طلعت الصور وقت الدخول». التنزيل كان بشبكة Node (fetch) لا بشبكة Chromium: على شبكة المحطّة (وكيلٌ أو
   شهاداتٌ من النظام) يفشل بصمت فلا تُحفظ صورة. الآن net.fetch من Electron (شبكة المتصفّح نفسها ووكيل النظام)، وإن لم تكن أو رفضت فـfetch كما كان. */
function doorFetch(u, o) {
  let nf = null; try { const n = require('electron').net; if (n && typeof n.fetch === 'function') nf = n.fetch.bind(n); } catch (e) { nf = null; }
  if (!nf) return fetch(u, o);
  return Promise.resolve().then(() => nf(u, o)).catch((e) => { if (o && o.signal && o.signal.aborted) throw e; return fetch(u, o); });
}
let doorBusy = false;
ipcMain.handle('tf-splash-photos', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  if (doorBusy) return { ok: false, error: 'busy' };
  const want = {};
  for (const p of (Array.isArray(o && o.photos) ? o.photos.slice(0, 4) : [])) { const sl = String((p && p.s) || ''), u = doorUrlOk(p && p.u); if (DOOR_SLOTS.includes(sl) && u && !want[sl]) want[sl] = u; }
  doorBusy = true;
  try {
    fs.mkdirSync(DOOR_DIR(), { recursive: true });
    const files = Object.assign({}, splashMeta().files || {}), got = [];
    for (const sl of DOOR_SLOTS) {
      const u = want[sl], cur = files[sl];
      if (!u) { delete files[sl]; continue; }
      if (cur && cur.u === u && fs.existsSync(path.join(DOOR_DIR(), String(cur.f || '')))) continue;
      delete files[sl];
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
      try {
        const r = await doorFetch(u, { signal: ctl.signal, redirect: 'error' });
        if (!r || !r.ok || Number((r.headers && r.headers.get && r.headers.get('content-length')) || 0) > DOOR_MAX) continue;
        const buf = Buffer.from(await r.arrayBuffer()), kind = doorKind(buf);
        if (!kind || buf.length > DOOR_MAX) continue;
        const f = 'door-' + sl + '.' + kind, fp = path.join(DOOR_DIR(), f);
        fs.writeFileSync(fp + '.part', buf); fs.renameSync(fp + '.part', fp);
        files[sl] = { u, f }; got.push(sl);
      } catch (e) { /* شبكة أو مهلة: يبقى الوقت بلا صورة */ } finally { clearTimeout(t); }
    }
    const used = new Set(Object.values(files).map((x) => x && x.f));
    for (const n of fs.readdirSync(DOOR_DIR())) if (/^door-/.test(n) && !used.has(n)) { try { fs.rmSync(path.join(DOOR_DIR(), n), { force: true }); } catch (e) {} }
    splashMetaSave({ files });
    /* 1.9.12 (v970) — أوّل تشغيلٍ على جهاز: الصور تصل من صفحة الدخول وشاشة البداية ما زالت ظاهرة — تُعرض فوراً لا في المرّة القادمة */
    if (got.length) { try { splashSend({ photos: doorPhotos() }); } catch (e) {} }
    return { ok: true, slots: Object.keys(files), got };
  } catch (e) { return { ok: false, error: 'write' }; } finally { doorBusy = false; }
});

/* أوامر شاشة البداية — من نافذتها وحدها */
ipcMain.on('tf-splash-cmd', (ev, o) => {
  if (!isSplash(ev)) return;
  const c = String((o && o.cmd) || '');
  if (c === 'lang') { const l = o && o.lang === 'en' ? 'en' : 'ar'; splashLangWant = l; splashMetaSave({ lang: l }); splashSend({ lang: l }); try { if (win && !win.isDestroyed()) win.webContents.send('tf-splash-lang', { lang: l }); } catch (e) {} try { if (tray) tray.setContextMenu(trayMenu()); } catch (e) {} /* 1.9.21 — القائمة بجانب الساعة بلغتها */ return; }   /* 1.9.10 (v959) — اللغة من شاشة البداية */
  if (c === 'retry') { bootFailed = false; clearTimeout(loginSafe); try { if (win && !win.isDestroyed()) win.loadURL(SCREEN ? screenUrl() : CFG.url); } catch (e) {} }
  else if (c === 'open') bootShow('user');
  else if (c === 'quit') { quitting = true; app.quit(); }
  else if (c === 'autostart') {
    try { autoSet(o && o.on === true); if (tray) tray.setContextMenu(trayMenu()); } catch (e) { console.error('autostart', e.message); }
    splashSend({});
  }
});

/* ═══════════════════════════════════════════════════════════════════
   الغلاف 1.2 (v578) — المسار التلقائيّ · التحقّق · المراقبة · المعاينة · Avid
   TakeFlow Tv - تصميم وتطوير محمد قندقلي
   ═══════════════════════════════════════════════════════════════════ */
const PLAY_EXT = { mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', mp3: 'audio/mpeg', m4a: 'audio/mp4',
  aac: 'audio/aac', wav: 'audio/wav', ogg: 'audio/ogg', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };
const PROXY_EXT = ['mxf', 'mpg', 'mpeg', 'mts', 'm2ts', 'ts', 'avi', 'mkv', 'wmv', 'flv', 'dv', 'vob', 'mov'];
const extOf = (p) => path.extname(String(p || '')).slice(1).toLowerCase();
const isMedia = (p) => !!PLAY_EXT[extOf(p)] || PROXY_EXT.includes(extOf(p));
/* مسار ويندوز (قرص أو شبكة) يُركَّب بقواعد ويندوز حتّى في الفحص على غيره */
const PX = (p) => (/^[a-zA-Z]:[\\/]|^\\\\/.test(String(p || '')) ? path.win32 : path);
const within = (pr, ms) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error('timeout'), { code: 'ETIMEOUT' })), ms))]);
/* جزءٌ من اسم مجلّد: لا محارف ممنوعة في ويندوز، ولا نقطة أو فراغ في آخره، ولا اسمٌ محجوز */
function seg(s, n) {
  let v = String(s == null ? '' : s).replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 60).replace(/[. ]+$/, '');
  if (/^(con|prn|aux|nul|com\d|lpt\d)$/i.test(v)) v = '_' + v;
  return v;
}
const errOf = (e) => (e && (e.code === 'ENOENT' ? 'not_found' : e.code === 'ETIMEOUT' ? 'timeout' : (e.code === 'EACCES' || e.code === 'EPERM') ? 'denied' : 'unreachable')) || 'unreachable';
/* المجلّد ← أحدث ملفّ وسائط فيه (التسليم يُكتب مجلّداً غالباً) */
async function mediaIn(p) {
  const st = await within(fs.promises.stat(p), 6000);
  if (!st.isDirectory()) return { file: p, st };
  const names = (await within(fs.promises.readdir(p), 6000)).filter((n) => !/^[.~]/.test(n) && isMedia(n));
  let best = null;
  for (const n of names.slice(0, 300)) {
    try { const f = PX(p).join(p, n), s2 = await fs.promises.stat(f); if (s2.isFile() && (!best || s2.mtimeMs > best.st.mtimeMs)) best = { file: f, st: s2 }; } catch (e) {}
  }
  if (!best) throw Object.assign(new Error('no media'), { code: 'NOMEDIA' });
  return best;
}

/* ═══ 1.3.1 — وكيل صور النشرة: العين واليد على هذا الجهاز، والعقل في الصفحة ═══
   محمد: «أيّ حساب مصمّم يحطّ الفولدر… بس يشتغل البرنامج يشتغل الوكيل… وبالآخر موافقة المصمّم».
   1.3 كان يقصّ هنا من الوسط ويكتب مباشرةً. الآن:
   · الغلاف يراقب مجلّدات المشاهد ليومها (كلّ خمس ثوانٍ، والملفّ «وصل» حين يثبت حجمه في فحصين —
     لا fs.watch: المراقبة على SMB لا تُعتمد) ويبلّغ الصفحة بكلّ صورةٍ جديدة (tf-agent-file).
   · الصفحة تحجز الصورة في القاعدة (جهازٌ واحد يعالجها وإن كان الوكيل على عشرة أجهزة)، وتكشف الوجوه
     وتقترح القصّ، وترفع معاينةً للمراجعة — والمصمّم يوافق من أيّ مكان (البرنامج · تيليغرام).
   · بعد الموافقة ترسم الصفحة المقاسات بمصنع الصور وتطلب من الغلاف كتابتها (tf-agent-write).
   والغلاف لا يقرأ إلّا من جذر المصدر ولا يكتب إلّا في الوجهات — ما تقوله الصفحة لا يوسّع ذلك.
   · يبدأ وحده مع البرنامج لكلّ حسابٍ مخوَّل، إلّا إن أوقفه صاحب الجهاز («أوقف على هذا الجهاز»). */
const AGENT = { on: false, cfg: null, timer: null, seen: new Map(), busy: false, day: '', mk: '', found: [], n: 0 };
const AG_IMG = /\.(jpe?g|png)$/i;
const AG_MAX = 80 * 1048576;
/* 1.5.0 — يوم البثّ يبدأ بساعة بدء اليوم في سياسة المحطّة (الرَّن داون · ٦ افتراضاً) لا بمنتصف الليل:
   بين منتصف الليل والسادسة صباحاً الصورة ليوم البثّ السابق — المجلّد المراقَب ويوم الحجز في القاعدة (air_day) يومٌ واحد */
function agDay(fmt, d, startH) {
  d = d || new Date(Date.now() - (Number.isInteger(startH) && startH > 0 && startH <= 12 ? startH : 0) * 3600000); const p = (x) => String(x).padStart(2, '0');
  const Y = d.getFullYear(), M = p(d.getMonth() + 1), D = p(d.getDate());
  return fmt === 'DD-MM-YYYY' ? D + '-' + M + '-' + Y : fmt === 'YYYYMMDD' ? Y + M + D : fmt === 'DD.MM.YYYY' ? D + '.' + M + '.' + Y : Y + '-' + M + '-' + D;
}
function agFill(pat, v) { return String(pat || '').replace(/\{(day|segment|bulletin|size|n)\}/g, (_, k) => seg(v[k] || '', 60) || '_'); }
function agJoin(root, rel) { const X = PX(root); return X.join(root, ...String(rel || '').split(/[\\/]+/).filter(Boolean)); }
/* الاسم: الرمز كلمةٌ كاملة («main01» اسمٌ لا مقاس · «full» و«w2» مقاسان · الرمز فيه حرفٌ دائماً — agValid)،
   والرقم يُقرأ بعد نزع الرمز: «w2-5» رقمها 5 لا 2 */
function agParse(base, sizes) {
  const b = String(base || '').trim();
  const words = b.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const z = sizes.find((s) => words.includes(s.token.toLowerCase()));
  const rest = z ? b.replace(new RegExp('(^|[^a-z0-9])' + z.token + '(?=[^a-z0-9]|$)', 'i'), '$1') : b;
  const m = rest.match(/(\d+)/);
  const n = m ? m[1] : (seg(b, 30) || 'x');
  return { n, size: z ? z.id : '' };
}
function agValid(c) {
  if (!c || typeof c !== 'object') return null;
  const mine = (c.mine && typeof c.mine === 'object') ? c.mine : {};
  const src = String((mine.src && PATH_OK.test(String(mine.src))) ? mine.src : (c.src || ''));
  if (!PATH_OK.test(src)) return null;
  const tok = /^(?=[^a-z]*[a-z])[a-z0-9]{1,16}$/i;   /* حرفٌ واحدٌ على الأقلّ: «3.jpg» رقمٌ لا رمز */
  const sizes = (Array.isArray(c.sizes) ? c.sizes : []).slice(0, 12).map((s) => ({ id: seg(s.id, 20), name: seg(s.name, 40), token: String(s.token || ''), w: Math.round(+s.w), h: Math.round(+s.h) }))
    .filter((s) => s.id && tok.test(s.token) && s.w >= 16 && s.w <= 8000 && s.h >= 16 && s.h <= 8000);
  const want = Array.isArray(mine.segs) ? mine.segs.map(String) : [];
  const segments = (Array.isArray(c.segments) ? c.segments : []).slice(0, 20).map((s) => ({ id: seg(s.id, 20), name: seg(s.name, 40), dir: seg(s.dir || s.name, 60) }))
    .filter((s) => s.id && s.dir && (!want.length || want.includes(s.id)));
  const dests = (Array.isArray(c.dests) ? c.dests : []).slice(0, 60).map((d) => ({ id: seg(d.id, 20), name: seg(d.name, 40), path: String(d.path || ''),
    sizes: (Array.isArray(d.sizes) ? d.sizes : []).map(String), segs: (Array.isArray(d.segs) ? d.segs : []).map(String) })).filter((d) => d.id && d.name && PATH_OK.test(d.path));
  if (!sizes.length || !segments.length) return null;
  const pat = (v, def) => (/^[^:*?"<>|]{1,120}$/.test(String(v || '')) && !/\.\./.test(String(v)) ? String(v) : def);
  const dsh = Math.round(Number(c.dayStart));   /* 1.5.0 — ساعة بدء يوم البثّ (٠–١٢) — بلاها منتصف الليل كما كان */
  return { src, custom: src !== String(c.src || ''), sizes, segments, dests, dayFmt: String(c.dayFmt || 'YYYY-MM-DD'), dayStart: Number.isInteger(dsh) && dsh >= 0 && dsh <= 12 ? dsh : 0,
    srcPattern: pat(c.srcPattern, '{day}\\{segment}'), outPattern: pat(c.outPattern, '{day}\\{bulletin}\\{segment}\\{size}'), filePattern: pat(c.filePattern, '{bulletin}_{segment}_{n}_{size}'),
    oldKeep: [1, 3, 7, 14, 30].includes(Math.round(Number(c.oldKeep))) ? Math.round(Number(c.oldKeep)) : 7 };   /* 1.9.16 (v1117) — كم يوماً تبقى النسخ السابقة في _old */
}
/* داخل الجذر فعلاً: المسار المطبَّع يبدأ بالجذر وفاصلٍ — لا «..» ولا جذرٌ يشبهه («\\NEWS\gfx2» ليس داخل «\\NEWS\gfx») */
function agInside(root, p) {
  const X = PX(root); const r = X.resolve(String(root || '')), q = X.resolve(String(p || ''));
  const win = X === path.win32, a = win ? r.toLowerCase() : r, b = win ? q.toLowerCase() : q;
  return b === a || b.startsWith(a.endsWith(X.sep) ? a : a + X.sep);
}
function agState() {
  const c = AGENT.cfg;
  return { on: AGENT.on, paused: !!CFG.agentPaused, day: AGENT.day, n: AGENT.n, custom: !!(c && c.custom), src: c ? c.src : '',
    segs: c ? c.segments.map((s) => s.id) : [], found: AGENT.found.slice(0, 30),
    watching: c ? c.segments.map((s) => agJoin(c.src, agFill(c.srcPattern, { day: agDay(c.dayFmt, null, c.dayStart), segment: s.dir }))) : [] };
}
function agEmit(e) {
  AGENT.found.unshift(e); if (AGENT.found.length > 60) AGENT.found.length = 60; AGENT.n++;
  try { if (win && !win.isDestroyed()) win.webContents.send('tf-agent-file', e); } catch (x) {}
}
/* ═══ 1.9.16 (v1117) — تنظيف _old: النسخ السابقة (base_YYYYMMDD-HHMMSS.ext — ما يكتبه الوكيل وحده) الأقدم من oldKeep يوماً تُحذف
   من _old في كلّ وجهةٍ مُعلنة — مرّةً كلّ ستّ ساعات. ملفٌّ لا يطابق ختم الوكيل لا يُمسّ، ولا مجلّدٌ خارج الوجهات. ═══ */
const AG_OLD_RE = /_\d{8}-\d{6}\.[A-Za-z0-9]{1,5}$/;
async function agOldClean(force) {
  const c = AGENT.cfg; if (!c || !Array.isArray(c.dests)) return { ok: false, n: 0 };
  if (!force && AGENT.oldAt && Date.now() - AGENT.oldAt < 6 * 3600000) return { ok: true, n: 0, skipped: true };
  AGENT.oldAt = Date.now();
  const keep = (c.oldKeep || 7) * 86400000, now = Date.now(); let n = 0;
  for (const d of c.dests) {
    const od = PX(d.path).join(d.path, '_old');
    let names = []; try { names = await within(fs.promises.readdir(od), 6000); } catch (e) { continue; }
    for (const nm of names.slice(0, 2000)) {
      if (!AG_OLD_RE.test(nm)) continue;
      const f = PX(od).join(od, nm);
      try { const st = await within(fs.promises.stat(f), 6000); if (st.isFile() && now - st.mtimeMs > keep) { await within(fs.promises.unlink(f), 6000); n++; } } catch (e) {}
    }
  }
  AGENT.oldN = (AGENT.oldN || 0) + n;
  return { ok: true, n };
}
ipcMain.handle('tf-agent-oldclean', async (ev) => fromApp(ev) ? await agOldClean(true) : { ok: false, error: 'origin' });
async function agTick() {
  if (!AGENT.on || !AGENT.cfg || AGENT.busy) return;
  agOldClean(false).catch(() => {});   /* 1.9.16 */
  AGENT.busy = true;
  try {
    const c = AGENT.cfg, day = agDay(c.dayFmt, null, c.dayStart);
    if (day !== AGENT.day) { AGENT.day = day; AGENT.seen.clear(); }
    /* 1.5.0 — مجلّدات اليوم مع بداية يوم البثّ ومع كلّ إعدادٍ جديد (جذرٌ أو مشهدٌ أُضيف في منتصف اليوم) — مرّةً لكلّ حال */
    const mk = day + '|' + c.src + '|' + c.srcPattern + '|' + c.segments.map((s) => s.dir).join('|');
    /* 1.9.15 (v1111) — ما تعذّر إنشاؤه (الشبكة انقطعت مع بداية اليوم) يُعاد كلّ دقيقة حتّى ينجح — كان مرّةً واحدة فيبقى اليوم بلا مجلّدات */
    if (mk !== AGENT.mk && Date.now() >= (AGENT.mkAt || 0)) { const bad = await agMkDay(c, day); if (bad) AGENT.mkAt = Date.now() + 60000; else { AGENT.mk = mk; AGENT.mkAt = 0; } }
    for (const sg of c.segments) {
      const dir = agJoin(c.src, agFill(c.srcPattern, { day, segment: sg.dir }));
      let names = [];
      try { names = await within(fs.promises.readdir(dir), 6000); } catch (e) { continue; }   /* مجلّد اليوم لم يُنشأ بعد */
      for (const nm of names) {
        if (!AG_IMG.test(nm) || /^[.~]/.test(nm)) continue;
        const f = PX(dir).join(dir, nm);
        let st; try { st = await within(fs.promises.stat(f), 6000); } catch (e) { continue; }
        if (!st.isFile() || st.size > AG_MAX || st.size <= 0) continue;
        const k = f.toLowerCase(), prev = AGENT.seen.get(k);
        if (prev && prev.done && prev.mtime === st.mtimeMs && prev.size === st.size) continue;
        if (prev && !prev.done && prev.size === st.size) {
          AGENT.seen.set(k, { done: true, mtime: st.mtimeMs, size: st.size });
          const base = PX(f).basename(f).replace(/\.[^.]+$/, ''), pr = agParse(base, c.sizes);
          const key = require('crypto').createHash('sha1').update(f.toLowerCase() + '|' + st.size + '|' + Math.round(st.mtimeMs)).digest('hex').slice(0, 24);
          agEmit({ at: Date.now(), key, path: f, file: PX(f).basename(f), name: base, seg: sg.id, segName: sg.name, segDir: sg.dir, n: pr.n, size: pr.size, bytes: st.size, day });
        } else if (!prev || prev.size !== st.size || (prev.done && prev.mtime !== st.mtimeMs)) {
          AGENT.seen.set(k, { done: false, size: st.size });   /* أوّل رؤية أو ما زال يُنسخ أو استُبدل */
        }
      }
    }
  } finally { AGENT.busy = false; }
}
/* 1.5.0 — مجلّد اليوم ومجلّد كلّ مشهد يُنشآن وحدهما مع بداية يوم البثّ — داخل جذر المصدر وحده، وما يتعذّر يُترك
   (مصدرٌ للقراءة وحدها على الشبكة لا يوقف المراقبة) */
async function agMkDay(c, day) {
  let bad = 0;
  for (const sg of c.segments) {
    const dir = agJoin(c.src, agFill(c.srcPattern, { day, segment: sg.dir }));
    if (!agInside(c.src, dir)) continue;
    try { await within(fs.promises.mkdir(dir, { recursive: true }), 6000); } catch (e) { bad++; }
  }
  return bad;   /* 1.9.15 — كم تعذّر */
}
function agStart(cfg) {
  AGENT.cfg = cfg; AGENT.on = true;
  if (AGENT.timer) clearInterval(AGENT.timer);
  AGENT.timer = setInterval(() => { agTick().catch(() => {}); }, 5000);
  agTick().catch(() => {});
}
function agStop() { AGENT.on = false; if (AGENT.timer) clearInterval(AGENT.timer); AGENT.timer = null; }
function agSaveCfg(patch) {
  try {
    const f = path.join(app.getPath('userData'), 'config.json');
    let cur = {}; try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
    Object.assign(cur, patch); Object.assign(CFG, patch);
    fs.writeFileSync(f, JSON.stringify(cur, null, 2));
  } catch (e) { console.error('agent cfg', e.message); }
}
/* الصفحة ترسل الإعداد مع كلّ دخولٍ لحسابٍ مخوَّل (auto) — فيبدأ الوكيل وحده ما لم يُوقفه صاحب الجهاز.
   mine: ما يخصّ هذا الجهاز (مشاهده · مجلّدٌ خاصّ بدل جذر المحطة) — محفوظٌ هنا لا في القاعدة */
ipcMain.handle('tf-agent-set', (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = o || {};
  if (o.mine && typeof o.mine === 'object') {
    const m = { segs: Array.isArray(o.mine.segs) ? o.mine.segs.map((x) => seg(x, 20)).filter(Boolean).slice(0, 20) : [], src: (o.mine.src && PATH_OK.test(String(o.mine.src))) ? String(o.mine.src) : '' };
    agSaveCfg({ agentMine: m });
  }
  if (o.enable === false) { agStop(); agSaveCfg({ agentPaused: true }); return Object.assign({ ok: true }, agState()); }
  if (o.enable === true) agSaveCfg({ agentPaused: false });
  if (!o.cfg) return Object.assign({ ok: true }, agState());
  const cfg = agValid(Object.assign({}, o.cfg, { mine: CFG.agentMine || {} }));
  if (!cfg) { agStop(); return Object.assign(agState(), { ok: false, error: 'bad_config' }); }
  AGENT.cfg = cfg;
  if (CFG.agentPaused || !(o.auto === true || o.enable === true || AGENT.on)) return Object.assign({ ok: true }, agState());
  agStart(cfg);
  return Object.assign({ ok: true }, agState());
});
ipcMain.handle('tf-agent-state', (ev) => fromApp(ev) ? Object.assign({ ok: true, mine: CFG.agentMine || { segs: [], src: '' } }, agState()) : { ok: false, error: 'origin' });
/* القراءة: من جذر المصدر وحده، صورةٌ بامتدادها، وبحدٍّ للحجم */
ipcMain.handle('tf-agent-read', async (ev, p) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const c = AGENT.cfg, f = String(p || '');
  if (!c || !PATH_OK.test(f) || !AG_IMG.test(f) || !agInside(c.src, f)) return { ok: false, error: 'bad_path' };
  try {
    const st = await within(fs.promises.stat(f), 8000);
    if (!st.isFile() || st.size > AG_MAX) return { ok: false, error: 'too_big' };
    const buf = await within(fs.promises.readFile(f), 30000);
    return { ok: true, bytes: new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength), size: st.size, mtime: st.mtimeMs };
  } catch (e) { return { ok: false, error: errOf(e) }; }
});
/* الكتابة: داخل وجهةٍ من الإعداد وحده، باسمٍ مؤقّت .tfpart ثمّ إعادة التسمية (لا يلتقط برنامج البثّ نصف صورة) */
/* ═══ 1.9.14 (v1018) — النسخ الاحتياطيّ اليوميّ: الأدمن يختار مجلّداً مرّةً (محلّيّاً أو على الشبكة)، والبرنامج يكتب فيه
   كلّ يوم نسخةً مضغوطة باسمٍ واضح: TakeFlow_<المحطّة>_نسخة_YYYY-MM-DD_HHMM.zip — تُكتب مؤقّتاً ثمّ تُعاد قراءتها وتُطابَق
   بصمتها (SHA-256) قبل أن تأخذ اسمها. التنظيف: آخر نسخةٍ لكلّ يومٍ من ٣٠ يوماً، ولكلّ أسبوعٍ من ١٢ أسبوعاً، ونسخ
   «قبل الاسترجاع» ٩٠ يوماً. الأسماء والمجلّد من الإعداد وحده — لا مسار من الصفحة. ═══ */
const BK_RE = /^TakeFlow_[^\\/:*?"<>|\r\n]{1,60}_نسخة_(\d{4})-(\d{2})-(\d{2})_(\d{2})(\d{2})(_قبل-الاسترجاع)?\.zip$/;
const BK_MAX = 512 * 1024 * 1024;
function bkDir() { return (CFG.backup && typeof CFG.backup.dir === 'string' && PATH_OK.test(CFG.backup.dir)) ? CFG.backup.dir : ''; }
/* 1.9.17 (v1144) — النسخة الثانية (المرآة): مجلّدٌ ثانٍ يختاره الأدمن (قرصٌ آخر أو مجلّد شبكة). كلّ نسخةٍ تُكتب في الأوّل
   ثمّ تُنسخ إليه بالطريقة نفسها: اسمٌ مؤقّت ثمّ قراءةٌ ومطابقة البصمة ثمّ الاسم — وفشلها لا يُسقط النسخة الأولى بل يُقال.
   التنظيف بالقواعد نفسها في المجلّدين. والاسترجاع يقرأ من الثاني إن تعذّر الأوّل. */
function bkMirror() { const m = CFG.backup && CFG.backup.mirror; return (typeof m === 'string' && PATH_OK.test(m) && path.resolve(m) !== path.resolve(bkDir() || '.')) ? m : ''; }
function bkSave(patch) {
  CFG.backup = Object.assign({}, CFG.backup || {}, patch);
  const f = path.join(app.getPath('userData'), 'config.json');
  let cur = {};
  try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
  cur.backup = CFG.backup;
  try { fs.writeFileSync(f, JSON.stringify(cur, null, 2)); } catch (e) {}
}
async function bkList(d) {
  const dir = d === undefined ? bkDir() : d; if (!dir) return [];
  let names = [];
  try { names = await within(fs.promises.readdir(dir), 8000); } catch (e) { return []; }
  const out = [];
  for (const n of names) {
    if (!BK_RE.test(n)) continue;
    try { const st = await within(fs.promises.stat(PX(dir).join(dir, n)), 6000); out.push({ name: n, size: st.size, mtime: st.mtimeMs }); } catch (e) {}
  }
  return out.sort((a, b) => b.name.localeCompare(a.name));
}
ipcMain.handle('tf-backup-pick', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  try {
    const r = await dialog.showOpenDialog(win && !win.isDestroyed() ? win : undefined, { title: 'مجلّد النسخ الاحتياطيّ', properties: ['openDirectory', 'createDirectory'], defaultPath: bkDir() || undefined });
    if (!r || r.canceled || !r.filePaths || !r.filePaths[0]) return { ok: false, error: 'canceled' };
    const v = r.filePaths[0];
    if (!PATH_OK.test(v)) return { ok: false, error: 'bad_path' };
    const probe = PX(v).join(v, '.tf-probe-' + crypto.randomBytes(4).toString('hex') + '.tmp');
    try { await within(fs.promises.writeFile(probe, 'ok'), 8000); await within(fs.promises.unlink(probe), 8000); } catch (e) { return { ok: false, error: errOf(e) }; }   /* يُكتب فيه فعلاً */
    bkSave({ dir: v });
    return { ok: true, dir: v };
  } catch (e) { return { ok: false, error: 'failed' }; }
});
ipcMain.handle('tf-backup-state', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const mir = bkMirror(), B = CFG.backup || {};
  const FM = bkDir() ? await bkfLoad() : null;   /* 1.9.26 (v1951) — ونسخ الملفّات: العدد ووقت آخر جولة أو سبب توقّفها */
  return { ok: true, dir: bkDir(), auto: !(B.auto === false), files: await bkList(),
    mirror: mir, mirrorFiles: mir ? (await bkList(mir)).length : 0, mirrorLast: mir ? (B.mirrorLast || 0) : 0, mirrorErr: mir ? String(B.mirrorErr || '') : '',
    fileCopy: FM ? { count: Object.keys(FM.files).length, last: FM.last, err: FM.err } : null };
});
/* 1.9.17 — اختيار المجلّد الثاني أو إلغاؤه: يُختبر بملفٍّ يُكتب ويُحذف، ولا يكون المجلّد الأوّل نفسه */
ipcMain.handle('tf-backup-mirror', async (ev, op) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  if (op === 'clear') { bkSave({ mirror: '', mirrorErr: '', mirrorLast: 0 }); return { ok: true, mirror: '' }; }
  if (!bkDir()) return { ok: false, error: 'no_dir' };
  try {
    const r = await dialog.showOpenDialog(win && !win.isDestroyed() ? win : undefined, { title: 'المجلّد الثاني للنسخ الاحتياطيّ', properties: ['openDirectory', 'createDirectory'], defaultPath: bkMirror() || undefined });
    if (!r || r.canceled || !r.filePaths || !r.filePaths[0]) return { ok: false, error: 'canceled' };
    const v = r.filePaths[0];
    if (!PATH_OK.test(v)) return { ok: false, error: 'bad_path' };
    if (path.resolve(v) === path.resolve(bkDir())) return { ok: false, error: 'same_dir' };
    const probe = PX(v).join(v, '.tf-probe-' + crypto.randomBytes(4).toString('hex') + '.tmp');
    try { await within(fs.promises.writeFile(probe, 'ok'), 8000); await within(fs.promises.unlink(probe), 8000); } catch (e) { return { ok: false, error: errOf(e) }; }
    bkSave({ mirror: v, mirrorErr: '' });
    return { ok: true, mirror: v };
  } catch (e) { return { ok: false, error: 'failed' }; }
});
/* الكتابة الآمنة في مجلّد: مؤقّتاً ثمّ قراءةٌ ومطابقة البصمة ثمّ الاسم */
async function bkPut(dir, name, buf, sha) {
  const dest = PX(dir).join(dir, name), tmp = dest + '.tfpart';
  try {
    await within(fs.promises.writeFile(tmp, buf), 120000);
    const back = await within(fs.promises.readFile(tmp), 120000);
    if (crypto.createHash('sha256').update(back).digest('hex') !== sha) { try { await fs.promises.unlink(tmp); } catch (x) {} return { ok: false, error: 'verify_failed' }; }
    await within(fs.promises.rename(tmp, dest), 8000);
    return { ok: true, out: dest, size: back.length };
  } catch (e) { try { await fs.promises.unlink(tmp); } catch (x) {} return { ok: false, error: errOf(e) }; }
}
ipcMain.handle('tf-backup-auto', (ev, on) => { if (!fromApp(ev)) return { ok: false, error: 'origin' }; bkSave({ auto: on !== false }); return { ok: true, auto: on !== false }; });
ipcMain.handle('tf-backup-write', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = o || {};
  const dir = bkDir(), name = String(o.name || ''), sha = String(o.sha || '');
  if (!dir) return { ok: false, error: 'no_dir' };
  if (!BK_RE.test(name) || !/^[0-9a-f]{64}$/.test(sha)) return { ok: false, error: 'bad_name' };
  const bytes = o.bytes;
  if (!bytes || typeof bytes.byteLength !== 'number' || bytes.byteLength < 64 || bytes.byteLength > BK_MAX) return { ok: false, error: 'bad_data' };
  const dest = PX(dir).join(dir, name), tmp = dest + '.tfpart';
  try {
    const buf = Buffer.from(bytes.buffer ? new Uint8Array(bytes.buffer, bytes.byteOffset || 0, bytes.byteLength) : bytes);
    await within(fs.promises.writeFile(tmp, buf), 120000);
    const back = await within(fs.promises.readFile(tmp), 120000);   /* التحقّق: ما كُتب هو ما أُرسل */
    const got = crypto.createHash('sha256').update(back).digest('hex');
    if (got !== sha) { try { await fs.promises.unlink(tmp); } catch (x) {} return { ok: false, error: 'verify_failed' }; }
    await within(fs.promises.rename(tmp, dest), 8000);
    bkSave({ last: Date.now(), lastName: name });
    /* 1.9.17 — والنسخة الثانية: فشلها يُقال ولا يُسقط الأولى */
    const mir = bkMirror(); let mirror = null;
    if (mir) { mirror = await bkPut(mir, name, back, sha); bkSave(mirror.ok ? { mirrorLast: Date.now(), mirrorErr: '' } : { mirrorErr: mirror.error || 'failed' }); }
    return { ok: true, out: dest, size: back.length, mirror };
  } catch (e) { try { await fs.promises.unlink(tmp); } catch (x) {} return { ok: false, error: errOf(e) }; }
});
ipcMain.handle('tf-backup-read', async (ev, name) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const dir = bkDir(), mir = bkMirror(); name = String(name || '');
  if (!dir || !BK_RE.test(name)) return { ok: false, error: 'bad_name' };
  try { const b = await within(fs.promises.readFile(PX(dir).join(dir, name)), 120000); return { ok: true, bytes: new Uint8Array(b) }; }
  catch (e) {
    if (mir) { try { const b = await within(fs.promises.readFile(PX(mir).join(mir, name)), 120000); return { ok: true, bytes: new Uint8Array(b), from: 'mirror' }; } catch (x) {} }   /* 1.9.17 — من الثانية إن تعذّرت الأولى */
    return { ok: false, error: errOf(e) };
  }
});
ipcMain.handle('tf-backup-prune', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const dir = bkDir(); if (!dir) return { ok: false, error: 'no_dir' };
  const a = await bkPrune(dir), mir = bkMirror();
  const b = mir ? await bkPrune(mir) : null;   /* 1.9.17 — والمجلّد الثاني بالقواعد نفسها */
  return { ok: true, removed: a.removed, kept: a.kept, mirror: b };
});
async function bkPrune(dir) {
  const files = await bkList(dir), now = Date.now(), keep = new Set(), days = new Set(), weeks = new Set();
  for (const f of files) {   /* الأحدث أوّلاً */
    const m = BK_RE.exec(f.name); if (!m) continue;
    const d = Date.UTC(+m[1], +m[2] - 1, +m[3]), age = (now - d) / 864e5;
    if (m[6]) { if (age <= 90) keep.add(f.name); continue; }
    const dk = m[1] + m[2] + m[3], wk = Math.floor((d / 864e5 + 3) / 7);
    if (age <= 30) { if (!days.has(dk)) { days.add(dk); keep.add(f.name); } continue; }   /* آخر نسخةٍ لكلّ يوم — والباقي من اليوم نفسه يُحذف */
    if (age <= 84 && !weeks.has(wk)) { weeks.add(wk); keep.add(f.name); }
  }
  if (files[0]) keep.add(files[0].name);   /* الأحدث يبقى دائماً */
  let n = 0;
  for (const f of files) if (!keep.has(f.name)) { try { await within(fs.promises.unlink(PX(dir).join(dir, f.name)), 8000); n++; } catch (e) {} }
  return { removed: n, kept: keep.size };
}
/* ═══ 1.9.26 (v1951) — نسخ الملفّات: ما في مخازن المحطّة الأربعة (مرفقات الطلبات والرسائل وصور المحرّر والهويّة) يُنزَّل
   إلى <مجلّد النسخ>/files/<المخزن>/<المسار> — الجديد وحده كلّ يوم. لكلّ ملفٍّ سطرٌ في files/manifest.json بمساره في التخزين
   وحجمه وبصمته ووقته، فلا يُعاد تنزيل ما نُزّل ويُعرف فوراً إن نقص ملفّ. الكتابة كالنسخة: مؤقّتاً ثمّ قراءةٌ ومطابقة البصمة
   ثمّ الاسم، وفي المجلّد الثاني أيضاً إن اختير. المخزن والمسار يُفحصان هنا (لا «..» ولا مسارٌ مطلق) — لا يُكتب خارج files. ═══ */
const BKF_BUCKETS = ['request-files', 'chat-files', 'online-images', 'station-assets', 'station-door'];   /* v1953 — station-door: صور صفحة الدخول */
const BKF = { man: null, dirty: 0 };
function bkfPathOk(p) { return typeof p === 'string' && p.length > 0 && p.length <= 400 && !/[\\\u0000-\u001f]/.test(p) && !p.startsWith('/') && !p.split('/').some((x) => x === '' || x === '.' || x === '..'); }
/* اسم الملفّ على القرص: كلّ جزءٍ بلا محارف ممنوعة في Windows — وإن تغيّر الاسم أُضيفت بصمةٌ قصيرة كي لا يلتقي اسمان */
function bkfLocal(bucket, p) {
  const parts = p.split('/').map((x) => { const v = seg(x, 120) || '_'; if (v === x) return v; const t = '~' + crypto.createHash('sha1').update(x).digest('hex').slice(0, 6), m = /^(.+)(\.[A-Za-z0-9]{1,8})$/.exec(v); return m ? m[1] + t + m[2] : v + t; });
  return [bucket].concat(parts);
}
function bkfRoot(d) { return PX(d).join(d, 'files'); }
async function bkfLoad() {
  if (BKF.man && BKF.man.dir === bkDir()) return BKF.man;
  const dir = bkDir(); BKF.man = { dir, files: {}, last: 0, err: '' }; BKF.dirty = 0;
  if (!dir) return BKF.man;
  try { const j = JSON.parse(await within(fs.promises.readFile(PX(dir).join(bkfRoot(dir), 'manifest.json'), 'utf8'), 20000)); if (j && j.files && typeof j.files === 'object') Object.assign(BKF.man, { files: j.files, last: Number(j.last) || 0, err: String(j.err || '') }); } catch (e) {}
  return BKF.man;
}
async function bkfFlush(dirs) {
  const M = BKF.man; if (!M || !M.dir) return { ok: false, error: 'no_dir' };
  const body = JSON.stringify({ app: 'TakeFlow TV', kind: 'files', last: M.last, err: M.err, count: Object.keys(M.files).length, files: M.files }, null, 1);
  let res = { ok: true };
  for (const d of dirs || [M.dir]) {
    const f = PX(d).join(bkfRoot(d), 'manifest.json'), tmp = f + '.tfpart';
    try { await within(fs.promises.mkdir(bkfRoot(d), { recursive: true }), 8000); await within(fs.promises.writeFile(tmp, body), 30000); await within(fs.promises.rename(tmp, f), 8000); }
    catch (e) { try { await fs.promises.unlink(tmp); } catch (x) {} if (d === M.dir) res = { ok: false, error: errOf(e) }; }
  }
  BKF.dirty = 0; return res;
}
/* الحال: ما نُزّل من قبل (المسار ← الحجم والوقت) — وما ضاع من القرص يسقط من القائمة فيُنزَّل من جديد */
ipcMain.handle('tf-backup-files-state', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const dir = bkDir(); if (!dir) return { ok: false, error: 'no_dir' };
  const M = await bkfLoad(), have = {};
  let gone = 0, bytes = 0;
  for (const k of Object.keys(M.files)) {
    const e = M.files[k], i = k.indexOf('/'), b = k.slice(0, i), p = k.slice(i + 1);
    if (!BKF_BUCKETS.includes(b) || !bkfPathOk(p)) continue;
    try { const st = await within(fs.promises.stat(PX(dir).join(bkfRoot(dir), ...bkfLocal(b, p))), 6000); if (st.size !== Number(e.size)) throw new Error('size'); have[k] = { size: e.size, at: e.at }; bytes += st.size; }
    catch (x) { gone++; delete M.files[k]; BKF.dirty++; }
  }
  return { ok: true, have, count: Object.keys(have).length, bytes, gone, last: M.last, err: M.err };
});
ipcMain.handle('tf-backup-file-put', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = o || {};
  const dir = bkDir(), b = String(o.bucket || ''), p = String(o.path || ''), sha = String(o.sha || '');
  if (!dir) return { ok: false, error: 'no_dir' };
  if (!BKF_BUCKETS.includes(b) || !bkfPathOk(p) || !/^[0-9a-f]{64}$/.test(sha)) return { ok: false, error: 'bad_name' };
  const bytes = o.bytes;
  if (!bytes || typeof bytes.byteLength !== 'number' || bytes.byteLength > BK_MAX) return { ok: false, error: 'bad_data' };
  const buf = Buffer.from(bytes.buffer ? new Uint8Array(bytes.buffer, bytes.byteOffset || 0, bytes.byteLength) : bytes);
  const loc = bkfLocal(b, p), sub = loc.slice(0, -1), name = loc[loc.length - 1];
  const M = await bkfLoad();
  const put = async (d) => { const fd = PX(d).join(bkfRoot(d), ...sub); try { await within(fs.promises.mkdir(fd, { recursive: true }), 8000); } catch (e) { return { ok: false, error: errOf(e) }; } return bkPut(fd, name, buf, sha); };
  const w = await put(dir);
  if (!w.ok) return { ok: false, error: w.error };
  M.files[b + '/' + p] = { size: w.size, sha, at: String(o.at || '').slice(0, 40), local: loc.join('/') };
  const mir = bkMirror(); let mirror = null;
  if (mir) mirror = await put(mir);
  if (++BKF.dirty >= 25) await bkfFlush(mir ? [dir, mir] : [dir]);
  return { ok: true, size: w.size, mirror };
});
/* v1952 — الاسترجاع: ملفٌّ واحد من النسخة بعد مطابقة بصمته بالفهرس (المجلّد الأوّل ثمّ الثاني) — ما تغيّر على القرص لا يُرفع */
ipcMain.handle('tf-backup-file-read', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = o || {};
  const dir = bkDir(), b = String(o.bucket || ''), p = String(o.path || '');
  if (!dir) return { ok: false, error: 'no_dir' };
  if (!BKF_BUCKETS.includes(b) || !bkfPathOk(p)) return { ok: false, error: 'bad_name' };
  const M = await bkfLoad(), e = M.files[b + '/' + p];
  if (!e || !/^[0-9a-f]{64}$/.test(String(e.sha || ''))) return { ok: false, error: 'not_found' };
  const loc = bkfLocal(b, p), mir = bkMirror();
  let why = 'not_found';
  for (const d of mir ? [dir, mir] : [dir]) {
    try {
      const f = PX(d).join(bkfRoot(d), ...loc), st = await within(fs.promises.stat(f), 6000);
      if (st.size > BK_MAX) { why = 'too_big'; continue; }
      const buf = await within(fs.promises.readFile(f), 120000);
      if (crypto.createHash('sha256').update(buf).digest('hex') !== e.sha) { why = 'verify_failed'; continue; }
      return { ok: true, bytes: new Uint8Array(buf.buffer, buf.byteOffset, buf.length), sha: e.sha, size: buf.length, from: d === dir ? 'main' : 'mirror' };
    } catch (x) { /* غائبٌ هنا: نجرّب المجلّد الثاني */ }
  }
  return { ok: false, error: why };
});
/* نهاية الجولة: يُكتب الفهرس، ومعه وقت آخر نسخةٍ للملفّات أو سبب توقّفها */
ipcMain.handle('tf-backup-files-done', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  if (!bkDir()) return { ok: false, error: 'no_dir' };
  const M = await bkfLoad(); o = o || {};
  if (o.ok === true) { M.last = Date.now(); M.err = ''; } else M.err = String(o.err || 'failed').slice(0, 300);
  const mir = bkMirror();
  return bkfFlush(mir ? [bkDir(), mir] : [bkDir()]);
});
ipcMain.handle('tf-agent-write', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const c = AGENT.cfg; o = o || {};
  const dir = String(o.dir || ''), name = seg(String(o.name || ''), 140);
  if (!c || !PATH_OK.test(dir) || !/\.(jpe?g|png)$/i.test(name)) return { ok: false, error: 'bad_path' };
  if (!c.dests.some((d) => agInside(d.path, dir))) return { ok: false, error: 'bad_path' };
  return agPut(dir, name, o.bytes);
});
/* الكتابة نفسها للوكيل وللمقاسات: اسمٌ مؤقّت ثمّ الاسم، والنسخة السابقة إلى _old */
async function agPut(dir, name, bytes) {
  if (!bytes || typeof bytes.byteLength !== 'number' || bytes.byteLength < 16 || bytes.byteLength > AG_MAX) return { ok: false, error: 'bad_data' };
  const dest = PX(dir).join(dir, name), tmp = dest + '.tfpart';
  try {
    await within(fs.promises.mkdir(dir, { recursive: true }), 8000);
    await within(fs.promises.writeFile(tmp, Buffer.from(bytes.buffer ? new Uint8Array(bytes.buffer, bytes.byteOffset || 0, bytes.byteLength) : bytes)), 20000);
    /* 1.5.0 — النسخة السابقة بالاسم نفسه لا تُمحى: تنتقل إلى _old بجانبها بختم وقتها — والبثّ يأخذ الجديدة باسمها الثابت.
       إن تعذّر نقلها تُكتب الجديدة فوقها كما كان (البثّ أوّلاً) ويُقال ذلك */
    let old = '', oldErr = '';
    if (await agExists(dest)) {
      const od = PX(dir).join(dir, '_old'), ext = PX(name).extname(name), base = name.slice(0, name.length - ext.length);
      const P2 = (x) => String(x).padStart(2, '0'), d = new Date(), stamp = d.getFullYear() + P2(d.getMonth() + 1) + P2(d.getDate()) + '-' + P2(d.getHours()) + P2(d.getMinutes()) + P2(d.getSeconds());
      try { await within(fs.promises.mkdir(od, { recursive: true }), 8000); old = PX(od).join(od, base + '_' + stamp + ext); await within(fs.promises.rename(dest, old), 8000); }
      catch (e) { old = ''; oldErr = errOf(e); }
    }
    await within(fs.promises.rename(tmp, dest), 8000);
    return Object.assign({ ok: true, out: dest }, old ? { old } : {}, oldErr ? { oldErr } : {});
  } catch (e) { try { await fs.promises.unlink(tmp); } catch (x) {} return { ok: false, error: errOf(e) }; }
}
/* 1.9.35 (v2332) — تصدير المقاسات إلى مجلّد المشهد مباشرةً. مجلّدٌ لا يعرفه هذا الجهاز بعد: يُسأل صاحبه مرّةً في نافذة النظام
   («اسمح» يُحفظ في config.json)، أو يختاره بنافذة المجلّدات. ما تقوله الصفحة وحده لا يفتح مجلّداً للكتابة. */
const szRoots = () => (Array.isArray(CFG.sizeDirs) ? CFG.sizeDirs : []).filter((d) => typeof d === 'string' && PATH_OK.test(d));
function szKeep(dir) {
  CFG.sizeDirs = [dir].concat(szRoots().filter((d) => d !== dir)).slice(0, 60);
  const f = path.join(app.getPath('userData'), 'config.json'); let cur = {};
  try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
  cur.sizeDirs = CFG.sizeDirs; try { fs.writeFileSync(f, JSON.stringify(cur, null, 2)); } catch (e) {}
}
const szKnown = (dir) => szRoots().some((r) => agInside(r, dir)) || !!(AGENT.cfg && AGENT.cfg.dests.some((d) => agInside(d.path, dir)));
let szAsk = null;
ipcMain.handle('tf-sizes-allow', async (ev, d) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const dir = String(d || ''); if (!PATH_OK.test(dir) || /(^|[\\/])\.\.([\\/]|$)/.test(dir)) return { ok: false, error: 'bad_path' };
  if (szKnown(dir)) return { ok: true };
  if (szAsk) return { ok: false, error: 'busy' };
  try {
    szAsk = dialog.showMessageBox(win && !win.isDestroyed() ? win : undefined, { type: 'question', buttons: ['اسمح', 'ألغِ'], defaultId: 0, cancelId: 1, noLink: true,
      title: 'TakeFlow TV', message: 'السماح لـTakeFlow بحفظ المقاسات في هذا المجلّد؟', detail: dir + '\n\nيُسأل مرّةً واحدة على هذا الجهاز. والصورة السابقة بالاسم نفسه تنتقل إلى مجلّد _old ولا تُمحى.' });
    const r = await szAsk; if (!r || r.response !== 0) return { ok: false, error: 'cancelled' };
    szKeep(dir); return { ok: true };
  } catch (e) { return { ok: false, error: 'dialog' }; } finally { szAsk = null; }
});
ipcMain.handle('tf-sizes-pick', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  try {
    const r = await dialog.showOpenDialog(win && !win.isDestroyed() ? win : undefined, { title: 'أين تُحفظ المقاسات؟', properties: ['openDirectory', 'createDirectory'] });
    if (r.canceled || !r.filePaths || !r.filePaths[0]) return { ok: false, error: 'canceled' };
    if (!PATH_OK.test(r.filePaths[0])) return { ok: false, error: 'bad_path' };
    szKeep(r.filePaths[0]); return { ok: true, path: r.filePaths[0] };
  } catch (e) { return { ok: false, error: 'dialog' }; }
});
ipcMain.handle('tf-sizes-write', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = o || {}; const dir = String(o.dir || ''), name = seg(String(o.name || ''), 150);
  if (!PATH_OK.test(dir) || !/\.(jpe?g|png)$/i.test(name)) return { ok: false, error: 'bad_path' };
  if (!szKnown(dir)) return { ok: false, error: 'not_allowed' };
  return agPut(dir, name, o.bytes);
});
/* «افتح المجلّد» بعد التصدير: مجلّدٌ كُتب فيه من هنا وحده */
ipcMain.handle('tf-sizes-open', async (ev, d) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const dir = String(d || ''); if (!PATH_OK.test(dir) || !szKnown(dir)) return { ok: false, error: 'not_allowed' };
  try { const st = await within(fs.promises.stat(dir), 6000); if (!st.isDirectory()) return { ok: false, error: 'bad_path' }; const e = await shell.openPath(dir); return e ? { ok: false, error: 'open' } : { ok: true }; } catch (e) { return { ok: false, error: errOf(e) }; }
});
async function agExists(f) { try { await within(fs.promises.access(f), 6000); return true; } catch (e) { return false; } }
/* 1.5.0 — «اختبر»: المصدر يُقرأ · مجلّد اليوم لكلّ مشهد يُقرأ · كلّ وجهةٍ تُكتب (ملفٌّ مؤقّت يُحذف فوراً) — من هذا الجهاز،
   داخل الجذر والوجهات من الإعداد وحدها، بلا إنشاء مجلّد (الاختبار يقول ما هو كائن) */
ipcMain.handle('tf-agent-test', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const c = AGENT.cfg;
  if (!c) return { ok: false, error: 'no_config' };
  const day = agDay(c.dayFmt, null, c.dayStart), out = { ok: true, day, src: null, segs: [], dests: [] };
  try { await within(fs.promises.readdir(c.src), 6000); out.src = { ok: true, path: c.src }; } catch (e) { out.src = { ok: false, path: c.src, error: errOf(e) }; }
  for (const sg of c.segments) {
    const dir = agJoin(c.src, agFill(c.srcPattern, { day, segment: sg.dir }));
    if (!agInside(c.src, dir)) continue;
    try { await within(fs.promises.readdir(dir), 6000); out.segs.push({ id: sg.id, dir, ok: true }); } catch (e) { out.segs.push({ id: sg.id, dir, ok: false, error: errOf(e) }); }
  }
  for (const d of c.dests) {
    const probe = PX(d.path).join(d.path, '.tf-probe-' + require('crypto').randomBytes(4).toString('hex') + '.tmp');
    try {
      await within(fs.promises.writeFile(probe, 'TakeFlow'), 8000);
      try { await within(fs.promises.unlink(probe), 6000); } catch (e) {}
      out.dests.push({ id: d.id, name: d.name, path: d.path, ok: true });
    } catch (e) { out.dests.push({ id: d.id, name: d.name, path: d.path, ok: false, error: errOf(e) }); }
  }
  return out;
});
/* مجلّد المصدر الخاصّ بهذا الجهاز: بنافذة النظام لا بكتابة المسار */
ipcMain.handle('tf-agent-pick', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  try {
    const r = await dialog.showOpenDialog(win, { title: 'مجلّد صور النشرة على هذا الجهاز', properties: ['openDirectory'] });
    if (r.canceled || !r.filePaths || !r.filePaths[0]) return { ok: false, error: 'canceled' };
    return PATH_OK.test(r.filePaths[0]) ? { ok: true, path: r.filePaths[0] } : { ok: false, error: 'bad_path' };
  } catch (e) { return { ok: false, error: 'dialog' }; }
});

/* 1.3.2 — «افحص المجلّد الآن»: ما في مجلّدات مشاهد اليوم الآن (لا ما رآه الوكيل منذ تشغيله) — قراءة أسماءٍ وحدها،
   داخل جذر المصدر، صورٌ بامتدادها وبحدّ الحجم، وبسقف ٢٠٠ — ويعمل والوكيل موقوف (الإعداد وصل من الصفحة) */
const AG_SCAN_MAX = 200;
ipcMain.handle('tf-agent-scan', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const c = AGENT.cfg;
  if (!c) return { ok: false, error: 'no_config' };
  const day = agDay(c.dayFmt, null, c.dayStart), files = [];
  for (const sg of c.segments) {
    if (files.length >= AG_SCAN_MAX) break;
    const dir = agJoin(c.src, agFill(c.srcPattern, { day, segment: sg.dir }));
    if (!agInside(c.src, dir)) continue;
    let names = [];
    try { names = await within(fs.promises.readdir(dir), 6000); } catch (e) { continue; }   /* مجلّد اليوم لم يُنشأ بعد */
    for (const nm of names.slice().sort()) {
      if (files.length >= AG_SCAN_MAX) break;
      if (/^[.~]/.test(nm)) continue;
      const f = PX(dir).join(dir, nm);
      let st; try { st = await within(fs.promises.stat(f), 6000); } catch (e) { continue; }
      if (!st.isFile()) continue;
      /* 1.9.1 (v715 · تقرير الاستلام) — ما لا يُستلم يُقال بسببه: ليس صورة · فارغ · أكبر من ٨٠ ميغا — وما زال يُنسخ */
      const skip = !AG_IMG.test(nm) ? 'ext' : st.size <= 0 ? 'empty' : st.size > AG_MAX ? 'big' : '';
      const sn = AGENT.seen.get(f.toLowerCase());
      files.push({ path: f, file: nm, name: nm.replace(/\.[^.]+$/, ''), seg: sg.id, segName: sg.name, bytes: st.size, skip, copying: !skip && !!sn && !sn.done });
    }
  }
  return { ok: true, day, on: AGENT.on, files };
});
/* ═══ 1.9.33 (v2264) — لوحة After Effects: التطبيق يركّبها ويحدّثها (ae-set.js)، ويجيبها عمّا لا تعرفه وحدها ═══
   من المفتوح حسابه الآن، وتذكرة دخوله: تعرفهما صفحة TakeFlow وحدها، فتُسأل (tf-ae) وتجيب (op: say). لا يمرّ ختم الحساب من هنا ولا كلمة مرور */
const aeW = new Map(); let aeN = 0, aeX = null;
const aePage = (c, app) => new Promise((res, rej) => {   /* app: لأيّ لوحةٍ التذكرة، ae أو avid (v2267) */
  const no = (code) => rej(Object.assign(new Error(code), { code })); if (!win || win.isDestroyed() || !isAppUrl(win.webContents.getURL())) return no('no_app');
  const id = ++aeN, t = setTimeout(() => { aeW.delete(id); no('timeout'); }, c === 'who' ? 2500 : 15000); aeW.set(id, (d) => { clearTimeout(t); aeW.delete(id); res(d); }); try { win.webContents.send('tf-ae', { id, c, app: app === 'avid' ? 'avid' : 'ae' }); } catch (e) { clearTimeout(t); aeW.delete(id); no('no_app'); }
});
const aeRun = (f, a) => new Promise((res) => { execFile(process.platform === 'win32' ? path.win32.join(process.env.SystemRoot || 'C:\\Windows', 'System32', f) : f, a, { windowsHide: true, timeout: 8000 }, (e, out) => res({ code: e ? 1 : 0, out: String(out || '') })); });
async function idleHere() { const s = powerMonitor.getSystemIdleTime(); if (!Number.isFinite(s)) throw new Error('no_idle'); return { s: Math.max(0, Math.round(s)), locked: idleLocked }; }
const aeSet = () => aeX || (aeX = require('./ae-set.js').make({ src: path.join(__dirname, 'ae'), home: app.getPath('home'), env: process.env, platform: process.platform, ver: app.getVersion(), store: path.join(app.getPath('userData'), 'ae.json'), tmp: app.getPath('temp'), run: aeRun,
  hears: { idle: idleHere, who: () => aePage('who'), pass: () => aePage('pass') } }));
ipcMain.handle('tf-ae', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' }; const op = o && o.op, T = (v, n) => String(v || '').slice(0, n);
  if (op === 'say') { const f = aeW.get(o.id), d = (o.data && typeof o.data === 'object') ? o.data : {}; if (f) f({ name: T(d.name, 80), name_en: T(d.name_en, 80), pass: T(d.pass, 200), error: T(d.error, 40) }); return { ok: !!f }; }
  if (!['state', 'set', 'drop'].includes(op)) return { ok: false, error: 'bad_op' }; if (!/^(win32|darwin)$/.test(process.platform)) return { ok: false, error: 'no_os' };
  try { const x = op === 'state' ? await aeSet().state() : op === 'drop' ? await aeSet().drop() : await aeSet().set({ station: APP_ORIGIN, hand: o.hand === true }); return Object.assign(x, { pc: String(require('os').hostname() || '').slice(0, 60), now: app.getVersion() }); } catch (e) { return { ok: false, error: 'failed', why: T(e && e.code, 40) }; }
});
function aeWake() { if (/^(win32|darwin)$/.test(process.platform)) aeSet().wake().catch(() => {}); }   /* من أوّل تشغيل التطبيق، قبل أن يدخل أحدٌ في TakeFlow */
app.on('before-quit', () => { if (aeX) aeX.shut(); });
/* ═══ 1.9.33 (v2267) — نافذة TakeFlow فوق Avid (avid-win.js): ما تطلبه صفحتها (tf-host)، وما يطلبه البرنامج منها (tf-avid-win): فتحها على طلب، وهل شغّلها الأدمن، وهل تُفتح مع تشغيل البرنامج ═══ */
let avX = null;
function avidWin() {
  if (avX) return avX;
  const areas = () => { const s = require('electron').screen, m = s.getPrimaryDisplay(); return [m].concat(s.getAllDisplays().filter((d) => d.id !== m.id)).map((d) => d.workArea); };
  /* طلبٌ في TakeFlow يُفتح في نافذة البرنامج لا في المتصفّح */
  const url = (u) => { if (!isAppUrl(u)) return openExt(u); const m = /^#([A-Za-z0-9/_-]{1,120})$/.exec(new URL(u).hash); if (!(m && deepOpen(m[1]))) showWin(); return true; };
  return (avX = require('./avid-win.js').make({ BrowserWindow, areas, store: path.join(app.getPath('userData'), 'avid.json'), web: { devTools: DEVTOOLS }, icon: ICON_WIN, ver: app.getVersion(), pc: String(require('os').hostname() || '').slice(0, 60),
    url: () => new URL(CFG.url).origin + '/panel.html?for=avid&l=' + (trayEn() ? 'en' : 'ar'), isApp: isAppUrl, menu: wireContextMenu, offline: (u, code, desc) => offlineHTML('net', u, code, desc, true),
    ask: { idle: idleHere, who: () => aePage('who', 'avid'), pass: () => aePage('pass', 'avid'), url, open: (p) => openPath(p), reveal: (p) => openPath(p, 'reveal'), files: filesAt, view: mediaOpen, drag: dragFiles } }));
}
ipcMain.handle('tf-host', (ev, cmd, arg) => avidWin().call(ev, String(cmd || ''), arg));
ipcMain.handle('tf-avid-win', (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' }; const op = o && o.op, A = avidWin();
  if (op === 'open') { if (SCREEN) return { ok: false, error: 'screen' }; A.set('on', true); A.open(o.rid); }
  else if (op === 'on' || op === 'auto') A.set(op, o.on === true); else if (op !== 'state') return { ok: false, error: 'bad_op' };
  if (op !== 'state' && tray) tray.setContextMenu(trayMenu()); return Object.assign({ ok: true }, A.state());
});
function avidWake() { if (SCREEN || !fs.existsSync(path.join(app.getPath('userData'), 'avid.json'))) return; try { avidWin().wake(); } catch (e) { console.error('avid window', e.message); } }
/* تظهر في القائمة بجانب الساعة حيث شغّلها الأدمن وحده */
function avidMenu() {
  if (SCREEN || !avX || !avX.state().on) return []; const s = avX.state();
  return [{ label: TL('نافذة TakeFlow فوق Avid', 'TakeFlow window over Avid'), click: () => avidWin().open('') },
    { label: TL('افتح نافذة Avid مع تشغيل TakeFlow', 'Open the Avid window when TakeFlow starts'), type: 'checkbox', checked: s.auto, click: (it) => { avidWin().set('auto', !!it.checked); if (tray) tray.setContextMenu(trayMenu()); } }];
}
/* ═══ 1.9.31 (v2239) — عدّاد العمل: منذ كم ثانية لُمس الكمبيوتر، وهل الشاشة مقفلة. رقمٌ واحد وعلامة — لا مفتاح ولا نافذة ولا اسم برنامج ═══ */
let idleLocked = false, idleL = false, idleP = false;   /* مقفلة أو نائم — من يصحو ما زال على شاشة القفل */
ipcMain.handle('tf-idle', (ev) => { if (!fromApp(ev)) return null; let s = null; try { s = powerMonitor.getSystemIdleTime(); } catch (e) {} return { s: Number.isFinite(s) ? Math.max(0, Math.round(s)) : null, locked: idleLocked }; });
function idleSend() { const v = idleL || idleP; if (idleLocked === v) return; idleLocked = v; try { if (win && !win.isDestroyed()) win.webContents.send('tf-idle', { locked: v, at: Date.now() }); } catch (e) {} }
function idleWatch() { try { powerMonitor.on('lock-screen', () => { idleL = true; idleSend(); }); powerMonitor.on('unlock-screen', () => { idleL = false; idleSend(); }); powerMonitor.on('suspend', () => { idleP = true; idleSend(); }); powerMonitor.on('resume', () => { idleP = false; idleSend(); }); } catch (e) {} }
/* ═══ 1.9.32 (v2251) — كمبيوتر المحطّة ينشئ مجلّد كلّ طلب على الشبكة: test هل المجلّد الرئيسيّ مفتوحٌ ويُكتب فيه · mk مجلّد طلبٍ واحد بأقسامه · hold يبقى يعمل والنافذة مخفيّة.
   المجلّد الرئيسيّ يجب أن يكون موجوداً (لا يُنشأ أبداً: كتابته غلطاً لا تترك مجلّداً غريباً)، والاسم تحته بشكلٍ واحد لا غيره (tf_fold_new في SETUP_v2251.sql).
   لا يُمحى ملفٌّ ولا يُنقل ولا يُعاد اسمه — إلّا ملفّ التجربة الذي كتبته test بنفسها. */
const ST_REL = /^(?:PROGRAMS[\\/])?[A-Za-z0-9][A-Za-z0-9-]{0,47}[\\/]\d{6}_[a-z0-9-]{1,24}_[A-Z0-9]{3,4}$/;
const ST_SUB = ['GFX', 'MONTAGE', 'MATERIAL'];
const stRoot = (v) => { v = String(v || '').trim().replace(/(.)[\\/]+$/, '$1'); return PATH_OK.test(v) && !/(^|[\\/])\.{1,2}([\\/]|$)/.test(v) ? v : ''; };
let stBlock = -1;
/* 1.9.38 (v2431) — الكمبيوتر الذي يعمل للمحطّة لا ينام ولا يُبطئ ويندوز نافذته: القرص (st) أو قراءة iNews (inews)، ويُترك حين لا يبقى سبب */
const AWAKE = new Set();
function awakeSet(why, on) {
  if (on) AWAKE.add(why); else AWAKE.delete(why);
  const any = AWAKE.size > 0;
  try { if (win && !win.isDestroyed()) win.webContents.setBackgroundThrottling(!any && !SCREEN); } catch (e) {}
  try { if (any && stBlock < 0) stBlock = powerSaveBlocker.start('prevent-app-suspension'); else if (!any && stBlock >= 0) { powerSaveBlocker.stop(stBlock); stBlock = -1; } } catch (e) {}
  return any;
}
async function stTest(root) {
  const X = PX(root), out = { ok: false, open: false, write: false, latin: /^[\x20-\x7e]+$/.test(root) }, f = X.join(root, '.takeflow-test-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8) + '.txt');
  try { out.open = (await within(fs.promises.stat(root), 8000)).isDirectory(); } catch (e) { out.error = errOf(e); return out; }
  if (!out.open) { out.error = 'not_dir'; return out; }
  try { await within(fs.promises.writeFile(f, 'TakeFlow', { flag: 'wx' }), 8000); out.write = String(await within(fs.promises.readFile(f), 8000)) === 'TakeFlow'; } catch (e) { out.error = errOf(e); }
  try { await within(fs.promises.unlink(f), 8000); } catch (e) {}
  out.ok = out.open && out.write;
  return out;
}
async function stMake(root, rel) {
  const X = PX(root), dir = X.join(root, ...rel.split(/[\\/]/));
  try { if (!(await within(fs.promises.stat(root), 8000)).isDirectory()) return { ok: false, error: 'not_dir' }; } catch (e) { return { ok: false, error: errOf(e) }; }
  try {
    for (const d of [X.join(X.dirname(dir), 'GENERAL')].concat(ST_SUB.map((k) => X.join(dir, k)))) await within(fs.promises.mkdir(d, { recursive: true }), 8000);
    return { ok: true, path: dir };
  } catch (e) { return { ok: false, error: errOf(e) }; }
}
/* v2252 — قراءة الملفّات: scan ماذا في GFX كلّ طلب (والصور المرقّمة ملفٌّ واحد) · check يقرأ الملفّ من أوّله إلى آخره قبل أن تُسلَّم الفقرة.
   الحجم وحده لا يكفي، ولا المدّة المكتوبة في أوّل الملفّ: mp4 مقطوعٌ يقول مدّته كاملة. لذلك تُفكّ كلّ لقطة، وأيّ خطأٍ أو نقصٍ يعني «لم يكتمل».
   قراءةٌ فقط: لا يُكتب هنا حرف، ولا يُمحى ملفٌّ ولا يُنقل ولا يُعاد اسمه. */
const ST_VID = /\.(mp4|mov|mxf|avi)$/i, ST_IMG = /\.(png|jpe?g|tiff?|tga|exr)$/i, ST_SEQ = /^(.*?)(\d{3,8})(\.[A-Za-z]{3,4})$/;
const ST_FF_OK = /non[- ]?monoton|invalid dts|dts .*out of order|Could not find codec parameters|deprecated|Unsupported codec with id/i;   /* كلامٌ عن الختم الزمنيّ أو مسارٍ لا يُعرض، لا عن صورةٍ ناقصة */
const stSig = (n, size, t) => (n > 1 ? n + ':' : '') + size + ':' + Math.round(t / 1000);
async function stPool(list, n, fn) { const out = new Array(list.length); let i = 0; await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => { while (i < list.length) { const k = i++; out[k] = await fn(list[k], k); } })); return out; }
async function stStat(f) { try { const s = await within(fs.promises.stat(f), 8000); return s.isFile() ? s : null; } catch (e) { return null; } }
/* الصور المرقّمة: خمس خاناتٍ فما فوق، أو أكثر من واحدة بالاسم نفسه ← «الاسم####.png»، وعددها وما ينقص منها */
function stGroup(names) {
  const G = new Map(), out = [];
  for (const n of names) {
    if (/^[.~]/.test(n) || !(ST_VID.test(n) || ST_IMG.test(n))) continue;
    const m = ST_IMG.test(n) && ST_SEQ.exec(n); if (!m) { out.push({ n, L: [n] }); continue; }
    const k = m[1] + '#'.repeat(m[2].length) + m[3]; if (!G.has(k)) G.set(k, []); G.get(k).push([Number(m[2]), n]);
  }
  for (const [k, L] of G) {
    if (L.length < 2 && k.replace(/[^#]/g, '').length < 5) { out.push({ n: L[0][1], L: [L[0][1]] }); continue; }
    L.sort((a, b) => a[0] - b[0]); const miss = [], last = L[L.length - 1][0]; let no = 0;
    for (let i = 1; i < L.length; i++) { const gap = L[i][0] - L[i - 1][0] - 1; no += gap; for (let x = L[i - 1][0] + 1; x < L[i][0] && miss.length < 12; x++) miss.push(x); }
    out.push({ n: k, L: L.map((x) => x[1]), c: L.length, a: L[0][0], b: last, miss, no });
  }
  return out;
}
/* مجلّد طلبٍ واحد: GFX وما تحته مباشرةً (After Effects يضع الصور المرقّمة في مجلّدٍ لها) */
async function stList(root, rel, full) {
  const X = PX(root), dir = X.join(root, ...rel.split(/[\\/]/), 'GFX'), rd = (d) => within(fs.promises.readdir(d, { withFileTypes: true }), 8000);
  const top = await rd(dir), parts = [['', top]];
  for (const s of top.filter((e) => e.isDirectory() && !/^[.~]/.test(e.name)).slice(0, 12)) { try { parts.push([s.name, await rd(X.join(dir, s.name))]); } catch (e) {} }
  const all = []; for (const [sub, L] of parts) for (const g of stGroup(L.filter((e) => e.isFile()).map((e) => e.name))) all.push(Object.assign(g, { sub, n: (sub ? sub + '/' : '') + g.n }));
  return (await stPool(all.slice(0, 80), 6, async (g) => {
    /* آلاف الصور لا تُسأل كلّها كلّ ثوانٍ: عيّنةٌ موزّعة وآخر ثلاث. وقبل القول إنّها اكتملت تُسأل كلّها (full) */
    const step = full || g.L.length <= 40 ? 1 : Math.ceil(g.L.length / 32), P = g.L.filter((x, i) => i % step === 0 || i >= g.L.length - 3), S = (await stPool(P, 8, (x) => stStat(X.join(dir, g.sub, x)))).filter(Boolean);
    if (!S.length) return null;
    const T = S.map((s) => s.mtimeMs), hi = Math.max(...T), o = { n: g.n, s: S.reduce((t, s) => t + s.size, 0), z: S.some((s) => !s.size), f: g.L[0] };
    o.sg = stSig(g.L.length, o.s, hi); if (g.c > 1) Object.assign(o, { c: g.c, a: g.a, b: g.b, miss: g.miss, no: g.no, iv: Math.round((hi - Math.min(...T)) / 1000 / (g.c - 1)) });
    return full ? Object.assign(o, { L: g.L, dir: X.join(dir, g.sub) }) : o;
  })).filter(Boolean);
}
/* EXR: ffmpeg يقبل المقطوع بلا كلمة. جدول أماكن الأسطر في أوّله يقول أين ينتهي آخرها */
async function stExr(f) {
  const h = await fs.promises.open(f, 'r');
  try {
    const size = (await h.stat()).size, B = Buffer.alloc(Math.min(size, 262144)); await h.read(B, 0, B.length, 0);
    if (B.length < 16 || B.readUInt32LE(0) !== 20000630) return false; if (B.readUInt32LE(4) & 0x1a00) return null;   /* بلاطاتٌ أو أجزاء: لا نحكم */
    let p = 8; const str = () => { const q = p; while (p < B.length && B[p]) p++; return B.toString('latin1', q, p++); };
    while (p < B.length && B[p]) { str(); str(); p += 4 + B.readInt32LE(p); }
    const t = p + 1, first = Number(B.readBigUInt64LE(t)), n = (first - t) / 8; if (!(n >= 1) || n % 1 || first > B.length) return first > size ? false : null;
    let last = 0; for (let i = 0; i < n; i++) { const o = Number(B.readBigUInt64LE(t + i * 8)); if (!o) return false; if (o > last) last = o; }
    if (last + 8 > size) return false; const C = Buffer.alloc(8); await h.read(C, 0, 8, last); const z = C.readInt32LE(4); return z > 0 && last + 8 + z <= size;
  } catch (e) { return false; } finally { await h.close(); }
}
/* فكّ الملفّ كلّه بلا كتابة شيء ← { code, errs, dur, t, fr, w, h, fps }. دقيقةٌ بلا تقدّم تعني أنّ الشبكة توقّفت */
function stDecode(args) {
  return new Promise((done) => {
    const o = { code: -1, errs: 0, dur: 0, t: 0, fr: 0, w: 0, h: 0, fps: 0, e: '' }; let ff, tm, buf = '', over = false;
    const end = (x) => { if (over) return; over = true; clearTimeout(tm); done(Object.assign(o, x)); }, live = () => { clearTimeout(tm); tm = setTimeout(() => { try { ff.kill('SIGKILL'); } catch (e) {} end({ e: 'slow' }); }, 60000); };
    try { ff = spawn(ffmpegPath(), ['-hide_banner', '-nostdin', '-nostats', '-loglevel', 'level+info', '-threads', '2'].concat(args, ['-f', 'null', '-progress', 'pipe:1', '-']), { windowsHide: true }); } catch (e) { return end({ e: 'no_tool' }); }
    try { require('os').setPriority(ff.pid, require('os').constants.priority.PRIORITY_BELOW_NORMAL); } catch (e) {}
    ff.on('error', (e) => end({ e: e && e.code === 'ENOENT' ? 'no_tool' : 'tool' })); live();
    ff.stdout.on('data', (b) => { live(); const s = String(b), t = s.match(/out_time=(\d+:\d+:[\d.]+)/g), f = s.match(/frame=\s*(\d+)/g); if (t) o.t = Math.max(o.t, secs(t[t.length - 1])); if (f) o.fr = Math.max(o.fr, Number(f[f.length - 1].replace(/\D/g, ''))); });
    ff.stderr.on('data', (b) => {
      live(); const L = (buf + b).split(/\r?\n/); buf = L.pop().slice(-2000);
      for (const l of L) {
        if (/\[(error|fatal|panic)\]/.test(l) && !ST_FF_OK.test(l)) { if (++o.errs >= 40) try { ff.kill('SIGKILL'); } catch (e) {} continue; }
        if (!o.dur) o.dur = secs((/^\[info\]\s+Duration: ([\d:.]+)/.exec(l) || [])[1]);
        const v = !o.w && /Stream #0:.*Video:.*?, (\d{2,5})x(\d{2,5})/.exec(l); if (v) { o.w = +v[1]; o.h = +v[2]; o.fps = Number((/, ([\d.]+) fps/.exec(l) || [])[1]) || 0; }
      }
    });
    ff.on('close', (code) => end({ code: code == null ? -1 : code }));
  });
}
/* هل أداة قراءة الفيديو على هذا الجهاز؟ «نعم» تُحفظ، و«لا» يُسأل عنها من جديد (قد تُركَّب) */
let stToolOk = false;
const stTool = () => new Promise((done) => {
  if (stToolOk) return done(true); let p, end = (v) => { stToolOk = v; done(v); };
  try { p = spawn(ffmpegPath(), ['-hide_banner', '-version'], { windowsHide: true, stdio: 'ignore', timeout: 8000 }); } catch (e) { return end(false); }
  p.on('error', () => end(false)); p.on('close', (c) => end(c === 0));
});
let stChecking = false;
async function stCheck(root, rel, n, sg) {
  const one = async () => (await stList(root, rel, true)).find((x) => x.n === n); let g; try { g = await one(); } catch (e) { return { ok: false, error: errOf(e) }; }
  if (!g) return { ok: true, good: false, e: 'gone' }; if (g.sg !== sg && !g.c) return { ok: true, good: false, e: 'busy', sg: g.sg }; if (g.z) return { ok: true, good: false, e: 'empty', sg: g.sg };
  const X = PX(root), F = g.L.map((x) => X.join(g.dir, x)), last = F[F.length - 1];
  try { await (await within(fs.promises.open(last, 'r+'), 8000)).close(); } catch (e) { if (e && (e.code === 'EBUSY' || e.code === 'ETIMEOUT')) return { ok: true, good: false, e: 'busy', sg: g.sg }; }   /* ويندوز: برنامجٌ ما زال يكتب فيه */
  const out = { ok: true, good: false, sg: g.sg, c: g.c || 1 }, img = ST_IMG.test(g.L[0]); let r = null;
  if (g.no) Object.assign(out, { miss: g.miss, no: g.no });
  if (/\.exr$/i.test(last)) for (const f of F) { const k = await stExr(f); if (!k) return Object.assign(out, { e: k === null ? 'no_tool' : 'cut' }); }
  if (g.c > 1) {   /* مجموعةٌ فيها نقص: تُفكّ كلّ قطعةٍ متّصلة وحدها */
    const num = (x) => Number(ST_SEQ.exec(x)[2]), pad = ST_SEQ.exec(g.L[0])[2].length, runs = []; g.L.forEach((x, i) => { if (!i || num(x) !== num(g.L[i - 1]) + 1) runs.push([num(x), 0]); runs[runs.length - 1][1]++; });
    if (runs.length > 12) return Object.assign(out, { good: true });   /* أرقامٌ متفرّقة: النقص يُقال كما هو */
    const m = ST_SEQ.exec(g.L[0]), pct = (v) => v.replace(/%/g, '%%'), pat = X.join(pct(g.dir), pct(m[1]) + '%0' + pad + 'd' + m[3]);
    for (const [a, c] of runs) { r = await stDecode(['-f', 'image2', '-start_number', String(a), '-i', pat, '-map', '0:v:0']); if (r.e || r.code || r.errs || r.fr < c) break; }
  } else r = await stDecode(['-i', F[0], '-map', '0:v:0', '-map', '0:a?']);
  if (r.e === 'no_tool' || r.e === 'tool') return Object.assign(out, { e: 'no_tool' }); if (r.e) return Object.assign(out, { e: 'busy' });
  const whole = !r.code && !r.errs && r.fr > 0 && (img || !r.dur || r.t >= r.dur - Math.max(0.2, Math.min(0.6, r.dur * 0.05)));
  let z; try { z = await one(); } catch (e) { return { ok: false, error: errOf(e) }; } if (!z || z.sg !== g.sg) return Object.assign(out, { e: z ? 'busy' : 'gone', sg: z ? z.sg : '' });   /* تغيّر وهو يُقرأ */
  return Object.assign(out, whole ? { good: true, w: r.w, h: r.h } : { e: 'cut' }, !img ? { d: Math.round((r.dur || r.t) * 10) / 10 } : {});
}
ipcMain.handle('tf-station', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const op = String((o && o.op) || '');
  if (op === 'hold') {   /* ويندوز يُبطئ النافذة المخفيّة ويُنيم الجهاز: كمبيوتر المحطّة لا */
    const on = o.on === true;
    awakeSet('st', on);
    return { ok: true, on };
  }
  const root = stRoot(o && o.root); if (!root) return { ok: false, error: 'bad_path' };
  if (op === 'test') { const [r, tool] = await Promise.all([stTest(root), stTool()]); return Object.assign(r, { tool }); }
  if (op === 'mk') { const rel = String(o.rel || ''); return ST_REL.test(rel) ? stMake(root, rel) : { ok: false, error: 'bad_name' }; }
  if (op === 'scan') {
    const L = (Array.isArray(o.dirs) ? o.dirs : []).map(String).filter((x) => ST_REL.test(x)).slice(0, 60);
    return { ok: true, dirs: await stPool(L, 4, async (rel) => {
      const r = { rel, ok: true }; try { r.files = await stList(root, rel); } catch (e) { return { rel, ok: false, error: errOf(e) }; }
      if (o.mat === true) { try { r.mat = await matList(root, rel); } catch (e) {} }   /* v2253 — تعذّر قراءته: لا يُقال «فارغ» */
      return r;
    }) };
  }
  if (op === 'check') {   /* ملفٌّ واحد في كلّ مرّة: القراءة ثقيلةٌ على الشبكة */
    const rel = String(o.rel || ''), n = String(o.n || ''); if (!ST_REL.test(rel) || !n || n.length > 260) return { ok: false, error: 'bad_name' };
    if (stChecking) return { ok: false, error: 'busy' }; stChecking = true;
    try { return await stCheck(root, rel, n, String(o.sg || '')); } catch (e) { return { ok: false, error: errOf(e) }; } finally { stChecking = false; }
  }
  return { ok: false, error: 'bad_op' };
});
/* ═══ 1.9.32 (v2253) — مواد الطلب: ملفّات المحرّر تُنسخ من جهازه إلى MATERIAL في مجلّد الطلب باسمٍ مرتّب، والأصل يبقى مكانه ═══
   · add ملفٌّ سحبه إلى الصفحة أو اختاره: المسار يأتي من preload (webUtils) لا من الصفحة، والصفحة تأخذ رمزاً لا مساراً · gen ما في مجلّد «مواد عامة» · put تنسخ ما اختير · state ما ينتظر وما انتهى · ack «كتبتُه» · drop لا تنسخه
   · النسخ إلى ملفٍّ مؤقّت ثمّ يأخذ اسمه حين يكتمل ويساوي حجمه حجم الأصل: لا يرى أحدٌ نصف ملفّ. والاسم يُحجز أوّلاً فلا يكتب فوق ملفٍّ موجود.
   · ما لم ينتهِ يُحفظ على هذا الجهاز ويُكمل حين يُفتح التطبيق. لا يُمحى هنا إلّا ما كتبته هذه الدوالّ نفسها ولم يكتمل. */
const MAT_KIND = { video: ['mp4', 'mov', 'mxf', 'avi', 'm4v', 'mkv', 'webm', 'mts', 'm2ts', 'mpg', 'mpeg', 'wmv', '3gp', 'dv'], audio: ['mp3', 'wav', 'm4a', 'aac', 'ogg', 'opus', 'aif', 'aiff', 'flac', 'wma', 'amr'],
  image: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'heic', 'heif', 'tif', 'tiff', 'bmp', 'psd', 'ai', 'eps', 'svg', 'tga'], doc: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'ppt', 'pptx', 'txt', 'rtf', 'srt'] };
const matKind = (n) => Object.keys(MAT_KIND).find((k) => MAT_KIND[k].includes(extOf(n))) || '';
const MAT_OWN = /^(?:PROGRAMS[\\/])?[A-Za-z0-9][A-Za-z0-9-]{0,47}$/, MAT_ID = /^[a-z0-9]{4,20}$/, MAT_REQ = /^[0-9a-fA-F-]{8,40}$/, MAT_TMP = /^\.tf-[a-z0-9]{4,20}\.part$/;
const MAT_SRC = new Map(), matD = new Map(), MAT_FILE = () => path.join(app.getPath('userData'), 'mat-queue.json');
const MAT_BOOT = require('crypto').randomBytes(6).toString('hex'); let matQ = null, matBusy = false;
const matLoad = () => { if (!matQ) { try { matQ = JSON.parse(fs.readFileSync(MAT_FILE(), 'utf8')).filter((x) => x && MAT_ID.test(x.id) && ST_REL.test(x.rel) && stRoot(x.root) && PATH_OK.test(x.src)); } catch (e) { matQ = []; } } return matQ; };
const matSave = () => { try { fs.writeFileSync(MAT_FILE(), JSON.stringify(matQ)); } catch (e) {} };
const matSend = (o) => { try { if (win && !win.isDestroyed()) win.webContents.send('tf-mat', o); } catch (e) {} };
const matSay = (x) => ({ id: x.id, req: x.req, st: x.st, pct: x.pct || 0, f: x.f || '', z: x.z || 0, d: x.d || 0, e: x.e || '' });
function matTok(p, s) {
  const now = Date.now(); for (const [k, v] of MAT_SRC) if (v.exp < now) MAT_SRC.delete(k);
  const t = require('crypto').randomBytes(12).toString('hex'); MAT_SRC.set(t, { p, exp: now + 12 * 3600e3 }); while (MAT_SRC.size > 2000) MAT_SRC.delete(MAT_SRC.keys().next().value);
  return { t, n: PX(p).basename(p), k: matKind(p), z: s.size, at: s.mtimeMs };
}
/* ملفٌّ أو مجلّد (بطاقة كاميرا): ما فيه مباشرةً، ثمّ ما تحته */
async function matPick(p) {
  const st = await within(fs.promises.stat(p), 8000); if (st.isFile()) return !matKind(p) ? { files: [], skip: 1, why: 'type' } : !st.size ? { files: [], skip: 1, why: 'empty' } : { files: [matTok(p, st)], skip: 0 };
  const out = []; let skip = 0;
  const walk = async (d, deep) => { for (const e of await within(fs.promises.readdir(d, { withFileTypes: true }), 8000)) { if (/^[.~]/.test(e.name)) continue; const f = PX(d).join(d, e.name);
    if (e.isDirectory()) { if (deep < 3) await walk(f, deep + 1); } else if (/^(video|audio|image)$/.test(matKind(e.name))) { if (out.length >= 40) { skip++; continue; } const s = await stStat(f); if (s && s.size) out.push(matTok(f, s)); } } };
  await walk(p, 0); return { files: out, skip, why: skip ? 'many' : out.length ? '' : 'none' };
}
/* المدّة، من أوّل الملفّ. الأداة غير موجودة أو نوعٌ لا يُقرأ؟ بلا مدّة */
async function matDur(f, key) {
  if (matD.has(key)) return matD.get(key); const r = await stDecode(['-i', f, '-map', '0:v:0?', '-map', '0:a:0?', '-t', '0.1']); if (r.e === 'no_tool') return 0;
  const d = Math.round((r.dur || 0) * 10) / 10; matD.set(key, d); while (matD.size > 3000) matD.delete(matD.keys().next().value); return d;
}
/* ما في MATERIAL الآن (وما تحته مباشرةً): ما سكن وحده. مدّتان جديدتان في كلّ مرّة، فلا تنتظر المجلّدات الأخرى */
async function matList(root, rel) {
  const X = PX(root), dir = X.join(root, ...rel.split(/[\\/]/), 'MATERIAL'), rd = (d) => within(fs.promises.readdir(d, { withFileTypes: true }), 8000), top = await rd(dir), names = [];
  for (const e of top) { if (/^[.~]/.test(e.name)) continue; if (e.isFile()) names.push(e.name); else if (e.isDirectory()) { try { for (const y of await rd(X.join(dir, e.name))) if (y.isFile() && !/^[.~]/.test(y.name)) names.push(e.name + '/' + y.name); } catch (er) {} } }
  let left = 2; const out = [];
  for (const n of names.filter(matKind).sort().slice(0, 200)) {
    const f = X.join(dir, ...n.split('/')), s = await stStat(f); if (!s || !s.size || Date.now() - s.mtimeMs < 12000) continue;
    const k = matKind(n), o = { f: n, z: s.size, k }, key = f + '|' + s.size + '|' + s.mtimeMs; if (/^(video|audio)$/.test(k) && (matD.has(key) || left-- > 0)) { const d = await matDur(f, key); if (d) o.d = d; }
    out.push(o);
  }
  return out;
}
/* الملفّ المؤقّت يأخذ اسمه: أوّل رقمٍ فارغ، يُحجز قبل أن يُكتب، فلا يُمسّ ملفّ أحد */
async function matLand(X, dir, part, base, end) {
  let f = '';
  for (let i = 1; i < 1000 && !f; i++) { const n = base + String(i).padStart(2, '0') + end; try { await (await within(fs.promises.open(X.join(dir, n), 'wx'), 8000)).close(); f = n; } catch (e) { if (!e || e.code !== 'EEXIST') throw e; } }
  try { await within(fs.promises.rename(part, X.join(dir, f)), 15000); } catch (e) { try { await fs.promises.unlink(X.join(dir, f)); } catch (er) {} throw e; }   /* الاسم الذي حجزناه فارغاً */
  return f;
}
/* نسخةٌ واحدة ← '' أو سبب التعذّر */
async function matCopy(x) {
  const X = PX(x.root), dir = X.join(x.root, ...x.rel.split(/[\\/]/), 'MATERIAL'), part = X.join(dir, '.tf-' + x.id + '.part');
  let st; try { st = await within(fs.promises.stat(x.src), 8000); } catch (e) { return e && e.code === 'ENOENT' ? 'src_gone' : 'src_off'; }
  try { if (!(await within(fs.promises.stat(x.root), 8000)).isDirectory()) return 'off'; await within(fs.promises.mkdir(dir, { recursive: true }), 8000); } catch (e) { return e && (e.code === 'EACCES' || e.code === 'EPERM') ? 'denied' : 'off'; }
  let done = 0, last = Date.now(), shown = 0; const ac = new AbortController(), tm = setInterval(() => { if (Date.now() - last > 60000) ac.abort(); }, 5000);
  try {
    await require('stream/promises').pipeline(fs.createReadStream(x.src, { highWaterMark: 4194304 }), async function* (src) { for await (const b of src) { done += b.length; last = Date.now(); if (last - shown > 400) { shown = last; x.pct = st.size ? Math.min(99, Math.floor(done / st.size * 100)) : 0; matSend(matSay(x)); } yield b; } }, fs.createWriteStream(part, { highWaterMark: 4194304 }), { signal: ac.signal });
    if ((await within(fs.promises.stat(part), 8000)).size !== st.size) throw Object.assign(new Error('size'), { code: 'ESIZE' });
    if (x.gone) throw Object.assign(new Error('drop'), { code: 'EDROP' });
    const [, slug, code] = /^\d{6}_([a-z0-9-]+)_([A-Z0-9]+)$/.exec(x.rel.split(/[\\/]/).pop()), f = await matLand(X, dir, part, [slug, x.p, x.k].filter(Boolean).join('_') + '_', '_' + code + '.' + extOf(x.src));
    x.f = f; x.z = st.size; if (/^(video|audio)$/.test(matKind(x.src))) { try { x.d = await matDur(X.join(dir, f), X.join(dir, f) + '|' + st.size); } catch (e) {} }
    return '';
  } catch (e) {
    try { await within(fs.promises.unlink(part), 8000); } catch (er) {}
    return e && e.code === 'ENOSPC' ? 'no_space' : e && (e.code === 'EACCES' || e.code === 'EPERM') ? 'denied' : e && e.code === 'EDROP' ? 'drop' : e && e.code === 'ESIZE' ? 'busy' : 'off';
  } finally { clearInterval(tm); }
}
/* واحدٌ بعد واحد. انقطعت الشبكة؟ يُعاد كلّ نصف دقيقة عشر مرّات، ثمّ يُقال */
async function matRun() {
  if (matBusy) return; matBusy = true;
  try {
    for (;;) {
      const x = matLoad().find((q) => (q.st === 'q' || q.st === 'wait') && !(q.next > Date.now())); if (!x) break;
      x.st = 'copy'; x.pct = 0; matSend(matSay(x)); const e = await matCopy(x);
      if (e === 'drop') { matQ = matQ.filter((q) => q !== x); matSave(); continue; }
      if (!e) Object.assign(x, { st: 'ok', pct: 100, e: '' }); else if (/^(off|src_off|busy)$/.test(e) && (x.no = (x.no || 0) + 1) < 10) Object.assign(x, { st: 'wait', e, next: Date.now() + 30000 }); else Object.assign(x, { st: 'bad', e });
      matSave(); matSend(matSay(x));
    }
  } finally { matBusy = false; }
  const w = matQ.filter((q) => q.st === 'wait'); if (w.length) setTimeout(matRun, Math.max(1000, Math.min(...w.map((q) => q.next)) - Date.now())).unref?.();
}
ipcMain.handle('tf-mat', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const op = String((o && o.op) || '');
  if (op === 'add') { const p = String(o.path || ''); if (!PATH_OK.test(p)) return { ok: false, error: 'bad_path' }; try { return Object.assign({ ok: true }, await matPick(p)); } catch (e) { return { ok: false, error: errOf(e) }; } }
  if (op === 'state') { const L = matLoad(); L.forEach((x) => { if (x.st === 'copy' && !matBusy) x.st = 'q'; }); setTimeout(matRun, 0); return { ok: true, boot: MAT_BOOT, list: L.map(matSay) }; }   /* boot: الرموز تموت مع التطبيق، فتعرف الصفحة أنّ ما عندها قديم */
  if (op === 'ack') { const id = String(o.id || ''); matQ = matLoad().filter((x) => x.id !== id || !/^(ok|bad)$/.test(x.st)); matSave(); return { ok: true }; }
  if (op === 'drop') { const id = String(o.id || ''); for (const x of matLoad()) if (x.id === id && x.st === 'copy') x.gone = true; matQ = matQ.filter((x) => x.id !== id || x.st === 'copy'); matSave(); return { ok: true }; }
  if (op === 'again') { const id = String(o.id || ''), x = matLoad().find((q) => q.id === id && /^(bad|wait)$/.test(q.st)); if (!x) return { ok: false, error: 'gone' }; Object.assign(x, { st: 'q', no: 0, next: 0, e: '' }); matSave(); setTimeout(matRun, 0); return { ok: true }; }
  const root = stRoot(o && o.root); if (!root) return { ok: false, error: 'bad_path' };
  if (op === 'gen') {
    const own = String(o.own || ''); if (!MAT_OWN.test(own)) return { ok: false, error: 'bad_name' }; const X = PX(root), dir = X.join(root, ...own.split(/[\\/]/), 'GENERAL');
    try { const L = (await within(fs.promises.readdir(dir), 8000)).filter((n) => !/^[.~]/.test(n) && matKind(n)).slice(0, 400), S = (await stPool(L, 8, async (n) => { const s = await stStat(X.join(dir, n)); return s && s.size ? { n, s } : null; })).filter(Boolean).sort((a, b) => b.s.mtimeMs - a.s.mtimeMs);
      return { ok: true, path: dir, files: S.slice(0, 40).map((x) => matTok(X.join(dir, x.n), x.s)), more: Math.max(0, S.length - 40) }; } catch (e) { return { ok: false, error: errOf(e) }; }
  }
  if (op === 'put') {
    const rel = String(o.rel || ''), req = String(o.req || ''); if (!ST_REL.test(rel) || !MAT_REQ.test(req)) return { ok: false, error: 'bad_name' }; const Q = matLoad(), out = [];
    for (const it of (Array.isArray(o.items) ? o.items : []).slice(0, 40)) {
      const id = String((it && it.id) || ''), s = MAT_SRC.get(String((it && it.t) || '')); if (!MAT_ID.test(id) || Q.some((x) => x.id === id)) continue; if (!s) { out.push({ id, e: 'src_gone' }); continue; }
      Q.push({ id, req, root, rel, src: s.p, p: /^P\d{2,3}$/.test(it.p) ? it.p : '', k: /^[A-Z]{2,6}$/.test(it.k) ? it.k : '', st: 'q', at: Date.now() }); out.push({ id });
    }
    matSave(); setTimeout(matRun, 0); return { ok: true, list: out };
  }
  return { ok: false, error: 'bad_op' };
});
/* ═══ 1.9.32 (v2254) — مجلّد البثّ: هل وصل ملفّ التقرير كاملاً؟ قراءةٌ فقط، فلا يُكتب في هذا المجلّد حرف ولا يُمحى منه شيء ولا يُعاد اسمه ═══
   · names ما في المجلّد وما تحته (ثلاث درجات: كثيرٌ من الأنظمة يضع لكلّ يومٍ مجلّداً): كلّه أوّل مرّة، ثمّ ما زاد وما راح وحدهما.
   · stat حجم أسماءٍ بعينها ووقتها · last أحدث ما وصل (زرّ «افحص») · chk هل الملفّ كامل: تُقرأ أوّل ثانيتين وآخر ثماني ثوانٍ لا الملفّ كلّه، فلا يثقل على جهاز البثّ وهو على الهواء.
   mp4 مقطوعٌ يقول مدّته كاملة، ونسخٌ توقّف يترك حجمه كاملاً وآخره أصفاراً: كلاهما لا آخر له يُقرأ. */
const AIR_EXT = /\.(mxf|mov|mp4|m4v|avi|mpe?g|m2[vtp]|mts|ts|gxf|lxf|dv|mkv|wmv)$/i, AIR_IX = /\.(mxf|mov|mp4|m4v|avi|mkv)$/i;   /* IX: مدّته مكتوبةٌ فيه، فيُعرف إن نقص آخره */
const AIR = { root: '', gen: '', seen: new Set(), more: false, busy: false };
async function airNames(root) {
  const X = PX(root), out = []; let q = [['', 0]], more = false;
  for (let k = 0; q.length && k < 80 && out.length < 20000; k++) {
    const [sub, lv] = q.shift(); let L; try { L = await within(fs.promises.readdir(sub ? X.join(root, ...sub.split('/')) : root, { withFileTypes: true }), 15000); } catch (e) { if (!sub) throw e; continue; }
    const at = (n) => (sub ? sub + '/' : '') + n; let D = [];
    for (const e of L) { if (/^[.~$]/.test(e.name)) continue; if (e.isFile()) { if (AIR_EXT.test(e.name)) out.push(at(e.name)); } else if (e.isDirectory() && lv < 3) D.push(at(e.name)); }
    if (D.length > 20) { more = true; const T = await stPool(D.slice(0, 400), 8, async (d) => { try { return (await within(fs.promises.stat(X.join(root, ...d.split('/'))), 8000)).mtimeMs; } catch (e) { return 0; } }); D = D.slice(0, 400).map((d, i) => [d, T[i]]).sort((a, b) => b[1] - a[1]).slice(0, 20).map((x) => x[0]); }   /* الأحدث وحدها */
    q = q.concat(D.map((d) => [d, lv + 1]));
  }
  return { names: out.slice(0, 20000), more: more || q.length > 0 || out.length > 20000 };
}
async function airStat(root, n) { const s = await stStat(PX(root).join(root, ...n.split('/'))); return s ? { n, z: s.size, m: Math.round(Math.max(s.mtimeMs, s.birthtimeMs || 0) / 1000), sg: stSig(1, s.size, s.mtimeMs) } : null; }   /* m: متى صار هنا (النسخ يُبقي وقت الأصل، فيُؤخذ وقت إنشائه في المجلّد) */
async function airCheck(root, n, sg) {
  const f = PX(root).join(root, ...n.split('/')), a = await airStat(root, n), out = { ok: true, good: false, sg };
  if (!a) return Object.assign(out, { e: 'gone' }); if (a.sg !== sg) return Object.assign(out, { e: 'busy' }); if (!a.z) return Object.assign(out, { e: 'empty' });
  try { await (await within(fs.promises.open(f, 'r'), 8000)).close(); } catch (e) { return Object.assign(out, { e: e && (e.code === 'EACCES' || e.code === 'EPERM') ? 'denied' : 'busy' }); }
  const map = ['-map', '0:v:0', '-map', '0:a:0?'], h = await stDecode(['-i', f].concat(map, ['-t', '2']));
  if (h.e === 'no_tool' || h.e === 'tool') return Object.assign(out, { e: 'no_tool' }); if (h.e) return Object.assign(out, { e: 'busy' });
  const d = h.dur ? { d: Math.round(h.dur * 10) / 10 } : {}; let e = h.code || !h.fr ? 'cut' : '';
  if (!e && AIR_IX.test(n)) {
    if (!h.dur) e = 'nodur';
    else {
      const want = h.dur > 12 ? 8 : h.dur, t = await stDecode((h.dur > 12 ? ['-sseof', '-8'] : []).concat(['-i', f], map)); if (t.e) return Object.assign(out, { e: 'busy' });
      if (t.code || !(t.t >= want - 0.15 || (h.fps && t.fr >= want * h.fps - 3))) e = 'cut';
    }
  }
  const b = await airStat(root, n); if (!b || b.sg !== sg) return Object.assign(out, { e: b ? 'busy' : 'gone' });   /* تغيّر وهو يُقرأ */
  return Object.assign(out, d, e ? { e } : { good: true });
}
ipcMain.handle('tf-play', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const op = String((o && o.op) || ''), root = stRoot(o && o.root); if (!root) return { ok: false, error: 'bad_path' };
  const mine = (n) => AIR.root === root && AIR.seen.has(n);   /* لا يُقرأ إلّا اسمٌ رأيناه في المجلّد نفسه */
  try {
    if (op === 'names' || op === 'last') {
      const [R, tool] = await Promise.all([airNames(root), stTool()]), now = new Set(R.names), same = op === 'names' && AIR.root === root && !!AIR.gen && AIR.gen === String(o.gen || ''), was = AIR.seen;
      Object.assign(AIR, { root, seen: now, more: R.more, gen: op === 'names' ? Date.now().toString(36) + Math.random().toString(36).slice(2, 6) : '' });
      if (op === 'names') return Object.assign({ ok: true, gen: AIR.gen, n: now.size, more: R.more, tool, full: !same }, same ? { add: R.names.filter((n) => !was.has(n)), gone: [...was].filter((n) => !now.has(n)) } : { add: R.names, gone: [] });
      const t0 = Date.now(), S = (await stPool(R.names.slice(-4000), 16, async (n) => (Date.now() - t0 > 10000 ? null : airStat(root, n)))).filter(Boolean).sort((a, b) => b.m - a.m);
      return { ok: true, n: now.size, more: R.more, tool, last: S.slice(0, 8) };
    }
    if (op === 'stat') return { ok: true, files: (await stPool((Array.isArray(o.names) ? o.names : []).map(String).filter(mine).slice(0, 200), 8, (n) => airStat(root, n))).filter(Boolean) };
    if (op === 'chk') {
      const n = String(o.n || ''); if (!mine(n)) return { ok: true, good: false, e: 'gone' }; if (AIR.busy) return { ok: false, error: 'busy' }; AIR.busy = true;
      try { return await airCheck(root, n, String(o.sg || '')); } finally { AIR.busy = false; }
    }
  } catch (e) { return { ok: false, error: e && e.code === 'ENOTDIR' ? 'not_dir' : errOf(e) }; }
  return { ok: false, error: 'bad_op' };
});
/* ═══ 1.9.38 (v2434) — مكتبة المحطة: مجلد الصور على الشبكة. كل العمل في stlib.js: لا يُمحى ملف ولا يُكتب فوقه */
let slX = null;
const slMake = () => slX || (slX = require('./stlib.js').make({ PX, within, errOf, stRoot, ffmpegPath, spawn, test: stTest, pick: async () => {
  try { const r = await dialog.showOpenDialog(win, { title: 'مجلد مكتبة المحطة على الشبكة', properties: ['openDirectory'] }); if (r.canceled || !r.filePaths || !r.filePaths[0]) return { ok: false, error: 'canceled' };
    return PATH_OK.test(r.filePaths[0]) ? { ok: true, path: r.filePaths[0] } : { ok: false, error: 'bad_path' }; } catch (e) { return { ok: false, error: 'dialog' }; } } }));
ipcMain.handle('tf-lib', async (ev, o) => { if (!fromApp(ev)) return { ok: false, error: 'origin' }; try { return await slMake()(o); } catch (e) { return { ok: false, error: errOf(e) }; } });
/* ═══ 1.9.33 (v2261) — مواد من الخارج: كمبيوتر المحطّة ينزّلها من الإنترنت إلى مجلّد الطلب ويفحصها. وما لا طلب له ينزل في OUTSIDE ═══
   · get هذا الملفّ مطلوب (أو عنوانٌ جديد له) · state أين وصل كلّ واحد، وهي نبضة الصفحة: توقّفت دقيقتين ونصفاً؟ يتوقّف التنزيل · land كلّ شيءٍ تمام، خذ اسمك · stop أُزيل: لا يُكتب · hold ينزّله الآخر · ack قالته الصفحة للقاعدة
   · انقطع النت أو أُطفئ الجهاز: ما نزل يبقى في .tf-….part بجانب مكانه، ويكمل من حيث توقّف، ولو أكمله الجهاز الاحتياطيّ.
   · لا يأخذ اسمه في المجلّد إلّا وحجمه كاملٌ ويُفتح. ولا يُمحى هنا إلّا ملفّ .part الذي كتبته هذه الدوالّ. */
const OUT_REL = /^OUTSIDE[\\/]\d{6}_[a-z0-9-]{1,24}_[A-Z0-9]{3}$/, OUT_ID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/, OUT_URL = /^https:\/\/(?:[^/?#\s@]+\/storage\/v1\/object\/sign\/outside\/\S+|[0-9a-f]{32}(?:\.eu|\.fedramp)?\.r2\.cloudflarestorage\.com\/[a-z0-9-]+\/outside\/\S+[?&]X-Amz-Signature=[0-9a-f]{64})$/;   /* 1.9.34 (v2286) — أو رابطٌ موقّع من المخزن الثاني */
const OUT = { q: null, ac: new Map(), beat: 0, t: null, wait: [2000, 5000, 10000, 20000, 30000], idle: 60000, off: 60000, dead: 150000 }, OUT_FILE = () => path.join(app.getPath('userData'), 'out-queue.json');
const outLoad = () => { if (!OUT.q) { try { OUT.q = JSON.parse(fs.readFileSync(OUT_FILE(), 'utf8')).filter((x) => x && outGood(x)); } catch (e) { OUT.q = []; } OUT.q.forEach((x) => { if (x.st !== 'ok') x.st = 'part'; }); } return OUT.q; };   /* بعد التشغيل: القاعدة تقول ما بقي مطلوباً */
const outSave = () => { try { fs.writeFileSync(OUT_FILE(), JSON.stringify(OUT.q.map((x) => Object.assign({}, x, { url: undefined, back: undefined })))); } catch (e) {} };
const outGood = (x) => OUT_ID.test(x.id) && !!stRoot(x.root) && (x.own ? OUT_REL : ST_REL).test(x.rel) && !!matKind('a.' + x.x) && x.z > 0 && x.z <= 2 ** 40 && Number.isSafeInteger(x.z) && (!x.g || !x.own && OUT_G.test(x.g) && matKind('a.' + x.x) === 'video');
const outDir = (x) => PX(x.root).join(x.root, ...x.rel.split(/[\\/]/), ...(x.own ? [] : [x.g ? 'GFX' : 'MATERIAL'])), outPart = (x) => PX(x.root).join(outDir(x), '.tf-' + x.id.replace(/-/g, '') + '.part');
const outSay = (x) => ({ id: x.id, st: x.st, pct: x.pct || 0, e: x.e || '', f: x.f || '', d: x.d || 0, dir: x.rel });
const outErr = (e) => { const c = e && e.code; return c === 'ENOSPC' || c === 'EDQUOT' ? 'no_space' : c === 'EACCES' || c === 'EPERM' ? 'denied' : /^(net|url|halt|size|gone|no_space)$/.test(c) ? c : 'off'; };
const outX = (code) => Object.assign(new Error(code), { code });
async function outDrop(x) { x.gone = true; const a = OUT.ac.get(x.id); if (a) a.abort(); OUT.q = OUT.q.filter((q) => q !== x); if (!a && x.st !== 'ok') { try { await within(fs.promises.unlink(outPart(x)), 8000); } catch (e) {} } }   /* ما زال يُكتب؟ يمحوه outOne حين يتوقّف */
/* من الإنترنت إلى .part، من حيث توقّف */
async function outFetch(x, part, at, sig, live) {
  let r; try { r = await doorFetch(x.url, { headers: at ? { Range: 'bytes=' + at + '-' } : {}, cache: 'no-store', signal: sig }); } catch (e) { throw outX('net'); }
  if ([400, 401, 403, 404, 410].includes(r.status)) throw outX('url'); if (r.status !== 200 && r.status !== 206) throw outX(r.status === 416 ? 'size' : 'net');
  if (at && (r.status === 200 || Number((/^bytes (\d+)-/.exec(r.headers.get('content-range') || '') || [])[1]) !== at)) { if (r.status !== 200) throw outX('size'); at = 0; }   /* الخادم أعاده من أوّله */
  const h = await within(fs.promises.open(part, at ? 'r+' : 'w'), 8000); let pos = at, L = [], n = 0, shown = 0, wrote = Date.now();
  const flush = async () => { const b = Buffer.concat(L, n); L = []; n = 0; for (let i = 0; i < b.length;) { const w = await within(h.write(b, i, b.length - i, pos), 60000); i += w.bytesWritten; pos += w.bytesWritten; } };
  try {
    try {
      for await (const c of r.body) {
        live(); if (pos + n + c.length > x.z) { n = 0; L = []; throw outX('size'); } L.push(Buffer.from(c)); n += c.length; if (n >= 4194304 || Date.now() - wrote > 2000) { await flush(); wrote = Date.now(); }
        if (Date.now() - shown > 300) { shown = Date.now(); x.pct = Math.min(98, Math.floor((pos + n) / x.z * 100)); if (shown - OUT.beat > OUT.dead) throw outX('halt'); }
      }
    } catch (e) { throw e && /^(size|halt|ENOSPC|EDQUOT|EACCES|EPERM|EIO|ETIMEOUT|EBADF)$/.test(e.code) ? e : outX('net'); } finally { await flush(); }
  } finally { await h.close().catch(() => {}); }
  if (pos < x.z) throw outX('net');
}
/* رُبط بطلبٍ بعد أن نزل: يُنسخ من OUTSIDE، والأصل يبقى مكانه */
async function outCopy(x, part, sig, live) {
  const src = PX(x.root).join(x.root, ...x.from.dir.split(/[\\/]/), x.from.f), s = await stStat(src); if (!s) throw outX('gone'); x.z = s.size; let n = 0;
  await require('stream/promises').pipeline(fs.createReadStream(src, { highWaterMark: 4194304 }), async function* (I) { for await (const b of I) { live(); n += b.length; x.pct = Math.min(98, Math.floor(n / s.size * 100)); yield b; } }, fs.createWriteStream(part, { highWaterMark: 4194304 }), { signal: sig });
}
/* يُفتح؟ ← '' أو cut (وصلنا كلّه، لكنّه مقطوعٌ عند صاحبه) أو type (ليس ما يقوله اسمه) */
const OUT_MEDIA = /^(?:[\s\S]{4}(?:ftyp|moov|mdat|wide|free|skip|pnot)|\x1aE\xdf\xa3|RIFF|RF64|\x06\x0e\+4|\x00\x00\x01|G[\s\S]{187}G|[\s\S]{4}G[\s\S]{191}G|ID3|\xff(?:\xd8\xff|[\xe0-\xff])|fLaC|OggS|#!AMR|\x89PNG|GIF8|II\*\x00|MM\x00\*|FORM|BM)/;
/* قُطع قبل أن يصل إلينا؟ في mp4 وmov كلّ قسمٍ يقول طوله: قسمٌ يمتدّ بعد آخر الملفّ يعني أنّ آخره ناقص، ولو فُتح أوّله */
async function outShort(h, z) {
  const b = Buffer.alloc(16); for (let at = 0, i = 0; at + 8 <= z && i < 4000; i++) {
    const { bytesRead: n } = await within(h.read(b, 0, 16, at), 15000), t = b.toString('latin1', 4, 8); let w = b.readUInt32BE(0); if (n < 8 || !/^[A-Za-z0-9 \xa9]{4}$/.test(t)) return false;
    if (w === 1 && n === 16) w = Number(b.readBigUInt64BE(8)); if (w < 8) return false; at += w; if (at > z) return /^(?:mdat|moov|moof|free|skip|uuid)$/.test(t);
  }
  return false;
}
async function outCheck(f, x) {
  const B = Buffer.alloc(4096), h = await within(fs.promises.open(f, 'r'), 8000); let n = 0, short = false; try { n = (await within(h.read(B, 0, 4096, 0), 15000)).bytesRead; short = /^[\s\S]{4}(?:ftyp|moov|mdat|wide|free|skip|pnot)/.test(B.toString('latin1', 0, 8)) && await outShort(h, x.z); } finally { await h.close().catch(() => {}); }
  const s = B.toString('latin1', 0, n), k = matKind('a.' + x.x); if (/^(?:MZ|\x7fELF|#!(?!AMR)|Rar!|7z\xbc\xaf|\xca\xfe\xba\xbe)/.test(s)) return 'type';
  if (k === 'doc') return (x.x === 'pdf' ? /%PDF-/ : /^(?:txt|csv|srt)$/.test(x.x) ? /^(?:\xff\xfe|\xfe\xff|[^\x00]*$)/ : /^(?:PK\x03\x04|\xd0\xcf\x11\xe0|\{\\rtf|\s*<)/).test(s) ? '' : 'type';
  if (!OUT_MEDIA.test(s)) return 'type'; if (short) return 'cut'; if (k === 'image' && /^[\s\S]{4}ftyp/.test(s)) return '';   /* HEIC: صورة الآيفون، ولا تقرؤها كلّ أداة */
  const r = await stDecode(['-i', f].concat(k === 'audio' ? ['-map', '0:a:0', '-t', '2'] : k === 'image' ? ['-map', '0:v:0', '-frames:v', '1'] : ['-map', '0:v:0', '-map', '0:a:0?', '-t', '2']));
  if (r.e === 'no_tool' || r.e === 'tool') return ''; if (r.e) throw outX('off'); if (k !== 'image' && r.dur) x.d = Math.round(r.dur * 10) / 10;
  return (k === 'audio' ? r.t > 0 : r.fr > 0) ? '' : 'cut';
}
async function outOne(x) {
  const ac = new AbortController(), part = outPart(x); let last = Date.now(), quiet = false; const live = () => { last = Date.now(); }, tm = setInterval(() => { if (Date.now() - last > OUT.idle) { quiet = true; ac.abort(); } }, 1000); OUT.ac.set(x.id, ac);
  Object.assign(x, { st: 'load', e: '' });
  try {
    if (!(await within(fs.promises.stat(x.root), 8000)).isDirectory()) throw outX('off'); await within(fs.promises.mkdir(outDir(x), { recursive: true }), 8000);
    let at = x.from ? 0 : ((await stStat(part)) || { size: 0 }).size; if (at > x.z) at = 0; if (at && !x.back) at = Math.max(0, at - 1048576);   /* آخر ميغا كُتبت قبل أن ينطفئ الجهاز: تُعاد */
    x.back = true; let free = -1; try { const s = await within(fs.promises.statfs(x.root), 8000); free = s.bavail * s.bsize; } catch (e) {} if (free >= 0 && free < x.z - at + 209715200) throw outX('no_space');
    if (x.from) await outCopy(x, part, ac.signal, live); else if (at < x.z) await outFetch(x, part, at, ac.signal, live);
    clearInterval(tm); if (x.gone) throw outX('halt'); const st = await stStat(part); if (!st) throw outX('off'); if (st.size !== x.z) throw outX('size');
    Object.assign(x, { st: 'check', pct: 99 }); let bad = await outCheck(part, x); if (bad) { await new Promise((r) => setTimeout(r, 1500)); const s2 = await stStat(part); if (!s2 || s2.size !== x.z) throw outX('off'); bad = await outCheck(part, x); }   /* مرّتان: انقطاع الشبكة وهو يُقرأ ليس عيباً في الملفّ */
    if (bad) { try { await within(fs.promises.unlink(part), 8000); } catch (e) {} Object.assign(x, { st: 'bad', e: bad }); } else x.st = 'have';
  } catch (er) {
    let e = x.gone || ac.signal.aborted && !quiet ? 'halt' : quiet ? (x.from ? 'off' : 'net') : outErr(er);
    if (e === 'size') { try { await within(fs.promises.unlink(part), 8000); } catch (z) {} if ((x.sz = (x.sz || 0) + 1) >= 3) { Object.assign(x, { st: 'bad', e }); return; } e = 'net'; }   /* لا يطابق: من أوّله، ثلاث مرّات */
    if (e === 'halt') { x.st = 'part'; if (x.gone) { try { await within(fs.promises.unlink(part), 8000); } catch (z) {} } return; }
    if (e === 'gone') { Object.assign(x, { st: 'bad', e }); return; }
    if (e === 'url') { x.url = ''; x.ur = (x.ur || 0) + 1; }
    x.no = e === 'net' && x.pct > (x.was || 0) ? 0 : (x.no || 0) + 1; x.was = x.pct;
    Object.assign(x, { st: 'wait', e, next: Date.now() + (e === 'net' ? OUT.wait[Math.min(x.no, OUT.wait.length - 1)] : e === 'url' ? (x.ur > 3 ? OUT.off : 0) : OUT.off) });
  } finally { clearInterval(tm); OUT.ac.delete(x.id); }
}
/* اثنان معاً: صورةٌ لا تنتظر فيديو كبيراً */
function outRun() {
  clearTimeout(OUT.t); if (Date.now() - OUT.beat > OUT.dead) return; const now = Date.now(), L = outLoad();
  for (const x of L) { if (OUT.ac.size >= 2) break; if ((x.st === 'q' || x.st === 'wait' && x.next <= now) && (x.url || x.from) && !OUT.ac.has(x.id)) outOne(x).catch(() => { x.st = 'part'; }).then(() => { outSave(); outRun(); }); }
  const w = L.filter((x) => x.st === 'wait' && (x.url || x.from) && x.next > now); if (w.length) { OUT.t = setTimeout(outRun, Math.max(50, Math.min(...w.map((x) => x.next)) - now)); if (OUT.t.unref) OUT.t.unref(); }
}
ipcMain.handle('tf-out', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const op = String((o && o.op) || ''), Q = outLoad(), id = String((o && o.id) || ''), x = Q.find((q) => q.id === id);
  if (op === 'state') {   /* on: هذا الجهاز هو العامل الآن. لا؟ يتوقّف كلّ شيء، وما نزل يبقى للآخر */
    if (o.on === true) { OUT.beat = Date.now(); outRun(); } else if (o.on === false) { OUT.beat = 0; clearTimeout(OUT.t); for (const q of Q) { const a = OUT.ac.get(q.id); if (a) a.abort(); else if (!/^(ok|bad)$/.test(q.st)) q.st = 'part'; } }
    return { ok: true, r2: true, gfx: true, list: Q.map(outSay) };   /* r2: يفهم روابط المخزن الثاني، فتعرف القاعدة أنّه ينزّل منه */
  }
  if (op === 'get') {
    const j = { id, root: stRoot(o.root), rel: String(o.rel || ''), own: o.own === true, z: Number(o.z), x: String(o.x || ''), p: /^P\d{2,3}$/.test(o.p) ? o.p : '', w: /^[a-z0-9-]{1,24}$/.test(o.w) ? o.w : '', src: o.src === 'TEAM' ? 'TEAM' : 'OUT', g: o.g ? String(o.g) : '' }, F = o.from && typeof o.from === 'object' ? { dir: String(o.from.dir || ''), f: String(o.from.f || '') } : null;
    if (!outGood(j)) return { ok: false, error: 'bad_name' }; if (F && !(OUT_REL.test(F.dir) && F.f && F.f.length <= 200 && !/[\\/:*?"<>|\x00-\x1f]/.test(F.f) && !/^\./.test(F.f))) return { ok: false, error: 'bad_name' };
    const url = String(o.url || ''); if (!F && url && !OUT_URL.test(url)) return { ok: false, error: 'bad_url' };
    if (x && /^(ok|bad|have|check|load)$/.test(x.st)) return { ok: true, st: x.st };
    if (F && j.own) { if (x) OUT.q = Q.filter((q) => q !== x); OUT.q.push(Object.assign(j, { st: 'ok', f: F.f, pct: 100 })); outSave(); return { ok: true, st: 'ok' }; }   /* ملفّاته تبقى حيث هي: الطلب بلا مجلّد */
    if (x) { if (x.root !== j.root || x.rel !== j.rel) { try { await within(fs.promises.unlink(outPart(x)), 8000); } catch (e) {} } Object.assign(x, j, F ? { from: F } : url ? { url } : {}, x.st === 'part' || x.e === 'url' ? { st: 'q', e: '', next: 0 } : {}); } else OUT.q.push(Object.assign(j, F ? { from: F } : { url }, { st: 'q', at: Date.now() }));
    outSave(); outRun(); return { ok: true, st: 'q' };
  }
  if (op === 'land') {
    if (!x || x.st !== 'have') return { ok: false, error: 'gone' }; x.st = 'land'; const X = PX(x.root), dir = outDir(x), [, a, code] = /^\d{6}_([a-z0-9-]+)_([A-Z0-9]+)$/.exec(x.rel.split(/[\\/]/).pop());
    const who = x.w.replace(/(^|-)([a-z])/g, (m, b, c) => b + c.toUpperCase()).replace(/^-+|-+$/g, ''), base = (x.own ? [x.src, who || 'Someone'] : [a, x.p, x.src, who]).filter(Boolean).join('_') + '_';
    try { x.f = x.g ? await gfxLand(X, dir, outPart(x), x.g, x.x) : await matLand(X, dir, outPart(x), base, '_' + code + '.' + x.x); Object.assign(x, { st: 'ok', pct: 100 }); outSave(); return Object.assign({ ok: true }, outSay(x)); } catch (e) { Object.assign(x, { st: 'wait', e: outErr(e), next: Date.now() + OUT.off }); return { ok: false, error: x.e }; }
  }
  if (op === 'hold') { for (const q of Q.filter((y) => (Array.isArray(o.ids) ? o.ids : []).includes(y.id) && !/^(ok|bad)$/.test(y.st))) { const a = OUT.ac.get(q.id); if (a) a.abort(); else q.st = 'part'; } return { ok: true }; }   /* ينزّله الكمبيوتر الآخر: ما كُتب يبقى له */
  if (op === 'stop') { for (const q of Q.filter((y) => (Array.isArray(o.ids) ? o.ids : []).includes(y.id))) await outDrop(q); outSave(); return { ok: true }; }
  if (op === 'ack') { OUT.q = Q.filter((q) => q !== x || !/^(ok|bad)$/.test(q.st)); outSave(); return { ok: true }; }
  return { ok: false, error: 'bad_op' };
});
ipcMain.handle('tf-desk-caps', (ev) => fromApp(ev)
  ? { v: '1.9.39', pin: true, comfyNet: true, comfyInfo: true, asrModels: true, ctx: true, llm: true, vision: true, comfy: true, asr: asrReady(), sys: true, agentTest: true, oldDir: true, dayStart: true, llmImport: true, llmCpu: true, oldClean: true, inews: true, popLock: true, pinSet: true, splash: SPLASH_ON, boot: true, splashPhotos: true, splashLogin: true, auto: !!MEDIA.root && PATH_OK.test(MEDIA.root), avid: !!MEDIA.avidWatch && PATH_OK.test(MEDIA.avidWatch), paths: !!CFG.openPaths, reveal: true, version: app.getVersion(), updates: UPD.configured, agent: !CFG.agentPaused, agentOn: AGENT.on, bkMirror: true, bkFiles: true, bkFilesRestore: true, inewsMe: true, asrGet: true, deep: true, inmeLive: true, newsPage: true, sizes: true, pinGlass: true, idle: true, station: true, mat: true, play: true, aeSet: true, stlib: true, avidWin: true, inews2: true, devtools: DEVTOOLS, safePaths: true, screen: SCREEN, pullPause: true, cred: credCan(), gallery: true, dragOut: true, out: true }
  : {});
/* 1.9.1 (v715) — «أعد التسمية» من تقرير الاستلام: في المجلّد نفسه وحده داخل جذر المصدر · اسمٌ آمن بلا مسار ولا امتدادٍ آخر ·
   لا يكتب فوق ملفٍّ موجود. الوكيل يرى الاسم الجديد في دورته التالية فيستلمه بقاعدته. */
ipcMain.handle('tf-agent-rename', async (ev, p, to) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const c = AGENT.cfg; if (!c || !c.src) return { ok: false, error: 'no_config' };
  const from = String(p || ''), nm = String(to || '').trim();
  if (!PATH_OK.test(from) || !agInside(c.src, from) || !AG_IMG.test(from)) return { ok: false, error: 'bad_path' };
  if (!nm || nm.length > 120 || /[\\/:*?"<>|\x00-\x1f]/.test(nm) || /^[.~ ]/.test(nm) || /[. ]$/.test(nm)) return { ok: false, error: 'bad_name' };
  const X = PX(from), dir = X.dirname(from), ext = X.extname(from), dest = X.join(dir, nm + ext);
  if (!agInside(c.src, dest) || X.dirname(dest) !== dir) return { ok: false, error: 'bad_path' };
  let taken = true; try { await within(fs.promises.access(dest), 4000); } catch (e) { taken = !(e && e.code === 'ENOENT'); }   /* مهلةٌ أو خطأٌ آخر: لا نخاطر بالكتابة فوقه */
  if (taken) return { ok: false, error: 'exists' };
  try { await within(fs.promises.rename(from, dest), 8000); return { ok: true, path: dest, file: nm + ext }; }
  catch (e) { return { ok: false, error: e && e.code === 'ENOENT' ? 'not_found' : 'failed' }; }
});


/* ═══ 1.9.37 (v2418) — رندرٌ من البيت ينزل في GFX (قسمه وحده: ليس من «مواد الطلب» ولا من تنزيل المواد من الخارج) ═══ */
/* 1.9.37 (v2418) — رندرٌ أرسله المصمم من بيته: ينزل في GFX باسمه (ومراقب المجلّد يسلّم الفقرة حين يراه)، لا في MATERIAL. لا يكتب فوق ملفٍّ: الاسم المأخوذ يأخذ النسخة التالية */
const OUT_G = /^[A-Za-z0-9][A-Za-z0-9_-]{2,150}$/;
async function gfxLand(X, dir, part, base, x) {
  const taken = new Set((await within(fs.promises.readdir(dir), 12000)).filter((n) => !/^[.~]/.test(n)).map((n) => n.replace(/\.[A-Za-z0-9]{2,5}$/, '').toLowerCase())); let b = base, f = '';
  for (let i = 0; i < 200 && !f; i++) {
    while (taken.has(b.toLowerCase())) b = /_v\d+(?=_|$)/i.test(b) ? b.replace(/_v(\d+)(?=_|$)/i, (_, v) => '_v' + (Number(v) + 1)) : b + '_v2';
    try { await (await within(fs.promises.open(X.join(dir, b + '.' + x), 'wx'), 8000)).close(); f = b + '.' + x; } catch (e) { if (!e || e.code !== 'EEXIST') throw e; taken.add(b.toLowerCase()); }
  }
  if (!f) throw Object.assign(new Error('off'), { code: 'off' });
  try { await within(fs.promises.rename(part, X.join(dir, f)), 15000); } catch (e) { try { await fs.promises.unlink(X.join(dir, f)); } catch (er) {} throw e; }
  return f;
}

/* ═══ 1.2.1 — الطباعة: PDF مباشرٌ إلى «التنزيلات» بلا نافذةٍ منبثقة ═══
   كان البرنامج يفتح about:blank ليطبع، والغلاف يبعث كلّ نافذةٍ غريبةٍ إلى النظام فيقول ويندوز
   «لا تطبيق يفتح about». الآن الصفحة تسلّم المستند نفسه، ونافذةٌ مخفيّة تحوّله PDF وتحفظه
   باسمٍ لا يدهس ملفّاً موجوداً — وإشعارٌ يفتح مكانه. المستند من صفحة المحطة وحدها، وبمهلة. */
/* 1.9.35 (v2378) — صفحة أخبارٍ بلا RSS: تُقرأ عناوينها في نافذةٍ مخفيّة، بلا خداعٍ ولا تنزيل (desktop/news.js) */
let nwPg = null;
const newsPg = () => nwPg || (nwPg = require('./news.js').make({ BrowserWindow, session, lookup: async (h) => (await require('dns').promises.lookup(h, { all: true })).map((x) => x.address),
  agent: (ua) => (/takeflow/i.test(ua) ? ua : ua + ' TakeFlowTV/' + app.getVersion()), fetch: (u) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 10000); return doorFetch(u, { signal: c.signal, headers: { 'User-Agent': 'TakeFlowTV/' + app.getVersion() } }).finally(() => clearTimeout(t)); } }));
ipcMain.handle('tf-news', async (ev, o) => (fromApp(ev) ? newsPg().read({ url: String((o && o.url) || '').slice(0, 600), perm: !!(o && o.perm === true) }) : { ok: false, error: 'origin' }));
ipcMain.handle('tf-print-pdf', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const html = String((o && o.html) || '');
  if (!html || html.length > 6 * 1024 * 1024) return { ok: false, error: 'bad_doc' };
  const name = String((o && o.name) || 'TakeFlow.pdf').replace(/[\\/:*?"<>|\r\n]+/g, '-');
  let pw = null;
  try {
    pw = new BrowserWindow({ show: false, width: 900, height: 1200,
      webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false, images: true } });
    await within(pw.loadURL('data:text/html;charset=utf-8;base64,' + Buffer.from(html, 'utf8').toString('base64')), 15000);
    await new Promise((r) => setTimeout(r, 500));   /* الخطوط والصور */
    const pdf = await within(pw.webContents.printToPDF({ printBackground: true, preferCSSPageSize: true, margins: { marginType: 'default' } }), 30000);
    const to = uniquePath(app.getPath('downloads'), /\.pdf$/i.test(name) ? name : name + '.pdf');
    await within(fs.promises.writeFile(to, pdf), 8000);
    try {
      const n = new Notification({ title: 'حُفظ PDF', body: path.basename(to) + ' — اضغط لفتح مكانه', icon: ICON });
      n.on('click', () => shell.showItemInFolder(to));
      n.show();
    } catch (e) {}
    return { ok: true, path: to, name: path.basename(to) };
  } catch (e) { return { ok: false, error: errOf(e) }; }
  finally { try { if (pw) pw.destroy(); } catch (e) {} }
});

/* 1.9.14 (v1025) — الطابعة: قائمة طابعات الجهاز، والطباعة إلى طابعةٍ اختارها صاحبها (بلا نافذة النظام) · الصفحة وحدها */
ipcMain.handle('tf-printers', async (ev) => {
  if (!fromApp(ev) || !win || win.isDestroyed()) return { ok: false, error: 'origin' };
  try { const L = await within(win.webContents.getPrintersAsync(), 8000); return { ok: true, printers: (L || []).map(p => ({ name: String(p.name || ''), label: String(p.displayName || p.name || ''), def: !!p.isDefault })).filter(p => p.name).slice(0, 60) }; }
  catch (e) { return { ok: false, error: errOf(e) }; }
});
ipcMain.handle('tf-print-to', async (ev, o) => {
  if (!fromApp(ev) || !win || win.isDestroyed()) return { ok: false, error: 'origin' };
  const html = String((o && o.html) || ''), dev = String((o && o.device) || '').slice(0, 200);
  if (!html || html.length > 6 * 1024 * 1024) return { ok: false, error: 'bad_doc' };
  let known = [];
  try { known = (await within(win.webContents.getPrintersAsync(), 8000) || []).map(p => String(p.name || '')); } catch (e) { known = []; }
  if (!dev || known.indexOf(dev) < 0) return { ok: false, error: 'no_printer' };   /* اسمٌ من الجهاز نفسه وحده */
  let pw = null;
  try {
    pw = new BrowserWindow({ show: false, width: 900, height: 1200, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false, images: true } });
    await within(pw.loadURL('data:text/html;charset=utf-8;base64,' + Buffer.from(html, 'utf8').toString('base64')), 15000);
    await new Promise((r) => setTimeout(r, 500));
    const res = await within(new Promise((resolve) => pw.webContents.print({ silent: true, deviceName: dev, printBackground: true }, (ok, why) => resolve({ ok: !!ok, why: String(why || '') }))), 60000);
    return res.ok ? { ok: true, device: dev } : { ok: false, error: res.why || 'failed' };
  } catch (e) { return { ok: false, error: errOf(e) }; }
  finally { try { if (pw) pw.destroy(); } catch (e) {} }
});

/* من نافذة التسليم: «حدّد الجذر» حين لا جذر — نافذة النظام نفسها */
ipcMain.handle('tf-desk-pick', async (ev, key) => (fromApp(ev) && (key === 'root' || key === 'avidWatch')) ? { ok: await pickFolder(key), path: MEDIA[key] || '' } : { ok: false });

/* ① المسار التلقائيّ: <الجذر>\<اليوم>\<النشرة>\<رقم المادّة - العنوان>\<التصميم|المونتاج> */
ipcMain.handle('tf-fs-auto', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  if (!MEDIA.root || !PATH_OK.test(MEDIA.root)) return { ok: false, error: 'no_root' };
  o = o || {};
  const d = new Date(), pad = (n) => String(n).padStart(2, '0');
  /* 1.9.7 (v756) — يوم البثّ من الصفحة (YYYY-MM-DD) حين يأتي، وإلّا اليوم — كان يوم النقر دائماً فيُنشأ طلب الغد في مجلّد اليوم */
  const day = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(String(o.day || '')) ? String(o.day) : d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const item = [seg(o.ref, 40), seg(o.title, 60)].filter(Boolean).join(' - ') || 'بلا عنوان';
  const full = PX(MEDIA.root).join(MEDIA.root, day, seg(o.show, 50) || 'عامّ', item, o.role === 'montage' ? 'المونتاج' : 'التصميم');
  if (!PATH_OK.test(full)) return { ok: false, error: 'bad_path' };
  try { await within(fs.promises.mkdir(full, { recursive: true }), 8000); return { ok: true, path: full }; }
  catch (e) { return { ok: false, error: errOf(e) }; }
});

/* ② التحقّق: موجود؟ مجلّد أم ملفّ؟ كم ملفّاً؟ — بمهلة: مسار شبكةٍ لا يُصل إليه لا يعلّق النافذة */
ipcMain.handle('tf-fs-check', async (ev, p) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const v = String(p || '').trim();
  if (!PATH_OK.test(v)) return { ok: false, error: 'bad_path' };
  try {
    const st = await within(fs.promises.stat(v), 6000);
    if (!st.isDirectory()) return { ok: true, exists: true, dir: false, size: st.size, media: isMedia(v) };
    const names = (await within(fs.promises.readdir(v), 6000)).filter((n) => !/^[.~]/.test(n));
    return { ok: true, exists: true, dir: true, files: names.length, media: names.filter(isMedia).length };
  } catch (e) {
    if (e && e.code === 'ENOENT') return { ok: true, exists: false };
    return { ok: false, error: errOf(e) };
  }
});

/* ③ مراقبة مجلّد التسليم — فحصٌ دوريّ لا fs.watch (لا يُعتمد عليه في مجلّدات الشبكة):
   الملفّ «وصل» حين يثبت حجمه بين فحصين، والمؤقّت والجزئيّ لا يُحسبان. أربع مراقباتٍ معاً وساعتان حدّاً. */
const WATCH = new Map();
function stopWatch(id) { const w = WATCH.get(id); if (!w) return; clearInterval(w.timer); clearTimeout(w.stopAt); WATCH.delete(id); }
ipcMain.handle('tf-fs-watch', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const v = String((o && o.path) || '').trim(), id = String((o && o.id) || '').replace(/[^\w-]/g, '').slice(0, 40);
  if (!PATH_OK.test(v) || !id) return { ok: false, error: 'bad_path' };
  stopWatch(id);
  let names;
  try { names = await within(fs.promises.readdir(v), 6000); } catch (e) { return { ok: false, error: errOf(e) }; }
  while (WATCH.size >= 4) stopWatch(WATCH.keys().next().value);
  const seen = new Set(names), pending = new Map(), wc = ev.sender;
  const poll = async () => {
    let list;
    try { list = await within(fs.promises.readdir(v), 6000); } catch (e) { return; }
    for (const n of list) {
      if (seen.has(n) || /^[.~]|\.(tmp|part|partial|crdownload|tfpart)$/i.test(n)) continue;
      let st;
      try { st = await fs.promises.stat(PX(v).join(v, n)); } catch (e) { continue; }
      if (st.isDirectory()) { seen.add(n); continue; }
      const prev = pending.get(n);
      if (prev && prev.size === st.size && st.size > 0) {
        seen.add(n); pending.delete(n);
        if (!wc.isDestroyed()) wc.send('tf-fs-arrived', { id, name: n, path: PX(v).join(v, n), size: st.size, media: isMedia(n) });
      } else pending.set(n, { size: st.size });
    }
  };
  WATCH.set(id, { timer: setInterval(poll, 1500), stopAt: setTimeout(() => stopWatch(id), 2 * 3600e3) });
  return { ok: true, watching: v };
});
ipcMain.handle('tf-fs-unwatch', (ev, id) => { if (fromApp(ev)) stopWatch(String(id || '')); return { ok: true }; });

/* ④ المعاينة — رمزٌ عشوائيّ لكلّ ملفّ يطلبه البرنامج، يعيش ستّ ساعات. الرابط لا يحمل مساراً */
const TOKENS = new Map();
function tokenFor(file, mime) {
  const t = crypto.randomBytes(16).toString('hex');
  TOKENS.set(t, { file, mime, exp: Date.now() + 6 * 3600e3 });
  return 'tfmedia://m/' + t;
}
async function serveMedia(req) {
  try {
    const u = new URL(req.url);
    const e = TOKENS.get(u.pathname.replace(/^\/+/, ''));
    if (u.hostname !== 'm' || !e || e.exp < Date.now()) return new Response('', { status: 404 });
    const size = (await fs.promises.stat(e.file)).size;
    let start = 0, end = size - 1, status = 200;
    const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.get('range') || '').trim());
    if (m && (m[1] || m[2])) {
      status = 206;
      if (m[1]) { start = Number(m[1]); if (m[2]) end = Math.min(Number(m[2]), size - 1); }
      else { start = Math.max(0, size - Number(m[2])); }
    }
    if (start > end || start >= size) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    const h = { 'Content-Type': e.mime, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': (isAppOrigin(req.headers.get('origin')) ? new URL(req.headers.get('origin')).origin : APP_ORIGIN), 'Vary': 'Origin' };
    if (status === 206) h['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
    return new Response(Readable.toWeb(fs.createReadStream(e.file, { start, end })), { status, headers: h });
  } catch (err) { return new Response('', { status: 404 }); }
}
/* ffmpeg: ما في config.json، ثمّ المرفق مع التطبيق، ثمّ ما في PATH */
function ffmpegPath() {
  if (MEDIA.ffmpeg && fs.existsSync(MEDIA.ffmpeg)) return MEDIA.ffmpeg;
  const bundled = path.join(process.resourcesPath || __dirname, 'ffmpeg', process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg');
  return fs.existsSync(bundled) ? bundled : 'ffmpeg';
}
const PROXY_DIR = () => path.join(app.getPath('userData'), 'proxies');
const JOBS = new Map();
const secs = (t) => { const m = /(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(t || ''); return m ? (+m[1]) * 3600 + (+m[2]) * 60 + parseFloat(m[3]) : 0; };
const JOB_TO = new Map();   /* 1.9.33 (v2267) — من ينتظر النسخة: قد تطلبها نافذة Avid والبرنامج تجهّزها، فيصل الخبر إلى كليهما */
function makeProxy(job, file, out, wc) {
  const tmp = out + '.part.mp4';
  const args = ['-hide_banner', '-nostdin', '-y', '-i', file, '-map', '0:v:0?', '-map', '0:a:0?', '-vf', 'scale=-2:' + (Number(MEDIA.proxyHeight) || 540),
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-ac', '2', '-movflags', '+faststart', tmp];
  let dur = 0, last = -1, done = false;
  JOB_TO.set(job, new Set([wc]));
  const send = (ch, d) => { for (const to of JOB_TO.get(job) || []) { try { if (to && !to.isDestroyed()) to.send(ch, Object.assign({ job }, d)); } catch (e) {} } if (ch !== 'tf-media-progress') JOB_TO.delete(job); };
  const fail = (why) => { if (done) return; done = true; JOBS.delete(job); try { fs.unlinkSync(tmp); } catch (e) {} send('tf-media-failed', { error: why }); };
  let ff;
  try { ff = spawn(ffmpegPath(), args, { windowsHide: true }); } catch (e) { fail('no_ffmpeg'); return; }
  JOBS.set(job, ff);
  ff.on('error', (e) => fail(e && e.code === 'ENOENT' ? 'no_ffmpeg' : 'ffmpeg'));
  ff.stderr.on('data', (b) => {
    const t = String(b);
    if (!dur) dur = secs((/Duration: ([\d:.]+)/.exec(t) || [])[1]);
    const tm = /time=([\d:.]+)/.exec(t);
    if (dur && tm) { const pct = Math.min(99, Math.floor(secs(tm[1]) / dur * 100)); if (pct !== last) { last = pct; send('tf-media-progress', { pct }); } }
  });
  ff.on('close', (code) => {
    if (done) return;
    if (code !== 0) { fail('ffmpeg'); return; }
    try { fs.renameSync(tmp, out); } catch (e) { fail('ffmpeg'); return; }
    done = true; JOBS.delete(job);
    send('tf-media-ready', { url: tokenFor(out, 'video/mp4'), kind: 'video', proxy: true });
  });
}
/* النسخ الخفيفة تُحذف بعد سبعة أيّام */
function proxySweep() {
  try {
    const dir = PROXY_DIR();
    for (const n of fs.readdirSync(dir)) { const f = path.join(dir, n); try { if (Date.now() - fs.statSync(f).mtimeMs > 7 * 864e5) fs.unlinkSync(f); } catch (e) {} }
  } catch (e) {}
}
ipcMain.handle('tf-media-open', async (ev, o) => fromApp(ev) ? mediaOpen(ev.sender, o) : { ok: false, error: 'origin' });
async function mediaOpen(wc, o) {
  const v = String((o && o.path) || '').trim();
  if (!PATH_OK.test(v)) return { ok: false, error: 'bad_path' };
  let hit;
  try { hit = await mediaIn(v); } catch (e) { return { ok: false, error: e && e.code === 'NOMEDIA' ? 'no_media' : errOf(e) }; }
  const x = extOf(hit.file), name = path.basename(hit.file);
  if (!isMedia(hit.file)) return { ok: false, error: 'not_media' };
  const mime = PLAY_EXT[x];
  const kind = /^image\//.test(mime || '') ? 'image' : /^audio\//.test(mime || '') ? 'audio' : 'video';
  if (mime && !(o && o.proxy)) return { ok: true, url: tokenFor(hit.file, mime), kind, name, size: hit.st.size };
  if (kind !== 'video') return { ok: false, error: 'not_media' };
  const key = crypto.createHash('sha1').update(hit.file + '|' + hit.st.size + '|' + hit.st.mtimeMs).digest('hex').slice(0, 24);
  const out = path.join(PROXY_DIR(), key + '.mp4');
  try { if (fs.statSync(out).size > 0) return { ok: true, url: tokenFor(out, 'video/mp4'), kind: 'video', proxy: true, name }; } catch (e) {}
  if (JOBS.has(key)) { const to = JOB_TO.get(key); if (to) to.add(wc); return { ok: true, pending: true, job: key, name }; }
  if (JOBS.size >= 2) return { ok: false, error: 'busy' };
  try { fs.mkdirSync(PROXY_DIR(), { recursive: true }); } catch (e) {}
  makeProxy(key, hit.file, out, wc);
  return { ok: true, pending: true, job: key, name };
}

/* ⑤ إلى Avid: نسخٌ باسمٍ مؤقّت (.tfpart) ثمّ مطابقة الحجم ثمّ إعادة التسمية — لا يلتقط Avid نصف ملفّ */
ipcMain.handle('tf-avid-send', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  if (!MEDIA.avidWatch || !PATH_OK.test(MEDIA.avidWatch)) return { ok: false, error: 'no_avid' };
  const v = String((o && o.path) || '').trim(), id = String((o && o.id) || '').replace(/[^\w-]/g, '').slice(0, 40);
  if (!PATH_OK.test(v)) return { ok: false, error: 'bad_path' };
  let hit;
  try { hit = await mediaIn(v); } catch (e) { return { ok: false, error: e && e.code === 'NOMEDIA' ? 'no_media' : errOf(e) }; }
  const x = extOf(hit.file);
  if (!isMedia(hit.file)) return { ok: false, error: 'not_media' };
  try { await within(fs.promises.access(MEDIA.avidWatch, fs.constants.W_OK), 6000); } catch (e) { return { ok: false, error: 'avid_' + errOf(e) }; }
  const base = [seg(o && o.ref, 40), seg(o && o.title, 60)].filter(Boolean).join(' - ') || path.basename(hit.file, '.' + x);
  const P = PX(MEDIA.avidWatch);
  let dest = P.join(MEDIA.avidWatch, seg(base, 110) + '.' + x), i = 1;
  while (fs.existsSync(dest) && i < 500) dest = P.join(MEDIA.avidWatch, seg(base, 100) + ' (' + (i++) + ').' + x);
  const tmp = dest + '.tfpart', total = hit.st.size, wc = ev.sender;
  try {
    await new Promise((res, rej) => {
      const rs = fs.createReadStream(hit.file), ws = fs.createWriteStream(tmp);
      let got = 0, last = -1;
      rs.on('data', (b) => {
        got += b.length;
        const pct = total ? Math.floor(got / total * 100) : 100;
        if (pct !== last) { last = pct; try { if (!wc.isDestroyed()) wc.send('tf-avid-progress', { id, pct }); } catch (e) {} }
      });
      rs.on('error', rej); ws.on('error', rej); ws.on('finish', res);
      rs.pipe(ws);
    });
    const got = (await fs.promises.stat(tmp)).size;
    if (got !== total) throw Object.assign(new Error('size'), { code: 'ESIZE' });
    await fs.promises.rename(tmp, dest);
    return { ok: true, dest, size: total, name: path.basename(dest) };
  } catch (e) {
    try { await fs.promises.unlink(tmp); } catch (e2) {}
    return { ok: false, error: e && e.code === 'ESIZE' ? 'size_mismatch' : errOf(e) };
  }
});

/* ═══ الغلاف 1.9.3 (v742) — مجلّد الجرافيك على الشاشة والسحب إلى Avid ═══
   محمد: «فولدر الجرافيك يبيّن بالبرنامج وتسحب منه على Avid» (القرار: المعاينة والسحب الآن · إضافة Avid نفسها بحثٌ لاحق).
   · tf-fs-list: ملفّات الصور والفيديو والصوت في المجلّد (أو مجلّد الملفّ) — حتّى ٢٠٠ الأحدث أوّلاً، بمهلة، بلا مجلّداتٍ فرعيّة؛
     ولكلّ صورةٍ يقرؤها المتصفّح رمزُ معاينة (tfmedia:// كالمعاينة — لا مسار في الرابط)
   · tf-drag-out: السحب من البرنامج إلى Avid أو أيّ برنامج (webContents.startDrag) — لملفٍّ أعادته tf-fs-list في الساعتين
     الأخيرتين وحده: الصفحة لا تسحب ما لم يُعرض لها، ولا يُقرأ القرص لحظة السحب (مسار شبكةٍ بطيء لا يعلّق النافذة) */
const GAL_IMG = ['tif', 'tiff', 'psd', 'tga', 'bmp', 'exr', 'dpx', 'svg', 'ai', 'eps', 'pct', 'pict'], GAL_AUD = ['aif', 'aiff'];
const isGal = (p) => isMedia(p) || GAL_IMG.includes(extOf(p)) || GAL_AUD.includes(extOf(p));
const DRAG_OK = new Map(), THUMBS = new Map();
function thumbFor(file, mime) {
  const t = THUMBS.get(file), e = t && TOKENS.get(t.split('/').pop());
  if (e && e.exp > Date.now() + 600e3) return t;
  const u = tokenFor(file, mime); THUMBS.set(file, u);
  while (THUMBS.size > 1000) THUMBS.delete(THUMBS.keys().next().value);
  return u;
}
ipcMain.handle('tf-fs-list', async (ev, p) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const v = String(p || '').trim();
  if (!PATH_OK.test(v)) return { ok: false, error: 'bad_path' };
  let st, dir = v;
  try { st = await within(fs.promises.stat(v), 6000); } catch (e) { return { ok: false, error: errOf(e) }; }
  if (!st.isDirectory()) dir = PX(v).dirname(v);
  let names;
  try { names = (await within(fs.promises.readdir(dir), 6000)).filter((n) => !/^[.~]|\.(tmp|part|partial|crdownload|tfpart)$/i.test(n) && isGal(n)); }
  catch (e) { return { ok: false, error: errOf(e) }; }
  const out = [];
  for (const n of names.slice(0, 400)) {
    const f = PX(dir).join(dir, n);
    try { const s = await within(fs.promises.stat(f), 3000); if (s.isFile()) out.push({ f, n, size: s.size, mt: s.mtimeMs }); } catch (e) {}
  }
  out.sort((a, b) => b.mt - a.mt);
  const now = Date.now();
  for (const [k, d] of DRAG_OK) if (d.exp < now) DRAG_OK.delete(k);
  const files = out.slice(0, 200).map((o) => {
    const x = extOf(o.n), mime = PLAY_EXT[x] || '';
    DRAG_OK.set(o.f, { exp: now + 2 * 3600e3, size: o.size });
    const kind = (/^image\//.test(mime) || GAL_IMG.includes(x)) ? 'image' : (/^audio\//.test(mime) || GAL_AUD.includes(x)) ? 'audio' : 'video';
    return { name: o.n, path: o.f, size: o.size, mtime: new Date(o.mt).toISOString(), kind, ext: x, thumb: /^image\//.test(mime) && o.size <= 40 * 1048576 ? thumbFor(o.f, mime) : '' };
  });
  while (DRAG_OK.size > 2000) DRAG_OK.delete(DRAG_OK.keys().next().value);
  return { ok: true, dir, files, more: out.length > 200 };
});
ipcMain.on('tf-drag-out', (ev, p) => { if (fromApp(ev)) dragFiles(ev.sender, [p]); });
/* 1.9.33 (v2267) — ملفٌّ أو أكثر بسحبةٍ واحدة. ما لم يُسمح به لا يُسحب، ويُعاد كم سُحب */
function dragFiles(wc, list) {
  const now = Date.now(), L = (Array.isArray(list) ? list : []).slice(0, 120).map((p) => String(p || '').trim()).filter((v) => { const x = DRAG_OK.get(v); return !!x && x.exp >= now && PATH_OK.test(v); });
  if (!L.length) return 0;
  const v = L[0], d = DRAG_OK.get(v);
  let icon = null;
  try {
    const mime = PLAY_EXT[extOf(v)] || '';
    if (/^image\//.test(mime) && d.size <= 8 * 1048576) { const t = nativeImage.createFromPath(v); if (t && !t.isEmpty()) icon = t.resize({ width: 96 }); }
  } catch (e) {}
  if (!icon) { try { const a = nativeImage.createFromPath(ICON); if (a && !a.isEmpty()) icon = a.resize({ width: 64 }); } catch (e) {} }
  if (!icon) return 0;
  try { wc.startDrag(L.length > 1 ? { file: v, files: L, icon } : { file: v, icon }); return L.length; } catch (e) { return 0; }
}
/* 1.9.33 (v2267) — نافذة Avid: أين هذه الملفّات الآن؟ المسارات المكتوبة في الطلب وحدها (١٢٠)، لا مجلّدٌ يُقرأ ولا ملفٌّ يُفتح.
   ما وُجد منها صورةً أو فيديو أو صوتاً يُسمح بسحبه ساعتين. والمشاركة التي لا تجيب لا تُسأل مرّةً لكلّ ملفّ */
const shareOf = (p) => (/^\\\\[^\\/]+[\\/][^\\/]+|^[a-zA-Z]:/.exec(p) || [p.split('/').slice(0, 3).join('/')])[0].toLowerCase();
async function filesAt(list) {
  const L = [...new Set((Array.isArray(list) ? list : []).slice(0, 120).map((p) => String(p || '').trim()))].filter((p) => PATH_OK.test(p)), down = new Set(), now = Date.now();
  for (const [k, d] of DRAG_OK) if (d.exp < now) DRAG_OK.delete(k);
  return stPool(L, 6, async (p) => {
    const sh = shareOf(p), seq = /#{3,}/.exec(path.win32.basename(p)); if (down.has(sh)) return { p, ok: false, error: 'timeout' };
    try {
      if (seq) { const X = PX(p), B = X.basename(p), a = B.slice(0, seq.index), z = B.slice(seq.index + seq[0].length), n = (await within(fs.promises.readdir(X.dirname(p)), 6000)).filter((f) => f.startsWith(a) && f.endsWith(z) && /^\d+$/.test(f.slice(a.length, f.length - z.length))).length; return n ? { p, ok: true, seq: n, kind: '' } : { p, ok: false, error: 'not_found' }; }
      const s = await within(fs.promises.stat(p), 6000); if (s.isDirectory()) return { p, ok: true, dir: true, kind: '' };
      const x = extOf(p), mime = PLAY_EXT[x] || '', kind = !s.isFile() || !isGal(p) ? '' : (/^image\//.test(mime) || GAL_IMG.includes(x)) ? 'image' : (/^audio\//.test(mime) || GAL_AUD.includes(x)) ? 'audio' : 'video';
      if (kind) DRAG_OK.set(p, { exp: now + 2 * 3600e3, size: s.size });
      return { p, ok: true, size: s.size, kind, see: !!kind && isMedia(p), ext: x, thumb: /^image\//.test(mime) && s.size <= 40 * 1048576 ? thumbFor(p, mime) : '' };
    } catch (e) { const error = errOf(e); if (error === 'timeout') down.add(sh); return { p, ok: false, error }; }
  });
}

/* ═══════════════════════════════════════════════════════════════════
   الغلاف 1.6.0 (v661) — جهاز المحطّة: الذكاء المحلّيّ (Ollama) والتفريغ (whisper.cpp)
   ─────────────────────────────────────────────────────────────────
   · tf-llm: Ollama على هذا الجهاز وحده — 127.0.0.1:11434، أو عنوانٌ محلّيّ يكتبه صاحب الجهاز في config.json (ollama.url)؛
       الصفحة لا تختار العنوان. status · list · gen (نموذجٌ باسمٍ صالح · نصٌّ بسقف · التفكير لا يصل الصفحة) ·
       pull (تنزيل نموذج — التقدّم حدث tf-llm-pull) · del. النصّ يذهب إلى برنامجٍ على الجهاز نفسه ولا يخرج منه.
   · tf-asr: whisper.cpp — البرنامج والنموذج يختارهما صاحب الجهاز من نافذة النظام (tf-asr-pick) ويُحفظان في config.json؛
       الصفحة تسلّم صوتاً (WAV) فيكتبه الغلاف ملفّاً مؤقّتاً ويشغّل البرنامج بوسائط ثابتة (لا سطر أوامر من الصفحة)
       ويقرأ JSON الناتج — ثمّ يمحو المؤقّت. واحدٌ في كلّ مرّة، بمهلة عشرين دقيقة.
   · tf-sys: الذاكرة والمساحة الحرّة والمعالج — لتقول الصفحة أيّ نموذجٍ يناسب الجهاز.
   ═══════════════════════════════════════════════════════════════════ */
const LLM = { base: 'http://127.0.0.1:11434', pulls: new Map() };
(() => { try { const u = new URL(String((CFG.ollama && CFG.ollama.url) || '')); if (u.protocol === 'http:' && /^(127\.0\.0\.1|localhost|\[::1\])$/i.test(u.hostname)) LLM.base = u.origin; } catch (e) {} })();
const LLM_NAME = /^[a-z0-9][a-z0-9._-]{0,60}(?:\/[a-z0-9][a-z0-9._-]{0,60}){0,2}(?::[a-z0-9][a-z0-9._-]{0,40})?$/i;
/* 1.7.0 — الحدود أعلى (تعليمات البوت أطول من ٤٠٠٠) · السياق بقدر النصّ (٨١٩٢ ← ٣٢٧٦٨) · وصورٌ للرؤية (ثلاثٌ على الأكثر) */
const LLM_MAX = 48000, LLM_SYS_MAX = 16000, LLM_IMG_MAX = 12 * 1024 * 1024;
const llmCtx = (n) => Math.min(32768, Math.max(8192, Math.ceil((n / 2.2 + 2048) / 1024) * 1024));
async function llmFetch(p, o, ms) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms || 5000);
  try { return await fetch(LLM.base + p, Object.assign({ signal: ctl.signal }, o || {})); } finally { clearTimeout(t); }
}
/* 1.9.4 (v743) — سبب فشل التنزيل بدقّة. كان كلّ فشلٍ «غير مثبّت» — فيظنّ المحرّر أنّ Ollama نفسه لم يُثبَّت:
   اسمٌ ليس في مكتبة Ollama (404 · manifest) → no_such_model · نموذجٌ يحتاج Ollama أحدث (412 · newer version) → old_ollama */
const LLM_PULL_CODES = new Set(['no_such_model', 'old_ollama', 'net', 'disk', 'failed']);
/* 1.9.20 (v1742) — محمد: «تعذّر تنزيل qwen3:14b — هذا الاسم غير موجود في مكتبة Ollama». الاسم صحيح: Ollama يكتب «pull model manifest: …»
   في كلّ فشلٍ يبدأ من سجلّ المكتبة، ومنه انقطاع الشبكة (dial tcp · no such host · timeout · TLS · proxy) — فكانت «manifest» تُقرأ «الاسم غير موجود».
   الآن: الشبكة أوّلاً (net) ثمّ المساحة (disk) ثمّ «أحدث من Ollama» ثمّ «غير موجود» وحده حين يقوله Ollama صراحةً (file does not exist · 404) */
function llmPullErr(t, status) {
  const s = String(t || '');
  if (/dial tcp|no such host|lookup |i\/o timeout|timed? ?out|deadline exceeded|connection (refused|reset)|network is unreachable|tls|x509|certificate|proxy|EOF\b|ECONNREFUSED|ENOTFOUND|EAI_AGAIN/i.test(s)) return 'net';
  if (/no space left|not enough (disk )?space|disk (is )?full|ENOSPC/i.test(s)) return 'disk';
  if (status === 412 || /newer version|\b412\b/i.test(s)) return 'old_ollama';
  if (status === 404 || /file does not exist|does not exist|not found/i.test(s)) return 'no_such_model';
  return 'failed';
}
/* لا نصّ خطأٍ خام إلى الصفحة — رمزٌ تقوله بلغتها */
const llmErr = (e) => (e && e.name === 'AbortError') ? 'timeout'
  : /ECONNREFUSED|ECONNRESET|fetch failed|EHOSTUNREACH/i.test(String((e && e.message) || '') + ' ' + String((e && e.cause && e.cause.code) || '')) ? 'off' : 'failed';
const llmJSON = (o) => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });
ipcMain.handle('tf-llm', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const op = String((o && o.op) || ''), model = String((o && o.model) || '').trim();
  try {
    if (op === 'status') {
      let r;
      try { r = await llmFetch('/api/version', {}, 2500); } catch (e) { return { ok: true, on: false, why: llmErr(e) }; }   /* غير مثبّت أو متوقّف — حالٌ لا خطأ */
      if (!r.ok) return { ok: true, on: false, why: 'failed' };
      const j = await r.json().catch(() => ({}));
      return { ok: true, on: true, version: String(j.version || '').slice(0, 20) };
    }
    if (op === 'list') {
      const r = await llmFetch('/api/tags', {}, 5000);
      if (!r.ok) return { ok: false, error: 'off' };
      const j = await r.json().catch(() => ({}));
      const models = (Array.isArray(j.models) ? j.models : []).slice(0, 60).map((m) => ({ name: String(m.name || m.model || '').slice(0, 120), size: Number(m.size) || 0,
        family: String((m.details && m.details.family) || '').slice(0, 40), params: String((m.details && m.details.parameter_size) || '').slice(0, 20) })).filter((m) => LLM_NAME.test(m.name));
      return { ok: true, models, pulling: [...LLM.pulls.keys()] };
    }
    if (!LLM_NAME.test(model)) return { ok: false, error: 'bad_model' };
    if (op === 'gen') {
      const prompt = String((o && o.prompt) || ''), system = String((o && o.system) || '');
      if (!prompt.trim() || prompt.length > LLM_MAX || system.length > LLM_SYS_MAX) return { ok: false, error: 'bad_prompt' };
      const imgs = Array.isArray(o && o.images) ? o.images : [];
      if (imgs.length > 3 || imgs.some((x) => typeof x !== 'string' || !x || x.length > LLM_IMG_MAX || !/^[A-Za-z0-9+/]+={0,2}$/.test(x))) return { ok: false, error: 'bad_image' };
      const temp = Math.max(0, Math.min(1, Number.isFinite(Number(o && o.temp)) ? Number(o.temp) : 0.3));
      const t0 = Date.now();
      /* 1.9.15 (v1111) — المساعد المحلّيّ: cpu يشغّله على المعالج وحده (num_gpu 0 — كرت الشاشة يبقى للتصميم) · max سقف الكلمات · ms مهلةٌ قصيرة (٢–١٨٠ ثانية) */
      const cpu = !!(o && o.cpu), max = Math.max(0, Math.min(2048, Math.floor(Number(o && o.max) || 0))), ms = Number(o && o.ms) > 0 ? Math.max(2000, Math.min(180000, Math.floor(Number(o.ms)))) : 0;
      const r = await llmFetch('/api/generate', llmJSON({ model, prompt, system: system || undefined, ...(imgs.length ? { images: imgs } : {}), stream: false, think: false,
        options: Object.assign({ temperature: temp, num_ctx: llmCtx(prompt.length + system.length) }, cpu ? { num_gpu: 0 } : {}, max ? { num_predict: max } : {}) }), ms || (imgs.length ? 300000 : 180000));
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return { ok: false, error: /newer version/i.test(String(j.error || '')) ? 'old_ollama' : /not found|pull/i.test(String(j.error || '')) ? 'no_model' : 'failed' };   /* 1.9.4 */
      const text = String(j.response || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
      return text ? { ok: true, text: text.slice(0, 40000), ms: Date.now() - t0, model } : { ok: false, error: 'empty' };
    }
    if (op === 'pull') {
      if (LLM.pulls.has(model)) return { ok: true, busy: true };
      if (LLM.pulls.size >= 1) return { ok: false, error: 'busy' };
      const wc = ev.sender, ctl = new AbortController();
      const send = (d) => { try { if (wc && !wc.isDestroyed()) wc.send('tf-llm-pull', Object.assign({ model }, d)); } catch (e) {} };
      LLM.pulls.set(model, ctl);
      (async () => {
        let done = false;
        try {
          const r = await fetch(LLM.base + '/api/pull', Object.assign({ signal: ctl.signal }, llmJSON({ model, name: model, stream: true })));
          if (!r.ok || !r.body) throw Object.assign(new Error('pull'), { code: llmPullErr(await r.text().catch(() => ''), r.status) });
          let buf = '', last = -1;
          for await (const ch of r.body) {
            buf += Buffer.from(ch).toString('utf8');
            let i;
            while ((i = buf.indexOf('\n')) >= 0) {
              const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
              if (!line) continue;
              let j; try { j = JSON.parse(line); } catch (e) { continue; }
              if (j.error) throw Object.assign(new Error('pull'), { code: llmPullErr(j.error) });
              if (j.status === 'success') { done = true; continue; }
              const pct = j.total ? Math.min(99, Math.floor((Number(j.completed) || 0) / Number(j.total) * 100)) : null;
              if (pct !== null && pct !== last) { last = pct; send({ status: 'pulling', pct }); }
            }
          }
          send(done ? { status: 'success', pct: 100 } : { status: 'error', error: 'failed' });
        } catch (e) {
          /* 1.9.2 — «أوقف مؤقّتاً» يقطع التيّار وحده: Ollama يحفظ ما نزل، و«استأنف» (pull ثانيةً) يكمل من حيث توقّف */
          if (ctl.__paused) send({ status: 'paused' });
          else send({ status: 'error', error: e && LLM_PULL_CODES.has(e.code) ? e.code : llmErr(e) });
        }
        finally { LLM.pulls.delete(model); }
      })();
      return { ok: true, started: true };
    }
    if (op === 'pause') {   /* 1.9.2 */
      const c = LLM.pulls.get(model); if (!c) return { ok: false, error: 'not_pulling' };
      c.__paused = true; c.abort(); return { ok: true };
    }
    if (op === 'del') {
      const r = await llmFetch('/api/delete', Object.assign(llmJSON({ model, name: model }), { method: 'DELETE' }), 15000);
      return r.ok ? { ok: true } : { ok: false, error: r.status === 404 ? 'no_model' : 'failed' };
    }
    return { ok: false, error: 'bad_op' };
  } catch (e) { return { ok: false, error: llmErr(e) }; }
});

/* ═══ 1.9.15 (v1111) — المساعد المحلّيّ من ملفّ GGUF: «اختر ملفّ النموذج» بلا تنزيلٍ من الإنترنت ═══
   محمد: «بعطيه باص بالبرنامج إنو اشتغل على هيدا الموديل المحلّي». صاحب الجهاز يختار الملفّ من نافذة النظام (الصفحة لا تكتب مساراً)،
   فيُفحص (امتداد .gguf · يبدأ بـGGUF · ٥٠ م.ب – ٦٤ غ.ب) ثمّ يُحسب بصمته (sha256) ويُنسخ إلى Ollama على هذا الجهاز (/api/blobs — يُتخطّى
   إن كان عنده) ويُنشأ النموذج باسمٍ صالح (/api/create) — لا سطر أوامر ولا شبكة خارجيّة. التقدّم حدث tf-llm-pull (op: import) · واحدٌ في كلّ مرّة. */
const LLM_IMP = { busy: false, min: 50 * 1048576, max: 64 * 1073741824 };
ipcMain.handle('tf-llm-import', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const model = String((o && o.model) || '').trim().toLowerCase();
  if (!LLM_NAME.test(model)) return { ok: false, error: 'bad_model' };
  if (LLM_IMP.busy || LLM.pulls.size) return { ok: false, error: 'busy' };
  try { const v = await llmFetch('/api/version', {}, 2500); if (!v.ok) return { ok: false, error: 'off' }; } catch (e) { return { ok: false, error: llmErr(e) }; }
  let file = '';
  try {
    const r = await dialog.showOpenDialog(win && !win.isDestroyed() ? win : undefined, { title: 'ملفّ النموذج (GGUF)', properties: ['openFile'], filters: [{ name: 'GGUF', extensions: ['gguf'] }] });
    if (!r || r.canceled || !r.filePaths || !r.filePaths[0]) return { ok: false, error: 'canceled' };
    file = String(r.filePaths[0]);
  } catch (e) { return { ok: false, error: 'dialog' }; }
  if (!/\.gguf$/i.test(file)) return { ok: false, error: 'bad_file' };
  let st;
  try {
    st = await fs.promises.stat(file);
    if (!st.isFile() || st.size < LLM_IMP.min || st.size > LLM_IMP.max) return { ok: false, error: 'bad_file' };
    const fh = await fs.promises.open(file, 'r'), b = Buffer.alloc(4);
    try { await fh.read(b, 0, 4, 0); } finally { await fh.close(); }
    if (b.toString('latin1') !== 'GGUF') return { ok: false, error: 'bad_file' };
  } catch (e) { return { ok: false, error: 'bad_file' }; }
  const wc = ev.sender, send = (d) => { try { if (wc && !wc.isDestroyed()) wc.send('tf-llm-pull', Object.assign({ model, op: 'import' }, d)); } catch (e) {} };
  LLM_IMP.busy = true;
  (async () => {
    try {
      const h = crypto.createHash('sha256'); let n = 0, last = -1;
      await new Promise((res, rej) => {
        const s = fs.createReadStream(file, { highWaterMark: 4 << 20 });
        s.on('data', (c) => { h.update(c); n += c.length; const p = Math.floor(n / st.size * 40); if (p !== last) { last = p; send({ status: 'importing', step: 'hash', pct: p }); } });
        s.on('end', res); s.on('error', rej);
      });
      const digest = 'sha256:' + h.digest('hex');
      let have = false;
      try { const r = await llmFetch('/api/blobs/' + digest, { method: 'HEAD' }, 5000); have = r.ok; } catch (e) { have = false; }
      if (!have) {
        let m = 0; last = -1;
        const s = fs.createReadStream(file, { highWaterMark: 4 << 20 });
        s.on('data', (c) => { m += c.length; const p = 40 + Math.floor(m / st.size * 50); if (p !== last) { last = p; send({ status: 'importing', step: 'copy', pct: p }); } });
        const r = await fetch(LLM.base + '/api/blobs/' + digest, { method: 'POST', body: s, duplex: 'half' });
        if (!r.ok) throw Object.assign(new Error('blob'), { code: 'failed' });
      }
      send({ status: 'importing', step: 'create', pct: 92 });
      const r = await fetch(LLM.base + '/api/create', llmJSON({ model, files: { 'model.gguf': digest }, stream: false }));
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.error) throw Object.assign(new Error('create'), { code: /newer version|unknown|files|modelfile/i.test(String(j.error || '')) ? 'old_ollama' : 'failed' });
      send({ status: 'success', pct: 100 });
    } catch (e) { send({ status: 'error', error: e && (e.code === 'old_ollama' || e.code === 'failed') ? e.code : llmErr(e) }); }
    finally { LLM_IMP.busy = false; }
  })();
  return { ok: true, started: true, file: path.basename(file).slice(0, 120), size: st.size };
});

/* ═══ 1.8.0 (v693) — جسر ComfyUI: توليد الصور على هذا الجهاز ═══
   127.0.0.1:8188، أو عنوانٌ محلّيّ يكتبه صاحب الجهاز في config.json (comfy.url) — الصفحة لا تختار العنوان.
   status: /system_stats (حالٌ لا خطأ إن لم يعمل) · run: سير عملٍ بصيغة API (كائن JSON — عقدٌ بأرقام · ٤٠٠ عقدةٍ و٥١٢ ك.ب على الأكثر)
   ← POST /prompt ← /history/<المعرّف> كلّ ثانية حتّى تظهر صورة ← /view. الصورة الأولى من المخرجات (PNG أو JPEG · ٤٠ م.ب على الأكثر،
   وتُعرف من بايتاتها لا من اسمها) تعود بايتاتٍ للصفحة. واحدٌ في كلّ مرّة، وبمهلةٍ عشر دقائق على الأكثر. لا نصّ خطأٍ خام إلى الصفحة. */
const COMFY = { base: 'http://127.0.0.1:8188', busy: false, pollMs: 1000 };
/* 1.9.0 — ComfyUI على الشبكة الداخليّة: جهازٌ قويّ في المحطّة يخدم الأجهزة كلّها. العنوان http وحده وبرقم IP خاصّ
   (10.x · 172.16–31.x · 192.168.x) أو هذا الجهاز — لا اسم نطاق (لا يُعاد توجيهه إلى الخارج) ولا عنوان عامّ ولا مسار */
function comfyOrigin(v) {
  try {
    const u = new URL(String(v || '').trim());
    if (u.protocol !== 'http:' || u.username || u.password || (u.pathname && u.pathname !== '/') || u.search || u.hash) return '';
    const h = u.hostname.toLowerCase();
    if (/^(127\.0\.0\.1|localhost|\[::1\])$/.test(h)) return u.origin;
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
    if (!m || m.slice(1).some((x) => Number(x) > 255)) return '';
    const a = Number(m[1]), b = Number(m[2]);
    return (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) ? u.origin : '';
  } catch (e) { return ''; }
}
(() => { const o = comfyOrigin(CFG.comfy && CFG.comfy.url); if (o) COMFY.base = o; })();
const comfyLocal = () => /^http:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|$)/.test(COMFY.base);
/* العنوان من الصفحة: يُقبل بعد موافقة صاحب الجهاز في نافذة النظام — ويُحفظ في config.json كما يحفظ whisper اختياره */
async function comfySetUrl(v) {
  const raw = String(v || '').trim(), reset = !raw;
  const o = reset ? 'http://127.0.0.1:8188' : comfyOrigin(raw.replace(/\/+$/, ''));
  if (!o) return { ok: false, error: 'bad_url' };
  if (o === COMFY.base) return { ok: true, url: o, same: true };
  const r = await dialog.showMessageBox(win && !win.isDestroyed() ? win : undefined, { type: 'question', buttons: ['اسمح', 'ألغِ'], defaultId: 1, cancelId: 1, noLink: true,
    title: 'ComfyUI', message: reset ? 'إعادة ComfyUI إلى هذا الجهاز؟' : 'السماح لـTakeFlow بالاتّصال بـComfyUI على ' + o + '؟',
    detail: reset ? 'العنوان: http://127.0.0.1:8188' : 'جهازٌ على الشبكة الداخليّة للمحطّة. يُرسَل إليه سير العمل والوصف وتعود منه الصورة — ولا شيء آخر.' });
  if (!r || r.response !== 0) return { ok: false, error: 'cancelled' };
  try {
    const f = path.join(app.getPath('userData'), 'config.json');
    let cur = {};
    try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
    cur.comfy = Object.assign({}, cur.comfy || {}, { url: o });
    fs.writeFileSync(f, JSON.stringify(cur, null, 2));
  } catch (e) { return { ok: false, error: 'failed' }; }
  CFG.comfy = Object.assign({}, CFG.comfy || {}, { url: o });
  COMFY.base = o;
  return { ok: true, url: o };
}
/* /object_info — أسماء العقد المثبّتة وملفّات النماذج في محمّلاتها (للفحص قبل التوليد) — لا شيء آخر يصل الصفحة */
const COMFY_FILES = { ckpt: [['CheckpointLoaderSimple', 'ckpt_name']], unet: [['UNETLoader', 'unet_name']], vae: [['VAELoader', 'vae_name']],
  clip: [['CLIPLoader', 'clip_name'], ['DualCLIPLoader', 'clip_name1']], lora: [['LoraLoader', 'lora_name']] };
function comfyInfoOf(j) {
  const NAME = /^[\w .+-]{1,120}$/, FILE = /^[^\u0000-\u001f<>"|?*]{1,200}$/;
  const classes = Object.keys(j && typeof j === 'object' ? j : {}).filter((k) => NAME.test(k)).slice(0, 6000);
  const files = {};
  for (const [k, L] of Object.entries(COMFY_FILES)) {
    const set = new Set();
    for (const [node, inp] of L) {
      const req = j && j[node] && j[node].input && j[node].input.required, v = req && req[inp];
      const list = Array.isArray(v) && Array.isArray(v[0]) ? v[0] : [];
      list.forEach((x) => { if (typeof x === 'string' && FILE.test(x)) set.add(x); });
    }
    files[k] = [...set].slice(0, 500);
  }
  return { classes, files };
}
const COMFY_MAX_WF = 512 * 1024, COMFY_MAX_IMG = 40 * 1024 * 1024;
async function comfyFetch(p, o, ms) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms || 5000);
  try { return await fetch(COMFY.base + p, Object.assign({ signal: ctl.signal }, o || {})); } finally { clearTimeout(t); }
}
function comfyWfOk(wf) {
  if (!wf || typeof wf !== 'object' || Array.isArray(wf)) return false;
  const ks = Object.keys(wf);
  if (!ks.length || ks.length > 400) return false;
  return ks.every((k) => /^\d{1,6}(?::\d{1,6})*$/.test(k) && wf[k] && typeof wf[k] === 'object' && typeof wf[k].class_type === 'string' && /^[\w .+-]{1,120}$/.test(wf[k].class_type)
    && wf[k].inputs && typeof wf[k].inputs === 'object' && !Array.isArray(wf[k].inputs));
}
const comfyImg = (b) => b.length > 8 && b.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) ? 'image/png' : (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) ? 'image/jpeg' : '';
ipcMain.handle('tf-comfy', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const op = String((o && o.op) || '');
  try {
    if (op === 'status') {
      const at = { url: COMFY.base, local: comfyLocal() };   /* 1.9.0 — أين يعمل (أو أين لا يعمل) */
      let r;
      try { r = await comfyFetch('/system_stats', {}, 2500); } catch (e) { return Object.assign({ ok: true, on: false, why: llmErr(e) }, at); }
      if (!r.ok) return Object.assign({ ok: true, on: false, why: 'failed' }, at);
      const j = await r.json().catch(() => ({}));
      const d = Array.isArray(j.devices) && j.devices[0] ? j.devices[0] : {};
      return Object.assign({ ok: true, on: true, version: String((j.system && (j.system.comfyui_version || '')) || '').slice(0, 30), gpu: String(d.name || '').slice(0, 80), vram: Number(d.vram_total) || 0, busy: COMFY.busy }, at);
    }
    if (op === 'url') return await comfySetUrl(o && o.url);   /* 1.9.0 */
    if (op === 'where') return { ok: true, url: COMFY.base, local: comfyLocal() };
    if (op === 'info') {
      let r;
      try { r = await comfyFetch('/object_info', {}, 20000); } catch (e) { return { ok: true, on: false, why: llmErr(e) }; }
      if (!r.ok) return { ok: true, on: false, why: 'failed' };
      if (Number(r.headers.get('content-length')) > 60 * 1048576) return { ok: false, error: 'failed' };
      const j = await r.json().catch(() => null);
      if (!j || typeof j !== 'object') return { ok: false, error: 'failed' };
      return Object.assign({ ok: true, on: true }, comfyInfoOf(j));
    }
    if (op === 'run') {
      const wf = o && o.workflow;
      let size = Infinity; try { size = JSON.stringify(wf).length; } catch (e) { size = Infinity; }
      if (!comfyWfOk(wf) || size > COMFY_MAX_WF) return { ok: false, error: 'bad_workflow' };
      if (COMFY.busy) return { ok: false, error: 'busy' };
      COMFY.busy = true;
      const t0 = Date.now(), until = t0 + Math.max(10000, Math.min(600000, Number(o && o.timeoutMs) || 300000));
      try {
        const r = await comfyFetch('/prompt', llmJSON({ prompt: wf, client_id: 'takeflow' }), 15000);
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j || !j.prompt_id) return { ok: false, error: j && (j.node_errors || j.error) ? 'bad_workflow' : 'failed' };
        const pid = String(j.prompt_id).replace(/[^\w-]/g, '').slice(0, 80);
        let img = null;
        while (!img && Date.now() < until) {
          await new Promise((res) => setTimeout(res, COMFY.pollMs));
          let h = null; try { h = await comfyFetch('/history/' + pid, {}, 8000); } catch (e) { h = null; }
          if (!h || !h.ok) continue;
          const hj = await h.json().catch(() => ({})), e = hj && hj[pid];
          if (!e) continue;
          if (e.status && e.status.status_str === 'error') return { ok: false, error: 'failed' };
          for (const k of Object.keys(e.outputs || {})) { const ims = (e.outputs[k] || {}).images; if (Array.isArray(ims) && ims[0] && ims[0].filename) { img = ims[0]; break; } }
          if (!img && e.status && e.status.completed) return { ok: false, error: 'empty' };
        }
        if (!img) {
          /* انتهت المهلة: لا تبقى المهمّة تشغل البطاقة — تُوقَف إن كانت تعمل الآن، وتُحذف من الطابور إن كانت تنتظر (هي وحدها، بمعرّفها) */
          try {
            const qr = await comfyFetch('/queue', {}, 3000), qj = await qr.json().catch(() => ({}));
            const running = (Array.isArray(qj.queue_running) ? qj.queue_running : []).some((x) => Array.isArray(x) && String(x[1]) === pid);
            if (running) await comfyFetch('/interrupt', { method: 'POST' }, 3000);
            else await comfyFetch('/queue', llmJSON({ delete: [pid] }), 3000);
          } catch (e) {}
          return { ok: false, error: 'timeout' };
        }
        const q = new URLSearchParams({ filename: String(img.filename).slice(0, 200), subfolder: String(img.subfolder || '').slice(0, 200), type: ['output', 'temp'].includes(img.type) ? img.type : 'output' });
        const v = await comfyFetch('/view?' + q.toString(), {}, 60000);
        if (!v.ok) return { ok: false, error: 'failed' };
        if (Number(v.headers.get('content-length')) > COMFY_MAX_IMG) return { ok: false, error: 'bad_image' };   /* قبل أن يُقرأ إلى الذاكرة */
        const buf = Buffer.from(await v.arrayBuffer()), type = comfyImg(buf);
        if (!type || buf.length > COMFY_MAX_IMG) return { ok: false, error: 'bad_image' };
        return { ok: true, bytes: new Uint8Array(buf), type, ms: Date.now() - t0 };
      } finally { COMFY.busy = false; }
    }
    return { ok: false, error: 'bad_op' };
  } catch (e) { return { ok: false, error: llmErr(e) }; }
});

const ASR = { bin: '', model: '', busy: false };
if (CFG.whisper && typeof CFG.whisper === 'object') { ASR.bin = String(CFG.whisper.bin || ''); ASR.model = String(CFG.whisper.model || ''); }
const asrFile = (p) => { try { return !!p && PATH_OK.test(p) && fs.statSync(p).isFile(); } catch (e) { return false; } };
const asrReady = () => asrFile(ASR.bin) && asrFile(ASR.model);
const asrState = () => ({ ok: true, ready: asrReady(), bin: ASR.bin ? path.basename(ASR.bin) : '', model: ASR.model ? path.basename(ASR.model) : '', busy: ASR.busy });
async function asrPick(kind) {
  try {
    const r = await dialog.showOpenDialog(win && !win.isDestroyed() ? win : undefined, kind === 'bin'
      ? { title: 'برنامج whisper.cpp (whisper-cli)', properties: ['openFile'], filters: process.platform === 'win32' ? [{ name: 'whisper-cli', extensions: ['exe'] }] : [] }
      : { title: 'نموذج whisper.cpp (ggml)', properties: ['openFile'], filters: [{ name: 'ggml', extensions: ['bin', 'gguf'] }] });
    if (!r || r.canceled || !r.filePaths || !r.filePaths[0]) return false;
    const v = r.filePaths[0];
    if (!asrFile(v)) return false;
    if (kind === 'model' && !/\.(bin|gguf)$/i.test(v)) return false;
    ASR[kind] = v;
    const f = path.join(app.getPath('userData'), 'config.json');
    let cur = {};
    try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
    cur.whisper = Object.assign({}, cur.whisper || {}, { [kind]: v });
    fs.writeFileSync(f, JSON.stringify(cur, null, 2));
    return true;
  } catch (e) { console.error('asrPick', e.message); return false; }
}
ipcMain.handle('tf-asr-pick', async (ev, k) => (fromApp(ev) && (k === 'bin' || k === 'model')) ? Object.assign(asrState(), { picked: await asrPick(k) }) : { ok: false, error: 'origin' });
const ASR_MAX = 200 * 1048576;
/* 1.9.0 — نماذج whisper.cpp في مجلّد النموذج المختار (ggml-*.bin · *.gguf): تُعرض بأسمائها وأحجامها، والتبديل من المجلّد نفسه وحده —
   الصفحة تعطي اسماً من القائمة لا مساراً */
const ASR_MODEL_RE = /^[\w .()+-]{1,120}\.(bin|gguf)$/i;
function asrModels() {
  if (!asrFile(ASR.model)) return { ok: true, dir: '', models: [] };
  const dir = path.dirname(ASR.model);
  let names = [];
  try { names = fs.readdirSync(dir).filter((n) => ASR_MODEL_RE.test(n) && /ggml|whisper|\.gguf$/i.test(n)).slice(0, 40); } catch (e) { names = []; }
  const models = names.map((n) => { let size = 0; try { size = fs.statSync(path.join(dir, n)).size; } catch (e) {} return { name: n, size, cur: path.join(dir, n) === ASR.model }; })
    .filter((m) => m.size > 1048576);
  return { ok: true, dir: path.basename(dir), models };
}
function asrUse(name) {
  const n = String(name || '');
  const L = asrModels().models;
  if (!ASR_MODEL_RE.test(n) || !L.some((m) => m.name === n)) return { ok: false, error: 'bad_model' };
  const v = path.join(path.dirname(ASR.model), n);
  if (!asrFile(v)) return { ok: false, error: 'bad_model' };
  ASR.model = v;
  try {
    const f = path.join(app.getPath('userData'), 'config.json');
    let cur = {};
    try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
    cur.whisper = Object.assign({}, cur.whisper || {}, { model: v });
    fs.writeFileSync(f, JSON.stringify(cur, null, 2));
  } catch (e) { return { ok: false, error: 'failed' }; }
  return Object.assign(asrState(), { used: n });
}
ipcMain.handle('tf-asr', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  if (String((o && o.op) || '') === 'state') return asrState();
  if (String((o && o.op) || '') === 'models') return asrModels();   /* 1.9.0 */
  if (String((o && o.op) || '') === 'use') return ASR.busy ? { ok: false, error: 'busy' } : asrUse(o && o.name);
  if (!asrReady()) return { ok: false, error: 'not_set' };
  if (ASR.busy) return { ok: false, error: 'busy' };
  const b = o && o.bytes;
  if (!b || typeof b.byteLength !== 'number' || b.byteLength < 44 || b.byteLength > ASR_MAX) return { ok: false, error: 'bad_audio' };
  const buf = Buffer.from(b.buffer ? new Uint8Array(b.buffer, b.byteOffset || 0, b.byteLength) : b);
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') return { ok: false, error: 'bad_audio' };
  const lang = ['ar', 'en', 'auto'].includes(o && o.lang) ? o.lang : 'auto';
  ASR.busy = true;
  let dir = '';
  try {
    dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'tf-asr-'));
    const wav = path.join(dir, 'in.wav'), outBase = path.join(dir, 'out');
    await fs.promises.writeFile(wav, buf);
    const threads = Math.max(1, Math.min(8, ((require('os').cpus() || []).length || 2) - 1));
    await new Promise((res, rej) => {
      const p = spawn(ASR.bin, ['-m', ASR.model, '-f', wav, '-l', lang, '-oj', '-of', outBase, '-np', '-t', String(threads)], { windowsHide: true, stdio: ['ignore', 'ignore', 'ignore'] });
      const t = setTimeout(() => { try { p.kill(); } catch (e) {} rej(Object.assign(new Error('timeout'), { code: 'ETIMEOUT' })); }, 20 * 60000);
      p.on('error', (e) => { clearTimeout(t); rej(e); });
      p.on('close', (c) => { clearTimeout(t); c === 0 ? res() : rej(Object.assign(new Error('exit'), { code: 'EXIT' })); });
    });
    const j = JSON.parse(await fs.promises.readFile(outBase + '.json', 'utf8'));
    const segs = (Array.isArray(j.transcription) ? j.transcription : []).slice(0, 5000).map((s) => ({
      t0: Math.max(0, Number(s.offsets && s.offsets.from) / 1000 || 0), t1: Math.max(0, Number(s.offsets && s.offsets.to) / 1000 || 0), text: String(s.text || '').trim().slice(0, 2000) })).filter((s) => s.text);
    return { ok: true, segs, lang: String((j.result && j.result.language) || lang).slice(0, 8) };
  } catch (e) { return { ok: false, error: e && e.code === 'ETIMEOUT' ? 'timeout' : e && e.code === 'ENOENT' ? 'not_set' : 'failed' }; }
  finally { ASR.busy = false; if (dir) { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} } }
});

/* 1.9.1 (v714) — ذاكرة الكرت لاختيار النموذج حسبها (tf-pc.js · «حسب ذاكرة الكرت»): nvidia-smi إن وُجد — مرّةً في الجلسة،
   بمهلة ثلاث ثوانٍ، بلا shell ولا وسيطٍ من الصفحة. لا كرت NVIDIA (ماك · AMD · Intel): null والصفحة تسأل صاحب الجهاز. */
let GPU_INFO;
function gpuInfo() {
  if (GPU_INFO !== undefined) return Promise.resolve(GPU_INFO);
  return new Promise(res => {
    let out = '', done = false;
    const end = v => { if (done) return; done = true; GPU_INFO = v; res(v); };
    let p;
    try { p = spawn('nvidia-smi', ['--query-gpu=name,memory.total', '--format=csv,noheader,nounits'], { windowsHide: true }); } catch (e) { return end(null); }
    const t = setTimeout(() => { try { p.kill(); } catch (e) {} end(null); }, 3000);
    p.stdout.on('data', d => { out += String(d); if (out.length > 4096) out = out.slice(0, 4096); });
    p.on('error', () => { clearTimeout(t); end(null); });
    p.on('close', () => {
      clearTimeout(t);
      const m = /^\s*([^,\n]{1,80}),\s*(\d{3,7})\s*$/m.exec(out);
      end(m ? { name: m[1].trim(), vram: Number(m[2]) * 1048576 } : null);
    });
  });
}
/* الجهاز: الذاكرة الكلّيّة والحرّة · المعالج · المساحة الحرّة حيث تُحفظ النماذج (مجلّد المستخدم) · وذاكرة الكرت (1.9.1) */
ipcMain.handle('tf-sys', async (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const os = require('os');
  let disk = 0;
  try { const s = await fs.promises.statfs(os.homedir()); disk = Number(s.bavail) * Number(s.bsize); } catch (e) { disk = 0; }
  const gpu = await gpuInfo().catch(() => null);
  return { ok: true, mem: os.totalmem(), free: os.freemem(), cpus: (os.cpus() || []).length, disk, platform: process.platform, gpu };
});

/* ═══ الغلاف 1.9.6 (v752) — جسر iNews ═══
   iNews داخل شبكة المحطّة وTakeFlow في السحابة — فجهازٌ واحد يشغّل تطبيق الكمبيوتر هو الجسر: يقرأ الرن داون من iNews عبر FTP
   (desktop/inews.js: عميلٌ مدمج بلا تبعيّات، الوضع السلبيّ، قراءةٌ وحدها) كلّ everyMs، ويسلّم اللقطة للصفحة التي تنشرها في قاعدة المحطّة.
   على نهج وكيل صور النشرة: حالةٌ واحدة، مؤقّتٌ واحد، إعدادٌ محفوظ في userData/config.json تحت inews.
   كلمة مرور حساب iNews تُحفظ مشفّرةً بمفتاح النظام (safeStorage كما في 1.9.2) ولا تُعاد للصفحة في أيّ ردّ؛ وحيث لا تشفير من النظام
   تبقى في ذاكرة التشغيل وحدها (تُطلب من جديد بعد إعادة التشغيل). كلّ القنوات من صفحة المحطّة وحدها (fromApp). */
const inews = require('./inews.js');
const INEWS = { cfg: null, pw: '', timer: null, running: false, polls: 0, lastAt: 0, lastOk: null, lastError: '', host: '', counts: [] };
INEWS.cache = new Map(); INEWS.finding = false;   /* 1.9.23 (v1793) — cache: قصصٌ لم يتغيّر ملفّها · finding: اكتشافٌ يعمل */
INEWS.demo = null;   /* 1.9.24 (v1800) — التدريب ما دام يعمل · 1.9.32 (v2255) — { srv, host, queues, timer, cache, busy }: بجانب الجسر الحقيقيّ لا مكانه */
/* 1.9.32 (v2255) — more: الحسابات الاحتياطيّة [{ user, pw }] بعد الأوّل (user · INEWS.pw) · mem: ذاكرة pollBest (من يقرأ الآن وحال كلّ حسابٍ وعنوان) · spareAt: آخر تجربةٍ للاحتياطيّ */
INEWS.more = []; INEWS.mem = {}; INEWS.spareAt = 0;
const IN_SPARE_MS = 30 * 60000;
const IN_HOST = /^[A-Za-z0-9.-]{1,120}(?::\d{1,5})?$/;
const IN_Q = /^[A-Za-z0-9._-]{1,64}$/;
const IN_MAT = /^[a-z0-9-]{1,40}$/;
const IN_LIMITS = { hosts: 4, accts: 4, user: 64, password: 128, queues: 12, bulletin: 60, everyMin: 5000, everyMax: 60000 };
function inEnc(p) { try { if (p && credCan()) return safeStorage.encryptString(String(p)).toString('base64'); } catch (e) {} return ''; }
function inDec(b64) { try { if (b64 && credCan()) return safeStorage.decryptString(Buffer.from(String(b64), 'base64')); } catch (e) {} return ''; }
/* التحقّق من الإعداد كما يصل من الصفحة — يعيد { cfg } أو { error } برمزٍ تقوله الصفحة بلغة المستخدم */
function inValid(o, base) {
  o = (o && typeof o === 'object') ? o : {}; base = base || {};
  const pick = (k) => (o[k] !== undefined ? o[k] : base[k]);
  const hosts = Array.isArray(pick('hosts')) ? pick('hosts').map((h) => String(h || '').trim()).filter(Boolean) : [];
  if (hosts.length > IN_LIMITS.hosts || hosts.some((h) => !IN_HOST.test(h) || !inews.parseHost(h))) return { error: 'bad_hosts' };
  const user = String(pick('user') == null ? '' : pick('user')).trim();
  if (user.length > IN_LIMITS.user || /[\r\n\s]/.test(user)) return { error: 'bad_user' };
  const qin = Array.isArray(pick('queues')) ? pick('queues') : [];
  if (qin.length > IN_LIMITS.queues) return { error: 'bad_queues' };
  const queues = [];
  for (const x of qin) {
    const q = String((x && typeof x === 'object' ? x.q : x) || '').trim(), bulletin = seg(x && typeof x === 'object' ? x.bulletin : '', IN_LIMITS.bulletin);
    if (!IN_Q.test(q)) return { error: 'bad_queues' };
    queues.push({ q, bulletin });
  }
  const everyMs = pick('everyMs') === undefined ? 10000 : Math.round(Number(pick('everyMs')));
  if (!Number.isFinite(everyMs) || everyMs < IN_LIMITS.everyMin || everyMs > IN_LIMITS.everyMax) return { error: 'bad_every' };
  const matField = String(pick('matField') == null || pick('matField') === '' ? 'video-id' : pick('matField')).trim().toLowerCase();
  if (!IN_MAT.test(matField)) return { error: 'bad_mat' };
  const on = o.on === undefined ? !!base.on : o.on === true;
  const body = o.body === undefined ? !!base.body : o.body === true;   /* 1.9.23 (v1794) — «انقل نصّ القصص» من إعداد المحطّة */
  return { cfg: { hosts, user, queues, everyMs, matField, on, body } };
}
/* 1.9.32 (v2255) — لائحة الحسابات كما تصل من الصفحة: الأوّل هو الأساسيّ. كلمةٌ فارغة تُبقي المحفوظة للاسم نفسه، والاسم المكرّر يُترك.
   بلا accts: كما كان — user وpassword يغيّران الأوّل وحده والاحتياطيّ يبقى */
function inAccts(o, base) {
  const saved = [{ user: (base && base.user) || '', pw: INEWS.pw }].concat(INEWS.more), okPw = (p) => p.length <= IN_LIMITS.password && !/[\r\n]/.test(p), okUser = (u) => u.length <= IN_LIMITS.user && !/[\r\n\s]/.test(u);
  if (!Array.isArray(o.accts)) {
    const p = o.password === undefined ? '' : String(o.password), user = String(o.user === undefined ? saved[0].user : (o.user || '')).trim();
    if (!okPw(p)) return { error: 'bad_password' };
    return { list: [{ user, pw: p || INEWS.pw }].concat(INEWS.more.filter((x) => x.user !== user)) };
  }
  if (o.accts.length > IN_LIMITS.accts) return { error: 'bad_accts' };
  const list = [];
  for (const a of o.accts) {
    const user = String((a && a.user) || '').trim(), p = String((a && a.password) || '');
    if (!user) continue;
    if (!okUser(user)) return { error: 'bad_user' };
    if (!okPw(p)) return { error: 'bad_password' };
    if (list.some((x) => x.user === user)) continue;
    const old = saved.find((x) => x.user === user);
    list.push({ user, pw: p || (old ? old.pw : '') });
  }
  return { list: list.length ? list : [{ user: '', pw: '' }] };
}
function inAcctList() { return [{ user: (INEWS.cfg && INEWS.cfg.user) || '', password: INEWS.pw }].concat(INEWS.more.map((x) => ({ user: x.user, password: x.pw }))); }
/* حال كلّ حسابٍ وعنوانٍ لصفحة الإعدادات: on يقرأ الآن · ready جُرّب وجاهز · bad لا يعمل (code) · nopw بلا كلمة سرّ · none لم يُجرَّب بعد */
function inLinkSt(h, cur) { return !h ? { st: 'none', code: '', at: 0 } : { st: !h.ok ? 'bad' : cur ? 'on' : 'ready', code: String(h.code || ''), at: Number(h.at) || 0 }; }
function inState() {
  const c = INEWS.cfg || { hosts: [], user: '', queues: [], everyMs: 10000, matField: 'video-id', on: false };
  return { on: !!(INEWS.timer), hosts: c.hosts.slice(), user: c.user, queues: c.queues.map((q) => ({ q: q.q, bulletin: q.bulletin })), everyMs: c.everyMs, matField: c.matField,
    accts: inAcctList().filter((a) => a.user).map((a) => Object.assign({ user: a.user, hasPassword: !!a.password }, a.password ? inLinkSt((INEWS.mem.as || {})[a.user], !!(INEWS.timer && INEWS.mem.cur && INEWS.mem.cur.user === a.user)) : { st: 'nopw', code: '', at: 0 })),
    links: c.hosts.map((h) => { const p = inews.parseHost(h), k = p ? p.host + ':' + p.port : h; return Object.assign({ host: h }, inLinkSt((INEWS.mem.hs || {})[k], !!(INEWS.timer && INEWS.mem.cur && INEWS.mem.cur.host === k))); }),
    demoHost: INEWS.demo ? INEWS.demo.host : '', demoQueues: INEWS.demo ? INEWS.demo.queues.map((q) => ({ q: q.q, bulletin: q.bulletin })) : [],
    pc: seg(require('os').hostname() || '', 60), stand: !!INEWS.stand, awake: AWAKE.has('inews'),   /* 1.9.38 (v2431) */
    hasPassword: !!INEWS.pw, body: !!c.body, demo: !!INEWS.demo, canStore: credCan(), lastAt: INEWS.lastAt, lastOk: INEWS.lastOk, lastError: INEWS.lastError, host: INEWS.host, polls: INEWS.polls, running: INEWS.running, counts: INEWS.counts };
}
function inSave() {
  const c = INEWS.cfg; if (!c) return;
  agSaveCfg({ inews: { hosts: c.hosts, user: c.user, password: inEnc(INEWS.pw), queues: c.queues, everyMs: c.everyMs, matField: c.matField, on: !!c.on, body: !!c.body,
    accts: INEWS.more.map((x) => ({ user: x.user, password: inEnc(x.pw) })) } });   /* user وpassword يبقيان للأوّل: نسخةٌ أقدم من التطبيق تقرأ الملفّ نفسه */
}
/* 1.9.32 (v2255) — محمد: «الاي بي رجع تغير… يتحفظ بشكل دقيق»: بعد الحفظ يُقرأ الملفّ من القرص ويُقارن، والصفحة لا تقول «محفوظ» إلّا بهذا */
function inOnDisk() {
  try {
    const c = INEWS.cfg, d = JSON.parse(fs.readFileSync(path.join(app.getPath('userData'), 'config.json'), 'utf8')).inews || {};
    return JSON.stringify([d.hosts, d.user, (d.accts || []).map((x) => x.user), d.queues, !!d.on]) === JSON.stringify([c.hosts, c.user, INEWS.more.map((x) => x.user), c.queues, !!c.on]);
  } catch (e) { return false; }
}
function inSend(snap) { try { if (win && !win.isDestroyed()) win.webContents.send('tf-inews-rundown', snap); } catch (e) {} }
/* دورةٌ واحدة: اتصالٌ واحد وكلّ الطوابير — وإن كانت دورةٌ ما زالت تعمل تُترك هذه */
async function inTick() {
  const c = INEWS.cfg; if (!c || INEWS.running || INEWS.checking) return null;   /* 1.9.32 (v2255) — الفحص والقراءة لا يدخلان معاً: حسابٌ بجلسةٍ واحدة يرفض الثانية */
  INEWS.running = true;
  const bridge = seg(require('os').hostname() || '', 60);
  let out;
  try {
    const o = { hosts: c.hosts, accts: inAcctList(), user: c.user, password: INEWS.pw, queues: c.queues, matField: c.matField, cache: INEWS.cache, withBody: !!c.body }, mem = INEWS.mem;
    const snap = await inews.pollBest(o, mem);
    if (!snap) { INEWS.running = false; return null; }   /* الدخول رُفض ثلاث مرّات: التجربة التالية بعد دقيقة */
    out = Object.assign({ bridge, everyMs: c.everyMs }, snap);
    if (snap.ok && Date.now() - INEWS.spareAt > IN_SPARE_MS) { INEWS.spareAt = Date.now(); INEWS.spare = inews.probeSpare(o, mem).catch(() => 0); }   /* الاحتياطيّ يُجرَّب الآن لا وقت الحاجة إليه */
  } catch (e) {
    out = { at: Date.now(), ok: false, error: String((e && e.message) || e), bridge, everyMs: c.everyMs, host: '', results: [] };
  }
  if (INEWS.spare) { const sp = INEWS.spare; INEWS.spare = null; sp.then(() => { INEWS.running = false; }); } else INEWS.running = false;
  INEWS.polls++; INEWS.lastAt = out.at; INEWS.lastOk = !!out.ok; INEWS.host = out.host || '';
  const bad = (out.results || []).find((r) => !r.ok);
  INEWS.lastError = out.ok ? (bad ? bad.queue + ': ' + bad.error : '') : (out.error || 'failed');
  INEWS.counts = (out.results || []).map((r) => ({ queue: r.queue, n: r.n, skipped: r.skipped, ok: r.ok }));
  inSend(out);
  return out;
}
function inStart() {
  INEWS.mem = {}; INEWS.spareAt = 0;   /* 1.9.32 (v2255) — إعدادٌ جديد: يبدأ من الحساب الأوّل والعنوان الأوّل */
  awakeSet('inews', true);
  inEvery();
  inTick().catch(() => {});
}
/* 1.9.38 (v2431) — الكمبيوتر الاحتياطيّ يقرأ أهدأ (كلّ عشرين ثانية) ليبقى جاهزاً بلا ثقلٍ على iNews. الصفحة تقول من يقرأ للفريق */
const IN_STAND_MS = 20000;
function inEvery() {
  if (INEWS.timer) clearInterval(INEWS.timer);
  INEWS.timer = setInterval(() => { inTick().catch(() => {}); }, INEWS.stand ? Math.max(IN_STAND_MS, INEWS.cfg.everyMs) : INEWS.cfg.everyMs);
}
function inStop() { if (INEWS.timer) clearInterval(INEWS.timer); INEWS.timer = null; awakeSet('inews', false); }
/* عند التشغيل: الإعداد المحفوظ وكلمة المرور المشفّرة — ويبدأ وحده إن كان الجسر مفعَّلاً على هذا الجهاز */
function inBoot() {
  const saved = (CFG.inews && typeof CFG.inews === 'object') ? CFG.inews : null; if (!saved) return;
  const v = inValid({}, saved); if (!v.cfg) return;
  INEWS.cfg = v.cfg; INEWS.pw = inDec(saved.password);
  INEWS.more = (Array.isArray(saved.accts) ? saved.accts : []).slice(0, IN_LIMITS.accts - 1).map((x) => ({ user: String((x && x.user) || ''), pw: inDec(x && x.password) })).filter((x) => x.user && x.user !== v.cfg.user);   /* 1.9.32 (v2255) */
  if (v.cfg.on && v.cfg.hosts.length && v.cfg.user && INEWS.pw && v.cfg.queues.length) inStart();
}
app.on('ready', () => { try { inBoot(); } catch (e) { console.error('inews boot', e.message); } });
app.on('ready', () => { try { powerMonitor.on('resume', () => { if (INEWS.timer) inTick().catch(() => {}); }); } catch (e) {} });   /* 1.9.38 — أُيقظ الكمبيوتر بيد أحد: يقرأ فوراً */
app.on('before-quit', () => { inStop(); inDemoStop().catch(() => {}); });
ipcMain.handle('tf-inews-set', (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = (o && typeof o === 'object') ? o : {};
  const v = inValid(o, INEWS.cfg || {}), ac = inAccts(o, INEWS.cfg || {});
  if (v.error || ac.error) return Object.assign({ ok: false, error: v.error || ac.error }, inState());
  v.cfg.user = ac.list[0].user;
  if (v.cfg.on && !(v.cfg.hosts.length && v.cfg.user && ac.list[0].pw && v.cfg.queues.length)) return Object.assign({ ok: false, error: 'incomplete' }, inState());
  INEWS.cfg = v.cfg; INEWS.pw = ac.list[0].pw; INEWS.more = ac.list.slice(1);
  inSave(); INEWS.cache.clear();   /* 1.9.23 — إعدادٌ جديد (حقل المادّة أو الطوابير): الذاكرة تُبنى من جديد */
  if (v.cfg.on) inStart(); else { inStop(); INEWS.mem = {}; }
  return Object.assign({ ok: true, saved: inOnDisk() }, inState());
});
ipcMain.handle('tf-inews-lead', (ev, o) => {   /* 1.9.38 (v2431) — lead: هذا الكمبيوتر يقرأ للفريق الآن · وإلّا فهو احتياطيّ جاهز */
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  const stand = !!(o && o.lead === false), was = !!INEWS.stand;
  INEWS.stand = stand;
  if (INEWS.timer && was !== stand) { inEvery(); if (!stand) inTick().catch(() => {}); }
  return Object.assign({ ok: true }, inState());
});
ipcMain.handle('tf-inews-state', (ev) => fromApp(ev) ? Object.assign({ ok: true }, inState()) : { ok: false, error: 'origin' });
ipcMain.handle('tf-inews-stop', (ev) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  inStop(); if (INEWS.cfg) { INEWS.cfg.on = false; inSave(); }
  return Object.assign({ ok: true }, inState());
});
/* «اختبر الاتصال»: دورةٌ واحدة بالإعداد المرسَل فوق المحفوظ، بلا مؤقّت — تعيد عدد قصص كلّ طابور أو الخطأ */
ipcMain.handle('tf-inews-test', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = (o && typeof o === 'object') ? o : {};
  const v = inValid(o, INEWS.cfg || {}), ac = inAccts(o, INEWS.cfg || {});
  if (v.error || ac.error) return { ok: false, error: v.error || ac.error };
  const accts = ac.list.filter((a) => a.user && a.pw).map((a) => ({ user: a.user, password: a.pw }));
  if (!(v.cfg.hosts.length && ac.list[0].user && ac.list[0].pw && v.cfg.queues.length)) return { ok: false, error: 'incomplete' };
  try {
    const snap = await inews.pollOnce({ hosts: v.cfg.hosts, accts, queues: v.cfg.queues, matField: v.cfg.matField });
    return { ok: !!snap.ok, error: snap.ok ? '' : (snap.error || 'failed'), host: snap.host || '', at: snap.at, bytes: snap.bytes, enc: snap.enc || 'utf8',   /* 1.9.25 (v1878) */
      results: (snap.results || []).map((r) => ({ queue: r.queue, bulletin: r.bulletin, ok: r.ok, n: r.n, skipped: r.skipped, error: r.error, subQueues: r.subQueues })) };
  } catch (e) { return { ok: false, error: String((e && e.message) || e) }; }
});
/* 1.9.24 (v1800) — «تدريب بلا iNews»: خادم iNews تجريبيّ داخل التطبيق (inews-demo.cjs) على 127.0.0.1 بمنفذٍ عشوائيّ وأسماءٍ وهميّة.
   1.9.32 (v2255) — محمد: «الاي بي هون رجع تغير» و«نشرة المساء مرّتين»: كان التدريب يضع نفسه مكان الإعداد الحقيقيّ ويوقف الجسر، فتختفي
   قصص المحطّة كلّها ويُحفظ ما يُكتب في الهواء. الآن له خادمه ونشراته ومؤقّته وذاكرته وحدها: لا يقرأ إعداد المحطّة ولا يكتبه ولا يوقفه.
     { on: true }                 ← يشغّل الخادم ويعيد نشراته (shows) لتطابقها الصفحة
     { on: true, queues: [...] }  ← يقرأ هذه النشرات كلّ عشر ثوان، ولقطاته demo:true فلا تكتبها الصفحة في قاعدة المحطّة
     { on: false }                ← يوقف الخادم والمؤقّت */
const inewsDemo = require('./inews-demo.cjs');
async function inDemoTick() {
  const D = INEWS.demo; if (!D || D.busy || !D.queues.length) return;
  D.busy = true;
  try {
    const snap = await inews.pollOnce({ hosts: [D.host], user: 'inews', password: 'inews', queues: D.queues, cache: D.cache, withBody: true });
    if (INEWS.demo === D) inSend(Object.assign({ bridge: seg(require('os').hostname() || '', 60), everyMs: 10000 }, snap, { demo: true }));
  } catch (e) {} finally { D.busy = false; }
}
async function inDemoStop() {
  const D = INEWS.demo; INEWS.demo = null; if (!D) return;
  if (D.timer) clearInterval(D.timer);
  try { await D.srv.close(); } catch (e) {}
}
ipcMain.handle('tf-inews-demo', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = (o && typeof o === 'object') ? o : {};
  if (o.on !== true) { await inDemoStop(); return Object.assign({ ok: true }, inState()); }
  let queues = [];
  if (o.queues !== undefined) { const v = inValid({ hosts: [], queues: o.queues }, {}); if (v.error) return Object.assign({ ok: false, error: v.error }, inState()); queues = v.cfg.queues; }
  if (!INEWS.demo) {
    let srv;
    try { srv = await inewsDemo.start(0); } catch (e) { return Object.assign({ ok: false, error: 'demo_failed' }, inState()); }
    INEWS.demo = { srv, host: '127.0.0.1:' + srv.port, queues: [], timer: null, cache: new Map(), busy: false };
  }
  const D = INEWS.demo;
  if (!queues.length) {
    const d = await inews.discover({ hosts: [D.host], user: 'inews', password: 'inews', root: 'SHOW' });
    return Object.assign({ ok: true, shows: d.shows || [] }, inState());
  }
  D.queues = queues; D.cache.clear();
  if (D.timer) clearInterval(D.timer);
  D.timer = setInterval(() => { inDemoTick(); }, 10000);
  inDemoTick();
  return Object.assign({ ok: true }, inState());
});
/* 1.9.24 (v1800) — «فحصٌ شامل»: الاتّصال بخطواته ثمّ قراءة كلّ طابورٍ محفوظ — بالإعداد المرسَل فوق المحفوظ، بلا مؤقّت */
ipcMain.handle('tf-inews-check', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = (o && typeof o === 'object') ? o : {};
  const v = inValid(o, INEWS.cfg || {}), ac = inAccts(o, INEWS.cfg || {});
  if (v.error || ac.error) return { ok: false, error: v.error || ac.error };
  const root = String(o.root == null || o.root === '' ? 'SHOW' : o.root).trim().toUpperCase();
  if (!IN_ROOT.test(root)) return { ok: false, error: 'bad_root' };
  const accts = ac.list.filter((a) => a.user && a.pw).map((a) => ({ user: a.user, password: a.pw }));
  if (!(v.cfg.hosts.length && ac.list[0].user && ac.list[0].pw)) return { ok: false, error: 'incomplete' };
  if (INEWS.finding || INEWS.checking) return { ok: false, error: 'busy' };
  INEWS.checking = true;
  const onStep = (x) => { try { if (win && !win.isDestroyed()) win.webContents.send('tf-inews-step', x); } catch (e) {} };   /* 1.9.32 (v2255) — الخطوة تصل وهي تعمل: الصفحة تقول ما يُفحص الآن */
  try {
    for (let i = 0; INEWS.running && i < 200; i++) await new Promise((r) => setTimeout(r, 100));   /* القراءة الجارية تنتهي أوّلاً */
    const same = v.cfg.matField === (INEWS.cfg && INEWS.cfg.matField) && !!INEWS.timer;
    const r = await inews.fullCheck({ hosts: v.cfg.hosts, accts, root, queues: v.cfg.queues, matField: v.cfg.matField, cache: same ? new Map(INEWS.cache) : null, withBody: !!v.cfg.body, onStep });
    /* ما عرفه الفحص يُكتب في حال الحسابات والعناوين */
    const at = Date.now(), M = INEWS.mem; M.hs = M.hs || {}; M.as = M.as || {};
    (r.hosts || []).forEach((h) => { M.hs[h.host] = { ok: h.ok, at, code: h.code }; });
    (r.accts || []).forEach((a) => { M.as[a.user] = { ok: a.ok, at, code: a.code }; });
    return r;
  } catch (e) { return { ok: false, step: 'net', error: String((e && e.message) || e).slice(0, 200) }; }
  finally { INEWS.checking = false; }
});
/* 1.9.23 (v1793) — «اكتشف النشرات»: المجلّدات تحت SHOW ورن داون كلّ نشرة ورأسه، بالمضيفين والحساب المرسَلين فوق المحفوظ.
   قراءةٌ وحدها بلا مؤقّت، واكتشافٌ واحد في المرّة. الخطأ بخطوته (login · net · root · pasv) لتقول الصفحة أين المشكلة وكيف تُصلح. */
const IN_ROOT = /^[A-Za-z0-9._-]{1,64}$/;
ipcMain.handle('tf-inews-discover', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = (o && typeof o === 'object') ? o : {};
  const v = inValid(Object.assign({}, o, { queues: [] }), Object.assign({}, INEWS.cfg || {}, { queues: [] })), ac = inAccts(o, INEWS.cfg || {});
  if (v.error || ac.error) return { ok: false, error: v.error || ac.error };
  const root = String(o.root == null || o.root === '' ? 'SHOW' : o.root).trim().toUpperCase();
  if (!IN_ROOT.test(root)) return { ok: false, error: 'bad_root' };
  if (!(v.cfg.hosts.length && ac.list[0].user && ac.list[0].pw)) return { ok: false, error: 'incomplete' };
  if (INEWS.finding || INEWS.checking) return { ok: false, error: 'busy' };
  INEWS.finding = true;
  try { return await inews.discover({ hosts: v.cfg.hosts, accts: ac.list.filter((a) => a.user && a.pw).map((a) => ({ user: a.user, password: a.pw })), prefer: INEWS.mem.cur, root }); }
  catch (e) { return { ok: false, step: 'net', error: String((e && e.message) || e).slice(0, 200) }; }
  finally { INEWS.finding = false; }
});

/* ═══ الغلاف 1.9.28 (v2150) — حساب iNews لكلّ محرّر · whisper.cpp بضغطة · صفحتا الانقطاع والتعطّل بلغتين · روابط takeflow:// ═══
   ① محمد: «كل محرّر بيدخل iNews بحسابه، بينحفظ مرّة وحدة». حساب الجسر (INEWS) يبقى للمحطّة. حساب المحرّر:
      • يُحفظ على هذا الجهاز وحده مشفّراً بمفتاح النظام (safeStorage) في userData/inews-me.bin، لكلّ حساب TakeFlow مفتاحه (acct)،
        فحسابان على جهازٍ واحد لا يتشاركان. بلا تشفيرٍ من النظام: في ذاكرة التشغيل وحدها حتّى يُغلق التطبيق.
      • لا يُرسل إلى Supabase، ولا يُسجَّل (inews.js يكتب PASS ****)، ولا تعود كلمة المرور إلى الصفحة في أيّ ردّ.
      • الدخول يُختبر قبل الحفظ: wrong_password (٥٣٠) · unreachable (لا خادم يردّ) · no_hosts (لم يُضبط خادم iNews).
      • القراءة بحساب المحرّر (op 'read') لقطةٌ تُعرض له وحده (personal:true) — الصفحة لا تكتبها في قاعدة المحطّة.
   ② whisper.cpp: النموذج من مستودع ggerganov/whisper.cpp على Hugging Face والبرنامج (ويندوز) من إصدارات ggml-org/whisper.cpp على GitHub —
      من قائمةٍ ثابتة هنا وحدها (لا رابط من الصفحة)، الحجم يُقال قبل التنزيل، والبصمة SHA-256 من المصدر نفسه تُطابَق قبل الاستعمال،
      والملفّ الناقص أو المختلف يُحذف. التقدّم في tf-asr-get-progress. «جرّب التفريغ» ثانيةٌ صامتة إلى البرنامج والنموذج.
   ③ الانقطاع والتعطّل: صفحةٌ بلغتين تقول ما حدث وما يُفعل، وتعيد المحاولة وحدها كلّ ١٥ ثانية وحين تعود الشبكة؛ وبعد التعطّل الرابع
      في خمس دقائق صفحةٌ بزرّ «أعِد التحميل» بدل شاشةٍ فارغة. التحديث الفاشل يُعاد بعد نصف ساعة لا بعد ستّ ساعات.
   ④ takeflow://open/<مسار> يفتح الصفحة في التطبيق (المسار حروفٌ وأرقام و/ - _ وحدها، ويصير #<مسار>). */
const INME_FILE = () => path.join(app.getPath('userData'), 'inews-me.bin');
const INME = { mem: {} };
const INME_ACCT = /^[A-Za-z0-9_-]{1,64}$/;
function inmeLoad() {
  try { if (!credCan() || !fs.existsSync(INME_FILE())) return {}; const o = JSON.parse(safeStorage.decryptString(fs.readFileSync(INME_FILE()))); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; }
  catch (e) { return {}; }   /* ملفٌّ تالف أو من مستخدم نظامٍ آخر: كأن لا شيء محفوظ */
}
function inmeWrite(all) { fs.writeFileSync(INME_FILE(), safeStorage.encryptString(JSON.stringify(all)), { mode: 0o600 }); }
function inmeGet(acct) { return INME.mem[acct] || inmeLoad()[acct] || null; }
/* العنوان: ما كتبه المحرّر الآن ← ما حُفظ مع حسابه على هذا الجهاز ← جسر هذا الجهاز إن كان هو الجسر ← آخر عنوانٍ نجح على هذا الجهاز (v2351: يُكتب مرّةً لكلّ كمبيوتر لا لكلّ محرّر). لا يأتي من إعداد المحطّة (قاعدة v752) */
function inmeHosts(o, rec) {
  const hs = Array.isArray(o && o.hosts) ? o.hosts.map((h) => String(h || '').trim()).filter(Boolean) : [];
  const list = (hs.length ? hs : (rec && Array.isArray(rec.hosts) && rec.hosts.length) ? rec.hosts : (INEWS.cfg && (INEWS.cfg.hosts || []).length) ? INEWS.cfg.hosts : (Array.isArray(CFG.inmeHosts) ? CFG.inmeHosts : [])).slice(0, IN_LIMITS.hosts);
  return list.every((h) => IN_HOST.test(h) && inews.parseHost(h)) ? list : null;
}
function inmeErr(e) {
  const c = String((e && e.code) || '');
  if (/^E(530|430|532)$/.test(c) && /already|in use|logged in|too many|maximum/i.test(String((e && e.message) || ''))) return 'in_use';   /* v2351 — الحساب مفتوحٌ في مكانٍ آخر: ليست كلمة سرٍّ خاطئة */
  if (c === 'E530' || c === 'E331' || c === 'E332') return 'wrong_password';
  if (c === 'EHOSTS') return 'no_hosts';
  if (c === 'E421') return 'full';
  return 'unreachable';
}
async function inmeLogin(hosts, user, pw) { const c = await inews.connect({ hosts, user, password: pw }); try { await c.quit(); } catch (e) {} return c.host || ''; }
function inmeState(acct) { const s = inmeGet(acct); return { ok: true, station: !!INEWS.timer, live: !!acct && INLIVE.acct === acct, user: s ? String(s.user) : '', saved: !!(s && !INME.mem[acct]), session: !!INME.mem[acct], at: s ? Number(s.at) || 0 : 0, canStore: credCan(), hosts: inmeHosts({}, s) || [] }; }   /* العنوان ليس سرّاً: يُعاد ليُملأ في النافذة — كلمة المرور لا */
ipcMain.handle('tf-inews-me', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = (o && typeof o === 'object') ? o : {};
  const op = String(o.op || ''), acct = String(o.acct || '');
  if (!INME_ACCT.test(acct)) return { ok: false, error: 'bad_acct' };
  if (op === 'state') return inmeState(acct);
  if (op === 'stop') { if (INLIVE.acct === acct) inliveStop(); if (o.forget === true) delete INME.mem[acct]; return Object.assign(inmeState(acct), { live: false }); }
  if (op === 'clear') {
    if (INLIVE.acct === acct) inliveStop();
    delete INME.mem[acct];
    try { if (credCan()) { const all = inmeLoad(); delete all[acct]; if (Object.keys(all).length) inmeWrite(all); else fs.rmSync(INME_FILE(), { force: true }); } } catch (e) {}
    return inmeState(acct);
  }
  const hosts = inmeHosts(o, op === 'read' || op === 'start' ? inmeGet(acct) : null);
  if (!hosts) return { ok: false, error: 'bad_hosts' };
  if (!hosts.length) return { ok: false, error: 'no_hosts' };
  if (op === 'set') {
    const user = String(o.user || '').trim(), pw = String(o.password || '');
    if (!user || user.length > IN_LIMITS.user || /[\r\n\s]/.test(user)) return { ok: false, error: 'bad_user' };
    if (!pw || pw.length > IN_LIMITS.password || /[\r\n]/.test(pw)) return { ok: false, error: 'bad_password' };
    let host = '';
    try { host = await inmeLogin(hosts, user, pw); } catch (e) { return { ok: false, error: inmeErr(e) }; }
    const rec = { user, pw, hosts, at: Date.now() };
    if (o.remember === true && credCan()) {
      try { const all = inmeLoad(); all[acct] = rec; inmeWrite(all); delete INME.mem[acct]; } catch (e) { return { ok: false, error: 'write' }; }
    } else INME.mem[acct] = rec;
    if (INME.mem[acct]) {
      try { if (credCan()) { const all = inmeLoad(); if (all[acct]) { delete all[acct]; if (Object.keys(all).length) inmeWrite(all); else fs.rmSync(INME_FILE(), { force: true }); } } } catch (e) { return { ok: false, error: 'write' }; }   /* v2351 — «اسألني كل مرة»: وما حُفظ من قبل يُمحى */
    }
    try { if (JSON.stringify(CFG.inmeHosts || []) !== JSON.stringify(hosts)) agSaveCfg({ inmeHosts: hosts }); } catch (e) {}
    return Object.assign(inmeState(acct), { host });
  }
  if (op === 'read') {
    const s = inmeGet(acct);
    if (!s) return { ok: false, error: 'no_account' };
    const v = inValid({ hosts, queues: Array.isArray(o.queues) ? o.queues : [], matField: o.matField }, {});
    if (v.error) return { ok: false, error: v.error };
    if (!v.cfg.queues.length) return { ok: false, error: 'no_queues' };
    try {
      const snap = await inews.pollOnce({ hosts, user: s.user, password: s.pw, queues: v.cfg.queues, matField: v.cfg.matField, withBody: false });
      if (!snap.ok && (snap.results || []).every((r) => !r.ok)) return { ok: false, error: /530/.test(String(snap.error || '')) ? 'wrong_password' : 'unreachable' };
      return Object.assign({ personal: true, user: s.user }, snap);
    } catch (e) { return { ok: false, error: inmeErr(e) }; }
  }
  if (op === 'start') {
    if (INEWS.timer) return Object.assign(inmeState(acct), { station: true });   /* هذا هو كمبيوتر المحطّة: يقرأ للجميع أصلاً */
    if (!inmeGet(acct)) return { ok: false, error: 'no_account' };
    const v = inValid({ hosts, queues: Array.isArray(o.queues) ? o.queues : [], matField: o.matField }, {});
    if (v.error) return { ok: false, error: v.error };
    if (!v.cfg.queues.length) return { ok: false, error: 'no_queues' };
    inliveStop();
    Object.assign(INLIVE, { acct, hosts, queues: v.cfg.queues, matField: v.cfg.matField, body: o.body === true, fail: 0 });
    inliveTick(INLIVE.seq).catch(() => {});
    return Object.assign(inmeState(acct), { live: true });
  }
  return { ok: false, error: 'op' };
});
/* ═══ 1.9.35 (v2351) — القراءة بحساب المحرّر ما دام البرنامج مفتوحاً ═══
   كلّ ١٥ ثانية، وما لم يتغيّر لا يُنزَّل من جديد (cache). انقطعت الشبكة أو امتلأ الخادم: ١٥ ← ٣٠ ← ٦٠ ← ١٢٠ ثانية وتعود وحدها.
   كلمة السرّ رُفضت: تقف في لحظتها ولا تعيد (الدخول المرفوض كثيراً قد يقفل الحساب)، والصفحة تسأل صاحبها مرّةً واحدة.
   تقف: خروجٌ من TakeFlow · إغلاق النافذة · صفحةٌ جديدة · إغلاق البرنامج. قراءةٌ وحدها، ولا تُكتب في قاعدة المحطّة. */
const INLIVE = { acct: '', timer: null, seq: 0, fail: 0, pause: false, cache: new Map(), hosts: [], queues: [], matField: '', body: false };
const INLIVE_MS = 15000, INLIVE_BACK = [15, 30, 60, 120];
function inliveSend(d) { try { if (win && !win.isDestroyed()) win.webContents.send('tf-inews-me-live', d); } catch (e) {} }
function inliveStop() { INLIVE.seq++; if (INLIVE.timer) clearTimeout(INLIVE.timer); INLIVE.timer = null; INLIVE.acct = ''; INLIVE.cache.clear(); }
function inlivePause(on) {
  if (INLIVE.pause === !!on) return;
  INLIVE.pause = !!on; if (!INLIVE.acct) return;
  INLIVE.seq++; if (INLIVE.timer) clearTimeout(INLIVE.timer); INLIVE.timer = null;
  if (!on) inliveTick(INLIVE.seq).catch(() => {});
}
async function inliveTick(seq) {
  const L = INLIVE, acct = L.acct, s = acct ? inmeGet(acct) : null;
  if (!s || seq !== L.seq || L.pause) return;
  let snap = null, code = '';
  try {
    snap = await inews.pollOnce({ hosts: L.hosts, user: s.user, password: s.pw, queues: L.queues, matField: L.matField, cache: L.cache, withBody: L.body });
    if (!snap.ok && !(snap.results || []).some((r) => r.ok || r.error)) code = inmeErr({ code: snap.code, message: snap.error });
  } catch (e) { code = inmeErr(e); }
  if (seq !== L.seq) return;   /* خرج أو أغلق وهي تقرأ: لا يصل شيء */
  if (code === 'wrong_password') { inliveStop(); inliveSend({ ok: false, acct, error: code, stopped: true }); return; }
  if (code) L.fail++; else L.fail = 0;
  inliveSend(code ? { ok: false, acct, error: code } : Object.assign({ personal: true, acct, user: s.user }, snap));
  L.timer = setTimeout(() => { inliveTick(seq).catch(() => {}); }, code ? INLIVE_BACK[Math.min(L.fail - 1, INLIVE_BACK.length - 1)] * 1000 : INLIVE_MS);
}
app.on('before-quit', inliveStop);

/* ② whisper.cpp بضغطة */
const ASRGET = { busy: false, ctl: null };
const ASRGET_MODELS = { base: 'ggml-base.bin', small: 'ggml-small.bin' };
const ASRGET_MAX = 700 * 1048576;
const ASRGET_HF = 'https://huggingface.co/api/models/ggerganov/whisper.cpp?blobs=true';
const ASRGET_GH = 'https://api.github.com/repos/ggml-org/whisper.cpp/releases/latest';
function asrgetDir() { const d = path.join(app.getPath('userData'), 'whisper'); fs.mkdirSync(d, { recursive: true }); return d; }
async function asrgetJson(u) { const r = await fetch(u, { headers: { 'User-Agent': 'TakeFlow-Desktop', Accept: 'application/json' }, redirect: 'follow' }); if (!r.ok) throw Object.assign(new Error('http ' + r.status), { code: 'EHTTP' }); return r.json(); }
/* ما يُنزَّل: { url, name, size, sha } من المصدر الثابت وحده */
async function asrgetPlan(what, model) {
  if (what === 'model') {
    const name = ASRGET_MODELS[model]; if (!name) throw Object.assign(new Error('model'), { code: 'EBAD' });
    const j = await asrgetJson(ASRGET_HF);
    const s = (Array.isArray(j.siblings) ? j.siblings : []).find((x) => x && x.rfilename === name);
    const sha = s && s.lfs && /^[a-f0-9]{64}$/.test(String(s.lfs.sha256 || '')) ? s.lfs.sha256 : '';
    const size = Number((s && s.lfs && s.lfs.size) || (s && s.size) || 0);
    if (!sha || !size) throw Object.assign(new Error('no hash'), { code: 'ENOHASH' });
    return { url: 'https://huggingface.co/ggerganov/whisper.cpp/resolve/main/' + name, name, size, sha };
  }
  if (what === 'bin') {
    if (process.platform !== 'win32') throw Object.assign(new Error('platform'), { code: 'EPLATFORM' });
    const j = await asrgetJson(ASRGET_GH);
    const a = (Array.isArray(j.assets) ? j.assets : []).find((x) => x && /^whisper-bin-x64\.zip$/i.test(String(x.name || '')));
    const sha = a && /^sha256:[a-f0-9]{64}$/.test(String(a.digest || '')) ? String(a.digest).slice(7) : '';
    if (!a || !sha || !a.size) throw Object.assign(new Error('no hash'), { code: 'ENOHASH' });
    const u = String(a.browser_download_url || '');
    if (!/^https:\/\/github\.com\/ggml-org\/whisper\.cpp\/releases\/download\//.test(u)) throw Object.assign(new Error('url'), { code: 'EBAD' });
    return { url: u, name: 'whisper-bin-x64.zip', size: Number(a.size), sha, tag: String(j.tag_name || '').slice(0, 40) };
  }
  throw Object.assign(new Error('what'), { code: 'EBAD' });
}
function asrgetSend(p) { try { if (win && !win.isDestroyed()) win.webContents.send('tf-asr-get-progress', p); } catch (e) {} }
async function asrgetDownload(plan, what) {
  if (plan.size > ASRGET_MAX) throw Object.assign(new Error('big'), { code: 'EBIG' });
  const dir = asrgetDir(), part = path.join(dir, plan.name + '.part'), dest = path.join(dir, plan.name);
  const ctl = new AbortController(); ASRGET.ctl = ctl;
  const hash = require('crypto').createHash('sha256');
  let got = 0, last = 0;
  const r = await fetch(plan.url, { headers: { 'User-Agent': 'TakeFlow-Desktop' }, redirect: 'follow', signal: ctl.signal });
  if (!r.ok || !r.body) throw Object.assign(new Error('http ' + r.status), { code: 'EHTTP' });
  const out = fs.createWriteStream(part, { mode: 0o644 });
  try {
    for await (const chunk of r.body) {
      got += chunk.length; if (got > plan.size + 1048576) throw Object.assign(new Error('size'), { code: 'ESIZE' });
      hash.update(chunk);
      if (!out.write(chunk)) await new Promise((res) => out.once('drain', res));
      const now = Date.now(); if (now - last > 400) { last = now; asrgetSend({ what, got, size: plan.size, pct: Math.min(99, Math.floor(got * 100 / plan.size)) }); }
    }
    await new Promise((res, rej) => out.end((e) => (e ? rej(e) : res())));
  } catch (e) { try { out.destroy(); } catch (x) {} try { fs.rmSync(part, { force: true }); } catch (x) {} throw e; }
  if (got !== plan.size || hash.digest('hex') !== plan.sha) { try { fs.rmSync(part, { force: true }); } catch (x) {} throw Object.assign(new Error('verify'), { code: 'EVERIFY' }); }
  fs.renameSync(part, dest);
  asrgetSend({ what, got, size: plan.size, pct: 100, verified: true });
  return dest;
}
function asrgetFind(dir, re, depth) {
  if (depth > 4) return '';
  let ents = []; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return ''; }
  for (const d of ents) if (d.isFile() && re.test(d.name)) return path.join(dir, d.name);
  for (const d of ents) if (d.isDirectory()) { const f = asrgetFind(path.join(dir, d.name), re, depth + 1); if (f) return f; }
  return '';
}
function asrgetUnzip(zip) {
  const to = path.join(path.dirname(zip), 'bin'); fs.rmSync(to, { recursive: true, force: true }); fs.mkdirSync(to, { recursive: true });
  return new Promise((res, rej) => {
    const p = spawn('tar', ['-xf', zip, '-C', to], { windowsHide: true, stdio: 'ignore' });   /* ويندوز ١٠ وما بعده: tar في النظام يفتح zip */
    p.on('error', rej); p.on('close', (c) => (c === 0 ? res(to) : rej(Object.assign(new Error('unzip'), { code: 'EUNZIP' }))));
  });
}
function asrgetSave(kind, v) {
  ASR[kind] = v;
  const f = path.join(app.getPath('userData'), 'config.json');
  let cur = {}; try { cur = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { cur = Object.assign({}, CFG); }
  cur.whisper = Object.assign({}, cur.whisper || {}, { [kind]: v });
  fs.writeFileSync(f, JSON.stringify(cur, null, 2));
}
function asrgetErr(e) { const c = String((e && e.code) || ''); return c === 'EVERIFY' ? 'verify_failed' : c === 'EPLATFORM' ? 'platform' : c === 'ENOHASH' ? 'no_hash' : c === 'EBIG' || c === 'ESIZE' ? 'too_big' : c === 'EUNZIP' ? 'unzip' : (e && e.name === 'AbortError') ? 'cancelled' : 'net'; }
/* ثانيةٌ صامتة WAV ١٦ كيلوهرتز: البرنامج يفتح النموذج ويخرج بلا خطأ — يكفي ليُعرف أنّ الاثنين يعملان */
function asrgetSilence() { const n = 16000, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(16000, 24); b.writeUInt32LE(32000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); return b; }
ipcMain.handle('tf-asr-get', async (ev, o) => {
  if (!fromApp(ev)) return { ok: false, error: 'origin' };
  o = (o && typeof o === 'object') ? o : {};
  const op = String(o.op || ''), what = o.what === 'bin' ? 'bin' : 'model', model = ASRGET_MODELS[o.model] ? String(o.model) : 'base';
  if (op === 'cancel') { try { ASRGET.ctl && ASRGET.ctl.abort(); } catch (e) {} return { ok: true }; }
  if (op === 'plan') {
    try { const p = await asrgetPlan(what, model); return { ok: true, what, name: p.name, size: p.size, tag: p.tag || '', platform: process.platform }; }
    catch (e) { return { ok: false, error: asrgetErr(e), platform: process.platform }; }
  }
  if (op === 'get') {
    if (ASRGET.busy) return { ok: false, error: 'busy' };
    ASRGET.busy = true;
    try {
      const p = await asrgetPlan(what, model), f = await asrgetDownload(p, what);
      if (what === 'model') asrgetSave('model', f);
      else { const dir = await asrgetUnzip(f); const exe = asrgetFind(dir, /^(whisper-cli|main)\.exe$/i, 0); if (!exe) throw Object.assign(new Error('exe'), { code: 'EUNZIP' }); asrgetSave('bin', exe); }
      return Object.assign(asrState(), { got: what });
    } catch (e) { return { ok: false, error: asrgetErr(e) }; }
    finally { ASRGET.busy = false; ASRGET.ctl = null; }
  }
  if (op === 'test') {
    if (!asrReady()) return { ok: false, error: 'not_set' };
    if (ASR.busy) return { ok: false, error: 'busy' };
    ASR.busy = true; let dir = ''; const t0 = Date.now();
    try {
      dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'tf-asrt-')); const wav = path.join(dir, 't.wav'); fs.writeFileSync(wav, asrgetSilence());
      await new Promise((res, rej) => {
        const p = spawn(ASR.bin, ['-m', ASR.model, '-f', wav, '-l', 'ar', '-oj', '-of', path.join(dir, 'o'), '-np'], { windowsHide: true, stdio: 'ignore' });
        const t = setTimeout(() => { try { p.kill(); } catch (e) {} rej(Object.assign(new Error('timeout'), { code: 'ETIMEOUT' })); }, 120000);
        p.on('error', (e) => { clearTimeout(t); rej(e); }); p.on('close', (c) => { clearTimeout(t); c === 0 ? res() : rej(Object.assign(new Error('exit'), { code: 'EXIT' })); });
      });
      return { ok: true, ms: Date.now() - t0, model: path.basename(ASR.model) };
    } catch (e) { return { ok: false, error: e && e.code === 'ETIMEOUT' ? 'timeout' : e && e.code === 'ENOENT' ? 'not_set' : 'failed' }; }
    finally { ASR.busy = false; if (dir) { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} } }
  }
  return { ok: false, error: 'op' };
});

/* ③ صفحتا الانقطاع والتعطّل: بلغتين، ما حدث وما يُفعل، ومحاولةٌ وحدها كلّ ١٥ ثانية وحين تعود الشبكة */
function offlineHTML(kind, target, code, desc, bar) {   /* bar: نافذةٌ بلا إطار (Avid): تُسحب من أعلاها وتُغلق منه (v2267) */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const crash = kind === 'crash';
  /* 1.9.29 (v2153) — محمد: «الأرقام عندي ما بدي ياها عربي… حاططها لاتيني». كان «١٥» ثابتاً في السطر العربيّ والعدّاد لاتينيّاً بجانبه.
     الآن السطر العربيّ بنظام الأرقام المحفوظ من إعدادات البرنامج (عربيّة إن لم يُعرف بعد، كالبرنامج نفسه)، والسطر الإنكليزيّ لاتينيّ دائماً */
  let latn = false; try { latn = splashMeta().num === 'latn'; } catch (e) {}
  const arD = (x) => latn ? String(x) : String(x).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const T = crash
    ? { ar: 'توقّفت الصفحة أكثر من مرّة', en: 'The page stopped more than once', arD: 'غالباً نفاد الذاكرة. أغلق النوافذ الثقيلة ثمّ أعِد التحميل.', enD: 'Usually low memory. Close heavy windows, then reload.' }
    : { ar: 'لا اتّصال بخادم TakeFlow', en: 'No connection to the TakeFlow server', arD: 'تأكّد من الشبكة أو الإنترنت. نحاول وحدنا كلّ ' + arD(15) + ' ثانية.', enD: 'Check the network or internet. We retry on our own every 15 seconds.' };
  const tgt = esc(target), auto = crash ? '' : `const L=${latn ? 'true' : 'false'},D=x=>L?String(x):String(x).replace(/\\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);let n=15;const s=document.getElementById('n'),e=document.getElementById('ne');setInterval(()=>{n--;if(n<=0){location.href=T;}else{if(s)s.textContent=D(n);if(e)e.textContent=n;}},1000);addEventListener('online',()=>{location.href=T;});`;
  return 'data:text/html;charset=utf-8,' + encodeURIComponent(`<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><title>TakeFlow</title>
<body style="font-family:system-ui,'Segoe UI',Tahoma,sans-serif;background:#0a0e1a;color:#eef1f7;display:grid;place-items:center;min-height:100vh;margin:0">${bar ? `<div style="position:fixed;inset:0 0 auto;height:40px;display:flex;align-items:center;justify-content:flex-end;padding:0 8px;-webkit-app-region:drag"><button aria-label="أغلق · Close" title="أغلق · Close" onclick="tfHost.call('close')" style="-webkit-app-region:no-drag;font:inherit;font-size:20px;width:34px;height:34px;border:0;border-radius:8px;background:none;color:inherit;cursor:pointer">×</button></div>` : ''}
<main data-tf-offline="${crash ? 'crash' : 'net'}" style="max-width:520px;padding:24px;text-align:center;line-height:1.8">
<h1 style="font-size:20px;margin:0 0 6px">${T.ar}</h1><p style="margin:0;opacity:.85">${T.arD}</p>
<p lang="en" dir="ltr" style="margin:10px 0 0;opacity:.75">${T.en} — ${T.enD}</p>
${code ? `<p dir="ltr" style="font-size:12px;opacity:.55;margin:10px 0 0">${esc(desc)} (${Number(code) || 0}) · ${tgt}</p>` : ''}
<button id="r" onclick="location.href=T" style="font:inherit;margin-top:18px;padding:10px 20px;border-radius:10px;border:0;background:#e8a020;color:#1a1305;font-weight:700;cursor:pointer">${crash ? 'أعِد التحميل · Reload' : 'أعِد المحاولة الآن · Retry now'}</button>
${crash ? '' : `<p style="font-size:13px;opacity:.6;margin-top:10px">المحاولة التالية بعد <b id="n">${arD(15)}</b> ثانية</p><p lang="en" dir="ltr" style="font-size:13px;opacity:.6;margin:2px 0 0">Next try in <b id="ne">15</b> seconds</p>`}
</main><script>const T=${JSON.stringify(String(target))};${auto}</script></body></html>`);
}
/* 1.9.38 (v2424) — التحديث الفاشل: يُعاد بعد 10 دقائق، ثم ساعة، ثم كل ست ساعات (كان كل نصف ساعة، ومع كل مرة رسالة) */
let UPD_RETRY = null, UPD_FAILS = 0;
const updWait = (n) => (n < 1 ? 10 : n < 2 ? 60 : 360) * 60000;
setInterval(() => {
  if (UPD.state !== 'error') { if (UPD.state !== 'checking') UPD_FAILS = 0; return; }
  if (UPD.configured && !UPD_RETRY) UPD_RETRY = setTimeout(() => { UPD_RETRY = null; updateCheck('retry').catch(() => {}); }, updWait(UPD_FAILS++));
}, 60000);

/* ④ takeflow://open/<مسار> */
const DEEP_RE = /^takeflow:\/\/open\/([A-Za-z0-9/_-]{1,120})\/?$/i;
function deepRoute(argv) { for (const a of (argv || [])) { const m = DEEP_RE.exec(String(a || '')); if (m) return m[1]; } return ''; }
function deepOpen(route) {
  if (!route || !win || win.isDestroyed()) return false;
  let base = ''; try { const u = new URL(CFG.url); if (!/^https:$/.test(u.protocol)) return false; base = u.origin + u.pathname; } catch (e) { return false; }
  try { win.loadURL(base + '#' + route); showWin(); return true; } catch (e) { return false; }
}
try {
  if (!SCREEN && typeof app.setAsDefaultProtocolClient === 'function') { try { app.setAsDefaultProtocolClient('takeflow'); } catch (e) {} }   /* لوحة الهواء لا تأخذ الروابط */
  app.on('second-instance', (e2, argv) => { const r = deepRoute(argv); if (r) deepOpen(r); });
  app.on('open-url', (e2, url) => { try { e2.preventDefault(); } catch (x) {} const r = deepRoute([url]); if (r) { if (win) deepOpen(r); else app.once('browser-window-created', () => setTimeout(() => deepOpen(r), 1500)); } });
  app.on('ready', () => { const r = deepRoute(process.argv); if (r) setTimeout(() => deepOpen(r), 2500); });
} catch (e) { console.error('deep link', e.message); }
