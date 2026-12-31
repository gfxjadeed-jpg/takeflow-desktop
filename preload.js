// TakeFlow Tv - تصميم وتطوير محمد قندقلي
/* الجسر بين الموقع والتطبيق — أضيق ما يمكن:
   window.tfDesktop  → { version, platform, url }   (البرنامج يعرف أنّه في التطبيق)
   window.tfOpenPath → يفتح مجلّد NEWS من مسار الطلب (requests.js يناديها إن وُجدت)
   الغلاف 1.1: setBadge(n) شارة غير المقروء · focus() إعادة النافذة (من الضغط على إشعار النظام)
   الغلاف 1.2: caps() ما يتاح على هذا الجهاز · fsAuto/fsCheck/fsWatch/fsUnwatch المسار التلقائيّ والتحقّق والمراقبة
     · mediaOpen المعاينة (رابط tfmedia:// برمز) · avidSend إلى مجلّد مراقبة Avid
   الغلاف 1.2.1: printPDF(html, name) الطباعة إلى PDF في التنزيلات بلا نافذةٍ منبثقة
   الغلاف 1.3: updateCheck/updateState/updateInstall التحديث من GitHub Releases · حدث tf-update-state
     · agentSet/agentState وكيل صور النشرة
   الغلاف 1.3.1: updateFeed مصدر التحديث من المحطة · agentRead/agentWrite/agentPick — الوكيل يراقب ويقرأ ويكتب
     والصفحة تحجز وتكشف الوجوه وتنتظر موافقة المصمّم · حدث tf-agent-file (صورةٌ وصلت) بدل tf-agent-log
     · on(قناة، دالّة) لأحداثٍ خمسةٍ بأسمائها فقط — الدالّة تتلقّى البيانات وحدها لا حدث Electron
   الغلاف 1.3.2: agentScan ما في مجلّدات مشاهد اليوم الآن («افحص المجلّد الآن») · updateFeed يقبل رابط مستودع GitHub
   الغلاف 1.4: chrome ('wco' ويندوز ولينكس · 'mac' · '' إطار النظام) — الصفحة ترسم شريط العنوان وقوائمه
     · titlebar({color, symbolColor, height}) لون شريط أزرار النافذة · cmd(اسم) أوامر النافذة والتحرير من قائمةٍ مسموحة
   الغلاف 1.6.0: llm({op, model, prompt, system, temp}) Ollama على الجهاز · asr({op, lang, bytes}) whisper.cpp · asrPick('bin'|'model')
     · sys() الذاكرة والمساحة · حدث tf-llm-pull (تقدّم تنزيل نموذج)
   الغلاف 1.7.0: llm({…, images}) صورٌ للرؤية (base64 — ثلاثٌ على الأكثر) · vision: true (الصفحة تعرف أنّ الغلاف يحملها)
   الغلاف 1.8.0: comfy({op:'status'|'run', workflow, timeoutMs}) ComfyUI على الجهاز — سير عملٍ بصيغة API وصورةٌ تعود بايتات
   الغلاف 1.9.0: comfy({op:'info'}) العقد والنماذج المثبّتة · comfy({op:'url', url}) عنوانٌ على الشبكة الداخليّة بموافقة صاحب الجهاز ·
     comfy({op:'where'}) · asr({op:'models'}) و asr({op:'use', name}) نماذج whisper في مجلّد النموذج · نافذة «النصّ فوق البرامج» (tf-text-pin)
   الغلاف 1.9.3 (v742): fsList(مسار) ملفّات مجلّد الجرافيك بمعايناتها · dragOut(مسار) السحب منه إلى Avid أو أيّ برنامج
   الغلاف 1.9.2 (v735): cred({op:'can'|'get'|'set'|'clear', u, p}) — الاسم وكلمة المرور مشفّرَين بمفتاح النظام لنطاق المحطّة وحده
   الغلاف 1.9.5 (v751): لا جديد في الجسر — نافذة لوحة الهواء (?mode=onair) يفتحها main.js كبيرةً بلا جسر، فلا tfDesktop فيها (كالمنبثقة قبلها)
   الغلاف 1.9.6 (v752): inewsSet/inewsState/inewsTest/inewsStop جسر iNews على هذا الجهاز (الإعداد · الحالة بلا كلمة المرور · اختبار الاتصال · الإيقاف)
     · حدث tf-inews-rundown (لقطة الرن داون من iNews كلّ دورة)
   الغلاف 1.9.9 (v935): boot({stage, login, name, lang, tz}) الصفحة تقول أين وصلت لشاشة البداية (page · auth · data · ready)
     · نافذة شاشة البداية (--tf-splash) تحمل tfSplash وحده: on(حال) و cmd(retry · open · quit · autostart) — ولا tfDesktop فيها
   v936: splashPhotos([{s, u}]) صور الباب للجهاز · boot يقول show و err · حدث tf-splash-login (الدخول من شاشة البداية) · tfSplash.login(u, p, keep) */
const { contextBridge, ipcRenderer, webUtils } = require('electron');
/* 1.9.9 — شاشة البداية: جسرٌ أضيق على نافذتها وحدها، ولا شيء من جسر الصفحة */
const SPLASH = (process.argv || []).includes('--tf-splash');
if (SPLASH) {
  contextBridge.exposeInMainWorld('tfSplash', {
    on: (cb) => { if (typeof cb !== 'function') return false; ipcRenderer.on('tf-splash-state', (e, d) => cb(d)); return true; },
    cmd: (c, o) => ipcRenderer.send('tf-splash-cmd', { cmd: String(c || '').slice(0, 16), on: !!(o && o.on === true), lang: o && o.lang === 'en' ? 'en' : 'ar' }),   /* 1.9.10 — واللغة */
    login: (u, p, keep) => ipcRenderer.send('tf-splash-login', { u: String(u || '').slice(0, 64), p: String(p || '').slice(0, 256), keep: keep === true }),   /* v936 */
  });
} else {
/* يصل من main.js (additionalArguments) — قراءةٌ متزامنة قبل أن تُرسم الصفحة، فلا يومض الإطار */
const CHROME = (() => { const a = (process.argv || []).find(x => /^--tf-chrome=/.test(String(x))); const v = a ? String(a).split('=')[1] : ''; return v === 'wco' || v === 'mac' ? v : ''; })();

/* 1.9.6 — وسيط iNews كما يُرسل: المفاتيح المعروفة وحدها، وما لم تذكره الصفحة لا يُرسل (فيبقى المحفوظ) */
const inewsArg = (o) => {
  o = (o && typeof o === 'object') ? o : {}; const out = {};
  if (Array.isArray(o.hosts)) out.hosts = o.hosts.slice(0, 8).map((h) => String(h || '').slice(0, 140));
  if (o.user !== undefined) out.user = String(o.user || '').slice(0, 80);
  if (o.password !== undefined) out.password = String(o.password || '').slice(0, 160);
  if (Array.isArray(o.queues)) out.queues = o.queues.slice(0, 16).map((q) => ({ q: String((q && q.q) || '').slice(0, 80), bulletin: String((q && q.bulletin) || '').slice(0, 80) }));
  if (o.everyMs !== undefined) out.everyMs = Number(o.everyMs);
  if (o.matField !== undefined) out.matField = String(o.matField || '').slice(0, 60);
  if (o.on !== undefined) out.on = o.on === true;
  if (o.root !== undefined) out.root = String(o.root || '').slice(0, 80);
  if (Array.isArray(o.accts)) out.accts = o.accts.slice(0, 6).map((a) => ({ user: String((a && a.user) || '').slice(0, 80), password: String((a && a.password) || '').slice(0, 160) }));   /* 1.9.32 (v2255) — حساباتٌ احتياطيّة */
  if (o.body !== undefined) out.body = o.body === true;   /* 1.9.23 (v1794) — «انقل نصّ القصص» */   /* 1.9.23 — المجلّد الرئيسيّ للاكتشاف */
  return out;
};
contextBridge.exposeInMainWorld('tfDesktop', {
  boot: (o) => ipcRenderer.send('tf-boot', { stage: String((o && o.stage) || '').slice(0, 8), login: !!(o && o.login === true), name: String((o && o.name) || '').slice(0, 40), lang: String((o && o.lang) || '').slice(0, 2), tz: String((o && o.tz) || '').slice(0, 40), show: !!(o && o.show === true), err: String((o && o.err) || '').slice(0, 12), num: (o && o.num === 'latn') ? 'latn' : (o && o.num === 'arab') ? 'arab' : '' }),   /* 1.9.29 (v2153) — نظام الأرقام */   /* 1.9.9 (v935) — شاشة البداية · v936 show · err */
  splashPhotos: (list) => ipcRenderer.invoke('tf-splash-photos', { photos: (Array.isArray(list) ? list.slice(0, 4) : []).map((p) => ({ s: String((p && p.s) || '').slice(0, 8), u: String((p && p.u) || '').slice(0, 400) })) }),   /* v936 — صور الباب لشاشة البداية */
  version: process.versions.electron ? 'electron ' + process.versions.electron : 'electron',
  platform: process.platform,
  chrome: CHROME,   /* 1.4 */
  titlebar: (o) => ipcRenderer.send('tf-titlebar', { color: String((o && o.color) || ''), symbolColor: String((o && o.symbolColor) || ''), height: Number(o && o.height) || 0 }),
  cmd: (n) => ipcRenderer.send('tf-win-cmd', String(n || '')),
  info: () => ipcRenderer.invoke('tf-desktop-info'),
  setBadge: (n) => ipcRenderer.send('tf-badge', Math.max(0, Math.min(999, Number(n) || 0))),
  focus: () => ipcRenderer.send('tf-focus'),
  /* 1.9.8 — نافذة العمل: الشفافيّة · الشريط المصغّر · فوق البرامج */
  pinSet: (o) => ipcRenderer.send('tf-pin-set', { opacity: Number(o && o.opacity) || 0, mode: (o && (o.mode === 'compact' || o.mode === 'full')) ? o.mode : '', top: (o && typeof o.top === 'boolean') ? o.top : null, glass: (o && typeof o.glass === 'number') ? o.glass : null }),
  pinGlass: () => ipcRenderer.invoke('tf-pin-glass'),   /* 1.9.30 (v2199) — هل يقدر النظام على الزجاج خلف نافذة «النص كاملا»؟ */
  caps: () => ipcRenderer.invoke('tf-desk-caps'),
  idle: () => ipcRenderer.invoke('tf-idle'),   /* 1.9.31 (v2239) — منذ كم ثانية لُمس الكمبيوتر: رقمٌ واحد لا أكثر */
  station: (o) => ipcRenderer.invoke('tf-station', { op: String((o && o.op) || '').slice(0, 8), root: String((o && o.root) || '').slice(0, 300), rel: String((o && o.rel) || '').slice(0, 160), on: !!(o && o.on === true),
    n: String((o && o.n) || '').slice(0, 260), sg: String((o && o.sg) || '').slice(0, 60), mat: !!(o && o.mat === true), dirs: Array.isArray(o && o.dirs) ? o.dirs.slice(0, 60).map((x) => String(x).slice(0, 160)) : [] }),   /* 1.9.32 (v2251) — مجلّد كلّ طلب من كمبيوتر المحطّة: test · mk · hold */
  play: (o) => ipcRenderer.invoke('tf-play', { op: ['names', 'last', 'stat', 'chk'].includes(o && o.op) ? o.op : '', root: String((o && o.root) || '').slice(0, 300), gen: String((o && o.gen) || '').slice(0, 20), n: String((o && o.n) || '').slice(0, 400), sg: String((o && o.sg) || '').slice(0, 60),
    names: Array.isArray(o && o.names) ? o.names.slice(0, 200).map((x) => String(x).slice(0, 400)) : [] }),   /* 1.9.32 (v2254) — مجلّد البثّ: قراءةٌ فقط */
  /* 1.9.32 (v2253) — مواد الطلب: الملفّ الذي سحبه المستخدم أو اختاره يُعطى نفسه، ومساره يُعرف هنا ويذهب إلى main وحده — الصفحة تأخذ رمزاً */
  matAdd: (file) => { let p = ''; try { p = webUtils.getPathForFile(file); } catch (e) {} return p ? ipcRenderer.invoke('tf-mat', { op: 'add', path: p }) : Promise.resolve({ ok: false, error: 'no_path' }); },
  /* 1.9.33 (v2264) — لوحة After Effects على هذا الكمبيوتر: الحال · التركيب · الإزالة · جواب ما تسأل عنه اللوحة */
  ae: (o) => ipcRenderer.invoke('tf-ae', { op: ['state', 'set', 'drop', 'say'].includes(o && o.op) ? o.op : '', hand: !!(o && o.hand === true), id: Number(o && o.id) || 0,
    data: { name: String((o && o.data && o.data.name) || '').slice(0, 80), name_en: String((o && o.data && o.data.name_en) || '').slice(0, 80), pass: String((o && o.data && o.data.pass) || '').slice(0, 200), error: String((o && o.data && o.data.error) || '').slice(0, 40) } }),
  mat: (o) => ipcRenderer.invoke('tf-mat', { op: ['gen', 'put', 'state', 'ack', 'drop', 'again'].includes(o && o.op) ? o.op : '', root: String((o && o.root) || '').slice(0, 300), own: String((o && o.own) || '').slice(0, 80), rel: String((o && o.rel) || '').slice(0, 160), req: String((o && o.req) || '').slice(0, 40), id: String((o && o.id) || '').slice(0, 20),
    items: Array.isArray(o && o.items) ? o.items.slice(0, 40).map((x) => ({ t: String((x && x.t) || '').slice(0, 40), id: String((x && x.id) || '').slice(0, 20), p: String((x && x.p) || '').slice(0, 5), k: String((x && x.k) || '').slice(0, 6) })) : [] }),
  /* 1.9.38 (v2434) — مكتبة المحطة: مجلد الصور على الشبكة، من كمبيوتر المحطة */
  lib: (o) => ipcRenderer.invoke('tf-lib', { op: ['test', 'pick', 'mk', 'scan', 'read', 'put', 'copy', 'copyst'].includes(o && o.op) ? o.op : '', root: String((o && o.root) || '').slice(0, 300), to: String((o && o.to) || '').slice(0, 300), day: String((o && o.day) || '').slice(0, 10), gen: String((o && o.gen) || '').slice(0, 40),
    dirs: Array.isArray(o && o.dirs) ? o.dirs.slice(0, 40).map((x) => String(x).slice(0, 80)) : [], rel: String((o && o.rel) || '').slice(0, 400), full: !!(o && o.full === true), dir: String((o && o.dir) || '').slice(0, 80), sub: String((o && o.sub) || '').slice(0, 120), name: String((o && o.name) || '').slice(0, 180), hash: String((o && o.hash) || '').slice(0, 40), b: o && o.b instanceof Uint8Array ? o.b : null }),
  /* 1.9.33 (v2261) — مواد من الخارج: كمبيوتر المحطّة ينزّلها إلى مجلّد الطلب ويفحصها */
  out: (o) => { const S = (k, n) => String((o && o[k]) || '').slice(0, n), F = o && o.from; return ipcRenderer.invoke('tf-out', { op: ['state', 'get', 'land', 'stop', 'hold', 'ack'].includes(o && o.op) ? o.op : '', on: o && typeof o.on === 'boolean' ? o.on : null, id: S('id', 40), root: S('root', 300), rel: S('rel', 160), own: !!(o && o.own === true),
    z: Number((o && o.z) || 0), x: S('x', 6), p: S('p', 5), w: S('w', 24), src: S('src', 5), g: S('g', 151), url: S('url', 2000), from: F && typeof F === 'object' ? { dir: String(F.dir || '').slice(0, 120), f: String(F.f || '').slice(0, 200) } : null, ids: Array.isArray(o && o.ids) ? o.ids.slice(0, 60).map((x) => String(x).slice(0, 40)) : [] }); },
  news: (o) => ipcRenderer.invoke('tf-news', { url: String((o && o.url) || '').slice(0, 600), perm: !!(o && o.perm === true) }),   /* 1.9.35 (v2378) — عناوين صفحةٍ بلا RSS */
  pick: (k) => ipcRenderer.invoke('tf-desk-pick', String(k || '')),
  fsAuto: (o) => ipcRenderer.invoke('tf-fs-auto', { show: String((o && o.show) || ''), title: String((o && o.title) || ''), ref: String((o && o.ref) || ''), role: String((o && o.role) || ''), day: String((o && o.day) || '') }),   /* 1.9.7 — ويوم البثّ */
  fsCheck: (p) => ipcRenderer.invoke('tf-fs-check', String(p || '')),
  fsWatch: (p, id) => ipcRenderer.invoke('tf-fs-watch', { path: String(p || ''), id: String(id || '') }),
  fsUnwatch: (id) => ipcRenderer.invoke('tf-fs-unwatch', String(id || '')),
  mediaOpen: (p, o) => ipcRenderer.invoke('tf-media-open', { path: String(p || ''), proxy: !!(o && o.proxy) }),
  printPDF: (html, name) => ipcRenderer.invoke('tf-print-pdf', { html: String(html || ''), name: String(name || '') }),   /* 1.2.1 — PDF بلا نافذة */
  printers: () => ipcRenderer.invoke('tf-printers'),   /* 1.9.14 (v1025) — طابعات الجهاز */
  printTo: (html, device) => ipcRenderer.invoke('tf-print-to', { html: String(html || ''), device: String(device || '').slice(0, 200) }),
  avidSend: (p, o) => ipcRenderer.invoke('tf-avid-send', { path: String(p || ''), ref: String((o && o.ref) || ''), title: String((o && o.title) || ''), id: String((o && o.id) || '') }),
  updateCheck: () => ipcRenderer.invoke('tf-update-check'),      /* 1.3 — التحديث */
  updateState: () => ipcRenderer.invoke('tf-update-state'),
  updateInstall: () => ipcRenderer.invoke('tf-update-install'),
  updateFeed: (u) => ipcRenderer.invoke('tf-update-feed', String(u || '')),   /* 1.3.1 — مصدر التحديث من إعدادات المحطة */
  agentSet: (o) => ipcRenderer.invoke('tf-agent-set', o || {}),     /* 1.3 — وكيل صور النشرة */
  agentState: () => ipcRenderer.invoke('tf-agent-state'),
  agentRead: (p) => ipcRenderer.invoke('tf-agent-read', String(p || '')),   /* 1.3.1 — من جذر المصدر وحده */
  agentWrite: (o) => ipcRenderer.invoke('tf-agent-write', { dir: String((o && o.dir) || ''), name: String((o && o.name) || ''), bytes: o && o.bytes }),   /* 1.3.1 — إلى الوجهات وحدها */
  agentPick: () => ipcRenderer.invoke('tf-agent-pick'),
  /* 1.9.35 (v2332) — المقاسات إلى مجلّد المشهد مباشرةً: إذنٌ مرّةً في نافذة النظام · اختيار مجلّد · الكتابة · فتحه */
  sizesAllow: (d) => ipcRenderer.invoke('tf-sizes-allow', String(d || '')),
  sizesPick: () => ipcRenderer.invoke('tf-sizes-pick'),
  sizesWrite: (o) => ipcRenderer.invoke('tf-sizes-write', { dir: String((o && o.dir) || ''), name: String((o && o.name) || ''), bytes: o && o.bytes }),
  sizesOpen: (d) => ipcRenderer.invoke('tf-sizes-open', String(d || '')),
  agentScan: () => ipcRenderer.invoke('tf-agent-scan'),
  agentRename: (p, to) => ipcRenderer.invoke('tf-agent-rename', String(p || ''), String(to || '')),   /* 1.9.1 — الاسم المقترح من تقرير الاستلام */
  agentTest: () => ipcRenderer.invoke('tf-agent-test'),   /* 1.5.0 — «اختبر»: المصدر ومجلّدات اليوم والوجهات من هذا الجهاز */   /* 1.3.2 — أسماء صور اليوم في مجلّدات المشاهد (قراءة وحدها) */
  /* 1.6.0 — جهاز المحطّة: الذكاء المحلّيّ (Ollama) · التفريغ (whisper.cpp) · الجهاز */
  llm: (o) => ipcRenderer.invoke('tf-llm', { op: String((o && o.op) || ''), model: String((o && o.model) || ''), prompt: String((o && o.prompt) || ''), system: String((o && o.system) || ''), temp: Number(o && o.temp),
    images: Array.isArray(o && o.images) ? o.images.slice(0, 3).map(String) : [], cpu: !!(o && o.cpu), max: Number(o && o.max) || 0, ms: Number(o && o.ms) || 0 }),   /* 1.7.0 — الرؤية · 1.9.15 — المساعد: المعالج وحده · سقف · مهلة */
  agentOldClean: () => ipcRenderer.invoke('tf-agent-oldclean'),   /* 1.9.16 (v1117) — نظّف _old الآن */
  llmImport: (model) => ipcRenderer.invoke('tf-llm-import', { model: String(model || '') }),   /* 1.9.15 (v1111) — النموذج من ملفّ GGUF يختاره صاحب الجهاز */
  vision: true,   /* 1.7.0 */
  comfy: (o) => ipcRenderer.invoke('tf-comfy', { op: String((o && o.op) || ''), workflow: o && o.workflow, timeoutMs: Number(o && o.timeoutMs) || 0, url: String((o && o.url) || '').slice(0, 200) }),   /* 1.8.0 — ComfyUI على الجهاز · 1.9.0 url */
  asr: (o) => ipcRenderer.invoke('tf-asr', { op: String((o && o.op) || ''), lang: String((o && o.lang) || ''), bytes: o && o.bytes, name: String((o && o.name) || '').slice(0, 140) }),   /* 1.9.0 name */
  asrPick: (k) => ipcRenderer.invoke('tf-asr-pick', String(k || '')),
  sys: () => ipcRenderer.invoke('tf-sys'),
  /* 1.9.33 (v2267) — نافذة TakeFlow فوق Avid: افتحها (على طلبٍ إن ذُكر) · حالها · هل شغّلها الأدمن · هل تُفتح مع تشغيل البرنامج. جسرها هي في preload-avid.js */
  avidWin: (o) => ipcRenderer.invoke('tf-avid-win', { op: ['open', 'state', 'on', 'auto'].includes(o && o.op) ? o.op : '', rid: String((o && o.rid) || '').slice(0, 40), on: !!(o && o.on === true) }),
  fsList: (p) => ipcRenderer.invoke('tf-fs-list', String(p || '')),   /* 1.9.3 (v742) — مجلّد الجرافيك: ملفّاته بمعايناتها */
  dragOut: (p) => ipcRenderer.send('tf-drag-out', String(p || '')),     /* 1.9.3 — السحب إلى Avid: يُنادى من dragstart نفسه */
  cred: (o) => ipcRenderer.invoke('tf-cred', { op: String((o && o.op) || ''), u: String((o && o.u) || '').slice(0, 64), p: String((o && o.p) || '').slice(0, 256) }),   /* 1.9.2 (v735) — تذكّر الدخول مشفّراً بمفتاح النظام */
  /* 1.9.6 (v752) — جسر iNews على هذا الجهاز: الإعداد (كلمةٌ فارغة تُبقي المحفوظة) · الحالة (بلا كلمة المرور أبداً) · اختبار الاتصال · الإيقاف */
  inewsSet: (o) => ipcRenderer.invoke('tf-inews-set', inewsArg(o)),
  inewsState: () => ipcRenderer.invoke('tf-inews-state'),
  inewsLead: (on) => ipcRenderer.invoke('tf-inews-lead', { lead: on !== false }),   /* 1.9.38 (v2431) — من يقرأ للفريق ومن يبقى احتياطيا */
  inewsTest: (o) => ipcRenderer.invoke('tf-inews-test', inewsArg(o)),
  inewsStop: () => ipcRenderer.invoke('tf-inews-stop'),
  inewsDiscover: (o) => ipcRenderer.invoke('tf-inews-discover', inewsArg(o)),   /* 1.9.23 (v1793) — اكتشف النشرات */
  inewsDemo: (o) => ipcRenderer.invoke('tf-inews-demo', Object.assign(inewsArg({ queues: o && o.queues }), { on: !!(o && o.on === true) })),   /* 1.9.24 (v1800) — تدريب بلا iNews · 1.9.32 (v2255) — بنشراته، بجانب الجسر الحقيقيّ */
  inewsCheck: (o) => ipcRenderer.invoke('tf-inews-check', inewsArg(o)),   /* 1.9.24 (v1800) — فحصٌ شامل */
  /* 1.9.28 (v2150) — حساب iNews للمحرّر على هذا الجهاز: الحالة (بلا كلمة المرور أبداً) · الدخول وحفظه · المسح · القراءة بحسابه */
  inewsMe: (o) => ipcRenderer.invoke('tf-inews-me', Object.assign({ op: String((o && o.op) || '').slice(0, 8), acct: String((o && o.acct) || '').slice(0, 64), remember: !!(o && o.remember === true) },
    (o && o.forget === true) ? { forget: true } : {}, (o && o.user !== undefined) ? { user: String(o.user || '').slice(0, 80) } : {}, (o && o.password !== undefined) ? { password: String(o.password || '').slice(0, 160) } : {},
    inewsArg({ hosts: o && o.hosts, queues: o && o.queues, matField: o && o.matField, body: o && o.body }))),   /* 1.9.35 (v2351) — start · stop: القراءة بحساب المحرّر ما دام البرنامج مفتوحاً */
  /* 1.9.28 (v2150) — whisper.cpp بضغطة: الحجم قبل التنزيل · التنزيل بالبصمة · الإلغاء · «جرّب التفريغ» */
  asrGet: (o) => ipcRenderer.invoke('tf-asr-get', { op: String((o && o.op) || '').slice(0, 8), what: (o && o.what) === 'bin' ? 'bin' : 'model', model: (o && o.model) === 'small' ? 'small' : 'base' }),
  /* 1.9.14 (v1018) — النسخ الاحتياطيّ اليوميّ إلى مجلّد الأدمن */
  backup: {
    pick: () => ipcRenderer.invoke('tf-backup-pick'),
    state: () => ipcRenderer.invoke('tf-backup-state'),
    auto: (on) => ipcRenderer.invoke('tf-backup-auto', on !== false),
    write: (o) => ipcRenderer.invoke('tf-backup-write', { name: String((o && o.name) || '').slice(0, 160), sha: String((o && o.sha) || '').slice(0, 64), bytes: o && o.bytes }),
    read: (n) => ipcRenderer.invoke('tf-backup-read', String(n || '').slice(0, 160)),
    prune: () => ipcRenderer.invoke('tf-backup-prune'),
    mirror: (op) => ipcRenderer.invoke('tf-backup-mirror', op === 'clear' ? 'clear' : 'pick'),   /* 1.9.17 — المجلّد الثاني */
    /* 1.9.26 (v1951) — نسخ الملفّات: ما نُزّل من قبل · ملفٌّ يُكتب ببصمته · نهاية الجولة */
    files: {
      state: () => ipcRenderer.invoke('tf-backup-files-state'),
      put: (o) => ipcRenderer.invoke('tf-backup-file-put', { bucket: String((o && o.bucket) || '').slice(0, 40), path: String((o && o.path) || '').slice(0, 400), sha: String((o && o.sha) || '').slice(0, 64), at: String((o && o.at) || '').slice(0, 40), bytes: o && o.bytes }),
      read: (o) => ipcRenderer.invoke('tf-backup-file-read', { bucket: String((o && o.bucket) || '').slice(0, 40), path: String((o && o.path) || '').slice(0, 400) }),   /* v1952 */
      done: (o) => ipcRenderer.invoke('tf-backup-files-done', { ok: !!(o && o.ok === true), err: String((o && o.err) || '').slice(0, 300) }),
    },
  },
  on: (ch, cb) => {
    if ((ch === 'tf-splash-login' || ch === 'tf-splash-lang') && typeof cb === 'function') { ipcRenderer.on(ch, (e, d) => cb(d)); return true; }   /* 1.9.10 — واللغة من شاشة البداية */   /* v936 — الدخول من شاشة البداية */
    if (ch === 'tf-inews-me-live' && typeof cb === 'function') { ipcRenderer.on(ch, (e, d) => cb(d)); return true; }   /* 1.9.35 (v2351) */
    if ((ch === 'tf-inews-rundown' || ch === 'tf-inews-step') && typeof cb === 'function') { ipcRenderer.on(ch, (e, d) => cb(d)); return true; }
    if (ch === 'tf-asr-get-progress' && typeof cb === 'function') { ipcRenderer.on(ch, (e, d) => cb(d)); return true; }   /* 1.9.28 (v2150) — تقدّم تنزيل whisper.cpp: قناةٌ باسمها   /* 1.9.6 (v752) — لقطة iNews: القناة التاسعة باسمها */
    if (!['tf-fs-arrived', 'tf-media-progress', 'tf-media-ready', 'tf-media-failed', 'tf-avid-progress', 'tf-update-state', 'tf-agent-file', 'tf-llm-pull', 'tf-mat', 'tf-idle', 'tf-ae'].includes(ch) || typeof cb !== 'function') return false;
    ipcRenderer.on(ch, (e, d) => cb(d));
    return true;
  },
});
/* تعيد { ok } أو { ok:false, error } — والبرنامج (requests.js) يقول النتيجة للمستخدم بلغته */
contextBridge.exposeInMainWorld('tfRevealPath', (p) => ipcRenderer.invoke('tf-open-path', String(p || ''), 'reveal'));   /* 1.9.25 (v1853) — الملفّ في مجلّده محدَّداً لا يُشغَّل */
contextBridge.exposeInMainWorld('tfOpenPath', (p) => ipcRenderer.invoke('tf-open-path', String(p || '')));
}
