// TakeFlow Tv - تصميم وتطوير محمد قندقلي
/* 1.9.33 (v2267) — جسر نافذة Avid، وهو أضيق من جسر التطبيق (preload.js): اسمان لا غير، ولا tfDesktop هنا.
     tfHost.call(اسم, بيانات)  يطلب من الكمبيوتر واحداً من أسماء CMD في avid-win.js
     tfHost.on(دالّة)           (اسم, بيانات) حال النافذة، وطلبٌ يُفتح، وتقدّم المعاينة */
const { contextBridge, ipcRenderer } = require('electron');
const MEDIA = ['tf-media-progress', 'tf-media-ready', 'tf-media-failed'];
contextBridge.exposeInMainWorld('tfHost', {
  call: (cmd, arg) => ipcRenderer.invoke('tf-host', String(cmd || '').slice(0, 12), arg && typeof arg === 'object' ? arg : null),
  on: (fn) => {
    if (typeof fn !== 'function') return false;
    ipcRenderer.on('tf-host-ev', (e, m) => fn(String((m && m.ev) || ''), m && m.data));
    MEDIA.forEach((ch) => ipcRenderer.on(ch, (e, d) => fn('media', d)));
    return true;
  },
});
