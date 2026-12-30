/* TakeFlow Tv - Mohammed Kundkly
   takeflow.jsx - v2263. What only After Effects can do for the panel: read the open comp, make or tie a comp, take its picture and its words, render it.
   ExtendScript is ES3, so nothing newer is written here, and the file stays plain ASCII: After Effects reads other letters wrong.
   Two of its own traps: a ? b : c ? d : e is read wrongly, and so is a || b && c. Every inner choice sits in its own brackets.
   It never saves, renames or deletes anything of the designer's: the only things it writes are one tag line in a comp's comment, a new comp on request,
   pictures in a "TakeFlow" folder on request, and one render queue item of its own that it takes away again. */
(function () {
  /* the tag line: [TF|request|paragraph|part|comp id|version|sent at|state]. The comp id is inside it because a copied comp carries the same comment but a new id */
  var TAG = /\[TF\|([0-9a-f-]{8,40})\|([^|\]]{1,60})\|(-?\d+)\|(\d+)\|(\d+)\|(\d+)\|([a-z]*)\]/i;
  var CMD = {};

  function esc(s) {
    var o = '', i, c, h;
    for (i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      if ((c === 34) || (c === 92)) { o += '\\' + s.charAt(i); }
      else if ((c < 32) || (c > 126)) { h = c.toString(16); while (h.length < 4) { h = '0' + h; } o += '\\u' + h; }
      else { o += s.charAt(i); }
    }
    return '"' + o + '"';
  }
  function out(v) {
    var k, a = [], i;
    if ((v === null) || (v === undefined)) { return 'null'; }
    if (typeof v === 'number') { return isFinite(v) ? String(v) : 'null'; }
    if (typeof v === 'boolean') { return v ? 'true' : 'false'; }
    if ((typeof v === 'string') || (v instanceof String)) { return esc(String(v)); }
    if (v instanceof Array) { for (i = 0; i < v.length; i++) { a.push(out(v[i])); } return '[' + a.join(',') + ']'; }
    for (k in v) { if (v.hasOwnProperty(k)) { a.push(esc(k) + ':' + out(v[k])); } }
    return '{' + a.join(',') + '}';
  }
  function fail(code) { var e = new Error(code); e.tf = code; throw e; }
  function named(s) { try { return decodeURI(String(s)); } catch (e) { return String(s); } }

  function comp(id) {
    var P = app.project, i, it; id = Number(id);
    if (!P) { fail('no_comp'); }
    for (i = 1; i <= P.numItems; i++) { it = P.item(i); if (it.id === id) { if (it instanceof CompItem) { return it; } break; } }
    return fail('no_comp');
  }
  function tagOf(c) {
    var m = TAG.exec(String(c.comment || ''));
    return m ? { r: m[1], p: m[2], k: Number(m[3]), c: Number(m[4]), v: Number(m[5]), at: Number(m[6]), s: m[7] } : null;
  }
  /* what the designer wrote in the comment stays as it is */
  function setTag(c, t) {
    var s = String(c.comment || '').replace(TAG, '').replace(/\s+$/, '');
    if (t) { s += (s ? '\n' : '') + '[TF|' + t.r + '|' + t.p + '|' + ((t.k === undefined || t.k === null) ? -1 : t.k) + '|' + c.id + '|' + (t.v || 0) + '|' + (t.at || 0) + '|' + (t.s || '') + ']'; }
    c.comment = s;
  }
  function brief(c) {
    var t = tagOf(c);
    return { id: c.id, n: String(c.name), w: c.width, h: c.height, fps: Math.round(c.frameRate * 1000) / 1000, d: Math.round(c.duration * 1000) / 1000, tag: t, cp: !!(t && (t.c !== c.id)) };
  }
  function grouped(name, f) { app.beginUndoGroup(name); try { return f(); } finally { app.endUndoGroup(); } }

  /* one short line that changes whenever the designer does anything: it is asked for every second, so it only reads */
  CMD.peek = function () {
    var P = app.project, a = P ? P.activeItem : null, c = (a && (a instanceof CompItem)) ? a : null;
    return [P ? (P.revision || P.numItems) : 0, c ? c.id : 0, c ? Math.round(c.time * 100) : 0, (P && P.file) ? named(P.file.name) : ''].join('|');
  };
  /* a.last: the comp seen open a moment ago. Clicking a picture in the Project panel does not close it */
  CMD.state = function (a) {
    var P = app.project, L = [], F = [], i, it, act, o = null, n, last = Number(a.last) || 0;
    if (!P) { return { proj: null, open: null, comps: L, pics: F }; }
    act = P.activeItem; if (act && (act instanceof CompItem)) { o = brief(act); }
    n = Math.min(P.numItems, 6000);
    for (i = 1; i <= n; i++) {
      it = P.item(i);
      if ((it instanceof FootageItem) && (F.length < 300) && it.file && it.parentFolder && (it.parentFolder.name === 'TakeFlow')) { F.push(named(it.file.name)); }
      if (!(it instanceof CompItem)) { continue; }
      if (!o && (it.id === last)) { o = brief(it); }
      if ((L.length < 200) && (String(it.comment || '').indexOf('[TF|') >= 0)) { L.push(brief(it)); }
    }
    return { proj: { n: P.file ? named(P.file.name) : '', p: P.file ? P.file.fsName : '', saved: !P.dirty }, open: o, comps: L, pics: F };
  };
  CMD.make = function (a) {
    return grouped('TakeFlow: new comp', function () {
      var c = app.project.items.addComp(String(a.n).substring(0, 180), Number(a.w), Number(a.h), 1, Number(a.d), Number(a.fps));
      setTag(c, a); c.openInViewer(); return brief(c);
    });
  };
  CMD.tie = function (a) { return grouped('TakeFlow: tie the comp', function () { var c = comp(a.id); setTag(c, a); return brief(c); }); };
  CMD.untie = function (a) { return grouped('TakeFlow: untie the comp', function () { var c = comp(a.id); setTag(c, null); return brief(c); }); };
  CMD.mark = function (a) { return grouped('TakeFlow: sent', function () { var c = comp(a.id), t = tagOf(c); if (t) { t.v = a.v; t.at = a.at; t.s = a.s; setTag(c, t); } return brief(c); }); };
  CMD.show = function (a) { var c = comp(a.id); c.openInViewer(); return brief(c); };

  /* every text the viewer will see, also inside comps placed in this one, and what is missing in it */
  function walk(c, S, deep) {
    var i, j, l, d, src, o, v;
    if (S.seen[c.id] || (deep > 6)) { return; } S.seen[c.id] = 1;
    for (i = 1; i <= c.numLayers; i++) {
      l = c.layer(i); if (!l.enabled || l.guideLayer) { continue; }
      try {
        if (l instanceof TextLayer) {
          d = l.property('ADBE Text Properties').property('ADBE Text Document');
          if (d.numKeys > 0) { for (j = 1; (j <= d.numKeys) && (j <= 40); j++) { word(d.keyValue(j), S); } } else { word(d.value, S); }
        } else {
          src = l.source;
          if (src instanceof CompItem) {
            o = l.property('ADBE Layer Overrides');   /* words typed on the placed comp itself (essential properties) */
            if (o) { for (j = 1; j <= o.numProperties; j++) { try { v = o.property(j).value; if (v && (v.text !== undefined)) { word(v, S); } } catch (e1) {} } }
            walk(src, S, deep + 1);
          } else if (src && src.footageMissing) { add(S.miss, named(src.name)); }
        }
      } catch (e) {}
    }
  }
  function add(L, x) { var i; for (i = 0; i < L.length; i++) { if (L[i] === x) { return; } } if (L.length < 40) { L.push(x); } }
  function word(doc, S) {
    var t = String(doc.text || '').replace(/[\r\n\u0003]+/g, ' ');
    if (t && (S.words.length < 300)) { S.words.push(t.substring(0, 1000)); }
    try { if (doc.fontObject && doc.fontObject.isSubstitute) { add(S.fonts, String(doc.font)); } } catch (e) {}
  }
  CMD.look = function (a) {
    var c = comp(a.id), S = { seen: {}, words: [], miss: [], fonts: [] }, b = brief(c);
    walk(c, S, 0); b.words = S.words; b.miss = S.miss; b.fonts = S.fonts; b.layers = c.numLayers; b.ws = c.workAreaStart; b.wd = c.workAreaDuration; b.t = c.time; return b;
  };
  /* After Effects writes the picture on its own time: the panel waits for the file */
  CMD.shot = function (a) { var c = comp(a.id), t = Math.max(0, Math.min(Number(a.t) || 0, Math.max(0, c.duration - c.frameDuration))); c.saveFrameToPng(t, new File(a.file)); return { t: t }; };

  var KINDS = [[/quicktime/i, 'mov'], [/h\.?26/i, 'mp4'], [/png/i, 'png'], [/mxf/i, 'mxf'], [/avi/i, 'avi'], [/tiff/i, 'tif'], [/targa/i, 'tga'], [/openexr/i, 'exr'], [/jpe?g/i, 'jpg']];
  function kindOf(om) {
    var f = '', n = '', m, x = '', i;
    try { f = String(om.getSetting('Format')); } catch (e) {}
    try { n = om.file ? named(om.file.name) : ''; } catch (e2) {}
    for (i = 0; (i < KINDS.length) && !x; i++) { if (KINDS[i][0].test(f)) { x = KINDS[i][1]; } }
    if (!x) { m = /\.(mov|mp4|mxf|avi|png|tif|tga|exr|jpg)$/i.exec(n); if (m) { x = m[1].toLowerCase(); } }
    return { x: x, q: (/sequence/i.test(f) || /\[#+\]/.test(n) || /^(png|tif|tga|exr|jpg)$/.test(x)) };
  }
  /* the output templates of this computer and what each one writes. The queue item made for asking is taken away */
  CMD.outs = function (a) {
    var c = comp(a.id); if (app.project.renderQueue.rendering) { fail('busy'); }
    var q = app.project.renderQueue.items.add(c), L = [], om, T, i, k;
    try {
      om = q.outputModule(1); T = om.templates;
      for (i = 0; (i < T.length) && (L.length < 80); i++) { if (/^_HIDDEN/.test(T[i])) { continue; } try { om.applyTemplate(T[i]); k = kindOf(om); if (k.x) { L.push({ n: String(T[i]), x: k.x, q: k.q }); } } catch (e) {} }
    } finally { q.remove(); }
    return L;
  };
  /* one render, only ours: what else waits in the queue is switched off and comes back as it was. After Effects is busy until it ends */
  CMD.render = function (a) {
    var c = comp(a.id), rq = app.project.renderQueue, held = [], i, q = null, om, r = { st: 'failed', err: '' }, S, x;
    if (rq.rendering) { fail('busy'); }
    for (i = 1; i <= rq.numItems; i++) { x = rq.item(i); if (x.status === RQItemStatus.QUEUED) { x.render = false; held.push(x); } }
    try {
      q = rq.items.add(c);
      for (i = 0; i < q.templates.length; i++) { if (q.templates[i] === 'Best Settings') { q.applyTemplate('Best Settings'); break; } }
      q.timeSpanStart = a.wa ? c.workAreaStart : 0; q.timeSpanDuration = a.wa ? c.workAreaDuration : c.duration;
      om = q.outputModule(1); om.applyTemplate(String(a.tpl)); om.file = new File(a.file); r.file = om.file.fsName; r.d = q.timeSpanDuration;
      try { app.beginSuppressDialogs(); } catch (e1) {}
      try { rq.render(); } finally { try { app.endSuppressDialogs(false); } catch (e2) {} }
      S = q.status; r.st = (S === RQItemStatus.DONE) ? 'done' : ((S === RQItemStatus.USER_STOPPED) ? 'stopped' : 'failed');
      try { r.err = String(rq.lastError || '').substring(0, 300); } catch (e3) {}
      r.sec = q.elapsedSeconds || 0;
    } catch (e) { r.st = 'failed'; r.err = String(e.message || e).substring(0, 300); }
    finally {
      try { if (q) { q.remove(); } } catch (e4) {}
      for (i = 0; i < held.length; i++) { try { held[i].render = true; } catch (e5) {} }
    }
    return r;
  };
  /* a picture of the editor's goes into a TakeFlow folder in the project, once */
  CMD.pic = function (a) {
    return grouped('TakeFlow: picture', function () {
      var P = app.project, i, it, dir = null, f = new File(a.file), io;
      if (!f.exists) { fail('no_file'); }
      for (i = 1; i <= P.numItems; i++) { it = P.item(i); if ((it instanceof FolderItem) && (it.name === 'TakeFlow') && (it.parentFolder === P.rootFolder)) { dir = it; } else if ((it instanceof FootageItem) && it.file && (it.file.fsName === f.fsName)) { return { id: it.id, had: true }; } }
      io = new ImportOptions(f); it = P.importFile(io); if (a.n) { it.name = String(a.n).substring(0, 120); }
      if (!dir) { dir = P.items.addFolder('TakeFlow'); } it.parentFolder = dir; return { id: it.id, had: false };
    });
  };
  CMD.info = function () { return { ver: String(app.version), name: String(app.buildName || '') }; };

  $.global.TakeFlowAE = {
    /* what tools.jsx builds on: the same answer shape, the same undo step, the same way to find a comp */
    lib: { out: out, esc: esc, fail: fail, comp: comp, grouped: grouped, named: named },
    run: function (cmd, arg) {
      try { if (!CMD.hasOwnProperty(cmd)) { fail('no_cmd'); } return '{"ok":true,"data":' + out(CMD[cmd](arg || {})) + '}'; }
      catch (e) { return '{"ok":false,"error":' + esc(e.tf || 'ae') + ',"why":' + esc(String(e.message || e).substring(0, 300)) + ',"line":' + (Number(e.line) || 0) + '}'; }
    }
  };
}());
