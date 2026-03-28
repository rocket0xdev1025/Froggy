(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) n(r);
  new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList")
        for (const o of i.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && n(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(r) {
    const i = {};
    return (
      r.integrity && (i.integrity = r.integrity),
      r.referrerPolicy && (i.referrerPolicy = r.referrerPolicy),
      r.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : r.crossOrigin === "anonymous"
        ? (i.credentials = "omit")
        : (i.credentials = "same-origin"),
      i
    );
  }
  function n(r) {
    if (r.ep) return;
    r.ep = !0;
    const i = s(r);
    fetch(r.href, i);
  }
})();
/**
 * @vue/shared v3.5.31
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ function $s(e) {
  const t = Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const J = {},
  mt = [],
  je = () => {},
  Kn = () => !1,
  os = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
  ls = (e) => e.startsWith("onUpdate:"),
  le = Object.assign,
  Bs = (e, t) => {
    const s = e.indexOf(t);
    s > -1 && e.splice(s, 1);
  },
  qr = Object.prototype.hasOwnProperty,
  B = (e, t) => qr.call(e, t),
  D = Array.isArray,
  _t = (e) => Ut(e) === "[object Map]",
  Un = (e) => Ut(e) === "[object Set]",
  ln = (e) => Ut(e) === "[object Date]",
  j = (e) => typeof e == "function",
  ee = (e) => typeof e == "string",
  Le = (e) => typeof e == "symbol",
  U = (e) => e !== null && typeof e == "object",
  Vn = (e) => (U(e) || j(e)) && j(e.then) && j(e.catch),
  kn = Object.prototype.toString,
  Ut = (e) => kn.call(e),
  Yr = (e) => Ut(e).slice(8, -1),
  Wn = (e) => Ut(e) === "[object Object]",
  Ks = (e) =>
    ee(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
  At = $s(
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
  ),
  cs = (e) => {
    const t = Object.create(null);
    return (s) => t[s] || (t[s] = e(s));
  },
  Jr = /-\w/g,
  ve = cs((e) => e.replace(Jr, (t) => t.slice(1).toUpperCase())),
  Qr = /\B([A-Z])/g,
  ct = cs((e) => e.replace(Qr, "-$1").toLowerCase()),
  Gn = cs((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  ms = cs((e) => (e ? `on${Gn(e)}` : "")),
  Fe = (e, t) => !Object.is(e, t),
  _s = (e, ...t) => {
    for (let s = 0; s < e.length; s++) e[s](...t);
  },
  zn = (e, t, s, n = !1) => {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: n,
      value: s,
    });
  },
  Xr = (e) => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t;
  };
let cn;
const fs = () =>
  cn ||
  (cn =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
      ? self
      : typeof window < "u"
      ? window
      : typeof global < "u"
      ? global
      : {});
function Lt(e) {
  if (D(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s],
        r = ee(n) ? si(n) : Lt(n);
      if (r) for (const i in r) t[i] = r[i];
    }
    return t;
  } else if (ee(e) || U(e)) return e;
}
const Zr = /;(?![^(]*\))/g,
  ei = /:([^]+)/,
  ti = /\/\*[^]*?\*\//g;
function si(e) {
  const t = {};
  return (
    e
      .replace(ti, "")
      .split(Zr)
      .forEach((s) => {
        if (s) {
          const n = s.split(ei);
          n.length > 1 && (t[n[0].trim()] = n[1].trim());
        }
      }),
    t
  );
}
function us(e) {
  let t = "";
  if (ee(e)) t = e;
  else if (D(e))
    for (let s = 0; s < e.length; s++) {
      const n = us(e[s]);
      n && (t += n + " ");
    }
  else if (U(e)) for (const s in e) e[s] && (t += s + " ");
  return t.trim();
}
const ni =
    "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",
  ri = $s(ni);
function qn(e) {
  return !!e || e === "";
}
function ii(e, t) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let n = 0; s && n < e.length; n++) s = Us(e[n], t[n]);
  return s;
}
function Us(e, t) {
  if (e === t) return !0;
  let s = ln(e),
    n = ln(t);
  if (s || n) return s && n ? e.getTime() === t.getTime() : !1;
  if (((s = Le(e)), (n = Le(t)), s || n)) return e === t;
  if (((s = D(e)), (n = D(t)), s || n)) return s && n ? ii(e, t) : !1;
  if (((s = U(e)), (n = U(t)), s || n)) {
    if (!s || !n) return !1;
    const r = Object.keys(e).length,
      i = Object.keys(t).length;
    if (r !== i) return !1;
    for (const o in e) {
      const l = e.hasOwnProperty(o),
        f = t.hasOwnProperty(o);
      if ((l && !f) || (!l && f) || !Us(e[o], t[o])) return !1;
    }
  }
  return String(e) === String(t);
}
const Yn = (e) => !!(e && e.__v_isRef === !0),
  It = (e) =>
    ee(e)
      ? e
      : e == null
      ? ""
      : D(e) || (U(e) && (e.toString === kn || !j(e.toString)))
      ? Yn(e)
        ? It(e.value)
        : JSON.stringify(e, Jn, 2)
      : String(e),
  Jn = (e, t) =>
    Yn(t)
      ? Jn(e, t.value)
      : _t(t)
      ? {
          [`Map(${t.size})`]: [...t.entries()].reduce(
            (s, [n, r], i) => ((s[bs(n, i) + " =>"] = r), s),
            {}
          ),
        }
      : Un(t)
      ? { [`Set(${t.size})`]: [...t.values()].map((s) => bs(s)) }
      : Le(t)
      ? bs(t)
      : U(t) && !D(t) && !Wn(t)
      ? String(t)
      : t,
  bs = (e, t = "") => {
    var s;
    return Le(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e;
  };
/**
 * @vue/reactivity v3.5.31
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ let pe;
class oi {
  constructor(t = !1) {
    (this.detached = t),
      (this._active = !0),
      (this._on = 0),
      (this.effects = []),
      (this.cleanups = []),
      (this._isPaused = !1),
      (this.__v_skip = !0),
      (this.parent = pe),
      !t && pe && (this.index = (pe.scopes || (pe.scopes = [])).push(this) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++) this.scopes[t].pause();
      for (t = 0, s = this.effects.length; t < s; t++) this.effects[t].pause();
    }
  }
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++) this.scopes[t].resume();
      for (t = 0, s = this.effects.length; t < s; t++) this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = pe;
      try {
        return (pe = this), t();
      } finally {
        pe = s;
      }
    }
  }
  on() {
    ++this._on === 1 && ((this.prevScope = pe), (pe = this));
  }
  off() {
    this._on > 0 &&
      --this._on === 0 &&
      ((pe = this.prevScope), (this.prevScope = void 0));
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++) this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (((this.cleanups.length = 0), this.scopes)) {
        for (s = 0, n = this.scopes.length; s < n; s++) this.scopes[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r &&
          r !== this &&
          ((this.parent.scopes[this.index] = r), (r.index = this.index));
      }
      this.parent = void 0;
    }
  }
}
function li() {
  return pe;
}
let Y;
const ys = new WeakSet();
class Qn {
  constructor(t) {
    (this.fn = t),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 5),
      (this.next = void 0),
      (this.cleanup = void 0),
      (this.scheduler = void 0),
      pe && pe.active && pe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 &&
      ((this.flags &= -65), ys.has(this) && (ys.delete(this), this.trigger()));
  }
  notify() {
    (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || Zn(this);
  }
  run() {
    if (!(this.flags & 1)) return this.fn();
    (this.flags |= 2), fn(this), er(this);
    const t = Y,
      s = xe;
    (Y = this), (xe = !0);
    try {
      return this.fn();
    } finally {
      tr(this), (Y = t), (xe = s), (this.flags &= -3);
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep) Ws(t);
      (this.deps = this.depsTail = void 0),
        fn(this),
        this.onStop && this.onStop(),
        (this.flags &= -2);
    }
  }
  trigger() {
    this.flags & 64
      ? ys.add(this)
      : this.scheduler
      ? this.scheduler()
      : this.runIfDirty();
  }
  runIfDirty() {
    Os(this) && this.run();
  }
  get dirty() {
    return Os(this);
  }
}
let Xn = 0,
  Mt,
  Pt;
function Zn(e, t = !1) {
  if (((e.flags |= 8), t)) {
    (e.next = Pt), (Pt = e);
    return;
  }
  (e.next = Mt), (Mt = e);
}
function Vs() {
  Xn++;
}
function ks() {
  if (--Xn > 0) return;
  if (Pt) {
    let t = Pt;
    for (Pt = void 0; t; ) {
      const s = t.next;
      (t.next = void 0), (t.flags &= -9), (t = s);
    }
  }
  let e;
  for (; Mt; ) {
    let t = Mt;
    for (Mt = void 0; t; ) {
      const s = t.next;
      if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function er(e) {
  for (let t = e.deps; t; t = t.nextDep)
    (t.version = -1),
      (t.prevActiveLink = t.dep.activeLink),
      (t.dep.activeLink = t);
}
function tr(e) {
  let t,
    s = e.depsTail,
    n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), Ws(n), ci(n)) : (t = n),
      (n.dep.activeLink = n.prevActiveLink),
      (n.prevActiveLink = void 0),
      (n = r);
  }
  (e.deps = t), (e.depsTail = s);
}
function Os(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (
      t.dep.version !== t.version ||
      (t.dep.computed && (sr(t.dep.computed) || t.dep.version !== t.version))
    )
      return !0;
  return !!e._dirty;
}
function sr(e) {
  if (
    (e.flags & 4 && !(e.flags & 16)) ||
    ((e.flags &= -17), e.globalVersion === Nt) ||
    ((e.globalVersion = Nt),
    !e.isSSR && e.flags & 128 && ((!e.deps && !e._dirty) || !Os(e)))
  )
    return;
  e.flags |= 2;
  const t = e.dep,
    s = Y,
    n = xe;
  (Y = e), (xe = !0);
  try {
    er(e);
    const r = e.fn(e._value);
    (t.version === 0 || Fe(r, e._value)) &&
      ((e.flags |= 128), (e._value = r), t.version++);
  } catch (r) {
    throw (t.version++, r);
  } finally {
    (Y = s), (xe = n), tr(e), (e.flags &= -3);
  }
}
function Ws(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (
    (n && ((n.nextSub = r), (e.prevSub = void 0)),
    r && ((r.prevSub = n), (e.nextSub = void 0)),
    s.subs === e && ((s.subs = n), !n && s.computed))
  ) {
    s.computed.flags &= -5;
    for (let i = s.computed.deps; i; i = i.nextDep) Ws(i, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function ci(e) {
  const { prevDep: t, nextDep: s } = e;
  t && ((t.nextDep = s), (e.prevDep = void 0)),
    s && ((s.prevDep = t), (e.nextDep = void 0));
}
let xe = !0;
const nr = [];
function We() {
  nr.push(xe), (xe = !1);
}
function Ge() {
  const e = nr.pop();
  xe = e === void 0 ? !0 : e;
}
function fn(e) {
  const { cleanup: t } = e;
  if (((e.cleanup = void 0), t)) {
    const s = Y;
    Y = void 0;
    try {
      t();
    } finally {
      Y = s;
    }
  }
}
let Nt = 0;
class fi {
  constructor(t, s) {
    (this.sub = t),
      (this.dep = s),
      (this.version = s.version),
      (this.nextDep =
        this.prevDep =
        this.nextSub =
        this.prevSub =
        this.prevActiveLink =
          void 0);
  }
}
class Gs {
  constructor(t) {
    (this.computed = t),
      (this.version = 0),
      (this.activeLink = void 0),
      (this.subs = void 0),
      (this.map = void 0),
      (this.key = void 0),
      (this.sc = 0),
      (this.__v_skip = !0);
  }
  track(t) {
    if (!Y || !xe || Y === this.computed) return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== Y)
      (s = this.activeLink = new fi(Y, this)),
        Y.deps
          ? ((s.prevDep = Y.depsTail),
            (Y.depsTail.nextDep = s),
            (Y.depsTail = s))
          : (Y.deps = Y.depsTail = s),
        rr(s);
    else if (s.version === -1 && ((s.version = this.version), s.nextDep)) {
      const n = s.nextDep;
      (n.prevDep = s.prevDep),
        s.prevDep && (s.prevDep.nextDep = n),
        (s.prevDep = Y.depsTail),
        (s.nextDep = void 0),
        (Y.depsTail.nextDep = s),
        (Y.depsTail = s),
        Y.deps === s && (Y.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Nt++, this.notify(t);
  }
  notify(t) {
    Vs();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      ks();
    }
  }
}
function rr(e) {
  if ((e.dep.sc++, e.sub.flags & 4)) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep) rr(n);
    }
    const s = e.dep.subs;
    s !== e && ((e.prevSub = s), s && (s.nextSub = e)), (e.dep.subs = e);
  }
}
const As = new WeakMap(),
  ot = Symbol(""),
  Ms = Symbol(""),
  Ht = Symbol("");
function ie(e, t, s) {
  if (xe && Y) {
    let n = As.get(e);
    n || As.set(e, (n = new Map()));
    let r = n.get(s);
    r || (n.set(s, (r = new Gs())), (r.map = n), (r.key = s)), r.track();
  }
}
function Ve(e, t, s, n, r, i) {
  const o = As.get(e);
  if (!o) {
    Nt++;
    return;
  }
  const l = (f) => {
    f && f.trigger();
  };
  if ((Vs(), t === "clear")) o.forEach(l);
  else {
    const f = D(e),
      d = f && Ks(s);
    if (f && s === "length") {
      const a = Number(n);
      o.forEach((p, w) => {
        (w === "length" || w === Ht || (!Le(w) && w >= a)) && l(p);
      });
    } else
      switch (
        ((s !== void 0 || o.has(void 0)) && l(o.get(s)), d && l(o.get(Ht)), t)
      ) {
        case "add":
          f ? d && l(o.get("length")) : (l(o.get(ot)), _t(e) && l(o.get(Ms)));
          break;
        case "delete":
          f || (l(o.get(ot)), _t(e) && l(o.get(Ms)));
          break;
        case "set":
          _t(e) && l(o.get(ot));
          break;
      }
  }
  ks();
}
function dt(e) {
  const t = $(e);
  return t === e ? t : (ie(t, "iterate", Ht), be(e) ? t : t.map(Se));
}
function as(e) {
  return ie((e = $(e)), "iterate", Ht), e;
}
function Pe(e, t) {
  return ze(e) ? vt(lt(e) ? Se(t) : t) : Se(t);
}
const ui = {
  __proto__: null,
  [Symbol.iterator]() {
    return vs(this, Symbol.iterator, (e) => Pe(this, e));
  },
  concat(...e) {
    return dt(this).concat(...e.map((t) => (D(t) ? dt(t) : t)));
  },
  entries() {
    return vs(this, "entries", (e) => ((e[1] = Pe(this, e[1])), e));
  },
  every(e, t) {
    return Be(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Be(
      this,
      "filter",
      e,
      t,
      (s) => s.map((n) => Pe(this, n)),
      arguments
    );
  },
  find(e, t) {
    return Be(this, "find", e, t, (s) => Pe(this, s), arguments);
  },
  findIndex(e, t) {
    return Be(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Be(this, "findLast", e, t, (s) => Pe(this, s), arguments);
  },
  findLastIndex(e, t) {
    return Be(this, "findLastIndex", e, t, void 0, arguments);
  },
  forEach(e, t) {
    return Be(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return xs(this, "includes", e);
  },
  indexOf(...e) {
    return xs(this, "indexOf", e);
  },
  join(e) {
    return dt(this).join(e);
  },
  lastIndexOf(...e) {
    return xs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Be(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ct(this, "pop");
  },
  push(...e) {
    return Ct(this, "push", e);
  },
  reduce(e, ...t) {
    return un(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return un(this, "reduceRight", e, t);
  },
  shift() {
    return Ct(this, "shift");
  },
  some(e, t) {
    return Be(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ct(this, "splice", e);
  },
  toReversed() {
    return dt(this).toReversed();
  },
  toSorted(e) {
    return dt(this).toSorted(e);
  },
  toSpliced(...e) {
    return dt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ct(this, "unshift", e);
  },
  values() {
    return vs(this, "values", (e) => Pe(this, e));
  },
};
function vs(e, t, s) {
  const n = as(e),
    r = n[t]();
  return (
    n !== e &&
      !be(e) &&
      ((r._next = r.next),
      (r.next = () => {
        const i = r._next();
        return i.done || (i.value = s(i.value)), i;
      })),
    r
  );
}
const ai = Array.prototype;
function Be(e, t, s, n, r, i) {
  const o = as(e),
    l = o !== e && !be(e),
    f = o[t];
  if (f !== ai[t]) {
    const p = f.apply(e, i);
    return l ? Se(p) : p;
  }
  let d = s;
  o !== e &&
    (l
      ? (d = function (p, w) {
          return s.call(this, Pe(e, p), w, e);
        })
      : s.length > 2 &&
        (d = function (p, w) {
          return s.call(this, p, w, e);
        }));
  const a = f.call(o, d, n);
  return l && r ? r(a) : a;
}
function un(e, t, s, n) {
  const r = as(e),
    i = r !== e && !be(e);
  let o = s,
    l = !1;
  r !== e &&
    (i
      ? ((l = n.length === 0),
        (o = function (d, a, p) {
          return (
            l && ((l = !1), (d = Pe(e, d))), s.call(this, d, Pe(e, a), p, e)
          );
        }))
      : s.length > 3 &&
        (o = function (d, a, p) {
          return s.call(this, d, a, p, e);
        }));
  const f = r[t](o, ...n);
  return l ? Pe(e, f) : f;
}
function xs(e, t, s) {
  const n = $(e);
  ie(n, "iterate", Ht);
  const r = n[t](...s);
  return (r === -1 || r === !1) && Js(s[0])
    ? ((s[0] = $(s[0])), n[t](...s))
    : r;
}
function Ct(e, t, s = []) {
  We(), Vs();
  const n = $(e)[t].apply(e, s);
  return ks(), Ge(), n;
}
const di = $s("__proto__,__v_isRef,__isVue"),
  ir = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== "arguments" && e !== "caller")
      .map((e) => Symbol[e])
      .filter(Le)
  );
function hi(e) {
  Le(e) || (e = String(e));
  const t = $(this);
  return ie(t, "has", e), t.hasOwnProperty(e);
}
class or {
  constructor(t = !1, s = !1) {
    (this._isReadonly = t), (this._isShallow = s);
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const r = this._isReadonly,
      i = this._isShallow;
    if (s === "__v_isReactive") return !r;
    if (s === "__v_isReadonly") return r;
    if (s === "__v_isShallow") return i;
    if (s === "__v_raw")
      return n === (r ? (i ? wi : ur) : i ? fr : cr).get(t) ||
        Object.getPrototypeOf(t) === Object.getPrototypeOf(n)
        ? t
        : void 0;
    const o = D(t);
    if (!r) {
      let f;
      if (o && (f = ui[s])) return f;
      if (s === "hasOwnProperty") return hi;
    }
    const l = Reflect.get(t, s, oe(t) ? t : n);
    if ((Le(s) ? ir.has(s) : di(s)) || (r || ie(t, "get", s), i)) return l;
    if (oe(l)) {
      const f = o && Ks(s) ? l : l.value;
      return r && U(f) ? Rs(f) : f;
    }
    return U(l) ? (r ? Rs(l) : qs(l)) : l;
  }
}
class lr extends or {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let i = t[s];
    const o = D(t) && Ks(s);
    if (!this._isShallow) {
      const d = ze(i);
      if ((!be(n) && !ze(n) && ((i = $(i)), (n = $(n))), !o && oe(i) && !oe(n)))
        return d || (i.value = n), !0;
    }
    const l = o ? Number(s) < t.length : B(t, s),
      f = Reflect.set(t, s, n, oe(t) ? t : r);
    return (
      t === $(r) && (l ? Fe(n, i) && Ve(t, "set", s, n) : Ve(t, "add", s, n)), f
    );
  }
  deleteProperty(t, s) {
    const n = B(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && Ve(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!Le(s) || !ir.has(s)) && ie(t, "has", s), n;
  }
  ownKeys(t) {
    return ie(t, "iterate", D(t) ? "length" : ot), Reflect.ownKeys(t);
  }
}
class pi extends or {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const gi = new lr(),
  mi = new pi(),
  _i = new lr(!0);
const Ps = (e) => e,
  Gt = (e) => Reflect.getPrototypeOf(e);
function bi(e, t, s) {
  return function (...n) {
    const r = this.__v_raw,
      i = $(r),
      o = _t(i),
      l = e === "entries" || (e === Symbol.iterator && o),
      f = e === "keys" && o,
      d = r[e](...n),
      a = s ? Ps : t ? vt : Se;
    return (
      !t && ie(i, "iterate", f ? Ms : ot),
      le(Object.create(d), {
        next() {
          const { value: p, done: w } = d.next();
          return w
            ? { value: p, done: w }
            : { value: l ? [a(p[0]), a(p[1])] : a(p), done: w };
        },
      })
    );
  };
}
function zt(e) {
  return function (...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function yi(e, t) {
  const s = {
    get(r) {
      const i = this.__v_raw,
        o = $(i),
        l = $(r);
      e || (Fe(r, l) && ie(o, "get", r), ie(o, "get", l));
      const { has: f } = Gt(o),
        d = t ? Ps : e ? vt : Se;
      if (f.call(o, r)) return d(i.get(r));
      if (f.call(o, l)) return d(i.get(l));
      i !== o && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && ie($(r), "iterate", ot), r.size;
    },
    has(r) {
      const i = this.__v_raw,
        o = $(i),
        l = $(r);
      return (
        e || (Fe(r, l) && ie(o, "has", r), ie(o, "has", l)),
        r === l ? i.has(r) : i.has(r) || i.has(l)
      );
    },
    forEach(r, i) {
      const o = this,
        l = o.__v_raw,
        f = $(l),
        d = t ? Ps : e ? vt : Se;
      return (
        !e && ie(f, "iterate", ot),
        l.forEach((a, p) => r.call(i, d(a), d(p), o))
      );
    },
  };
  return (
    le(
      s,
      e
        ? {
            add: zt("add"),
            set: zt("set"),
            delete: zt("delete"),
            clear: zt("clear"),
          }
        : {
            add(r) {
              const i = $(this),
                o = Gt(i),
                l = $(r),
                f = !t && !be(r) && !ze(r) ? l : r;
              return (
                o.has.call(i, f) ||
                  (Fe(r, f) && o.has.call(i, r)) ||
                  (Fe(l, f) && o.has.call(i, l)) ||
                  (i.add(f), Ve(i, "add", f, f)),
                this
              );
            },
            set(r, i) {
              !t && !be(i) && !ze(i) && (i = $(i));
              const o = $(this),
                { has: l, get: f } = Gt(o);
              let d = l.call(o, r);
              d || ((r = $(r)), (d = l.call(o, r)));
              const a = f.call(o, r);
              return (
                o.set(r, i),
                d ? Fe(i, a) && Ve(o, "set", r, i) : Ve(o, "add", r, i),
                this
              );
            },
            delete(r) {
              const i = $(this),
                { has: o, get: l } = Gt(i);
              let f = o.call(i, r);
              f || ((r = $(r)), (f = o.call(i, r))), l && l.call(i, r);
              const d = i.delete(r);
              return f && Ve(i, "delete", r, void 0), d;
            },
            clear() {
              const r = $(this),
                i = r.size !== 0,
                o = r.clear();
              return i && Ve(r, "clear", void 0, void 0), o;
            },
          }
    ),
    ["keys", "values", "entries", Symbol.iterator].forEach((r) => {
      s[r] = bi(r, e, t);
    }),
    s
  );
}
function zs(e, t) {
  const s = yi(e, t);
  return (n, r, i) =>
    r === "__v_isReactive"
      ? !e
      : r === "__v_isReadonly"
      ? e
      : r === "__v_raw"
      ? n
      : Reflect.get(B(s, r) && r in n ? s : n, r, i);
}
const vi = { get: zs(!1, !1) },
  xi = { get: zs(!1, !0) },
  Si = { get: zs(!0, !1) };
const cr = new WeakMap(),
  fr = new WeakMap(),
  ur = new WeakMap(),
  wi = new WeakMap();
function Ci(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function Ti(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Ci(Yr(e));
}
function qs(e) {
  return ze(e) ? e : Ys(e, !1, gi, vi, cr);
}
function Ei(e) {
  return Ys(e, !1, _i, xi, fr);
}
function Rs(e) {
  return Ys(e, !0, mi, Si, ur);
}
function Ys(e, t, s, n, r) {
  if (!U(e) || (e.__v_raw && !(t && e.__v_isReactive))) return e;
  const i = Ti(e);
  if (i === 0) return e;
  const o = r.get(e);
  if (o) return o;
  const l = new Proxy(e, i === 2 ? n : s);
  return r.set(e, l), l;
}
function lt(e) {
  return ze(e) ? lt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function ze(e) {
  return !!(e && e.__v_isReadonly);
}
function be(e) {
  return !!(e && e.__v_isShallow);
}
function Js(e) {
  return e ? !!e.__v_raw : !1;
}
function $(e) {
  const t = e && e.__v_raw;
  return t ? $(t) : e;
}
function Ii(e) {
  return (
    !B(e, "__v_skip") && Object.isExtensible(e) && zn(e, "__v_skip", !0), e
  );
}
const Se = (e) => (U(e) ? qs(e) : e),
  vt = (e) => (U(e) ? Rs(e) : e);
function oe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function ht(e) {
  return Oi(e, !1);
}
function Oi(e, t) {
  return oe(e) ? e : new Ai(e, t);
}
class Ai {
  constructor(t, s) {
    (this.dep = new Gs()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = s ? t : $(t)),
      (this._value = s ? t : Se(t)),
      (this.__v_isShallow = s);
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue,
      n = this.__v_isShallow || be(t) || ze(t);
    (t = n ? t : $(t)),
      Fe(t, s) &&
        ((this._rawValue = t),
        (this._value = n ? t : Se(t)),
        this.dep.trigger());
  }
}
function Yt(e) {
  return oe(e) ? e.value : e;
}
const Mi = {
  get: (e, t, s) => (t === "__v_raw" ? e : Yt(Reflect.get(e, t, s))),
  set: (e, t, s, n) => {
    const r = e[t];
    return oe(r) && !oe(s) ? ((r.value = s), !0) : Reflect.set(e, t, s, n);
  },
};
function ar(e) {
  return lt(e) ? e : new Proxy(e, Mi);
}
class Pi {
  constructor(t, s, n) {
    (this.fn = t),
      (this.setter = s),
      (this._value = void 0),
      (this.dep = new Gs(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = Nt - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !s),
      (this.isSSR = n);
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && Y !== this))
      return Zn(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return sr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ri(e, t, s = !1) {
  let n, r;
  return j(e) ? (n = e) : ((n = e.get), (r = e.set)), new Pi(n, r, s);
}
const qt = {},
  es = new WeakMap();
let it;
function Fi(e, t = !1, s = it) {
  if (s) {
    let n = es.get(s);
    n || es.set(s, (n = [])), n.push(e);
  }
}
function Di(e, t, s = J) {
  const {
      immediate: n,
      deep: r,
      once: i,
      scheduler: o,
      augmentJob: l,
      call: f,
    } = s,
    d = (E) => (r ? E : be(E) || r === !1 || r === 0 ? Qe(E, 1) : Qe(E));
  let a,
    p,
    w,
    T,
    N = !1,
    P = !1;
  if (
    (oe(e)
      ? ((p = () => e.value), (N = be(e)))
      : lt(e)
      ? ((p = () => d(e)), (N = !0))
      : D(e)
      ? ((P = !0),
        (N = e.some((E) => lt(E) || be(E))),
        (p = () =>
          e.map((E) => {
            if (oe(E)) return E.value;
            if (lt(E)) return d(E);
            if (j(E)) return f ? f(E, 2) : E();
          })))
      : j(e)
      ? t
        ? (p = f ? () => f(e, 2) : e)
        : (p = () => {
            if (w) {
              We();
              try {
                w();
              } finally {
                Ge();
              }
            }
            const E = it;
            it = a;
            try {
              return f ? f(e, 3, [T]) : e(T);
            } finally {
              it = E;
            }
          })
      : (p = je),
    t && r)
  ) {
    const E = p,
      G = r === !0 ? 1 / 0 : r;
    p = () => Qe(E(), G);
  }
  const X = li(),
    V = () => {
      a.stop(), X && X.active && Bs(X.effects, a);
    };
  if (i && t) {
    const E = t;
    t = (...G) => {
      E(...G), V();
    };
  }
  let F = P ? new Array(e.length).fill(qt) : qt;
  const k = (E) => {
    if (!(!(a.flags & 1) || (!a.dirty && !E)))
      if (t) {
        const G = a.run();
        if (r || N || (P ? G.some((we, ne) => Fe(we, F[ne])) : Fe(G, F))) {
          w && w();
          const we = it;
          it = a;
          try {
            const ne = [G, F === qt ? void 0 : P && F[0] === qt ? [] : F, T];
            (F = G), f ? f(t, 3, ne) : t(...ne);
          } finally {
            it = we;
          }
        }
      } else a.run();
  };
  return (
    l && l(k),
    (a = new Qn(p)),
    (a.scheduler = o ? () => o(k, !1) : k),
    (T = (E) => Fi(E, !1, a)),
    (w = a.onStop =
      () => {
        const E = es.get(a);
        if (E) {
          if (f) f(E, 4);
          else for (const G of E) G();
          es.delete(a);
        }
      }),
    t ? (n ? k(!0) : (F = a.run())) : o ? o(k.bind(null, !0), !0) : a.run(),
    (V.pause = a.pause.bind(a)),
    (V.resume = a.resume.bind(a)),
    (V.stop = V),
    V
  );
}
function Qe(e, t = 1 / 0, s) {
  if (
    t <= 0 ||
    !U(e) ||
    e.__v_skip ||
    ((s = s || new Map()), (s.get(e) || 0) >= t)
  )
    return e;
  if ((s.set(e, t), t--, oe(e))) Qe(e.value, t, s);
  else if (D(e)) for (let n = 0; n < e.length; n++) Qe(e[n], t, s);
  else if (Un(e) || _t(e))
    e.forEach((n) => {
      Qe(n, t, s);
    });
  else if (Wn(e)) {
    for (const n in e) Qe(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Qe(e[n], t, s);
  }
  return e;
}
/**
 * @vue/runtime-core v3.5.31
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ function Vt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    ds(r, t, s);
  }
}
function Ne(e, t, s, n) {
  if (j(e)) {
    const r = Vt(e, t, s, n);
    return (
      r &&
        Vn(r) &&
        r.catch((i) => {
          ds(i, t, s);
        }),
      r
    );
  }
  if (D(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++) r.push(Ne(e[i], t, s, n));
    return r;
  }
}
function ds(e, t, s, n = !0) {
  const r = t ? t.vnode : null,
    { errorHandler: i, throwUnhandledErrorInProduction: o } =
      (t && t.appContext.config) || J;
  if (t) {
    let l = t.parent;
    const f = t.proxy,
      d = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; l; ) {
      const a = l.ec;
      if (a) {
        for (let p = 0; p < a.length; p++) if (a[p](e, f, d) === !1) return;
      }
      l = l.parent;
    }
    if (i) {
      We(), Vt(i, null, 10, [e, f, d]), Ge();
      return;
    }
  }
  ji(e, s, r, n, o);
}
function ji(e, t, s, n = !0, r = !1) {
  if (r) throw e;
  console.error(e);
}
const ue = [];
let Me = -1;
const bt = [];
let Je = null,
  gt = 0;
const dr = Promise.resolve();
let ts = null;
function Li(e) {
  const t = ts || dr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ni(e) {
  let t = Me + 1,
    s = ue.length;
  for (; t < s; ) {
    const n = (t + s) >>> 1,
      r = ue[n],
      i = $t(r);
    i < e || (i === e && r.flags & 2) ? (t = n + 1) : (s = n);
  }
  return t;
}
function Qs(e) {
  if (!(e.flags & 1)) {
    const t = $t(e),
      s = ue[ue.length - 1];
    !s || (!(e.flags & 2) && t >= $t(s)) ? ue.push(e) : ue.splice(Ni(t), 0, e),
      (e.flags |= 1),
      hr();
  }
}
function hr() {
  ts || (ts = dr.then(gr));
}
function Hi(e) {
  D(e)
    ? bt.push(...e)
    : Je && e.id === -1
    ? Je.splice(gt + 1, 0, e)
    : e.flags & 1 || (bt.push(e), (e.flags |= 1)),
    hr();
}
function an(e, t, s = Me + 1) {
  for (; s < ue.length; s++) {
    const n = ue[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid) continue;
      ue.splice(s, 1),
        s--,
        n.flags & 4 && (n.flags &= -2),
        n(),
        n.flags & 4 || (n.flags &= -2);
    }
  }
}
function pr(e) {
  if (bt.length) {
    const t = [...new Set(bt)].sort((s, n) => $t(s) - $t(n));
    if (((bt.length = 0), Je)) {
      Je.push(...t);
      return;
    }
    for (Je = t, gt = 0; gt < Je.length; gt++) {
      const s = Je[gt];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), (s.flags &= -2);
    }
    (Je = null), (gt = 0);
  }
}
const $t = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id);
function gr(e) {
  try {
    for (Me = 0; Me < ue.length; Me++) {
      const t = ue[Me];
      t &&
        !(t.flags & 8) &&
        (t.flags & 4 && (t.flags &= -2),
        Vt(t, t.i, t.i ? 15 : 14),
        t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Me < ue.length; Me++) {
      const t = ue[Me];
      t && (t.flags &= -2);
    }
    (Me = -1),
      (ue.length = 0),
      pr(),
      (ts = null),
      (ue.length || bt.length) && gr();
  }
}
let De = null,
  mr = null;
function ss(e) {
  const t = De;
  return (De = e), (mr = (e && e.type.__scopeId) || null), t;
}
function $i(e, t = De, s) {
  if (!t || e._n) return e;
  const n = (...r) => {
    n._d && Sn(-1);
    const i = ss(t);
    let o;
    try {
      o = e(...r);
    } finally {
      ss(i), n._d && Sn(1);
    }
    return o;
  };
  return (n._n = !0), (n._c = !0), (n._d = !0), n;
}
function nt(e, t, s, n) {
  const r = e.dirs,
    i = t && t.dirs;
  for (let o = 0; o < r.length; o++) {
    const l = r[o];
    i && (l.oldValue = i[o].value);
    let f = l.dir[n];
    f && (We(), Ne(f, s, 8, [e.el, l, e, t]), Ge());
  }
}
function Bi(e, t) {
  if (de) {
    let s = de.provides;
    const n = de.parent && de.parent.provides;
    n === s && (s = de.provides = Object.create(n)), (s[e] = t);
  }
}
function Jt(e, t, s = !1) {
  const n = Bo();
  if (n || yt) {
    let r = yt
      ? yt._context.provides
      : n
      ? n.parent == null || n.ce
        ? n.vnode.appContext && n.vnode.appContext.provides
        : n.parent.provides
      : void 0;
    if (r && e in r) return r[e];
    if (arguments.length > 1) return s && j(t) ? t.call(n && n.proxy) : t;
  }
}
const Ki = Symbol.for("v-scx"),
  Ui = () => Jt(Ki);
function Qt(e, t, s) {
  return _r(e, t, s);
}
function _r(e, t, s = J) {
  const { immediate: n, deep: r, flush: i, once: o } = s,
    l = le({}, s),
    f = (t && n) || (!t && i !== "post");
  let d;
  if (Kt) {
    if (i === "sync") {
      const T = Ui();
      d = T.__watcherHandles || (T.__watcherHandles = []);
    } else if (!f) {
      const T = () => {};
      return (T.stop = je), (T.resume = je), (T.pause = je), T;
    }
  }
  const a = de;
  l.call = (T, N, P) => Ne(T, a, N, P);
  let p = !1;
  i === "post"
    ? (l.scheduler = (T) => {
        he(T, a && a.suspense);
      })
    : i !== "sync" &&
      ((p = !0),
      (l.scheduler = (T, N) => {
        N ? T() : Qs(T);
      })),
    (l.augmentJob = (T) => {
      t && (T.flags |= 4),
        p && ((T.flags |= 2), a && ((T.id = a.uid), (T.i = a)));
    });
  const w = Di(e, t, l);
  return Kt && (d ? d.push(w) : f && w()), w;
}
function Vi(e, t, s) {
  const n = this.proxy,
    r = ee(e) ? (e.includes(".") ? br(n, e) : () => n[e]) : e.bind(n, n);
  let i;
  j(t) ? (i = t) : ((i = t.handler), (s = t));
  const o = kt(this),
    l = _r(r, i.bind(n), s);
  return o(), l;
}
function br(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let r = 0; r < s.length && n; r++) n = n[s[r]];
    return n;
  };
}
const ki = Symbol("_vte"),
  Wi = (e) => e.__isTeleport,
  Gi = Symbol("_leaveCb");
function Xs(e, t) {
  e.shapeFlag & 6 && e.component
    ? ((e.transition = t), Xs(e.component.subTree, t))
    : e.shapeFlag & 128
    ? ((e.ssContent.transition = t.clone(e.ssContent)),
      (e.ssFallback.transition = t.clone(e.ssFallback)))
    : (e.transition = t);
}
function yr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function dn(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const ns = new WeakMap();
function Rt(e, t, s, n, r = !1) {
  if (D(e)) {
    e.forEach((P, X) => Rt(P, t && (D(t) ? t[X] : t), s, n, r));
    return;
  }
  if (Ft(n) && !r) {
    n.shapeFlag & 512 &&
      n.type.__asyncResolved &&
      n.component.subTree.component &&
      Rt(e, t, s, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el,
    o = r ? null : i,
    { i: l, r: f } = e,
    d = t && t.r,
    a = l.refs === J ? (l.refs = {}) : l.refs,
    p = l.setupState,
    w = $(p),
    T = p === J ? Kn : (P) => (dn(a, P) ? !1 : B(w, P)),
    N = (P, X) => !(X && dn(a, X));
  if (d != null && d !== f) {
    if ((hn(t), ee(d))) (a[d] = null), T(d) && (p[d] = null);
    else if (oe(d)) {
      const P = t;
      N(d, P.k) && (d.value = null), P.k && (a[P.k] = null);
    }
  }
  if (j(f)) Vt(f, l, 12, [o, a]);
  else {
    const P = ee(f),
      X = oe(f);
    if (P || X) {
      const V = () => {
        if (e.f) {
          const F = P ? (T(f) ? p[f] : a[f]) : N() || !e.k ? f.value : a[e.k];
          if (r) D(F) && Bs(F, i);
          else if (D(F)) F.includes(i) || F.push(i);
          else if (P) (a[f] = [i]), T(f) && (p[f] = a[f]);
          else {
            const k = [i];
            N(f, e.k) && (f.value = k), e.k && (a[e.k] = k);
          }
        } else
          P
            ? ((a[f] = o), T(f) && (p[f] = o))
            : X && (N(f, e.k) && (f.value = o), e.k && (a[e.k] = o));
      };
      if (o) {
        const F = () => {
          V(), ns.delete(e);
        };
        (F.id = -1), ns.set(e, F), he(F, s);
      } else hn(e), V();
    }
  }
}
function hn(e) {
  const t = ns.get(e);
  t && ((t.flags |= 8), ns.delete(e));
}
fs().requestIdleCallback;
fs().cancelIdleCallback;
const Ft = (e) => !!e.type.__asyncLoader,
  vr = (e) => e.type.__isKeepAlive;
function zi(e, t) {
  xr(e, "a", t);
}
function qi(e, t) {
  xr(e, "da", t);
}
function xr(e, t, s = de) {
  const n =
    e.__wdc ||
    (e.__wdc = () => {
      let r = s;
      for (; r; ) {
        if (r.isDeactivated) return;
        r = r.parent;
      }
      return e();
    });
  if ((hs(t, n, s), s)) {
    let r = s.parent;
    for (; r && r.parent; )
      vr(r.parent.vnode) && Yi(n, t, s, r), (r = r.parent);
  }
}
function Yi(e, t, s, n) {
  const r = hs(t, e, n, !0);
  Cr(() => {
    Bs(n[t], r);
  }, s);
}
function hs(e, t, s = de, n = !1) {
  if (s) {
    const r = s[e] || (s[e] = []),
      i =
        t.__weh ||
        (t.__weh = (...o) => {
          We();
          const l = kt(s),
            f = Ne(t, s, e, o);
          return l(), Ge(), f;
        });
    return n ? r.unshift(i) : r.push(i), i;
  }
}
const qe =
    (e) =>
    (t, s = de) => {
      (!Kt || e === "sp") && hs(e, (...n) => t(...n), s);
    },
  Ji = qe("bm"),
  Sr = qe("m"),
  Qi = qe("bu"),
  Xi = qe("u"),
  wr = qe("bum"),
  Cr = qe("um"),
  Zi = qe("sp"),
  eo = qe("rtg"),
  to = qe("rtc");
function so(e, t = de) {
  hs("ec", e, t);
}
const no = Symbol.for("v-ndc");
function Tt(e, t, s, n) {
  let r;
  const i = s,
    o = D(e);
  if (o || ee(e)) {
    const l = o && lt(e);
    let f = !1,
      d = !1;
    l && ((f = !be(e)), (d = ze(e)), (e = as(e))), (r = new Array(e.length));
    for (let a = 0, p = e.length; a < p; a++)
      r[a] = t(f ? (d ? vt(Se(e[a])) : Se(e[a])) : e[a], a, void 0, i);
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let l = 0; l < e; l++) r[l] = t(l + 1, l, void 0, i);
  } else if (U(e))
    if (e[Symbol.iterator]) r = Array.from(e, (l, f) => t(l, f, void 0, i));
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let f = 0, d = l.length; f < d; f++) {
        const a = l[f];
        r[f] = t(e[a], a, f, i);
      }
    }
  else r = [];
  return r;
}
const Fs = (e) => (e ? (Wr(e) ? sn(e) : Fs(e.parent)) : null),
  Dt = le(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Fs(e.parent),
    $root: (e) => Fs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Er(e),
    $forceUpdate: (e) =>
      e.f ||
      (e.f = () => {
        Qs(e.update);
      }),
    $nextTick: (e) => e.n || (e.n = Li.bind(e.proxy)),
    $watch: (e) => Vi.bind(e),
  }),
  Ss = (e, t) => e !== J && !e.__isScriptSetup && B(e, t),
  ro = {
    get({ _: e }, t) {
      if (t === "__v_skip") return !0;
      const {
        ctx: s,
        setupState: n,
        data: r,
        props: i,
        accessCache: o,
        type: l,
        appContext: f,
      } = e;
      if (t[0] !== "$") {
        const w = o[t];
        if (w !== void 0)
          switch (w) {
            case 1:
              return n[t];
            case 2:
              return r[t];
            case 4:
              return s[t];
            case 3:
              return i[t];
          }
        else {
          if (Ss(n, t)) return (o[t] = 1), n[t];
          if (r !== J && B(r, t)) return (o[t] = 2), r[t];
          if (B(i, t)) return (o[t] = 3), i[t];
          if (s !== J && B(s, t)) return (o[t] = 4), s[t];
          Ds && (o[t] = 0);
        }
      }
      const d = Dt[t];
      let a, p;
      if (d) return t === "$attrs" && ie(e.attrs, "get", ""), d(e);
      if ((a = l.__cssModules) && (a = a[t])) return a;
      if (s !== J && B(s, t)) return (o[t] = 4), s[t];
      if (((p = f.config.globalProperties), B(p, t))) return p[t];
    },
    set({ _: e }, t, s) {
      const { data: n, setupState: r, ctx: i } = e;
      return Ss(r, t)
        ? ((r[t] = s), !0)
        : n !== J && B(n, t)
        ? ((n[t] = s), !0)
        : B(e.props, t) || (t[0] === "$" && t.slice(1) in e)
        ? !1
        : ((i[t] = s), !0);
    },
    has(
      {
        _: {
          data: e,
          setupState: t,
          accessCache: s,
          ctx: n,
          appContext: r,
          props: i,
          type: o,
        },
      },
      l
    ) {
      let f;
      return !!(
        s[l] ||
        (e !== J && l[0] !== "$" && B(e, l)) ||
        Ss(t, l) ||
        B(i, l) ||
        B(n, l) ||
        B(Dt, l) ||
        B(r.config.globalProperties, l) ||
        ((f = o.__cssModules) && f[l])
      );
    },
    defineProperty(e, t, s) {
      return (
        s.get != null
          ? (e._.accessCache[t] = 0)
          : B(s, "value") && this.set(e, t, s.value, null),
        Reflect.defineProperty(e, t, s)
      );
    },
  };
function pn(e) {
  return D(e) ? e.reduce((t, s) => ((t[s] = null), t), {}) : e;
}
let Ds = !0;
function io(e) {
  const t = Er(e),
    s = e.proxy,
    n = e.ctx;
  (Ds = !1), t.beforeCreate && gn(t.beforeCreate, e, "bc");
  const {
    data: r,
    computed: i,
    methods: o,
    watch: l,
    provide: f,
    inject: d,
    created: a,
    beforeMount: p,
    mounted: w,
    beforeUpdate: T,
    updated: N,
    activated: P,
    deactivated: X,
    beforeDestroy: V,
    beforeUnmount: F,
    destroyed: k,
    unmounted: E,
    render: G,
    renderTracked: we,
    renderTriggered: ne,
    errorCaptured: Ce,
    serverPrefetch: ft,
    expose: He,
    inheritAttrs: Ye,
    components: ut,
    directives: at,
    filters: Ze,
  } = t;
  if ((d && oo(d, n, null), o))
    for (const Q in o) {
      const K = o[Q];
      j(K) && (n[Q] = K.bind(s));
    }
  if (r) {
    const Q = r.call(s, s);
    U(Q) && (e.data = qs(Q));
  }
  if (((Ds = !0), i))
    for (const Q in i) {
      const K = i[Q],
        Te = j(K) ? K.bind(s, s) : j(K.get) ? K.get.bind(s, s) : je,
        et = !j(K) && j(K.set) ? K.set.bind(s) : je,
        C = Go({ get: Te, set: et });
      Object.defineProperty(n, Q, {
        enumerable: !0,
        configurable: !0,
        get: () => C.value,
        set: (I) => (C.value = I),
      });
    }
  if (l) for (const Q in l) Tr(l[Q], n, s, Q);
  if (f) {
    const Q = j(f) ? f.call(s) : f;
    Reflect.ownKeys(Q).forEach((K) => {
      Bi(K, Q[K]);
    });
  }
  a && gn(a, e, "c");
  function te(Q, K) {
    D(K) ? K.forEach((Te) => Q(Te.bind(s))) : K && Q(K.bind(s));
  }
  if (
    (te(Ji, p),
    te(Sr, w),
    te(Qi, T),
    te(Xi, N),
    te(zi, P),
    te(qi, X),
    te(so, Ce),
    te(to, we),
    te(eo, ne),
    te(wr, F),
    te(Cr, E),
    te(Zi, ft),
    D(He))
  )
    if (He.length) {
      const Q = e.exposed || (e.exposed = {});
      He.forEach((K) => {
        Object.defineProperty(Q, K, {
          get: () => s[K],
          set: (Te) => (s[K] = Te),
          enumerable: !0,
        });
      });
    } else e.exposed || (e.exposed = {});
  G && e.render === je && (e.render = G),
    Ye != null && (e.inheritAttrs = Ye),
    ut && (e.components = ut),
    at && (e.directives = at),
    ft && yr(e);
}
function oo(e, t, s = je) {
  D(e) && (e = js(e));
  for (const n in e) {
    const r = e[n];
    let i;
    U(r)
      ? "default" in r
        ? (i = Jt(r.from || n, r.default, !0))
        : (i = Jt(r.from || n))
      : (i = Jt(r)),
      oe(i)
        ? Object.defineProperty(t, n, {
            enumerable: !0,
            configurable: !0,
            get: () => i.value,
            set: (o) => (i.value = o),
          })
        : (t[n] = i);
  }
}
function gn(e, t, s) {
  Ne(D(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy), t, s);
}
function Tr(e, t, s, n) {
  let r = n.includes(".") ? br(s, n) : () => s[n];
  if (ee(e)) {
    const i = t[e];
    j(i) && Qt(r, i);
  } else if (j(e)) Qt(r, e.bind(s));
  else if (U(e))
    if (D(e)) e.forEach((i) => Tr(i, t, s, n));
    else {
      const i = j(e.handler) ? e.handler.bind(s) : t[e.handler];
      j(i) && Qt(r, i, e);
    }
}
function Er(e) {
  const t = e.type,
    { mixins: s, extends: n } = t,
    {
      mixins: r,
      optionsCache: i,
      config: { optionMergeStrategies: o },
    } = e.appContext,
    l = i.get(t);
  let f;
  return (
    l
      ? (f = l)
      : !r.length && !s && !n
      ? (f = t)
      : ((f = {}), r.length && r.forEach((d) => rs(f, d, o, !0)), rs(f, t, o)),
    U(t) && i.set(t, f),
    f
  );
}
function rs(e, t, s, n = !1) {
  const { mixins: r, extends: i } = t;
  i && rs(e, i, s, !0), r && r.forEach((o) => rs(e, o, s, !0));
  for (const o in t)
    if (!(n && o === "expose")) {
      const l = lo[o] || (s && s[o]);
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const lo = {
  data: mn,
  props: _n,
  emits: _n,
  methods: Ot,
  computed: Ot,
  beforeCreate: fe,
  created: fe,
  beforeMount: fe,
  mounted: fe,
  beforeUpdate: fe,
  updated: fe,
  beforeDestroy: fe,
  beforeUnmount: fe,
  destroyed: fe,
  unmounted: fe,
  activated: fe,
  deactivated: fe,
  errorCaptured: fe,
  serverPrefetch: fe,
  components: Ot,
  directives: Ot,
  watch: fo,
  provide: mn,
  inject: co,
};
function mn(e, t) {
  return t
    ? e
      ? function () {
          return le(
            j(e) ? e.call(this, this) : e,
            j(t) ? t.call(this, this) : t
          );
        }
      : t
    : e;
}
function co(e, t) {
  return Ot(js(e), js(t));
}
function js(e) {
  if (D(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) t[e[s]] = e[s];
    return t;
  }
  return e;
}
function fe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ot(e, t) {
  return e ? le(Object.create(null), e, t) : t;
}
function _n(e, t) {
  return e
    ? D(e) && D(t)
      ? [...new Set([...e, ...t])]
      : le(Object.create(null), pn(e), pn(t ?? {}))
    : t;
}
function fo(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = le(Object.create(null), e);
  for (const n in t) s[n] = fe(e[n], t[n]);
  return s;
}
function Ir() {
  return {
    app: null,
    config: {
      isNativeTag: Kn,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
let uo = 0;
function ao(e, t) {
  return function (n, r = null) {
    j(n) || (n = le({}, n)), r != null && !U(r) && (r = null);
    const i = Ir(),
      o = new WeakSet(),
      l = [];
    let f = !1;
    const d = (i.app = {
      _uid: uo++,
      _component: n,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: zo,
      get config() {
        return i.config;
      },
      set config(a) {},
      use(a, ...p) {
        return (
          o.has(a) ||
            (a && j(a.install)
              ? (o.add(a), a.install(d, ...p))
              : j(a) && (o.add(a), a(d, ...p))),
          d
        );
      },
      mixin(a) {
        return i.mixins.includes(a) || i.mixins.push(a), d;
      },
      component(a, p) {
        return p ? ((i.components[a] = p), d) : i.components[a];
      },
      directive(a, p) {
        return p ? ((i.directives[a] = p), d) : i.directives[a];
      },
      mount(a, p, w) {
        if (!f) {
          const T = d._ceVNode || ke(n, r);
          return (
            (T.appContext = i),
            w === !0 ? (w = "svg") : w === !1 && (w = void 0),
            e(T, a, w),
            (f = !0),
            (d._container = a),
            (a.__vue_app__ = d),
            sn(T.component)
          );
        }
      },
      onUnmount(a) {
        l.push(a);
      },
      unmount() {
        f &&
          (Ne(l, d._instance, 16),
          e(null, d._container),
          delete d._container.__vue_app__);
      },
      provide(a, p) {
        return (i.provides[a] = p), d;
      },
      runWithContext(a) {
        const p = yt;
        yt = d;
        try {
          return a();
        } finally {
          yt = p;
        }
      },
    });
    return d;
  };
}
let yt = null;
const ho = (e, t) =>
  t === "modelValue" || t === "model-value"
    ? e.modelModifiers
    : e[`${t}Modifiers`] || e[`${ve(t)}Modifiers`] || e[`${ct(t)}Modifiers`];
function po(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || J;
  let r = s;
  const i = t.startsWith("update:"),
    o = i && ho(n, t.slice(7));
  o &&
    (o.trim && (r = s.map((a) => (ee(a) ? a.trim() : a))),
    o.number && (r = s.map(Xr)));
  let l,
    f = n[(l = ms(t))] || n[(l = ms(ve(t)))];
  !f && i && (f = n[(l = ms(ct(t)))]), f && Ne(f, e, 6, r);
  const d = n[l + "Once"];
  if (d) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[l]) return;
    (e.emitted[l] = !0), Ne(d, e, 6, r);
  }
}
const go = new WeakMap();
function Or(e, t, s = !1) {
  const n = s ? go : t.emitsCache,
    r = n.get(e);
  if (r !== void 0) return r;
  const i = e.emits;
  let o = {},
    l = !1;
  if (!j(e)) {
    const f = (d) => {
      const a = Or(d, t, !0);
      a && ((l = !0), le(o, a));
    };
    !s && t.mixins.length && t.mixins.forEach(f),
      e.extends && f(e.extends),
      e.mixins && e.mixins.forEach(f);
  }
  return !i && !l
    ? (U(e) && n.set(e, null), null)
    : (D(i) ? i.forEach((f) => (o[f] = null)) : le(o, i),
      U(e) && n.set(e, o),
      o);
}
function ps(e, t) {
  return !e || !os(t)
    ? !1
    : ((t = t.slice(2).replace(/Once$/, "")),
      B(e, t[0].toLowerCase() + t.slice(1)) || B(e, ct(t)) || B(e, t));
}
function bn(e) {
  const {
      type: t,
      vnode: s,
      proxy: n,
      withProxy: r,
      propsOptions: [i],
      slots: o,
      attrs: l,
      emit: f,
      render: d,
      renderCache: a,
      props: p,
      data: w,
      setupState: T,
      ctx: N,
      inheritAttrs: P,
    } = e,
    X = ss(e);
  let V, F;
  try {
    if (s.shapeFlag & 4) {
      const E = r || n,
        G = E;
      (V = Re(d.call(G, E, a, p, T, w, N))), (F = l);
    } else {
      const E = t;
      (V = Re(
        E.length > 1 ? E(p, { attrs: l, slots: o, emit: f }) : E(p, null)
      )),
        (F = t.props ? l : mo(l));
    }
  } catch (E) {
    (jt.length = 0), ds(E, e, 1), (V = ke(Xe));
  }
  let k = V;
  if (F && P !== !1) {
    const E = Object.keys(F),
      { shapeFlag: G } = k;
    E.length &&
      G & 7 &&
      (i && E.some(ls) && (F = _o(F, i)), (k = xt(k, F, !1, !0)));
  }
  return (
    s.dirs &&
      ((k = xt(k, null, !1, !0)),
      (k.dirs = k.dirs ? k.dirs.concat(s.dirs) : s.dirs)),
    s.transition && Xs(k, s.transition),
    (V = k),
    ss(X),
    V
  );
}
const mo = (e) => {
    let t;
    for (const s in e)
      (s === "class" || s === "style" || os(s)) && ((t || (t = {}))[s] = e[s]);
    return t;
  },
  _o = (e, t) => {
    const s = {};
    for (const n in e) (!ls(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
    return s;
  };
function bo(e, t, s) {
  const { props: n, children: r, component: i } = e,
    { props: o, children: l, patchFlag: f } = t,
    d = i.emitsOptions;
  if (t.dirs || t.transition) return !0;
  if (s && f >= 0) {
    if (f & 1024) return !0;
    if (f & 16) return n ? yn(n, o, d) : !!o;
    if (f & 8) {
      const a = t.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        const w = a[p];
        if (Ar(o, n, w) && !ps(d, w)) return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable)
      ? !0
      : n === o
      ? !1
      : n
      ? o
        ? yn(n, o, d)
        : !0
      : !!o;
  return !1;
}
function yn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length) return !0;
  for (let r = 0; r < n.length; r++) {
    const i = n[r];
    if (Ar(t, e, i) && !ps(s, i)) return !0;
  }
  return !1;
}
function Ar(e, t, s) {
  const n = e[s],
    r = t[s];
  return s === "style" && U(n) && U(r) ? !Us(n, r) : n !== r;
}
function yo({ vnode: e, parent: t, suspense: s }, n) {
  for (; t; ) {
    const r = t.subTree;
    if (
      (r.suspense &&
        r.suspense.activeBranch === e &&
        ((r.suspense.vnode.el = r.el = n), (e = r)),
      r === e)
    )
      ((e = t.vnode).el = n), (t = t.parent);
    else break;
  }
  s && s.activeBranch === e && (s.vnode.el = n);
}
const Mr = {},
  Pr = () => Object.create(Mr),
  Rr = (e) => Object.getPrototypeOf(e) === Mr;
function vo(e, t, s, n = !1) {
  const r = {},
    i = Pr();
  (e.propsDefaults = Object.create(null)), Fr(e, t, r, i);
  for (const o in e.propsOptions[0]) o in r || (r[o] = void 0);
  s ? (e.props = n ? r : Ei(r)) : e.type.props ? (e.props = r) : (e.props = i),
    (e.attrs = i);
}
function xo(e, t, s, n) {
  const {
      props: r,
      attrs: i,
      vnode: { patchFlag: o },
    } = e,
    l = $(r),
    [f] = e.propsOptions;
  let d = !1;
  if ((n || o > 0) && !(o & 16)) {
    if (o & 8) {
      const a = e.vnode.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        let w = a[p];
        if (ps(e.emitsOptions, w)) continue;
        const T = t[w];
        if (f)
          if (B(i, w)) T !== i[w] && ((i[w] = T), (d = !0));
          else {
            const N = ve(w);
            r[N] = Ls(f, l, N, T, e, !1);
          }
        else T !== i[w] && ((i[w] = T), (d = !0));
      }
    }
  } else {
    Fr(e, t, r, i) && (d = !0);
    let a;
    for (const p in l)
      (!t || (!B(t, p) && ((a = ct(p)) === p || !B(t, a)))) &&
        (f
          ? s &&
            (s[p] !== void 0 || s[a] !== void 0) &&
            (r[p] = Ls(f, l, p, void 0, e, !0))
          : delete r[p]);
    if (i !== l) for (const p in i) (!t || !B(t, p)) && (delete i[p], (d = !0));
  }
  d && Ve(e.attrs, "set", "");
}
function Fr(e, t, s, n) {
  const [r, i] = e.propsOptions;
  let o = !1,
    l;
  if (t)
    for (let f in t) {
      if (At(f)) continue;
      const d = t[f];
      let a;
      r && B(r, (a = ve(f)))
        ? !i || !i.includes(a)
          ? (s[a] = d)
          : ((l || (l = {}))[a] = d)
        : ps(e.emitsOptions, f) ||
          ((!(f in n) || d !== n[f]) && ((n[f] = d), (o = !0)));
    }
  if (i) {
    const f = $(s),
      d = l || J;
    for (let a = 0; a < i.length; a++) {
      const p = i[a];
      s[p] = Ls(r, f, p, d[p], e, !B(d, p));
    }
  }
  return o;
}
function Ls(e, t, s, n, r, i) {
  const o = e[s];
  if (o != null) {
    const l = B(o, "default");
    if (l && n === void 0) {
      const f = o.default;
      if (o.type !== Function && !o.skipFactory && j(f)) {
        const { propsDefaults: d } = r;
        if (s in d) n = d[s];
        else {
          const a = kt(r);
          (n = d[s] = f.call(null, t)), a();
        }
      } else n = f;
      r.ce && r.ce._setProp(s, n);
    }
    o[0] &&
      (i && !l ? (n = !1) : o[1] && (n === "" || n === ct(s)) && (n = !0));
  }
  return n;
}
const So = new WeakMap();
function Dr(e, t, s = !1) {
  const n = s ? So : t.propsCache,
    r = n.get(e);
  if (r) return r;
  const i = e.props,
    o = {},
    l = [];
  let f = !1;
  if (!j(e)) {
    const a = (p) => {
      f = !0;
      const [w, T] = Dr(p, t, !0);
      le(o, w), T && l.push(...T);
    };
    !s && t.mixins.length && t.mixins.forEach(a),
      e.extends && a(e.extends),
      e.mixins && e.mixins.forEach(a);
  }
  if (!i && !f) return U(e) && n.set(e, mt), mt;
  if (D(i))
    for (let a = 0; a < i.length; a++) {
      const p = ve(i[a]);
      vn(p) && (o[p] = J);
    }
  else if (i)
    for (const a in i) {
      const p = ve(a);
      if (vn(p)) {
        const w = i[a],
          T = (o[p] = D(w) || j(w) ? { type: w } : le({}, w)),
          N = T.type;
        let P = !1,
          X = !0;
        if (D(N))
          for (let V = 0; V < N.length; ++V) {
            const F = N[V],
              k = j(F) && F.name;
            if (k === "Boolean") {
              P = !0;
              break;
            } else k === "String" && (X = !1);
          }
        else P = j(N) && N.name === "Boolean";
        (T[0] = P), (T[1] = X), (P || B(T, "default")) && l.push(p);
      }
    }
  const d = [o, l];
  return U(e) && n.set(e, d), d;
}
function vn(e) {
  return e[0] !== "$" && !At(e);
}
const Zs = (e) => e === "_" || e === "_ctx" || e === "$stable",
  en = (e) => (D(e) ? e.map(Re) : [Re(e)]),
  wo = (e, t, s) => {
    if (t._n) return t;
    const n = $i((...r) => en(t(...r)), s);
    return (n._c = !1), n;
  },
  jr = (e, t, s) => {
    const n = e._ctx;
    for (const r in e) {
      if (Zs(r)) continue;
      const i = e[r];
      if (j(i)) t[r] = wo(r, i, n);
      else if (i != null) {
        const o = en(i);
        t[r] = () => o;
      }
    }
  },
  Lr = (e, t) => {
    const s = en(t);
    e.slots.default = () => s;
  },
  Nr = (e, t, s) => {
    for (const n in t) (s || !Zs(n)) && (e[n] = t[n]);
  },
  Co = (e, t, s) => {
    const n = (e.slots = Pr());
    if (e.vnode.shapeFlag & 32) {
      const r = t._;
      r ? (Nr(n, t, s), s && zn(n, "_", r, !0)) : jr(t, n);
    } else t && Lr(e, t);
  },
  To = (e, t, s) => {
    const { vnode: n, slots: r } = e;
    let i = !0,
      o = J;
    if (n.shapeFlag & 32) {
      const l = t._;
      l
        ? s && l === 1
          ? (i = !1)
          : Nr(r, t, s)
        : ((i = !t.$stable), jr(t, r)),
        (o = t);
    } else t && (Lr(e, t), (o = { default: 1 }));
    if (i) for (const l in r) !Zs(l) && o[l] == null && delete r[l];
  },
  he = Mo;
function Eo(e) {
  return Io(e);
}
function Io(e, t) {
  const s = fs();
  s.__VUE__ = !0;
  const {
      insert: n,
      remove: r,
      patchProp: i,
      createElement: o,
      createText: l,
      createComment: f,
      setText: d,
      setElementText: a,
      parentNode: p,
      nextSibling: w,
      setScopeId: T = je,
      insertStaticContent: N,
    } = e,
    P = (
      c,
      u,
      h,
      b = null,
      g = null,
      m = null,
      x = void 0,
      v = null,
      y = !!u.dynamicChildren
    ) => {
      if (c === u) return;
      c && !Et(c, u) && ((b = tt(c)), I(c, g, m, !0), (c = null)),
        u.patchFlag === -2 && ((y = !1), (u.dynamicChildren = null));
      const { type: _, ref: M, shapeFlag: S } = u;
      switch (_) {
        case gs:
          X(c, u, h, b);
          break;
        case Xe:
          V(c, u, h, b);
          break;
        case Cs:
          c == null && F(u, h, b, x);
          break;
        case ae:
          ut(c, u, h, b, g, m, x, v, y);
          break;
        default:
          S & 1
            ? G(c, u, h, b, g, m, x, v, y)
            : S & 6
            ? at(c, u, h, b, g, m, x, v, y)
            : (S & 64 || S & 128) && _.process(c, u, h, b, g, m, x, v, y, st);
      }
      M != null && g
        ? Rt(M, c && c.ref, m, u || c, !u)
        : M == null && c && c.ref != null && Rt(c.ref, null, m, c, !0);
    },
    X = (c, u, h, b) => {
      if (c == null) n((u.el = l(u.children)), h, b);
      else {
        const g = (u.el = c.el);
        u.children !== c.children && d(g, u.children);
      }
    },
    V = (c, u, h, b) => {
      c == null ? n((u.el = f(u.children || "")), h, b) : (u.el = c.el);
    },
    F = (c, u, h, b) => {
      [c.el, c.anchor] = N(c.children, u, h, b, c.el, c.anchor);
    },
    k = ({ el: c, anchor: u }, h, b) => {
      let g;
      for (; c && c !== u; ) (g = w(c)), n(c, h, b), (c = g);
      n(u, h, b);
    },
    E = ({ el: c, anchor: u }) => {
      let h;
      for (; c && c !== u; ) (h = w(c)), r(c), (c = h);
      r(u);
    },
    G = (c, u, h, b, g, m, x, v, y) => {
      if (
        (u.type === "svg" ? (x = "svg") : u.type === "math" && (x = "mathml"),
        c == null)
      )
        we(u, h, b, g, m, x, v, y);
      else {
        const _ = c.el && c.el._isVueCE ? c.el : null;
        try {
          _ && _._beginPatch(), ft(c, u, g, m, x, v, y);
        } finally {
          _ && _._endPatch();
        }
      }
    },
    we = (c, u, h, b, g, m, x, v) => {
      let y, _;
      const { props: M, shapeFlag: S, transition: O, dirs: R } = c;
      if (
        ((y = c.el = o(c.type, m, M && M.is, M)),
        S & 8
          ? a(y, c.children)
          : S & 16 && Ce(c.children, y, null, b, g, ws(c, m), x, v),
        R && nt(c, null, b, "created"),
        ne(y, c, c.scopeId, x, b),
        M)
      ) {
        for (const W in M) W !== "value" && !At(W) && i(y, W, null, M[W], m, b);
        "value" in M && i(y, "value", null, M.value, m),
          (_ = M.onVnodeBeforeMount) && Ae(_, b, c);
      }
      R && nt(c, null, b, "beforeMount");
      const H = Oo(g, O);
      H && O.beforeEnter(y),
        n(y, u, h),
        ((_ = M && M.onVnodeMounted) || H || R) &&
          he(() => {
            try {
              _ && Ae(_, b, c), H && O.enter(y), R && nt(c, null, b, "mounted");
            } finally {
            }
          }, g);
    },
    ne = (c, u, h, b, g) => {
      if ((h && T(c, h), b)) for (let m = 0; m < b.length; m++) T(c, b[m]);
      if (g) {
        let m = g.subTree;
        if (
          u === m ||
          (Kr(m.type) && (m.ssContent === u || m.ssFallback === u))
        ) {
          const x = g.vnode;
          ne(c, x, x.scopeId, x.slotScopeIds, g.parent);
        }
      }
    },
    Ce = (c, u, h, b, g, m, x, v, y = 0) => {
      for (let _ = y; _ < c.length; _++) {
        const M = (c[_] = v ? Ue(c[_]) : Re(c[_]));
        P(null, M, u, h, b, g, m, x, v);
      }
    },
    ft = (c, u, h, b, g, m, x) => {
      const v = (u.el = c.el);
      let { patchFlag: y, dynamicChildren: _, dirs: M } = u;
      y |= c.patchFlag & 16;
      const S = c.props || J,
        O = u.props || J;
      let R;
      if (
        (h && rt(h, !1),
        (R = O.onVnodeBeforeUpdate) && Ae(R, h, u, c),
        M && nt(u, c, h, "beforeUpdate"),
        h && rt(h, !0),
        ((S.innerHTML && O.innerHTML == null) ||
          (S.textContent && O.textContent == null)) &&
          a(v, ""),
        _
          ? He(c.dynamicChildren, _, v, h, b, ws(u, g), m)
          : x || K(c, u, v, null, h, b, ws(u, g), m, !1),
        y > 0)
      ) {
        if (y & 16) Ye(v, S, O, h, g);
        else if (
          (y & 2 && S.class !== O.class && i(v, "class", null, O.class, g),
          y & 4 && i(v, "style", S.style, O.style, g),
          y & 8)
        ) {
          const H = u.dynamicProps;
          for (let W = 0; W < H.length; W++) {
            const q = H[W],
              Z = S[q],
              se = O[q];
            (se !== Z || q === "value") && i(v, q, Z, se, g, h);
          }
        }
        y & 1 && c.children !== u.children && a(v, u.children);
      } else !x && _ == null && Ye(v, S, O, h, g);
      ((R = O.onVnodeUpdated) || M) &&
        he(() => {
          R && Ae(R, h, u, c), M && nt(u, c, h, "updated");
        }, b);
    },
    He = (c, u, h, b, g, m, x) => {
      for (let v = 0; v < u.length; v++) {
        const y = c[v],
          _ = u[v],
          M =
            y.el && (y.type === ae || !Et(y, _) || y.shapeFlag & 198)
              ? p(y.el)
              : h;
        P(y, _, M, null, b, g, m, x, !0);
      }
    },
    Ye = (c, u, h, b, g) => {
      if (u !== h) {
        if (u !== J)
          for (const m in u) !At(m) && !(m in h) && i(c, m, u[m], null, g, b);
        for (const m in h) {
          if (At(m)) continue;
          const x = h[m],
            v = u[m];
          x !== v && m !== "value" && i(c, m, v, x, g, b);
        }
        "value" in h && i(c, "value", u.value, h.value, g);
      }
    },
    ut = (c, u, h, b, g, m, x, v, y) => {
      const _ = (u.el = c ? c.el : l("")),
        M = (u.anchor = c ? c.anchor : l(""));
      let { patchFlag: S, dynamicChildren: O, slotScopeIds: R } = u;
      R && (v = v ? v.concat(R) : R),
        c == null
          ? (n(_, h, b), n(M, h, b), Ce(u.children || [], h, M, g, m, x, v, y))
          : S > 0 &&
            S & 64 &&
            O &&
            c.dynamicChildren &&
            c.dynamicChildren.length === O.length
          ? (He(c.dynamicChildren, O, h, g, m, x, v),
            (u.key != null || (g && u === g.subTree)) && Hr(c, u, !0))
          : K(c, u, h, M, g, m, x, v, y);
    },
    at = (c, u, h, b, g, m, x, v, y) => {
      (u.slotScopeIds = v),
        c == null
          ? u.shapeFlag & 512
            ? g.ctx.activate(u, h, b, x, y)
            : Ze(u, h, b, g, m, x, y)
          : Wt(c, u, y);
    },
    Ze = (c, u, h, b, g, m, x) => {
      const v = (c.component = $o(c, b, g));
      if ((vr(c) && (v.ctx.renderer = st), Ko(v, !1, x), v.asyncDep)) {
        if ((g && g.registerDep(v, te, x), !c.el)) {
          const y = (v.subTree = ke(Xe));
          V(null, y, u, h), (c.placeholder = y.el);
        }
      } else te(v, c, u, h, g, m, x);
    },
    Wt = (c, u, h) => {
      const b = (u.component = c.component);
      if (bo(c, u, h))
        if (b.asyncDep && !b.asyncResolved) {
          Q(b, u, h);
          return;
        } else (b.next = u), b.update();
      else (u.el = c.el), (b.vnode = u);
    },
    te = (c, u, h, b, g, m, x) => {
      const v = () => {
        if (c.isMounted) {
          let { next: S, bu: O, u: R, parent: H, vnode: W } = c;
          {
            const Ie = $r(c);
            if (Ie) {
              S && ((S.el = W.el), Q(c, S, x)),
                Ie.asyncDep.then(() => {
                  he(() => {
                    c.isUnmounted || _();
                  }, g);
                });
              return;
            }
          }
          let q = S,
            Z;
          rt(c, !1),
            S ? ((S.el = W.el), Q(c, S, x)) : (S = W),
            O && _s(O),
            (Z = S.props && S.props.onVnodeBeforeUpdate) && Ae(Z, H, S, W),
            rt(c, !0);
          const se = bn(c),
            Ee = c.subTree;
          (c.subTree = se),
            P(Ee, se, p(Ee.el), tt(Ee), c, g, m),
            (S.el = se.el),
            q === null && yo(c, se.el),
            R && he(R, g),
            (Z = S.props && S.props.onVnodeUpdated) &&
              he(() => Ae(Z, H, S, W), g);
        } else {
          let S;
          const { el: O, props: R } = u,
            { bm: H, m: W, parent: q, root: Z, type: se } = c,
            Ee = Ft(u);
          rt(c, !1),
            H && _s(H),
            !Ee && (S = R && R.onVnodeBeforeMount) && Ae(S, q, u),
            rt(c, !0);
          {
            Z.ce &&
              Z.ce._hasShadowRoot() &&
              Z.ce._injectChildStyle(se, c.parent ? c.parent.type : void 0);
            const Ie = (c.subTree = bn(c));
            P(null, Ie, h, b, c, g, m), (u.el = Ie.el);
          }
          if ((W && he(W, g), !Ee && (S = R && R.onVnodeMounted))) {
            const Ie = u;
            he(() => Ae(S, q, Ie), g);
          }
          (u.shapeFlag & 256 ||
            (q && Ft(q.vnode) && q.vnode.shapeFlag & 256)) &&
            c.a &&
            he(c.a, g),
            (c.isMounted = !0),
            (u = h = b = null);
        }
      };
      c.scope.on();
      const y = (c.effect = new Qn(v));
      c.scope.off();
      const _ = (c.update = y.run.bind(y)),
        M = (c.job = y.runIfDirty.bind(y));
      (M.i = c), (M.id = c.uid), (y.scheduler = () => Qs(M)), rt(c, !0), _();
    },
    Q = (c, u, h) => {
      u.component = c;
      const b = c.vnode.props;
      (c.vnode = u),
        (c.next = null),
        xo(c, u.props, b, h),
        To(c, u.children, h),
        We(),
        an(c),
        Ge();
    },
    K = (c, u, h, b, g, m, x, v, y = !1) => {
      const _ = c && c.children,
        M = c ? c.shapeFlag : 0,
        S = u.children,
        { patchFlag: O, shapeFlag: R } = u;
      if (O > 0) {
        if (O & 128) {
          et(_, S, h, b, g, m, x, v, y);
          return;
        } else if (O & 256) {
          Te(_, S, h, b, g, m, x, v, y);
          return;
        }
      }
      R & 8
        ? (M & 16 && ge(_, g, m), S !== _ && a(h, S))
        : M & 16
        ? R & 16
          ? et(_, S, h, b, g, m, x, v, y)
          : ge(_, g, m, !0)
        : (M & 8 && a(h, ""), R & 16 && Ce(S, h, b, g, m, x, v, y));
    },
    Te = (c, u, h, b, g, m, x, v, y) => {
      (c = c || mt), (u = u || mt);
      const _ = c.length,
        M = u.length,
        S = Math.min(_, M);
      let O;
      for (O = 0; O < S; O++) {
        const R = (u[O] = y ? Ue(u[O]) : Re(u[O]));
        P(c[O], R, h, null, g, m, x, v, y);
      }
      _ > M ? ge(c, g, m, !0, !1, S) : Ce(u, h, b, g, m, x, v, y, S);
    },
    et = (c, u, h, b, g, m, x, v, y) => {
      let _ = 0;
      const M = u.length;
      let S = c.length - 1,
        O = M - 1;
      for (; _ <= S && _ <= O; ) {
        const R = c[_],
          H = (u[_] = y ? Ue(u[_]) : Re(u[_]));
        if (Et(R, H)) P(R, H, h, null, g, m, x, v, y);
        else break;
        _++;
      }
      for (; _ <= S && _ <= O; ) {
        const R = c[S],
          H = (u[O] = y ? Ue(u[O]) : Re(u[O]));
        if (Et(R, H)) P(R, H, h, null, g, m, x, v, y);
        else break;
        S--, O--;
      }
      if (_ > S) {
        if (_ <= O) {
          const R = O + 1,
            H = R < M ? u[R].el : b;
          for (; _ <= O; )
            P(null, (u[_] = y ? Ue(u[_]) : Re(u[_])), h, H, g, m, x, v, y), _++;
        }
      } else if (_ > O) for (; _ <= S; ) I(c[_], g, m, !0), _++;
      else {
        const R = _,
          H = _,
          W = new Map();
        for (_ = H; _ <= O; _++) {
          const me = (u[_] = y ? Ue(u[_]) : Re(u[_]));
          me.key != null && W.set(me.key, _);
        }
        let q,
          Z = 0;
        const se = O - H + 1;
        let Ee = !1,
          Ie = 0;
        const wt = new Array(se);
        for (_ = 0; _ < se; _++) wt[_] = 0;
        for (_ = R; _ <= S; _++) {
          const me = c[_];
          if (Z >= se) {
            I(me, g, m, !0);
            continue;
          }
          let Oe;
          if (me.key != null) Oe = W.get(me.key);
          else
            for (q = H; q <= O; q++)
              if (wt[q - H] === 0 && Et(me, u[q])) {
                Oe = q;
                break;
              }
          Oe === void 0
            ? I(me, g, m, !0)
            : ((wt[Oe - H] = _ + 1),
              Oe >= Ie ? (Ie = Oe) : (Ee = !0),
              P(me, u[Oe], h, null, g, m, x, v, y),
              Z++);
        }
        const nn = Ee ? Ao(wt) : mt;
        for (q = nn.length - 1, _ = se - 1; _ >= 0; _--) {
          const me = H + _,
            Oe = u[me],
            rn = u[me + 1],
            on = me + 1 < M ? rn.el || Br(rn) : b;
          wt[_] === 0
            ? P(null, Oe, h, on, g, m, x, v, y)
            : Ee && (q < 0 || _ !== nn[q] ? C(Oe, h, on, 2) : q--);
        }
      }
    },
    C = (c, u, h, b, g = null) => {
      const { el: m, type: x, transition: v, children: y, shapeFlag: _ } = c;
      if (_ & 6) {
        C(c.component.subTree, u, h, b);
        return;
      }
      if (_ & 128) {
        c.suspense.move(u, h, b);
        return;
      }
      if (_ & 64) {
        x.move(c, u, h, st);
        return;
      }
      if (x === ae) {
        n(m, u, h);
        for (let S = 0; S < y.length; S++) C(y[S], u, h, b);
        n(c.anchor, u, h);
        return;
      }
      if (x === Cs) {
        k(c, u, h);
        return;
      }
      if (b !== 2 && _ & 1 && v)
        if (b === 0) v.beforeEnter(m), n(m, u, h), he(() => v.enter(m), g);
        else {
          const { leave: S, delayLeave: O, afterLeave: R } = v,
            H = () => {
              c.ctx.isUnmounted ? r(m) : n(m, u, h);
            },
            W = () => {
              m._isLeaving && m[Gi](!0),
                S(m, () => {
                  H(), R && R();
                });
            };
          O ? O(m, H, W) : W();
        }
      else n(m, u, h);
    },
    I = (c, u, h, b = !1, g = !1) => {
      const {
        type: m,
        props: x,
        ref: v,
        children: y,
        dynamicChildren: _,
        shapeFlag: M,
        patchFlag: S,
        dirs: O,
        cacheIndex: R,
        memo: H,
      } = c;
      if (
        (S === -2 && (g = !1),
        v != null && (We(), Rt(v, null, h, c, !0), Ge()),
        R != null && (u.renderCache[R] = void 0),
        M & 256)
      ) {
        u.ctx.deactivate(c);
        return;
      }
      const W = M & 1 && O,
        q = !Ft(c);
      let Z;
      if ((q && (Z = x && x.onVnodeBeforeUnmount) && Ae(Z, u, c), M & 6))
        ye(c.component, h, b);
      else {
        if (M & 128) {
          c.suspense.unmount(h, b);
          return;
        }
        W && nt(c, null, u, "beforeUnmount"),
          M & 64
            ? c.type.remove(c, u, h, st, b)
            : _ && !_.hasOnce && (m !== ae || (S > 0 && S & 64))
            ? ge(_, u, h, !1, !0)
            : ((m === ae && S & 384) || (!g && M & 16)) && ge(y, u, h),
          b && A(c);
      }
      const se = H != null && R == null;
      ((q && (Z = x && x.onVnodeUnmounted)) || W || se) &&
        he(() => {
          Z && Ae(Z, u, c),
            W && nt(c, null, u, "unmounted"),
            se && (c.el = null);
        }, h);
    },
    A = (c) => {
      const { type: u, el: h, anchor: b, transition: g } = c;
      if (u === ae) {
        z(h, b);
        return;
      }
      if (u === Cs) {
        E(c);
        return;
      }
      const m = () => {
        r(h), g && !g.persisted && g.afterLeave && g.afterLeave();
      };
      if (c.shapeFlag & 1 && g && !g.persisted) {
        const { leave: x, delayLeave: v } = g,
          y = () => x(h, m);
        v ? v(c.el, m, y) : y();
      } else m();
    },
    z = (c, u) => {
      let h;
      for (; c !== u; ) (h = w(c)), r(c), (c = h);
      r(u);
    },
    ye = (c, u, h) => {
      const { bum: b, scope: g, job: m, subTree: x, um: v, m: y, a: _ } = c;
      xn(y),
        xn(_),
        b && _s(b),
        g.stop(),
        m && ((m.flags |= 8), I(x, c, u, h)),
        v && he(v, u),
        he(() => {
          c.isUnmounted = !0;
        }, u);
    },
    ge = (c, u, h, b = !1, g = !1, m = 0) => {
      for (let x = m; x < c.length; x++) I(c[x], u, h, b, g);
    },
    tt = (c) => {
      if (c.shapeFlag & 6) return tt(c.component.subTree);
      if (c.shapeFlag & 128) return c.suspense.next();
      const u = w(c.anchor || c.el),
        h = u && u[ki];
      return h ? w(h) : u;
    };
  let St = !1;
  const $e = (c, u, h) => {
      let b;
      c == null
        ? u._vnode && (I(u._vnode, null, null, !0), (b = u._vnode.component))
        : P(u._vnode || null, c, u, null, null, null, h),
        (u._vnode = c),
        St || ((St = !0), an(b), pr(), (St = !1));
    },
    st = {
      p: P,
      um: I,
      m: C,
      r: A,
      mt: Ze,
      mc: Ce,
      pc: K,
      pbc: He,
      n: tt,
      o: e,
    };
  return { render: $e, hydrate: void 0, createApp: ao($e) };
}
function ws({ type: e, props: t }, s) {
  return (s === "svg" && e === "foreignObject") ||
    (s === "mathml" &&
      e === "annotation-xml" &&
      t &&
      t.encoding &&
      t.encoding.includes("html"))
    ? void 0
    : s;
}
function rt({ effect: e, job: t }, s) {
  s ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
}
function Oo(e, t) {
  return (!e || (e && !e.pendingBranch)) && t && !t.persisted;
}
function Hr(e, t, s = !1) {
  const n = e.children,
    r = t.children;
  if (D(n) && D(r))
    for (let i = 0; i < n.length; i++) {
      const o = n[i];
      let l = r[i];
      l.shapeFlag & 1 &&
        !l.dynamicChildren &&
        ((l.patchFlag <= 0 || l.patchFlag === 32) &&
          ((l = r[i] = Ue(r[i])), (l.el = o.el)),
        !s && l.patchFlag !== -2 && Hr(o, l)),
        l.type === gs &&
          (l.patchFlag === -1 && (l = r[i] = Ue(l)), (l.el = o.el)),
        l.type === Xe && !l.el && (l.el = o.el);
    }
}
function Ao(e) {
  const t = e.slice(),
    s = [0];
  let n, r, i, o, l;
  const f = e.length;
  for (n = 0; n < f; n++) {
    const d = e[n];
    if (d !== 0) {
      if (((r = s[s.length - 1]), e[r] < d)) {
        (t[n] = r), s.push(n);
        continue;
      }
      for (i = 0, o = s.length - 1; i < o; )
        (l = (i + o) >> 1), e[s[l]] < d ? (i = l + 1) : (o = l);
      d < e[s[i]] && (i > 0 && (t[n] = s[i - 1]), (s[i] = n));
    }
  }
  for (i = s.length, o = s[i - 1]; i-- > 0; ) (s[i] = o), (o = t[o]);
  return s;
}
function $r(e) {
  const t = e.subTree.component;
  if (t) return t.asyncDep && !t.asyncResolved ? t : $r(t);
}
function xn(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Br(e) {
  if (e.placeholder) return e.placeholder;
  const t = e.component;
  return t ? Br(t.subTree) : null;
}
const Kr = (e) => e.__isSuspense;
function Mo(e, t) {
  t && t.pendingBranch
    ? D(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : Hi(e);
}
const ae = Symbol.for("v-fgt"),
  gs = Symbol.for("v-txt"),
  Xe = Symbol.for("v-cmt"),
  Cs = Symbol.for("v-stc"),
  jt = [];
let _e = null;
function re(e = !1) {
  jt.push((_e = e ? null : []));
}
function Po() {
  jt.pop(), (_e = jt[jt.length - 1] || null);
}
let Bt = 1;
function Sn(e, t = !1) {
  (Bt += e), e < 0 && _e && t && (_e.hasOnce = !0);
}
function Ur(e) {
  return (
    (e.dynamicChildren = Bt > 0 ? _e || mt : null),
    Po(),
    Bt > 0 && _e && _e.push(e),
    e
  );
}
function ce(e, t, s, n, r, i) {
  return Ur(L(e, t, s, n, r, i, !0));
}
function Ro(e, t, s, n, r) {
  return Ur(ke(e, t, s, n, r, !0));
}
function Vr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Et(e, t) {
  return e.type === t.type && e.key === t.key;
}
const kr = ({ key: e }) => e ?? null,
  Xt = ({ ref: e, ref_key: t, ref_for: s }) => (
    typeof e == "number" && (e = "" + e),
    e != null
      ? ee(e) || oe(e) || j(e)
        ? { i: De, r: e, k: t, f: !!s }
        : e
      : null
  );
function L(
  e,
  t = null,
  s = null,
  n = 0,
  r = null,
  i = e === ae ? 0 : 1,
  o = !1,
  l = !1
) {
  const f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && kr(t),
    ref: t && Xt(t),
    scopeId: mr,
    slotScopeIds: null,
    children: s,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: n,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: De,
  };
  return (
    l
      ? (tn(f, s), i & 128 && e.normalize(f))
      : s && (f.shapeFlag |= ee(s) ? 8 : 16),
    Bt > 0 &&
      !o &&
      _e &&
      (f.patchFlag > 0 || i & 6) &&
      f.patchFlag !== 32 &&
      _e.push(f),
    f
  );
}
const ke = Fo;
function Fo(e, t = null, s = null, n = 0, r = null, i = !1) {
  if (((!e || e === no) && (e = Xe), Vr(e))) {
    const l = xt(e, t, !0);
    return (
      s && tn(l, s),
      Bt > 0 &&
        !i &&
        _e &&
        (l.shapeFlag & 6 ? (_e[_e.indexOf(e)] = l) : _e.push(l)),
      (l.patchFlag = -2),
      l
    );
  }
  if ((Wo(e) && (e = e.__vccOpts), t)) {
    t = Do(t);
    let { class: l, style: f } = t;
    l && !ee(l) && (t.class = us(l)),
      U(f) && (Js(f) && !D(f) && (f = le({}, f)), (t.style = Lt(f)));
  }
  const o = ee(e) ? 1 : Kr(e) ? 128 : Wi(e) ? 64 : U(e) ? 4 : j(e) ? 2 : 0;
  return L(e, t, s, n, r, o, i, !0);
}
function Do(e) {
  return e ? (Js(e) || Rr(e) ? le({}, e) : e) : null;
}
function xt(e, t, s = !1, n = !1) {
  const { props: r, ref: i, patchFlag: o, children: l, transition: f } = e,
    d = t ? Lo(r || {}, t) : r,
    a = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: d,
      key: d && kr(d),
      ref:
        t && t.ref
          ? s && i
            ? D(i)
              ? i.concat(Xt(t))
              : [i, Xt(t)]
            : Xt(t)
          : i,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: l,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== ae ? (o === -1 ? 16 : o | 16) : o,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: f,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && xt(e.ssContent),
      ssFallback: e.ssFallback && xt(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce,
    };
  return f && n && Xs(a, f.clone(a)), a;
}
function jo(e = " ", t = 0) {
  return ke(gs, null, e, t);
}
function wn(e = "", t = !1) {
  return t ? (re(), Ro(Xe, null, e)) : ke(Xe, null, e);
}
function Re(e) {
  return e == null || typeof e == "boolean"
    ? ke(Xe)
    : D(e)
    ? ke(ae, null, e.slice())
    : Vr(e)
    ? Ue(e)
    : ke(gs, null, String(e));
}
function Ue(e) {
  return (e.el === null && e.patchFlag !== -1) || e.memo ? e : xt(e);
}
function tn(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null) t = null;
  else if (D(t)) s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), tn(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !Rr(t)
        ? (t._ctx = De)
        : r === 3 &&
          De &&
          (De.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
    }
  else
    j(t)
      ? ((t = { default: t, _ctx: De }), (s = 32))
      : ((t = String(t)), n & 64 ? ((s = 16), (t = [jo(t)])) : (s = 8));
  (e.children = t), (e.shapeFlag |= s);
}
function Lo(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = us([t.class, n.class]));
      else if (r === "style") t.style = Lt([t.style, n.style]);
      else if (os(r)) {
        const i = t[r],
          o = n[r];
        o && i !== o && !(D(i) && i.includes(o))
          ? (t[r] = i ? [].concat(i, o) : o)
          : o == null && i == null && !ls(r) && (t[r] = o);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function Ae(e, t, s, n = null) {
  Ne(e, t, 7, [s, n]);
}
const No = Ir();
let Ho = 0;
function $o(e, t, s) {
  const n = e.type,
    r = (t ? t.appContext : e.appContext) || No,
    i = {
      uid: Ho++,
      vnode: e,
      type: n,
      parent: t,
      appContext: r,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new oi(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: t ? t.provides : Object.create(r.provides),
      ids: t ? t.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: Dr(n, r),
      emitsOptions: Or(n, r),
      emit: null,
      emitted: null,
      propsDefaults: J,
      inheritAttrs: n.inheritAttrs,
      ctx: J,
      data: J,
      props: J,
      attrs: J,
      slots: J,
      refs: J,
      setupState: J,
      setupContext: null,
      suspense: s,
      suspenseId: s ? s.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    };
  return (
    (i.ctx = { _: i }),
    (i.root = t ? t.root : i),
    (i.emit = po.bind(null, i)),
    e.ce && e.ce(i),
    i
  );
}
let de = null;
const Bo = () => de || De;
let is, Ns;
{
  const e = fs(),
    t = (s, n) => {
      let r;
      return (
        (r = e[s]) || (r = e[s] = []),
        r.push(n),
        (i) => {
          r.length > 1 ? r.forEach((o) => o(i)) : r[0](i);
        }
      );
    };
  (is = t("__VUE_INSTANCE_SETTERS__", (s) => (de = s))),
    (Ns = t("__VUE_SSR_SETTERS__", (s) => (Kt = s)));
}
const kt = (e) => {
    const t = de;
    return (
      is(e),
      e.scope.on(),
      () => {
        e.scope.off(), is(t);
      }
    );
  },
  Cn = () => {
    de && de.scope.off(), is(null);
  };
function Wr(e) {
  return e.vnode.shapeFlag & 4;
}
let Kt = !1;
function Ko(e, t = !1, s = !1) {
  t && Ns(t);
  const { props: n, children: r } = e.vnode,
    i = Wr(e);
  vo(e, n, i, t), Co(e, r, s || t);
  const o = i ? Uo(e, t) : void 0;
  return t && Ns(!1), o;
}
function Uo(e, t) {
  const s = e.type;
  (e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, ro));
  const { setup: n } = s;
  if (n) {
    We();
    const r = (e.setupContext = n.length > 1 ? ko(e) : null),
      i = kt(e),
      o = Vt(n, e, 0, [e.props, r]),
      l = Vn(o);
    if ((Ge(), i(), (l || e.sp) && !Ft(e) && yr(e), l)) {
      if ((o.then(Cn, Cn), t))
        return o
          .then((f) => {
            Tn(e, f);
          })
          .catch((f) => {
            ds(f, e, 0);
          });
      e.asyncDep = o;
    } else Tn(e, o);
  } else Gr(e);
}
function Tn(e, t, s) {
  j(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : U(t) && (e.setupState = ar(t)),
    Gr(e);
}
function Gr(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || je);
  {
    const r = kt(e);
    We();
    try {
      io(e);
    } finally {
      Ge(), r();
    }
  }
}
const Vo = {
  get(e, t) {
    return ie(e, "get", ""), e[t];
  },
};
function ko(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, Vo),
    slots: e.slots,
    emit: e.emit,
    expose: t,
  };
}
function sn(e) {
  return e.exposed
    ? e.exposeProxy ||
        (e.exposeProxy = new Proxy(ar(Ii(e.exposed)), {
          get(t, s) {
            if (s in t) return t[s];
            if (s in Dt) return Dt[s](e);
          },
          has(t, s) {
            return s in t || s in Dt;
          },
        }))
    : e.proxy;
}
function Wo(e) {
  return j(e) && "__vccOpts" in e;
}
const Go = (e, t) => Ri(e, t, Kt),
  zo = "3.5.31";
/**
 * @vue/runtime-dom v3.5.31
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ let Hs;
const En = typeof window < "u" && window.trustedTypes;
if (En)
  try {
    Hs = En.createPolicy("vue", { createHTML: (e) => e });
  } catch {}
const zr = Hs ? (e) => Hs.createHTML(e) : (e) => e,
  qo = "http://www.w3.org/2000/svg",
  Yo = "http://www.w3.org/1998/Math/MathML",
  Ke = typeof document < "u" ? document : null,
  In = Ke && Ke.createElement("template"),
  Jo = {
    insert: (e, t, s) => {
      t.insertBefore(e, s || null);
    },
    remove: (e) => {
      const t = e.parentNode;
      t && t.removeChild(e);
    },
    createElement: (e, t, s, n) => {
      const r =
        t === "svg"
          ? Ke.createElementNS(qo, e)
          : t === "mathml"
          ? Ke.createElementNS(Yo, e)
          : s
          ? Ke.createElement(e, { is: s })
          : Ke.createElement(e);
      return (
        e === "select" &&
          n &&
          n.multiple != null &&
          r.setAttribute("multiple", n.multiple),
        r
      );
    },
    createText: (e) => Ke.createTextNode(e),
    createComment: (e) => Ke.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => Ke.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, "");
    },
    insertStaticContent(e, t, s, n, r, i) {
      const o = s ? s.previousSibling : t.lastChild;
      if (r && (r === i || r.nextSibling))
        for (
          ;
          t.insertBefore(r.cloneNode(!0), s),
            !(r === i || !(r = r.nextSibling));

        );
      else {
        In.innerHTML = zr(
          n === "svg"
            ? `<svg>${e}</svg>`
            : n === "mathml"
            ? `<math>${e}</math>`
            : e
        );
        const l = In.content;
        if (n === "svg" || n === "mathml") {
          const f = l.firstChild;
          for (; f.firstChild; ) l.appendChild(f.firstChild);
          l.removeChild(f);
        }
        t.insertBefore(l, s);
      }
      return [
        o ? o.nextSibling : t.firstChild,
        s ? s.previousSibling : t.lastChild,
      ];
    },
  },
  Qo = Symbol("_vtc");
function Xo(e, t, s) {
  const n = e[Qo];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")),
    t == null
      ? e.removeAttribute("class")
      : s
      ? e.setAttribute("class", t)
      : (e.className = t);
}
const On = Symbol("_vod"),
  Zo = Symbol("_vsh"),
  el = Symbol(""),
  tl = /(?:^|;)\s*display\s*:/;
function sl(e, t, s) {
  const n = e.style,
    r = ee(s);
  let i = !1;
  if (s && !r) {
    if (t)
      if (ee(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          s[l] == null && Zt(n, l, "");
        }
      else for (const o in t) s[o] == null && Zt(n, o, "");
    for (const o in s) o === "display" && (i = !0), Zt(n, o, s[o]);
  } else if (r) {
    if (t !== s) {
      const o = n[el];
      o && (s += ";" + o), (n.cssText = s), (i = tl.test(s));
    }
  } else t && e.removeAttribute("style");
  On in e && ((e[On] = i ? n.display : ""), e[Zo] && (n.display = "none"));
}
const An = /\s*!important$/;
function Zt(e, t, s) {
  if (D(s)) s.forEach((n) => Zt(e, t, n));
  else if ((s == null && (s = ""), t.startsWith("--"))) e.setProperty(t, s);
  else {
    const n = nl(e, t);
    An.test(s)
      ? e.setProperty(ct(n), s.replace(An, ""), "important")
      : (e[n] = s);
  }
}
const Mn = ["Webkit", "Moz", "ms"],
  Ts = {};
function nl(e, t) {
  const s = Ts[t];
  if (s) return s;
  let n = ve(t);
  if (n !== "filter" && n in e) return (Ts[t] = n);
  n = Gn(n);
  for (let r = 0; r < Mn.length; r++) {
    const i = Mn[r] + n;
    if (i in e) return (Ts[t] = i);
  }
  return t;
}
const Pn = "http://www.w3.org/1999/xlink";
function Rn(e, t, s, n, r, i = ri(t)) {
  n && t.startsWith("xlink:")
    ? s == null
      ? e.removeAttributeNS(Pn, t.slice(6, t.length))
      : e.setAttributeNS(Pn, t, s)
    : s == null || (i && !qn(s))
    ? e.removeAttribute(t)
    : e.setAttribute(t, i ? "" : Le(s) ? String(s) : s);
}
function Fn(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? zr(s) : s);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && !i.includes("-")) {
    const l = i === "OPTION" ? e.getAttribute("value") || "" : e.value,
      f = s == null ? (e.type === "checkbox" ? "on" : "") : String(s);
    (l !== f || !("_value" in e)) && (e.value = f),
      s == null && e.removeAttribute(t),
      (e._value = s);
    return;
  }
  let o = !1;
  if (s === "" || s == null) {
    const l = typeof e[t];
    l === "boolean"
      ? (s = qn(s))
      : s == null && l === "string"
      ? ((s = ""), (o = !0))
      : l === "number" && ((s = 0), (o = !0));
  }
  try {
    e[t] = s;
  } catch {}
  o && e.removeAttribute(r || t);
}
function rl(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function il(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Dn = Symbol("_vei");
function ol(e, t, s, n, r = null) {
  const i = e[Dn] || (e[Dn] = {}),
    o = i[t];
  if (n && o) o.value = n;
  else {
    const [l, f] = ll(t);
    if (n) {
      const d = (i[t] = ul(n, r));
      rl(e, l, d, f);
    } else o && (il(e, l, o, f), (i[t] = void 0));
  }
}
const jn = /(?:Once|Passive|Capture)$/;
function ll(e) {
  let t;
  if (jn.test(e)) {
    t = {};
    let n;
    for (; (n = e.match(jn)); )
      (e = e.slice(0, e.length - n[0].length)), (t[n[0].toLowerCase()] = !0);
  }
  return [e[2] === ":" ? e.slice(3) : ct(e.slice(2)), t];
}
let Es = 0;
const cl = Promise.resolve(),
  fl = () => Es || (cl.then(() => (Es = 0)), (Es = Date.now()));
function ul(e, t) {
  const s = (n) => {
    if (!n._vts) n._vts = Date.now();
    else if (n._vts <= s.attached) return;
    Ne(al(n, s.value), t, 5, [n]);
  };
  return (s.value = e), (s.attached = fl()), s;
}
function al(e, t) {
  if (D(t)) {
    const s = e.stopImmediatePropagation;
    return (
      (e.stopImmediatePropagation = () => {
        s.call(e), (e._stopped = !0);
      }),
      t.map((n) => (r) => !r._stopped && n && n(r))
    );
  } else return t;
}
const Ln = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    e.charCodeAt(2) > 96 &&
    e.charCodeAt(2) < 123,
  dl = (e, t, s, n, r, i) => {
    const o = r === "svg";
    t === "class"
      ? Xo(e, n, o)
      : t === "style"
      ? sl(e, s, n)
      : os(t)
      ? ls(t) || ol(e, t, s, n, i)
      : (
          t[0] === "."
            ? ((t = t.slice(1)), !0)
            : t[0] === "^"
            ? ((t = t.slice(1)), !1)
            : hl(e, t, n, o)
        )
      ? (Fn(e, t, n),
        !e.tagName.includes("-") &&
          (t === "value" || t === "checked" || t === "selected") &&
          Rn(e, t, n, o, i, t !== "value"))
      : e._isVueCE &&
        (pl(e, t) || (e._def.__asyncLoader && (/[A-Z]/.test(t) || !ee(n))))
      ? Fn(e, ve(t), n, i, t)
      : (t === "true-value"
          ? (e._trueValue = n)
          : t === "false-value" && (e._falseValue = n),
        Rn(e, t, n, o));
  };
function hl(e, t, s, n) {
  if (n)
    return !!(
      t === "innerHTML" ||
      t === "textContent" ||
      (t in e && Ln(t) && j(s))
    );
  if (
    t === "spellcheck" ||
    t === "draggable" ||
    t === "translate" ||
    t === "autocorrect" ||
    (t === "sandbox" && e.tagName === "IFRAME") ||
    t === "form" ||
    (t === "list" && e.tagName === "INPUT") ||
    (t === "type" && e.tagName === "TEXTAREA")
  )
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Ln(t) && ee(s) ? !1 : t in e;
}
function pl(e, t) {
  const s = e._def.props;
  if (!s) return !1;
  const n = ve(t);
  return Array.isArray(s)
    ? s.some((r) => ve(r) === n)
    : Object.keys(s).some((r) => ve(r) === n);
}
const gl = le({ patchProp: dl }, Jo);
let Nn;
function ml() {
  return Nn || (Nn = Eo(gl));
}
const _l = (...e) => {
  const t = ml().createApp(...e),
    { mount: s } = t;
  return (
    (t.mount = (n) => {
      const r = yl(n);
      if (!r) return;
      const i = t._component;
      !j(i) && !i.render && !i.template && (i.template = r.innerHTML),
        r.nodeType === 1 && (r.textContent = "");
      const o = s(r, !1, bl(r));
      return (
        r instanceof Element &&
          (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")),
        o
      );
    }),
    t
  );
};
function bl(e) {
  if (e instanceof SVGElement) return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function yl(e) {
  return ee(e) ? document.querySelector(e) : e;
}
const vl = "/assets/branding/logo.png",
  xl = "/assets/video/video.MP4",
  Sl = {
    key: 0,
    class: "loader-overlay",
    role: "status",
    "aria-live": "polite",
  },
  wl = { class: "loader-spiral", "aria-hidden": "true" },
  Cl = ["src", "alt"],
  Tl = { class: "top-strip section-frame", "aria-label": "Desktop strip" },
  El = { key: 0, class: "copy-notice", role: "status", "aria-live": "polite" },
  Il = { class: "social-dock", "aria-label": "Social links" },
  Ol = ["href", "aria-label", "title"],
  Al = ["src", "alt"],
  Ml = {
    key: 1,
    class: "social-icon",
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
  },
  Pl = ["d"],
  Rl = {
    id: "gallery",
    class: "gallery section-frame",
    "aria-label": "Image gallery",
  },
  Fl = { key: 0, class: "gallery-board", role: "list" },
  Dl = ["src", "alt"],
  jl = { key: 1, class: "gallery-grid" },
  Ll = ["src", "alt"],
  Nl = {
    id: "tokenomics",
    class: "tokenomics section-frame",
    "aria-label": "Tokenomics",
  },
  Hl = { class: "tokenomics-grid" },
  $l = { class: "tokenomics-label" },
  Bl = { class: "tokenomics-value" },
  Hn = "froggy-last-background-index",
  Is = "9Jfs2LUQzqk8z7m81yVD4Ewytacu5DqvZib3M9NYpump",
  pt = 4,
  $n = 16,
  Kl = 1100,
  Bn = 4,
  Ul = "(min-width: 1024px)",
  Vl = {
    __name: "App",
    setup(e) {
      const s = [
          ...[
            "2026-03-26 21.47.46.jpg",
            "2026-03-26 21.47.57.jpg",
            "2026-03-26 21.48.00.jpg",
            "2026-03-26 21.48.03.jpg",
            "2026-03-27 11.46.58.jpg",
            "2026-03-27 11.47.00.jpg",
            "2026-03-27 11.47.02.jpg",
            "2026-03-27 11.47.03.jpg",
            "2026-03-27 11.47.04.jpg",
            "2026-03-27 11.47.06.jpg",
            "2026-03-27 11.47.07.jpg",
            "2026-03-27 11.47.09.jpg",
            "2026-03-27 11.47.10.jpg",
            "2026-03-27 11.47.16.jpg",
            "2026-03-27 11.47.22.jpg",
            "2026-03-27 11.47.25.jpg",
            "2026-03-27 11.47.30.jpg",
            "2026-03-27 11.47.33.jpg",
            "2026-03-27 11.47.36.jpg",
            "2026-03-27 11.47.39.jpg",
          ],
        ]
          .sort((C, I) => C.localeCompare(I))
          .map((C, I) => ({
            name: C,
            src: `/assets/images/${encodeURIComponent(C)}`,
            alt: `Froggy meme image ${I + 1} - ${C}`,
          })),
        n = [
          {
            id: "telegram",
            label: "Telegram",
            href: "https://t.me/froggycoinportal",
            iconType: "svg",
            icon: "telegram",
          },
          {
            id: "twitter",
            label: "X",
            href: "https://x.com/Froggy_solana_",
            iconType: "svg",
            icon: "x",
          },
          {
            id: "dexscreener",
            label: "DexScreener",
            href: "https://dexscreener.com/solana/akx2nsjhbpcfq9xlachkvuegux8oaztsavabuzgtxqvh",
            iconType: "image",
            iconSrc: "/assets/branding/dexscreener.png",
          },
          {
            id: "dextools",
            label: "DEXTools",
            href: "https://www.dextools.io/app/token/froggycoinsol",
            iconType: "image",
            iconSrc: "/assets/branding/dextools.png",
          },
          {
            id: "coinmarketcap",
            label: "CoinMarketCap",
            href: "#",
            iconType: "image",
            iconSrc: "/assets/branding/coinmarketcap.png",
          },
        ],
        r = [
          { id: "supply", label: "Total Supply", value: "1,000,000,000 FROG" },
          { id: "tax", label: "Buy Tax / Sell Tax", value: "0% / 0%" },
          { id: "community", label: "Community Rewards", value: "SOON" },
        ],
        i = s,
        o = [
          "/assets/background.png",
          "/assets/background2.png",
          "/assets/background3.png",
        ],
        l = {
          telegram:
            "M18.384 4.344 3.429 10.111c-1.021.41-1.015.978-.186 1.232l3.839 1.197 8.883-5.603c.419-.255.8-.118.486.16l-7.199 6.495-.279 4.125c.409 0 .589-.188.818-.41l1.966-1.911 4.09 3.026c.752.414 1.294.201 1.48-.698l2.548-12.01c.273-1.102-.417-1.602-1.311-1.193z",
          x: "M4.5 4h3.9l3.6 5.1L16.4 4h3.1l-5.8 6.6L20 20h-3.9l-4.1-5.7L7 20H3.9l6.4-7.2z",
        },
        f = ht("");
      let d;
      const a = ht(!0),
        p = ht(""),
        w = ht(!1),
        T = ht([]),
        N = ht([]);
      let P,
        X,
        V,
        F = 0,
        k = 0,
        E,
        G;
      const we = () => {
          const C = o.length;
          if (C === 0) return;
          const I = window.localStorage.getItem(Hn),
            A = Number.parseInt(I ?? "-1", 10);
          let z = Math.floor(Math.random() * C);
          C > 1 &&
            Number.isInteger(A) &&
            A >= 0 &&
            A < C &&
            z === A &&
            (z = (A + 1 + Math.floor(Math.random() * (C - 1))) % C),
            window.localStorage.setItem(Hn, String(z));
          const ye = o[z];
          document.documentElement.style.setProperty(
            "--dynamic-bg-image",
            `url("${ye}")`
          );
        },
        ne = (C) => ((C % 9) - 4) * 1.2,
        Ce = (C, I) => ({
          id: `board-${k++}`,
          image: C,
          slotIndex: I,
          zIndex: 5,
          rotation: ne(I + 1),
          depth: -Math.floor(I / pt) * 8,
          isMoving: !1,
        }),
        ft = (C, I) => {
          C.forEach((A, z) => {
            (A.isMoving = !1),
              (A.zIndex = 5 + (pt - Math.floor(A.slotIndex / pt))),
              (A.rotation = ne(I + z + A.slotIndex)),
              (A.depth = -Math.floor(A.slotIndex / pt) * 8);
          });
        },
        He = () => {
          const C = s.slice(0, $n),
            I = s.slice($n);
          (T.value = C.map((A, z) => Ce(A, z))), (N.value = [...I]), (F = 0);
        },
        Ye = () => {
          window.clearInterval(V);
        },
        ut = () => {
          if (T.value.length < 2) return;
          F += 1;
          const C = T.value.map((ge) => ({ ...ge }));
          ft(C, F);
          const I = F % C.length,
            A = (I + 5 + (F % 3)) % C.length,
            z = C[I],
            ye = C[A];
          if (z && ye && z.id !== ye.id) {
            const ge = z.slotIndex;
            (z.slotIndex = ye.slotIndex),
              (ye.slotIndex = ge),
              (z.isMoving = !0),
              (z.zIndex = 120 + (F % 6)),
              (z.depth = 58),
              (z.rotation = ne(F * 3) + 4),
              (ye.zIndex = 40 + (F % 6)),
              (ye.depth = 20),
              (ye.rotation = ne(F * 2) - 2);
          }
          if (F % Bn === 0 && N.value.length > 0) {
            const ge = [...N.value],
              tt = ge.shift();
            if (tt) {
              const St = Math.floor(F / Bn) % C.length,
                $e = C[St],
                st = $e.image;
              ($e.image = tt),
                ($e.isMoving = !0),
                ($e.zIndex = 145),
                ($e.depth = 62),
                ($e.rotation = ne(F * 4)),
                ge.push(st),
                (N.value = ge);
            }
          }
          T.value = C;
        },
        at = () => {
          Ye(), (V = window.setInterval(ut, Kl));
        },
        Ze = (C) => {
          if (C !== w.value) {
            if (((w.value = C), C)) {
              He(), at();
              return;
            }
            Ye(), (T.value = []), (N.value = []);
          }
        },
        Wt = (C) => ({
          "--row": String(Math.floor(C.slotIndex / pt)),
          "--col": String(C.slotIndex % pt),
          "--tilt": `${C.rotation}deg`,
          "--depth": `${C.depth}px`,
          "--scale": C.isMoving ? "1.08" : "1",
          zIndex: C.zIndex,
        }),
        te = (C) => {
          (f.value = C),
            clearTimeout(d),
            (d = setTimeout(() => {
              f.value = "";
            }, 1800));
        },
        Q = async () => {
          var C;
          try {
            if ((C = navigator.clipboard) != null && C.writeText)
              await navigator.clipboard.writeText(Is);
            else {
              const I = document.createElement("textarea");
              (I.value = Is),
                (I.style.position = "fixed"),
                (I.style.opacity = "0"),
                document.body.appendChild(I),
                I.focus(),
                I.select(),
                document.execCommand("copy"),
                document.body.removeChild(I);
            }
            te("Copied!");
          } catch {
            te("Copy failed");
          }
        },
        K = () => {
          window.clearTimeout(P);
        },
        Te = (C = "") => {
          (p.value = C),
            (a.value = !0),
            K(),
            (P = window.setTimeout(() => {
              if (((a.value = !1), p.value)) {
                const I = document.getElementById(p.value);
                I && I.scrollIntoView({ behavior: "smooth", block: "start" });
              }
              p.value = "";
            }, 3e3));
        },
        et = (C) => {
          if (!(C.target instanceof Element)) return;
          const I = C.target.closest('a[href^="#"]');
          if (!I) return;
          const A = I.getAttribute("href");
          if (!A || A === "#") return;
          const z = A.slice(1).trim();
          !z || !document.getElementById(z) || (C.preventDefault(), Te(z));
        };
      return (
        Sr(() => {
          we(),
            (X = Qt(
              a,
              (C) => {
                document.body.classList.toggle("loader-active", C);
              },
              { immediate: !0 }
            )),
            (E = window.matchMedia(Ul)),
            (G = (C) => {
              Ze(C.matches);
            }),
            E.addEventListener
              ? E.addEventListener("change", G)
              : E.addListener(G),
            Ze(E.matches),
            document.addEventListener("click", et),
            Te();
        }),
        wr(() => {
          Ze(!1),
            E &&
              G &&
              (E.removeEventListener
                ? E.removeEventListener("change", G)
                : E.removeListener(G)),
            document.removeEventListener("click", et),
            K(),
            clearTimeout(d),
            X && X(),
            document.body.classList.remove("loader-active");
        }),
        (C, I) => (
          re(),
          ce(
            ae,
            null,
            [
              a.value
                ? (re(),
                  ce("div", Sl, [
                    L("div", wl, [
                      (re(!0),
                      ce(
                        ae,
                        null,
                        Tt(
                          Yt(i),
                          (A, z) => (
                            re(),
                            ce(
                              "img",
                              {
                                key: `loader-${A.name}`,
                                class: "loader-sticker",
                                src: A.src,
                                alt: A.alt,
                                style: Lt({
                                  "--i": z,
                                  "--offset": z - (Yt(i).length - 1) / 2,
                                }),
                              },
                              null,
                              12,
                              Cl
                            )
                          )
                        ),
                        128
                      )),
                    ]),
                  ]))
                : wn("", !0),
              L(
                "main",
                {
                  class: us(["page-shell", { "page-shell--blocked": a.value }]),
                },
                [
                  L("section", Tl, [
                    I[0] ||
                      (I[0] = L(
                        "div",
                        { class: "strip-badge" },
                        [
                          L("span", { class: "strip-dot" }),
                          L("span", { class: "strip-text" }, "FROGGY"),
                        ],
                        -1
                      )),
                    L(
                      "button",
                      { class: "contract-chip", type: "button", onClick: Q },
                      It(Is)
                    ),
                    f.value ? (re(), ce("p", El, It(f.value), 1)) : wn("", !0),
                    L("nav", Il, [
                      (re(),
                      ce(
                        ae,
                        null,
                        Tt(n, (A) =>
                          L(
                            "a",
                            {
                              key: A.id,
                              class: "social-btn",
                              href: A.href,
                              "aria-label": A.label,
                              title: A.label,
                            },
                            [
                              A.iconType === "image"
                                ? (re(),
                                  ce(
                                    "img",
                                    {
                                      key: 0,
                                      class: "social-icon-image",
                                      src: A.iconSrc,
                                      alt: A.label,
                                      loading: "lazy",
                                      decoding: "async",
                                    },
                                    null,
                                    8,
                                    Al
                                  ))
                                : (re(),
                                  ce("svg", Ml, [
                                    L("path", { d: l[A.icon] }, null, 8, Pl),
                                  ])),
                            ],
                            8,
                            Ol
                          )
                        ),
                        64
                      )),
                    ]),
                  ]),
                  I[3] ||
                    (I[3] = L(
                      "section",
                      { class: "hero section-frame" },
                      [
                        L("img", {
                          class: "brand-logo",
                          src: vl,
                          alt: "Froggy logo",
                        }),
                        L("p", { class: "eyebrow" }, "FROGGY"),
                        L("h1", null, "Ribbit Loud. Meme Hard. Stay Froggy."),
                        L(
                          "a",
                          { class: "jump-link", href: "#gallery" },
                          "See The Full Meme Collection"
                        ),
                      ],
                      -1
                    )),
                  I[4] ||
                    (I[4] = L(
                      "section",
                      {
                        class: "video section-frame",
                        "aria-label": "Featured video",
                      },
                      [
                        L("div", { class: "section-title-wrap" }, [
                          L("p", { class: "eyebrow" }, "FEATURED LOOP"),
                          L("h2", null, "Froggy In Motion"),
                        ]),
                        L("video", {
                          class: "featured-video",
                          src: xl,
                          autoplay: "",
                          muted: "",
                          loop: "",
                          playsinline: "",
                          controls: "",
                        }),
                      ],
                      -1
                    )),
                  L("section", Rl, [
                    I[1] ||
                      (I[1] = L(
                        "div",
                        { class: "section-title-wrap" },
                        [
                          L("p", { class: "eyebrow" }, "IMAGE DROP"),
                          L("h2", null, "Chronological Meme Gallery"),
                        ],
                        -1
                      )),
                    w.value
                      ? (re(),
                        ce("div", Fl, [
                          (re(!0),
                          ce(
                            ae,
                            null,
                            Tt(
                              T.value,
                              (A) => (
                                re(),
                                ce(
                                  "article",
                                  {
                                    key: A.id,
                                    class: "gallery-board-card",
                                    style: Lt(Wt(A)),
                                  },
                                  [
                                    L(
                                      "img",
                                      {
                                        class: "gallery-board-image",
                                        src: A.image.src,
                                        alt: A.image.alt,
                                        loading: "lazy",
                                        decoding: "async",
                                      },
                                      null,
                                      8,
                                      Dl
                                    ),
                                  ],
                                  4
                                )
                              )
                            ),
                            128
                          )),
                        ]))
                      : (re(),
                        ce("div", jl, [
                          (re(!0),
                          ce(
                            ae,
                            null,
                            Tt(
                              Yt(s),
                              (A) => (
                                re(),
                                ce(
                                  "article",
                                  { key: A.name, class: "image-card" },
                                  [
                                    L(
                                      "img",
                                      {
                                        class: "gallery-image",
                                        src: A.src,
                                        alt: A.alt,
                                        loading: "lazy",
                                        decoding: "async",
                                      },
                                      null,
                                      8,
                                      Ll
                                    ),
                                  ]
                                )
                              )
                            ),
                            128
                          )),
                        ])),
                  ]),
                  L("section", Nl, [
                    I[2] ||
                      (I[2] = L(
                        "div",
                        { class: "section-title-wrap" },
                        [L("p", { class: "eyebrow" }, "TOKENOMICS")],
                        -1
                      )),
                    L("div", Hl, [
                      (re(),
                      ce(
                        ae,
                        null,
                        Tt(r, (A) =>
                          L(
                            "article",
                            { key: A.id, class: "tokenomics-card" },
                            [
                              L("p", $l, It(A.label), 1),
                              L("p", Bl, It(A.value), 1),
                            ]
                          )
                        ),
                        64
                      )),
                    ]),
                  ]),
                  I[5] ||
                    (I[5] = L(
                      "footer",
                      { class: "site-footer section-frame" },
                      [
                        L("p", { class: "footer-line" }, "FROGGY"),
                        L(
                          "p",
                          { class: "footer-line" },
                          "All memes. All green. All ribbit."
                        ),
                      ],
                      -1
                    )),
                ],
                2
              ),
            ],
            64
          )
        )
      );
    },
  };
_l(Vl).mount("#app");
