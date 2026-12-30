/* TakeFlow Tv - Mohammed Kundkly
   tools.jsx - v2416. The designer's tools: each one does one thing on the open comp, inside one undo step, so Ctrl+Z takes it all back.
   ExtendScript is ES3 and the file stays plain ASCII. Every inner choice sits in its own brackets (ExtendScript reads them wrong otherwise).
   Nothing here renders or closes anything. The one save is New Version: a new file, never over an old one.
   The one removal is our own safe-areas guide layer, found by the mark we wrote on it. */
(function () {
  var K = $.global.TakeFlowAE.lib, T = {}, SAFE = 'TF-SAFE';
  var TR = 'ADBE Transform Group', AP = 'ADBE Anchor Point', PS = 'ADBE Position', SC = 'ADBE Scale', RZ = 'ADBE Rotate Z', OP = 'ADBE Opacity';

  function fail(code) { K.fail(code); }
  function tp(l, n) { var g = l.property(TR); return g ? g.property(n) : null; }
  function flat(l) { return !!(tp(l, AP) && tp(l, SC)); }
  function byIndex(x, y) { return x.index - y.index; }
  function sel(c, n) {
    var L = [], s = c.selectedLayers, i;
    for (i = 0; i < s.length; i++) { L.push(s[i]); }
    if (!L.length) { fail('no_layer'); }
    if (L.length < (n || 1)) { fail('need2'); }
    L.sort(byIndex); return L;
  }
  function moved(c, n, f) { var L = sel(c, n), i, done = 0; for (i = 0; i < L.length; i++) { if (f(L[i], i, L) !== false) { done++; } } return { n: done, of: L.length }; }

  /* every key, or the value when nothing is animated */
  function shift(p, f) { var i; if (p.numKeys > 0) { for (i = 1; i <= p.numKeys; i++) { p.setValueAtKey(i, f(p.keyValue(i))); } } else { p.setValue(f(p.value)); } }
  function at(p, t) { return p.valueAtTime(t, false); }
  function posAt(l, t) { var p = tp(l, PS); if (p.dimensionsSeparated) { return [at(tp(l, 'ADBE Position_0'), t), at(tp(l, 'ADBE Position_1'), t)]; } return at(p, t); }
  function movePos(l, dx, dy) {
    var p = tp(l, PS);
    if (p.dimensionsSeparated) { shift(tp(l, 'ADBE Position_0'), function (v) { return v + dx; }); shift(tp(l, 'ADBE Position_1'), function (v) { return v + dy; }); return; }
    shift(p, function (v) { var o = [v[0] + dx, v[1] + dy]; if (v.length > 2) { o.push(v[2]); } return o; });
  }
  /* 2D matrices: [a b c d e f] maps (x, y) to (a x + c y + e, b x + d y + f) */
  function mat(l, t) {
    var a = at(tp(l, AP), t), p = posAt(l, t), s = at(tp(l, SC), t), r = (tp(l, RZ) ? at(tp(l, RZ), t) : 0) * Math.PI / 180, c = Math.cos(r), n = Math.sin(r), sx = s[0] / 100, sy = s[1] / 100;
    var m = [c * sx, n * sx, -n * sy, c * sy, 0, 0]; m[4] = p[0] - ((m[0] * a[0]) + (m[2] * a[1])); m[5] = p[1] - ((m[1] * a[0]) + (m[3] * a[1])); return m;
  }
  function mul(A, B) { return [(A[0] * B[0]) + (A[2] * B[1]), (A[1] * B[0]) + (A[3] * B[1]), (A[0] * B[2]) + (A[2] * B[3]), (A[1] * B[2]) + (A[3] * B[3]), (A[0] * B[4]) + (A[2] * B[5]) + A[4], (A[1] * B[4]) + (A[3] * B[5]) + A[5]]; }
  function world(l, t) { var m = mat(l, t), p = l.parent, k = 0; while (p && (k < 30)) { m = mul(mat(p, t), m); p = p.parent; k++; } return m; }
  function pt(m, x, y) { return [(m[0] * x) + (m[2] * y) + m[4], (m[1] * x) + (m[3] * y) + m[5]]; }
  function box(l, t) {
    var r = l.sourceRectAtTime(t, false), m = world(l, t), P = [pt(m, r.left, r.top), pt(m, r.left + r.width, r.top), pt(m, r.left, r.top + r.height), pt(m, r.left + r.width, r.top + r.height)], i;
    var b = { l: P[0][0], t: P[0][1], r: P[0][0], b: P[0][1] };
    for (i = 1; i < 4; i++) { b.l = Math.min(b.l, P[i][0]); b.t = Math.min(b.t, P[i][1]); b.r = Math.max(b.r, P[i][0]); b.b = Math.max(b.b, P[i][1]); }
    return b;
  }
  /* a move measured on the screen becomes a move in the layer's own parent */
  function moveBy(c, l, dx, dy) {
    if (l.parent) { var m = world(l.parent, c.time), det = (m[0] * m[3]) - (m[2] * m[1]); if (!det) { return false; } movePos(l, ((m[3] * dx) - (m[2] * dy)) / det, ((m[0] * dy) - (m[1] * dx)) / det); return true; }
    movePos(l, dx, dy); return true;
  }
  function unite(B) { var u = { l: B[0].l, t: B[0].t, r: B[0].r, b: B[0].b }, i; for (i = 1; i < B.length; i++) { u.l = Math.min(u.l, B[i].l); u.t = Math.min(u.t, B[i].t); u.r = Math.max(u.r, B[i].r); u.b = Math.max(u.b, B[i].b); } return u; }

  function ease(p, k, mode) {
    var n = p.keyInTemporalEase(k).length, e = [], i;
    for (i = 0; i < n; i++) { e.push(new KeyframeEase(0, 33.333333)); }
    if (mode === 'in') { p.setTemporalEaseAtKey(k, e, p.keyOutTemporalEase(k)); return; }
    if (mode === 'out') { p.setTemporalEaseAtKey(k, p.keyInTemporalEase(k), e); return; }
    p.setTemporalEaseAtKey(k, e, e);
  }
  function easeAll(p) { var i; for (i = 1; i <= p.numKeys; i++) { try { ease(p, i, 'both'); } catch (e) {} } }
  /* two or three keys on a property that has none: a designer's own animation is never written over */
  function anim(p, times, vals) { var i; if (!p || (p.numKeys > 0)) { return false; } for (i = 0; i < times.length; i++) { p.setValueAtTime(times[i], vals[i]); } easeAll(p); return true; }
  function scaled(v, k) { var o = [v[0] * k, v[1] * k]; if (v.length > 2) { o.push(v[2]); } return o; }

  /* == layers beside the anchor == */
  T.anchor = function (c, a) {
    return moved(c, 1, function (l) {
      if (!flat(l) || !l.sourceRectAtTime) { return false; }
      var t = c.time, r = l.sourceRectAtTime(t, false), A = tp(l, AP), was = at(A, t), nx = r.left + (r.width * a.x), ny = r.top + (r.height * a.y), s = at(tp(l, SC), t), g = (tp(l, RZ) ? at(tp(l, RZ), t) : 0) * Math.PI / 180;
      var dx = (nx - was[0]) * s[0] / 100, dy = (ny - was[1]) * s[1] / 100, mx = (Math.cos(g) * dx) - (Math.sin(g) * dy), my = (Math.sin(g) * dx) + (Math.cos(g) * dy);
      shift(A, function (v) { var o = [v[0] + (nx - was[0]), v[1] + (ny - was[1])]; if (v.length > 2) { o.push(v[2]); } return o; });
      movePos(l, mx, my); return true;
    });
  };
  function fade(c, inside) {
    var d = 10 * c.frameDuration;
    return moved(c, 1, function (l) {
      var p = tp(l, OP); if (!p) { return false; }
      if (inside) { var cur = at(p, l.inPoint + d); return anim(p, [l.inPoint, l.inPoint + d], [0, cur]); }
      var end = l.outPoint - c.frameDuration, was = at(p, end - d); return anim(p, [end - d, end], [was, 0]);
    });
  }
  T.fadein = function (c) { return fade(c, true); };
  T.fadeout = function (c) { return fade(c, false); };
  T.popin = function (c) {
    var f = c.frameDuration;
    return moved(c, 1, function (l) { var p = tp(l, SC); if (!p) { return false; } var cur = at(p, l.inPoint + (12 * f)), z = scaled(cur, 0); if (z.length > 2) { z[2] = cur[2]; } return anim(p, [l.inPoint, l.inPoint + (8 * f), l.inPoint + (12 * f)], [z, scaled(cur, 1.06), cur]); });
  };
  T.rise = function (c) {
    var f = c.frameDuration, down = c.height * 0.055;
    return moved(c, 1, function (l) {
      var p = tp(l, PS), t1 = l.inPoint + (12 * f); if (!p) { return false; }
      var ok = false;
      if (p.dimensionsSeparated) { var y = tp(l, 'ADBE Position_1'), v = at(y, t1); ok = anim(y, [l.inPoint, t1], [v + down, v]); }
      else { var cur = at(p, t1), from = [cur[0], cur[1] + down]; if (cur.length > 2) { from.push(cur[2]); } ok = anim(p, [l.inPoint, t1], [from, cur]); }
      if (ok) { var o = tp(l, OP); if (o) { var was = at(o, t1); anim(o, [l.inPoint, t1], [0, was]); } }
      return ok;
    });
  };
  function wipe(c, angle) {
    var f = c.frameDuration;
    return moved(c, 1, function (l) {
      var fx = l.property('ADBE Effect Parade'); if (!fx) { return false; }
      var e = fx.addProperty('ADBE Linear Wipe'); e.property('ADBE Linear Wipe-0002').setValue(angle);
      return anim(e.property('ADBE Linear Wipe-0001'), [l.inPoint, l.inPoint + (12 * f)], [100, 0]);
    });
  }
  T.wipe = function (c) { return wipe(c, 90); };
  T.wipel = function (c) { return wipe(c, -90); };
  /* trimming keeps the other end where it was, whatever setting a point does by itself */
  T.trimin = function (c) { var t = c.time; return moved(c, 1, function (l) { var end = l.outPoint; if (t >= end) { return false; } l.inPoint = t; l.outPoint = end; return true; }); };
  T.trimout = function (c) { var t = c.time; return moved(c, 1, function (l) { if (t <= l.inPoint) { return false; } l.outPoint = t; return true; }); };
  T.move = function (c) { var t = c.time; return moved(c, 1, function (l) { l.startTime = l.startTime + (t - l.inPoint); return true; }); };
  T.split = function (c) {
    var t = c.time;
    return moved(c, 1, function (l) {
      if ((t <= l.inPoint) || (t >= l.outPoint)) { return false; }
      var end = l.outPoint, d = l.duplicate(); l.outPoint = t; d.inPoint = t; d.outPoint = end; return true;
    });
  };
  T.full = function (c) { return moved(c, 1, function (l) { l.inPoint = 0; l.outPoint = c.duration; return true; }); };
  T.dupl = function (c) { return moved(c, 1, function (l) { l.duplicate(); return true; }); };
  T.unparent = function (c) { return moved(c, 1, function (l) { if (!l.parent) { return false; } l.parent = null; return true; }); };
  T.reset = function (c) {
    return moved(c, 1, function (l) {
      var p = tp(l, PS), s = tp(l, SC), r = tp(l, RZ), o = tp(l, OP), up = l.parent, mid = up ? at(tp(up, AP), c.time) : [c.width / 2, c.height / 2], done = false;
      if (p && !p.dimensionsSeparated && !p.numKeys) { var v = p.value, q = [mid[0], mid[1]]; if (v.length > 2) { q.push(v[2]); } p.setValue(q); done = true; }
      if (s && !s.numKeys) { s.setValue((s.value.length > 2) ? [100, 100, 100] : [100, 100]); done = true; }
      if (r && !r.numKeys) { r.setValue(0); done = true; }
      if (o && !o.numKeys) { o.setValue(100); done = true; }
      return done;
    });
  };
  T.flip = function (c) { return moved(c, 1, function (l) { var s = tp(l, SC); if (!s) { return false; } shift(s, function (v) { var o = [-v[0], v[1]]; if (v.length > 2) { o.push(v[2]); } return o; }); return true; }); };
  T.mblur = function (c) {
    var L = sel(c, 1), i, on = false;
    for (i = 0; i < L.length; i++) { if (!L[i].motionBlur) { on = true; } }
    for (i = 0; i < L.length; i++) { L[i].motionBlur = on; }
    if (on) { c.motionBlur = true; }
    return { n: L.length, of: L.length, on: on };
  };
  T.shadow = function (c) {
    return moved(c, 1, function (l) {
      var fx = l.property('ADBE Effect Parade'); if (!fx) { return false; }
      var e = fx.addProperty('ADBE Drop Shadow'); e.property('ADBE Drop Shadow-0004').setValue(8); e.property('ADBE Drop Shadow-0005').setValue(20); return true;
    });
  };
  T.matte = function (c) {
    return moved(c, 1, function (l) {
      if (l.index < 2) { return false; }
      var up = c.layer(l.index - 1);
      if (l.setTrackMatte) { l.setTrackMatte(up, TrackMatteType.ALPHA); } else { l.trackMatteType = TrackMatteType.ALPHA; }
      return true;
    });
  };

  /* == add to the comp == */
  function solidOf(c, rgb, name) { return c.layers.addSolid(rgb, name, c.width, c.height, c.pixelAspect || 1, c.duration); }
  T.solid = function (c) { solidOf(c, [0.5, 0.5, 0.5], 'Solid'); return { n: 1 }; };
  T.nul = function (c) { c.layers.addNull(c.duration); return { n: 1 }; };
  T.adj = function (c) { var s = solidOf(c, [1, 1, 1], 'Adjustment'); s.adjustmentLayer = true; return { n: 1 }; };
  T.txt = function (c) { c.layers.addText('Text'); return { n: 1 }; };
  function rectIn(s, name, size, rgb) {
    var g = s.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); g.name = name;
    g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Rect'); g.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Fill');
    var v = g.property('ADBE Vectors Group'), r = v.property('ADBE Vector Shape - Rect');
    r.property('ADBE Vector Rect Size').setValue(size); v.property('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(rgb);
    return g;
  }
  T.shape = function (c) { var s = c.layers.addShape(); rectIn(s, 'Box', [Math.round(c.width * 0.4), Math.round(c.height * 0.15)], [0.1, 0.13, 0.2]); return { n: 1 }; };
  T.parent = function (c) {
    var L = sel(c, 1), B = [], i, t = c.time;
    for (i = 0; i < L.length; i++) { if (L[i].sourceRectAtTime) { B.push(box(L[i], t)); } }
    if (!B.length) { fail('no_layer'); }
    var u = unite(B), nul = c.layers.addNull(c.duration), done = 0;
    tp(nul, PS).setValue([(u.l + u.r) / 2, (u.t + u.b) / 2]);
    for (i = 0; i < L.length; i++) { if (!L[i].parent) { L[i].parent = nul; done++; } }
    nul.moveBefore(L[0]);
    return { n: done, of: L.length };
  };
  T.pre = function (c) {
    var L = sel(c, 1), I = [], i;
    for (i = 0; i < L.length; i++) { I.push(L[i].index); }
    c.layers.precompose(I, String(L[0].name).substring(0, 100) + ' pre', true);
    return { n: I.length };
  };

  /* == arrange == */
  T.center = function (c) { return moved(c, 1, function (l) { if (!flat(l)) { return false; } var b = box(l, c.time); return moveBy(c, l, (c.width / 2) - ((b.l + b.r) / 2), (c.height / 2) - ((b.t + b.b) / 2)); }); };
  function cover(c, big) {
    return moved(c, 1, function (l) {
      if (!flat(l)) { return false; }
      var b = box(l, c.time), w = b.r - b.l, h = b.b - b.t; if (!((w > 0) && (h > 0))) { return false; }
      var k = big ? Math.max(c.width / w, c.height / h) : Math.min(c.width / w, c.height / h);
      shift(tp(l, SC), function (v) { return scaled(v, k); });
      b = box(l, c.time); return moveBy(c, l, (c.width / 2) - ((b.l + b.r) / 2), (c.height / 2) - ((b.t + b.b) / 2));
    });
  }
  T.fit = function (c) { return cover(c, false); };
  T.fill = function (c) { return cover(c, true); };
  T.align = function (c, a) {
    var L = sel(c, (a.to === 'sel') ? 2 : 1), B = [], i, done = 0, t = c.time, b, dx, dy;
    for (i = 0; i < L.length; i++) { if (!flat(L[i])) { fail('no_layer'); } B.push(box(L[i], t)); }
    var R = (a.to === 'sel') ? unite(B) : { l: 0, t: 0, r: c.width, b: c.height };
    for (i = 0; i < L.length; i++) {
      b = B[i]; dx = 0; dy = 0;
      if (a.at === 'l') { dx = R.l - b.l; }
      else if (a.at === 'ch') { dx = ((R.l + R.r) / 2) - ((b.l + b.r) / 2); }
      else if (a.at === 'r') { dx = R.r - b.r; }
      else if (a.at === 't') { dy = R.t - b.t; }
      else if (a.at === 'cv') { dy = ((R.t + R.b) / 2) - ((b.t + b.b) / 2); }
      else if (a.at === 'b') { dy = R.b - b.b; }
      if (moveBy(c, L[i], dx, dy)) { done++; }
    }
    return { n: done, of: L.length };
  };
  T.stagger = function (c, a) {
    var L = sel(c, 2), step = Math.max(1, Math.min(600, Math.round(Number(a.f) || 3))) * c.frameDuration, first = L[0].inPoint, i;
    for (i = 1; i < L.length; i++) { if (L[i].inPoint < first) { first = L[i].inPoint; } }
    for (i = 0; i < L.length; i++) { L[i].startTime = L[i].startTime + ((first + (i * step)) - L[i].inPoint); }
    return { n: L.length };
  };
  T.seq = function (c) {
    var L = sel(c, 2), i;
    for (i = 1; i < L.length; i++) { L[i].startTime = L[i].startTime + (L[i - 1].outPoint - L[i].inPoint); }
    return { n: L.length };
  };
  T.ease = function (c, a) {
    var P = c.selectedProperties, i, j, k, done = 0;
    for (i = 0; i < P.length; i++) {
      k = P[i].selectedKeys; if (!k) { continue; }
      for (j = 0; j < k.length; j++) { try { ease(P[i], k[j], a.m); done++; } catch (e) {} }
    }
    if (!done) { fail('no_keys'); }
    return { n: done };
  };

  /* == text == */
  function arabic(s) { var i, c; for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); if ((c >= 1536) && (c <= 1919)) { return true; } } return false; }
  function latinDigits(s) {
    var o = '', i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      if ((c >= 1632) && (c <= 1641)) { o += String(c - 1632); }
      else if ((c >= 1776) && (c <= 1785)) { o += String(c - 1776); }
      else { o += s.charAt(i); }
    }
    return o;
  }
  function words(c, text, size, x, y, right) {
    var l = c.layers.addText(text), p = l.property('ADBE Text Properties').property('ADBE Text Document'), d = p.value;
    d.fontSize = size; d.applyFill = true; d.fillColor = [1, 1, 1];
    d.justification = right ? ParagraphJustification.RIGHT_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY;
    p.setValue(d); tp(l, PS).setValue([x, y]); return l;
  }
  function side(c, s) { var r = arabic(s); return { right: r, x: r ? Math.round(c.width * 0.9) : Math.round(c.width * 0.1) }; }
  T.points = function (c, a) {
    var L = a.lines || [], i, s, y = c.height * 0.3, gap = c.height * 0.085, n = 0, made = [];
    for (i = 0; (i < L.length) && (i < 20); i++) {
      s = String(L[i]).substring(0, 500); if (!s) { continue; }
      var w = side(c, s), l = words(c, s, Math.round(c.height * 0.045), w.x, Math.round(y + (n * gap)), w.right); l.name = 'Point ' + (n + 1); made.push(l); n++;
    }
    if (!n) { fail('no_text'); }
    return { n: n };
  };
  function free(c, name) { var i, k = 1, n = name, used = true; while (used && (k < 200)) { used = false; for (i = 1; i <= c.numLayers; i++) { if (c.layer(i).name === n) { used = true; } } if (used) { k++; n = name + ' ' + k; } } return n; }
  function quoted(s) { return '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; }
  T.strap = function (c, a) {
    var name = String(a.name || '').substring(0, 120), title = String(a.title || '').substring(0, 160); if (!name) { fail('no_text'); }
    var w = side(c, name), big = words(c, name, Math.round(c.height * 0.048), w.x, Math.round(c.height * 0.8), w.right); big.name = free(c, 'Strap Name');
    var small = title ? words(c, title, Math.round(c.height * 0.03), w.x, Math.round(c.height * 0.855), w.right) : null; if (small) { small.name = free(c, 'Strap Title'); }
    var s = c.layers.addShape(); s.name = free(c, 'Strap Box'); tp(s, PS).setValue([0, 0]);
    var g = rectIn(s, 'Box', [100, 100], [0.06, 0.09, 0.16]), v = g.property('ADBE Vectors Group'), r = v.property('ADBE Vector Shape - Rect'), pad = Math.round(c.height * 0.022);
    var head = 'var A = thisComp.layer(' + quoted(big.name) + '), B = thisComp.layer(' + quoted(small ? small.name : big.name) + '), a = A.sourceRectAtTime(time, false), b = B.sourceRectAtTime(time, false), p = ' + pad + ';\n'
      + 'var a0 = A.toComp([a.left, a.top]), a1 = A.toComp([a.left + a.width, a.top + a.height]), b0 = B.toComp([b.left, b.top]), b1 = B.toComp([b.left + b.width, b.top + b.height]);\n'
      + 'var l = Math.min(a0[0], b0[0]) - p * 1.6, r = Math.max(a1[0], b1[0]) + p * 1.6, t = Math.min(a0[1], b0[1]) - p, u = Math.max(a1[1], b1[1]) + p;\n';
    r.property('ADBE Vector Rect Size').expression = head + '[r - l, u - t];';
    r.property('ADBE Vector Rect Position').expression = head + '[(l + r) / 2, (t + u) / 2];';
    s.moveAfter(big);   /* the box sits under both words */
    return { n: small ? 3 : 2 };
  };
  T.count = function (c, a) {
    var to = Math.round(Number(a.to)), d = Number(a.s) || 2; if (!isFinite(to)) { fail('no_text'); }
    d = Math.max(0.2, Math.min(60, d));
    var l = words(c, '0', Math.round(c.height * 0.09), Math.round(c.width / 2), Math.round(c.height / 2), false), p = l.property('ADBE Text Properties').property('ADBE Text Document'), doc = p.value;
    doc.justification = ParagraphJustification.CENTER_JUSTIFY; p.setValue(doc); l.name = free(c, 'Counter');
    p.expression = 'var v = Math.round(linear(time, inPoint, inPoint + ' + d + ', 0, ' + to + '));\n'
      + 'var s = String(Math.abs(v)), o = "";\nwhile (s.length > 3) { o = "," + s.substr(s.length - 3) + o; s = s.substr(0, s.length - 3); }\n(v < 0 ? "-" : "") + s + o';
    return { n: 1 };
  };
  function texts(L, f) {
    var i, k, p, d, done = 0, hit;
    for (i = 0; i < L.length; i++) {
      if (!(L[i] instanceof TextLayer)) { continue; }
      p = L[i].property('ADBE Text Properties').property('ADBE Text Document'); hit = false;
      var was = L[i].locked; if (was) { L[i].locked = false; }
      if (p.numKeys > 0) { for (k = 1; k <= p.numKeys; k++) { d = p.keyValue(k); if (f(d)) { p.setValueAtKey(k, d); hit = true; } } }
      else { d = p.value; if (f(d)) { p.setValue(d); hit = true; } }
      if (was) { L[i].locked = true; }
      if (hit) { done++; }
    }
    return done;
  }
  T.repl = function (c, a) {
    var find = String(a.find || ''), to = String(a.to || ''), L = [], i; if (!find) { fail('no_text'); }
    for (i = 1; i <= c.numLayers; i++) { L.push(c.layer(i)); }
    var n = texts(L, function (d) { var t = String(d.text); if (t.indexOf(find) < 0) { return false; } d.text = t.split(find).join(to); return true; });
    if (!n) { fail('no_match'); }
    return { n: n };
  };
  T.rtl = function (c) {
    var full = typeof ParagraphDirection !== 'undefined';
    var n = texts(sel(c, 1), function (d) {
      d.text = latinDigits(String(d.text));
      try { d.justification = ParagraphJustification.RIGHT_JUSTIFY; } catch (e) {}
      if (full) { try { d.direction = ParagraphDirection.DIRECTION_RIGHT_TO_LEFT; } catch (e2) {} }
      return true;
    });
    if (!n) { fail('no_text'); }
    return { n: n, dir: full };
  };

  /* == comp and project == */
  T.rename = function (c, a) {
    var pat = String(a.p || '').substring(0, 120), L = sel(c, 1), i, m = /#+/.exec(pat), num; if (!pat) { fail('no_text'); }
    for (i = 0; i < L.length; i++) {
      num = String(i + 1);
      if (m) { while (num.length < m[0].length) { num = '0' + num; } L[i].name = pat.replace(m[0], num); }
      else { L[i].name = (L.length > 1) ? (pat + ' ' + num) : pat; }
    }
    return { n: L.length };
  };
  function guideBox(s, name, w, h, x, y) {
    var g = s.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); g.name = name;
    g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Rect'); g.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Stroke');
    var v = g.property('ADBE Vectors Group'), r = v.property('ADBE Vector Shape - Rect'), k = v.property('ADBE Vector Graphic - Stroke');
    r.property('ADBE Vector Rect Size').setValue([w, h]); r.property('ADBE Vector Rect Position').setValue([x, y]);
    k.property('ADBE Vector Stroke Color').setValue([0.2, 0.8, 1]); k.property('ADBE Vector Stroke Width').setValue(2);
  }
  T.safe = function (c, a) {
    var i, l, gone = 0;
    for (i = c.numLayers; i >= 1; i--) { l = c.layer(i); if (l.comment === SAFE) { l.locked = false; l.remove(); gone++; } }
    if (a.m === 'off') { return { n: gone }; }
    var s = c.layers.addShape(), W = c.width, H = c.height; s.name = 'TakeFlow Safe Areas'; s.comment = SAFE;
    if (a.m === 'social') { guideBox(s, 'Reels and Stories', W * 0.88, H * 0.66, 0, H * -0.03); }
    else { guideBox(s, 'Action Safe', W * 0.93, H * 0.93, 0, 0); guideBox(s, 'Title Safe', W * 0.9, H * 0.9, 0, 0); }
    s.guideLayer = true; s.locked = true;
    return { n: 1 };
  };
  function eachTop(n, f) { var i, l, was; for (i = 1; i <= n.numLayers; i++) { l = n.layer(i); if (l.parent) { continue; } was = l.locked; if (was) { l.locked = false; } try { f(l); } catch (e) {} if (was) { l.locked = true; } } }
  T.social = function (c, a) {
    var want = a.sizes || [], base = Math.min(c.width, c.height), i, names = [], S = { '916': [base, Math.round(base * 16 / 9), '_9x16'], '11': [base, base, '_1x1'], '45': [base, Math.round(base * 5 / 4), '_4x5'] };
    for (i = 0; i < want.length; i++) {
      var z = S[String(want[i])]; if (!z) { continue; }
      var n = c.duplicate(), ow = c.width, oh = c.height, W = z[0], H = z[1], k = Math.max(W / ow, H / oh);
      n.name = String(c.name).substring(0, 100) + z[2]; n.width = W; n.height = H;
      eachTop(n, function (l) {
        var p = tp(l, PS); if (!p) { return; }
        movePos(l, (W - ow) / 2, (H - oh) / 2);
        if (l.source && (l.source.width === ow) && (l.source.height === oh) && tp(l, SC)) { shift(tp(l, SC), function (v) { return scaled(v, k); }); }
      });
      names.push(n.name);
    }
    if (!names.length) { fail('no_text'); }
    return { n: names.length, names: names };
  };
  function deep(c, map, depth) {
    var n = c.duplicate(), i, l, src, was; map[c.id] = n; n.name = String(c.name).substring(0, 120) + ' copy';
    if (depth > 8) { return n; }
    for (i = 1; i <= n.numLayers; i++) {
      l = n.layer(i); src = l.source;
      if (src && (src instanceof CompItem)) { was = l.locked; if (was) { l.locked = false; } l.replaceSource(map[src.id] || deep(src, map, depth + 1), false); if (was) { l.locked = true; } }
    }
    return n;
  }
  T.dup = function (c) { var map = {}, n = deep(c, map, 0), k, count = 0; for (k in map) { if (map.hasOwnProperty(k)) { count++; } } n.openInViewer(); return { n: count, name: String(n.name) }; };
  function folderAtRoot(P, name) { var i, it; for (i = 1; i <= P.numItems; i++) { it = P.item(i); if ((it instanceof FolderItem) && (it.name === name) && (it.parentFolder === P.rootFolder)) { return it; } } return P.items.addFolder(name); }
  function placeOf(it) {
    if (it instanceof CompItem) { return 'Comps'; }
    if ((typeof SolidSource !== 'undefined') && it.mainSource && (it.mainSource instanceof SolidSource)) { return 'Solids'; }
    if ((it.hasVideo === false) && it.hasAudio) { return 'Audio'; }
    if (it.mainSource && it.mainSource.isStill) { return 'Images'; }
    return 'Footage';
  }
  T.tidy = function () {
    var P = app.project, i, it, L = [], n = 0;
    for (i = 1; i <= P.numItems; i++) { it = P.item(i); if (!(it instanceof FolderItem) && (it.parentFolder === P.rootFolder)) { L.push(it); } }
    for (i = 0; i < L.length; i++) { L[i].parentFolder = folderAtRoot(P, placeOf(L[i])); n++; }
    return { n: n };
  };
  T.still = function (c, a) { c.saveFrameToPng(c.time, new File(a.file)); return { t: c.time, name: String(c.name) }; };
  /* a new file beside the old one: name_v2.aep, name_v3.aep. An existing file is never written over */
  T.ver = function () {
    var P = app.project; if (!P.file) { fail('not_saved'); }
    var name = K.named(P.file.name).replace(/\.aepx?$/i, ''), m = /^(.*)_v(\d+)$/i.exec(name), base = m ? m[1] : name, n = m ? Number(m[2]) : 1, f = null, i;
    for (i = 0; i < 500; i++) { n++; f = new File(P.file.path + '/' + base + '_v' + n + '.aep'); if (!f.exists) { break; } f = null; }
    if (!f) { fail('ae'); }
    P.save(f);
    return { n: n, name: base + '_v' + n + '.aep' };
  };

  var FREE = { ver: 1, tidy: 1 };
  $.global.TakeFlowTools = {
    run: function (t, a) {
      try {
        if (!T.hasOwnProperty(t)) { fail('no_tool'); }
        var c = FREE[t] ? null : K.comp(a.id);
        var run = function () { return T[t](c, a); };
        var r = ((t === 'ver') || (t === 'still')) ? run() : K.grouped('TakeFlow: ' + t, run);
        return '{"ok":true,"data":' + K.out(r) + '}';
      } catch (e) { return '{"ok":false,"error":' + K.esc(e.tf || 'ae') + ',"why":' + K.esc(String(e.message || e).substring(0, 300)) + ',"line":' + (Number(e.line) || 0) + '}'; }
    }
  };
}());
