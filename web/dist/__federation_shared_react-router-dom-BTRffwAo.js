import { importShared as Ue, __tla as __tla_0 } from "./__federation_fn_import-BTVNTr_F.js";
import { _, h as Rt } from "./hoist-non-react-statics.cjs-DMw8efUy.js";
import { g as at } from "./_commonjsHelpers-CqkleIqs.js";
let Dn, Bn, Cn, On, Wn, Ln, An, Mn, Pe, Un, _n, tt, Ee, In, Pn, Nn, jn, Hn;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  function Le(e, t) {
    return Le = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, r) {
      return n.__proto__ = r, n;
    }, Le(e, t);
  }
  function J(e, t) {
    e.prototype = Object.create(t.prototype), e.prototype.constructor = e, Le(e, t);
  }
  var st = {
    exports: {}
  }, St = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED", Tt = St, $t = Tt;
  function ct() {
  }
  function ut() {
  }
  ut.resetWarningCache = ct;
  var Ot = function() {
    function e(r, o, i, c, s, f) {
      if (f !== $t) {
        var a = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
        throw a.name = "Invariant Violation", a;
      }
    }
    e.isRequired = e;
    function t() {
      return e;
    }
    var n = {
      array: e,
      bigint: e,
      bool: e,
      func: e,
      number: e,
      object: e,
      string: e,
      symbol: e,
      any: e,
      arrayOf: t,
      element: e,
      elementType: e,
      instanceOf: t,
      node: e,
      objectOf: t,
      oneOf: t,
      oneOfType: t,
      shape: t,
      exact: t,
      checkPropTypes: ut,
      resetWarningCache: ct
    };
    return n.PropTypes = n, n;
  };
  st.exports = Ot();
  var Lt = st.exports;
  const Ke = at(Lt);
  function se(e) {
    return e.charAt(0) === "/";
  }
  function Re(e, t) {
    for (var n = t, r = n + 1, o = e.length; r < o; n += 1, r += 1) e[n] = e[r];
    e.pop();
  }
  function At(e, t) {
    t === void 0 && (t = "");
    var n = e && e.split("/") || [], r = t && t.split("/") || [], o = e && se(e), i = t && se(t), c = o || i;
    if (e && se(e) ? r = n : n.length && (r.pop(), r = r.concat(n)), !r.length) return "/";
    var s;
    if (r.length) {
      var f = r[r.length - 1];
      s = f === "." || f === ".." || f === "";
    } else s = false;
    for (var a = 0, u = r.length; u >= 0; u--) {
      var l = r[u];
      l === "." ? Re(r, u) : l === ".." ? (Re(r, u), a++) : a && (Re(r, u), a--);
    }
    if (!c) for (; a--; a) r.unshift("..");
    c && r[0] !== "" && (!r[0] || !se(r[0])) && r.unshift("");
    var h = r.join("/");
    return s && h.substr(-1) !== "/" && (h += "/"), h;
  }
  function ke(e) {
    return e.valueOf ? e.valueOf() : Object.prototype.valueOf.call(e);
  }
  function ce(e, t) {
    if (e === t) return true;
    if (e == null || t == null) return false;
    if (Array.isArray(e)) return Array.isArray(t) && e.length === t.length && e.every(function(o, i) {
      return ce(o, t[i]);
    });
    if (typeof e == "object" || typeof t == "object") {
      var n = ke(e), r = ke(t);
      return n !== e || r !== t ? ce(n, r) : Object.keys(Object.assign({}, e, t)).every(function(o) {
        return ce(e[o], t[o]);
      });
    }
    return false;
  }
  var Mt = "Invariant failed";
  function X(e, t) {
    throw new Error(Mt);
  }
  function ie(e) {
    return e.charAt(0) === "/" ? e : "/" + e;
  }
  function ze(e) {
    return e.charAt(0) === "/" ? e.substr(1) : e;
  }
  function Ut(e, t) {
    return e.toLowerCase().indexOf(t.toLowerCase()) === 0 && "/?#".indexOf(e.charAt(t.length)) !== -1;
  }
  function ft(e, t) {
    return Ut(e, t) ? e.substr(t.length) : e;
  }
  function lt(e) {
    return e.charAt(e.length - 1) === "/" ? e.slice(0, -1) : e;
  }
  function _t(e) {
    var t = e || "/", n = "", r = "", o = t.indexOf("#");
    o !== -1 && (r = t.substr(o), t = t.substr(0, o));
    var i = t.indexOf("?");
    return i !== -1 && (n = t.substr(i), t = t.substr(0, i)), {
      pathname: t,
      search: n === "?" ? "" : n,
      hash: r === "#" ? "" : r
    };
  }
  function B(e) {
    var t = e.pathname, n = e.search, r = e.hash, o = t || "/";
    return n && n !== "?" && (o += n.charAt(0) === "?" ? n : "?" + n), r && r !== "#" && (o += r.charAt(0) === "#" ? r : "#" + r), o;
  }
  function N(e, t, n, r) {
    var o;
    typeof e == "string" ? (o = _t(e), o.state = t) : (o = _({}, e), o.pathname === void 0 && (o.pathname = ""), o.search ? o.search.charAt(0) !== "?" && (o.search = "?" + o.search) : o.search = "", o.hash ? o.hash.charAt(0) !== "#" && (o.hash = "#" + o.hash) : o.hash = "", t !== void 0 && o.state === void 0 && (o.state = t));
    try {
      o.pathname = decodeURI(o.pathname);
    } catch (i) {
      throw i instanceof URIError ? new URIError('Pathname "' + o.pathname + '" could not be decoded. This is likely caused by an invalid percent-encoding.') : i;
    }
    return n && (o.key = n), r ? o.pathname ? o.pathname.charAt(0) !== "/" && (o.pathname = At(o.pathname, r.pathname)) : o.pathname = r.pathname : o.pathname || (o.pathname = "/"), o;
  }
  function Ht(e, t) {
    return e.pathname === t.pathname && e.search === t.search && e.hash === t.hash && e.key === t.key && ce(e.state, t.state);
  }
  function _e() {
    var e = null;
    function t(c) {
      return e = c, function() {
        e === c && (e = null);
      };
    }
    function n(c, s, f, a) {
      if (e != null) {
        var u = typeof e == "function" ? e(c, s) : e;
        typeof u == "string" ? typeof f == "function" ? f(u, a) : a(true) : a(u !== false);
      } else a(true);
    }
    var r = [];
    function o(c) {
      var s = true;
      function f() {
        s && c.apply(void 0, arguments);
      }
      return r.push(f), function() {
        s = false, r = r.filter(function(a) {
          return a !== f;
        });
      };
    }
    function i() {
      for (var c = arguments.length, s = new Array(c), f = 0; f < c; f++) s[f] = arguments[f];
      r.forEach(function(a) {
        return a.apply(void 0, s);
      });
    }
    return {
      setPrompt: t,
      confirmTransitionTo: n,
      appendListener: o,
      notifyListeners: i
    };
  }
  var ht = !!(typeof window < "u" && window.document && window.document.createElement);
  function pt(e, t) {
    t(window.confirm(e));
  }
  function It() {
    var e = window.navigator.userAgent;
    return (e.indexOf("Android 2.") !== -1 || e.indexOf("Android 4.0") !== -1) && e.indexOf("Mobile Safari") !== -1 && e.indexOf("Chrome") === -1 && e.indexOf("Windows Phone") === -1 ? false : window.history && "pushState" in window.history;
  }
  function Nt() {
    return window.navigator.userAgent.indexOf("Trident") === -1;
  }
  function jt() {
    return window.navigator.userAgent.indexOf("Firefox") === -1;
  }
  function Dt(e) {
    return e.state === void 0 && navigator.userAgent.indexOf("CriOS") === -1;
  }
  var Ge = "popstate", Ve = "hashchange";
  function Je() {
    try {
      return window.history.state || {};
    } catch {
      return {};
    }
  }
  function Bt(e) {
    e === void 0 && (e = {}), ht || X();
    var t = window.history, n = It(), r = !Nt(), o = e, i = o.forceRefresh, c = i === void 0 ? false : i, s = o.getUserConfirmation, f = s === void 0 ? pt : s, a = o.keyLength, u = a === void 0 ? 6 : a, l = e.basename ? lt(ie(e.basename)) : "";
    function h(v) {
      var p = v || {}, w = p.key, m = p.state, b = window.location, U = b.pathname, F = b.search, G = b.hash, k = U + F + G;
      return l && (k = ft(k, l)), N(k, m, w);
    }
    function d() {
      return Math.random().toString(36).substr(2, u);
    }
    var g = _e();
    function C(v) {
      _(K, v), K.length = t.length, g.notifyListeners(K.location, K.action);
    }
    function S(v) {
      Dt(v) || j(h(v.state));
    }
    function T() {
      j(h(Je()));
    }
    var M = false;
    function j(v) {
      if (M) M = false, C();
      else {
        var p = "POP";
        g.confirmTransitionTo(v, p, f, function(w) {
          w ? C({
            action: p,
            location: v
          }) : D(v);
        });
      }
    }
    function D(v) {
      var p = K.location, w = R.indexOf(p.key);
      w === -1 && (w = 0);
      var m = R.indexOf(v.key);
      m === -1 && (m = 0);
      var b = w - m;
      b && (M = true, $(b));
    }
    var H = h(Je()), R = [
      H.key
    ];
    function y(v) {
      return l + B(v);
    }
    function x(v, p) {
      var w = "PUSH", m = N(v, p, d(), K.location);
      g.confirmTransitionTo(m, w, f, function(b) {
        if (b) {
          var U = y(m), F = m.key, G = m.state;
          if (n) if (t.pushState({
            key: F,
            state: G
          }, null, U), c) window.location.href = U;
          else {
            var k = R.indexOf(K.location.key), Z = R.slice(0, k + 1);
            Z.push(m.key), R = Z, C({
              action: w,
              location: m
            });
          }
          else window.location.href = U;
        }
      });
    }
    function A(v, p) {
      var w = "REPLACE", m = N(v, p, d(), K.location);
      g.confirmTransitionTo(m, w, f, function(b) {
        if (b) {
          var U = y(m), F = m.key, G = m.state;
          if (n) if (t.replaceState({
            key: F,
            state: G
          }, null, U), c) window.location.replace(U);
          else {
            var k = R.indexOf(K.location.key);
            k !== -1 && (R[k] = m.key), C({
              action: w,
              location: m
            });
          }
          else window.location.replace(U);
        }
      });
    }
    function $(v) {
      t.go(v);
    }
    function O() {
      $(-1);
    }
    function Y() {
      $(1);
    }
    var Q = 0;
    function W(v) {
      Q += v, Q === 1 && v === 1 ? (window.addEventListener(Ge, S), r && window.addEventListener(Ve, T)) : Q === 0 && (window.removeEventListener(Ge, S), r && window.removeEventListener(Ve, T));
    }
    var I = false;
    function te(v) {
      v === void 0 && (v = false);
      var p = g.setPrompt(v);
      return I || (W(1), I = true), function() {
        return I && (I = false, W(-1)), p();
      };
    }
    function Ce(v) {
      var p = g.appendListener(v);
      return W(1), function() {
        W(-1), p();
      };
    }
    var K = {
      length: t.length,
      action: "POP",
      location: H,
      createHref: y,
      push: x,
      replace: A,
      go: $,
      goBack: O,
      goForward: Y,
      block: te,
      listen: Ce
    };
    return K;
  }
  var Xe = "hashchange", Wt = {
    hashbang: {
      encodePath: function(t) {
        return t.charAt(0) === "!" ? t : "!/" + ze(t);
      },
      decodePath: function(t) {
        return t.charAt(0) === "!" ? t.substr(1) : t;
      }
    },
    noslash: {
      encodePath: ze,
      decodePath: ie
    },
    slash: {
      encodePath: ie,
      decodePath: ie
    }
  };
  function vt(e) {
    var t = e.indexOf("#");
    return t === -1 ? e : e.slice(0, t);
  }
  function oe() {
    var e = window.location.href, t = e.indexOf("#");
    return t === -1 ? "" : e.substring(t + 1);
  }
  function Ft(e) {
    window.location.hash = e;
  }
  function Se(e) {
    window.location.replace(vt(window.location.href) + "#" + e);
  }
  function qt(e) {
    e === void 0 && (e = {}), ht || X();
    var t = window.history;
    jt();
    var n = e, r = n.getUserConfirmation, o = r === void 0 ? pt : r, i = n.hashType, c = i === void 0 ? "slash" : i, s = e.basename ? lt(ie(e.basename)) : "", f = Wt[c], a = f.encodePath, u = f.decodePath;
    function l() {
      var p = u(oe());
      return s && (p = ft(p, s)), N(p);
    }
    var h = _e();
    function d(p) {
      _(v, p), v.length = t.length, h.notifyListeners(v.location, v.action);
    }
    var g = false, C = null;
    function S(p, w) {
      return p.pathname === w.pathname && p.search === w.search && p.hash === w.hash;
    }
    function T() {
      var p = oe(), w = a(p);
      if (p !== w) Se(w);
      else {
        var m = l(), b = v.location;
        if (!g && S(b, m) || C === B(m)) return;
        C = null, M(m);
      }
    }
    function M(p) {
      if (g) g = false, d();
      else {
        var w = "POP";
        h.confirmTransitionTo(p, w, o, function(m) {
          m ? d({
            action: w,
            location: p
          }) : j(p);
        });
      }
    }
    function j(p) {
      var w = v.location, m = y.lastIndexOf(B(w));
      m === -1 && (m = 0);
      var b = y.lastIndexOf(B(p));
      b === -1 && (b = 0);
      var U = m - b;
      U && (g = true, O(U));
    }
    var D = oe(), H = a(D);
    D !== H && Se(H);
    var R = l(), y = [
      B(R)
    ];
    function x(p) {
      var w = document.querySelector("base"), m = "";
      return w && w.getAttribute("href") && (m = vt(window.location.href)), m + "#" + a(s + B(p));
    }
    function A(p, w) {
      var m = "PUSH", b = N(p, void 0, void 0, v.location);
      h.confirmTransitionTo(b, m, o, function(U) {
        if (U) {
          var F = B(b), G = a(s + F), k = oe() !== G;
          if (k) {
            C = F, Ft(G);
            var Z = y.lastIndexOf(B(v.location)), qe = y.slice(0, Z + 1);
            qe.push(F), y = qe, d({
              action: m,
              location: b
            });
          } else d();
        }
      });
    }
    function $(p, w) {
      var m = "REPLACE", b = N(p, void 0, void 0, v.location);
      h.confirmTransitionTo(b, m, o, function(U) {
        if (U) {
          var F = B(b), G = a(s + F), k = oe() !== G;
          k && (C = F, Se(G));
          var Z = y.indexOf(B(v.location));
          Z !== -1 && (y[Z] = F), d({
            action: m,
            location: b
          });
        }
      });
    }
    function O(p) {
      t.go(p);
    }
    function Y() {
      O(-1);
    }
    function Q() {
      O(1);
    }
    var W = 0;
    function I(p) {
      W += p, W === 1 && p === 1 ? window.addEventListener(Xe, T) : W === 0 && window.removeEventListener(Xe, T);
    }
    var te = false;
    function Ce(p) {
      p === void 0 && (p = false);
      var w = h.setPrompt(p);
      return te || (I(1), te = true), function() {
        return te && (te = false, I(-1)), w();
      };
    }
    function K(p) {
      var w = h.appendListener(p);
      return I(1), function() {
        I(-1), w();
      };
    }
    var v = {
      length: t.length,
      action: "POP",
      location: R,
      createHref: x,
      push: A,
      replace: $,
      go: O,
      goBack: Y,
      goForward: Q,
      block: Ce,
      listen: K
    };
    return v;
  }
  function Ye(e, t, n) {
    return Math.min(Math.max(e, t), n);
  }
  function Kt(e) {
    e === void 0 && (e = {});
    var t = e, n = t.getUserConfirmation, r = t.initialEntries, o = r === void 0 ? [
      "/"
    ] : r, i = t.initialIndex, c = i === void 0 ? 0 : i, s = t.keyLength, f = s === void 0 ? 6 : s, a = _e();
    function u(x) {
      _(y, x), y.length = y.entries.length, a.notifyListeners(y.location, y.action);
    }
    function l() {
      return Math.random().toString(36).substr(2, f);
    }
    var h = Ye(c, 0, o.length - 1), d = o.map(function(x) {
      return typeof x == "string" ? N(x, void 0, l()) : N(x, void 0, x.key || l());
    }), g = B;
    function C(x, A) {
      var $ = "PUSH", O = N(x, A, l(), y.location);
      a.confirmTransitionTo(O, $, n, function(Y) {
        if (Y) {
          var Q = y.index, W = Q + 1, I = y.entries.slice(0);
          I.length > W ? I.splice(W, I.length - W, O) : I.push(O), u({
            action: $,
            location: O,
            index: W,
            entries: I
          });
        }
      });
    }
    function S(x, A) {
      var $ = "REPLACE", O = N(x, A, l(), y.location);
      a.confirmTransitionTo(O, $, n, function(Y) {
        Y && (y.entries[y.index] = O, u({
          action: $,
          location: O
        }));
      });
    }
    function T(x) {
      var A = Ye(y.index + x, 0, y.entries.length - 1), $ = "POP", O = y.entries[A];
      a.confirmTransitionTo(O, $, n, function(Y) {
        Y ? u({
          action: $,
          location: O,
          index: A
        }) : u();
      });
    }
    function M() {
      T(-1);
    }
    function j() {
      T(1);
    }
    function D(x) {
      var A = y.index + x;
      return A >= 0 && A < y.entries.length;
    }
    function H(x) {
      return x === void 0 && (x = false), a.setPrompt(x);
    }
    function R(x) {
      return a.appendListener(x);
    }
    var y = {
      length: d.length,
      action: "POP",
      location: d[h],
      index: h,
      entries: d,
      createHref: g,
      push: C,
      replace: S,
      go: T,
      goBack: M,
      goForward: j,
      canGo: D,
      block: H,
      listen: R
    };
    return y;
  }
  const dt = await Ue("react"), { Component: Qe } = dt;
  var Te = 1073741823, Ze = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : {};
  function kt() {
    var e = "__global_unique_id__";
    return Ze[e] = (Ze[e] || 0) + 1;
  }
  function zt(e, t) {
    return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t;
  }
  function Gt(e) {
    var t = [];
    return {
      on: function(r) {
        t.push(r);
      },
      off: function(r) {
        t = t.filter(function(o) {
          return o !== r;
        });
      },
      get: function() {
        return e;
      },
      set: function(r, o) {
        e = r, t.forEach(function(i) {
          return i(e, o);
        });
      }
    };
  }
  function Vt(e) {
    return Array.isArray(e) ? e[0] : e;
  }
  function Jt(e, t) {
    var n, r, o = "__create-react-context-" + kt() + "__", i = function(s) {
      J(f, s);
      function f() {
        var u;
        return u = s.apply(this, arguments) || this, u.emitter = Gt(u.props.value), u;
      }
      var a = f.prototype;
      return a.getChildContext = function() {
        var l;
        return l = {}, l[o] = this.emitter, l;
      }, a.componentWillReceiveProps = function(l) {
        if (this.props.value !== l.value) {
          var h = this.props.value, d = l.value, g;
          zt(h, d) ? g = 0 : (g = typeof t == "function" ? t(h, d) : Te, g |= 0, g !== 0 && this.emitter.set(l.value, g));
        }
      }, a.render = function() {
        return this.props.children;
      }, f;
    }(Qe);
    i.childContextTypes = (n = {}, n[o] = Ke.object.isRequired, n);
    var c = function(s) {
      J(f, s);
      function f() {
        var u;
        return u = s.apply(this, arguments) || this, u.state = {
          value: u.getValue()
        }, u.onUpdate = function(l, h) {
          var d = u.observedBits | 0;
          d & h && u.setState({
            value: u.getValue()
          });
        }, u;
      }
      var a = f.prototype;
      return a.componentWillReceiveProps = function(l) {
        var h = l.observedBits;
        this.observedBits = h ?? Te;
      }, a.componentDidMount = function() {
        this.context[o] && this.context[o].on(this.onUpdate);
        var l = this.props.observedBits;
        this.observedBits = l ?? Te;
      }, a.componentWillUnmount = function() {
        this.context[o] && this.context[o].off(this.onUpdate);
      }, a.getValue = function() {
        return this.context[o] ? this.context[o].get() : e;
      }, a.render = function() {
        return Vt(this.props.children)(this.state.value);
      }, f;
    }(Qe);
    return c.contextTypes = (r = {}, r[o] = Ke.object, r), {
      Provider: i,
      Consumer: c
    };
  }
  var Xt = dt.createContext || Jt, re = {
    exports: {}
  }, Yt = Array.isArray || function(e) {
    return Object.prototype.toString.call(e) == "[object Array]";
  }, ue = Yt;
  re.exports = gt;
  re.exports.parse = He;
  re.exports.compile = en;
  re.exports.tokensToFunction = mt;
  re.exports.tokensToRegExp = yt;
  var Qt = new RegExp([
    "(\\\\.)",
    "([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))"
  ].join("|"), "g");
  function He(e, t) {
    for (var n = [], r = 0, o = 0, i = "", c = t && t.delimiter || "/", s; (s = Qt.exec(e)) != null; ) {
      var f = s[0], a = s[1], u = s.index;
      if (i += e.slice(o, u), o = u + f.length, a) {
        i += a[1];
        continue;
      }
      var l = e[o], h = s[2], d = s[3], g = s[4], C = s[5], S = s[6], T = s[7];
      i && (n.push(i), i = "");
      var M = h != null && l != null && l !== h, j = S === "+" || S === "*", D = S === "?" || S === "*", H = h || c, R = g || C, y = h || (typeof n[n.length - 1] == "string" ? n[n.length - 1] : "");
      n.push({
        name: d || r++,
        prefix: h || "",
        delimiter: H,
        optional: D,
        repeat: j,
        partial: M,
        asterisk: !!T,
        pattern: R ? rn(R) : T ? ".*" : Zt(H, y)
      });
    }
    return o < e.length && (i += e.substr(o)), i && n.push(i), n;
  }
  function Zt(e, t) {
    return !t || t.indexOf(e) > -1 ? "[^" + ee(e) + "]+?" : ee(t) + "|(?:(?!" + ee(t) + ")[^" + ee(e) + "])+?";
  }
  function en(e, t) {
    return mt(He(e, t), t);
  }
  function tn(e) {
    return encodeURI(e).replace(/[\/?#]/g, function(t) {
      return "%" + t.charCodeAt(0).toString(16).toUpperCase();
    });
  }
  function nn(e) {
    return encodeURI(e).replace(/[?#]/g, function(t) {
      return "%" + t.charCodeAt(0).toString(16).toUpperCase();
    });
  }
  function mt(e, t) {
    for (var n = new Array(e.length), r = 0; r < e.length; r++) typeof e[r] == "object" && (n[r] = new RegExp("^(?:" + e[r].pattern + ")$", Ne(t)));
    return function(o, i) {
      for (var c = "", s = o || {}, f = i || {}, a = f.pretty ? tn : encodeURIComponent, u = 0; u < e.length; u++) {
        var l = e[u];
        if (typeof l == "string") {
          c += l;
          continue;
        }
        var h = s[l.name], d;
        if (h == null) if (l.optional) {
          l.partial && (c += l.prefix);
          continue;
        } else throw new TypeError('Expected "' + l.name + '" to be defined');
        if (ue(h)) {
          if (!l.repeat) throw new TypeError('Expected "' + l.name + '" to not repeat, but received `' + JSON.stringify(h) + "`");
          if (h.length === 0) {
            if (l.optional) continue;
            throw new TypeError('Expected "' + l.name + '" to not be empty');
          }
          for (var g = 0; g < h.length; g++) {
            if (d = a(h[g]), !n[u].test(d)) throw new TypeError('Expected all "' + l.name + '" to match "' + l.pattern + '", but received `' + JSON.stringify(d) + "`");
            c += (g === 0 ? l.prefix : l.delimiter) + d;
          }
          continue;
        }
        if (d = l.asterisk ? nn(h) : a(h), !n[u].test(d)) throw new TypeError('Expected "' + l.name + '" to match "' + l.pattern + '", but received "' + d + '"');
        c += l.prefix + d;
      }
      return c;
    };
  }
  function ee(e) {
    return e.replace(/([.+*?=^!:${}()[\]|\/\\])/g, "\\$1");
  }
  function rn(e) {
    return e.replace(/([=!:$\/()])/g, "\\$1");
  }
  function Ie(e, t) {
    return e.keys = t, e;
  }
  function Ne(e) {
    return e && e.sensitive ? "" : "i";
  }
  function on(e, t) {
    var n = e.source.match(/\((?!\?)/g);
    if (n) for (var r = 0; r < n.length; r++) t.push({
      name: r,
      prefix: null,
      delimiter: null,
      optional: false,
      repeat: false,
      partial: false,
      asterisk: false,
      pattern: null
    });
    return Ie(e, t);
  }
  function an(e, t, n) {
    for (var r = [], o = 0; o < e.length; o++) r.push(gt(e[o], t, n).source);
    var i = new RegExp("(?:" + r.join("|") + ")", Ne(n));
    return Ie(i, t);
  }
  function sn(e, t, n) {
    return yt(He(e, n), t, n);
  }
  function yt(e, t, n) {
    ue(t) || (n = t || n, t = []), n = n || {};
    for (var r = n.strict, o = n.end !== false, i = "", c = 0; c < e.length; c++) {
      var s = e[c];
      if (typeof s == "string") i += ee(s);
      else {
        var f = ee(s.prefix), a = "(?:" + s.pattern + ")";
        t.push(s), s.repeat && (a += "(?:" + f + a + ")*"), s.optional ? s.partial ? a = f + "(" + a + ")?" : a = "(?:" + f + "(" + a + "))?" : a = f + "(" + a + ")", i += a;
      }
    }
    var u = ee(n.delimiter || "/"), l = i.slice(-u.length) === u;
    return r || (i = (l ? i.slice(0, -u.length) : i) + "(?:" + u + "(?=$))?"), o ? i += "$" : i += r && l ? "" : "(?=" + u + "|$)", Ie(new RegExp("^" + i, Ne(n)), t);
  }
  function gt(e, t, n) {
    return ue(t) || (n = t || n, t = []), n = n || {}, e instanceof RegExp ? on(e, t) : ue(e) ? an(e, t, n) : sn(e, t, n);
  }
  var cn = re.exports;
  const wt = at(cn);
  var P = {};
  var L = typeof Symbol == "function" && Symbol.for, je = L ? Symbol.for("react.element") : 60103, De = L ? Symbol.for("react.portal") : 60106, le = L ? Symbol.for("react.fragment") : 60107, he = L ? Symbol.for("react.strict_mode") : 60108, pe = L ? Symbol.for("react.profiler") : 60114, ve = L ? Symbol.for("react.provider") : 60109, de = L ? Symbol.for("react.context") : 60110, Be = L ? Symbol.for("react.async_mode") : 60111, me = L ? Symbol.for("react.concurrent_mode") : 60111, ye = L ? Symbol.for("react.forward_ref") : 60112, ge = L ? Symbol.for("react.suspense") : 60113, un = L ? Symbol.for("react.suspense_list") : 60120, we = L ? Symbol.for("react.memo") : 60115, xe = L ? Symbol.for("react.lazy") : 60116, fn = L ? Symbol.for("react.block") : 60121, ln = L ? Symbol.for("react.fundamental") : 60117, hn = L ? Symbol.for("react.responder") : 60118, pn = L ? Symbol.for("react.scope") : 60119;
  function q(e) {
    if (typeof e == "object" && e !== null) {
      var t = e.$$typeof;
      switch (t) {
        case je:
          switch (e = e.type, e) {
            case Be:
            case me:
            case le:
            case pe:
            case he:
            case ge:
              return e;
            default:
              switch (e = e && e.$$typeof, e) {
                case de:
                case ye:
                case xe:
                case we:
                case ve:
                  return e;
                default:
                  return t;
              }
          }
        case De:
          return t;
      }
    }
  }
  function xt(e) {
    return q(e) === me;
  }
  P.AsyncMode = Be;
  P.ConcurrentMode = me;
  P.ContextConsumer = de;
  P.ContextProvider = ve;
  P.Element = je;
  P.ForwardRef = ye;
  P.Fragment = le;
  P.Lazy = xe;
  P.Memo = we;
  P.Portal = De;
  P.Profiler = pe;
  P.StrictMode = he;
  P.Suspense = ge;
  P.isAsyncMode = function(e) {
    return xt(e) || q(e) === Be;
  };
  P.isConcurrentMode = xt;
  P.isContextConsumer = function(e) {
    return q(e) === de;
  };
  P.isContextProvider = function(e) {
    return q(e) === ve;
  };
  P.isElement = function(e) {
    return typeof e == "object" && e !== null && e.$$typeof === je;
  };
  P.isForwardRef = function(e) {
    return q(e) === ye;
  };
  P.isFragment = function(e) {
    return q(e) === le;
  };
  P.isLazy = function(e) {
    return q(e) === xe;
  };
  P.isMemo = function(e) {
    return q(e) === we;
  };
  P.isPortal = function(e) {
    return q(e) === De;
  };
  P.isProfiler = function(e) {
    return q(e) === pe;
  };
  P.isStrictMode = function(e) {
    return q(e) === he;
  };
  P.isSuspense = function(e) {
    return q(e) === ge;
  };
  P.isValidElementType = function(e) {
    return typeof e == "string" || typeof e == "function" || e === le || e === me || e === pe || e === he || e === ge || e === un || typeof e == "object" && e !== null && (e.$$typeof === xe || e.$$typeof === we || e.$$typeof === ve || e.$$typeof === de || e.$$typeof === ye || e.$$typeof === ln || e.$$typeof === hn || e.$$typeof === pn || e.$$typeof === fn);
  };
  P.typeOf = q;
  function ae(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
    return n;
  }
  const E = await Ue("react");
  let Pt, Et, z, bt;
  Pt = function(t) {
    var n = Xt();
    return n.displayName = t, n;
  };
  Et = Pt("Router-History");
  z = Pt("Router");
  Pe = function(e) {
    J(t, e), t.computeRootMatch = function(o) {
      return {
        path: "/",
        url: "/",
        params: {},
        isExact: o === "/"
      };
    };
    function t(r) {
      var o;
      return o = e.call(this, r) || this, o.state = {
        location: r.history.location
      }, o._isMounted = false, o._pendingLocation = null, r.staticContext || (o.unlisten = r.history.listen(function(i) {
        o._isMounted ? o.setState({
          location: i
        }) : o._pendingLocation = i;
      })), o;
    }
    var n = t.prototype;
    return n.componentDidMount = function() {
      this._isMounted = true, this._pendingLocation && this.setState({
        location: this._pendingLocation
      });
    }, n.componentWillUnmount = function() {
      this.unlisten && (this.unlisten(), this._isMounted = false, this._pendingLocation = null);
    }, n.render = function() {
      return E.createElement(z.Provider, {
        value: {
          history: this.props.history,
          location: this.state.location,
          match: t.computeRootMatch(this.state.location.pathname),
          staticContext: this.props.staticContext
        }
      }, E.createElement(Et.Provider, {
        children: this.props.children || null,
        value: this.props.history
      }));
    }, t;
  }(E.Component);
  On = function(e) {
    J(t, e);
    function t() {
      for (var r, o = arguments.length, i = new Array(o), c = 0; c < o; c++) i[c] = arguments[c];
      return r = e.call.apply(e, [
        this
      ].concat(i)) || this, r.history = Kt(r.props), r;
    }
    var n = t.prototype;
    return n.render = function() {
      return E.createElement(Pe, {
        history: this.history,
        children: this.props.children
      });
    }, t;
  }(E.Component);
  bt = function(e) {
    J(t, e);
    function t() {
      return e.apply(this, arguments) || this;
    }
    var n = t.prototype;
    return n.componentDidMount = function() {
      this.props.onMount && this.props.onMount.call(this, this);
    }, n.componentDidUpdate = function(o) {
      this.props.onUpdate && this.props.onUpdate.call(this, this, o);
    }, n.componentWillUnmount = function() {
      this.props.onUnmount && this.props.onUnmount.call(this, this);
    }, n.render = function() {
      return null;
    }, t;
  }(E.Component);
  Ln = function(e) {
    var t = e.message, n = e.when, r = n === void 0 ? true : n;
    return E.createElement(z.Consumer, null, function(o) {
      if (o || X(), !r || o.staticContext) return null;
      var i = o.history.block;
      return E.createElement(bt, {
        onMount: function(s) {
          s.release = i(t);
        },
        onUpdate: function(s, f) {
          f.message !== t && (s.release(), s.release = i(t));
        },
        onUnmount: function(s) {
          s.release();
        },
        message: t
      });
    });
  };
  var $e = {}, vn = 1e4, et = 0;
  function dn(e) {
    if ($e[e]) return $e[e];
    var t = wt.compile(e);
    return et < vn && ($e[e] = t, et++), t;
  }
  tt = function(e, t) {
    return e === void 0 && (e = "/"), t === void 0 && (t = {}), e === "/" ? e : dn(e)(t, {
      pretty: true
    });
  };
  An = function(e) {
    var t = e.computedMatch, n = e.to, r = e.push, o = r === void 0 ? false : r;
    return E.createElement(z.Consumer, null, function(i) {
      i || X();
      var c = i.history, s = i.staticContext, f = o ? c.push : c.replace, a = N(t ? typeof n == "string" ? tt(n, t.params) : _({}, n, {
        pathname: tt(n.pathname, t.params)
      }) : n);
      return s ? (f(a), null) : E.createElement(bt, {
        onMount: function() {
          f(a);
        },
        onUpdate: function(l, h) {
          var d = N(h.to);
          Ht(d, _({}, a, {
            key: d.key
          })) || f(a);
        },
        to: n
      });
    });
  };
  var nt = {}, mn = 1e4, rt = 0;
  function yn(e, t) {
    var n = "" + t.end + t.strict + t.sensitive, r = nt[n] || (nt[n] = {});
    if (r[e]) return r[e];
    var o = [], i = wt(e, o, t), c = {
      regexp: i,
      keys: o
    };
    return rt < mn && (r[e] = c, rt++), c;
  }
  Ee = function(e, t) {
    t === void 0 && (t = {}), (typeof t == "string" || Array.isArray(t)) && (t = {
      path: t
    });
    var n = t, r = n.path, o = n.exact, i = o === void 0 ? false : o, c = n.strict, s = c === void 0 ? false : c, f = n.sensitive, a = f === void 0 ? false : f, u = [].concat(r);
    return u.reduce(function(l, h) {
      if (!h && h !== "") return null;
      if (l) return l;
      var d = yn(h, {
        end: i,
        strict: s,
        sensitive: a
      }), g = d.regexp, C = d.keys, S = g.exec(e);
      if (!S) return null;
      var T = S[0], M = S.slice(1), j = e === T;
      return i && !j ? null : {
        path: h,
        url: h === "/" && T === "" ? "/" : T,
        isExact: j,
        params: C.reduce(function(D, H, R) {
          return D[H.name] = M[R], D;
        }, {})
      };
    }, null);
  };
  function gn(e) {
    return E.Children.count(e) === 0;
  }
  Mn = function(e) {
    J(t, e);
    function t() {
      return e.apply(this, arguments) || this;
    }
    var n = t.prototype;
    return n.render = function() {
      var o = this;
      return E.createElement(z.Consumer, null, function(i) {
        i || X();
        var c = o.props.location || i.location, s = o.props.computedMatch ? o.props.computedMatch : o.props.path ? Ee(c.pathname, o.props) : i.match, f = _({}, i, {
          location: c,
          match: s
        }), a = o.props, u = a.children, l = a.component, h = a.render;
        return Array.isArray(u) && gn(u) && (u = null), E.createElement(z.Provider, {
          value: f
        }, f.match ? u ? typeof u == "function" ? u(f) : u : l ? E.createElement(l, f) : h ? h(f) : null : typeof u == "function" ? u(f) : null);
      });
    }, t;
  }(E.Component);
  function We(e) {
    return e.charAt(0) === "/" ? e : "/" + e;
  }
  function wn(e, t) {
    return e ? _({}, t, {
      pathname: We(e) + t.pathname
    }) : t;
  }
  function xn(e, t) {
    if (!e) return t;
    var n = We(e);
    return t.pathname.indexOf(n) !== 0 ? t : _({}, t, {
      pathname: t.pathname.substr(n.length)
    });
  }
  function ot(e) {
    return typeof e == "string" ? e : B(e);
  }
  function Oe(e) {
    return function() {
      X();
    };
  }
  function it() {
  }
  Un = function(e) {
    J(t, e);
    function t() {
      for (var r, o = arguments.length, i = new Array(o), c = 0; c < o; c++) i[c] = arguments[c];
      return r = e.call.apply(e, [
        this
      ].concat(i)) || this, r.handlePush = function(s) {
        return r.navigateTo(s, "PUSH");
      }, r.handleReplace = function(s) {
        return r.navigateTo(s, "REPLACE");
      }, r.handleListen = function() {
        return it;
      }, r.handleBlock = function() {
        return it;
      }, r;
    }
    var n = t.prototype;
    return n.navigateTo = function(o, i) {
      var c = this.props, s = c.basename, f = s === void 0 ? "" : s, a = c.context, u = a === void 0 ? {} : a;
      u.action = i, u.location = wn(f, N(o)), u.url = ot(u.location);
    }, n.render = function() {
      var o = this.props, i = o.basename, c = i === void 0 ? "" : i, s = o.context, f = s === void 0 ? {} : s, a = o.location, u = a === void 0 ? "/" : a, l = ae(o, [
        "basename",
        "context",
        "location"
      ]), h = {
        createHref: function(g) {
          return We(c + ot(g));
        },
        action: "POP",
        location: xn(c, N(u)),
        push: this.handlePush,
        replace: this.handleReplace,
        go: Oe(),
        goBack: Oe(),
        goForward: Oe(),
        listen: this.handleListen,
        block: this.handleBlock
      };
      return E.createElement(Pe, _({}, l, {
        history: h,
        staticContext: f
      }));
    }, t;
  }(E.Component);
  _n = function(e) {
    J(t, e);
    function t() {
      return e.apply(this, arguments) || this;
    }
    var n = t.prototype;
    return n.render = function() {
      var o = this;
      return E.createElement(z.Consumer, null, function(i) {
        i || X();
        var c = o.props.location || i.location, s, f;
        return E.Children.forEach(o.props.children, function(a) {
          if (f == null && E.isValidElement(a)) {
            s = a;
            var u = a.props.path || a.props.from;
            f = u ? Ee(c.pathname, _({}, a.props, {
              path: u
            })) : i.match;
          }
        }), f ? E.cloneElement(s, {
          location: c,
          computedMatch: f
        }) : null;
      });
    }, t;
  }(E.Component);
  Hn = function(e) {
    var t = "withRouter(" + (e.displayName || e.name) + ")", n = function(o) {
      var i = o.wrappedComponentRef, c = ae(o, [
        "wrappedComponentRef"
      ]);
      return E.createElement(z.Consumer, null, function(s) {
        return s || X(), E.createElement(e, _({}, c, s, {
          ref: i
        }));
      });
    };
    return n.displayName = t, n.WrappedComponent = e, Rt(n, e);
  };
  var be = E.useContext;
  In = function() {
    return be(Et);
  };
  Pn = function() {
    return be(z).location;
  };
  Nn = function() {
    var e = be(z).match;
    return e ? e.params : {};
  };
  jn = function(e) {
    var t = Pn(), n = be(z).match;
    return e ? Ee(t.pathname, e) : n;
  };
  const V = await Ue("react");
  let Ae, Me, Fe, ne;
  Dn = function(e) {
    J(t, e);
    function t() {
      for (var r, o = arguments.length, i = new Array(o), c = 0; c < o; c++) i[c] = arguments[c];
      return r = e.call.apply(e, [
        this
      ].concat(i)) || this, r.history = Bt(r.props), r;
    }
    var n = t.prototype;
    return n.render = function() {
      return V.createElement(Pe, {
        history: this.history,
        children: this.props.children
      });
    }, t;
  }(V.Component);
  Bn = function(e) {
    J(t, e);
    function t() {
      for (var r, o = arguments.length, i = new Array(o), c = 0; c < o; c++) i[c] = arguments[c];
      return r = e.call.apply(e, [
        this
      ].concat(i)) || this, r.history = qt(r.props), r;
    }
    var n = t.prototype;
    return n.render = function() {
      return V.createElement(Pe, {
        history: this.history,
        children: this.props.children
      });
    }, t;
  }(V.Component);
  Ae = function(t, n) {
    return typeof t == "function" ? t(n) : t;
  };
  Me = function(t, n) {
    return typeof t == "string" ? N(t, null, null, n) : t;
  };
  Fe = function(t) {
    return t;
  };
  ne = V.forwardRef;
  typeof ne > "u" && (ne = Fe);
  function En(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
  }
  let bn, Ct, fe;
  bn = ne(function(e, t) {
    var n = e.innerRef, r = e.navigate, o = e.onClick, i = ae(e, [
      "innerRef",
      "navigate",
      "onClick"
    ]), c = i.target, s = _({}, i, {
      onClick: function(a) {
        try {
          o && o(a);
        } catch (u) {
          throw a.preventDefault(), u;
        }
        !a.defaultPrevented && a.button === 0 && (!c || c === "_self") && !En(a) && (a.preventDefault(), r());
      }
    });
    return Fe !== ne ? s.ref = t || n : s.ref = n, V.createElement("a", s);
  });
  Cn = ne(function(e, t) {
    var n = e.component, r = n === void 0 ? bn : n, o = e.replace, i = e.to, c = e.innerRef, s = ae(e, [
      "component",
      "replace",
      "to",
      "innerRef"
    ]);
    return V.createElement(z.Consumer, null, function(f) {
      f || X();
      var a = f.history, u = Me(Ae(i, f.location), f.location), l = u ? a.createHref(u) : "", h = _({}, s, {
        href: l,
        navigate: function() {
          var g = Ae(i, f.location), C = B(f.location) === B(Me(g)), S = o || C ? a.replace : a.push;
          S(g);
        }
      });
      return Fe !== ne ? h.ref = t || c : h.innerRef = c, V.createElement(r, h);
    });
  });
  Ct = function(t) {
    return t;
  };
  fe = V.forwardRef;
  typeof fe > "u" && (fe = Ct);
  function Rn() {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return t.filter(function(r) {
      return r;
    }).join(" ");
  }
  Wn = fe(function(e, t) {
    var n = e["aria-current"], r = n === void 0 ? "page" : n, o = e.activeClassName, i = o === void 0 ? "active" : o, c = e.activeStyle, s = e.className, f = e.exact, a = e.isActive, u = e.location, l = e.sensitive, h = e.strict, d = e.style, g = e.to, C = e.innerRef, S = ae(e, [
      "aria-current",
      "activeClassName",
      "activeStyle",
      "className",
      "exact",
      "isActive",
      "location",
      "sensitive",
      "strict",
      "style",
      "to",
      "innerRef"
    ]);
    return V.createElement(z.Consumer, null, function(T) {
      T || X();
      var M = u || T.location, j = Me(Ae(g, M), M), D = j.pathname, H = D && D.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1"), R = H ? Ee(M.pathname, {
        path: H,
        exact: f,
        sensitive: l,
        strict: h
      }) : null, y = !!(a ? a(R, M) : R), x = typeof s == "function" ? s(y) : s, A = typeof d == "function" ? d(y) : d;
      y && (x = Rn(x, i), A = _({}, A, c));
      var $ = _({
        "aria-current": y && r || null,
        className: x,
        style: A,
        to: j
      }, S);
      return Ct !== fe ? $.ref = t || C : $.innerRef = C, V.createElement(Cn, $);
    });
  });
});
export {
  Dn as BrowserRouter,
  Bn as HashRouter,
  Cn as Link,
  On as MemoryRouter,
  Wn as NavLink,
  Ln as Prompt,
  An as Redirect,
  Mn as Route,
  Pe as Router,
  Un as StaticRouter,
  _n as Switch,
  __tla,
  tt as generatePath,
  Ee as matchPath,
  In as useHistory,
  Pn as useLocation,
  Nn as useParams,
  jn as useRouteMatch,
  Hn as withRouter
};
