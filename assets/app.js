"use strict";
(() => {
  (function() {
    const R = document.createElement("link").relList;
    if (R && R.supports && R.supports("modulepreload")) return;
    for (const B of document.querySelectorAll('link[rel="modulepreload"]')) h(B);
    new MutationObserver((B) => {
      for (const U of B) if (U.type === "childList") for (const $ of U.addedNodes) $.tagName === "LINK" && $.rel === "modulepreload" && h($);
    }).observe(document, { childList: true, subtree: true });
    function K(B) {
      const U = {};
      return B.integrity && (U.integrity = B.integrity), B.referrerPolicy && (U.referrerPolicy = B.referrerPolicy), B.crossOrigin === "use-credentials" ? U.credentials = "include" : B.crossOrigin === "anonymous" ? U.credentials = "omit" : U.credentials = "same-origin", U;
    }
    function h(B) {
      if (B.ep) return;
      B.ep = true;
      const U = K(B);
      fetch(B.href, U);
    }
  })();
  var Bs = { exports: {} };
  var Hn = {};
  /**
  * @license React
  * react-jsx-runtime.production.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  */
  var sh;
  function fy() {
    if (sh) return Hn;
    sh = 1;
    var T = Symbol.for("react.transitional.element"), R = Symbol.for("react.fragment");
    function K(h, B, U) {
      var $ = null;
      if (U !== void 0 && ($ = "" + U), B.key !== void 0 && ($ = "" + B.key), "key" in B) {
        U = {};
        for (var Y in B) Y !== "key" && (U[Y] = B[Y]);
      } else U = B;
      return B = U.ref, { $$typeof: T, type: h, key: $, ref: B !== void 0 ? B : null, props: U };
    }
    return Hn.Fragment = R, Hn.jsx = K, Hn.jsxs = K, Hn;
  }
  var oh;
  function cy() {
    return oh || (oh = 1, Bs.exports = fy()), Bs.exports;
  }
  var c = cy();
  var Ys = { exports: {} };
  var pn = {};
  var qs = { exports: {} };
  var Gs = {};
  /**
  * @license React
  * scheduler.production.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  */
  var dh;
  function sy() {
    return dh || (dh = 1, (function(T) {
      function R(C, Z) {
        var P = C.length;
        C.push(Z);
        l: for (; 0 < P; ) {
          var _l = P - 1 >>> 1, zl = C[_l];
          if (0 < B(zl, Z)) C[_l] = Z, C[P] = zl, P = _l;
          else break l;
        }
      }
      function K(C) {
        return C.length === 0 ? null : C[0];
      }
      function h(C) {
        if (C.length === 0) return null;
        var Z = C[0], P = C.pop();
        if (P !== Z) {
          C[0] = P;
          l: for (var _l = 0, zl = C.length, ct = zl >>> 1; _l < ct; ) {
            var fe = 2 * (_l + 1) - 1, ll = C[fe], r = fe + 1, z = C[r];
            if (0 > B(ll, P)) r < zl && 0 > B(z, ll) ? (C[_l] = z, C[r] = P, _l = r) : (C[_l] = ll, C[fe] = P, _l = fe);
            else if (r < zl && 0 > B(z, P)) C[_l] = z, C[r] = P, _l = r;
            else break l;
          }
        }
        return Z;
      }
      function B(C, Z) {
        var P = C.sortIndex - Z.sortIndex;
        return P !== 0 ? P : C.id - Z.id;
      }
      if (T.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
        var U = performance;
        T.unstable_now = function() {
          return U.now();
        };
      } else {
        var $ = Date, Y = $.now();
        T.unstable_now = function() {
          return $.now() - Y;
        };
      }
      var H = [], L = [], A = 1, g = null, E = 3, W = false, D = false, ol = false, Q = false, nl = typeof setTimeout == "function" ? setTimeout : null, Bl = typeof clearTimeout == "function" ? clearTimeout : null, X = typeof setImmediate < "u" ? setImmediate : null;
      function I(C) {
        for (var Z = K(L); Z !== null; ) {
          if (Z.callback === null) h(L);
          else if (Z.startTime <= C) h(L), Z.sortIndex = Z.expirationTime, R(H, Z);
          else break;
          Z = K(L);
        }
      }
      function ut(C) {
        if (ol = false, I(C), !D) if (K(H) !== null) D = true, bl || (bl = true, Wl());
        else {
          var Z = K(L);
          Z !== null && El(ut, Z.startTime - C);
        }
      }
      var bl = false, k = -1, Sl = 5, Il = -1;
      function ft() {
        return Q ? true : !(T.unstable_now() - Il < Sl);
      }
      function M() {
        if (Q = false, bl) {
          var C = T.unstable_now();
          Il = C;
          var Z = true;
          try {
            l: {
              D = false, ol && (ol = false, Bl(k), k = -1), W = true;
              var P = E;
              try {
                t: {
                  for (I(C), g = K(H); g !== null && !(g.expirationTime > C && ft()); ) {
                    var _l = g.callback;
                    if (typeof _l == "function") {
                      g.callback = null, E = g.priorityLevel;
                      var zl = _l(g.expirationTime <= C);
                      if (C = T.unstable_now(), typeof zl == "function") {
                        g.callback = zl, I(C), Z = true;
                        break t;
                      }
                      g === K(H) && h(H), I(C);
                    } else h(H);
                    g = K(H);
                  }
                  if (g !== null) Z = true;
                  else {
                    var ct = K(L);
                    ct !== null && El(ut, ct.startTime - C), Z = false;
                  }
                }
                break l;
              } finally {
                g = null, E = P, W = false;
              }
              Z = void 0;
            }
          } finally {
            Z ? Wl() : bl = false;
          }
        }
      }
      var Wl;
      if (typeof X == "function") Wl = function() {
        X(M);
      };
      else if (typeof MessageChannel < "u") {
        var Ll = new MessageChannel(), pl = Ll.port2;
        Ll.port1.onmessage = M, Wl = function() {
          pl.postMessage(null);
        };
      } else Wl = function() {
        nl(M, 0);
      };
      function El(C, Z) {
        k = nl(function() {
          C(T.unstable_now());
        }, Z);
      }
      T.unstable_IdlePriority = 5, T.unstable_ImmediatePriority = 1, T.unstable_LowPriority = 4, T.unstable_NormalPriority = 3, T.unstable_Profiling = null, T.unstable_UserBlockingPriority = 2, T.unstable_cancelCallback = function(C) {
        C.callback = null;
      }, T.unstable_forceFrameRate = function(C) {
        0 > C || 125 < C ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Sl = 0 < C ? Math.floor(1e3 / C) : 5;
      }, T.unstable_getCurrentPriorityLevel = function() {
        return E;
      }, T.unstable_next = function(C) {
        switch (E) {
          case 1:
          case 2:
          case 3:
            var Z = 3;
            break;
          default:
            Z = E;
        }
        var P = E;
        E = Z;
        try {
          return C();
        } finally {
          E = P;
        }
      }, T.unstable_requestPaint = function() {
        Q = true;
      }, T.unstable_runWithPriority = function(C, Z) {
        switch (C) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            C = 3;
        }
        var P = E;
        E = C;
        try {
          return Z();
        } finally {
          E = P;
        }
      }, T.unstable_scheduleCallback = function(C, Z, P) {
        var _l = T.unstable_now();
        switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? _l + P : _l) : P = _l, C) {
          case 1:
            var zl = -1;
            break;
          case 2:
            zl = 250;
            break;
          case 5:
            zl = 1073741823;
            break;
          case 4:
            zl = 1e4;
            break;
          default:
            zl = 5e3;
        }
        return zl = P + zl, C = { id: A++, callback: Z, priorityLevel: C, startTime: P, expirationTime: zl, sortIndex: -1 }, P > _l ? (C.sortIndex = P, R(L, C), K(H) === null && C === K(L) && (ol ? (Bl(k), k = -1) : ol = true, El(ut, P - _l))) : (C.sortIndex = zl, R(H, C), D || W || (D = true, bl || (bl = true, Wl()))), C;
      }, T.unstable_shouldYield = ft, T.unstable_wrapCallback = function(C) {
        var Z = E;
        return function() {
          var P = E;
          E = Z;
          try {
            return C.apply(this, arguments);
          } finally {
            E = P;
          }
        };
      };
    })(Gs)), Gs;
  }
  var rh;
  function oy() {
    return rh || (rh = 1, qs.exports = sy()), qs.exports;
  }
  var Qs = { exports: {} };
  var ul = {};
  /**
  * @license React
  * react.production.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  */
  var hh;
  function dy() {
    if (hh) return ul;
    hh = 1;
    var T = Symbol.for("react.transitional.element"), R = Symbol.for("react.portal"), K = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), U = Symbol.for("react.consumer"), $ = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), L = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), E = Symbol.for("react.view_transition"), W = Symbol.iterator;
    function D(r) {
      return r === null || typeof r != "object" ? null : (r = W && r[W] || r["@@iterator"], typeof r == "function" ? r : null);
    }
    var ol = { isMounted: function() {
      return false;
    }, enqueueForceUpdate: function() {
    }, enqueueReplaceState: function() {
    }, enqueueSetState: function() {
    } }, Q = Object.assign, nl = {};
    function Bl(r, z, J) {
      this.props = r, this.context = z, this.refs = nl, this.updater = J || ol;
    }
    Bl.prototype.isReactComponent = {}, Bl.prototype.setState = function(r, z) {
      if (typeof r != "object" && typeof r != "function" && r != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, r, z, "setState");
    }, Bl.prototype.forceUpdate = function(r) {
      this.updater.enqueueForceUpdate(this, r, "forceUpdate");
    };
    function X() {
    }
    X.prototype = Bl.prototype;
    function I(r, z, J) {
      this.props = r, this.context = z, this.refs = nl, this.updater = J || ol;
    }
    var ut = I.prototype = new X();
    ut.constructor = I, Q(ut, Bl.prototype), ut.isPureReactComponent = true;
    var bl = Array.isArray;
    function k() {
    }
    var Sl = { H: null, A: null, T: null, S: null }, Il = Object.prototype.hasOwnProperty;
    function ft(r, z, J) {
      var q = J.ref;
      return { $$typeof: T, type: r, key: z, ref: q !== void 0 ? q : null, props: J };
    }
    function M(r, z) {
      return ft(r.type, z, r.props);
    }
    function Wl(r) {
      return typeof r == "object" && r !== null && r.$$typeof === T;
    }
    function Ll(r) {
      var z = { "=": "=0", ":": "=2" };
      return "$" + r.replace(/[=:]/g, function(J) {
        return z[J];
      });
    }
    var pl = /\/+/g;
    function El(r, z) {
      return typeof r == "object" && r !== null && r.key != null ? Ll("" + r.key) : z.toString(36);
    }
    function C(r) {
      switch (r.status) {
        case "fulfilled":
          return r.value;
        case "rejected":
          throw r.reason;
        default:
          switch (typeof r.status == "string" ? r.then(k, k) : (r.status = "pending", r.then(function(z) {
            r.status === "pending" && (r.status = "fulfilled", r.value = z);
          }, function(z) {
            r.status === "pending" && (r.status = "rejected", r.reason = z);
          })), r.status) {
            case "fulfilled":
              return r.value;
            case "rejected":
              throw r.reason;
          }
      }
      throw r;
    }
    function Z(r, z, J, q, il) {
      var ml = typeof r;
      (ml === "undefined" || ml === "boolean") && (r = null);
      var Ol = false;
      if (r === null) Ol = true;
      else switch (ml) {
        case "bigint":
        case "string":
        case "number":
          Ol = true;
          break;
        case "object":
          switch (r.$$typeof) {
            case T:
            case R:
              Ol = true;
              break;
            case A:
              return Ol = r._init, Z(Ol(r._payload), z, J, q, il);
          }
      }
      if (Ol) return il = il(r), Ol = q === "" ? "." + El(r, 0) : q, bl(il) ? (J = "", Ol != null && (J = Ol.replace(pl, "$&/") + "/"), Z(il, z, J, "", function(Ft) {
        return Ft;
      })) : il != null && (Wl(il) && (il = M(il, J + (il.key == null || r && r.key === il.key ? "" : ("" + il.key).replace(pl, "$&/") + "/") + Ol)), z.push(il)), 1;
      Ol = 0;
      var p = q === "" ? "." : q + ":";
      if (bl(r)) for (var el = 0; el < r.length; el++) q = r[el], ml = p + El(q, el), Ol += Z(q, z, J, ml, il);
      else if (el = D(r), typeof el == "function") for (r = el.call(r), el = 0; !(q = r.next()).done; ) q = q.value, ml = p + El(q, el++), Ol += Z(q, z, J, ml, il);
      else if (ml === "object") {
        if (typeof r.then == "function") return Z(C(r), z, J, q, il);
        throw z = String(r), Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
      }
      return Ol;
    }
    function P(r, z, J) {
      if (r == null) return r;
      var q = [], il = 0;
      return Z(r, q, "", "", function(ml) {
        return z.call(J, ml, il++);
      }), q;
    }
    function _l(r) {
      if (r._status === -1) {
        var z = r._result, J = z();
        J.then(function(q) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = q, J.status === void 0 && (J.status = "fulfilled", J.value = q));
        }, function(q) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = q, J.status === void 0 && (J.status = "rejected", J.reason = q));
        }), r._status === -1 && (r._status = 0, r._result = J);
      }
      if (r._status === 1) return r._result.default;
      throw r._result;
    }
    var zl = typeof reportError == "function" ? reportError : function(r) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var z = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r), error: r });
        if (!window.dispatchEvent(z)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", r);
        return;
      }
      console.error(r);
    };
    function ct(r) {
      var z = Sl.T, J = {};
      J.types = z !== null ? z.types : null, Sl.T = J;
      try {
        var q = r(), il = Sl.S;
        il !== null && il(J, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(k, zl);
      } catch (ml) {
        zl(ml);
      } finally {
        z !== null && J.types !== null && (z.types = J.types), Sl.T = z;
      }
    }
    function fe(r) {
      var z = Sl.T;
      if (z !== null) {
        var J = z.types;
        J === null ? z.types = [r] : J.indexOf(r) === -1 && J.push(r);
      } else ct(fe.bind(null, r));
    }
    var ll = { map: P, forEach: function(r, z, J) {
      P(r, function() {
        z.apply(this, arguments);
      }, J);
    }, count: function(r) {
      var z = 0;
      return P(r, function() {
        z++;
      }), z;
    }, toArray: function(r) {
      return P(r, function(z) {
        return z;
      }) || [];
    }, only: function(r) {
      if (!Wl(r)) throw Error("React.Children.only expected to receive a single React element child.");
      return r;
    } };
    return ul.Activity = g, ul.Children = ll, ul.Component = Bl, ul.Fragment = K, ul.Profiler = B, ul.PureComponent = I, ul.StrictMode = h, ul.Suspense = H, ul.ViewTransition = E, ul.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Sl, ul.__COMPILER_RUNTIME = { __proto__: null, c: function(r) {
      return Sl.H.useMemoCache(r);
    } }, ul.addTransitionType = fe, ul.cache = function(r) {
      return function() {
        return r.apply(null, arguments);
      };
    }, ul.cacheSignal = function() {
      return null;
    }, ul.cloneElement = function(r, z, J) {
      if (r == null) throw Error("The argument must be a React element, but you passed " + r + ".");
      var q = Q({}, r.props), il = r.key;
      if (z != null) for (ml in z.key !== void 0 && (il = "" + z.key), z) !Il.call(z, ml) || ml === "key" || ml === "__self" || ml === "__source" || ml === "ref" && z.ref === void 0 || (q[ml] = z[ml]);
      var ml = arguments.length - 2;
      if (ml === 1) q.children = J;
      else if (1 < ml) {
        for (var Ol = Array(ml), p = 0; p < ml; p++) Ol[p] = arguments[p + 2];
        q.children = Ol;
      }
      return ft(r.type, il, q);
    }, ul.createContext = function(r) {
      return r = { $$typeof: $, _currentValue: r, _currentValue2: r, _threadCount: 0, Provider: null, Consumer: null }, r.Provider = r, r.Consumer = { $$typeof: U, _context: r }, r;
    }, ul.createElement = function(r, z, J) {
      var q, il = {}, ml = null;
      if (z != null) for (q in z.key !== void 0 && (ml = "" + z.key), z) Il.call(z, q) && q !== "key" && q !== "__self" && q !== "__source" && (il[q] = z[q]);
      var Ol = arguments.length - 2;
      if (Ol === 1) il.children = J;
      else if (1 < Ol) {
        for (var p = Array(Ol), el = 0; el < Ol; el++) p[el] = arguments[el + 2];
        il.children = p;
      }
      if (r && r.defaultProps) for (q in Ol = r.defaultProps, Ol) il[q] === void 0 && (il[q] = Ol[q]);
      return ft(r, ml, il);
    }, ul.createRef = function() {
      return { current: null };
    }, ul.forwardRef = function(r) {
      return { $$typeof: Y, render: r };
    }, ul.isValidElement = Wl, ul.lazy = function(r) {
      return { $$typeof: A, _payload: { _status: -1, _result: r }, _init: _l };
    }, ul.memo = function(r, z) {
      return { $$typeof: L, type: r, compare: z === void 0 ? null : z };
    }, ul.startTransition = ct, ul.unstable_useCacheRefresh = function() {
      return Sl.H.useCacheRefresh();
    }, ul.use = function(r) {
      return Sl.H.use(r);
    }, ul.useActionState = function(r, z, J) {
      return Sl.H.useActionState(r, z, J);
    }, ul.useCallback = function(r, z) {
      return Sl.H.useCallback(r, z);
    }, ul.useContext = function(r) {
      return Sl.H.useContext(r);
    }, ul.useDebugValue = function() {
    }, ul.useDeferredValue = function(r, z) {
      return Sl.H.useDeferredValue(r, z);
    }, ul.useEffect = function(r, z) {
      return Sl.H.useEffect(r, z);
    }, ul.useEffectEvent = function(r) {
      return Sl.H.useEffectEvent(r);
    }, ul.useId = function() {
      return Sl.H.useId();
    }, ul.useImperativeHandle = function(r, z, J) {
      return Sl.H.useImperativeHandle(r, z, J);
    }, ul.useInsertionEffect = function(r, z) {
      return Sl.H.useInsertionEffect(r, z);
    }, ul.useLayoutEffect = function(r, z) {
      return Sl.H.useLayoutEffect(r, z);
    }, ul.useMemo = function(r, z) {
      return Sl.H.useMemo(r, z);
    }, ul.useOptimistic = function(r, z) {
      return Sl.H.useOptimistic(r, z);
    }, ul.useReducer = function(r, z, J) {
      return Sl.H.useReducer(r, z, J);
    }, ul.useRef = function(r) {
      return Sl.H.useRef(r);
    }, ul.useState = function(r) {
      return Sl.H.useState(r);
    }, ul.useSyncExternalStore = function(r, z, J) {
      return Sl.H.useSyncExternalStore(r, z, J);
    }, ul.useTransition = function() {
      return Sl.H.useTransition();
    }, ul.version = "19.3.1", ul;
  }
  var mh;
  function Vs() {
    return mh || (mh = 1, Qs.exports = dy()), Qs.exports;
  }
  var Xs = { exports: {} };
  var Tt = {};
  /**
  * @license React
  * react-dom.production.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  */
  var vh;
  function ry() {
    if (vh) return Tt;
    vh = 1;
    var T = Vs();
    function R(A) {
      var g = "https://react.dev/errors/" + A;
      if (1 < arguments.length) {
        g += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var E = 2; E < arguments.length; E++) g += "&args[]=" + encodeURIComponent(arguments[E]);
      }
      return "Minified React error #" + A + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function K() {
    }
    var h = { d: { f: K, r: function() {
      throw Error(R(522));
    }, D: K, C: K, L: K, m: K, X: K, S: K, M: K }, p: 0, findDOMNode: null }, B = Symbol.for("react.portal"), U = Symbol.for("react.recoverable"), $ = Symbol.for("react.optimistic_key");
    function Y(A, g, E) {
      var W = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return { $$typeof: B, key: W == null ? null : W === $ ? $ : "" + W, children: A, containerInfo: g, implementation: E };
    }
    var H = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function L(A, g) {
      if (A === "font") return "";
      if (typeof g == "string") return g === "use-credentials" ? g : "";
    }
    return Tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h, Tt.browser = function(A) {
      return { $$typeof: U, _reason: A };
    }, Tt.createPortal = function(A, g) {
      var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11) throw Error(R(299));
      return Y(A, g, null, E);
    }, Tt.flushSync = function(A) {
      var g = H.T, E = h.p;
      try {
        if (H.T = null, h.p = 2, A) return A();
      } finally {
        H.T = g, h.p = E, h.d.f();
      }
    }, Tt.preconnect = function(A, g) {
      typeof A == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, h.d.C(A, g));
    }, Tt.prefetchDNS = function(A) {
      typeof A == "string" && h.d.D(A);
    }, Tt.preinit = function(A, g) {
      if (typeof A == "string" && g && typeof g.as == "string") {
        var E = g.as, W = L(E, g.crossOrigin), D = typeof g.integrity == "string" ? g.integrity : void 0, ol = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
        E === "style" ? h.d.S(A, typeof g.precedence == "string" ? g.precedence : void 0, { crossOrigin: W, integrity: D, fetchPriority: ol }) : E === "script" && h.d.X(A, { crossOrigin: W, integrity: D, fetchPriority: ol, nonce: typeof g.nonce == "string" ? g.nonce : void 0 });
      }
    }, Tt.preinitModule = function(A, g) {
      if (typeof A == "string") if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var E = L(g.as, g.crossOrigin);
          h.d.M(A, { crossOrigin: E, integrity: typeof g.integrity == "string" ? g.integrity : void 0, nonce: typeof g.nonce == "string" ? g.nonce : void 0, fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0 });
        }
      } else g == null && h.d.M(A);
    }, Tt.preload = function(A, g) {
      if (typeof A == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
        var E = g.as, W = L(E, g.crossOrigin);
        h.d.L(A, E, { crossOrigin: W, integrity: typeof g.integrity == "string" ? g.integrity : void 0, nonce: typeof g.nonce == "string" ? g.nonce : void 0, type: typeof g.type == "string" ? g.type : void 0, fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0, referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0, imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0, imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0, media: typeof g.media == "string" ? g.media : void 0 });
      }
    }, Tt.preloadModule = function(A, g) {
      if (typeof A == "string") if (g) {
        var E = L(g.as, g.crossOrigin);
        h.d.m(A, { as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0, crossOrigin: E, integrity: typeof g.integrity == "string" ? g.integrity : void 0, nonce: typeof g.nonce == "string" ? g.nonce : void 0, fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0 });
      } else h.d.m(A);
    }, Tt.requestFormReset = function(A) {
      h.d.r(A);
    }, Tt.unstable_batchedUpdates = function(A, g) {
      return A(g);
    }, Tt.useFormState = function(A, g, E) {
      return H.H.useFormState(A, g, E);
    }, Tt.useFormStatus = function() {
      return H.H.useHostTransitionStatus();
    }, Tt.version = "19.3.1", Tt;
  }
  var yh;
  function hy() {
    if (yh) return Xs.exports;
    yh = 1;
    function T() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (R) {
        console.error(R);
      }
    }
    return T(), Xs.exports = ry(), Xs.exports;
  }
  /**
  * @license React
  * react-dom-client.production.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  */
  var gh;
  function my() {
    if (gh) return pn;
    gh = 1;
    var T = oy(), R = Vs(), K = hy();
    function h(l) {
      var t = "https://react.dev/errors/" + l;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var e = 2; e < arguments.length; e++) t += "&args[]=" + encodeURIComponent(arguments[e]);
      }
      return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function B(l) {
      return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
    }
    function U(l) {
      for (var t = l, e = t; e && !e.alternate; ) t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
      for (; t.return; ) t = t.return;
      return t.tag === 3 ? l : null;
    }
    function $(l) {
      if (l.tag === 13) {
        var t = l.memoizedState;
        if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function Y(l) {
      if (l.tag === 31) {
        var t = l.memoizedState;
        if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function H(l) {
      if (U(l) !== l) throw Error(h(188));
    }
    function L(l) {
      var t = l.alternate;
      if (!t) {
        if (t = U(l), t === null) throw Error(h(188));
        return t !== l ? null : l;
      }
      for (var e = l, a = t; ; ) {
        var u = e.return;
        if (u === null) break;
        var n = u.alternate;
        if (n === null) {
          if (a = u.return, a !== null) {
            e = a;
            continue;
          }
          break;
        }
        if (u.child === n.child) {
          for (n = u.child; n; ) {
            if (n === e) return H(u), l;
            if (n === a) return H(u), t;
            n = n.sibling;
          }
          throw Error(h(188));
        }
        if (e.return !== a.return) e = u, a = n;
        else {
          for (var i = false, f = u.child; f; ) {
            if (f === e) {
              i = true, e = u, a = n;
              break;
            }
            if (f === a) {
              i = true, a = u, e = n;
              break;
            }
            f = f.sibling;
          }
          if (!i) {
            for (f = n.child; f; ) {
              if (f === e) {
                i = true, e = n, a = u;
                break;
              }
              if (f === a) {
                i = true, a = n, e = u;
                break;
              }
              f = f.sibling;
            }
            if (!i) throw Error(h(189));
          }
        }
        if (e.alternate !== a) throw Error(h(190));
      }
      if (e.tag !== 3) throw Error(h(188));
      return e.stateNode.current === e ? l : t;
    }
    function A(l) {
      var t = l.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return l;
      for (l = l.child; l !== null; ) {
        if (t = A(l), t !== null) return t;
        l = l.sibling;
      }
      return null;
    }
    function g(l, t, e, a, u, n) {
      for (; l !== null; ) {
        if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && g(l.child, t, e, a, u, n)) return true;
        l = l.sibling;
      }
      return false;
    }
    function E(l) {
      for (l = l.return; l !== null; ) {
        if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
        l = l.return;
      }
      return null;
    }
    function W(l) {
      var t = false;
      for (l = l.return; l !== null && (l.tag === 4 && (t = true), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); ) l = l.return;
      return t;
    }
    function D(l) {
      var t = [null, null], e = E(l);
      return e === null || ol(t, l, e.child, { foundSelf: false }), t;
    }
    function ol(l, t, e, a) {
      for (; e !== null; ) {
        if (e === t) a.foundSelf = true;
        else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
          if (a.foundSelf) return l[1] = e, true;
          l[0] = e;
        } else if ((e.tag !== 22 || e.memoizedState === null) && ol(l, t, e.child, a)) return true;
        e = e.sibling;
      }
      return false;
    }
    function Q(l) {
      switch (l.tag) {
        case 5:
        case 27:
        case 6:
          return l.stateNode;
        case 3:
          return l.stateNode.containerInfo;
        default:
          throw Error(h(559));
      }
    }
    var nl = null, Bl = null;
    function X(l, t, e) {
      return l === e ? true : l === t ? (nl = l, true) : false;
    }
    function I(l, t, e) {
      return l === e ? (Bl = l, false) : l === t ? (Bl !== null && (nl = l), true) : false;
    }
    function ut(l) {
      if (l === null) return null;
      do
        l = l === null ? null : l.return;
      while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
      return l || null;
    }
    function bl(l, t, e) {
      for (var a = 0, u = l; u; u = e(u)) a++;
      u = 0;
      for (var n = t; n; n = e(n)) u++;
      for (; 0 < a - u; ) l = e(l), a--;
      for (; 0 < u - a; ) t = e(t), u--;
      for (; a--; ) {
        if (l === t || t !== null && l === t.alternate) return l;
        l = e(l), t = e(t);
      }
      return null;
    }
    var k = Object.assign, Sl = Symbol.for("react.element"), Il = Symbol.for("react.transitional.element"), ft = Symbol.for("react.portal"), M = Symbol.for("react.fragment"), Wl = Symbol.for("react.strict_mode"), Ll = Symbol.for("react.profiler"), pl = Symbol.for("react.consumer"), El = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), Z = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), _l = Symbol.for("react.memo"), zl = Symbol.for("react.lazy"), ct = Symbol.for("react.activity"), fe = Symbol.for("react.legacy_hidden"), ll = Symbol.for("react.memo_cache_sentinel"), r = Symbol.for("react.view_transition"), z = Symbol.for("react.recoverable"), J = Symbol.iterator;
    function q(l) {
      return l === null || typeof l != "object" ? null : (l = J && l[J] || l["@@iterator"], typeof l == "function" ? l : null);
    }
    var il = Symbol.for("react.client.reference");
    function ml(l) {
      if (l == null) return null;
      if (typeof l == "function") return l.$$typeof === il ? null : l.displayName || l.name || null;
      if (typeof l == "string") return l;
      switch (l) {
        case M:
          return "Fragment";
        case Ll:
          return "Profiler";
        case Wl:
          return "StrictMode";
        case Z:
          return "Suspense";
        case P:
          return "SuspenseList";
        case ct:
          return "Activity";
        case r:
          return "ViewTransition";
      }
      if (typeof l == "object") switch (l.$$typeof) {
        case ft:
          return "Portal";
        case El:
          return l.displayName || "Context";
        case pl:
          return (l._context.displayName || "Context") + ".Consumer";
        case C:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case _l:
          return t = l.displayName || null, t !== null ? t : ml(l.type) || "Memo";
        case zl:
          t = l._payload, l = l._init;
          try {
            return ml(l(t));
          } catch {
          }
      }
      return null;
    }
    var Ol = Array.isArray, p = R.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, el = K.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ft = { pending: false, data: null, method: null, action: null }, Za = [], kl = -1;
    function pt(l) {
      return { current: l };
    }
    function Kl(l) {
      0 > kl || (l.current = Za[kl], Za[kl] = null, kl--);
    }
    function fl(l, t) {
      kl++, Za[kl] = l.current, l.current = t;
    }
    var Yl = pt(null), Ut = pt(null), st = pt(null), Sa = pt(null);
    function mt(l, t) {
      switch (fl(st, t), fl(Ut, l), fl(Yl, null), t.nodeType) {
        case 9:
        case 11:
          l = (l = t.documentElement) && (l = l.namespaceURI) ? S0(l) : 0;
          break;
        default:
          if (l = t.tagName, t = t.namespaceURI) t = S0(t), l = b0(t, l);
          else switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
      }
      Kl(Yl), fl(Yl, l);
    }
    function Lt() {
      Kl(Yl), Kl(Ut), Kl(st);
    }
    function Et(l) {
      var t = l.memoizedState;
      t !== null && (Uu._currentValue = t.memoizedState, fl(Sa, l)), t = Yl.current;
      var e = b0(t, l.type);
      t !== e && (fl(Ut, l), fl(Yl, e));
    }
    function Rt(l) {
      Ut.current === l && (Kl(Yl), Kl(Ut)), Sa.current === l && (Kl(Sa), Uu._currentValue = Ft);
    }
    var nt, Yu;
    function ye(l) {
      if (nt === void 0) try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        nt = t && t[1] || "", Yu = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
      return `
` + nt + l + Yu;
    }
    var wa = false;
    function we(l, t) {
      if (!l || wa) return "";
      wa = true;
      var e = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var a = { DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var _ = function() {
                throw Error();
              };
              if (Object.defineProperty(_.prototype, "props", { set: function() {
                throw Error();
              } }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(_, []);
                } catch (j) {
                  var m = j;
                }
                Reflect.construct(l, [], _);
              } else {
                try {
                  _.call();
                } catch (j) {
                  m = j;
                }
                _ = false;
                try {
                  var b = Object.getOwnPropertyDescriptor(l.prototype, "props");
                  Object.defineProperty(l.prototype, "props", { configurable: true, set: function() {
                    throw Error();
                  } }), _ = true, new l();
                } finally {
                  _ && (b !== void 0 ? Object.defineProperty(l.prototype, "props", b) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (j) {
                m = j;
              }
              (_ = l()) && typeof _.catch == "function" && _.catch(function() {
              });
            }
          } catch (j) {
            if (j && m && typeof j.stack == "string") return [j.stack, m.stack];
          }
          return [null, null];
        } };
        a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var u = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
        u && u.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
        var n = a.DetermineComponentFrameRoot(), i = n[0], f = n[1];
        if (i && f) {
          var o = i.split(`
`), y = f.split(`
`);
          for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); ) a++;
          for (; u < y.length && !y[u].includes("DetermineComponentFrameRoot"); ) u++;
          if (a === o.length || u === y.length) for (a = o.length - 1, u = y.length - 1; 1 <= a && 0 <= u && o[a] !== y[u]; ) u--;
          for (; 1 <= a && 0 <= u; a--, u--) if (o[a] !== y[u]) {
            if (a !== 1 || u !== 1) do
              if (a--, u--, 0 > u || o[a] !== y[u]) {
                var x = `
` + o[a].replace(" at new ", " at ");
                return l.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", l.displayName)), x;
              }
            while (1 <= a && 0 <= u);
            break;
          }
        }
      } finally {
        wa = false, Error.prepareStackTrace = e;
      }
      return (e = l ? l.displayName || l.name : "") ? ye(e) : "";
    }
    function Un(l, t) {
      switch (l.tag) {
        case 26:
        case 27:
        case 5:
          return ye(l.type);
        case 16:
          return ye("Lazy");
        case 13:
          return l.child !== t && t !== null ? ye("Suspense Fallback") : ye("Suspense");
        case 19:
          return ye("SuspenseList");
        case 0:
        case 15:
          return we(l.type, false);
        case 11:
          return we(l.type.render, false);
        case 1:
          return we(l.type, true);
        case 31:
          return ye("Activity");
        case 30:
          return ye("ViewTransition");
        default:
          return "";
      }
    }
    function ba(l) {
      try {
        var t = "", e = null;
        do
          t += Un(l, e), e = l, l = l.return;
        while (l);
        return t;
      } catch (a) {
        return `
Error generating stack: ` + a.message + `
` + a.stack;
      }
    }
    var tl = Object.prototype.hasOwnProperty, ge = T.unstable_scheduleCallback, je = T.unstable_cancelCallback, Ka = T.unstable_shouldYield, cf = T.unstable_requestPaint, At = T.unstable_now, Ja = T.unstable_getCurrentPriorityLevel, xa = T.unstable_ImmediatePriority, Ot = T.unstable_UserBlockingPriority, Nt = T.unstable_NormalPriority, Rn = T.unstable_LowPriority, qu = T.unstable_IdlePriority, Gu = T.log, sf = T.unstable_setDisableYieldValue, Ta = null, _t = null;
    function ce(l) {
      if (typeof Gu == "function" && sf(l), _t && typeof _t.setStrictMode == "function") try {
        _t.setStrictMode(Ta, l);
      } catch {
      }
    }
    var zt = Math.clz32 ? Math.clz32 : qn, Bn = Math.log, Yn = Math.LN2;
    function qn(l) {
      return l >>>= 0, l === 0 ? 32 : 31 - (Bn(l) / Yn | 0) | 0;
    }
    var s = 256, w = 262144, N = 4194304;
    function vl(l) {
      var t = l & 42;
      if (t !== 0) return t;
      switch (l & -l) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return l & -l;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return l & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return l & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return l;
      }
    }
    function ql(l, t, e) {
      var a = l.pendingLanes;
      if (a === 0) return 0;
      var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
      l = l.warmLanes;
      var f = a & 134217727;
      return f !== 0 ? (a = f & ~n, a !== 0 ? u = vl(a) : (i &= f, i !== 0 ? u = vl(i) : e || (e = f & ~l, e !== 0 && (u = vl(e))))) : (f = a & ~n, f !== 0 ? u = vl(f) : i !== 0 ? u = vl(i) : e || (e = a & ~l, e !== 0 && (u = vl(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
    }
    function Ml(l, t) {
      return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
    }
    function Vl(l, t) {
      (t & 8) !== 0 && (t |= t & 32);
      var e = l.entangledLanes;
      if (e !== 0) for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - zt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
      return t;
    }
    function Gl(l, t) {
      switch (l) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function Pl() {
      var l = N;
      return N <<= 1, (N & 62914560) === 0 && (N = 4194304), l;
    }
    function se(l) {
      for (var t = [], e = 0; 31 > e; e++) t.push(l);
      return t;
    }
    function Qu(l, t) {
      l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
    }
    function Eh(l, t, e, a, u, n) {
      var i = l.pendingLanes;
      l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
      var f = l.entanglements, o = l.expirationTimes, y = l.hiddenUpdates;
      for (e = i & ~e; 0 < e; ) {
        var x = 31 - zt(e), _ = 1 << x;
        f[x] = 0, o[x] = -1;
        var m = y[x];
        if (m !== null) for (y[x] = null, x = 0; x < m.length; x++) {
          var b = m[x];
          b !== null && (b.lane &= -536870913);
        }
        e &= ~_;
      }
      a !== 0 && ws(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
    }
    function ws(l, t, e) {
      l.pendingLanes |= t, l.suspendedLanes &= ~t;
      var a = 31 - zt(t);
      l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
    }
    function Ks(l, t) {
      var e = l.entangledLanes |= t;
      for (l = l.entanglements; e; ) {
        var a = 31 - zt(e), u = 1 << a;
        u & t | l[a] & t && (l[a] |= t), e &= ~u;
      }
    }
    function Js(l, t) {
      var e = t & -t;
      return e = (e & 42) !== 0 ? 1 : of(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
    }
    function of(l) {
      switch (l) {
        case 2:
          l = 1;
          break;
        case 8:
          l = 4;
          break;
        case 32:
          l = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          l = 128;
          break;
        case 268435456:
          l = 134217728;
          break;
        default:
          l = 0;
      }
      return l;
    }
    function df(l) {
      return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function $s() {
      var l = el.p;
      return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : eh(l.type));
    }
    function Ws(l, t) {
      var e = el.p;
      try {
        return el.p = l, t();
      } finally {
        el.p = e;
      }
    }
    var Ce = Math.random().toString(36).slice(2), vt = "__reactFiber$" + Ce, Bt = "__reactProps$" + Ce, $a = "__reactContainer$" + Ce, ks = "__reactEvents$" + Ce, Oh = "__reactListeners$" + Ce, _h = "__reactHandles$" + Ce, Fs = "__reactResources$" + Ce, Xu = "__reactMarker$" + Ce, Gn = "__reactLoad$" + Ce;
    function Qn(l) {
      delete l[vt], delete l[Bt], delete l[Oh], delete l[_h];
    }
    function Ea(l) {
      var t;
      if (t = l[vt]) return t;
      for (var e = l.parentNode; e; ) {
        if (t = e[$a] || e[vt]) {
          if (e = t.alternate, t.child !== null || e !== null && e.child !== null) for (l = B0(l); l !== null; ) {
            if (e = l[vt]) return e;
            l = B0(l);
          }
          return t;
        }
        l = e, e = l.parentNode;
      }
      return null;
    }
    function Wa(l) {
      if (l = l[vt] || l[$a]) {
        var t = l.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return l;
      }
      return null;
    }
    function Lu(l) {
      var t = l.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
      throw Error(h(33));
    }
    function ka(l) {
      var t = l[Fs];
      return t || (t = l[Fs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
    }
    function ot(l) {
      l[Xu] = true;
    }
    function Is(l) {
      l[Gn] = void 0;
    }
    var Ps = /* @__PURE__ */ new Set(), lo = {};
    function Oa(l, t) {
      Fa(l, t), Fa(l + "Capture", t);
    }
    function Fa(l, t) {
      for (lo[l] = t, l = 0; l < t.length; l++) Ps.add(t[l]);
    }
    var zh = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), to = {}, eo = {};
    function Mh(l) {
      return tl.call(eo, l) ? true : tl.call(to, l) ? false : zh.test(l) ? eo[l] = true : (to[l] = true, false);
    }
    var Al = false;
    function ao() {
      var l = Al;
      return Al = false, l;
    }
    function Xn(l, t, e) {
      if (Mh(t)) if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
    }
    function Ln(l, t, e) {
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            l.removeAttribute(t);
            return;
        }
        l.setAttribute(t, e);
      }
    }
    function De(l, t, e, a) {
      if (a === null) l.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            l.removeAttribute(e);
            return;
        }
        l.setAttributeNS(t, e, a);
      }
    }
    function Vt(l) {
      switch (typeof l) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return l;
        case "object":
          return l;
        default:
          return "";
      }
    }
    function uo(l) {
      var t = l.type;
      return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function Ah(l, t, e) {
      var a = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
      if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
        var u = a.get, n = a.set;
        return Object.defineProperty(l, t, { configurable: true, get: function() {
          return u.call(this);
        }, set: function(i) {
          e = "" + i, n.call(this, i);
        } }), Object.defineProperty(l, t, { enumerable: a.enumerable }), { getValue: function() {
          return e;
        }, setValue: function(i) {
          e = "" + i;
        }, stopTracking: function() {
          l._valueTracker = null, delete l[t];
        } };
      }
    }
    function rf(l) {
      if (!l._valueTracker) {
        var t = uo(l) ? "checked" : "value";
        l._valueTracker = Ah(l, t, "" + l[t]);
      }
    }
    function no(l) {
      if (!l) return false;
      var t = l._valueTracker;
      if (!t) return true;
      var e = t.getValue(), a = "";
      return l && (a = uo(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), true) : false;
    }
    var Nh = /[\n"\\]/g;
    function It(l) {
      return l.replace(Nh, function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function hf(l, t, e, a, u, n, i, f) {
      l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + Vt(t)) : l.value !== "" + Vt(t) && (l.value = "" + Vt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? mf(l, Vt(l.value)) : mf(l, Vt(t)) : e != null ? mf(l, Vt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + Vt(f) : l.removeAttribute("name");
    }
    function io(l, t, e, a, u, n, i, f) {
      if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
        if (!(n !== "submit" && n !== "reset" || t != null)) {
          rf(l);
          return;
        }
        e = e != null ? "" + Vt(e) : "", t = t != null ? "" + Vt(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
      }
      a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = f ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), rf(l);
    }
    function mf(l, t) {
      l.defaultValue !== "" + t && (l.defaultValue = "" + t);
    }
    function Ia(l, t, e, a) {
      if (l = l.options, t) {
        t = {};
        for (var u = 0; u < e.length; u++) t["$" + e[u]] = true;
        for (e = 0; e < l.length; e++) u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = true);
      } else {
        for (e = "" + Vt(e), t = null, u = 0; u < l.length; u++) {
          if (l[u].value === e) {
            l[u].selected = true, a && (l[u].defaultSelected = true);
            return;
          }
          t !== null || l[u].disabled || (t = l[u]);
        }
        t !== null && (t.selected = true);
      }
    }
    function fo(l, t, e) {
      if (t != null && (t = "" + Vt(t), t !== l.value && (l.value = t), e == null)) {
        l.defaultValue !== t && (l.defaultValue = t);
        return;
      }
      l.defaultValue = e != null ? "" + Vt(e) : "";
    }
    function co(l, t, e, a) {
      if (t == null) {
        if (a != null) {
          if (e != null) throw Error(h(92));
          if (Ol(a)) {
            if (1 < a.length) throw Error(h(93));
            a = a[0];
          }
          e = a;
        }
        e == null && (e = ""), t = e;
      }
      e = Vt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), rf(l);
    }
    function Pa(l, t) {
      if (t) {
        var e = l.firstChild;
        if (e && e === l.lastChild && e.nodeType === 3) {
          e.nodeValue = t;
          return;
        }
      }
      l.textContent = t;
    }
    var jh = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function so(l, t, e) {
      var a = t.indexOf("--") === 0;
      e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || jh.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
    }
    function oo(l, t, e) {
      if (t != null && typeof t != "object") throw Error(h(62));
      if (l = l.style, e != null) {
        for (var a in e) !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", Al = true);
        for (var u in t) a = t[u], t.hasOwnProperty(u) && e[u] !== a && (so(l, u, a), Al = true);
      } else for (var n in t) t.hasOwnProperty(n) && so(l, n, t[n]);
    }
    function vf(l) {
      if (l.indexOf("-") === -1) return false;
      switch (l) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return false;
        default:
          return true;
      }
    }
    var Ch = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), Dh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Vn(l) {
      return Dh.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
    }
    function Se() {
    }
    var yf = null;
    function gf(l) {
      return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
    }
    var lu = null, tu = null;
    function ro(l) {
      var t = Wa(l);
      if (t && (l = t.stateNode)) {
        var e = l[Bt] || null;
        l: switch (l = t.stateNode, t.type) {
          case "input":
            if (hf(l, e.value, e.defaultValue, e.defaultValue, e.checked, e.defaultChecked, e.type, e.name), t = e.name, e.type === "radio" && t != null) {
              for (e = l; e.parentNode; ) e = e.parentNode;
              for (e = e.querySelectorAll('input[name="' + It("" + t) + '"][type="radio"]'), t = 0; t < e.length; t++) {
                var a = e[t];
                if (a !== l && a.form === l.form) {
                  var u = a[Bt] || null;
                  if (!u) throw Error(h(90));
                  hf(a, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name);
                }
              }
              for (t = 0; t < e.length; t++) a = e[t], a.form === l.form && no(a);
            }
            break l;
          case "textarea":
            fo(l, e.value, e.defaultValue);
            break l;
          case "select":
            t = e.value, t != null && Ia(l, !!e.multiple, t, false);
        }
      }
    }
    var Sf = false;
    function ho(l, t, e) {
      if (Sf) return l(t, e);
      Sf = true;
      try {
        var a = l(t);
        return a;
      } finally {
        if (Sf = false, (lu !== null || tu !== null) && (Vi(), lu && (t = lu, l = tu, tu = lu = null, ro(t), l))) for (t = 0; t < l.length; t++) ro(l[t]);
      }
    }
    function Vu(l, t) {
      var e = l.stateNode;
      if (e === null) return null;
      var a = e[Bt] || null;
      if (a === null) return null;
      e = a[t];
      l: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
          break l;
        default:
          l = false;
      }
      if (l) return null;
      if (e && typeof e != "function") throw Error(h(231, t, typeof e));
      return e;
    }
    var He = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), bf = false;
    if (He) try {
      var Zu = {};
      Object.defineProperty(Zu, "passive", { get: function() {
        bf = true;
      } }), window.addEventListener("test", Zu, Zu), window.removeEventListener("test", Zu, Zu);
    } catch {
      bf = false;
    }
    var Ke = null, xf = null, Zn = null;
    function mo() {
      if (Zn) return Zn;
      var l, t = xf, e = t.length, a, u = "value" in Ke ? Ke.value : Ke.textContent, n = u.length;
      for (l = 0; l < e && t[l] === u[l]; l++) ;
      var i = e - l;
      for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
      return Zn = u.slice(l, 1 < a ? 1 - a : void 0);
    }
    function wn(l) {
      var t = l.keyCode;
      return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
    }
    function Kn() {
      return true;
    }
    function vo() {
      return false;
    }
    function jt(l) {
      function t(e, a, u, n, i) {
        this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
        for (var f in l) l.hasOwnProperty(f) && (e = l[f], this[f] = e ? e(n) : n[f]);
        return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === false) ? Kn : vo, this.isPropagationStopped = vo, this;
      }
      return k(t.prototype, { preventDefault: function() {
        this.defaultPrevented = true;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = false), this.isDefaultPrevented = Kn);
      }, stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = true), this.isPropagationStopped = Kn);
      }, persist: function() {
      }, isPersistent: Kn }), t;
    }
    var Je = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(l) {
      return l.timeStamp || Date.now();
    }, defaultPrevented: 0, isTrusted: 0 }, Jn = jt(Je), wu = k({}, Je, { view: 0, detail: 0 }), Hh = jt(wu), Tf, Ef, Ku, $n = k({}, wu, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: _f, button: 0, buttons: 0, relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    }, movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Ku && (Ku && l.type === "mousemove" ? (Tf = l.screenX - Ku.screenX, Ef = l.screenY - Ku.screenY) : Ef = Tf = 0, Ku = l), Tf);
    }, movementY: function(l) {
      return "movementY" in l ? l.movementY : Ef;
    } }), yo = jt($n), ph = k({}, $n, { dataTransfer: 0 }), Uh = jt(ph), Rh = k({}, wu, { relatedTarget: 0 }), Of = jt(Rh), Bh = k({}, Je, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Yh = jt(Bh), qh = k({}, Je, { clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    } }), Gh = jt(qh), Qh = k({}, Je, { data: 0 }), go = jt(Qh), Xh = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, Lh = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, Vh = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
    function Zh(l) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(l) : (l = Vh[l]) ? !!t[l] : false;
    }
    function _f() {
      return Zh;
    }
    var wh = k({}, wu, { key: function(l) {
      if (l.key) {
        var t = Xh[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = wn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Lh[l.keyCode] || "Unidentified" : "";
    }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: _f, charCode: function(l) {
      return l.type === "keypress" ? wn(l) : 0;
    }, keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }, which: function(l) {
      return l.type === "keypress" ? wn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    } }), Kh = jt(wh), Jh = k({}, $n, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), So = jt(Jh), $h = k({}, Je, { submitter: 0 }), Wh = jt($h), kh = k({}, wu, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: _f }), Fh = jt(kh), Ih = k({}, Je, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Ph = jt(Ih), lm = k({}, $n, { deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    }, deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    }, deltaZ: 0, deltaMode: 0 }), tm = jt(lm), em = k({}, Je, { newState: 0, oldState: 0, source: 0 }), am = jt(em), um = [9, 13, 27, 32], zf = He && "CompositionEvent" in window, Ju = null;
    He && "documentMode" in document && (Ju = document.documentMode);
    var nm = He && "TextEvent" in window && !Ju, bo = He && (!zf || Ju && 8 < Ju && 11 >= Ju), xo = " ", To = false;
    function Eo(l, t) {
      switch (l) {
        case "keyup":
          return um.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return true;
        default:
          return false;
      }
    }
    function Oo(l) {
      return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
    }
    var eu = false;
    function im(l, t) {
      switch (l) {
        case "compositionend":
          return Oo(t);
        case "keypress":
          return t.which !== 32 ? null : (To = true, xo);
        case "textInput":
          return l = t.data, l === xo && To ? null : l;
        default:
          return null;
      }
    }
    function fm(l, t) {
      if (eu) return l === "compositionend" || !zf && Eo(l, t) ? (l = mo(), Zn = xf = Ke = null, eu = false, l) : null;
      switch (l) {
        case "paste":
          return null;
        case "keypress":
          if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return bo && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var cm = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
    function _o(l) {
      var t = l && l.nodeName && l.nodeName.toLowerCase();
      return t === "input" ? !!cm[l.type] : t === "textarea";
    }
    function zo(l, t, e, a) {
      lu ? tu ? tu.push(a) : tu = [a] : lu = a, t = Wi(t, "onChange"), 0 < t.length && (e = new Jn("onChange", "change", null, e, a), l.push({ event: e, listeners: t }));
    }
    var $u = null, Wu = null;
    function sm(l) {
      r0(l, 0);
    }
    function Wn(l) {
      var t = Lu(l);
      if (no(t)) return l;
    }
    function Mo(l, t) {
      if (l === "change") return t;
    }
    var Ao = false;
    if (He) {
      var Mf;
      if (He) {
        var Af = "oninput" in document;
        if (!Af) {
          var No = document.createElement("div");
          No.setAttribute("oninput", "return;"), Af = typeof No.oninput == "function";
        }
        Mf = Af;
      } else Mf = false;
      Ao = Mf && (!document.documentMode || 9 < document.documentMode);
    }
    function jo() {
      $u && ($u.detachEvent("onpropertychange", Co), Wu = $u = null);
    }
    function Co(l) {
      if (l.propertyName === "value" && Wn(Wu)) {
        var t = [];
        zo(t, Wu, l, gf(l)), ho(sm, t);
      }
    }
    function om(l, t, e) {
      l === "focusin" ? (jo(), $u = t, Wu = e, $u.attachEvent("onpropertychange", Co)) : l === "focusout" && jo();
    }
    function dm(l) {
      if (l === "selectionchange" || l === "keyup" || l === "keydown") return Wn(Wu);
    }
    function rm(l, t) {
      if (l === "click") return Wn(t);
    }
    function hm(l, t) {
      if (l === "input" || l === "change") return Wn(t);
    }
    function mm(l, t) {
      return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
    }
    var Zt = typeof Object.is == "function" ? Object.is : mm;
    function ku(l, t) {
      if (Zt(l, t)) return true;
      if (typeof l != "object" || l === null || typeof t != "object" || t === null) return false;
      var e = Object.keys(l), a = Object.keys(t);
      if (e.length !== a.length) return false;
      for (a = 0; a < e.length; a++) {
        var u = e[a];
        if (!tl.call(t, u) || !Zt(l[u], t[u])) return false;
      }
      return true;
    }
    function Nf(l) {
      if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
      try {
        return l.activeElement || l.body;
      } catch {
        return l.body;
      }
    }
    function Do(l) {
      for (; l && l.firstChild; ) l = l.firstChild;
      return l;
    }
    function Ho(l, t) {
      var e = Do(l);
      l = 0;
      for (var a; e; ) {
        if (e.nodeType === 3) {
          if (a = l + e.textContent.length, l <= t && a >= t) return { node: e, offset: t - l };
          l = a;
        }
        l: {
          for (; e; ) {
            if (e.nextSibling) {
              e = e.nextSibling;
              break l;
            }
            e = e.parentNode;
          }
          e = void 0;
        }
        e = Do(e);
      }
    }
    function po(l, t) {
      return l && t ? l === t ? true : l && l.nodeType === 3 ? false : t && t.nodeType === 3 ? po(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : false : false;
    }
    function Uo(l) {
      l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
      for (var t = Nf(l.document); t instanceof l.HTMLIFrameElement; ) {
        try {
          var e = typeof t.contentWindow.location.href == "string";
        } catch {
          e = false;
        }
        if (e) l = t.contentWindow;
        else break;
        t = Nf(l.document);
      }
      return t;
    }
    function jf(l) {
      var t = l && l.nodeName && l.nodeName.toLowerCase();
      return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
    }
    var vm = He && "documentMode" in document && 11 >= document.documentMode, au = null, Cf = null, Fu = null, Df = false;
    function Ro(l, t, e) {
      var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
      Df || au == null || au !== Nf(a) || (a = au, "selectionStart" in a && jf(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = { anchorNode: a.anchorNode, anchorOffset: a.anchorOffset, focusNode: a.focusNode, focusOffset: a.focusOffset }), Fu && ku(Fu, a) || (Fu = a, a = Wi(Cf, "onSelect"), 0 < a.length && (t = new Jn("onSelect", "select", null, t, e), l.push({ event: t, listeners: a }), t.target = au)));
    }
    function _a(l, t) {
      var e = {};
      return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
    }
    var uu = { animationend: _a("Animation", "AnimationEnd"), animationiteration: _a("Animation", "AnimationIteration"), animationstart: _a("Animation", "AnimationStart"), transitionrun: _a("Transition", "TransitionRun"), transitionstart: _a("Transition", "TransitionStart"), transitioncancel: _a("Transition", "TransitionCancel"), transitionend: _a("Transition", "TransitionEnd") }, Hf = {}, Bo = {};
    He && (Bo = document.createElement("div").style, "AnimationEvent" in window || (delete uu.animationend.animation, delete uu.animationiteration.animation, delete uu.animationstart.animation), "TransitionEvent" in window || delete uu.transitionend.transition);
    function za(l) {
      if (Hf[l]) return Hf[l];
      if (!uu[l]) return l;
      var t = uu[l], e;
      for (e in t) if (t.hasOwnProperty(e) && e in Bo) return Hf[l] = t[e];
      return l;
    }
    var Yo = za("animationend"), qo = za("animationiteration"), Go = za("animationstart"), ym = za("transitionrun"), gm = za("transitionstart"), Sm = za("transitioncancel"), Qo = za("transitionend"), Xo = /* @__PURE__ */ new Map(), pf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    pf.push("scrollEnd");
    function oe(l, t) {
      Xo.set(l, t), Oa(t, [l]);
    }
    var bm = 0;
    function pe(l, t) {
      if (l.name != null && l.name !== "auto") return l.name;
      if (t.autoName !== null) return t.autoName;
      l = me.identifierPrefix;
      var e = bm++;
      return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
    }
    function Lo(l) {
      if (l == null || typeof l == "string") return l;
      var t = null, e = _u;
      if (e !== null) for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
      return t ?? l.default;
    }
    function Ue(l, t) {
      return l = Lo(l), t = Lo(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
    }
    var kn = typeof reportError == "function" ? reportError : function(l) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var t = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l), error: l });
        if (!window.dispatchEvent(t)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", l);
        return;
      }
      console.error(l);
    }, Pt = [], nu = 0, Uf = 0;
    function Fn() {
      for (var l = nu, t = Uf = nu = 0; t < l; ) {
        var e = Pt[t];
        Pt[t++] = null;
        var a = Pt[t];
        Pt[t++] = null;
        var u = Pt[t];
        Pt[t++] = null;
        var n = Pt[t];
        if (Pt[t++] = null, a !== null && u !== null) {
          var i = a.pending;
          i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
        }
        n !== 0 && Vo(e, u, n);
      }
    }
    function In(l, t, e, a) {
      Pt[nu++] = l, Pt[nu++] = t, Pt[nu++] = e, Pt[nu++] = a, Uf |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
    }
    function Rf(l, t, e, a) {
      return In(l, t, e, a), Pn(l);
    }
    function Ma(l, t) {
      return In(l, null, null, t), Pn(l);
    }
    function Vo(l, t, e) {
      l.lanes |= e;
      var a = l.alternate;
      a !== null && (a.lanes |= e);
      for (var u = false, n = l.return; n !== null; ) n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = true)), l = n, n = n.return;
      return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - zt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
    }
    function Pn(l) {
      if (50 < xn) throw xn = 0, Li = null, Error(h(185));
      for (var t = l.return; t !== null; ) l = t, t = l.return;
      return l.tag === 3 ? l.stateNode : null;
    }
    var iu = {};
    function xm(l, t, e, a) {
      this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Yt(l, t, e, a) {
      return new xm(l, t, e, a);
    }
    function Bf(l) {
      return l = l.prototype, !(!l || !l.isReactComponent);
    }
    function Re(l, t) {
      var e = l.alternate;
      return e === null ? (e = Yt(l.tag, t, l.key, l.mode), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
    }
    function Zo(l, t) {
      l.flags &= 1206910978;
      var e = l.alternate;
      return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }), l;
    }
    function li(l, t, e, a, u, n) {
      var i = 0;
      if (a = l, typeof a == "function") Bf(a) && (i = 1);
      else if (typeof a == "string") i = $v(l, e, Yl.current) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
      else l: switch (a) {
        case ct:
          return l = Yt(31, e, t, u), l.elementType = ct, l.lanes = n, l;
        case M:
          return Aa(e.children, u, n, t);
        case Wl:
          i = 8, u |= 24;
          break;
        case Ll:
          return l = Yt(12, e, t, u | 2), l.elementType = Ll, l.lanes = n, l;
        case Z:
          return l = Yt(13, e, t, u), l.elementType = Z, l.lanes = n, l;
        case P:
          return l = Yt(19, e, t, u), l.elementType = P, l.lanes = n, l;
        case fe:
        case r:
          return l = u | 32, l = Yt(30, e, t, l), l.elementType = r, l.lanes = n, l.stateNode = { autoName: null, paired: null, clones: null, ref: null }, l;
        default:
          if (typeof a == "object" && a !== null) switch (a.$$typeof) {
            case El:
              i = 10;
              break l;
            case pl:
              i = 9;
              break l;
            case C:
              i = 11;
              break l;
            case _l:
              i = 14;
              break l;
            case zl:
              i = 16, a = null;
              break l;
          }
          i = 29, e = Error(h(130, l === null ? "null" : typeof l, "")), a = null;
      }
      return t = Yt(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
    }
    function Aa(l, t, e, a) {
      return l = Yt(7, l, a, t), l.lanes = e, l;
    }
    function Yf(l, t, e) {
      return l = Yt(6, l, null, t), l.lanes = e, l;
    }
    function wo(l) {
      var t = Yt(18, null, null, 0);
      return t.stateNode = l, t;
    }
    function qf(l, t, e) {
      return t = Yt(4, l.children !== null ? l.children : [], l.key, t), t.lanes = e, t.stateNode = { containerInfo: l.containerInfo, pendingChildren: null, implementation: l.implementation }, t;
    }
    var Ko = /* @__PURE__ */ new WeakMap();
    function le(l, t) {
      if (typeof l == "object" && l !== null) {
        var e = Ko.get(l);
        return e !== void 0 ? e : (t = { value: l, source: t, stack: ba(t) }, Ko.set(l, t), t);
      }
      return { value: l, source: t, stack: ba(t) };
    }
    var fu = [], cu = 0, ti = null, Iu = 0, te = [], ee = 0, $e = null, be = 1, xe = "";
    function Be(l, t) {
      fu[cu++] = Iu, fu[cu++] = ti, ti = l, Iu = t;
    }
    function Jo(l, t, e) {
      te[ee++] = be, te[ee++] = xe, te[ee++] = $e, $e = l;
      var a = be;
      l = xe;
      var u = 32 - zt(a) - 1;
      a &= ~(1 << u), e += 1;
      var n = 32 - zt(t) + u;
      if (30 < n) {
        var i = u - u % 5;
        n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, be = 1 << 32 - zt(t) + u | e << u | a, xe = n + l;
      } else be = 1 << n | e << u | a, xe = l;
    }
    function ei(l) {
      l.return !== null && (Be(l, 1), Jo(l, 1, 0));
    }
    function Gf(l) {
      for (; l === ti; ) ti = fu[--cu], fu[cu] = null, Iu = fu[--cu], fu[cu] = null;
      for (; l === $e; ) $e = te[--ee], te[ee] = null, xe = te[--ee], te[ee] = null, be = te[--ee], te[ee] = null;
    }
    function $o(l, t) {
      te[ee++] = be, te[ee++] = xe, te[ee++] = $e, be = t.id, xe = t.overflow, $e = l;
    }
    var dt = null, Ql = null, dl = false, We = null, ae = false, Qf = Error(h(519));
    function ke(l) {
      var t = Error(h(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
      throw Pu(le(t, l)), Qf;
    }
    function Wo(l) {
      var t = l.stateNode, e = l.type, a = l.memoizedProps;
      switch (t[vt] = l, t[Bt] = a, e) {
        case "dialog":
          hl("cancel", t), hl("close", t);
          break;
        case "iframe":
        case "object":
        case "embed":
          hl("load", t);
          break;
        case "video":
        case "audio":
          for (e = 0; e < En.length; e++) hl(En[e], t);
          break;
        case "source":
          hl("error", t);
          break;
        case "img":
        case "image":
        case "link":
          hl("error", t), hl("load", t);
          break;
        case "details":
          hl("toggle", t);
          break;
        case "input":
          hl("invalid", t), io(t, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, true);
          break;
        case "select":
          hl("invalid", t);
          break;
        case "textarea":
          hl("invalid", t), co(t, a.value, a.defaultValue, a.children);
      }
      e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === true || y0(t.textContent, e) ? (a.popover != null && (hl("beforetoggle", t), hl("toggle", t)), a.onScroll != null && hl("scroll", t), a.onScrollEnd != null && hl("scrollend", t), a.onClick != null && (t.onclick = Se), t = true) : t = false, t || ke(l, true);
    }
    function ai(l) {
      for (dt = l.return; dt; ) switch (dt.tag) {
        case 5:
        case 31:
        case 13:
          ae = false;
          return;
        case 27:
        case 3:
          ae = true;
          return;
        default:
          dt = dt.return;
      }
    }
    function su(l) {
      if (l !== dt) return false;
      if (!dl) return ai(l), dl = true, false;
      var t = l.tag, e;
      if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || ys(l.type, l.memoizedProps)), e = !e), e && Ql && ke(l), ai(l), t === 13) {
        if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(317));
        Ql = R0(l);
      } else if (t === 31) {
        if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(317));
        Ql = R0(l);
      } else t === 27 ? (t = Ql, ra(l.type) ? (l = zs, zs = null, Ql = l) : Ql = t) : Ql = dt ? ne(l.stateNode.nextSibling) : null;
      return true;
    }
    function Na() {
      Ql = dt = null, dl = false;
    }
    function Xf() {
      var l = We;
      return l !== null && (Qt === null ? Qt = l : Qt.push.apply(Qt, l), We = null), l;
    }
    function Pu(l) {
      We === null ? We = [l] : We.push(l);
    }
    var Lf = pt(null), ja = null, Ye = null;
    function Fe(l, t, e) {
      fl(Lf, t._currentValue), t._currentValue = e;
    }
    function qe(l) {
      l._currentValue = Lf.current, Kl(Lf);
    }
    function ui(l, t, e) {
      for (; l !== null; ) {
        var a = l.alternate;
        if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
        l = l.return;
      }
    }
    function Vf(l, t, e, a) {
      var u = l.child;
      for (u !== null && (u.return = l); u !== null; ) {
        var n = u.dependencies;
        if (n !== null) {
          var i = u.child;
          n = n.firstContext;
          l: for (; n !== null; ) {
            var f = n;
            n = u;
            for (var o = 0; o < t.length; o++) if (f.context === t[o]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), ui(n.return, e, l), a || (i = null);
              break l;
            }
            n = f.next;
          }
        } else if (u.tag === 18) {
          if (i = u.return, i === null) throw Error(h(341));
          i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), ui(i, e, l), i = null;
        } else u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), ui(u.return, e, l), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
        if (i !== null) i.return = u;
        else for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
        u = i;
      }
    }
    function Ca(l, t, e, a) {
      l = null;
      for (var u = t, n = false; u !== null; ) {
        if (!n) {
          if ((u.flags & 524288) !== 0) n = true;
          else if ((u.flags & 262144) !== 0) break;
        }
        if (u.tag === 10) {
          var i = u.alternate;
          if (i === null) throw Error(h(387));
          if (i = i.memoizedProps, i !== null) {
            var f = u.type;
            Zt(u.pendingProps.value, i.value) || (l !== null ? l.push(f) : l = [f]);
          }
        } else if (u === Sa.current) {
          if (i = u.alternate, i === null) throw Error(h(387));
          i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(Uu) : l = [Uu]);
        }
        u = u.return;
      }
      return l !== null && Vf(t, l, e, a), t.flags |= 262144, l !== null;
    }
    function ni(l) {
      for (l = l.firstContext; l !== null; ) {
        if (!Zt(l.context._currentValue, l.memoizedValue)) return true;
        l = l.next;
      }
      return false;
    }
    function Da(l) {
      ja = l, Ye = null, l = l.dependencies, l !== null && (l.firstContext = null);
    }
    function yt(l) {
      return ko(ja, l);
    }
    function ii(l, t) {
      return ja === null && Da(l), ko(l, t);
    }
    function ko(l, t) {
      var e = t._currentValue;
      if (t = { context: t, memoizedValue: e, next: null }, Ye === null) {
        if (l === null) throw Error(h(308));
        Ye = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
      } else Ye = Ye.next = t;
      return e;
    }
    var Tm = typeof AbortController < "u" ? AbortController : function() {
      var l = [], t = this.signal = { aborted: false, addEventListener: function(e, a) {
        l.push(a);
      } };
      this.abort = function() {
        t.aborted = true, l.forEach(function(e) {
          return e();
        });
      };
    }, Em = T.unstable_scheduleCallback, Om = T.unstable_NormalPriority, lt = { $$typeof: El, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
    function Zf() {
      return { controller: new Tm(), data: /* @__PURE__ */ new Map(), refCount: 0 };
    }
    function ln(l) {
      l.refCount--, l.refCount === 0 && Em(Om, function() {
        l.controller.abort();
      });
    }
    function Fo(l, t) {
      if ((l.pendingLanes & 4194048) !== 0) {
        var e = l.transitionTypes;
        for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
          var a = t[l];
          e.indexOf(a) === -1 && e.push(a);
        }
      }
    }
    var tn = null;
    function _m(l) {
      var t = l.transitionTypes;
      return l.transitionTypes = null, t;
    }
    var en = null, wf = 0, Ha = 0, ou = null;
    function zm(l, t) {
      if (en === null) {
        var e = en = [];
        wf = 0, Ha = fs(), ou = { status: "pending", value: void 0, then: function(a) {
          e.push(a);
        } };
      }
      return wf++, t.then(Io, Io), t;
    }
    function Io() {
      if (--wf === 0 && (tn = null, en !== null)) {
        ou !== null && (ou.status = "fulfilled");
        var l = en;
        en = null, Ha = 0, ou = null;
        for (var t = 0; t < l.length; t++) (0, l[t])();
      }
    }
    function Mm(l, t) {
      var e = [], a = { status: "pending", value: null, reason: null, then: function(u) {
        e.push(u);
      } };
      return l.then(function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      }, function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++) (0, e[u])(void 0);
      }), a;
    }
    var Po = p.S;
    p.S = function(l, t) {
      if (wr = At(), typeof t == "object" && t !== null && typeof t.then == "function" && zm(l, t), tn !== null) for (var e = Nu; e !== null; ) Fo(e, tn), e = e.next;
      if (e = l.types, e !== null) {
        for (var a = Nu; a !== null; ) Fo(a, e), a = a.next;
        if (Ha !== 0) {
          a = tn, a === null && (a = tn = []);
          for (var u = 0; u < e.length; u++) {
            var n = e[u];
            a.indexOf(n) === -1 && a.push(n);
          }
        }
      }
      Po !== null && Po(l, t);
    };
    var pa = pt(null);
    function Kf() {
      var l = pa.current;
      return l !== null ? l : Rl.pooledCache;
    }
    function fi(l, t) {
      t === null ? fl(pa, pa.current) : fl(pa, t.pool);
    }
    function ld() {
      var l = Kf();
      return l === null ? null : { parent: lt._currentValue, pool: l };
    }
    var du = Error(h(460)), Jf = Error(h(474)), ci = Error(h(542)), si = { then: function() {
    } };
    function td(l) {
      return l = l.status, l === "fulfilled" || l === "rejected";
    }
    function ed(l, t, e) {
      switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Se, Se), t = e), t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw l = t.reason, ud(l), l === void 0 && !("reason" in t) ? Error(h(600)) : l;
        default:
          if (typeof t.status == "string") t.then(Se, Se);
          else {
            if (l = Rl, l !== null && 100 < l.shellSuspendCounter) throw Error(h(482));
            l = t, l.status = "pending", l.then(function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            }, function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            });
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw l = t.reason, ud(l), l;
          }
          throw Ra = t, du;
      }
    }
    function Ua(l) {
      try {
        var t = l._init;
        return t(l._payload);
      } catch (e) {
        throw e !== null && typeof e == "object" && typeof e.then == "function" ? (Ra = e, du) : e;
      }
    }
    var Ra = null;
    function ad() {
      if (Ra === null) throw Error(h(459));
      var l = Ra;
      return Ra = null, l;
    }
    function ud(l) {
      if (l === du || l === ci) throw Error(h(483));
    }
    var ru = null, an = 0;
    function oi(l) {
      var t = an;
      return an += 1, ru === null && (ru = []), ed(ru, l, t);
    }
    function Ie(l, t) {
      t = t.props.ref, l.ref = t !== void 0 ? t : null;
    }
    function di(l, t) {
      throw t.$$typeof === Sl ? Error(h(525)) : (l = Object.prototype.toString.call(t), Error(h(31, l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l)));
    }
    function nd(l) {
      function t(v, d) {
        if (l) {
          var S = v.deletions;
          S === null ? (v.deletions = [d], v.flags |= 16) : S.push(d);
        }
      }
      function e(v, d) {
        if (!l) return null;
        for (; d !== null; ) t(v, d), d = d.sibling;
        return null;
      }
      function a(v) {
        for (var d = /* @__PURE__ */ new Map(); v !== null; ) v.key === null ? d.set(v.index, v) : d.set(v.key, v), v = v.sibling;
        return d;
      }
      function u(v, d) {
        return v = Re(v, d), v.index = 0, v.sibling = null, v;
      }
      function n(v, d, S) {
        return v.index = S, l ? (S = v.alternate, S !== null ? (S = S.index, S < d ? (v.flags |= 2, d) : S) : (v.flags |= 134217730, d)) : (v.flags |= 1048576, d);
      }
      function i(v) {
        return l && v.alternate === null && (v.flags |= 134217730), v;
      }
      function f(v, d, S, O) {
        return d === null || d.tag !== 6 ? (d = Yf(S, v.mode, O), d.return = v, d) : (d = u(d, S), d.return = v, d);
      }
      function o(v, d, S, O) {
        var G = S.type;
        return G === M ? (v = x(v, d, S.props.children, O, S.key), Ie(v, S), v) : d !== null && (d.elementType === G || typeof G == "object" && G !== null && G.$$typeof === zl && Ua(G) === d.type) ? (d = u(d, S.props), Ie(d, S), d.return = v, d) : (d = li(S.type, S.key, S.props, null, v.mode, O), Ie(d, S), d.return = v, d);
      }
      function y(v, d, S, O) {
        return d === null || d.tag !== 4 || d.stateNode.containerInfo !== S.containerInfo || d.stateNode.implementation !== S.implementation ? (d = qf(S, v.mode, O), d.return = v, d) : (d = u(d, S.children || []), d.return = v, d);
      }
      function x(v, d, S, O, G) {
        return d === null || d.tag !== 7 ? (d = Aa(S, v.mode, O, G), d.return = v, d) : (d = u(d, S), d.return = v, d);
      }
      function _(v, d, S) {
        if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint") return d = Yf("" + d, v.mode, S), d.return = v, d;
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case Il:
              return S = li(d.type, d.key, d.props, null, v.mode, S), Ie(S, d), S.return = v, S;
            case ft:
              return d = qf(d, v.mode, S), d.return = v, d;
            case zl:
              return d = Ua(d), _(v, d, S);
          }
          if (Ol(d) || q(d)) return d = Aa(d, v.mode, S, null), d.return = v, d;
          if (typeof d.then == "function") return _(v, oi(d), S);
          if (d.$$typeof === El) return _(v, ii(v, d), S);
          di(v, d);
        }
        return null;
      }
      function m(v, d, S, O) {
        var G = d !== null ? d.key : null;
        if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint") return G !== null ? null : f(v, d, "" + S, O);
        if (typeof S == "object" && S !== null) {
          switch (S.$$typeof) {
            case Il:
              return S.key === G ? o(v, d, S, O) : null;
            case ft:
              return S.key === G ? y(v, d, S, O) : null;
            case zl:
              return S = Ua(S), m(v, d, S, O);
          }
          if (Ol(S) || q(S)) return G !== null ? null : x(v, d, S, O, null);
          if (typeof S.then == "function") return m(v, d, oi(S), O);
          if (S.$$typeof === El) return m(v, d, ii(v, S), O);
          di(v, S);
        }
        return null;
      }
      function b(v, d, S, O, G) {
        if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint") return v = v.get(S) || null, f(d, v, "" + O, G);
        if (typeof O == "object" && O !== null) {
          switch (O.$$typeof) {
            case Il:
              return v = v.get(O.key === null ? S : O.key) || null, o(d, v, O, G);
            case ft:
              return v = v.get(O.key === null ? S : O.key) || null, y(d, v, O, G);
            case zl:
              return O = Ua(O), b(v, d, S, O, G);
          }
          if (Ol(O) || q(O)) return v = v.get(S) || null, x(d, v, O, G, null);
          if (typeof O.then == "function") return b(v, d, S, oi(O), G);
          if (O.$$typeof === El) return b(v, d, S, ii(d, O), G);
          di(d, O);
        }
        return null;
      }
      function j(v, d, S, O) {
        for (var G = null, gl = null, F = d, al = d = 0, at = null; F !== null && al < S.length; al++) {
          F.index > al ? (at = F, F = null) : at = F.sibling;
          var xl = m(v, F, S[al], O);
          if (xl === null) {
            F === null && (F = at);
            break;
          }
          l && F && xl.alternate === null && t(v, F), d = n(xl, d, al), gl === null ? G = xl : gl.sibling = xl, gl = xl, F = at;
        }
        if (al === S.length) return e(v, F), dl && Be(v, al), G;
        if (F === null) {
          for (; al < S.length; al++) F = _(v, S[al], O), F !== null && (d = n(F, d, al), gl === null ? G = F : gl.sibling = F, gl = F);
          return dl && Be(v, al), G;
        }
        for (F = a(F); al < S.length; al++) at = b(F, v, al, S[al], O), at !== null && (l && (xl = at.alternate, xl !== null && F.delete(xl.key === null ? al : xl.key)), d = n(at, d, al), gl === null ? G = at : gl.sibling = at, gl = at);
        return l && F.forEach(function(ga) {
          return t(v, ga);
        }), dl && Be(v, al), G;
      }
      function V(v, d, S, O) {
        if (S == null) throw Error(h(151));
        for (var G = null, gl = null, F = d, al = d = 0, at = null, xl = S.next(); F !== null && !xl.done; al++, xl = S.next()) {
          F.index > al ? (at = F, F = null) : at = F.sibling;
          var ga = m(v, F, xl.value, O);
          if (ga === null) {
            F === null && (F = at);
            break;
          }
          l && F && ga.alternate === null && t(v, F), d = n(ga, d, al), gl === null ? G = ga : gl.sibling = ga, gl = ga, F = at;
        }
        if (xl.done) return e(v, F), dl && Be(v, al), G;
        if (F === null) {
          for (; !xl.done; al++, xl = S.next()) xl = _(v, xl.value, O), xl !== null && (d = n(xl, d, al), gl === null ? G = xl : gl.sibling = xl, gl = xl);
          return dl && Be(v, al), G;
        }
        for (F = a(F); !xl.done; al++, xl = S.next()) xl = b(F, v, al, xl.value, O), xl !== null && (l && (at = xl.alternate, at !== null && F.delete(at.key === null ? al : at.key)), d = n(xl, d, al), gl === null ? G = xl : gl.sibling = xl, gl = xl);
        return l && F.forEach(function(iy) {
          return t(v, iy);
        }), dl && Be(v, al), G;
      }
      function sl(v, d, S, O) {
        if (typeof S == "object" && S !== null && S.type === M && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
          switch (S.$$typeof) {
            case Il:
              l: {
                for (var G = S.key; d !== null; ) {
                  if (d.key === G) {
                    if (G = S.type, G === M) {
                      if (d.tag === 7) {
                        e(v, d.sibling), O = u(d, S.props.children), Ie(O, S), O.return = v, v = O;
                        break l;
                      }
                    } else if (d.elementType === G || typeof G == "object" && G !== null && G.$$typeof === zl && Ua(G) === d.type) {
                      e(v, d.sibling), O = u(d, S.props), Ie(O, S), O.return = v, v = O;
                      break l;
                    }
                    e(v, d);
                    break;
                  } else t(v, d);
                  d = d.sibling;
                }
                S.type === M ? (O = Aa(S.props.children, v.mode, O, S.key), Ie(O, S), O.return = v, v = O) : (O = li(S.type, S.key, S.props, null, v.mode, O), Ie(O, S), O.return = v, v = O);
              }
              return i(v);
            case ft:
              l: {
                for (G = S.key; d !== null; ) {
                  if (d.key === G) if (d.tag === 4 && d.stateNode.containerInfo === S.containerInfo && d.stateNode.implementation === S.implementation) {
                    e(v, d.sibling), O = u(d, S.children || []), O.return = v, v = O;
                    break l;
                  } else {
                    e(v, d);
                    break;
                  }
                  else t(v, d);
                  d = d.sibling;
                }
                O = qf(S, v.mode, O), O.return = v, v = O;
              }
              return i(v);
            case zl:
              return S = Ua(S), sl(v, d, S, O);
          }
          if (Ol(S)) return j(v, d, S, O);
          if (q(S)) {
            if (G = q(S), typeof G != "function") throw Error(h(150));
            return S = G.call(S), V(v, d, S, O);
          }
          if (typeof S.then == "function") return sl(v, d, oi(S), O);
          if (S.$$typeof === El) return sl(v, d, ii(v, S), O);
          di(v, S);
        }
        return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, d !== null && d.tag === 6 ? (e(v, d.sibling), O = u(d, S), O.return = v, v = O) : (e(v, d), O = Yf(S, v.mode, O), O.return = v, v = O), i(v)) : e(v, d);
      }
      return function(v, d, S, O) {
        try {
          an = 0;
          var G = sl(v, d, S, O);
          return ru = null, G;
        } catch (F) {
          if (F === du || F === ci) throw F;
          var gl = Yt(29, F, null, v.mode);
          return gl.lanes = O, gl.return = v, gl;
        } finally {
        }
      };
    }
    var Ba = nd(true), id = nd(false), Pe = false;
    function $f(l) {
      l.updateQueue = { baseState: l.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
    }
    function Wf(l, t) {
      l = l.updateQueue, t.updateQueue === l && (t.updateQueue = { baseState: l.baseState, firstBaseUpdate: l.firstBaseUpdate, lastBaseUpdate: l.lastBaseUpdate, shared: l.shared, callbacks: null });
    }
    function la(l) {
      return { lane: l, tag: 0, payload: null, callback: null, next: null };
    }
    function ta(l, t, e) {
      var a = l.updateQueue;
      if (a === null) return null;
      if (a = a.shared, (Nl & 2) !== 0) {
        var u = a.pending;
        return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Pn(l), Vo(l, null, e), t;
      }
      return In(l, a, t, e), Pn(l);
    }
    function un(l, t, e) {
      if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
        var a = t.lanes;
        a &= l.pendingLanes, e |= a, t.lanes = e, Ks(l, e);
      }
    }
    function kf(l, t) {
      var e = l.updateQueue, a = l.alternate;
      if (a !== null && (a = a.updateQueue, e === a)) {
        var u = null, n = null;
        if (e = e.firstBaseUpdate, e !== null) {
          do {
            var i = { lane: e.lane, tag: e.tag, payload: e.payload, callback: null, next: null };
            n === null ? u = n = i : n = n.next = i, e = e.next;
          } while (e !== null);
          n === null ? u = n = t : n = n.next = t;
        } else u = n = t;
        e = { baseState: a.baseState, firstBaseUpdate: u, lastBaseUpdate: n, shared: a.shared, callbacks: a.callbacks }, l.updateQueue = e;
        return;
      }
      l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
    }
    var Ff = false;
    function nn() {
      if (Ff) {
        var l = ou;
        if (l !== null) throw l;
      }
    }
    function fn(l, t, e, a) {
      Ff = false;
      var u = l.updateQueue;
      Pe = false;
      var n = u.firstBaseUpdate, i = u.lastBaseUpdate, f = u.shared.pending;
      if (f !== null) {
        u.shared.pending = null;
        var o = f, y = o.next;
        o.next = null, i === null ? n = y : i.next = y, i = o;
        var x = l.alternate;
        x !== null && (x = x.updateQueue, f = x.lastBaseUpdate, f !== i && (f === null ? x.firstBaseUpdate = y : f.next = y, x.lastBaseUpdate = o));
      }
      if (n !== null) {
        var _ = u.baseState;
        i = 0, x = y = o = null, f = n;
        do {
          var m = f.lane & -536870913, b = m !== f.lane;
          if (b ? (yl & m) === m : (a & m) === m) {
            m !== 0 && m === Ha && (Ff = true), x !== null && (x = x.next = { lane: 0, tag: f.tag, payload: f.payload, callback: null, next: null });
            l: {
              var j = l, V = f;
              m = t;
              var sl = e;
              switch (V.tag) {
                case 1:
                  if (j = V.payload, typeof j == "function") {
                    _ = j.call(sl, _, m);
                    break l;
                  }
                  _ = j;
                  break l;
                case 3:
                  j.flags = j.flags & -65537 | 128;
                case 0:
                  if (j = V.payload, m = typeof j == "function" ? j.call(sl, _, m) : j, m == null) break l;
                  _ = k({}, _, m);
                  break l;
                case 2:
                  Pe = true;
              }
            }
            m = f.callback, m !== null && (l.flags |= 64, b && (l.flags |= 8192), b = u.callbacks, b === null ? u.callbacks = [m] : b.push(m));
          } else b = { lane: m, tag: f.tag, payload: f.payload, callback: f.callback, next: null }, x === null ? (y = x = b, o = _) : x = x.next = b, i |= m;
          if (f = f.next, f === null) {
            if (f = u.shared.pending, f === null) break;
            b = f, f = b.next, b.next = null, u.lastBaseUpdate = b, u.shared.pending = null;
          }
        } while (true);
        x === null && (o = _), u.baseState = o, u.firstBaseUpdate = y, u.lastBaseUpdate = x, n === null && (u.shared.lanes = 0), ca |= i, l.lanes = i, l.memoizedState = _;
      }
    }
    function fd(l, t) {
      if (typeof l != "function") throw Error(h(191, l));
      l.call(t);
    }
    function cd(l, t) {
      var e = l.callbacks;
      if (e !== null) for (l.callbacks = null, l = 0; l < e.length; l++) fd(e[l], t);
    }
    var ea = pt(null), ri = pt(0);
    function sd(l, t) {
      l = Ve, fl(ri, l), fl(ea, t), Ve = l | t.baseLanes;
    }
    function If() {
      fl(ri, Ve), fl(ea, ea.current);
    }
    function Pf() {
      Ve = ri.current, Kl(ea), Kl(ri);
    }
    var gt = pt(null), Mt = null;
    function aa(l) {
      var t = l.alternate;
      fl(St, St.current & 1), fl(gt, l), Mt === null && (t === null || ea.current !== null || t.memoizedState !== null) && (Mt = l);
    }
    function lc(l) {
      fl(St, St.current), fl(gt, l), Mt === null && (Mt = l);
    }
    function od(l) {
      l.tag === 22 ? (fl(St, St.current), fl(gt, l), Mt === null && (Mt = l)) : ua();
    }
    function ua() {
      fl(St, St.current), fl(gt, gt.current);
    }
    function wt(l) {
      Kl(gt), Mt === l && (Mt = null), Kl(St);
    }
    var St = pt(0);
    function cn(l, t) {
      fl(gt, gt.current), fl(St, t);
    }
    function tc(l) {
      Kl(St), Kl(gt), Mt === l && (Mt = null);
    }
    function hi(l) {
      for (var t = l; t !== null; ) {
        if (t.tag === 13) {
          var e = t.memoizedState;
          if (e !== null && (e = e.dehydrated, e === null || Os(e) || _s(e))) return t;
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return null;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return null;
    }
    var Ge = 0, cl = null, Ul = null, tt = null, mi = false, hu = false, Ya = false, vi = 0, sn = 0, mu = null, Am = 0;
    function Jl() {
      throw Error(h(321));
    }
    function ec(l, t) {
      if (t === null) return false;
      for (var e = 0; e < t.length && e < l.length; e++) if (!Zt(l[e], t[e])) return false;
      return true;
    }
    function ac(l, t, e, a, u, n) {
      return Ge = n, cl = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, p.H = l === null || l.memoizedState === null ? Jd : $d, Ya = false, n = e(a, u), Ya = false, hu && (n = rd(t, e, a, u)), dd(l), n;
    }
    function dd(l) {
      p.H = Ei;
      var t = Ul !== null && Ul.next !== null;
      if (Ge = 0, tt = Ul = cl = null, mi = false, sn = 0, mu = null, t) throw Error(h(300));
      l === null || et || (l = l.dependencies, l !== null && ni(l) && (et = true));
    }
    function rd(l, t, e, a) {
      cl = l;
      var u = 0;
      do {
        if (hu && (mu = null), sn = 0, hu = false, 25 <= u) throw Error(h(301));
        if (u += 1, tt = Ul = null, l.updateQueue != null) {
          var n = l.updateQueue;
          n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
        }
        p.H = Rm, n = t(e, a);
      } while (hu);
      return n;
    }
    function Nm() {
      var l = p.H, t = l.useState()[0];
      return t = typeof t.then == "function" ? on(t) : t, l = l.useState()[0], (Ul !== null ? Ul.memoizedState : null) !== l && (cl.flags |= 1024), t;
    }
    function uc() {
      var l = vi !== 0;
      return vi = 0, l;
    }
    function nc(l, t, e) {
      t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
    }
    function ic(l) {
      if (mi) {
        for (l = l.memoizedState; l !== null; ) {
          var t = l.queue;
          t !== null && (t.pending = null), l = l.next;
        }
        mi = false;
      }
      Ge = 0, tt = Ul = cl = null, hu = false, sn = vi = 0, mu = null;
    }
    function Ct() {
      var l = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
      return tt === null ? cl.memoizedState = tt = l : tt = tt.next = l, tt;
    }
    function Fl() {
      if (Ul === null) {
        var l = cl.alternate;
        l = l !== null ? l.memoizedState : null;
      } else l = Ul.next;
      var t = tt === null ? cl.memoizedState : tt.next;
      if (t !== null) tt = t, Ul = l;
      else {
        if (l === null) throw cl.alternate === null ? Error(h(467)) : Error(h(310));
        Ul = l, l = { memoizedState: Ul.memoizedState, baseState: Ul.baseState, baseQueue: Ul.baseQueue, queue: Ul.queue, next: null }, tt === null ? cl.memoizedState = tt = l : tt = tt.next = l;
      }
      return tt;
    }
    function yi() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function on(l) {
      var t = sn;
      return sn += 1, mu === null && (mu = []), l = ed(mu, l, t), t = cl, (tt === null ? t.memoizedState : tt.next) === null && (t = t.alternate, p.H = t === null || t.memoizedState === null ? Jd : $d), l;
    }
    function gi(l) {
      if (l !== null && typeof l == "object") {
        if (typeof l.then == "function") return on(l);
        if (l.$$typeof === z) return;
        if (l.$$typeof === El) return yt(l);
      }
      throw Error(h(438, String(l)));
    }
    function fc(l) {
      var t = null, e = cl.updateQueue;
      if (e !== null && (t = e.memoCache), t == null) {
        var a = cl.alternate;
        a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = { data: a.data.map(function(u) {
          return u.slice();
        }), index: 0 })));
      }
      if (t == null && (t = { data: [], index: 0 }), e === null && (e = yi(), cl.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0) for (e = t.data[t.index] = Array(l), a = 0; a < l; a++) e[a] = ll;
      return t.index++, e;
    }
    function Qe(l, t) {
      return typeof t == "function" ? t(l) : t;
    }
    function Si(l) {
      var t = Fl();
      return cc(t, Ul, l);
    }
    function cc(l, t, e) {
      var a = l.queue;
      if (a === null) throw Error(h(311));
      a.lastRenderedReducer = e;
      var u = l.baseQueue, n = a.pending;
      if (n !== null) {
        if (u !== null) {
          var i = u.next;
          u.next = n.next, n.next = i;
        }
        t.baseQueue = u = n, a.pending = null;
      }
      if (n = l.baseState, u === null) l.memoizedState = n;
      else {
        t = u.next;
        var f = i = null, o = null, y = t, x = false;
        do {
          var _ = y.lane & -536870913;
          if (_ !== y.lane ? (yl & _) === _ : (Ge & _) === _) {
            var m = y.revertLane;
            if (m === 0) o !== null && (o = o.next = { lane: 0, revertLane: 0, gesture: null, action: y.action, hasEagerState: y.hasEagerState, eagerState: y.eagerState, next: null }), _ === Ha && (x = true);
            else if ((Ge & m) === m) {
              y = y.next, m === Ha && (x = true);
              continue;
            } else _ = { lane: 0, revertLane: y.revertLane, gesture: null, action: y.action, hasEagerState: y.hasEagerState, eagerState: y.eagerState, next: null }, o === null ? (f = o = _, i = n) : o = o.next = _, cl.lanes |= m, ca |= m;
            _ = y.action, Ya && e(n, _), n = y.hasEagerState ? y.eagerState : e(n, _);
          } else m = { lane: _, revertLane: y.revertLane, gesture: y.gesture, action: y.action, hasEagerState: y.hasEagerState, eagerState: y.eagerState, next: null }, o === null ? (f = o = m, i = n) : o = o.next = m, cl.lanes |= _, ca |= _;
          y = y.next;
        } while (y !== null && y !== t);
        if (o === null ? i = n : o.next = f, !Zt(n, l.memoizedState) && (et = true, x && (e = ou, e !== null))) throw e;
        l.memoizedState = n, l.baseState = i, l.baseQueue = o, a.lastRenderedState = n;
      }
      return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
    }
    function sc(l) {
      var t = Fl(), e = t.queue;
      if (e === null) throw Error(h(311));
      e.lastRenderedReducer = l;
      var a = e.dispatch, u = e.pending, n = t.memoizedState;
      if (u !== null) {
        e.pending = null;
        var i = u = u.next;
        do
          n = l(n, i.action), i = i.next;
        while (i !== u);
        Zt(n, t.memoizedState) || (et = true), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
      }
      return [n, a];
    }
    function hd(l, t, e) {
      var a = cl, u = Fl(), n = dl;
      if (n) {
        if (e === void 0) throw Error(h(407));
        e = e();
      } else e = t();
      var i = !Zt((Ul || u).memoizedState, e);
      if (i && (u.memoizedState = e, et = true), u = u.queue, rc(yd.bind(null, a, u, l), [l]), l = u.getSnapshot !== t || i || tt !== null && (tt.memoizedState.tag & 1) !== 0, vu(l ? 9 : 8, { destroy: void 0 }, vd.bind(null, a, u, e, t), null), l) {
        if (a.flags |= 2048, Rl === null) throw Error(h(349));
        n || (Ge & 127) !== 0 || md(a, t, e);
      }
      return e;
    }
    function md(l, t, e) {
      l.flags |= 16384, l = { getSnapshot: t, value: e }, t = cl.updateQueue, t === null ? (t = yi(), cl.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
    }
    function vd(l, t, e, a) {
      t.value = e, t.getSnapshot = a, gd(t) && Sd(l);
    }
    function yd(l, t, e) {
      return e(function() {
        gd(t) && Sd(l);
      });
    }
    function gd(l) {
      var t = l.getSnapshot;
      l = l.value;
      try {
        var e = t();
        return !Zt(l, e);
      } catch {
        return true;
      }
    }
    function Sd(l) {
      var t = Ma(l, 2);
      t !== null && Xt(t, l, 2);
    }
    function oc(l) {
      var t = Ct();
      if (typeof l == "function") {
        var e = l;
        if (l = e(), Ya) {
          ce(true);
          try {
            e();
          } finally {
            ce(false);
          }
        }
      }
      return t.memoizedState = t.baseState = l, t.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Qe, lastRenderedState: l }, t;
    }
    function bd(l, t, e, a) {
      return l.baseState = e, cc(l, Ul, typeof a == "function" ? a : Qe);
    }
    function jm(l, t, e, a, u) {
      if (Ti(l)) throw Error(h(485));
      if (l = t.action, l !== null) {
        var n = { payload: u, action: l, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(i) {
          n.listeners.push(i);
        } };
        p.T !== null ? e(true) : n.isTransition = false, a(n), e = t.pending, e === null ? (n.next = t.pending = n, xd(t, n)) : (n.next = e.next, t.pending = e.next = n);
      }
    }
    function xd(l, t) {
      var e = t.action, a = t.payload, u = l.state;
      if (t.isTransition) {
        var n = p.T, i = {};
        i.types = n !== null ? n.types : null, p.T = i;
        try {
          var f = e(u, a), o = p.S;
          o !== null && o(i, f), Td(l, t, f);
        } catch (y) {
          dc(l, t, y);
        } finally {
          n !== null && i.types !== null && (n.types = i.types), p.T = n;
        }
      } else try {
        n = e(u, a), Td(l, t, n);
      } catch (y) {
        dc(l, t, y);
      }
    }
    function Td(l, t, e) {
      e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(function(a) {
        Ed(l, t, a);
      }, function(a) {
        return dc(l, t, a);
      }) : Ed(l, t, e);
    }
    function Ed(l, t, e) {
      t.status = "fulfilled", t.value = e, Od(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, xd(l, e)));
    }
    function dc(l, t, e) {
      var a = l.pending;
      if (l.pending = null, a !== null) {
        a = a.next;
        do
          t.status = "rejected", t.reason = e, Od(t), t = t.next;
        while (t !== a);
      }
      l.action = null;
    }
    function Od(l) {
      l = l.listeners;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
    function _d(l, t) {
      return t;
    }
    function zd(l, t) {
      if (dl) {
        var e = Rl.formState;
        if (e !== null) {
          l: {
            var a = cl;
            if (dl) {
              if (Ql) {
                t: {
                  for (var u = Ql, n = ae; u.nodeType !== 8; ) {
                    if (!n) {
                      u = null;
                      break t;
                    }
                    if (u = ne(u.nextSibling), u === null) {
                      u = null;
                      break t;
                    }
                  }
                  n = u.data, u = n === "F!" || n === "F" ? u : null;
                }
                if (u) {
                  Ql = ne(u.nextSibling), a = u.data === "F!";
                  break l;
                }
              }
              ke(a);
            }
            a = false;
          }
          a && (t = e[0]);
        }
      }
      return e = Ct(), e.memoizedState = e.baseState = t, a = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: _d, lastRenderedState: t }, e.queue = a, e = Zd.bind(null, cl, a), a.dispatch = e, a = oc(false), n = gc.bind(null, cl, false, a.queue), a = Ct(), u = { state: t, dispatch: null, action: l, pending: null }, a.queue = u, e = jm.bind(null, cl, u, n, e), u.dispatch = e, a.memoizedState = l, [t, e, false];
    }
    function Md(l) {
      var t = Fl();
      return Ad(t, Ul, l);
    }
    function Ad(l, t, e) {
      if (t = cc(l, t, _d)[0], l = Si(Qe)[0], typeof t == "object" && t !== null && typeof t.then == "function") try {
        var a = on(t);
      } catch (i) {
        throw i === du ? ci : i;
      }
      else a = t;
      t = Fl();
      var u = t.queue, n = u.dispatch;
      return e !== t.memoizedState && (cl.flags |= 2048, vu(9, { destroy: void 0 }, Cm.bind(null, u, e), null)), [a, n, l];
    }
    function Cm(l, t) {
      l.action = t;
    }
    function Nd(l) {
      var t = Fl(), e = Ul;
      if (e !== null) return Ad(t, e, l);
      Fl(), t = t.memoizedState, e = Fl();
      var a = e.queue.dispatch;
      return e.memoizedState = l, [t, a, false];
    }
    function vu(l, t, e, a) {
      return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = cl.updateQueue, t === null && (t = yi(), cl.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
    }
    function jd() {
      return Fl().memoizedState;
    }
    function bi(l, t, e, a) {
      var u = Ct();
      cl.flags |= l, u.memoizedState = vu(1 | t, { destroy: void 0 }, e, a === void 0 ? null : a);
    }
    function xi(l, t, e, a) {
      var u = Fl();
      a = a === void 0 ? null : a;
      var n = u.memoizedState.inst;
      Ul !== null && a !== null && ec(a, Ul.memoizedState.deps) ? u.memoizedState = vu(t, n, e, a) : (cl.flags |= l, u.memoizedState = vu(1 | t, n, e, a));
    }
    function Cd(l, t) {
      bi(8390656, 8, l, t);
    }
    function rc(l, t) {
      xi(2048, 8, l, t);
    }
    function Dm(l) {
      cl.flags |= 4;
      var t = cl.updateQueue;
      if (t === null) t = yi(), cl.updateQueue = t, t.events = [l];
      else {
        var e = t.events;
        e === null ? t.events = [l] : e.push(l);
      }
    }
    function Dd(l) {
      var t = Fl().memoizedState;
      return Dm({ ref: t, nextImpl: l }), function() {
        if ((Nl & 2) !== 0) throw Error(h(440));
        return t.impl.apply(void 0, arguments);
      };
    }
    function Hd(l, t) {
      return xi(4, 2, l, t);
    }
    function pd(l, t) {
      return xi(4, 4, l, t);
    }
    function Ud(l, t) {
      if (typeof t == "function") {
        l = l();
        var e = t(l);
        return function() {
          typeof e == "function" ? e() : t(null);
        };
      }
      if (t != null) return l = l(), t.current = l, function() {
        t.current = null;
      };
    }
    function Rd(l, t, e) {
      e = e != null ? e.concat([l]) : null, xi(4, 4, Ud.bind(null, t, l), e);
    }
    function hc() {
    }
    function Bd(l, t) {
      var e = Fl();
      t = t === void 0 ? null : t;
      var a = e.memoizedState;
      return t !== null && ec(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
    }
    function Yd(l, t) {
      var e = Fl();
      t = t === void 0 ? null : t;
      var a = e.memoizedState;
      if (t !== null && ec(t, a[1])) return a[0];
      if (a = l(), Ya) {
        ce(true);
        try {
          l();
        } finally {
          ce(false);
        }
      }
      return e.memoizedState = [a, t], a;
    }
    function mc(l, t, e) {
      return e === void 0 || (Ge & 1073741824) !== 0 && (yl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Jr(), cl.lanes |= l, ca |= l, e);
    }
    function qd(l, t, e, a) {
      return Zt(e, t) ? e : ea.current !== null ? (l = mc(l, e, a), Zt(l, t) || (et = true), l) : (Ge & 106) === 0 || (Ge & 1073741824) !== 0 && (yl & 261930) === 0 ? (et = true, l.memoizedState = e) : (l = Jr(), cl.lanes |= l, ca |= l, t);
    }
    function Gd(l, t, e, a, u) {
      var n = el.p;
      el.p = n !== 0 && 8 > n ? n : 8;
      var i = p.T, f = {};
      f.types = i !== null ? i.types : null, p.T = f, gc(l, false, t, e);
      try {
        var o = u(), y = p.S;
        if (y !== null && y(f, o), o !== null && typeof o == "object" && typeof o.then == "function") {
          var x = Mm(o, a);
          dn(l, t, x, Wt(l));
        } else dn(l, t, a, Wt(l));
      } catch (_) {
        dn(l, t, { then: function() {
        }, status: "rejected", reason: _ }, Wt());
      } finally {
        el.p = n, i !== null && f.types !== null && (i.types = f.types), p.T = i;
      }
    }
    function Hm() {
    }
    function vc(l, t, e, a) {
      if (l.tag !== 5) throw Error(h(476));
      var u = Qd(l).queue;
      Gd(l, u, t, Ft, e === null ? Hm : function() {
        return Xd(l), e(a);
      });
    }
    function Qd(l) {
      var t = l.memoizedState;
      if (t !== null) return t;
      t = { memoizedState: Ft, baseState: Ft, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Qe, lastRenderedState: Ft }, next: null };
      var e = {};
      return t.next = { memoizedState: e, baseState: e, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Qe, lastRenderedState: e }, next: null }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
    }
    function Xd(l) {
      var t = Qd(l);
      t.next === null && (t = l.alternate.memoizedState), dn(l, t.next.queue, {}, Wt());
    }
    function yc() {
      return yt(Uu);
    }
    function Ld() {
      return Fl().memoizedState;
    }
    function Vd() {
      return Fl().memoizedState;
    }
    function pm(l) {
      for (var t = l.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var e = Wt();
            l = la(e);
            var a = ta(t, l, e);
            a !== null && (Xt(a, t, e), un(a, t, e)), t = { cache: Zf() }, l.payload = t;
            return;
        }
        t = t.return;
      }
    }
    function Um(l, t, e) {
      var a = Wt();
      e = { lane: a, revertLane: 0, gesture: null, action: e, hasEagerState: false, eagerState: null, next: null }, Ti(l) ? wd(t, e) : (e = Rf(l, t, e, a), e !== null && (Xt(e, l, a), Kd(e, t, a)));
    }
    function Zd(l, t, e) {
      var a = Wt();
      dn(l, t, e, a);
    }
    function dn(l, t, e, a) {
      var u = { lane: a, revertLane: 0, gesture: null, action: e, hasEagerState: false, eagerState: null, next: null };
      if (Ti(l)) wd(t, u);
      else {
        var n = l.alternate;
        if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null)) try {
          var i = t.lastRenderedState, f = n(i, e);
          if (u.hasEagerState = true, u.eagerState = f, Zt(f, i)) return In(l, t, u, 0), Rl === null && Fn(), false;
        } catch {
        } finally {
        }
        if (e = Rf(l, t, u, a), e !== null) return Xt(e, l, a), Kd(e, t, a), true;
      }
      return false;
    }
    function gc(l, t, e, a) {
      if (a = { lane: 2, revertLane: fs(), gesture: null, action: a, hasEagerState: false, eagerState: null, next: null }, Ti(l)) {
        if (t) throw Error(h(479));
      } else t = Rf(l, e, a, 2), t !== null && Xt(t, l, 2);
    }
    function Ti(l) {
      var t = l.alternate;
      return l === cl || t !== null && t === cl;
    }
    function wd(l, t) {
      hu = mi = true;
      var e = l.pending;
      e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
    }
    function Kd(l, t, e) {
      if ((e & 4194048) !== 0) {
        var a = t.lanes;
        a &= l.pendingLanes, e |= a, t.lanes = e, Ks(l, e);
      }
    }
    var Ei = { readContext: yt, use: gi, useCallback: Jl, useContext: Jl, useEffect: Jl, useImperativeHandle: Jl, useLayoutEffect: Jl, useInsertionEffect: Jl, useMemo: Jl, useReducer: Jl, useRef: Jl, useState: Jl, useDebugValue: Jl, useDeferredValue: Jl, useTransition: Jl, useSyncExternalStore: Jl, useId: Jl, useHostTransitionStatus: Jl, useFormState: Jl, useActionState: Jl, useOptimistic: Jl, useMemoCache: Jl, useCacheRefresh: Jl, useEffectEvent: Jl }, Jd = { readContext: yt, use: gi, useCallback: function(l, t) {
      return Ct().memoizedState = [l, t === void 0 ? null : t], l;
    }, useContext: yt, useEffect: Cd, useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, bi(4194308, 4, Ud.bind(null, t, l), e);
    }, useLayoutEffect: function(l, t) {
      return bi(4194308, 4, l, t);
    }, useInsertionEffect: function(l, t) {
      bi(4, 2, l, t);
    }, useMemo: function(l, t) {
      var e = Ct();
      t = t === void 0 ? null : t;
      var a = l();
      if (Ya) {
        ce(true);
        try {
          l();
        } finally {
          ce(false);
        }
      }
      return e.memoizedState = [a, t], a;
    }, useReducer: function(l, t, e) {
      var a = Ct();
      if (e !== void 0) {
        var u = e(t);
        if (Ya) {
          ce(true);
          try {
            e(t);
          } finally {
            ce(false);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: l, lastRenderedState: u }, a.queue = l, l = l.dispatch = Um.bind(null, cl, l), [a.memoizedState, l];
    }, useRef: function(l) {
      var t = Ct();
      return l = { current: l }, t.memoizedState = l;
    }, useState: function(l) {
      l = oc(l);
      var t = l.queue, e = Zd.bind(null, cl, t);
      return t.dispatch = e, [l.memoizedState, e];
    }, useDebugValue: hc, useDeferredValue: function(l, t) {
      var e = Ct();
      return mc(e, l, t);
    }, useTransition: function() {
      var l = oc(false);
      return l = Gd.bind(null, cl, l.queue, true, false), Ct().memoizedState = l, [false, l];
    }, useSyncExternalStore: function(l, t, e) {
      var a = cl, u = Ct();
      if (dl) {
        if (e === void 0) throw Error(h(407));
        e = e();
      } else {
        if (e = t(), Rl === null) throw Error(h(349));
        (yl & 127) !== 0 || md(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Cd(yd.bind(null, a, n, l), [l]), a.flags |= 2048, vu(9, { destroy: void 0 }, vd.bind(null, a, n, e, t), null), e;
    }, useId: function() {
      var l = Ct(), t = Rl.identifierPrefix;
      if (dl) {
        var e = xe, a = be;
        e = (a & ~(1 << 32 - zt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = vi++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else e = Am++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    }, useHostTransitionStatus: yc, useFormState: zd, useActionState: zd, useOptimistic: function(l) {
      var t = Ct();
      t.memoizedState = t.baseState = l;
      var e = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
      return t.queue = e, t = gc.bind(null, cl, true, e), e.dispatch = t, [l, t];
    }, useMemoCache: fc, useCacheRefresh: function() {
      return Ct().memoizedState = pm.bind(null, cl);
    }, useEffectEvent: function(l) {
      var t = Ct(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((Nl & 2) !== 0) throw Error(h(440));
        return e.impl.apply(void 0, arguments);
      };
    } }, $d = { readContext: yt, use: gi, useCallback: Bd, useContext: yt, useEffect: rc, useImperativeHandle: Rd, useInsertionEffect: Hd, useLayoutEffect: pd, useMemo: Yd, useReducer: Si, useRef: jd, useState: function() {
      return Si(Qe);
    }, useDebugValue: hc, useDeferredValue: function(l, t) {
      var e = Fl();
      return qd(e, Ul.memoizedState, l, t);
    }, useTransition: function() {
      var l = Si(Qe)[0], t = Fl().memoizedState;
      return [typeof l == "boolean" ? l : on(l), t];
    }, useSyncExternalStore: hd, useId: Ld, useHostTransitionStatus: yc, useFormState: Md, useActionState: Md, useOptimistic: function(l, t) {
      var e = Fl();
      return bd(e, Ul, l, t);
    }, useMemoCache: fc, useCacheRefresh: Vd, useEffectEvent: Dd }, Rm = { readContext: yt, use: gi, useCallback: Bd, useContext: yt, useEffect: rc, useImperativeHandle: Rd, useInsertionEffect: Hd, useLayoutEffect: pd, useMemo: Yd, useReducer: sc, useRef: jd, useState: function() {
      return sc(Qe);
    }, useDebugValue: hc, useDeferredValue: function(l, t) {
      var e = Fl();
      return Ul === null ? mc(e, l, t) : qd(e, Ul.memoizedState, l, t);
    }, useTransition: function() {
      var l = sc(Qe)[0], t = Fl().memoizedState;
      return [typeof l == "boolean" ? l : on(l), t];
    }, useSyncExternalStore: hd, useId: Ld, useHostTransitionStatus: yc, useFormState: Nd, useActionState: Nd, useOptimistic: function(l, t) {
      var e = Fl();
      return Ul !== null ? bd(e, Ul, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    }, useMemoCache: fc, useCacheRefresh: Vd, useEffectEvent: Dd };
    function Sc(l, t, e, a) {
      t = l.memoizedState, e = e(a, t), e = e == null ? t : k({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
    }
    var bc = { enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = Wt(), u = la(a);
      u.payload = t, e != null && (u.callback = e), t = ta(l, u, a), t !== null && (Xt(t, l, a), un(t, l, a));
    }, enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = Wt(), u = la(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = ta(l, u, a), t !== null && (Xt(t, l, a), un(t, l, a));
    }, enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Wt(), a = la(e);
      a.tag = 2, t != null && (a.callback = t), t = ta(l, a, e), t !== null && (Xt(t, l, e), un(t, l, e));
    } };
    function Wd(l, t, e, a, u, n, i) {
      return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !ku(e, a) || !ku(u, n) : true;
    }
    function kd(l, t, e, a) {
      l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && bc.enqueueReplaceState(t, t.state, null);
    }
    function qa(l, t) {
      var e = t;
      if ("ref" in t) {
        e = {};
        for (var a in t) a !== "ref" && (e[a] = t[a]);
      }
      if (l = l.defaultProps) {
        e === t && (e = k({}, e));
        for (var u in l) e[u] === void 0 && (e[u] = l[u]);
      }
      return e;
    }
    function Fd(l) {
      kn(l);
    }
    function Id(l) {
      console.error(l);
    }
    function Pd(l) {
      kn(l);
    }
    function Oi(l, t) {
      try {
        var e = l.onUncaughtError;
        e(t.value, { componentStack: t.stack });
      } catch (a) {
        setTimeout(function() {
          throw a;
        });
      }
    }
    function lr(l, t, e) {
      try {
        var a = l.onCaughtError;
        a(e.value, { componentStack: e.stack, errorBoundary: t.tag === 1 ? t.stateNode : null });
      } catch (u) {
        setTimeout(function() {
          throw u;
        });
      }
    }
    function xc(l, t, e) {
      return e = la(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
        Oi(l, t);
      }, e;
    }
    function tr(l) {
      return l = la(l), l.tag = 3, l;
    }
    function er(l, t, e, a) {
      var u = e.type.getDerivedStateFromError;
      if (typeof u == "function") {
        var n = a.value;
        l.payload = function() {
          return u(n);
        }, l.callback = function() {
          lr(t, e, a);
        };
      }
      var i = e.stateNode;
      i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
        lr(t, e, a), typeof u != "function" && (sa === null ? sa = /* @__PURE__ */ new Set([this]) : sa.add(this));
        var f = a.stack;
        this.componentDidCatch(a.value, { componentStack: f !== null ? f : "" });
      });
    }
    function Bm(l, t, e, a, u) {
      if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
        if (t = e.alternate, t !== null && Ca(t, e, u, true), e = gt.current, e !== null) {
          switch (e.tag) {
            case 31:
            case 13:
            case 19:
              return Mt === null ? Zi() : e.alternate === null && $l === 0 && ($l = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === si ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), us(l, a, u)), false;
            case 22:
              return e.flags |= 65536, a === si ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([a]) }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), us(l, a, u)), false;
          }
          throw Error(h(435, e.tag));
        }
        return us(l, a, u), Zi(), false;
      }
      if (dl) return t = gt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Qf && (l = Error(h(422), { cause: a }), Pu(le(l, e)))) : (a !== Qf && (t = Error(h(423), { cause: a }), Pu(le(t, e))), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = le(a, e), u = xc(l.stateNode, a, u), kf(l, u), $l !== 4 && ($l = 2)), false;
      var n = Error(h(520), { cause: a });
      if (n = le(n, e), bn === null ? bn = [n] : bn.push(n), $l !== 4 && ($l = 2), t === null) return true;
      a = le(a, e), e = t;
      do {
        switch (e.tag) {
          case 3:
            return e.flags |= 65536, l = u & -u, e.lanes |= l, l = xc(e.stateNode, a, l), kf(e, l), false;
          case 1:
            if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (sa === null || !sa.has(n)))) return e.flags |= 65536, u &= -u, e.lanes |= u, u = tr(u), er(u, l, e, a), kf(e, u), false;
            break;
          case 22:
            if (e.memoizedState !== null) return e.flags |= 65536, false;
        }
        e = e.return;
      } while (e !== null);
      return false;
    }
    var Tc = Error(h(461)), et = false;
    function it(l, t, e, a) {
      t.child = l === null ? id(t, null, e, a) : Ba(t, l.child, e, a);
    }
    function ar(l, t, e, a, u) {
      e = e.render;
      var n = t.ref;
      if ("ref" in a) {
        var i = {};
        for (var f in a) f !== "ref" && (i[f] = a[f]);
      } else i = a;
      return Da(t), a = ac(l, t, e, i, n, u), f = uc(), l !== null && !et ? (nc(l, t, u), Xe(l, t, u)) : (dl && f && ei(t), t.flags |= 1, it(l, t, a, u), t.child);
    }
    function ur(l, t, e, a, u) {
      if (l === null) {
        var n = e.type;
        return typeof n == "function" && !Bf(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, nr(l, t, n, a, u)) : (l = li(e.type, null, a, t, t.mode, u), l.ref = t.ref, l.return = t, t.child = l);
      }
      if (n = l.child, !jc(l, u)) {
        var i = n.memoizedProps;
        if (e = e.compare, e = e !== null ? e : ku, e(i, a) && l.ref === t.ref) return Xe(l, t, u);
      }
      return t.flags |= 1, l = Re(n, a), l.ref = t.ref, l.return = t, t.child = l;
    }
    function nr(l, t, e, a, u) {
      if (l !== null) {
        var n = l.memoizedProps;
        if (ku(n, a) && l.ref === t.ref) if (et = false, t.pendingProps = a = n, jc(l, u)) (l.flags & 131072) !== 0 && (et = true);
        else return t.lanes = l.lanes, Xe(l, t, u);
      }
      return Ec(l, t, e, a, u);
    }
    function ir(l, t, e, a) {
      var u = a.children, n = l !== null ? l.memoizedState : null;
      if (l === null && t.stateNode === null && (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), a.mode === "hidden") {
        if ((t.flags & 128) !== 0) {
          if (n = n !== null ? n.baseLanes | e : e, l !== null) {
            for (a = t.child = l.child, u = 0; a !== null; ) u = u | a.lanes | a.childLanes, a = a.sibling;
            a = u & ~n;
          } else a = 0, t.child = null;
          return fr(l, t, n, e, a);
        }
        if ((e & 536870912) !== 0) t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && fi(t, n !== null ? n.cachePool : null), n !== null ? sd(t, n) : If(), od(t);
        else return a = t.lanes = 536870912, fr(l, t, n !== null ? n.baseLanes | e : e, e, a);
      } else n !== null ? (fi(t, n.cachePool), sd(t, n), ua(), t.memoizedState = null) : (l !== null && fi(t, null), If(), ua());
      return it(l, t, u, e), t.child;
    }
    function rn(l, t) {
      return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t.sibling;
    }
    function fr(l, t, e, a, u) {
      var n = Kf();
      return n = n === null ? null : { parent: lt._currentValue, pool: n }, t.memoizedState = { baseLanes: e, cachePool: n }, l !== null && fi(t, null), If(), od(t), l !== null && Ca(l, t, a, true), t.childLanes = u, null;
    }
    function _i(l, t) {
      return t = zi({ mode: t.mode, children: t.children }, l.mode), t.ref = l.ref, l.child = t, t.return = l, t;
    }
    function cr(l, t, e) {
      return Ba(t, l.child, null, e), l = _i(t, t.pendingProps), l.flags |= 2, wt(t), t.memoizedState = null, l;
    }
    function Ym(l, t, e) {
      var a = t.pendingProps, u = (t.flags & 128) !== 0;
      if (t.flags &= -129, l === null) {
        if (dl) {
          if (a.mode === "hidden") return l = _i(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, rn(null, l);
          if (lc(t), (l = Ql) ? (l = U0(l, ae), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = { dehydrated: l, treeContext: $e !== null ? { id: be, overflow: xe } : null, retryLane: 536870912, hydrationErrors: null }, e = wo(l), e.return = t, t.child = e, dt = t, Ql = null)) : l = null, l === null) throw ke(t);
          return t.lanes = 536870912, null;
        }
        return _i(t, a);
      }
      var n = l.memoizedState;
      if (n !== null) {
        var i = n.dehydrated;
        if (lc(t), u) if (t.flags & 256) t.flags &= -257, t = cr(l, t, e);
        else if (t.memoizedState !== null) t.child = l.child, t.flags |= 128, t = null;
        else throw Error(h(558));
        else if (et || Ca(l, t, e, false), u = (e & l.childLanes) !== 0, et || u) {
          if (ea.current === null) {
            if (a = Rl, a !== null && (i = Js(a, e), i !== 0 && i !== n.retryLane)) throw n.retryLane = i, Ma(l, i), Xt(a, l, i), Tc;
            Zi();
          }
          t = cr(l, t, e);
        } else l = n.treeContext, Ql = ne(i.nextSibling), dt = t, dl = true, We = null, ae = false, l !== null && $o(t, l), t = _i(t, a), t.flags |= 134221824;
        return t;
      }
      return l = Re(l.child, { mode: a.mode, children: a.children }), l.ref = t.ref, t.child = l, l.return = t, l;
    }
    function yu(l, t) {
      var e = t.ref;
      if (e === null) l !== null && l.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof e != "function" && typeof e != "object") throw Error(h(284));
        (l === null || l.ref !== e) && (t.flags |= 4194816);
      }
    }
    function Ec(l, t, e, a, u) {
      return Da(t), e = ac(l, t, e, a, void 0, u), a = uc(), l !== null && !et ? (nc(l, t, u), Xe(l, t, u)) : (dl && a && ei(t), t.flags |= 1, it(l, t, e, u), t.child);
    }
    function sr(l, t, e, a, u, n) {
      return Da(t), t.updateQueue = null, e = rd(t, a, e, u), dd(l), a = uc(), l !== null && !et ? (nc(l, t, n), Xe(l, t, n)) : (dl && a && ei(t), t.flags |= 1, it(l, t, e, n), t.child);
    }
    function or(l, t, e, a, u) {
      if (Da(t), t.stateNode === null) {
        var n = iu, i = e.contextType;
        typeof i == "object" && i !== null && (n = yt(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = bc, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, $f(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? yt(i) : iu, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (Sc(t, e, i, a), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && bc.enqueueReplaceState(n, n.state, null), fn(t, a, n, u), nn(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = true;
      } else if (l === null) {
        n = t.stateNode;
        var f = t.memoizedProps, o = qa(e, f);
        n.props = o;
        var y = n.context, x = e.contextType;
        i = iu, typeof x == "object" && x !== null && (i = yt(x));
        var _ = e.getDerivedStateFromProps;
        x = typeof _ == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, x || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || y !== i) && kd(t, n, a, i), Pe = false;
        var m = t.memoizedState;
        n.state = m, fn(t, a, n, u), nn(), y = t.memoizedState, f || m !== y || Pe ? (typeof _ == "function" && (Sc(t, e, _, a), y = t.memoizedState), (o = Pe || Wd(t, e, o, a, m, y, i)) ? (x || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = y), n.props = a, n.state = y, n.context = i, a = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = false);
      } else {
        n = t.stateNode, Wf(l, t), i = t.memoizedProps, x = qa(e, i), n.props = x, _ = t.pendingProps, m = n.context, y = e.contextType, o = iu, typeof y == "object" && y !== null && (o = yt(y)), f = e.getDerivedStateFromProps, (y = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== _ || m !== o) && kd(t, n, a, o), Pe = false, m = t.memoizedState, n.state = m, fn(t, a, n, u), nn();
        var b = t.memoizedState;
        i !== _ || m !== b || Pe || l !== null && l.dependencies !== null && ni(l.dependencies) ? (typeof f == "function" && (Sc(t, e, f, a), b = t.memoizedState), (x = Pe || Wd(t, e, x, a, m, b, o) || l !== null && l.dependencies !== null && ni(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, b, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(a, b, o)), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = b), n.props = a, n.state = b, n.context = o, a = x) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), a = false);
      }
      return n = a, yu(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = Ba(t, l.child, null, u), t.child = Ba(t, null, e, u)) : it(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = Xe(l, t, u), l;
    }
    function dr(l, t, e, a) {
      return Na(), t.flags |= 256, it(l, t, e, a), t.child;
    }
    var Oc = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
    function _c(l) {
      return { baseLanes: l, cachePool: ld() };
    }
    function zc(l, t, e) {
      return l = l !== null ? l.childLanes & ~e : 0, t && (l |= $t), l;
    }
    function rr(l, t, e) {
      var a = t.pendingProps, u = false, n = (t.flags & 128) !== 0, i;
      if ((i = n) || (i = l !== null && l.memoizedState === null ? false : (St.current & 2) !== 0), i && (u = true, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
        if (dl) {
          if (u ? aa(t) : ua(), (l = Ql) ? (l = U0(l, ae), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = { dehydrated: l, treeContext: $e !== null ? { id: be, overflow: xe } : null, retryLane: 536870912, hydrationErrors: null }, e = wo(l), e.return = t, t.child = e, dt = t, Ql = null)) : l = null, l === null) throw ke(t);
          return _s(l) ? t.lanes = 32 : t.lanes = 536870912, null;
        }
        return n = a.children, a = a.fallback, u ? (ua(), u = t.mode, n = zi({ mode: "hidden", children: n }, u), a = Aa(a, u, e, null), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = _c(e), a.childLanes = zc(l, i, e), t.memoizedState = Oc, rn(null, a)) : (aa(t), Mc(t, n));
      }
      var f = l.memoizedState;
      if (f !== null) {
        var o = f.dehydrated;
        if (o !== null) return qm(l, t, n, i, a, o, f, e);
      }
      return u ? (ua(), u = a.fallback, n = t.mode, f = l.child, o = f.sibling, a = Re(f, { mode: "hidden", children: a.children }), a.subtreeFlags = f.subtreeFlags & 1206910976, o !== null ? u = Re(o, u) : (u = Aa(u, n, e, null), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, rn(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = _c(e) : (n = u.cachePool, n !== null ? (f = lt._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = ld(), u = { baseLanes: u.baseLanes | e, cachePool: n }), a.memoizedState = u, a.childLanes = zc(l, i, e), t.memoizedState = Oc, rn(l.child, a)) : (aa(t), e = l.child, l = e.sibling, e = Re(e, { mode: "visible", children: a.children }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
    }
    function Mc(l, t) {
      return t = zi({ mode: "visible", children: t }, l.mode), t.return = l, l.child = t;
    }
    function zi(l, t) {
      return l = Yt(22, l, null, t), l.lanes = 0, l;
    }
    function Mi(l, t, e) {
      return Ba(t, l.child, null, e), l = Mc(t, t.pendingProps.children), l.flags |= 2, t.memoizedState = null, l;
    }
    function qm(l, t, e, a, u, n, i, f) {
      if (e) return t.flags & 256 ? (aa(t), t.flags &= -257, Mi(l, t, f)) : t.memoizedState !== null ? (ua(), t.child = l.child, t.flags |= 128, null) : (ua(), n = u.fallback, i = t.mode, u = zi({ mode: "visible", children: u.children }, i), n = Aa(n, i, f, null), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, Ba(t, l.child, null, f), u = t.child, u.memoizedState = _c(f), u.childLanes = zc(l, a, f), t.memoizedState = Oc, rn(null, u));
      if (aa(t), _s(n)) {
        if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
        return a = o, a !== "" && (u = Error(h(419)), u.stack = "", u.digest = a, Pu({ value: u, source: null, stack: null })), Mi(l, t, f);
      }
      if (et || Ca(l, t, f, false), a = (f & l.childLanes) !== 0, et || a) {
        if (ea.current !== null) return Mi(l, t, f);
        if (a = Rl, a !== null && (u = Js(a, f), u !== 0 && u !== i.retryLane)) throw i.retryLane = u, Ma(l, u), Xt(a, l, u), Tc;
        return Os(n) || Zi(), Mi(l, t, f);
      }
      return Os(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, Ql = ne(n.nextSibling), dt = t, dl = true, We = null, ae = false, l !== null && $o(t, l), t = Mc(t, u.children), t.flags |= 134221824, t);
    }
    function hr(l, t, e) {
      l.lanes |= t;
      var a = l.alternate;
      a !== null && (a.lanes |= t), ui(l.return, t, e);
    }
    function mr(l) {
      for (var t = null; l !== null; ) {
        var e = l.alternate;
        e !== null && hi(e) === null && (t = l), l = l.sibling;
      }
      return t;
    }
    function Ai(l, t, e, a, u, n) {
      var i = l.memoizedState;
      i === null ? l.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: a, tail: e, tailMode: u, treeForkCount: n } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
    }
    function Ac(l) {
      var t = l.child;
      for (l.child = null; t !== null; ) {
        var e = t.sibling;
        t.sibling = l.child, l.child = t, t = e;
      }
    }
    function Nc(l, t, e) {
      var a = t.pendingProps, u = a.revealOrder, n = a.tail;
      a = a.children;
      var i = St.current;
      if (t.flags & 128) return cn(t, i), null;
      var f = (i & 2) !== 0;
      if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, cn(t, i), u === "backwards" && l !== null ? (Ac(l), it(l, t, a, e), Ac(l)) : it(l, t, a, e), a = dl ? Iu : 0, !f && l !== null && (l.flags & 128) !== 0) l: for (l = t.child; l !== null; ) {
        if (l.tag === 13) l.memoizedState !== null && hr(l, e, t);
        else if (l.tag === 19) hr(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
      switch (u) {
        case "backwards":
          e = mr(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, Ac(t)), Ai(t, true, u, null, n, a);
          break;
        case "unstable_legacy-backwards":
          for (e = null, u = t.child, t.child = null; u !== null; ) {
            if (l = u.alternate, l !== null && hi(l) === null) {
              t.child = u;
              break;
            }
            l = u.sibling, u.sibling = e, e = u, u = l;
          }
          Ai(t, true, e, null, n, a);
          break;
        case "together":
          Ai(t, false, null, null, void 0, a);
          break;
        case "independent":
          t.memoizedState = null;
          break;
        default:
          e = mr(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), Ai(t, false, u, e, n, a);
      }
      return t.child;
    }
    function vr(l, t, e) {
      var a = t.pendingProps;
      return Fe(t, t.type, a.value), it(l, t, a.children, e), t.child;
    }
    function Xe(l, t, e) {
      if (l !== null && (t.dependencies = l.dependencies), ca |= t.lanes, (e & t.childLanes) === 0) if (l !== null) {
        if (Ca(l, t, e, false), (e & t.childLanes) === 0) return null;
      } else return null;
      if (l !== null && t.child !== l.child) throw Error(h(153));
      if (t.child !== null) {
        for (l = t.child, e = Re(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; ) l = l.sibling, e = e.sibling = Re(l, l.pendingProps), e.return = t;
        e.sibling = null;
      }
      return t.child;
    }
    function jc(l, t) {
      return (l.lanes & t) !== 0 ? true : (l = l.dependencies, !!(l !== null && ni(l)));
    }
    function Gm(l, t, e) {
      switch (t.tag) {
        case 3:
          mt(t, t.stateNode.containerInfo), Fe(t, lt, l.memoizedState.cache), Na();
          break;
        case 27:
        case 5:
          Et(t);
          break;
        case 4:
          mt(t, t.stateNode.containerInfo);
          break;
        case 10:
          Fe(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return t.flags |= 128, lc(t), null;
          break;
        case 13:
          var a = t.memoizedState;
          if (a !== null) {
            if (a.dehydrated !== null) return aa(t), t.flags |= 128, null;
            a = Ca(l, t, e, false);
            var u = t.child.childLanes;
            return a || (e & u) !== 0 ? rr(l, t, e) : (aa(t), l = Xe(l, t, e), l !== null ? l.sibling : null);
          }
          aa(t);
          break;
        case 19:
          if (t.flags & 128) return Nc(l, t, e);
          if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (Ca(l, t, e, false), a = (e & t.childLanes) !== 0), u) {
            if (a) return Nc(l, t, e);
            t.flags |= 128;
          }
          if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), cn(t, St.current), a) break;
          return null;
        case 22:
          return t.lanes = 0, ir(l, t, e, t.pendingProps);
        case 24:
          Fe(t, lt, l.memoizedState.cache);
      }
      return Xe(l, t, e);
    }
    function yr(l, t, e) {
      if (l !== null) if (l.memoizedProps !== t.pendingProps) et = true;
      else {
        if (!jc(l, e) && (t.flags & 128) === 0) return et = false, Gm(l, t, e);
        et = (l.flags & 131072) !== 0;
      }
      else et = false, dl && (t.flags & 1048576) !== 0 && Jo(t, Iu, t.index);
      switch (t.lanes = 0, t.tag) {
        case 16:
          l: {
            var a = t.pendingProps;
            if (l = Ua(t.elementType), t.type = l, typeof l == "function") Bf(l) ? (a = qa(l, a), t.tag = 1, t = or(null, t, l, a, e)) : (t.tag = 0, t = Ec(null, t, l, a, e));
            else {
              if (l != null) {
                var u = l.$$typeof;
                if (u === C) {
                  t.tag = 11, t = ar(null, t, l, a, e);
                  break l;
                } else if (u === _l) {
                  t.tag = 14, t = ur(null, t, l, a, e);
                  break l;
                } else if (u === El) {
                  t.tag = 10, t.type = l, t = vr(null, t, e);
                  break l;
                }
              }
              throw t = ml(l) || l, Error(h(306, t, ""));
            }
          }
          return t;
        case 0:
          return Ec(l, t, t.type, t.pendingProps, e);
        case 1:
          return a = t.type, u = qa(a, t.pendingProps), or(l, t, a, u, e);
        case 3:
          l: {
            if (mt(t, t.stateNode.containerInfo), l === null) throw Error(h(387));
            a = t.pendingProps;
            var n = t.memoizedState;
            u = n.element, Wf(l, t), fn(t, a, null, e);
            var i = t.memoizedState;
            if (a = i.cache, Fe(t, lt, a), a !== n.cache && Vf(t, [lt], e, true), nn(), a = i.element, n.isDehydrated) if (n = { element: a, isDehydrated: false, cache: i.cache }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = dr(l, t, a, e);
              break l;
            } else if (a !== u) {
              u = le(Error(h(424)), t), Pu(u), t = dr(l, t, a, e);
              break l;
            } else {
              switch (l = t.stateNode.containerInfo, l.nodeType) {
                case 9:
                  l = l.body;
                  break;
                default:
                  l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
              }
              for (Ql = ne(l.firstChild), dt = t, dl = true, We = null, ae = true, e = id(t, null, a, e), t.child = e; e; ) e.flags = e.flags & -3 | 134221824, e = e.sibling;
            }
            else {
              if (Na(), a === u) {
                t = Xe(l, t, e);
                break l;
              }
              it(l, t, a, e);
            }
            t = t.child;
          }
          return t;
        case 26:
          return yu(l, t), l === null ? (e = X0(t.type, null, t.pendingProps, null)) ? t.memoizedState = e : dl || (t.stateNode = x0(t.type, t.pendingProps, st.current, t)) : t.memoizedState = X0(t.type, l.memoizedProps, t.pendingProps, l.memoizedState), null;
        case 27:
          return Et(t), l === null && dl && (a = t.stateNode = Y0(t.type, t.pendingProps, st.current), dt = t, ae = true, u = Ql, ra(t.type) ? (zs = u, Ql = ne(a.firstChild)) : Ql = u), it(l, t, t.pendingProps.children, e), yu(l, t), l === null && (t.flags |= 4194304), t.child;
        case 5:
          return l === null && dl && ((u = a = Ql) && (a = pv(a, t.type, t.pendingProps, ae), a !== null ? (t.stateNode = a, dt = t, Ql = ne(a.firstChild), ae = false, u = true) : u = false), u || ke(t)), Et(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, ys(u, n) ? a = null : i !== null && ys(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = ac(l, t, Nm, null, null, e), Uu._currentValue = u), yu(l, t), it(l, t, a, e), t.child;
        case 6:
          return l === null && dl && ((l = e = Ql) && (e = Uv(e, t.pendingProps, ae), e !== null ? (t.stateNode = e, dt = t, Ql = null, l = true) : l = false), l || ke(t)), null;
        case 13:
          return rr(l, t, e);
        case 4:
          return mt(t, t.stateNode.containerInfo), a = t.pendingProps, l === null ? t.child = Ba(t, null, a, e) : it(l, t, a, e), t.child;
        case 11:
          return ar(l, t, t.type, t.pendingProps, e);
        case 7:
          return a = t.pendingProps, yu(l, t), it(l, t, a, e), t.child;
        case 8:
          return it(l, t, t.pendingProps.children, e), t.child;
        case 12:
          return it(l, t, t.pendingProps.children, e), t.child;
        case 10:
          return vr(l, t, e);
        case 9:
          return u = t.type._context, a = t.pendingProps.children, Da(t), u = yt(u), a = a(u), t.flags |= 1, it(l, t, a, e), t.child;
        case 14:
          return ur(l, t, t.type, t.pendingProps, e);
        case 15:
          return nr(l, t, t.type, t.pendingProps, e);
        case 19:
          return Nc(l, t, e);
        case 31:
          return Ym(l, t, e);
        case 22:
          return ir(l, t, e, t.pendingProps);
        case 24:
          return Da(t), a = yt(lt), l === null ? (u = Kf(), u === null && (u = Rl, n = Zf(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, $f(t), Fe(t, lt, u)) : ((l.lanes & e) !== 0 && (Wf(l, t), fn(t, null, null, e), nn()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Fe(t, lt, a)) : (a = n.cache, Fe(t, lt, a), a !== u.cache && Vf(t, [lt], e, true))), it(l, t, t.pendingProps.children, e), t.child;
        case 30:
          return t.stateNode === null && (t.stateNode = { autoName: null, paired: null, clones: null, ref: null }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : dl && ei(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : yu(l, t), it(l, t, a.children, e), t.child;
        case 29:
          throw t.pendingProps;
      }
      throw Error(h(156, t.tag));
    }
    function Le(l) {
      l.flags |= 4;
    }
    function Cc(l, t, e, a, u) {
      var n;
      if ((n = (l.mode & 32) !== 0) && (n = e === null ? w0(t, a) : w0(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
        if (l.flags |= 16777216, (u & 335544128) === u) if (l.stateNode.complete) l.flags |= 8192;
        else if (Fr()) l.flags |= 8192;
        else throw Ra = si, Jf;
      } else l.flags &= -16777217;
    }
    function gr(l, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0) l.flags &= -16777217;
      else if (l.flags |= 16777216, !K0(t)) if (Fr()) l.flags |= 8192;
      else throw Ra = si, Jf;
    }
    function Ni(l, t) {
      t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Pl() : 536870912, l.lanes |= t, Tu |= t);
    }
    function hn(l, t) {
      if (!dl) switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; ) e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; ) t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
    }
    function Xl(l) {
      var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
      if (t) for (var u = l.child; u !== null; ) e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
      else for (u = l.child; u !== null; ) e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
      return l.subtreeFlags |= a, l.childLanes = e, t;
    }
    function Qm(l, t, e) {
      var a = t.pendingProps;
      switch (Gf(t), t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return Xl(t), null;
        case 1:
          return Xl(t), null;
        case 3:
          return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), qe(lt), Lt(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (su(t) ? Le(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Xf())), Xl(t), null;
        case 26:
          var u = t.type, n = t.memoizedState;
          return l === null ? (Le(t), n !== null ? (Xl(t), gr(t, n)) : (Xl(t), Cc(t, u, null, a, e))) : n ? n !== l.memoizedState ? (Le(t), Xl(t), gr(t, n)) : (Xl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && Le(t), Xl(t), Cc(t, u, l, a, e)), null;
        case 27:
          if (Rt(t), e = st.current, u = t.type, l !== null && t.stateNode != null) l.memoizedProps !== a && Le(t);
          else {
            if (!a) {
              if (t.stateNode === null) throw Error(h(166));
              return Xl(t), t.subtreeFlags &= -33554433, null;
            }
            l = Yl.current, su(t) ? Wo(t) : (l = Y0(u, a, e), t.stateNode = l, Le(t));
          }
          return Xl(t), t.subtreeFlags &= -33554433, null;
        case 5:
          if (Rt(t), u = t.type, l !== null && t.stateNode != null) l.memoizedProps !== a && Le(t);
          else {
            if (!a) {
              if (t.stateNode === null) throw Error(h(166));
              return Xl(t), t.subtreeFlags &= -33554433, null;
            }
            if (n = Yl.current, su(t)) Wo(t);
            else {
              var i = _n(st.current);
              switch (n) {
                case 1:
                  n = i.createElementNS("http://www.w3.org/2000/svg", u);
                  break;
                case 2:
                  n = i.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                  break;
                default:
                  switch (u) {
                    case "svg":
                      n = i.createElementNS("http://www.w3.org/2000/svg", u);
                      break;
                    case "math":
                      n = i.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                      break;
                    case "script":
                      n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild);
                      break;
                    case "select":
                      n = typeof a.is == "string" ? i.createElement("select", { is: a.is }) : i.createElement("select"), a.multiple ? n.multiple = true : a.size && (n.size = a.size);
                      break;
                    default:
                      n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                  }
              }
              n[vt] = t, n[Bt] = a;
              l: for (i = t.child; i !== null; ) {
                if (i.tag === 5 || i.tag === 6) n.appendChild(i.stateNode);
                else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                  i.child.return = i, i = i.child;
                  continue;
                }
                if (i === t) break l;
                for (; i.sibling === null; ) {
                  if (i.return === null || i.return === t) break l;
                  i = i.return;
                }
                i.sibling.return = i.return, i = i.sibling;
              }
              t.stateNode = n;
              l: switch (xt(n, u, a), u) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a = !!a.autoFocus;
                  break l;
                case "img":
                  a = true;
                  break l;
                default:
                  a = false;
              }
              a && Le(t);
            }
          }
          return Xl(t), t.subtreeFlags &= -33554433, Cc(t, t.type, l === null ? null : l.memoizedProps, t.pendingProps, e), null;
        case 6:
          if (l && t.stateNode != null) l.memoizedProps !== a && Le(t);
          else {
            if (typeof a != "string" && t.stateNode === null) throw Error(h(166));
            if (l = st.current, su(t)) {
              if (l = t.stateNode, e = t.memoizedProps, a = null, u = dt, u !== null) switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
              l[vt] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === true || y0(l.nodeValue, e)), l || ke(t, true);
            } else l = _n(l).createTextNode(a), l[vt] = t, t.stateNode = l;
          }
          return Xl(t), null;
        case 31:
          if (e = t.memoizedState, l === null || l.memoizedState !== null) {
            if (a = su(t), e !== null) {
              if (l === null) {
                if (!a) throw Error(h(318));
                if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(557));
                l[vt] = t;
              } else Na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
              Xl(t), l = false;
            } else e = Xf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = true;
            if (!l) return t.flags & 256 ? (wt(t), t) : (wt(t), null);
            if ((t.flags & 128) !== 0) throw Error(h(558));
          }
          return Xl(t), null;
        case 13:
          if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
            if (u = su(t), a !== null && a.dehydrated !== null) {
              if (l === null) {
                if (!u) throw Error(h(318));
                if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(h(317));
                u[vt] = t;
              } else Na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
              Xl(t), u = false;
            } else u = Xf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = true;
            if (!u) return t.flags & 256 ? (wt(t), t) : (wt(t), null);
          }
          return wt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), Ni(t, t.updateQueue), Xl(t), null);
        case 4:
          return Lt(), l === null && ds(t.stateNode.containerInfo), t.flags |= 67108864, Xl(t), null;
        case 10:
          return qe(t.type), Xl(t), null;
        case 19:
          if (tc(t), a = t.memoizedState, a === null) return Xl(t), null;
          if (u = (t.flags & 128) !== 0, n = a.rendering, n === null) if (u) hn(a, false);
          else {
            if ($l !== 0 || l !== null && (l.flags & 128) !== 0) for (l = t.child; l !== null; ) {
              if (n = hi(l), n !== null) {
                for (t.flags |= 128, hn(a, false), l = n.updateQueue, t.updateQueue = l, Ni(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; ) Zo(e, l), e = e.sibling;
                return cn(t, St.current & 1 | 2), dl && Be(t, a.treeForkCount), t.child;
              }
              l = l.sibling;
            }
            a.tail !== null && At() > Qi && (t.flags |= 128, u = true, hn(a, false), t.lanes = 4194304);
          }
          else {
            if (!u) if (l = hi(n), l !== null) {
              if (t.flags |= 128, u = true, l = l.updateQueue, t.updateQueue = l, Ni(t, l), hn(a, true), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !dl) return Xl(t), null;
            } else 2 * At() - a.renderingStartTime > Qi && e !== 536870912 && (t.flags |= 128, u = true, hn(a, false), t.lanes = 4194304);
            a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
          }
          if (a.tail !== null) {
            l = a.tail;
            l: {
              for (e = l; e !== null; ) {
                if (e.alternate !== null) {
                  e = false;
                  break l;
                }
                e = e.sibling;
              }
              e = true;
            }
            return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = At(), l.sibling = null, n = St.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || dl ? cn(t, n) : (e = n, fl(gt, t), fl(St, e), Mt === null && (Mt = t)), dl && Be(t, a.treeForkCount), l;
          }
          return Xl(t), null;
        case 22:
        case 23:
          return wt(t), Pf(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Xl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xl(t), e = t.updateQueue, e !== null && Ni(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Kl(pa), null;
        case 24:
          return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), qe(lt), Xl(t), null;
        case 25:
          return null;
        case 30:
          return t.flags |= 33554432, Xl(t), null;
      }
      throw Error(h(156, t.tag));
    }
    function Xm(l, t) {
      switch (Gf(t), t.tag) {
        case 1:
          return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
        case 3:
          return qe(lt), Lt(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5:
          return Rt(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if (wt(t), t.alternate === null) throw Error(h(340));
            Na();
          }
          return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
        case 13:
          if (wt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
            if (t.alternate === null) throw Error(h(340));
            Na();
          }
          return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
        case 19:
          return tc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
        case 4:
          return Lt(), null;
        case 10:
          return qe(t.type), null;
        case 22:
        case 23:
          return wt(t), Pf(), l !== null && Kl(pa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
        case 24:
          return qe(lt), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Sr(l, t) {
      switch (Gf(t), t.tag) {
        case 3:
          qe(lt), Lt();
          break;
        case 26:
        case 27:
        case 5:
          Rt(t);
          break;
        case 4:
          Lt();
          break;
        case 31:
          t.memoizedState !== null && wt(t);
          break;
        case 13:
          wt(t);
          break;
        case 19:
          tc(t);
          break;
        case 10:
          qe(t.type);
          break;
        case 22:
        case 23:
          wt(t), Pf(), l !== null && Kl(pa);
          break;
        case 24:
          qe(lt);
      }
    }
    function mn(l, t) {
      try {
        var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
        if (a !== null) {
          var u = a.next;
          e = u;
          do {
            if ((e.tag & l) === l) {
              a = void 0;
              var n = e.create, i = e.inst;
              a = n(), i.destroy = a;
            }
            e = e.next;
          } while (e !== u);
        }
      } catch (f) {
        Dl(t, t.return, f);
      }
    }
    function na(l, t, e) {
      try {
        var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
        if (u !== null) {
          var n = u.next;
          a = n;
          do {
            if ((a.tag & l) === l) {
              var i = a.inst, f = i.destroy;
              if (f !== void 0) {
                i.destroy = void 0, u = t;
                var o = e, y = f;
                try {
                  y();
                } catch (x) {
                  Dl(u, o, x);
                }
              }
            }
            a = a.next;
          } while (a !== n);
        }
      } catch (x) {
        Dl(t, t.return, x);
      }
    }
    function br(l) {
      var t = l.updateQueue;
      if (t !== null) {
        var e = l.stateNode;
        try {
          cd(t, e);
        } catch (a) {
          Dl(l, l.return, a);
        }
      }
    }
    function xr(l, t, e) {
      e.props = qa(l.type, l.memoizedProps), e.state = l.memoizedState;
      try {
        e.componentWillUnmount();
      } catch (a) {
        Dl(l, t, a);
      }
    }
    function Te(l, t) {
      try {
        var e = l.ref;
        if (e !== null) {
          switch (l.tag) {
            case 26:
            case 27:
            case 5:
              var a = l.stateNode;
              break;
            case 30:
              var u = l.stateNode, n = pe(l.memoizedProps, u);
              (u.ref === null || u.ref.name !== n) && (u.ref = A0(n)), a = u.ref;
              break;
            case 7:
              if (l.stateNode === null) {
                var i = new kt(l);
                g(l.child, false, Dv, i, void 0, void 0), l.stateNode = i;
              }
              a = l.stateNode;
              break;
            default:
              a = l.stateNode;
          }
          typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
        }
      } catch (f) {
        Dl(l, t, f);
      }
    }
    function bt(l, t) {
      var e = l.ref, a = l.refCleanup;
      if (e !== null) if (typeof a == "function") try {
        a();
      } catch (u) {
        Dl(l, t, u);
      } finally {
        l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
      }
      else if (typeof e == "function") try {
        e(null);
      } catch (u) {
        Dl(l, t, u);
      }
      else e.current = null;
    }
    function ji(l, t) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null) for (var e = 0; e < t.length; e++) p0(l.stateNode, t[e]);
    }
    function Tr(l) {
      for (var t = l.return; t !== null && (Hc(t) && p0(l.stateNode, t.stateNode), !Dc(t)); ) t = t.return;
    }
    function vn(l) {
      for (var t = l.return; t !== null && (Hc(t) && Hv(l.stateNode, t.stateNode), !Dc(t)); ) t = t.return;
    }
    function Dc(l) {
      return l.tag === 5 || l.tag === 3 || l.tag === 27;
    }
    function Hc(l) {
      return l && l.tag === 7 && l.stateNode !== null;
    }
    function pc(l) {
      var t = l.type, e = l.memoizedProps, a = l.stateNode;
      try {
        l: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            e.autoFocus && a.focus();
            break l;
          case "img":
            e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
        }
      } catch (u) {
        Dl(l, l.return, u);
      }
    }
    function Uc(l, t, e) {
      try {
        var a = l.stateNode;
        hv(a, l.type, e, t), a[Bt] = t;
      } catch (u) {
        Dl(l, l.return, u);
      }
    }
    function Er(l) {
      return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && ra(l.type) || l.tag === 4;
    }
    function Rc(l) {
      l: for (; ; ) {
        for (; l.sibling === null; ) {
          if (l.return === null || Er(l.return)) return null;
          l = l.return;
        }
        for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
          if (l.tag === 27 && ra(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
          l.child.return = l, l = l.child;
        }
        if (!(l.flags & 2)) return l.stateNode;
      }
    }
    function Bc(l, t, e, a) {
      var u = l.tag;
      if (u === 5 || u === 6) u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Se)), ji(l, a), Al = true;
      else if (u !== 4 && (u === 27 && (ji(l, a), a = null, ra(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null)) for (Bc(l, t, e, a), l = l.sibling; l !== null; ) Bc(l, t, e, a), l = l.sibling;
    }
    function Ci(l, t, e, a) {
      var u = l.tag;
      if (u === 5 || u === 6) u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ji(l, a), Al = true;
      else if (u !== 4 && (u === 27 && (ji(l, a), a = null, ra(l.type) && (e = l.stateNode)), l = l.child, l !== null)) for (Ci(l, t, e, a), l = l.sibling; l !== null; ) Ci(l, t, e, a), l = l.sibling;
    }
    function Or(l) {
      var t = l.stateNode, e = l.memoizedProps;
      try {
        for (var a = l.type, u = t.attributes; u.length; ) t.removeAttributeNode(u[0]);
        xt(t, a, e), t[vt] = l, t[Bt] = e;
      } catch (n) {
        Dl(l, l.return, n);
      }
    }
    var Di = false, Kt = null;
    function _r(l) {
      (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (Di = true);
    }
    var Ee = null;
    function zr() {
      var l = Ee;
      return Ee = null, l;
    }
    var qt = 0;
    function gu(l, t, e, a, u) {
      return qt = 0, Mr(l.child, t, e, a, u);
    }
    function Mr(l, t, e, a, u) {
      for (var n = false; l !== null; ) {
        if (l.tag === 5) {
          var i = l.stateNode;
          if (a !== null) {
            var f = bs(i);
            a.push(f), f.view && (n = true);
          } else n || bs(i).view && (n = true);
          Di = true, z0(i, qt === 0 ? t : t + "_" + qt, e), qt++;
        } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || Mr(l.child, t, e, a, u) && (n = true));
        l = l.sibling;
      }
      return n;
    }
    function Oe(l, t) {
      for (; l !== null; ) l.tag === 5 ? M0(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Oe(l.child, t)), l = l.sibling;
    }
    function Hi(l) {
      if ((l.subtreeFlags & 18874368) !== 0) for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (Hi(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto") throw Error(h(544));
          var e = t.name;
          t = Ue(t.default, t.share), t !== "none" && (gu(l, e, t, null, false) || Oe(l.child, false));
        }
        l = l.sibling;
      }
    }
    function Yc(l, t) {
      if (l.tag === 30) {
        var e = l.stateNode, a = l.memoizedProps, u = pe(a, e), n = Ue(a.default, e.paired ? a.share : a.enter);
        n !== "none" ? gu(l, u, n, null, false) ? (Hi(l), e.paired || t || zu(l, a.onEnter)) : Oe(l.child, false) : Hi(l);
      } else if ((l.subtreeFlags & 33554432) !== 0) for (l = l.child; l !== null; ) Yc(l, t), l = l.sibling;
      else Hi(l);
    }
    function qc(l) {
      if (Kt !== null && Kt.size !== 0) {
        var t = Kt;
        if ((l.subtreeFlags & 18874368) !== 0) for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = Ue(e.default, e.share);
                  if (n !== "none" && (gu(l, a, n, null, false) ? (n = l.stateNode, u.paired = n, n.paired = u, zu(l, e.onShare)) : Oe(l.child, false)), t.delete(a), t.size === 0) break;
                }
              }
            }
            qc(l);
          }
          l = l.sibling;
        }
      }
    }
    function Gc(l) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = pe(t, l.stateNode), a = Kt !== null ? Kt.get(e) : void 0, u = Ue(t.default, a !== void 0 ? t.share : t.exit);
        u !== "none" && (gu(l, e, u, null, false) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, Kt.delete(e), zu(l, t.onShare)) : zu(l, t.onExit) : Oe(l.child, false)), Kt !== null && qc(l);
      } else if ((l.subtreeFlags & 33554432) !== 0) for (l = l.child; l !== null; ) Gc(l), l = l.sibling;
      else Kt !== null && qc(l);
    }
    function Ar(l) {
      for (l = l.child; l !== null; ) {
        if (l.tag === 30) {
          var t = l.memoizedProps, e = pe(t, l.stateNode);
          t = Ue(t.default, t.update), l.flags &= -5, t !== "none" && gu(l, e, t, l.memoizedState = [], false);
        } else (l.subtreeFlags & 33554432) !== 0 && Ar(l);
        l = l.sibling;
      }
    }
    function Qc(l) {
      if ((l.subtreeFlags & 18874368) !== 0) for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Oe(l.child, false));
          }
          Qc(l);
        }
        l = l.sibling;
      }
    }
    function pi(l) {
      if (l.tag === 30) l.stateNode.paired = null, Oe(l.child, false), Qc(l);
      else if ((l.subtreeFlags & 33554432) !== 0) for (l = l.child; l !== null; ) pi(l), l = l.sibling;
      else Qc(l);
    }
    function Nr(l) {
      for (l = l.child; l !== null; ) l.tag === 30 ? Oe(l.child, false) : (l.subtreeFlags & 33554432) !== 0 && Nr(l), l = l.sibling;
    }
    function Xc(l, t, e, a, u, n, i) {
      for (var f = false; t !== null; ) {
        if (t.tag === 5) {
          var o = t.stateNode;
          if (n !== null && qt < n.length) {
            var y = n[qt], x = bs(o);
            (y.view || x.view) && (f = true);
            var _;
            if (_ = (l.flags & 4) === 0) if (x.clip) _ = true;
            else {
              _ = y.rect;
              var m = x.rect;
              _ = _.y !== m.y || _.x !== m.x || _.height !== m.height || _.width !== m.width;
            }
            _ && (l.flags |= 4), x.abs ? x = !y.abs : (y = y.rect, x = x.rect, x = y.height !== x.height || y.width !== x.width), x && (l.flags |= 32);
          } else l.flags |= 32;
          (l.flags & 4) !== 0 && z0(o, qt === 0 ? e : e + "_" + qt, u), f && (l.flags & 4) !== 0 || (Ee === null && (Ee = []), Ee.push(o, qt === 0 ? a : a + "_" + qt, t.memoizedProps)), qt++;
        } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Xc(l, t.child, e, a, u, n, i) && (f = true));
        t = t.sibling;
      }
      return f;
    }
    function jr(l, t) {
      for (l = l.child; l !== null; ) {
        if (l.tag === 30) {
          var e = l.memoizedProps, a = l.stateNode, u = pe(e, a), n = Ue(e.default, e.update), i;
          i = l.memoizedState, l.memoizedState = null, a = l;
          var f = l.child;
          qt = 0, u = Xc(a, f, u, u, n, i, false), (l.flags & 4) !== 0 && u && zu(l, e.onUpdate);
        } else (l.subtreeFlags & 33554432) !== 0 && jr(l);
        l = l.sibling;
      }
    }
    var rt = false, jl = false, _e = false, Lc = false, Cr = typeof WeakSet == "function" ? WeakSet : Set, ht = null, ze = false, yn = false, Ui = false, Vc = false;
    function Lm(l, t, e) {
      if (l = l.containerInfo, ms = Ru, l = Uo(l), jf(l)) {
        if ("selectionStart" in l) var a = { start: l.selectionStart, end: l.selectionEnd };
        else l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var f = 0, o = -1, y = -1, x = 0, _ = 0, m = l, b = null;
            t: for (; ; ) {
              for (var j; m !== a || n !== 0 && m.nodeType !== 3 || (o = f + n), m !== i || u !== 0 && m.nodeType !== 3 || (y = f + u), m.nodeType === 3 && (f += m.nodeValue.length), (j = m.firstChild) !== null; ) b = m, m = j;
              for (; ; ) {
                if (m === l) break t;
                if (b === a && ++x === n && (o = f), b === i && ++_ === u && (y = f), (j = m.nextSibling) !== null) break;
                m = b, b = m.parentNode;
              }
              m = j;
            }
            a = o === -1 || y === -1 ? null : { start: o, end: y };
          } else a = null;
        }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (vs = { focusedElem: l, selectionRange: a }, Ru = false, e = (e & 335544064) === e, ht = t, t = e ? 9270 : 1024; ht !== null; ) {
        if (l = ht, e && (a = l.deletions, a !== null)) for (n = 0; n < a.length; n++) e && Gc(a[n]);
        if (l.alternate === null && (l.flags & 2) !== 0) e && _r(l), Ri(e);
        else {
          if (l.tag === 22) {
            if (a = l.alternate, l.memoizedState !== null) {
              a !== null && a.memoizedState === null && e && Gc(a), Ri(e);
              continue;
            } else if (a !== null && a.memoizedState !== null) {
              e && _r(l), Ri(e);
              continue;
            }
          }
          a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, ht = a) : (e && Ar(l), Ri(e));
        }
      }
      Kt = null;
    }
    function Ri(l) {
      for (; ht !== null; ) {
        var t = ht, e = l, a = t.alternate, u = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((u & 1024) !== 0 && a !== null) {
              e = void 0, u = a.memoizedProps, a = a.memoizedState;
              var n = t.stateNode;
              try {
                var i = qa(t.type, u);
                e = n.getSnapshotBeforeUpdate(i, a), n.__reactInternalSnapshotBeforeUpdate = e;
              } catch (f) {
                Dl(t, t.return, f);
              }
            }
            break;
          case 3:
            if ((u & 1024) !== 0) {
              if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9) Es(a);
              else if (e === 1) switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Es(a);
                  break;
                default:
                  a.textContent = "";
              }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            e && a !== null && (e = pe(a.memoizedProps, a.stateNode), u = t.memoizedProps, u = Ue(u.default, u.update), u !== "none" && gu(a, e, u, a.memoizedState = [], true));
            break;
          default:
            if ((u & 1024) !== 0) throw Error(h(163));
        }
        if (a = t.sibling, a !== null) {
          a.return = t.return, ht = a;
          break;
        }
        ht = t.return;
      }
    }
    function Dr(l, t, e) {
      var a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Me(l, e), a & 4 && mn(5, e);
          break;
        case 1:
          if (Me(l, e), a & 4) if (l = e.stateNode, t === null) try {
            l.componentDidMount();
          } catch (i) {
            Dl(e, e.return, i);
          }
          else {
            var u = qa(e.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              l.componentDidUpdate(u, t, l.__reactInternalSnapshotBeforeUpdate);
            } catch (i) {
              Dl(e, e.return, i);
            }
          }
          a & 64 && br(e), a & 512 && Te(e, e.return);
          break;
        case 3:
          if (Me(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
            if (t = null, e.child !== null) switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
            try {
              cd(l, t);
            } catch (i) {
              Dl(e, e.return, i);
            }
          }
          break;
        case 27:
          t === null && a & 4 && Or(e);
        case 26:
        case 5:
          Me(l, e), t === null && a & 4 && pc(e), a & 512 && Te(e, e.return);
          break;
        case 12:
          Me(l, e);
          break;
        case 31:
          Me(l, e), a & 4 && Rr(l, e);
          break;
        case 13:
          Me(l, e), a & 4 && Br(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = lv.bind(null, e), Rv(l, e))));
          break;
        case 22:
          if (a = e.memoizedState !== null || rt, !a) {
            var n = t !== null && t.memoizedState !== null || jl;
            t = rt, u = jl, rt = a, (jl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), he(l, e, a)) : Me(l, e), rt = t, jl = u;
          }
          break;
        case 30:
          Me(l, e), a & 512 && Te(e, e.return);
          break;
        case 7:
          a & 512 && Te(e, e.return);
        default:
          Me(l, e);
      }
    }
    function Zc(l, t) {
      for (l = l.child; l !== null; ) Hr(l, t), l = l.sibling;
    }
    function Hr(l, t) {
      switch (l.tag) {
        case 5:
        case 26:
          try {
            var e = l.stateNode;
            if (t) {
              var a = e.style;
              typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
            } else {
              var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
              u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
            }
          } catch (o) {
            Dl(l, l.return, o);
          }
          wc(l, t);
          break;
        case 6:
          try {
            l.stateNode.nodeValue = t ? "" : l.memoizedProps, Al = true;
          } catch (o) {
            Dl(l, l.return, o);
          }
          break;
        case 18:
          try {
            var f = l.stateNode;
            t ? _0(f, true) : _0(l.stateNode, false);
          } catch (o) {
            Dl(l, l.return, o);
          }
          break;
        case 22:
        case 23:
          l.memoizedState === null && Zc(l, t);
          break;
        default:
          Zc(l, t);
      }
    }
    function wc(l, t) {
      if (l.subtreeFlags & 67108864) for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Hr(e, a);
              break l;
            case 22:
              e.memoizedState === null && wc(e, a);
              break l;
            default:
              wc(e, a);
          }
        }
        l = l.sibling;
      }
    }
    function pr(l) {
      var t = l.alternate;
      t !== null && (l.alternate = null, pr(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Qn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
    }
    var Zl = null, Gt = false;
    function de(l, t, e) {
      for (e = e.child; e !== null; ) Ur(l, t, e), e = e.sibling;
    }
    function Ur(l, t, e) {
      if (_t && typeof _t.onCommitFiberUnmount == "function") try {
        _t.onCommitFiberUnmount(Ta, e);
      } catch {
      }
      switch (e.tag) {
        case 26:
          jl || bt(e, t), de(l, t, e), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !jl && (e = e.stateNode, e.parentNode.removeChild(e));
          break;
        case 27:
          jl || bt(e, t), vn(e);
          var a = Zl, u = Gt;
          ra(e.type) && (Zl = e.stateNode, Gt = false), de(l, t, e), q0(e.stateNode, e.type, e.memoizedProps), Zl = a, Gt = u;
          break;
        case 5:
          jl || bt(e, t), vn(e);
        case 6:
          if (e.tag === 6 && vn(e), a = Zl, u = Gt, Zl = null, de(l, t, e), Zl = a, Gt = u, Zl !== null) if (Gt) try {
            (Zl.nodeType === 9 ? Zl.body : Zl.nodeName === "HTML" ? Zl.ownerDocument.body : Zl).removeChild(e.stateNode), Al = true;
          } catch (n) {
            Dl(e, t, n);
          }
          else try {
            Zl.removeChild(e.stateNode), Al = true;
          } catch (n) {
            Dl(e, t, n);
          }
          break;
        case 18:
          Zl !== null && (Gt ? (l = Zl, O0(l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.stateNode), Bu(l)) : O0(Zl, e.stateNode));
          break;
        case 4:
          a = Zl, u = Gt, Zl = e.stateNode.containerInfo, Gt = true, de(l, t, e), Zl = a, Gt = u;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          na(2, e, t), jl || na(4, e, t), de(l, t, e);
          break;
        case 1:
          jl || (bt(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && xr(e, t, a)), de(l, t, e);
          break;
        case 21:
          de(l, t, e);
          break;
        case 22:
          jl = (a = jl) || e.memoizedState !== null, de(l, t, e), jl = a;
          break;
        case 30:
          bt(e, t), de(l, t, e);
          break;
        case 7:
          jl || bt(e, t), de(l, t, e);
          break;
        default:
          de(l, t, e);
      }
    }
    function Rr(l, t) {
      if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
        l = l.dehydrated;
        try {
          Bu(l);
        } catch (e) {
          Dl(t, t.return, e);
        }
      }
    }
    function Br(l, t) {
      if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null)))) try {
        Bu(l);
      } catch (e) {
        Dl(t, t.return, e);
      }
    }
    function Vm(l) {
      switch (l.tag) {
        case 31:
        case 13:
        case 19:
          var t = l.stateNode;
          return t === null && (t = l.stateNode = new Cr()), t;
        case 22:
          return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Cr()), t;
        default:
          throw Error(h(435, l.tag));
      }
    }
    function Bi(l, t) {
      var e = Vm(l);
      t.forEach(function(a) {
        if (!e.has(a)) {
          e.add(a);
          var u = tv.bind(null, l, a);
          a.then(u, u);
        }
      });
    }
    function Dt(l, t, e) {
      var a = t.deletions;
      if (a !== null) for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, f = t, o = f;
        l: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (ra(o.type)) {
                Zl = o.stateNode, Gt = false;
                break l;
              }
              break;
            case 5:
              Zl = o.stateNode, Gt = false;
              break l;
            case 3:
            case 4:
              Zl = o.stateNode.containerInfo, Gt = true;
              break l;
          }
          o = o.return;
        }
        if (Zl === null) throw Error(h(160));
        Ur(i, f, n), Zl = null, Gt = false, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
      if (t.subtreeFlags & 13886) for (t = t.child; t !== null; ) Yr(t, l, e), t = t.sibling;
    }
    var re = null;
    function Yr(l, t, e) {
      var a = l.alternate, u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null)) for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
          Dt(t, l, e), Ht(l), u & 4 && (na(3, l, l.return), mn(3, l), na(5, l, l.return));
          break;
        case 1:
          Dt(t, l, e), Ht(l), u & 512 && (jl || a === null || bt(a, a.return)), u & 64 && rt && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
          break;
        case 26:
          if (n = re, Dt(t, l, e), Ht(l), u & 512 && (jl || a === null || bt(a, a.return)), u & 4) if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null) if (e === null) if (l.stateNode === null) if (rt) l.stateNode = x0(l.type, l.memoizedProps, t.containerInfo, l);
          else {
            l: {
              t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
              t: switch (t) {
                case "title":
                  a = u.getElementsByTagName("title")[0], (!a || a[Xu] || a[vt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(a, u.querySelector("head > title"))), xt(a, t, e), a[vt] = l, ot(a), t = a;
                  break l;
                case "link":
                  if (n = Z0("link", "href", u).get(t + (e.href || ""))) {
                    for (i = 0; i < n.length; i++) if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                      n.splice(i, 1);
                      break t;
                    }
                  }
                  a = u.createElement(t), xt(a, t, e), u.head.appendChild(a);
                  break;
                case "meta":
                  if (n = Z0("meta", "content", u).get(t + (e.content || ""))) {
                    for (i = 0; i < n.length; i++) if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                      n.splice(i, 1);
                      break t;
                    }
                  }
                  a = u.createElement(t), xt(a, t, e), u.head.appendChild(a);
                  break;
                default:
                  throw Error(h(468, t));
              }
              a[vt] = l, ot(a), t = a;
            }
            l.stateNode = t;
          }
          else rt || js(n, l.type, l.stateNode);
          else l.stateNode = V0(n, e, l.memoizedProps);
          else u !== e ? (u === null ? (t = a.stateNode, t === null || jl || t.parentNode.removeChild(t)) : u.count--, e === null ? rt || js(n, l.type, l.stateNode) : V0(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Uc(l, l.memoizedProps, a.memoizedProps);
          break;
        case 27:
          Dt(t, l, e), Ht(l), u & 512 && (jl || a === null || bt(a, a.return)), a !== null && u & 4 && Uc(l, l.memoizedProps, a.memoizedProps);
          break;
        case 5:
          if (n = _e, _e = false, Dt(t, l, e), _e = n, Ht(l), u & 512 && (jl || a === null || bt(a, a.return)), l.flags & 32) {
            t = l.stateNode;
            try {
              Pa(t, ""), Al = true;
            } catch (x) {
              Dl(l, l.return, x);
            }
          }
          u & 4 && l.stateNode != null && (t = l.memoizedProps, Uc(l, t, a !== null ? a.memoizedProps : t)), u & 1024 && (Lc = true);
          break;
        case 6:
          if (Dt(t, l, e), Ht(l), u & 4) {
            if (l.stateNode === null) throw Error(h(162));
            t = l.memoizedProps, e = l.stateNode;
            try {
              e.nodeValue = t, Al = true;
            } catch (x) {
              Dl(l, l.return, x);
            }
          }
          break;
        case 3:
          if (Al = false, Fi = null, n = re, re = zn(t.containerInfo), Dt(t, l, e), re = n, Ht(l), u & 4 && a !== null && a.memoizedState.isDehydrated) try {
            Bu(t.containerInfo);
          } catch (x) {
            Dl(l, l.return, x);
          }
          Lc && (Lc = false, qr(l)), Al = false;
          break;
        case 4:
          u = _e, _e = rt, a = ao(), n = re, re = zn(l.stateNode.containerInfo), Dt(t, l, e), Ht(l), re = n, Al && yn && (Ui = true), Al = a, _e = u;
          break;
        case 12:
          Dt(t, l, e), Ht(l);
          break;
        case 31:
          Dt(t, l, e), Ht(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, Bi(l, t)));
          break;
        case 13:
          Dt(t, l, e), Ht(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Gi = At()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, Bi(l, t)));
          break;
        case 22:
          n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
          var f = rt, o = jl, y = _e;
          rt = f || n, _e = y || n, jl = o || i, Dt(t, l, e), jl = o, _e = y, rt = f, Ht(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || rt || jl || (t = i || jl, e = rt, a = jl, rt = n || rt, jl = t, ia(l, 2), rt = e, jl = a), !n && _e || Zc(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, Bi(l, e))));
          break;
        case 19:
          Dt(t, l, e), Ht(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, Bi(l, t)));
          break;
        case 30:
          u & 512 && (jl || a === null || bt(a, a.return)), u = ao(), n = yn, i = (e & 335544064) === e, f = l.memoizedProps, yn = i && Ue(f.default, f.update) !== "none", Dt(t, l, e), Ht(l), i && a !== null && Al && (l.flags |= 4), yn = n, Al = u;
          break;
        case 21:
          break;
        case 7:
          u & 512 && (jl || a === null || bt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
        default:
          Dt(t, l, e), Ht(l);
      }
    }
    function Ht(l) {
      var t = l.flags;
      if (t & 2) {
        try {
          for (var e, a = l.return; a !== null; ) {
            if (Er(a)) {
              e = a;
              break;
            }
            a = a.return;
          }
          a = null;
          for (var u = l.return; u !== null; ) {
            if (Hc(u)) {
              var n = u.stateNode;
              a === null ? a = [n] : a.push(n);
            }
            if (Dc(u)) break;
            u = u.return;
          }
          var i = a;
          if (e == null) throw Error(h(160));
          switch (e.tag) {
            case 27:
              var f = e.stateNode, o = Rc(l);
              Ci(l, o, f, i);
              break;
            case 5:
              var y = e.stateNode;
              e.flags & 32 && (Pa(y, ""), e.flags &= -33);
              var x = Rc(l);
              Ci(l, x, y, i);
              break;
            case 3:
            case 4:
              var _ = e.stateNode.containerInfo, m = Rc(l);
              Bc(l, m, _, i);
              break;
            default:
              throw Error(h(161));
          }
        } catch (b) {
          Dl(l, l.return, b);
        }
        l.flags &= -3;
      }
      t & 4096 && (l.flags &= -4097);
    }
    function qr(l) {
      if (l.subtreeFlags & 1024) for (l = l.child; l !== null; ) {
        var t = l;
        qr(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ru = true, t.reset(), Ru = false), l = l.sibling;
      }
    }
    function Su(l, t) {
      if (t.subtreeFlags & 9270) for (t = t.child; t !== null; ) Gr(t, l), t = t.sibling;
      else jr(t);
    }
    function Gr(l, t) {
      var e = l.alternate;
      if (e === null) Yc(l, false);
      else switch (l.tag) {
        case 3:
          if (Vc = ze = false, zr(), Su(t, l), !ze && !Ui) {
            if (l = Ee, l !== null) for (var a = 0; a < l.length; a += 3) {
              e = l[a];
              var u = l[a + 1];
              M0(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(" + u + ")" });
            }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(root)" }), l.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition" })), Vc = true;
          }
          Ee = null;
          break;
        case 5:
          Su(t, l);
          break;
        case 4:
          a = ze, ze = false, Su(t, l), ze && (Ui = true), ze = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Yc(l, false) : Su(t, l));
          break;
        case 30:
          a = ze, u = zr(), ze = false, Su(t, l), ze && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = pe(n, i), i = pe(e.memoizedProps, i);
          var f = Ue(n.default, n.update);
          f === "none" ? t = false : (n = e.memoizedState, e.memoizedState = null, e = l.child, qt = 0, t = Xc(l, e, t, i, f, n, true), qt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (zu(l, l.memoizedProps.onUpdate), Ee = u) : u !== null && (u.push.apply(u, Ee), Ee = u), ze = (l.flags & 32) !== 0 ? true : a;
          break;
        default:
          Su(t, l);
      }
    }
    function Me(l, t) {
      if (t.subtreeFlags & 8772) for (t = t.child; t !== null; ) Dr(l, t.alternate, t), t = t.sibling;
    }
    function ia(l, t) {
      for (l = l.child; l !== null; ) {
        var e = l, a = t;
        switch (e.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            na(4, e, e.return), ia(e, a);
            break;
          case 1:
            bt(e, e.return);
            var u = e.stateNode;
            typeof u.componentWillUnmount == "function" && xr(e, e.return, u), ia(e, a);
            break;
          case 27:
            (a & 2) !== 0 && q0(e.stateNode, e.type, e.memoizedProps);
          case 5:
            bt(e, e.return), e.tag !== 5 && e.tag !== 27 || vn(e), ia(e, a);
            break;
          case 6:
            vn(e);
            break;
          case 26:
            bt(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || jl || u.parentNode.removeChild(u), ia(e, a);
            break;
          case 22:
            e.memoizedState === null && ia(e, a);
            break;
          case 30:
            bt(e, e.return), ia(e, a);
            break;
          case 7:
            bt(e, e.return);
          default:
            ia(e, a);
        }
        l = l.sibling;
      }
    }
    function he(l, t, e) {
      for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
        var a = t.alternate, u = l, n = t, i = n.flags, f = (e & 1) !== 0;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            he(u, n, e), mn(4, n);
            break;
          case 1:
            if (he(u, n, e), a = n, u = a.stateNode, typeof u.componentDidMount == "function") try {
              u.componentDidMount();
            } catch (x) {
              Dl(a, a.return, x);
            }
            if (a = n, u = a.updateQueue, u !== null) {
              var o = a.stateNode;
              try {
                var y = u.shared.hiddenCallbacks;
                if (y !== null) for (u.shared.hiddenCallbacks = null, u = 0; u < y.length; u++) fd(y[u], o);
              } catch (x) {
                Dl(a, a.return, x);
              }
            }
            f && i & 64 && br(n), Te(n, n.return);
            break;
          case 27:
            (e & 2) !== 0 && Or(n);
          case 5:
            n.tag !== 5 && n.tag !== 27 || Tr(n), he(u, n, e), f && a === null && i & 4 && pc(n), Te(n, n.return);
            break;
          case 6:
            Tr(n);
            break;
          case 26:
            o = n.stateNode, n.memoizedState !== null || o === null || rt || js(zn(o.ownerDocument), n.type, o), he(u, n, e), f && a === null && i & 4 && pc(n), Te(n, n.return);
            break;
          case 12:
            he(u, n, e);
            break;
          case 31:
            he(u, n, e), f && i & 4 && Rr(u, n);
            break;
          case 13:
            he(u, n, e), f && i & 4 && Br(u, n);
            break;
          case 22:
            n.memoizedState === null && he(u, n, e), Te(n, n.return);
            break;
          case 30:
            he(u, n, e), Te(n, n.return);
            break;
          case 7:
            Te(n, n.return);
          default:
            he(u, n, e);
        }
        t = t.sibling;
      }
    }
    function Kc(l, t) {
      var e = null;
      l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && ln(e));
    }
    function Jc(l, t) {
      l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && ln(l));
    }
    function ue(l, t, e, a) {
      var u = (e & 335544064) === e;
      if (t.subtreeFlags & (u ? 10262 : 10256)) for (t = t.child; t !== null; ) Qr(l, t, e, a), t = t.sibling;
      else u && Nr(t);
    }
    function Qr(l, t, e, a) {
      var u = (e & 335544064) === e;
      u && t.alternate === null && t.return !== null && t.return.alternate !== null && pi(t);
      var n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          ue(l, t, e, a), n & 2048 && mn(9, t);
          break;
        case 1:
          ue(l, t, e, a);
          break;
        case 3:
          ue(l, t, e, a), u && Vc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && ln(n)));
          break;
        case 12:
          if (n & 2048) {
            ue(l, t, e, a), n = t.stateNode;
            try {
              var i = t.memoizedProps, f = i.id, o = i.onPostCommit;
              typeof o == "function" && o(f, t.alternate === null ? "mount" : "update", n.passiveEffectDuration, -0);
            } catch (y) {
              Dl(t, t.return, y);
            }
          } else ue(l, t, e, a);
          break;
        case 31:
          ue(l, t, e, a);
          break;
        case 13:
          ue(l, t, e, a);
          break;
        case 23:
          break;
        case 22:
          i = t.stateNode, f = t.alternate, t.memoizedState !== null ? (u && f !== null && f.memoizedState === null && pi(f), i._visibility & 2 ? ue(l, t, e, a) : gn(l, t)) : (u && f !== null && f.memoizedState !== null && pi(t), i._visibility & 2 ? ue(l, t, e, a) : (i._visibility |= 2, bu(l, t, e, a, (t.subtreeFlags & 10256) !== 0 || false))), n & 2048 && Kc(f, t);
          break;
        case 24:
          ue(l, t, e, a), n & 2048 && Jc(t.alternate, t);
          break;
        case 30:
          u && (n = t.alternate, n !== null && (Oe(n.child, true), Oe(t.child, true))), ue(l, t, e, a);
          break;
        default:
          ue(l, t, e, a);
      }
    }
    function bu(l, t, e, a, u) {
      for (u = u && ((t.subtreeFlags & 10256) !== 0 || false), t = t.child; t !== null; ) {
        var n = l, i = t, f = e, o = a, y = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            bu(n, i, f, o, u), mn(8, i);
            break;
          case 23:
            break;
          case 22:
            var x = i.stateNode;
            i.memoizedState !== null ? x._visibility & 2 ? bu(n, i, f, o, u) : gn(n, i) : (x._visibility |= 2, bu(n, i, f, o, u)), u && y & 2048 && Kc(i.alternate, i);
            break;
          case 24:
            bu(n, i, f, o, u), u && y & 2048 && Jc(i.alternate, i);
            break;
          default:
            bu(n, i, f, o, u);
        }
        t = t.sibling;
      }
    }
    function gn(l, t) {
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            gn(e, a), u & 2048 && Kc(a.alternate, a);
            break;
          case 24:
            gn(e, a), u & 2048 && Jc(a.alternate, a);
            break;
          default:
            gn(e, a);
        }
        t = t.sibling;
      }
    }
    var Ga = 8192;
    function Qa(l, t, e) {
      if (l.subtreeFlags & Ga) for (l = l.child; l !== null; ) Xr(l, t, e), l = l.sibling;
    }
    function Xr(l, t, e) {
      switch (l.tag) {
        case 26:
          Qa(l, t, e), l.flags & Ga && (l.memoizedState !== null ? Wv(e, re, l.memoizedState, l.memoizedProps) : (l = l.stateNode, (t & 335544128) === t && $0(e, l)));
          break;
        case 5:
          Qa(l, t, e), l.flags & Ga && (l = l.stateNode, (t & 335544128) === t && $0(e, l));
          break;
        case 3:
        case 4:
          var a = re;
          re = zn(l.stateNode.containerInfo), Qa(l, t, e), re = a;
          break;
        case 22:
          l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = Ga, Ga = 16777216, Qa(l, t, e), Ga = a) : Qa(l, t, e));
          break;
        case 30:
          if ((l.flags & Ga) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
            var u = l.stateNode;
            u.paired = null, Kt === null && (Kt = /* @__PURE__ */ new Map()), Kt.set(a, u);
          }
          Qa(l, t, e);
          break;
        default:
          Qa(l, t, e);
      }
    }
    function Lr(l) {
      var t = l.alternate;
      if (t !== null && (l = t.child, l !== null)) {
        t.child = null;
        do
          t = l.sibling, l.sibling = null, l = t;
        while (l !== null);
      }
    }
    function Sn(l) {
      var t = l.deletions;
      if ((l.flags & 16) !== 0) {
        if (t !== null) for (var e = 0; e < t.length; e++) {
          var a = t[e];
          ht = a, Zr(a, l);
        }
        Lr(l);
      }
      if (l.subtreeFlags & 10256) for (l = l.child; l !== null; ) Vr(l), l = l.sibling;
    }
    function Vr(l) {
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Sn(l), l.flags & 2048 && na(9, l, l.return);
          break;
        case 3:
          Sn(l);
          break;
        case 12:
          Sn(l);
          break;
        case 22:
          var t = l.stateNode;
          l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, Yi(l)) : Sn(l);
          break;
        default:
          Sn(l);
      }
    }
    function Yi(l) {
      var t = l.deletions;
      if ((l.flags & 16) !== 0) {
        if (t !== null) for (var e = 0; e < t.length; e++) {
          var a = t[e];
          ht = a, Zr(a, l);
        }
        Lr(l);
      }
      for (l = l.child; l !== null; ) {
        switch (t = l, t.tag) {
          case 0:
          case 11:
          case 15:
            na(8, t, t.return), Yi(t);
            break;
          case 22:
            e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, Yi(t));
            break;
          default:
            Yi(t);
        }
        l = l.sibling;
      }
    }
    function Zr(l, t) {
      for (; ht !== null; ) {
        var e = ht;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            na(8, e, t);
            break;
          case 23:
          case 22:
            if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
              var a = e.memoizedState.cachePool.pool;
              a != null && a.refCount++;
            }
            break;
          case 24:
            ln(e.memoizedState.cache);
        }
        if (a = e.child, a !== null) a.return = e, ht = a;
        else l: for (e = l; ht !== null; ) {
          a = ht;
          var u = a.sibling, n = a.return;
          if (pr(a), a === e) {
            ht = null;
            break l;
          }
          if (u !== null) {
            u.return = n, ht = u;
            break l;
          }
          ht = n;
        }
      }
    }
    var Zm = { getCacheForType: function(l) {
      var t = yt(lt), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    }, cacheSignal: function() {
      return yt(lt).controller.signal;
    } }, wm = typeof WeakMap == "function" ? WeakMap : Map, Nl = 0, Rl = null, rl = null, yl = 0, Cl = 0, Jt = null, fa = false, xu = false, $c = false, Ve = 0, $l = 0, ca = 0, Xa = 0, qi = 0, $t = 0, Tu = 0, bn = null, Qt = null, Wc = false, Gi = 0, wr = 0, Qi = 1 / 0, Xi = null, sa = null, wl = 0, me = null, La = null, Ae = 0, kc = 0, Fc = null, Kr = null, Eu = null, Ou = null, _u = null, xn = 0, Li = null;
    function Wt() {
      return (Nl & 2) !== 0 && yl !== 0 ? yl & -yl : p.T !== null ? fs() : $s();
    }
    function Jr() {
      if ($t === 0) if ((yl & 536870912) === 0 || dl) {
        var l = w;
        w <<= 1, (w & 3932160) === 0 && (w = 262144), $t = l;
      } else $t = 536870912;
      return l = gt.current, l !== null && (l.flags |= 32), $t;
    }
    function zu(l, t) {
      if (t != null) {
        var e = l.stateNode, a = e.ref;
        a === null && (a = e.ref = A0(pe(l.memoizedProps, e))), Ou === null && (Ou = []), Ou.push(t.bind(null, a));
      }
    }
    function Xt(l, t, e) {
      (l === Rl && (Cl === 2 || Cl === 9) || l.cancelPendingCommit !== null) && (Mu(l, 0), oa(l, yl, $t, false)), Qu(l, e), ((Nl & 2) === 0 || l !== Rl) && (l === Rl && ((Nl & 2) === 0 && (Xa |= e), $l === 4 && oa(l, yl, $t, false)), Ne(l));
    }
    function $r(l, t, e) {
      if ((Nl & 6) !== 0) throw Error(h(327));
      var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || Ml(l, t), u = a ? $m(l, t) : Pc(l, t, true), n = a;
      do {
        if (u === 0) {
          xu && !a && oa(l, t, 0, false);
          break;
        } else {
          if (e = l.current.alternate, n && !Km(e)) {
            u = Pc(l, t, false), n = false;
            continue;
          }
          if (u === 2) {
            if (n = t, l.errorRecoveryDisabledLanes & n) var i = 0;
            else i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
            if (i !== 0) {
              t = i;
              l: {
                var f = l;
                u = bn;
                var o = f.current.memoizedState.isDehydrated;
                if (o && (Mu(f, i).flags |= 256), i = Pc(f, i, false), i !== 2 && i !== 6) {
                  if ($c && !o) {
                    f.errorRecoveryDisabledLanes |= n, Xa |= n, u = 4;
                    break l;
                  }
                  n = Qt, Qt = u, n !== null && (Qt === null ? Qt = n : Qt.push.apply(Qt, n));
                }
                u = i;
              }
              if (n = false, u !== 2) continue;
            }
          }
          if (u === 1) {
            Mu(l, 0), oa(l, t, 0, true);
            break;
          }
          l: {
            switch (a = l, n = u, n) {
              case 0:
              case 1:
                throw Error(h(345));
              case 4:
                if ((t & 4194048) !== t && (t & 62914560) !== t) break;
              case 6:
                oa(a, t, $t, !fa);
                break l;
              case 2:
                Qt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(h(329));
            }
            if ((t & 62914560) === t && (u = Gi + 300 - At(), 10 < u)) {
              if (oa(a, t, $t, !fa), ql(a, 0, true) !== 0) break l;
              Ae = t, a.timeoutHandle = Ss(Wr.bind(null, a, e, Qt, Xi, Wc, t, $t, Xa, Tu, fa, n, "Throttled", -0, 0), u);
              break l;
            }
            Wr(a, e, Qt, Xi, Wc, t, $t, Xa, Tu, fa, n, null, -0, 0);
          }
        }
        break;
      } while (true);
      Ne(l);
    }
    function Wr(l, t, e, a, u, n, i, f, o, y, x, _, m, b) {
      l.timeoutHandle = -1;
      var j = t.subtreeFlags, V = (n & 335544064) === n;
      if (_ = null, (V || j & 8192 || (j & 16785408) === 16785408) && (_ = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: Se }, Kt = null, Xr(t, n, _), V && (j = _, V = l.containerInfo, V = (V.nodeType === 9 ? V : V.ownerDocument).__reactViewTransition, V != null && (j.count++, j.waitingForViewTransition = true, j = Nn.bind(j), V.finished.then(j, j))), j = (n & 62914560) === n ? Gi - At() : (n & 4194048) === n ? wr - At() : 0, j = kv(_, j), j !== null)) {
        Ae = n, l.cancelPendingCommit = j(a0.bind(null, l, t, n, e, a, u, i, f, o, y, x, _, null, m, b)), oa(l, n, i, !y);
        return;
      }
      a0(l, t, n, e, a, u, i, f, o, y, x, _);
    }
    function Km(l) {
      for (var t = l; ; ) {
        var e = t.tag;
        if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null))) for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!Zt(n(), u)) return false;
          } catch {
            return false;
          }
        }
        if (e = t.child, t.subtreeFlags & 16384 && e !== null) e.return = t, t = e;
        else {
          if (t === l) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === l) return true;
            t = t.return;
          }
          t.sibling.return = t.return, t = t.sibling;
        }
      }
      return true;
    }
    function oa(l, t, e, a) {
      t = Vl(l, t), t &= ~qi, t &= ~Xa, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
      for (var u = t; 0 < u; ) {
        var n = 31 - zt(u), i = 1 << n;
        a[n] = -1, u &= ~i;
      }
      e !== 0 && ws(l, e, t);
    }
    function Vi() {
      return (Nl & 6) === 0 ? (Tn(0), false) : true;
    }
    function Ic() {
      if (rl !== null) {
        if (Cl === 0) var l = rl.return;
        else l = rl, Ye = ja = null, ic(l), ru = null, an = 0, l = rl;
        for (; l !== null; ) Sr(l.alternate, l), l = l.return;
        rl = null;
      }
    }
    function Mu(l, t) {
      var e = l.timeoutHandle;
      return e !== -1 && (l.timeoutHandle = -1, yv(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), Ae = 0, Ic(), Rl = l, rl = e = Re(l.current, null), yl = t, Cl = 0, Jt = null, fa = false, xu = Ml(l, t), $c = false, Tu = $t = qi = Xa = ca = $l = 0, Qt = bn = null, Wc = false, Ve = Vl(l, t), Fn(), e;
    }
    function kr(l, t) {
      cl = null, p.H = Ei, t === du || t === ci ? (t = ad(), Cl = 3) : t === Jf ? (t = ad(), Cl = 4) : Cl = t === Tc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Jt = t, rl === null && ($l = 1, Oi(l, le(t, l.current)));
    }
    function Fr() {
      var l = gt.current;
      return l === null ? true : (yl & 4194048) === yl ? Mt === null : (yl & 62914560) === yl || (yl & 536870912) !== 0 ? l === Mt : false;
    }
    function Ir() {
      var l = p.H;
      return p.H = Ei, l === null ? Ei : l;
    }
    function Pr() {
      var l = p.A;
      return p.A = Zm, l;
    }
    function Zi() {
      $l = 4, fa || (yl & 4194048) !== yl && gt.current !== null || (xu = true), (ca & 134217727) === 0 && (Xa & 134217727) === 0 || Rl === null || oa(Rl, yl, $t, false);
    }
    function Pc(l, t, e) {
      var a = Nl;
      Nl |= 2;
      var u = Ir(), n = Pr();
      (Rl !== l || yl !== t) && (Xi = null, Mu(l, t)), t = false;
      var i = $l;
      l: do
        try {
          if (Cl !== 0 && rl !== null) {
            var f = rl, o = Jt;
            switch (Cl) {
              case 8:
                Ic(), i = 6;
                break l;
              case 3:
              case 2:
              case 9:
              case 6:
                gt.current === null && (t = true);
                var y = Cl;
                if (Cl = 0, Jt = null, Au(l, f, o, y), e && xu) {
                  i = 0;
                  break l;
                }
                break;
              default:
                y = Cl, Cl = 0, Jt = null, Au(l, f, o, y);
            }
          }
          Jm(), i = $l;
          break;
        } catch (x) {
          kr(l, x);
        }
      while (true);
      return t && l.shellSuspendCounter++, Ye = ja = null, Nl = a, p.H = u, p.A = n, rl === null && (Rl = null, yl = 0, Fn()), i;
    }
    function Jm() {
      for (; rl !== null; ) l0(rl);
    }
    function $m(l, t) {
      var e = Nl;
      Nl |= 2;
      var a = Ir(), u = Pr();
      Rl !== l || yl !== t ? (Xi = null, Qi = At() + 500, Mu(l, t)) : xu = Ml(l, t);
      l: do
        try {
          if (Cl !== 0 && rl !== null) {
            t = rl;
            var n = Jt;
            t: switch (Cl) {
              case 1:
                Cl = 0, Jt = null, Au(l, t, n, 1);
                break;
              case 2:
              case 9:
                if (td(n)) {
                  Cl = 0, Jt = null, t0(t);
                  break;
                }
                t = function() {
                  Cl !== 2 && Cl !== 9 || Rl !== l || (Cl = 7), Ne(l);
                }, n.then(t, t);
                break l;
              case 3:
                Cl = 7;
                break l;
              case 4:
                Cl = 5;
                break l;
              case 7:
                td(n) ? (Cl = 0, Jt = null, t0(t)) : (Cl = 0, Jt = null, Au(l, t, n, 7));
                break;
              case 5:
                var i = null;
                switch (rl.tag) {
                  case 26:
                    i = rl.memoizedState;
                  case 5:
                  case 27:
                    var f = rl;
                    if (i ? K0(i) : f.stateNode.complete) {
                      Cl = 0, Jt = null;
                      var o = f.sibling;
                      if (o !== null) rl = o;
                      else {
                        var y = f.return;
                        y !== null ? (rl = y, wi(y)) : rl = null;
                      }
                      break t;
                    }
                }
                Cl = 0, Jt = null, Au(l, t, n, 5);
                break;
              case 6:
                Cl = 0, Jt = null, Au(l, t, n, 6);
                break;
              case 8:
                Ic(), $l = 6;
                break l;
              default:
                throw Error(h(462));
            }
          }
          Wm();
          break;
        } catch (x) {
          kr(l, x);
        }
      while (true);
      return Ye = ja = null, p.H = a, p.A = u, Nl = e, rl !== null ? 0 : (Rl = null, yl = 0, Fn(), $l);
    }
    function Wm() {
      for (; rl !== null && !Ka(); ) l0(rl);
    }
    function l0(l) {
      var t = yr(l.alternate, l, Ve);
      l.memoizedProps = l.pendingProps, t === null ? wi(l) : rl = t;
    }
    function t0(l) {
      var t = l, e = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = sr(e, t, t.pendingProps, t.type, void 0, yl);
          break;
        case 11:
          t = sr(e, t, t.pendingProps, t.type.render, t.ref, yl);
          break;
        case 5:
          ic(t);
          var a = t;
          a === dt && (dl ? (ai(a), a.tag === 5 && a.stateNode != null && (Ql = a.stateNode)) : (ai(a), dl = true));
        default:
          Sr(e, t), t = rl = Zo(t, Ve), t = yr(e, t, Ve);
      }
      l.memoizedProps = l.pendingProps, t === null ? wi(l) : rl = t;
    }
    function Au(l, t, e, a) {
      Ye = ja = null, ic(t), ru = null, an = 0;
      var u = t.return;
      try {
        if (Bm(l, u, t, e, yl)) {
          $l = 1, Oi(l, le(e, l.current)), rl = null;
          return;
        }
      } catch (n) {
        if (u !== null) throw rl = u, n;
        $l = 1, Oi(l, le(e, l.current)), rl = null;
        return;
      }
      t.flags & 32768 ? (dl || a === 1 ? l = true : xu || (yl & 536870912) !== 0 ? l = false : (fa = l = true, (a === 2 || a === 9 || a === 3 || a === 6) && (a = gt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), e0(t, l)) : wi(t);
    }
    function wi(l) {
      var t = l;
      do {
        if ((t.flags & 32768) !== 0) {
          e0(t, fa);
          return;
        }
        l = t.return;
        var e = Qm(t.alternate, t, Ve);
        if (e !== null) {
          rl = e;
          return;
        }
        if (t = t.sibling, t !== null) {
          rl = t;
          return;
        }
        rl = t = l;
      } while (t !== null);
      $l === 0 && ($l = 5);
    }
    function e0(l, t) {
      do {
        var e = Xm(l.alternate, l);
        if (e !== null) {
          e.flags &= 32767, rl = e;
          return;
        }
        if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
          rl = l;
          return;
        }
        rl = l = e;
      } while (l !== null);
      $l = 6, rl = null;
    }
    function a0(l, t, e, a, u, n, i, f, o, y, x, _) {
      l.cancelPendingCommit = null;
      do
        Ki();
      while (wl !== 0);
      if ((Nl & 6) !== 0) throw Error(h(327));
      if (t !== null) {
        if (t === l.current) throw Error(h(177));
        l === Rl && (rl = Rl = null, yl = 0), La = t, me = l, Ae = e, Fc = u, Kr = a, km(l, t, e, i, f, o, _);
      }
    }
    function km(l, t, e, a, u, n, i) {
      var f = t.lanes | t.childLanes;
      if (kc = f, f |= Uf, Eh(l, e, f, a, u, n), Ou = null, (e & 335544064) === e ? (_u = _m(l), a = 10262) : (_u = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, ev(Nt, function() {
        return as(), null;
      })) : (l.callbackNode = null, l.callbackPriority = 0), Di = false, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = p.T, p.T = null, u = el.p, el.p = 2, n = Nl, Nl |= 4;
        try {
          Lm(l, t, e);
        } finally {
          Nl = n, el.p = u, p.T = a;
        }
      }
      wl = 1, Di ? Eu = Ev(i, l.containerInfo, _u, ls, ts, Im, es, as, Fm) : (ls(), ts(), es());
    }
    function Fm(l) {
      if (wl !== 0) {
        var t = me.onRecoverableError;
        t(l, { componentStack: null });
      }
    }
    function Im() {
      wl === 3 && (wl = 0, Gr(La, me), wl = 4);
    }
    function ls() {
      if (wl === 1) {
        wl = 0;
        var l = me, t = La, e = Ae, a = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || a) {
          a = p.T, p.T = null;
          var u = el.p;
          el.p = 2;
          var n = Nl;
          Nl |= 4;
          try {
            yn = Ui = false, Yr(t, l, e), e = vs;
            var i = Uo(l.containerInfo), f = e.focusedElem, o = e.selectionRange;
            if (i !== f && f && f.ownerDocument && po(f.ownerDocument.documentElement, f)) {
              if (o !== null && jf(f)) {
                var y = o.start, x = o.end;
                if (x === void 0 && (x = y), "selectionStart" in f) f.selectionStart = y, f.selectionEnd = Math.min(x, f.value.length);
                else {
                  var _ = f.ownerDocument || document, m = _ && _.defaultView || window;
                  if (m.getSelection) {
                    var b = m.getSelection(), j = f.textContent.length, V = Math.min(o.start, j), sl = o.end === void 0 ? V : Math.min(o.end, j);
                    !b.extend && V > sl && (i = sl, sl = V, V = i);
                    var v = Ho(f, V), d = Ho(f, sl);
                    if (v && d && (b.rangeCount !== 1 || b.anchorNode !== v.node || b.anchorOffset !== v.offset || b.focusNode !== d.node || b.focusOffset !== d.offset)) {
                      var S = _.createRange();
                      S.setStart(v.node, v.offset), b.removeAllRanges(), V > sl ? (b.addRange(S), b.extend(d.node, d.offset)) : (S.setEnd(d.node, d.offset), b.addRange(S));
                    }
                  }
                }
              }
              for (_ = [], b = f; b = b.parentNode; ) b.nodeType === 1 && _.push({ element: b, left: b.scrollLeft, top: b.scrollTop });
              for (typeof f.focus == "function" && f.focus(), f = 0; f < _.length; f++) {
                var O = _[f];
                O.element.scrollLeft = O.left, O.element.scrollTop = O.top;
              }
            }
            Ru = !!ms, vs = ms = null;
          } finally {
            Nl = n, el.p = u, p.T = a;
          }
        }
        l.current = t, wl = 2;
      }
    }
    function ts() {
      if (wl === 2) {
        wl = 0;
        var l = me, t = La, e = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || e) {
          e = p.T, p.T = null;
          var a = el.p;
          el.p = 2;
          var u = Nl;
          Nl |= 4;
          try {
            Dr(l, t.alternate, t);
          } finally {
            Nl = u, el.p = a, p.T = e;
          }
        }
        wl = 3;
      }
    }
    function es() {
      if (wl === 4 || wl === 3) {
        wl = 0;
        var l = Eu;
        Eu = null, cf();
        var t = me, e = La, a = Ae, u = Kr, n = (a & 335544064) === a ? 10262 : 10256;
        if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? wl = 5 : (wl = 0, La = me = null, u0(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (sa = null), df(a), e = e.stateNode, _t && typeof _t.onCommitFiberRoot == "function") try {
          _t.onCommitFiberRoot(Ta, e, void 0, (e.current.flags & 128) === 128);
        } catch {
        }
        if (u !== null) {
          e = p.T, n = el.p, el.p = 2, p.T = null;
          try {
            for (var i = t.onRecoverableError, f = 0; f < u.length; f++) {
              var o = u[f];
              i(o.value, { componentStack: o.stack });
            }
          } finally {
            p.T = e, el.p = n;
          }
        }
        if (u = Ou, i = _u, _u = null, u !== null && (Ou = null, i === null && (i = []), l !== null)) for (o = 0; o < u.length; o++) e = (0, u[o])(i), e !== void 0 && l.finished.finally(e);
        (Ae & 3) !== 0 && Ki(), Ne(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Li ? xn++ : (xn = 0, Li = t) : (xn = 0, Li = null), Tn(0);
      }
    }
    function u0(l, t) {
      (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, ln(t)));
    }
    function Ki() {
      return Eu !== null && (Eu.skipTransition(), Eu = null), ls(), ts(), es(), as();
    }
    function as() {
      if (wl !== 5) return false;
      var l = me, t = kc;
      kc = 0;
      var e = df(Ae), a = p.T, u = el.p;
      try {
        el.p = 32 > e ? 32 : e, p.T = null, e = Fc, Fc = null;
        var n = me, i = Ae;
        if (wl = 0, La = me = null, Ae = 0, (Nl & 6) !== 0) throw Error(h(331));
        var f = Nl;
        if (Nl |= 4, Vr(n.current), Qr(n, n.current, i, e), Nl = f, Tn(0, false), _t && typeof _t.onPostCommitFiberRoot == "function") try {
          _t.onPostCommitFiberRoot(Ta, n);
        } catch {
        }
        return true;
      } finally {
        el.p = u, p.T = a, u0(l, t);
      }
    }
    function n0(l, t, e) {
      t = le(e, t), t = xc(l.stateNode, t, 2), l = ta(l, t, 2), l !== null && (Qu(l, 2), Ne(l));
    }
    function Dl(l, t, e) {
      if (l.tag === 3) n0(l, l, e);
      else for (; t !== null; ) {
        if (t.tag === 3) {
          n0(t, l, e);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (sa === null || !sa.has(a))) {
            l = le(e, l), e = tr(2), a = ta(t, e, 2), a !== null && (er(e, a, t, l), Qu(a, 2), Ne(a));
            break;
          }
        }
        t = t.return;
      }
    }
    function us(l, t, e) {
      var a = l.pingCache;
      if (a === null) {
        a = l.pingCache = new wm();
        var u = /* @__PURE__ */ new Set();
        a.set(t, u);
      } else u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
      u.has(e) || ($c = true, u.add(e), l = Pm.bind(null, l, t, e), t.then(l, l));
    }
    function Pm(l, t, e) {
      var a = l.pingCache;
      a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, Rl === l && (yl & e) === e && (($l === 4 || $l === 3 && (yl & 62914560) === yl && 300 > At() - Gi) && (Nl & 2) === 0 ? Mu(l, 0) : qi |= e, Tu === yl && (Tu = 0)), Ne(l);
    }
    function i0(l, t) {
      t === 0 && (t = Pl()), l = Ma(l, t), l !== null && (Qu(l, t), Ne(l));
    }
    function lv(l) {
      var t = l.memoizedState, e = 0;
      t !== null && (e = t.retryLane), i0(l, e);
    }
    function tv(l, t) {
      var e = 0;
      switch (l.tag) {
        case 31:
        case 13:
          var a = l.stateNode, u = l.memoizedState;
          u !== null && (e = u.retryLane);
          break;
        case 19:
          a = l.stateNode;
          break;
        case 22:
          a = l.stateNode._retryCache;
          break;
        default:
          throw Error(h(314));
      }
      a !== null && a.delete(t), i0(l, e);
    }
    function ev(l, t) {
      return ge(l, t);
    }
    var Nu = null, ju = null, ns = false, Ji = false, is = false, da = 0;
    function Ne(l) {
      l !== ju && l.next === null && (ju === null ? Nu = ju = l : ju = ju.next = l), Ji = true, ns || (ns = true, uv());
    }
    function Tn(l, t) {
      if (!is && Ji) {
        is = true;
        do
          for (var e = false, a = Nu; a !== null; ) {
            if (l !== 0) {
              var u = a.pendingLanes;
              if (u === 0) var n = 0;
              else {
                var i = a.suspendedLanes, f = a.pingedLanes;
                n = (1 << 31 - zt(42 | l) + 1) - 1, n &= u & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
              }
              n !== 0 && (e = true, o0(a, n));
            } else n = yl, n = ql(a, a === Rl ? n : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1), (n & 3) === 0 || Ml(a, n) || (e = true, o0(a, n));
            a = a.next;
          }
        while (e);
        is = false;
      }
    }
    function av() {
      f0();
    }
    function f0() {
      Ji = ns = false;
      var l = 0;
      da !== 0 && vv() && (l = da);
      for (var t = At(), e = null, a = Nu; a !== null; ) {
        var u = a.next, n = c0(a, t);
        n === 0 ? (a.next = null, e === null ? Nu = u : e.next = u, u === null && (ju = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Ji = true)), a = u;
      }
      wl !== 0 && wl !== 5 || Tn(l), da !== 0 && (da = 0);
    }
    function c0(l, t) {
      for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
        var i = 31 - zt(n), f = 1 << i, o = u[i];
        o === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[i] = Gl(f, t)) : o <= t && (l.expiredLanes |= f), n &= ~f;
      }
      if (t = Rl, e = yl, e = ql(l, l === t ? e : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), a = l.callbackNode, e === 0 || l === t && (Cl === 2 || Cl === 9) || l.cancelPendingCommit !== null) return a !== null && a !== null && je(a), l.callbackNode = null, l.callbackPriority = 0;
      if ((e & 3) === 0 || Ml(l, e)) {
        if (t = e & -e, t === l.callbackPriority) return t;
        switch (a !== null && je(a), df(e)) {
          case 2:
          case 8:
            e = Ot;
            break;
          case 32:
            e = Nt;
            break;
          case 268435456:
            e = qu;
            break;
          default:
            e = Nt;
        }
        return a = s0.bind(null, l), e = ge(e, a), l.callbackPriority = t, l.callbackNode = e, t;
      }
      return a !== null && a !== null && je(a), l.callbackPriority = 2, l.callbackNode = null, 2;
    }
    function s0(l, t) {
      if (wl !== 0 && wl !== 5) return l.callbackNode = null, l.callbackPriority = 0, null;
      var e = l.callbackNode;
      if (Ki() && l.callbackNode !== e) return null;
      var a = yl;
      return a = ql(l, l === Rl ? a : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), a === 0 ? null : ($r(l, a, t), c0(l, At()), l.callbackNode != null && l.callbackNode === e ? s0.bind(null, l) : null);
    }
    function o0(l, t) {
      if (Ki()) return null;
      $r(l, t, true);
    }
    function uv() {
      gv(function() {
        (Nl & 6) !== 0 ? ge(xa, av) : f0();
      });
    }
    function fs() {
      if (da === 0) {
        var l = Ha;
        l === 0 && (l = s, s <<= 1, (s & 261888) === 0 && (s = 256)), da = l;
      }
      return da;
    }
    function d0(l) {
      return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Vn(l);
    }
    function nv(l, t, e, a, u) {
      if (t === "submit" && e && e.stateNode === u) {
        var n = d0((u[Bt] || null).action), i = a.submitter;
        i && (t = (t = i[Bt] || null) ? d0(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
        var f = new Jn("action", "action", null, a, u);
        l.push({ event: f, listeners: [{ instance: null, listener: function() {
          if (a.defaultPrevented) {
            if (da !== 0) {
              var o = new FormData(u, i);
              vc(e, { pending: true, data: o, method: u.method, action: n }, null, o);
            }
          } else typeof n == "function" && (f.preventDefault(), o = new FormData(u, i), vc(e, { pending: true, data: o, method: u.method, action: n }, n, o));
        }, currentTarget: u }] });
      }
    }
    for (var cs = 0; cs < pf.length; cs++) {
      var ss = pf[cs], iv = ss.toLowerCase(), fv = ss[0].toUpperCase() + ss.slice(1);
      oe(iv, "on" + fv);
    }
    oe(Yo, "onAnimationEnd"), oe(qo, "onAnimationIteration"), oe(Go, "onAnimationStart"), oe("dblclick", "onDoubleClick"), oe("focusin", "onFocus"), oe("focusout", "onBlur"), oe(ym, "onTransitionRun"), oe(gm, "onTransitionStart"), oe(Sm, "onTransitionCancel"), oe(Qo, "onTransitionEnd"), Fa("onMouseEnter", ["mouseout", "mouseover"]), Fa("onMouseLeave", ["mouseout", "mouseover"]), Fa("onPointerEnter", ["pointerout", "pointerover"]), Fa("onPointerLeave", ["pointerout", "pointerover"]), Oa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Oa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Oa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Oa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Oa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Oa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var En = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), cv = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(En));
    function r0(l, t) {
      t = (t & 4) !== 0;
      for (var e = 0; e < l.length; e++) {
        var a = l[e], u = a.event;
        a = a.listeners;
        l: {
          var n = void 0;
          if (t) for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], o = f.instance, y = f.currentTarget;
            if (f = f.listener, o !== n && u.isPropagationStopped()) break l;
            n = f, u.currentTarget = y;
            try {
              n(u);
            } catch (x) {
              kn(x);
            }
            u.currentTarget = null, n = o;
          }
          else for (i = 0; i < a.length; i++) {
            if (f = a[i], o = f.instance, y = f.currentTarget, f = f.listener, o !== n && u.isPropagationStopped()) break l;
            n = f, u.currentTarget = y;
            try {
              n(u);
            } catch (x) {
              kn(x);
            }
            u.currentTarget = null, n = o;
          }
        }
      }
    }
    function hl(l, t) {
      var e = t[ks];
      e === void 0 && (e = t[ks] = /* @__PURE__ */ new Set());
      var a = l + "__bubble";
      e.has(a) || (h0(t, l, 2, false), e.add(a));
    }
    function os(l, t, e) {
      var a = 0;
      t && (a |= 4), h0(e, l, a, t);
    }
    var $i = "_reactListening" + Math.random().toString(36).slice(2);
    function ds(l) {
      if (!l[$i]) {
        l[$i] = true, Ps.forEach(function(e) {
          e !== "selectionchange" && (cv.has(e) || os(e, false, l), os(e, true, l));
        });
        var t = l.nodeType === 9 ? l : l.ownerDocument;
        t === null || t[$i] || (t[$i] = true, os("selectionchange", false, t));
      }
    }
    function h0(l, t, e, a) {
      switch (eh(t)) {
        case 2:
          var u = ly;
          break;
        case 8:
          u = ty;
          break;
        default:
          u = Ds;
      }
      e = u.bind(null, t, e, l), u = void 0, !bf || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = true), a ? u !== void 0 ? l.addEventListener(t, e, { capture: true, passive: u }) : l.addEventListener(t, e, true) : u !== void 0 ? l.addEventListener(t, e, { passive: u }) : l.addEventListener(t, e, false);
    }
    function rs(l, t, e, a, u) {
      var n = a;
      if ((t & 1) === 0 && (t & 2) === 0 && a !== null) l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === u) break;
          if (i === 4) for (i = a.return; i !== null; ) {
            var o = i.tag;
            if ((o === 3 || o === 4) && i.stateNode.containerInfo === u) return;
            i = i.return;
          }
          for (; f !== null; ) {
            if (i = Ea(f), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = i;
              continue l;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
      ho(function() {
        var y = n, x = gf(e), _ = [];
        l: {
          var m = Xo.get(l);
          if (m !== void 0) {
            var b = Jn, j = l;
            switch (l) {
              case "keypress":
                if (wn(e) === 0) break l;
              case "keydown":
              case "keyup":
                b = Kh;
                break;
              case "focusin":
                j = "focus", b = Of;
                break;
              case "focusout":
                j = "blur", b = Of;
                break;
              case "beforeblur":
              case "afterblur":
                b = Of;
                break;
              case "click":
                if (e.button === 2) break l;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                b = yo;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                b = Uh;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                b = Fh;
                break;
              case Yo:
              case qo:
              case Go:
                b = Yh;
                break;
              case Qo:
                b = Ph;
                break;
              case "scroll":
              case "scrollend":
                b = Hh;
                break;
              case "wheel":
                b = tm;
                break;
              case "copy":
              case "cut":
              case "paste":
                b = Gh;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                b = So;
                break;
              case "submit":
                b = Wh;
                break;
              case "toggle":
              case "beforetoggle":
                b = am;
            }
            var V = (t & 4) !== 0, sl = !V && (l === "scroll" || l === "scrollend"), v = V ? m !== null ? m + "Capture" : null : m;
            V = [];
            for (var d = y, S; d !== null; ) {
              var O = d;
              if (S = O.stateNode, O = O.tag, O !== 5 && O !== 26 && O !== 27 || S === null || v === null || (O = Vu(d, v), O != null && V.push(On(d, O, S))), sl) break;
              d = d.return;
            }
            0 < V.length && (m = new b(m, j, null, e, x), _.push({ event: m, listeners: V }));
          }
        }
        if ((t & 7) === 0) {
          l: {
            if (b = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", b && e !== yf && (j = e.relatedTarget || e.fromElement) && (Ea(j) || j[$a])) break l;
            (m || b) && (j = x.window === x ? x : (b = x.ownerDocument) ? b.defaultView || b.parentWindow : window, m ? (b = e.relatedTarget || e.toElement, m = y, b = b ? Ea(b) : null, b !== null && (sl = U(b), V = b.tag, b !== sl || V !== 5 && V !== 27 && V !== 6) && (b = null)) : (m = null, b = y), m !== b && (V = yo, O = "onMouseLeave", v = "onMouseEnter", d = "mouse", (l === "pointerout" || l === "pointerover") && (V = So, O = "onPointerLeave", v = "onPointerEnter", d = "pointer"), sl = m == null ? j : Lu(m), S = b == null ? j : Lu(b), j = new V(O, d + "leave", m, e, x), j.target = sl, j.relatedTarget = S, O = null, Ea(x) === y && (V = new V(v, d + "enter", b, e, x), V.target = S, V.relatedTarget = sl, O = V), sl = O, V = m && b ? bl(m, b, sv) : null, m !== null && m0(_, j, m, V, false), b !== null && sl !== null && m0(_, sl, b, V, true)));
          }
          l: {
            if (m = y ? Lu(y) : window, b = m.nodeName && m.nodeName.toLowerCase(), b === "select" || b === "input" && m.type === "file") var G = Mo;
            else if (_o(m)) if (Ao) G = hm;
            else {
              G = dm;
              var gl = om;
            }
            else b = m.nodeName, !b || b.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? y && vf(y.elementType) && (G = Mo) : G = rm;
            if (G && (G = G(l, y))) {
              zo(_, G, e, x);
              break l;
            }
            gl && gl(l, m, y);
          }
          switch (gl = y ? Lu(y) : window, l) {
            case "focusin":
              (_o(gl) || gl.contentEditable === "true") && (au = gl, Cf = y, Fu = null);
              break;
            case "focusout":
              Fu = Cf = au = null;
              break;
            case "mousedown":
              Df = true;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              Df = false, Ro(_, e, x);
              break;
            case "selectionchange":
              if (vm) break;
            case "keydown":
            case "keyup":
              Ro(_, e, x);
          }
          var F;
          if (zf) l: {
            switch (l) {
              case "compositionstart":
                var al = "onCompositionStart";
                break l;
              case "compositionend":
                al = "onCompositionEnd";
                break l;
              case "compositionupdate":
                al = "onCompositionUpdate";
                break l;
            }
            al = void 0;
          }
          else eu ? Eo(l, e) && (al = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (al = "onCompositionStart");
          al && (bo && e.locale !== "ko" && (eu || al !== "onCompositionStart" ? al === "onCompositionEnd" && eu && (F = mo()) : (Ke = x, xf = "value" in Ke ? Ke.value : Ke.textContent, eu = true)), gl = Wi(y, al), 0 < gl.length && (al = new go(al, l, null, e, x), _.push({ event: al, listeners: gl }), F ? al.data = F : (F = Oo(e), F !== null && (al.data = F)))), (F = nm ? im(l, e) : fm(l, e)) && (al = Wi(y, "onBeforeInput"), 0 < al.length && (gl = new go("onBeforeInput", "beforeinput", null, e, x), _.push({ event: gl, listeners: al }), gl.data = F)), nv(_, l, y, e, x);
        }
        r0(_, t);
      });
    }
    function On(l, t, e) {
      return { instance: l, listener: t, currentTarget: e };
    }
    function Wi(l, t) {
      for (var e = t + "Capture", a = []; l !== null; ) {
        var u = l, n = u.stateNode;
        if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Vu(l, e), u != null && a.unshift(On(l, u, n)), u = Vu(l, t), u != null && a.push(On(l, u, n))), l.tag === 3) return a;
        l = l.return;
      }
      return [];
    }
    function sv(l) {
      if (l === null) return null;
      do
        l = l.return;
      while (l && l.tag !== 5 && l.tag !== 27);
      return l || null;
    }
    function m0(l, t, e, a, u) {
      for (var n = t._reactName, i = []; e !== null && e !== a; ) {
        var f = e, o = f.alternate, y = f.stateNode;
        if (f = f.tag, o !== null && o === a) break;
        f !== 5 && f !== 26 && f !== 27 || y === null || (o = y, u ? (y = Vu(e, n), y != null && i.unshift(On(e, y, o))) : u || (y = Vu(e, n), y != null && i.push(On(e, y, o)))), e = e.return;
      }
      i.length !== 0 && l.push({ event: t, listeners: i });
    }
    var ov = /\r\n?/g, dv = /\u0000|\uFFFD/g;
    function v0(l) {
      return (typeof l == "string" ? l : "" + l).replace(ov, `
`).replace(dv, "");
    }
    function y0(l, t) {
      return t = v0(t), v0(l) === t;
    }
    function Hl(l, t, e, a, u, n) {
      switch (e) {
        case "children":
          if (typeof a == "string") t === "body" || t === "textarea" && a === "" || Pa(l, a);
          else if (typeof a == "number" || typeof a == "bigint") t !== "body" && Pa(l, "" + a);
          else return;
          break;
        case "className":
          Ln(l, "class", a);
          break;
        case "tabIndex":
          Ln(l, "tabindex", a);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Ln(l, e, a);
          break;
        case "style":
          oo(l, a, n);
          return;
        case "data":
          if (t !== "object") {
            Ln(l, "data", a);
            break;
          }
        case "src":
        case "href":
          if (a === "" && (t !== "a" || e !== "href")) {
            l.removeAttribute(e);
            break;
          }
          if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
            l.removeAttribute(e);
            break;
          }
          a = Vn(a), l.setAttribute(e, a);
          break;
        case "action":
        case "formAction":
          if (typeof a == "function") {
            l.setAttribute(e, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break;
          } else typeof n == "function" && (e === "formAction" ? (t !== "input" && Hl(l, t, "name", u.name, u, null), Hl(l, t, "formEncType", u.formEncType, u, null), Hl(l, t, "formMethod", u.formMethod, u, null), Hl(l, t, "formTarget", u.formTarget, u, null)) : (Hl(l, t, "encType", u.encType, u, null), Hl(l, t, "method", u.method, u, null), Hl(l, t, "target", u.target, u, null)));
          if (a == null || typeof a == "symbol" || typeof a == "boolean") {
            l.removeAttribute(e);
            break;
          }
          a = Vn(a), l.setAttribute(e, a);
          break;
        case "onClick":
          a != null && (l.onclick = Se);
          return;
        case "onScroll":
          a != null && hl("scroll", l);
          return;
        case "onScrollEnd":
          a != null && hl("scrollend", l);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(h(61));
            if (e = a.__html, e != null) {
              if (u.children != null) throw Error(h(60));
              (n != null ? n.__html : void 0) !== e && (l.innerHTML = e);
            }
          }
          break;
        case "multiple":
          l.multiple = a && typeof a != "function" && typeof a != "symbol";
          break;
        case "muted":
          l.muted = a && typeof a != "function" && typeof a != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
            l.removeAttribute("xlink:href");
            break;
          }
          e = Vn(a), l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
          break;
        case "capture":
        case "download":
          a === true ? l.setAttribute(e, "") : a !== false && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
          break;
        case "rowSpan":
        case "start":
          a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
          break;
        case "popover":
          hl("beforetoggle", l), hl("toggle", l), Xn(l, "popover", a);
          break;
        case "xlinkActuate":
          De(l, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
          break;
        case "xlinkArcrole":
          De(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
          break;
        case "xlinkRole":
          De(l, "http://www.w3.org/1999/xlink", "xlink:role", a);
          break;
        case "xlinkShow":
          De(l, "http://www.w3.org/1999/xlink", "xlink:show", a);
          break;
        case "xlinkTitle":
          De(l, "http://www.w3.org/1999/xlink", "xlink:title", a);
          break;
        case "xlinkType":
          De(l, "http://www.w3.org/1999/xlink", "xlink:type", a);
          break;
        case "xmlBase":
          De(l, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
          break;
        case "xmlLang":
          De(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
          break;
        case "xmlSpace":
          De(l, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
          break;
        case "is":
          Xn(l, "is", a);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N") e = Ch.get(e) || e, Xn(l, e, a);
          else return;
      }
      Al = true;
    }
    function hs(l, t, e, a, u, n) {
      switch (e) {
        case "style":
          oo(l, a, n);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(h(61));
            if (e = a.__html, e != null) {
              if (u.children != null) throw Error(h(60));
              (n != null ? n.__html : void 0) !== e && (l.innerHTML = e);
            }
          }
          break;
        case "children":
          if (typeof a == "string") Pa(l, a);
          else if (typeof a == "number" || typeof a == "bigint") Pa(l, "" + a);
          else return;
          break;
        case "onScroll":
          a != null && hl("scroll", l);
          return;
        case "onScrollEnd":
          a != null && hl("scrollend", l);
          return;
        case "onClick":
          a != null && (l.onclick = Se);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!lo.hasOwnProperty(e)) l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[Bt] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            Al = true, e in l ? l[e] = a : a === true ? l.setAttribute(e, "") : Xn(l, e, a);
          }
          return;
      }
      Al = true;
    }
    function xt(l, t, e) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          hl("error", l), hl("load", l);
          var a = false, u = false, n;
          for (n in e) if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null) switch (n) {
              case "src":
                a = true;
                break;
              case "srcSet":
                u = true;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(h(137, t));
              default:
                Hl(l, t, n, i, e, null);
            }
          }
          u && Hl(l, t, "srcSet", e.srcSet, e, null), a && Hl(l, t, "src", e.src, e, null);
          return;
        case "input":
          hl("invalid", l);
          var f = n = i = u = null, o = null, y = null;
          for (a in e) if (e.hasOwnProperty(a)) {
            var x = e[a];
            if (x != null) switch (a) {
              case "name":
                u = x;
                break;
              case "type":
                i = x;
                break;
              case "checked":
                o = x;
                break;
              case "defaultChecked":
                y = x;
                break;
              case "value":
                n = x;
                break;
              case "defaultValue":
                f = x;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(h(137, t));
                break;
              default:
                Hl(l, t, a, x, e, null);
            }
          }
          io(l, n, f, o, y, i, u, false);
          return;
        case "select":
          hl("invalid", l), a = i = n = null;
          for (u in e) if (e.hasOwnProperty(u) && (f = e[u], f != null)) switch (u) {
            case "value":
              n = f;
              break;
            case "defaultValue":
              i = f;
              break;
            case "multiple":
              a = f;
            default:
              Hl(l, t, u, f, e, null);
          }
          t = n, e = i, l.multiple = !!a, t != null ? Ia(l, !!a, t, false) : e != null && Ia(l, !!a, e, true);
          return;
        case "textarea":
          hl("invalid", l), n = u = a = null;
          for (i in e) if (e.hasOwnProperty(i) && (f = e[i], f != null)) switch (i) {
            case "value":
              a = f;
              break;
            case "defaultValue":
              u = f;
              break;
            case "children":
              n = f;
              break;
            case "dangerouslySetInnerHTML":
              if (f != null) throw Error(h(91));
              break;
            default:
              Hl(l, t, i, f, e, null);
          }
          co(l, a, u, n);
          return;
        case "option":
          for (o in e) if (e.hasOwnProperty(o) && (a = e[o], a != null)) switch (o) {
            case "selected":
              l.selected = a && typeof a != "function" && typeof a != "symbol";
              break;
            default:
              Hl(l, t, o, a, e, null);
          }
          return;
        case "dialog":
          hl("beforetoggle", l), hl("toggle", l), hl("cancel", l), hl("close", l);
          break;
        case "iframe":
        case "object":
          hl("load", l);
          break;
        case "video":
        case "audio":
          for (a = 0; a < En.length; a++) hl(En[a], l);
          break;
        case "image":
          hl("error", l), hl("load", l);
          break;
        case "details":
          hl("toggle", l);
          break;
        case "embed":
        case "source":
        case "link":
          hl("error", l), hl("load", l);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (y in e) if (e.hasOwnProperty(y) && (a = e[y], a != null)) switch (y) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(h(137, t));
            default:
              Hl(l, t, y, a, e, null);
          }
          return;
        default:
          if (vf(t)) {
            for (x in e) e.hasOwnProperty(x) && (a = e[x], a !== void 0 && hs(l, t, x, a, e, void 0));
            return;
          }
      }
      for (f in e) e.hasOwnProperty(f) && (a = e[f], a != null && Hl(l, t, f, a, e, null));
    }
    var rv = {};
    function hv(l, t, e, a) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var u = null, n = null, i = null, f = null, o = null, y = null, x = null;
          for (b in e) {
            var _ = e[b];
            if (e.hasOwnProperty(b) && _ != null) switch (b) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = _;
              default:
                a.hasOwnProperty(b) || Hl(l, t, b, null, a, _);
            }
          }
          for (var m in a) {
            var b = a[m];
            if (_ = e[m], a.hasOwnProperty(m) && (b != null || _ != null)) switch (m) {
              case "type":
                b !== _ && (Al = true), n = b;
                break;
              case "name":
                b !== _ && (Al = true), u = b;
                break;
              case "checked":
                b !== _ && (Al = true), y = b;
                break;
              case "defaultChecked":
                b !== _ && (Al = true), x = b;
                break;
              case "value":
                b !== _ && (Al = true), i = b;
                break;
              case "defaultValue":
                b !== _ && (Al = true), f = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(h(137, t));
                break;
              default:
                b !== _ && Hl(l, t, m, b, a, _);
            }
          }
          hf(l, i, f, o, y, x, n, u);
          return;
        case "select":
          b = i = f = m = null;
          for (n in e) if (o = e[n], e.hasOwnProperty(n) && o != null) switch (n) {
            case "value":
              break;
            case "multiple":
              b = o;
            default:
              a.hasOwnProperty(n) || Hl(l, t, n, null, a, o);
          }
          for (u in a) if (n = a[u], o = e[u], a.hasOwnProperty(u) && (n != null || o != null)) switch (u) {
            case "value":
              n !== o && (Al = true), m = n;
              break;
            case "defaultValue":
              n !== o && (Al = true), f = n;
              break;
            case "multiple":
              n !== o && (Al = true), i = n;
            default:
              n !== o && Hl(l, t, u, n, a, o);
          }
          t = f, e = i, a = b, m != null ? Ia(l, !!e, m, false) : !!a != !!e && (t != null ? Ia(l, !!e, t, true) : Ia(l, !!e, e ? [] : "", false));
          return;
        case "textarea":
          b = m = null;
          for (f in e) if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f)) switch (f) {
            case "value":
              break;
            case "children":
              break;
            default:
              Hl(l, t, f, null, a, u);
          }
          for (i in a) if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null)) switch (i) {
            case "value":
              u !== n && (Al = true), m = u;
              break;
            case "defaultValue":
              u !== n && (Al = true), b = u;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (u != null) throw Error(h(91));
              break;
            default:
              u !== n && Hl(l, t, i, u, a, n);
          }
          fo(l, m, b);
          return;
        case "option":
          for (var j in e) if (m = e[j], e.hasOwnProperty(j) && m != null && !a.hasOwnProperty(j)) switch (j) {
            case "selected":
              l.selected = false;
              break;
            default:
              Hl(l, t, j, null, a, m);
          }
          for (o in a) if (m = a[o], b = e[o], a.hasOwnProperty(o) && m !== b && (m != null || b != null)) switch (o) {
            case "selected":
              m !== b && (Al = true), l.selected = m && typeof m != "function" && typeof m != "symbol";
              break;
            default:
              Hl(l, t, o, m, a, b);
          }
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var V in e) m = e[V], e.hasOwnProperty(V) && m != null && !a.hasOwnProperty(V) && Hl(l, t, V, null, a, m);
          for (y in a) if (m = a[y], b = e[y], a.hasOwnProperty(y) && m !== b && (m != null || b != null)) switch (y) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (m != null) throw Error(h(137, t));
              break;
            default:
              Hl(l, t, y, m, a, b);
          }
          return;
        default:
          if (vf(t)) {
            for (var sl in e) m = e[sl], e.hasOwnProperty(sl) && m !== void 0 && !a.hasOwnProperty(sl) && hs(l, t, sl, void 0, a, m);
            for (x in a) m = a[x], b = e[x], !a.hasOwnProperty(x) || m === b || m === void 0 && b === void 0 || hs(l, t, x, m, a, b);
            return;
          }
      }
      for (var v in e) m = e[v], e.hasOwnProperty(v) && m != null && !a.hasOwnProperty(v) && Hl(l, t, v, null, a, m);
      for (_ in a) m = a[_], b = e[_], !a.hasOwnProperty(_) || m === b || m == null && b == null || Hl(l, t, _, m, a, b);
    }
    function g0(l) {
      switch (l) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return true;
        default:
          return false;
      }
    }
    function mv() {
      if (typeof performance.getEntriesByType == "function") {
        for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
          var u = e[a], n = u.transferSize, i = u.initiatorType, f = u.duration;
          if (n && f && g0(i)) {
            for (i = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
              var o = e[a], y = o.startTime;
              if (y > f) break;
              var x = o.transferSize, _ = o.initiatorType;
              x && g0(_) && (o = o.responseEnd, i += x * (o < f ? 1 : (f - y) / (o - y)));
            }
            if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
          }
        }
        if (0 < l) return t / l / 1e6;
      }
      return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
    }
    var ms = null, vs = null;
    function _n(l) {
      return l.nodeType === 9 ? l : l.ownerDocument;
    }
    function S0(l) {
      switch (l) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function b0(l, t) {
      if (l === 0) switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
      return l === 1 && t === "foreignObject" ? 0 : l;
    }
    function x0(l, t, e, a) {
      return e = _n(e).createElement(l), e[vt] = a, e[Bt] = t, xt(e, l, t), ot(e), e;
    }
    function ys(l, t) {
      return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    var gs = null;
    function vv() {
      var l = window.event;
      return l && l.type === "popstate" ? l === gs ? false : (gs = l, true) : (gs = null, false);
    }
    var Ss = typeof setTimeout == "function" ? setTimeout : void 0, yv = typeof clearTimeout == "function" ? clearTimeout : void 0, T0 = typeof Promise == "function" ? Promise : void 0, E0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ss, gv = typeof queueMicrotask == "function" ? queueMicrotask : typeof T0 < "u" ? function(l) {
      return T0.resolve(null).then(l).catch(Sv);
    } : Ss;
    function Sv(l) {
      setTimeout(function() {
        throw l;
      });
    }
    function ra(l) {
      return l === "head";
    }
    function O0(l, t) {
      var e = t, a = 0;
      do {
        var u = e.nextSibling;
        if (l.removeChild(e), u && u.nodeType === 8) if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), Bu(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&") a++;
        else if (e === "html") Ms(l.ownerDocument.documentElement);
        else if (e === "head") {
          e = l.ownerDocument.head, Ms(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[Xu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else e === "body" && Ms(l.ownerDocument.body);
        e = u;
      } while (e);
      Bu(t);
    }
    function _0(l, t) {
      var e = l;
      l = 0;
      do {
        var a = e.nextSibling;
        if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8) if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
        e = a;
      } while (e);
    }
    function z0(l, t, e) {
      if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
        if (t = l.getClientRects(), t.length === 1) var a = 1;
        else for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
        a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
      }
    }
    function M0(l, t) {
      l = l.style, t = t.style;
      var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
      l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
    }
    function bv(l, t, e) {
      return e = e.ownerDocument.defaultView, { rect: l, abs: t.position === "absolute" || t.position === "fixed", clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px", view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth };
    }
    function bs(l) {
      var t = l.getBoundingClientRect(), e = getComputedStyle(l);
      return bv(t, e, l);
    }
    function xv(l) {
      return l.documentElement.clientHeight;
    }
    function Tv(l) {
      this.addEventListener("load", l), this.addEventListener("error", l);
    }
    function Ev(l, t, e, a, u, n, i, f, o) {
      var y = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var x = y.startViewTransition({ update: function() {
          var m = y.defaultView, b = m.navigation && m.navigation.transition, j = y.fonts.status;
          a();
          var V = [];
          if (j === "loaded" && (xv(y), y.fonts.status === "loading" && V.push(y.fonts.ready)), j = V.length, l !== null) for (var sl = l.suspenseyImages, v = 0, d = 0; d < sl.length; d++) {
            var S = sl[d];
            if (!S.complete) {
              var O = S.getBoundingClientRect();
              if (0 < O.bottom && 0 < O.right && O.top < m.innerHeight && O.left < m.innerWidth) {
                if (v += J0(S), v > Ii) {
                  V.length = j;
                  break;
                }
                S = new Promise(Tv.bind(S)), V.push(S);
              }
            }
          }
          if (0 < V.length) return m = Promise.race([Promise.all(V), new Promise(function(G) {
            return setTimeout(G, 500);
          })]).then(u, u), (b ? Promise.allSettled([b.finished, m]) : m).then(n, n);
          if (u(), b) return b.finished.then(n, n);
          n();
        }, types: e });
        y.__reactViewTransition = x;
        var _ = [];
        return x.ready.then(function() {
          for (var m = y.documentElement.getAnimations({ subtree: true }), b = 0; b < m.length; b++) {
            var j = m[b], V = j.effect, sl = V.pseudoElement;
            if (sl != null && sl.startsWith("::view-transition")) {
              _.push(j), j = V.getKeyframes();
              for (var v = sl = void 0, d = true, S = 0; S < j.length; S++) {
                var O = j[S], G = O.width;
                if (sl === void 0) sl = G;
                else if (sl !== G) {
                  d = false;
                  break;
                }
                if (G = O.height, v === void 0) v = G;
                else if (v !== G) {
                  d = false;
                  break;
                }
                delete O.width, delete O.height, O.transform === "none" && delete O.transform;
              }
              d && sl !== void 0 && v !== void 0 && (V.setKeyframes(j), d = getComputedStyle(V.target, V.pseudoElement), d.width !== sl || d.height !== v) && (d = j[0], d.width = sl, d.height = v, d = j[j.length - 1], d.width = sl, d.height = v, V.setKeyframes(j));
            }
          }
          i();
        }, function(m) {
          y.__reactViewTransition === x && (y.__reactViewTransition = null);
          try {
            if (typeof m == "object" && m !== null) switch (m.name) {
              case "InvalidStateError":
                (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null);
            }
            m !== null && o(m);
          } finally {
            a(), u(), i();
          }
        }), x.finished.finally(function() {
          for (var m = 0; m < _.length; m++) _[m].cancel();
          y.__reactViewTransition === x && (y.__reactViewTransition = null), f();
        }), x;
      } catch {
        return a(), u(), i(), null;
      }
    }
    function Va(l, t) {
      this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
    }
    Va.prototype.animate = function(l, t) {
      return t = typeof t == "number" ? { duration: t } : k({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
    }, Va.prototype.getAnimations = function() {
      for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: true }), a = [], u = 0; u < e.length; u++) {
        var n = e[u].effect;
        n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
      }
      return a;
    }, Va.prototype.getComputedStyle = function() {
      return getComputedStyle(this._scope, this._selector);
    };
    function A0(l) {
      return { name: l, group: new Va("group", l), imagePair: new Va("image-pair", l), old: new Va("old", l), new: new Va("new", l) };
    }
    function kt(l) {
      this._fragmentFiber = l, this._observers = this._eventListeners = null;
    }
    kt.prototype.addEventListener = function(l, t, e) {
      var a = null, u = null;
      if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
        this._eventListeners === null && (this._eventListeners = []);
        var n = this._eventListeners;
        if (j0(n, l, t, e) === -1) {
          var i = this, f = t;
          e != null && typeof e != "boolean" && e.once === true && (f = function(o) {
            i.removeEventListener(l, t, e), typeof t == "function" ? t.call(this, o) : t.handleEvent(o);
          }), a !== null && (u = i.removeEventListener.bind(i, l, t, e), a.addEventListener("abort", u, { once: true }), u = a.removeEventListener.bind(a, "abort", u)), a = Cu(e), n.push({ type: l, listener: t, optionsOrUseCapture: e, attachedListener: f, cleanup: u }), g(this._fragmentFiber.child, false, Ov, l, f, a);
        }
        this._eventListeners = n;
      }
    };
    function Ov(l, t, e, a) {
      return Q(l).addEventListener(t, e, a), false;
    }
    kt.prototype.removeEventListener = function(l, t, e) {
      var a = this._eventListeners;
      if (a !== null && (t = j0(a, l, t, e), t !== -1)) {
        var u = a[t];
        e = u.attachedListener;
        var n = u.cleanup;
        u = Cu(u.optionsOrUseCapture), g(this._fragmentFiber.child, false, _v, l, e, u), a.splice(t, 1), n !== null && n();
      }
    };
    function _v(l, t, e, a) {
      return Q(l).removeEventListener(t, e, a), false;
    }
    function Cu(l) {
      return l != null && typeof l != "boolean" && (l.once === true || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
    }
    function N0(l) {
      return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
    }
    function j0(l, t, e, a) {
      if (l.length === 0) return -1;
      a = N0(a);
      for (var u = 0; u < l.length; u++) {
        var n = l[u];
        if (n.type === t && n.listener === e && N0(n.optionsOrUseCapture) === a) return u;
      }
      return -1;
    }
    kt.prototype.dispatchEvent = function(l) {
      var t = E(this._fragmentFiber);
      if (t === null) return true;
      t = Q(t);
      var e = this._eventListeners;
      if (e !== null && 0 < e.length || !l.bubbles) {
        var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
        if (e) for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(n.type, n.attachedListener, Cu(n.optionsOrUseCapture));
        }
        if (t.appendChild(a), l = a.dispatchEvent(l), e) for (u = 0; u < e.length; u++) n = e[u], a.removeEventListener(n.type, n.attachedListener, Cu(n.optionsOrUseCapture));
        return t.removeChild(a), l;
      }
      return t.dispatchEvent(l);
    }, kt.prototype.focus = function(l) {
      g(this._fragmentFiber.child, true, C0, l, void 0, void 0);
    };
    function C0(l, t) {
      return l.tag === 6 ? false : (l = Q(l), Bv(l, t));
    }
    kt.prototype.focusLast = function(l) {
      var t = [];
      g(this._fragmentFiber.child, true, xs, t, void 0, void 0);
      for (var e = t.length - 1; 0 <= e && !C0(t[e], l); e--) ;
    };
    function xs(l, t) {
      return t.push(l), false;
    }
    kt.prototype.blur = function() {
      var l = E(this._fragmentFiber);
      l !== null && (l = Q(l), l = _n(l).activeElement, l !== null && g(this._fragmentFiber.child, false, zv, l, void 0, void 0));
    };
    function zv(l, t) {
      return l.tag === 6 ? false : (l = Q(l), l === t || l.contains(t) ? (t.blur(), true) : false);
    }
    kt.prototype.observeUsing = function(l) {
      this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), g(this._fragmentFiber.child, false, Mv, l, void 0, void 0);
    };
    function Mv(l, t) {
      return l.tag === 6 || (l = Q(l), t.observe(l)), false;
    }
    kt.prototype.unobserveUsing = function(l) {
      var t = this._observers;
      if (t !== null && t.has(l)) {
        t.delete(l), g(this._fragmentFiber.child, false, Av, l, void 0, void 0);
        for (var e = t = 0; e < ve.length; e++) {
          var a = ve[e];
          a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : ve[t++] = a;
        }
        ve.length = t;
      }
    };
    function Av(l, t) {
      return l.tag === 6 || (l = Q(l), t.unobserve(l)), false;
    }
    var ve = [], Ts = false;
    function Nv(l, t, e) {
      ve.push({ fragmentInstance: l, observer: t, instance: e }), Ts || (Ts = true, Yv(function() {
        Ts = false;
        var a = ve;
        ve = [];
        for (var u = 0; u < a.length; u++) {
          var n = a[u];
          n.observer.unobserve(n.instance);
        }
      }));
    }
    kt.prototype.getClientRects = function() {
      var l = [];
      return g(this._fragmentFiber.child, false, jv, l, void 0, void 0), l;
    };
    function jv(l, t) {
      if (l.tag === 6) {
        l = l.stateNode;
        var e = l.ownerDocument.createRange();
        e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
      } else l = Q(l), t.push.apply(t, l.getClientRects());
      return false;
    }
    kt.prototype.getRootNode = function(l) {
      var t = E(this._fragmentFiber);
      return t === null ? this : Q(t).getRootNode(l);
    }, kt.prototype.compareDocumentPosition = function(l) {
      var t = E(this._fragmentFiber);
      if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var e = [];
      g(this._fragmentFiber.child, false, xs, e, void 0, void 0);
      var a = Q(t);
      if (e.length === 0) {
        if (e = a, W(this._fragmentFiber)) {
          l: {
            for (t = this._fragmentFiber.return; t !== null; ) {
              if (t.tag === 4) {
                t = t.stateNode.containerInfo;
                break l;
              }
              if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
              t = t.return;
            }
            t = null;
          }
          t != null && (e = t);
        }
        t = this._fragmentFiber;
        var u = a = e.compareDocumentPosition(l);
        return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = D(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = Q(e).compareDocumentPosition(l), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      }
      t = Q(e[0]), u = Q(e[e.length - 1]);
      var n = W(this._fragmentFiber) ? t.parentElement : a;
      if (n == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
      var i = t.compareDocumentPosition(l), f = u.compareDocumentPosition(l), o = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return f = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || o || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Cv(t, this._fragmentFiber, e[0], e[e.length - 1], l) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    };
    function Cv(l, t, e, a, u) {
      var n = Ea(u);
      if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (e = !!n) l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = true;
              break l;
            }
            n = n.return;
          }
          e = false;
        }
        return e;
      }
      if (l & Node.DOCUMENT_POSITION_CONTAINS) {
        if (n === null) return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
        l: {
          for (n = t, t = E(t); n !== null; ) {
            if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
              n = true;
              break l;
            }
            n = n.return;
          }
          n = false;
        }
        return n;
      }
      return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = bl(e, n, ut), t === null ? t = false : (g(t, true, X, n, e), n = nl, nl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = bl(a, n, ut), t === null ? t = false : (g(t, true, I, n, a), n = nl, Bl = nl = null, t = n !== null)), t) : false;
    }
    function D0(l, t) {
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(window.scrollX + l.left, t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight);
    }
    kt.prototype.scrollIntoView = function(l) {
      if (typeof l == "object") throw Error(h(566));
      var t = [];
      g(this._fragmentFiber.child, false, xs, t, void 0, void 0);
      var e = l !== false;
      if (t.length === 0) {
        var a = D(this._fragmentFiber);
        if (a = e ? a[1] || a[0] || E(this._fragmentFiber) : a[0] || a[1], a === null) return;
        if (a.tag === 6) {
          l = Q(a), D0(l, e);
          return;
        }
        if (a = Q(a), a.nodeType !== 9) {
          if (a.nodeType === 11) {
            e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
            return;
          }
          a.scrollIntoView(l);
        }
      }
      for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
        var u = t[a];
        u.tag === 6 ? (u = Q(u), D0(u, e)) : Q(u).scrollIntoView(l), a += e ? -1 : 1;
      }
    };
    function Dv(l, t) {
      return l = Q(l), H0(l, t), false;
    }
    function H0(l, t) {
      l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
    }
    function p0(l, t) {
      var e = t._eventListeners;
      if (e !== null) for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(u.type, u.attachedListener, Cu(u.optionsOrUseCapture));
      }
      l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
        for (var i = 0, f = 0; f < ve.length; f++) {
          var o = ve[f];
          (o.fragmentInstance !== t || o.observer !== n || o.instance !== l) && (ve[i++] = o);
        }
        ve.length = i, n.observe(l);
      }), H0(l, t));
    }
    function Hv(l, t) {
      var e = t._eventListeners;
      if (e !== null) for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(u.type, u.attachedListener, Cu(u.optionsOrUseCapture));
      }
      l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
        typeof n.rootMargin == "string" ? Nv(t, n, l) : n.unobserve(l);
      }), l.reactFragments != null && l.reactFragments.delete(t));
    }
    function Es(l) {
      var t = l.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var e = t;
        switch (t = t.nextSibling, e.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Es(e), Qn(e);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (e.rel.toLowerCase() === "stylesheet") continue;
        }
        l.removeChild(e);
      }
    }
    function pv(l, t, e, a) {
      for (; l.nodeType === 1; ) {
        var u = e;
        if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden")) break;
        } else if (a) {
          if (!l[Xu]) switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence")) break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title)) break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop")) break;
              return l;
            default:
              return l;
          }
        } else if (t === "input" && l.type === "hidden") {
          var n = u.name == null ? null : "" + u.name;
          if (u.type === "hidden" && l.getAttribute("name") === n) return l;
        } else return l;
        if (l = ne(l.nextSibling), l === null) break;
      }
      return null;
    }
    function Uv(l, t, e) {
      if (t === "") return null;
      for (; l.nodeType !== 3; ) if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = ne(l.nextSibling), l === null)) return null;
      return l;
    }
    function U0(l, t) {
      for (; l.nodeType !== 8; ) if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = ne(l.nextSibling), l === null)) return null;
      return l;
    }
    function Os(l) {
      return l.data === "$?" || l.data === "$~";
    }
    function _s(l) {
      return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
    }
    function Rv(l, t) {
      var e = l.ownerDocument;
      if (l.data === "$~") l._reactRetry = t;
      else if (l.data !== "$?" || e.readyState !== "loading") t();
      else {
        var a = function() {
          t(), e.removeEventListener("DOMContentLoaded", a);
        };
        e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
      }
    }
    function ne(l) {
      for (; l != null; l = l.nextSibling) {
        var t = l.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
          if (t === "/$" || t === "/&") return null;
        }
      }
      return l;
    }
    var zs = null;
    function R0(l) {
      l = l.nextSibling;
      for (var t = 0; l; ) {
        if (l.nodeType === 8) {
          var e = l.data;
          if (e === "/$" || e === "/&") {
            if (t === 0) return ne(l.nextSibling);
            t--;
          } else e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
        }
        l = l.nextSibling;
      }
      return null;
    }
    function B0(l) {
      l = l.previousSibling;
      for (var t = 0; l; ) {
        if (l.nodeType === 8) {
          var e = l.data;
          if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
            if (t === 0) return l;
            t--;
          } else e !== "/$" && e !== "/&" || t++;
        }
        l = l.previousSibling;
      }
      return null;
    }
    function Bv(l, t) {
      function e() {
        a = true;
      }
      if (l.ownerDocument.activeElement === l) return true;
      var a = false;
      try {
        l.ownerDocument.addEventListener("focus", e, true), (l.focus || HTMLElement.prototype.focus).call(l, t);
      } finally {
        l.ownerDocument.removeEventListener("focus", e, true);
      }
      return a;
    }
    function Yv(l) {
      E0(function() {
        E0(function(t) {
          return l(t);
        });
      });
    }
    function Y0(l, t, e) {
      switch (t = _n(e), l) {
        case "html":
          if (l = t.documentElement, !l) throw Error(h(452));
          return l;
        case "head":
          if (l = t.head, !l) throw Error(h(453));
          return l;
        case "body":
          if (l = t.body, !l) throw Error(h(454));
          return l;
        default:
          throw Error(h(451));
      }
    }
    function q0(l, t, e) {
      for (var a in e) {
        var u = e[a];
        e.hasOwnProperty(a) && u != null && Hl(l, t, a, null, rv, u);
      }
      e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Se && (l.onclick = null), Qn(l);
    }
    function Ms(l) {
      for (var t = l.attributes; t.length; ) l.removeAttributeNode(t[0]);
      Qn(l);
    }
    var ie = /* @__PURE__ */ new Map(), G0 = /* @__PURE__ */ new Set();
    function zn(l) {
      if (typeof l.getRootNode == "function") {
        var t = l.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) return t;
      }
      return l.nodeType === 9 ? l : l.ownerDocument;
    }
    var Ze = el.d;
    el.d = { f: qv, r: Gv, D: Qv, C: Xv, L: Lv, m: Vv, X: wv, S: Zv, M: Kv };
    function qv() {
      var l = Ze.f(), t = Vi();
      return l || t;
    }
    function Gv(l) {
      var t = Wa(l);
      t !== null && t.tag === 5 && t.type === "form" ? Xd(t) : Ze.r(l);
    }
    var Du = typeof document > "u" ? null : document;
    function Q0(l, t, e) {
      var a = Du;
      if (a && typeof t == "string" && t) {
        var u = It(t);
        u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), G0.has(u) || (G0.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), xt(t, "link", l), ot(t), a.head.appendChild(t)));
      }
    }
    function Qv(l) {
      Ze.D(l), Q0("dns-prefetch", l, null);
    }
    function Xv(l, t) {
      Ze.C(l, t), Q0("preconnect", l, t);
    }
    function Lv(l, t, e) {
      Ze.L(l, t, e);
      var a = Du;
      if (a && l && t) {
        var u = 'link[rel="preload"][as="' + It(t) + '"]';
        t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + It(e.imageSrcSet) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + It(e.imageSizes) + '"]')) : u += '[href="' + It(l) + '"]';
        var n = u;
        switch (t) {
          case "style":
            n = Hu(l);
            break;
          case "script":
            n = pu(l);
        }
        if (!(ie.has(n) || (l = k({ rel: "preload", href: t === "image" && e && e.imageSrcSet ? void 0 : l, as: t }, e), ie.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(Mn(n)) || t === "script" && a.querySelector(An(n))))) {
          var i = a.createElement("link");
          xt(i, "link", l), t === "style" && (i[Gn] = true, i.onload = i.onerror = function() {
            Is(i);
          }), ot(i), a.head.appendChild(i);
        }
      }
    }
    function Vv(l, t) {
      Ze.m(l, t);
      var e = Du;
      if (e && l) {
        var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + It(a) + '"][href="' + It(l) + '"]', n = u;
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            n = pu(l);
        }
        if (!ie.has(n) && (l = k({ rel: "modulepreload", href: l }, t), ie.set(n, l), e.querySelector(u) === null)) {
          switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (e.querySelector(An(n))) return;
          }
          a = e.createElement("link"), xt(a, "link", l), ot(a), e.head.appendChild(a);
        }
      }
    }
    function Zv(l, t, e) {
      Ze.S(l, t, e);
      var a = Du;
      if (a && l) {
        var u = ka(a).hoistableStyles, n = Hu(l);
        t = t || "default";
        var i = u.get(n);
        if (!i) {
          var f = { loading: 0, preload: null };
          if (i = a.querySelector(Mn(n))) f.loading = 5;
          else {
            l = k({ rel: "stylesheet", href: l, "data-precedence": t }, e), (e = ie.get(n)) && As(l, e);
            var o = i = a.createElement("link");
            ot(o), xt(o, "link", l), o._p = new Promise(function(y, x) {
              o.onload = y, o.onerror = x;
            }), o.addEventListener("load", function() {
              f.loading |= 1;
            }), o.addEventListener("error", function() {
              f.loading |= 2;
            }), f.loading |= 4, ki(i, t, a);
          }
          i = { type: "stylesheet", instance: i, count: 1, state: f }, u.set(n, i);
        }
      }
    }
    function wv(l, t) {
      Ze.X(l, t);
      var e = Du;
      if (e && l) {
        var a = ka(e).hoistableScripts, u = pu(l), n = a.get(u);
        n || (n = e.querySelector(An(u)), n || (l = k({ src: l, async: true }, t), (t = ie.get(u)) && Ns(l, t), n = e.createElement("script"), ot(n), xt(n, "link", l), e.head.appendChild(n)), n = { type: "script", instance: n, count: 1, state: null }, a.set(u, n));
      }
    }
    function Kv(l, t) {
      Ze.M(l, t);
      var e = Du;
      if (e && l) {
        var a = ka(e).hoistableScripts, u = pu(l), n = a.get(u);
        n || (n = e.querySelector(An(u)), n || (l = k({ src: l, async: true, type: "module" }, t), (t = ie.get(u)) && Ns(l, t), n = e.createElement("script"), ot(n), xt(n, "link", l), e.head.appendChild(n)), n = { type: "script", instance: n, count: 1, state: null }, a.set(u, n));
      }
    }
    function X0(l, t, e, a) {
      var u = (u = st.current) ? zn(u) : null;
      if (!u) throw Error(h(446));
      switch (l) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof e.precedence == "string" && typeof e.href == "string" ? (e = Hu(e.href), t = ka(u).hoistableStyles, a = t.get(e), a || (a = { type: "style", instance: null, count: 0, state: null }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
            l = Hu(e.href);
            var n = ka(u).hoistableStyles, i = n.get(l);
            if (i || (u = u.ownerDocument || u, i = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, n.set(l, i), (n = u.querySelector(Mn(l))) ? n._p || (i.instance = n, i.state.loading = 5) : (n = ie.get(l), n || (n = { rel: "preload", as: "style", href: e.href, crossOrigin: e.crossOrigin, integrity: e.integrity, media: e.media, hrefLang: e.hrefLang, referrerPolicy: e.referrerPolicy }, ie.set(l, n)), Jv(u, l, n, i.state))), t && a === null) throw Error(h(528, ""));
            return i;
          }
          if (t && a !== null) throw Error(h(529, ""));
          return null;
        case "script":
          return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = pu(e), t = ka(u).hoistableScripts, a = t.get(e), a || (a = { type: "script", instance: null, count: 0, state: null }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(h(444, l));
      }
    }
    function Hu(l) {
      return 'href="' + It(l) + '"';
    }
    function Mn(l) {
      return 'link[rel="stylesheet"][' + l + "]";
    }
    function L0(l) {
      return k({}, l, { "data-precedence": l.precedence, precedence: null });
    }
    function Jv(l, t, e, a) {
      if (t = l.querySelector('link[rel="preload"][as="style"][' + t + "]")) {
        if (t[Gn] !== true) {
          a.loading = 1;
          return;
        }
      } else t = l.createElement("link"), t[Gn] = true, t.onload = t.onerror = Is.bind(null, t), xt(t, "link", e), ot(t), l.head.appendChild(t);
      a.preload = t, t.addEventListener("load", function() {
        return a.loading |= 1;
      }), t.addEventListener("error", function() {
        return a.loading |= 2;
      });
    }
    function pu(l) {
      return '[src="' + It(l) + '"]';
    }
    function An(l) {
      return "script[async]" + l;
    }
    function V0(l, t, e) {
      if (t.count++, t.instance === null) switch (t.type) {
        case "style":
          var a = l.querySelector('style[data-href~="' + It(e.href) + '"]');
          if (a) return t.instance = a, ot(a), a;
          var u = k({}, e, { "data-href": e.href, "data-precedence": e.precedence, href: null, precedence: null });
          return a = (l.ownerDocument || l).createElement("style"), ot(a), xt(a, "style", u), ki(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = Hu(e.href);
          var n = l.querySelector(Mn(u));
          if (n) return t.state.loading |= 4, t.instance = n, ot(n), n;
          a = L0(e), (u = ie.get(u)) && As(a, u), n = (l.ownerDocument || l).createElement("link"), ot(n);
          var i = n;
          return i._p = new Promise(function(f, o) {
            i.onload = f, i.onerror = o;
          }), xt(n, "link", a), t.state.loading |= 4, ki(n, e.precedence, l), t.instance = n;
        case "script":
          return n = pu(e.src), (u = l.querySelector(An(n))) ? (t.instance = u, ot(u), u) : (a = e, (u = ie.get(n)) && (a = k({}, e), Ns(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), ot(u), xt(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(h(443, t.type));
      }
      else t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ki(a, e.precedence, l));
      return t.instance;
    }
    function ki(l, t, e) {
      for (var a = e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
        var f = a[i];
        if (f.dataset.precedence === t) n = f;
        else if (n !== u) break;
      }
      n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
    }
    function As(l, t) {
      l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
    }
    function Ns(l, t) {
      l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
    }
    var Fi = null;
    function Z0(l, t, e) {
      if (Fi === null) {
        var a = /* @__PURE__ */ new Map(), u = Fi = /* @__PURE__ */ new Map();
        u.set(e, a);
      } else u = Fi, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
      if (a.has(l)) return a;
      for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
        var n = e[u];
        if (!(n[Xu] || n[vt] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
          var i = n.getAttribute(t) || "";
          i = l + i;
          var f = a.get(i);
          f ? f.push(n) : a.set(i, [n]);
        }
      }
      return a;
    }
    function js(l, t, e) {
      l = l.ownerDocument || l, l.head.insertBefore(e, t === "title" ? l.querySelector("head > title") : null);
    }
    function $v(l, t, e) {
      if (e === 1 || t.itemProp != null) return false;
      switch (l) {
        case "meta":
        case "title":
          return true;
        case "style":
          if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
          return true;
        case "link":
          if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
          switch (t.rel) {
            case "stylesheet":
              return l = t.disabled, typeof t.precedence == "string" && l == null;
            default:
              return true;
          }
        case "script":
          if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return true;
      }
      return false;
    }
    function w0(l, t) {
      return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
    }
    function K0(l) {
      return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
    }
    function J0(l) {
      return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
    }
    function $0(l, t) {
      typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += J0(t), l.suspenseyImages.push(t)), l = Fv.bind(l), t.decode().then(l, l));
    }
    function Wv(l, t, e, a) {
      if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== false) && (e.state.loading & 4) === 0) {
        if (e.instance === null) {
          var u = Hu(a.href), n = t.querySelector(Mn(u));
          if (n) {
            t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Nn.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, ot(n);
            return;
          }
          n = t.ownerDocument || t, a = L0(a), (u = ie.get(u)) && As(a, u), n = n.createElement("link"), ot(n);
          var i = n;
          i._p = new Promise(function(f, o) {
            i.onload = f, i.onerror = o;
          }), xt(n, "link", a), e.instance = n;
        }
        l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = Nn.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
      }
    }
    var Ii = 0;
    function kv(l, t) {
      return l.stylesheets && l.count === 0 && lf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
        var a = setTimeout(function() {
          if (l.stylesheets && lf(l, l.stylesheets), l.unsuspend) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        }, 6e4 + t);
        0 < l.imgBytes && Ii === 0 && (Ii = 62500 * mv());
        var u = setTimeout(function() {
          if (l.waitingForImages = false, l.count === 0 && (l.stylesheets && lf(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        }, (l.imgBytes > Ii ? 50 : 800) + t);
        return l.unsuspend = e, function() {
          l.unsuspend = null, clearTimeout(a), clearTimeout(u);
        };
      } : null;
    }
    function W0(l) {
      if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
        if (l.stylesheets) lf(l, l.stylesheets);
        else if (l.unsuspend) {
          var t = l.unsuspend;
          l.unsuspend = null, t();
        }
      }
    }
    function Nn() {
      this.count--, W0(this);
    }
    function Fv() {
      this.imgCount--, W0(this);
    }
    var Pi = null;
    function lf(l, t) {
      l.stylesheets = null, l.unsuspend !== null && (l.count++, Pi = /* @__PURE__ */ new Map(), t.forEach(Iv, l), Pi = null, Nn.call(l));
    }
    function Iv(l, t) {
      if (!(t.state.loading & 4)) {
        var e = Pi.get(l);
        if (e) var a = e.get(null);
        else {
          e = /* @__PURE__ */ new Map(), Pi.set(l, e);
          for (var u = l.querySelectorAll("link[data-precedence],style[data-precedence]"), n = 0; n < u.length; n++) {
            var i = u[n];
            (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
          }
          a && e.set(null, a);
        }
        u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = Nn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
      }
    }
    var Uu = { $$typeof: El, Provider: null, Consumer: null, _currentValue: Ft, _currentValue2: Ft, _threadCount: 0 };
    function Pv(l, t, e, a, u, n, i, f, o) {
      this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = se(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = se(0), this.hiddenUpdates = se(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function k0(l, t, e, a, u, n, i, f, o, y, x, _) {
      return l = new Pv(l, t, e, i, o, y, x, _, f), t = 1, n === true && (t |= 24), n = Yt(3, null, null, t), l.current = n, n.stateNode = l, t = Zf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = { element: a, isDehydrated: e, cache: t }, $f(n), l;
    }
    function F0(l) {
      return l ? (l = iu, l) : iu;
    }
    function I0(l, t, e, a, u, n) {
      u = F0(u), a.context === null ? a.context = u : a.pendingContext = u, a = la(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = ta(l, a, t), e !== null && (Xt(e, l, t), un(e, l, t));
    }
    function P0(l, t) {
      if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
        var e = l.retryLane;
        l.retryLane = e !== 0 && e < t ? e : t;
      }
    }
    function Cs(l, t) {
      P0(l, t), (l = l.alternate) && P0(l, t);
    }
    function lh(l) {
      if (l.tag === 13 || l.tag === 31) {
        var t = Ma(l, 67108864);
        t !== null && Xt(t, l, 67108864), Cs(l, 67108864);
      }
    }
    function th(l) {
      if (l.tag === 13 || l.tag === 31) {
        var t = Wt();
        t = of(t);
        var e = Ma(l, t);
        e !== null && Xt(e, l, t), Cs(l, t);
      }
    }
    var Ru = true;
    function ly(l, t, e, a) {
      var u = p.T;
      p.T = null;
      var n = el.p;
      try {
        el.p = 2, Ds(l, t, e, a);
      } finally {
        el.p = n, p.T = u;
      }
    }
    function ty(l, t, e, a) {
      var u = p.T;
      p.T = null;
      var n = el.p;
      try {
        el.p = 8, Ds(l, t, e, a);
      } finally {
        el.p = n, p.T = u;
      }
    }
    function Ds(l, t, e, a) {
      if (Ru) {
        var u = Hs(a);
        if (u === null) rs(l, t, a, tf, e), ah(l, a);
        else if (ay(u, l, t, e, a)) a.stopPropagation();
        else if (ah(l, a), t & 4 && -1 < ey.indexOf(l)) {
          for (; u !== null; ) {
            var n = Wa(u);
            if (n !== null) switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = vl(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - zt(i);
                      f.entanglements[1] |= o, i &= ~o;
                    }
                    Ne(n), (Nl & 6) === 0 && (Qi = At() + 500, Tn(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = Ma(n, 2), f !== null && Xt(f, n, 2), Vi(), Cs(n, 2);
            }
            if (n = Hs(a), n === null && rs(l, t, a, tf, e), n === u) break;
            u = n;
          }
          u !== null && a.stopPropagation();
        } else rs(l, t, a, null, e);
      }
    }
    function Hs(l) {
      return l = gf(l), ps(l);
    }
    var tf = null;
    function ps(l) {
      if (tf = null, l = Ea(l), l !== null) {
        var t = U(l);
        if (t === null) l = null;
        else {
          var e = t.tag;
          if (e === 13) {
            if (l = $(t), l !== null) return l;
            l = null;
          } else if (e === 31) {
            if (l = Y(t), l !== null) return l;
            l = null;
          } else if (e === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            l = null;
          } else t !== l && (l = null);
        }
      }
      return tf = l, null;
    }
    function eh(l) {
      switch (l) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (Ja()) {
            case xa:
              return 2;
            case Ot:
              return 8;
            case Nt:
            case Rn:
              return 32;
            case qu:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Us = false, ha = null, ma = null, va = null, jn = /* @__PURE__ */ new Map(), Cn = /* @__PURE__ */ new Map(), ya = [], ey = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function ah(l, t) {
      switch (l) {
        case "focusin":
        case "focusout":
          ha = null;
          break;
        case "dragenter":
        case "dragleave":
          ma = null;
          break;
        case "mouseover":
        case "mouseout":
          va = null;
          break;
        case "pointerover":
        case "pointerout":
          jn.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Cn.delete(t.pointerId);
      }
    }
    function Dn(l, t, e, a, u, n) {
      return l === null || l.nativeEvent !== n ? (l = { blockedOn: t, domEventName: e, eventSystemFlags: a, nativeEvent: n, targetContainers: [u] }, t !== null && (t = Wa(t), t !== null && lh(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
    }
    function ay(l, t, e, a, u) {
      switch (t) {
        case "focusin":
          return ha = Dn(ha, l, t, e, a, u), true;
        case "dragenter":
          return ma = Dn(ma, l, t, e, a, u), true;
        case "mouseover":
          return va = Dn(va, l, t, e, a, u), true;
        case "pointerover":
          var n = u.pointerId;
          return jn.set(n, Dn(jn.get(n) || null, l, t, e, a, u)), true;
        case "gotpointercapture":
          return n = u.pointerId, Cn.set(n, Dn(Cn.get(n) || null, l, t, e, a, u)), true;
      }
      return false;
    }
    function uh(l) {
      var t = Ea(l.target);
      if (t !== null) {
        var e = U(t);
        if (e !== null) {
          if (t = e.tag, t === 13) {
            if (t = $(e), t !== null) {
              l.blockedOn = t, Ws(l.priority, function() {
                th(e);
              });
              return;
            }
          } else if (t === 31) {
            if (t = Y(e), t !== null) {
              l.blockedOn = t, Ws(l.priority, function() {
                th(e);
              });
              return;
            }
          } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
            l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
            return;
          }
        }
      }
      l.blockedOn = null;
    }
    function ef(l) {
      if (l.blockedOn !== null) return false;
      for (var t = l.targetContainers; 0 < t.length; ) {
        var e = Hs(l.nativeEvent);
        if (e === null) {
          e = l.nativeEvent;
          var a = new e.constructor(e.type, e);
          yf = a, e.target.dispatchEvent(a), yf = null;
        } else return t = Wa(e), t !== null && lh(t), l.blockedOn = e, false;
        t.shift();
      }
      return true;
    }
    function nh(l, t, e) {
      ef(l) && e.delete(t);
    }
    function uy() {
      Us = false, ha !== null && ef(ha) && (ha = null), ma !== null && ef(ma) && (ma = null), va !== null && ef(va) && (va = null), jn.forEach(nh), Cn.forEach(nh);
    }
    function af(l, t) {
      l.blockedOn === t && (l.blockedOn = null, Us || (Us = true, T.unstable_scheduleCallback(T.unstable_NormalPriority, uy)));
    }
    var uf = null;
    function ih(l) {
      uf !== l && (uf = l, T.unstable_scheduleCallback(T.unstable_NormalPriority, function() {
        uf === l && (uf = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (ps(a || e) === null) continue;
            break;
          }
          var n = Wa(e);
          n !== null && (l.splice(t, 3), t -= 3, vc(n, { pending: true, data: u, method: e.method, action: a }, a, u));
        }
      }));
    }
    function Bu(l) {
      function t(o) {
        return af(o, l);
      }
      ha !== null && af(ha, l), ma !== null && af(ma, l), va !== null && af(va, l), jn.forEach(t), Cn.forEach(t);
      for (var e = 0; e < ya.length; e++) {
        var a = ya[e];
        a.blockedOn === l && (a.blockedOn = null);
      }
      for (; 0 < ya.length && (e = ya[0], e.blockedOn === null); ) uh(e), e.blockedOn === null && ya.shift();
      if (e = (l.ownerDocument || l).$$reactFormReplay, e != null) for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[Bt] || null;
        if (typeof n == "function") i || ih(e);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[Bt] || null) f = i.formAction;
            else if (ps(u) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), ih(e);
        }
      }
    }
    function fh() {
      function l(n) {
        n.canIntercept && n.info === "react-transition" && n.intercept({ handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        }, focusReset: "manual", scroll: "manual" });
      }
      function t() {
        u !== null && (u(), u = null), a || setTimeout(e, 20);
      }
      function e() {
        if (!a && !navigation.transition) {
          var n = navigation.currentEntry;
          n && n.url != null && navigation.navigate(n.url, { state: n.getState(), info: "react-transition", history: "replace" });
        }
      }
      if (typeof navigation == "object") {
        var a = false, u = null;
        return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
          a = true, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
        };
      }
    }
    function Rs(l) {
      this._internalRoot = l;
    }
    nf.prototype.render = Rs.prototype.render = function(l) {
      var t = this._internalRoot;
      if (t === null) throw Error(h(409));
      var e = t.current, a = Wt();
      I0(e, a, l, t, null, null);
    }, nf.prototype.unmount = Rs.prototype.unmount = function() {
      var l = this._internalRoot;
      if (l !== null) {
        this._internalRoot = null;
        var t = l.containerInfo;
        I0(l.current, 2, null, l, null, null), Vi(), t[$a] = null;
      }
    };
    function nf(l) {
      this._internalRoot = l;
    }
    nf.prototype.unstable_scheduleHydration = function(l) {
      if (l) {
        var t = $s();
        l = { blockedOn: null, target: l, priority: t };
        for (var e = 0; e < ya.length && t !== 0 && t < ya[e].priority; e++) ;
        ya.splice(e, 0, l), e === 0 && uh(l);
      }
    };
    var ch = R.version;
    if (ch !== "19.3.1") throw Error(h(527, ch, "19.3.1"));
    el.findDOMNode = function(l) {
      var t = l._reactInternals;
      if (t === void 0) throw typeof l.render == "function" ? Error(h(188)) : (l = Object.keys(l).join(","), Error(h(268, l)));
      return l = L(t), l = l !== null ? A(l) : null, l = l === null ? null : l.stateNode, l;
    };
    var ny = { bundleType: 0, version: "19.3.1", rendererPackageName: "react-dom", currentDispatcherRef: p, reconcilerVersion: "19.3.1" };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
      var ff = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!ff.isDisabled && ff.supportsFiber) try {
        Ta = ff.inject(ny), _t = ff;
      } catch {
      }
    }
    return pn.createRoot = function(l, t) {
      if (!B(l)) throw Error(h(299));
      var e = false, a = "", u = Fd, n = Id, i = Pd;
      return t != null && (t.unstable_strictMode === true && (e = true), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = k0(l, 1, false, null, null, e, a, null, u, n, i, fh), l[$a] = t.current, ds(l), new Rs(t);
    }, pn.hydrateRoot = function(l, t, e) {
      if (!B(l)) throw Error(h(299));
      var a = false, u = "", n = Fd, i = Id, f = Pd, o = null;
      return e != null && (e.unstable_strictMode === true && (a = true), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), t = k0(l, 1, true, t, e ?? null, a, u, o, n, i, f, fh), t.context = F0(null), e = t.current, a = Wt(), a = of(a), u = la(a), u.callback = null, ta(e, u, a), e = a, t.current.lanes = e, Qu(t, e), Ne(t), l[$a] = t.current, ds(l), new nf(t);
    }, pn.version = "19.3.1", pn;
  }
  var Sh;
  function vy() {
    if (Sh) return Ys.exports;
    Sh = 1;
    function T() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (R) {
        console.error(R);
      }
    }
    return T(), Ys.exports = my(), Ys.exports;
  }
  var yy = vy();
  var Tl = Vs();
  const gy = "";
  async function bh(T, R, K, h) {
    const B = new AbortController();
    let U = false;
    const $ = setTimeout(() => {
      U = true, B.abort();
    }, R === "/health" ? 5e3 : 15e3);
    try {
      const Y = { "X-Pythia-Key": gy, ...K === void 0 ? {} : { "Content-Type": "application/json" } }, H = await fetch(T + R, { ...K === void 0 ? {} : { method: "POST", body: JSON.stringify(K) }, headers: Y, signal: B.signal }), L = await H.json().catch(() => null);
      if (U || B.signal.aborted) throw new DOMException("Request aborted", "AbortError");
      if (!H.ok) {
        const A = L == null ? void 0 : L.detail, g = typeof A == "string" ? A : Array.isArray(A) ? A.map((E) => {
          var W;
          return `${((W = E.loc) == null ? void 0 : W.slice(1).join(" / ")) || "\u8F38\u5165"}\uFF1A${E.msg}`;
        }).join("\uFF1B") : A ? JSON.stringify(A) : `HTTP ${H.status}`;
        throw new Error(g);
      }
      return L;
    } catch (Y) {
      throw U ? new Error("\u672C\u6A5F\u670D\u52D9\u56DE\u61C9\u903E\u6642\uFF0C\u8ACB\u78BA\u8A8D\u670D\u52D9\u5DF2\u5C31\u7DD2\u5F8C\u91CD\u8A66\u3002") : Y;
    } finally {
      clearTimeout($);
    }
  }
  const Ls = (T) => T instanceof Error ? T.message : String(T);
  function Zs(T, R = 2) {
    const K = Math.max(2, Math.min(5, Math.floor(R))), h = [], B = [];
    let U = null, $ = null, Y = 0;
    const H = [], L = [], A = (E, W, D) => {
      const ol = Math.max(W, D - 30);
      let Q = -1;
      for (let X = D - 1; X >= ol; X--) if (E === "OB_UP" ? T[X].close < T[X].open : T[X].close > T[X].open) {
        Q = X;
        break;
      }
      if (Q < 0) return;
      const nl = T[Q];
      let Bl = null;
      for (let X = D + 1; X < T.length; X++) if (E === "OB_UP" ? T[X].low <= nl.high && T[X].high >= nl.low : T[X].high >= nl.low && T[X].low <= nl.high) {
        Bl = X;
        break;
      }
      B.push({ kind: E, start: Q, knownAt: D, low: nl.low, high: nl.high, mitigatedAt: Bl });
    };
    for (let E = 0; E < T.length; E++) {
      const W = E - K;
      if (W >= K) {
        const D = T.slice(W - K, W), ol = T.slice(W + 1, E + 1), Q = T[W], nl = D.every((X) => Q.high > X.high) && ol.every((X) => Q.high > X.high), Bl = D.every((X) => Q.low < X.low) && ol.every((X) => Q.low < X.low);
        if (nl) {
          const X = { index: W, price: Q.high };
          h.push({ index: W, knownAt: E, kind: "SH", level: Q.high });
          const I = H.at(-1);
          I && (h.push({ index: W, knownAt: E, kind: X.price > I.price ? "HH" : "LH", level: Q.high }), W - I.index <= 40 && Math.abs(X.price - I.price) / Math.max(I.price, X.price) <= 2e-3 && h.push({ index: E, knownAt: E, kind: "EQH", level: (X.price + I.price) / 2, from: I.index })), H.push(X), U = X;
        }
        if (Bl) {
          const X = { index: W, price: Q.low };
          h.push({ index: W, knownAt: E, kind: "SL", level: Q.low });
          const I = L.at(-1);
          I && (h.push({ index: W, knownAt: E, kind: X.price > I.price ? "HL" : "LL", level: Q.low }), W - I.index <= 40 && Math.abs(X.price - I.price) / Math.max(I.price, X.price) <= 2e-3 && h.push({ index: E, knownAt: E, kind: "EQL", level: (X.price + I.price) / 2, from: I.index })), L.push(X), $ = X;
        }
      }
      if (E >= 2) {
        if (T[E].low > T[E - 2].high) {
          let D = null;
          for (let ol = E + 1; ol < T.length; ol++) if (T[ol].low <= T[E - 2].high) {
            D = ol;
            break;
          }
          B.push({ kind: "FVG_UP", start: E - 2, knownAt: E, low: T[E - 2].high, high: T[E].low, mitigatedAt: D });
        }
        if (T[E].high < T[E - 2].low) {
          let D = null;
          for (let ol = E + 1; ol < T.length; ol++) if (T[ol].high >= T[E - 2].low) {
            D = ol;
            break;
          }
          B.push({ kind: "FVG_DOWN", start: E - 2, knownAt: E, low: T[E].high, high: T[E - 2].low, mitigatedAt: D });
        }
      }
      if (E !== 0) {
        if (U && T[E].high > U.price && T[E].close < U.price && h.push({ index: E, knownAt: E, kind: "SWEEP_HIGH", level: U.price }), $ && T[E].low < $.price && T[E].close > $.price && h.push({ index: E, knownAt: E, kind: "SWEEP_LOW", level: $.price }), U && T[E - 1].close <= U.price && T[E].close > U.price) {
          const D = Y < 0 ? "CHOCH_UP" : "BOS_UP";
          h.push({ index: E, knownAt: E, kind: D, level: U.price, from: U.index }), A("OB_UP", U.index, E), Y = 1, U = null;
        }
        if ($ && T[E - 1].close >= $.price && T[E].close < $.price) {
          const D = Y > 0 ? "CHOCH_DOWN" : "BOS_DOWN";
          h.push({ index: E, knownAt: E, kind: D, level: $.price, from: $.index }), A("OB_DOWN", $.index, E), Y = -1, $ = null;
        }
      }
    }
    const g = h.filter((E) => E.kind === "SWEEP_LOW");
    for (const E of h.filter((W) => W.kind === "BOS_UP" || W.kind === "CHOCH_UP")) {
      if (!g.some((D) => D.index <= E.index && E.index - D.index <= 10)) continue;
      const W = B.filter((D) => D.kind === "OB_UP" || D.kind === "FVG_UP").filter((D) => D.knownAt >= E.index && D.knownAt < E.index + 20);
      for (let D = E.index + 1; D < Math.min(T.length, E.index + 21); D++) {
        const ol = W.find((Q) => Q.knownAt < D && T.slice(Q.knownAt + 1, D).every((nl) => nl.close >= Q.low) && T[D].low <= Q.high && T[D].high >= Q.low && T[D].close >= Q.low);
        if (ol) {
          h.push({ index: D, knownAt: D, kind: "ENTRY_UP", level: ol.low, from: E.index });
          break;
        }
      }
    }
    return { events: h, zones: B };
  }
  function xh(T, R) {
    if (R < 34) return null;
    let K = T[0].close, h = K, B = 0, U = 0, $ = 0;
    for (let Y = 1; Y <= R; Y++) {
      K += 2 / 13 * (T[Y].close - K), h += 2 / 27 * (T[Y].close - h);
      const H = K - h;
      B += 2 / 10 * (H - B), U = $, $ = H - B;
    }
    return { prev: U, cur: $ };
  }
  function Sy(T, R, K, h) {
    var U, $;
    if (K === "macd") {
      const Y = xh(T, R);
      return Y != null && Y.prev <= 0 && Y.cur > 0;
    }
    if (K === "smc") return false;
    if (K === "ewma") {
      const Y = (U = T[R - 1]) == null ? void 0 : U.ewma_forecast_pct, H = ($ = T[R]) == null ? void 0 : $.ewma_forecast_pct;
      return Y != null && H != null && Y > h && H <= h;
    }
    if (K === "breakout") return R < 20 ? false : T[R].close > Math.max(...T.slice(R - 20, R).map((Y) => Y.high));
    if (R < 15) return false;
    const B = (Y) => {
      let H = 0, L = 0;
      for (let A = Y - 13; A <= Y; A++) {
        const g = T[A].close - T[A - 1].close;
        H += Math.max(0, g), L += Math.max(0, -g);
      }
      return L === 0 ? H === 0 ? 50 : 100 : 100 - 100 / (1 + H / L);
    };
    return B(R - 1) < h && B(R) >= h;
  }
  function by(T, R, K, h) {
    var U, $;
    if (K === "smc") return false;
    if (K === "macd") {
      const Y = xh(T, R);
      return Y != null && Y.prev >= 0 && Y.cur < 0;
    }
    if (K === "ewma") {
      const Y = (U = T[R - 1]) == null ? void 0 : U.ewma_forecast_pct, H = ($ = T[R]) == null ? void 0 : $.ewma_forecast_pct;
      return Y != null && H != null && Y < h && H >= h;
    }
    if (K === "breakdown") return R >= 20 && T[R].close < Math.min(...T.slice(R - 20, R).map((Y) => Y.low));
    if (K === "time" || R < 15) return false;
    const B = (Y) => {
      let H = 0, L = 0;
      for (let A = Y - 13; A <= Y; A++) {
        const g = T[A].close - T[A - 1].close;
        H += Math.max(0, g), L += Math.max(0, -g);
      }
      return L === 0 ? H === 0 ? 50 : 100 : 100 - 100 / (1 + H / L);
    };
    return B(R - 1) > h && B(R) <= h;
  }
  function xy(T, R, K, h, B, U, $, Y, H) {
    const L = [], A = $ === "smc" || Y === "smc" ? Zs(T, $ === "smc" ? R : 2) : null;
    let g = 0, E = 0;
    const W = (D, ol) => !!(A != null && A.events.some((Q) => Q.index === D && ol.includes(Q.kind)));
    for (let D = 2; D < T.length; D++) {
      const ol = $ === "smc" ? W(D - 1, ["ENTRY_UP"]) : Sy(T, D - 1, $, R);
      if (D < g || !ol) continue;
      let Q = -1;
      if (Y === "time") D + K < T.length && (Q = D + K);
      else for (let I = D; I < T.length - 1; I++) if (Y === "smc" ? W(I, ["BOS_DOWN", "CHOCH_DOWN"]) : by(T, I, Y, H)) {
        Q = I + 1;
        break;
      }
      if (Q < 0) {
        E = 1;
        break;
      }
      const nl = T[D].open * (1 + U / 1e4), Bl = T[Q].open * (1 - U / 1e4), X = Bl * (1 - h / 100 - B / 100) / (nl * (1 + h / 100)) - 1;
      L.push({ signal: T[D - 1].date, entry: T[D].date, exit: T[Q].date, buy: nl, sell: Bl, net: X, start: D, end: Q }), g = Q + 1;
    }
    return { trades: L, unfinished: E };
  }
  function Th(T, R) {
    const K = Math.max(R - T, Math.abs(R) * 0.01, 1), h = K * 3 / 5, B = 10 ** Math.floor(Math.log10(h)), U = h / B, $ = (U <= 1 ? 1 : U <= 2 ? 2 : U <= 5 ? 5 : 10) * B, Y = $ * 0.35;
    return { low: Math.floor((T - Y) / $) * $, high: Math.ceil((R + Y) / $) * $ };
  }
  function Ty({ api: T }) {
    var _t, ce, zt, Bn, Yn, qn;
    const [R, K] = Tl.useState("2330"), [h, B] = Tl.useState("2330.TW"), [U, $] = Tl.useState(["2330.TW"]), [Y, H] = Tl.useState([]), [L, A] = Tl.useState([]), [g, E] = Tl.useState(null), [W, D] = Tl.useState(""), [ol, Q] = Tl.useState(false), [nl, Bl] = Tl.useState(""), [X, I] = Tl.useState(""), [ut, bl] = Tl.useState(null), [k, Sl] = Tl.useState("ewma"), [Il, ft] = Tl.useState(40), [M, Wl] = Tl.useState("rsi"), [Ll, pl] = Tl.useState(70), [El, C] = Tl.useState(10), [Z, P] = Tl.useState(0.1425), [_l, zl] = Tl.useState(0.3), [ct, fe] = Tl.useState(5), [ll, r] = Tl.useState(null), [z, J] = Tl.useState(0), [q, il] = Tl.useState(false), [ml, Ol] = Tl.useState(400), [p, el] = Tl.useState(120), [Ft, Za] = Tl.useState(false), kl = Tl.useRef(null), pt = Tl.useRef(null), Kl = Tl.useRef(0), fl = Tl.useMemo(() => {
      const s = Y.length > 1 ? Y.flatMap((w) => w.data.candles.filter((N) => (!nl || N.date >= nl) && (!X || N.date <= X)).map((N) => N.date)) : ((g == null ? void 0 : g.candles) || []).filter((w) => (!nl || w.date >= nl) && (!X || w.date <= X)).map((w) => w.date);
      return [...new Set(s)].sort();
    }, [Y, g, nl, X]);
    Tl.useEffect(() => {
      let s = true;
      return Q(true), E(null), H([]), A([]), r(null), il(false), J(0), D(""), Promise.all(U.map(async (w) => {
        try {
          const N = await bh(T, `/risk-replay/${encodeURIComponent(w)}`);
          if (!Array.isArray(N.candles) || N.candles.length < 2) throw Error("\u6709\u6548\u65E5\u7DDA\u5C11\u65BC\u5169\u7B46");
          return { symbol: w, name: N.stock_name || "\u540D\u7A31\u672A\u63D0\u4F9B", data: N, error: "" };
        } catch (N) {
          return { symbol: w, name: "", data: null, error: Ls(N) };
        }
      })).then((w) => {
        var ql, Ml;
        if (!s) return;
        const N = w.filter((Vl) => {
          var Gl, Pl;
          return ((Pl = (Gl = Vl.data) == null ? void 0 : Gl.candles) == null ? void 0 : Pl.length) >= 2;
        });
        if (!N.length) throw Error(w.map((Vl) => `${Vl.symbol}\uFF1A${Vl.error}`).join("\uFF1B"));
        H(N), E(N[0].data), B(N[0].symbol), Bl(((ql = N[0].data.candles[0]) == null ? void 0 : ql.date) || ""), I(((Ml = N[0].data.candles[N[0].data.candles.length - 1]) == null ? void 0 : Ml.date) || ""), bl(null);
        const vl = w.filter((Vl) => {
          var Gl, Pl;
          return !((Pl = (Gl = Vl.data) == null ? void 0 : Gl.candles) != null && Pl.length) || Vl.data.candles.length < 2;
        });
        vl.length && D(`\u90E8\u5206\u80A1\u7968\u8F09\u5165\u5931\u6557\uFF1A${vl.map((Vl) => Vl.symbol).join("\u3001")}`);
      }).catch((w) => {
        s && D(Ls(w));
      }).finally(() => {
        s && Q(false);
      }), () => {
        s = false;
      };
    }, [T, U]), Tl.useEffect(() => {
      if (!q || !g) return;
      const s = fl.length, w = setInterval(() => J((N) => N >= s - 1 ? (il(false), N) : N + 1), ml);
      return () => clearInterval(w);
    }, [q, g, ml, nl, X, fl.length]);
    const Yl = ((g == null ? void 0 : g.candles) || []).filter((s) => (!nl || s.date >= nl) && (!X || s.date <= X)), Ut = ut ?? z, st = fl[Ut], Sa = st ? Yl.findIndex((s) => s.date > st) : -1, mt = L.length > 1 && st ? Sa < 0 ? Yl.length - 1 : Math.max(0, Sa - 1) : Ut, Lt = Yl.slice(Math.max(0, mt - p + 1), mt + 1), Et = Math.max(0, mt - p + 1), Rt = (ll == null ? void 0 : ll.trades.filter((s) => {
      var w;
      return !!st && ((w = Yl[s.end]) == null ? void 0 : w.date) <= st;
    })) || [], nt = !!ll && z >= fl.length - 1, Yu = Math.max(...Lt.map((s) => s.high), 0), ye = Math.min(...Lt.map((s) => s.low), Yu), wa = Th(ye, Yu), we = wa.high, Un = wa.low, ba = 0, tl = (s) => 25 + (we + ba - s) / (we - Un + 2 * ba) * 250, ge = 790 / 120, je = !!ll && (ll.strategy === "smc" || ll.exitStrategy === "smc"), Ka = Tl.useMemo(() => je ? Zs(Yl, ll.strategy === "smc" ? ll.threshold : 2) : { events: [], zones: [] }, [g, nl, X, je, ll == null ? void 0 : ll.strategy, ll == null ? void 0 : ll.threshold]), cf = Ka.events.filter((s) => s.knownAt <= mt && s.index >= Et && s.index <= mt), At = Ka.zones.filter((s) => s.knownAt <= mt && s.start <= mt && (s.mitigatedAt === null || s.mitigatedAt >= Et)).slice(-28), Ja = Ka.events.filter((s) => s.kind === "SH" && s.knownAt <= mt).at(-1), xa = Ka.events.filter((s) => s.kind === "SL" && s.knownAt <= mt).at(-1), Ot = Ja && xa && Ja.level > xa.level ? { high: Ja.level, low: xa.level, mid: (Ja.level + xa.level) / 2 } : null, Nt = (s) => 75 + (s - Et + 0.5) * ge, Rn = st, qu = L.length > 1 ? L.flatMap((s) => s.trades.filter((w) => !!Rn && w.exit <= Rn).map((w) => ({ ...w, stockSymbol: s.symbol, stockName: s.name }))) : Rt.map((s) => ({ ...s, stockSymbol: h, stockName: (g == null ? void 0 : g.stock_name) || h }));
    Tl.useEffect(() => {
      const s = pt.current;
      if (!s || q) return;
      const w = (N) => {
        if (N.ctrlKey || N.metaKey) {
          const Gl = N.deltaY || N.deltaX;
          if (!Gl) return;
          N.preventDefault(), Kl.current = 0, el((Pl) => Math.round(Math.max(30, Math.min(180, Pl * Math.exp(Gl * 1e-3))) / 10) * 10);
          return;
        }
        if (Math.abs(N.deltaX) <= Math.abs(N.deltaY) || Math.abs(N.deltaX) < 1) return;
        N.preventDefault();
        const vl = N.deltaMode === 1 ? 16 : N.deltaMode === 2 ? s.clientWidth : 1, ql = Math.max(18, s.clientWidth / p * 2.2);
        Kl.current += N.deltaX * vl / ql;
        const Ml = Math.trunc(Kl.current);
        if (!Ml) return;
        Kl.current -= Ml;
        const Vl = nt ? fl.length - 1 : z;
        bl((Gl) => Math.max(0, Math.min(Vl, (Gl ?? z) + Ml)));
      };
      return s.addEventListener("wheel", w, { passive: false }), () => s.removeEventListener("wheel", w);
    }, [q, nt, fl.length, z, ll, p]);
    const Gu = Yl.length >= 2 && nl <= X && Number.isFinite(Il) && Il > 0 && Il <= (k === "smc" ? 5 : k === "rsi" ? 100 : 200) && Number.isFinite(Ll) && Ll > 0 && Ll <= (M === "rsi" ? 100 : 200) && Number.isInteger(El) && El >= 1 && El <= 60 && [Z, _l].every((s) => Number.isFinite(s) && s >= 0 && s <= 5) && Number.isFinite(ct) && ct >= 0 && ct <= 500;
    async function sf(s) {
      s.preventDefault();
      const w = [...new Set(R.trim().split(/[\s,，、]+/).filter(Boolean))];
      if (!w.length) {
        D("\u8ACB\u8F38\u5165\u80A1\u7968\u4EE3\u865F\u6216\u4E2D\u6587\u540D\u7A31");
        return;
      }
      if (w.length > 10) {
        D("\u4E00\u6B21\u6700\u591A\u8F09\u5165 10 \u6A94\u80A1\u7968");
        return;
      }
      Za(true), D("");
      try {
        const N = await Promise.all(w.map(async (ql) => {
          const Ml = ql.toUpperCase();
          if (/^\d{4}(?:\.(?:TW|TWO))?$/.test(Ml)) return Ml.includes(".") ? Ml : `${Ml}.TW`;
          const Vl = await bh(T, `/stocks/search?q=${encodeURIComponent(ql)}`), Gl = Array.isArray(Vl.matches) ? Vl.matches : [];
          if (!Gl.length) throw Error(`\u672C\u6A5F\u80A1\u7968\u6E05\u55AE\u627E\u4E0D\u5230\u300C${ql}\u300D\uFF0C\u8ACB\u6539\u8F38\u5165\u4EE3\u865F\u6216\u8F03\u5B8C\u6574\u7684\u516C\u53F8\u540D\u7A31\u3002`);
          const Pl = Gl.filter((se) => se.name.toLocaleLowerCase() === ql.toLocaleLowerCase());
          if (Pl.length === 1) return Pl[0].symbol;
          if (Gl.length === 1) return Gl[0].symbol;
          throw Error(`\u300C${ql}\u300D\u7B26\u5408\u591A\u6A94\u80A1\u7968\uFF1A${Gl.slice(0, 6).map((se) => `${se.name}\uFF08${se.symbol}\uFF09`).join("\u3001")}\u3002\u8ACB\u8F38\u5165\u66F4\u5B8C\u6574\u540D\u7A31\u6216\u4EE3\u865F\u3002`);
        })), vl = [...new Set(N)];
        r(null), A([]), $(vl), B(vl[0]);
      } catch (N) {
        D(Ls(N));
      } finally {
        Za(false);
      }
    }
    function Ta() {
      if (!Gu || !g || !Y.length) return;
      const s = Y.map((N) => {
        const vl = N.data.candles.filter((ql) => (!nl || ql.date >= nl) && (!X || ql.date <= X));
        return { ...N, candles: vl, ...xy(vl, Il, El, Z, _l, ct, k, M, Ll) };
      });
      A(s);
      const w = s[0];
      r({ ...w, threshold: Il, holding: El, fee: Z, tax: _l, slip: ct, strategy: k, exitStrategy: M, exitThreshold: Ll }), J(0), bl(null), il(true);
    }
    return c.jsxs("main", { className: "replay-shell", children: [c.jsxs("header", { className: "replay-top", children: [c.jsxs("div", { className: "replay-brand", children: ["PYTHIA ", c.jsx("span", { children: " / BACKTEST STUDIO" })] }), c.jsx("span", { children: "\u672C\u6A5F\u6B77\u53F2\u7814\u7A76" })] }), c.jsxs("section", { className: "replay-intro", children: [c.jsxs("div", { children: [c.jsx("p", { children: "HYPOTHESIS FIRST" }), c.jsxs("h1", { children: ["\u8A2D\u5B9A\u4EA4\u6613\u898F\u5247\uFF0C", c.jsx("br", {}), c.jsx("em", { children: "\u56DE\u770B\u6B77\u53F2\u7D50\u679C\u3002" })] }), c.jsxs("div", { children: ["\u9078\u64C7\u8CC7\u6599\u671F\u9593\u8207\u4EA4\u6613\u898F\u5247\uFF0C", c.jsx("br", {}), "\u9010\u7B46\u6AA2\u67E5\u5B83\u5728\u6B77\u53F2\u8CC7\u6599\u4E2D\u7684\u8868\u73FE\u3002"] })] }), c.jsxs("form", { onSubmit: sf, children: [c.jsx("label", { htmlFor: "stock-input", children: "\u80A1\u7968\u4EE3\u865F\u6216\u4E2D\u6587\u540D\u7A31\uFF08\u591A\u6A94\u4EE5\u9017\u865F\u5206\u9694\uFF0C\u6700\u591A 10 \u6A94\uFF09" }), c.jsxs("div", { children: [c.jsx("input", { id: "stock-input", value: R, onChange: (s) => K(s.target.value), placeholder: "\u4F8B\u5982 2330, \u9D3B\u6D77, \u806F\u767C\u79D1" }), c.jsx("button", { type: "submit", disabled: Ft, children: Ft ? "\u67E5\u8A62\u4E2D\u2026" : "\u6309 Enter \u8F09\u5165" })] }), c.jsxs("small", { children: [Y.length ? `\u5DF2\u8F09\u5165\uFF1A${Y.map((s) => `${s.name}\uFF08${s.symbol}\uFF09`).join("\u3001")}` : `\u76EE\u524D\u6A19\u7684\uFF1A${(g == null ? void 0 : g.stock_name) || ""}\uFF08${h}\uFF09`, " \xB7 \u672C\u6A5F\u672A\u9084\u539F\u65E5\u7DDA \xB7 \u975E\u5373\u6642\u884C\u60C5"] })] })] }), c.jsxs("section", { className: "replay-workspace", children: [c.jsxs("div", { className: "replay-heading", children: [c.jsxs("div", { children: [c.jsx("span", { children: "\u7814\u7A76\u8A2D\u5B9A" }), c.jsx("h2", { children: "\u8A2D\u5B9A\u56DE\u6E2C\u689D\u4EF6" })] }), c.jsx("div", { className: "replay-status", children: "\u63A2\u7D22\u6027\u7814\u7A76" })] }), c.jsxs("div", { className: "bt-form", children: [c.jsxs("label", { children: ["\u958B\u59CB\u65E5\u671F", c.jsx("input", { "aria-label": "\u958B\u59CB\u65E5\u671F", type: "date", min: (_t = g == null ? void 0 : g.candles[0]) == null ? void 0 : _t.date, max: X || void 0, value: nl, onChange: (s) => {
      Bl(s.target.value), r(null), A([]), il(false), bl(null);
    } })] }), c.jsxs("label", { children: ["\u7D50\u675F\u65E5\u671F", c.jsx("input", { "aria-label": "\u7D50\u675F\u65E5\u671F", type: "date", min: nl || void 0, max: (ce = g == null ? void 0 : g.candles[g.candles.length - 1]) == null ? void 0 : ce.date, value: X, onChange: (s) => {
      I(s.target.value), r(null), A([]), il(false), bl(null);
    } })] }), c.jsxs("label", { className: "bt-wide", children: ["\u9032\u5834\u6307\u6A19", c.jsxs("select", { "aria-label": "\u9032\u5834\u6307\u6A19", value: k, onChange: (s) => {
      const w = s.target.value;
      Sl(w), ft(w === "rsi" ? 30 : w === "smc" ? 2 : 40);
    }, children: [c.jsx("option", { value: "ewma", children: "EWMA \u6CE2\u52D5\u4E0B\u964D" }), c.jsx("option", { value: "rsi", children: "14 \u65E5 RSI \u56DE\u5347" }), c.jsx("option", { value: "breakout", children: "20 \u65E5\u50F9\u683C\u7A81\u7834" }), c.jsx("option", { value: "macd", children: "MACD \u9EC3\u91D1\u4EA4\u53C9" }), c.jsx("option", { value: "smc", children: "SMC \u591A\u65B9\u56DE\u6E2C\u6D41\u7A0B" })] })] }), c.jsxs("div", { className: "bt-explain", children: [c.jsx("strong", { children: "\u9032\u5834\u898F\u5247 \xB7 \u4E0B\u4E00\u500B\u6709\u6548\u4EA4\u6613\u65E5\u958B\u76E4" }), c.jsxs("p", { children: [k === "ewma" ? "EWMA \u5E74\u5316\u6CE2\u52D5\u4F30\u8A08\u5F9E\u9580\u6ABB\u4EE5\u4E0A\u4E0B\u964D\u81F3\u9580\u6ABB\u4EE5\u4E0B\u3002" : k === "rsi" ? "14 \u65E5\u7C21\u55AE RSI \u5F9E\u9580\u6ABB\u4EE5\u4E0B\u56DE\u5347\u81F3\u9580\u6ABB\u4EE5\u4E0A\uFF1BRSI \u4EE5\u6700\u8FD1 14 \u65E5\u6F32\u8DCC\u5E45\u52A0\u7E3D\u8A08\u7B97\u3002" : k === "macd" ? "MACD\uFF0812\u300126 \u65E5\u6307\u6578\u52A0\u6B0A\uFF09\u7531\u4E0B\u5F80\u4E0A\u7A7F\u8D8A 9 \u65E5\u8A0A\u865F\u7DDA\u3002" : k === "smc" ? `\u5148\u7B49\u8CE3\u65B9\u6D41\u52D5\u6027\u6383\u63A0\uFF0C\u518D\u7B49\u591A\u65B9 BOS\uFF0FCHOCH\uFF0C\u4E4B\u5F8C\u56DE\u6E2C\u8A72\u7D50\u69CB\u5F62\u6210\u7684\u591A\u65B9 OB\uFF0FFVG \u624D\u9032\u5834\uFF1B\u64FA\u52D5\u9EDE\u4EE5 ${Il} \u6839\u53F3\u5074 K \u68D2\u78BA\u8A8D\uFF0C\u8A0A\u865F\u6B21\u65E5\u958B\u76E4\u6210\u4EA4\u3002` : "\u6536\u76E4\u50F9\u9AD8\u65BC\u524D 20 \u500B\u6709\u6548\u4EA4\u6613\u65E5\u7684\u6700\u9AD8\u50F9\uFF0C\u4E0D\u542B\u7576\u65E5\u3002", " \u9019\u4E9B\u90FD\u662F\u672A\u9A57\u8B49\u5047\u8A2D\uFF0C\u4E26\u975E\u8CB7\u8CE3\u5EFA\u8B70\u3002"] })] }), k !== "breakout" && k !== "macd" && c.jsxs("label", { children: [k === "rsi" ? "RSI \u9580\u6ABB" : k === "smc" ? "\u64FA\u52D5\u78BA\u8A8D\u6839\u6578" : "\u6CE2\u52D5\u9580\u6ABB\uFF08\u5E74\u5316 %\uFF09", c.jsx("input", { type: "number", min: k === "smc" ? 2 : 1, max: k === "smc" ? 5 : k === "rsi" ? 100 : 200, value: Il, onChange: (s) => ft(Number(s.target.value)) })] }), c.jsxs("label", { className: "bt-wide", children: ["\u51FA\u5834\u7B56\u7565", c.jsxs("select", { "aria-label": "\u51FA\u5834\u7B56\u7565", value: M, onChange: (s) => {
      const w = s.target.value;
      Wl(w), pl(w === "rsi" ? 70 : 50);
    }, children: [c.jsx("option", { value: "rsi", children: "RSI \u5F9E\u9AD8\u4F4D\u56DE\u843D" }), c.jsx("option", { value: "ewma", children: "\u6CE2\u52D5\u4E0A\u5347\u7A81\u7834\u9580\u6ABB" }), c.jsx("option", { value: "breakdown", children: "\u8DCC\u7834\u524D 20 \u65E5\u4F4E\u9EDE" }), c.jsx("option", { value: "macd", children: "MACD \u6B7B\u4EA1\u4EA4\u53C9" }), c.jsx("option", { value: "smc", children: "SMC \u53CD\u5411\u7D50\u69CB\u51FA\u5834" }), c.jsx("option", { value: "time", children: "\u56FA\u5B9A\u6301\u6709\u5929\u6578" })] })] }), c.jsxs("div", { className: "bt-explain", children: [c.jsx("strong", { children: "\u51FA\u5834\u898F\u5247 \xB7 \u8A0A\u865F\u78BA\u8A8D\u5F8C\u4E0B\u4E00\u500B\u6709\u6548\u4EA4\u6613\u65E5\u958B\u76E4" }), c.jsxs("p", { children: [M === "rsi" ? "14 \u65E5\u7C21\u55AE RSI \u5F9E\u9580\u6ABB\u4EE5\u4E0A\u4E0B\u964D\u81F3\u9580\u6ABB\u6216\u4EE5\u4E0B\u3002" : M === "ewma" ? "EWMA \u5E74\u5316\u6CE2\u52D5\u4F30\u8A08\u5F9E\u9580\u6ABB\u4EE5\u4E0B\u4E0A\u5347\u81F3\u9580\u6ABB\u6216\u4EE5\u4E0A\u3002" : M === "breakdown" ? "\u6536\u76E4\u50F9\u4F4E\u65BC\u524D 20 \u500B\u6709\u6548\u4EA4\u6613\u65E5\u7684\u6700\u4F4E\u50F9\uFF0C\u4E0D\u542B\u7576\u65E5\u3002" : M === "macd" ? "MACD \u7531\u4E0A\u5F80\u4E0B\u7A7F\u8D8A 9 \u65E5\u8A0A\u865F\u7DDA\u3002" : M === "smc" ? "\u7D50\u69CB\u78BA\u8A8D\u6839\u6578\u6CBF\u7528\u9032\u5834\u8A2D\u5B9A\uFF1B\u6536\u76E4\u51FA\u73FE\u53CD\u5411 BOS\uFF0FCHOCH\uFF0C\u4E0B\u4E00\u4EA4\u6613\u65E5\u958B\u76E4\u51FA\u5834\u3002" : "\u9032\u5834\u5F8C\u6301\u6709\u6307\u5B9A\u6709\u6548\u4EA4\u6613\u65E5\uFF0C\u5728\u5C0D\u61C9\u958B\u76E4\u51FA\u5834\u3002", " \u5C1A\u672A\u9A57\u8B49\uFF1B\u671F\u672B\u672A\u89F8\u767C\u51FA\u5834\u7684\u6301\u5009\u4E0D\u8A08\u5165\u5DF2\u5B8C\u6210\u4EA4\u6613\u3002"] })] }), (M === "rsi" || M === "ewma") && c.jsxs("label", { children: [M === "rsi" ? "\u51FA\u5834 RSI \u9580\u6ABB" : "\u51FA\u5834\u6CE2\u52D5\u9580\u6ABB\uFF08\u5E74\u5316 %\uFF09", c.jsx("input", { type: "number", min: "1", max: M === "rsi" ? 100 : 200, value: Ll, onChange: (s) => pl(Number(s.target.value)) })] }), M === "time" && c.jsxs("label", { children: ["\u6301\u6709\u4EA4\u6613\u65E5", c.jsx("input", { type: "number", min: "1", max: "60", value: El, onChange: (s) => C(Number(s.target.value)) })] }), c.jsxs("label", { children: ["\u55AE\u908A\u624B\u7E8C\u8CBB\uFF08%\uFF09", c.jsx("input", { type: "number", min: "0", max: "5", step: ".01", value: Z, onChange: (s) => P(Number(s.target.value)) })] }), c.jsxs("label", { children: ["\u8CE3\u51FA\u4EA4\u6613\u7A05\uFF08%\uFF09", c.jsx("input", { type: "number", min: "0", max: "5", step: ".01", value: _l, onChange: (s) => zl(Number(s.target.value)) })] }), c.jsxs("label", { children: ["\u55AE\u908A\u6ED1\u50F9\uFF08\u57FA\u9EDE\uFF09", c.jsx("input", { type: "number", min: "0", max: "500", value: ct, onChange: (s) => fe(Number(s.target.value)) })] })] }), c.jsx("p", { className: "bt-note", children: "\u65E5\u671F\u7BC4\u570D\u9650\u65BC\u5DF2\u8F09\u5165\u7684\u6700\u8FD1 1,500 \u500B\u6709\u6548\u4EA4\u6613\u65E5\uFF1BEWMA \u53EF\u4F7F\u7528\u8D77\u59CB\u65E5\u524D\u5DF2\u8F09\u5165\u7684\u50F9\u683C\uFF0CRSI \u8207\u7A81\u7834\u689D\u4EF6\u5F9E\u6240\u9078\u671F\u9593\u91CD\u65B0\u7D2F\u7A4D\u3002\u540C\u6642\u53EA\u6301\u6709\u4E00\u7B46\uFF1B\u51FA\u5834\u4E4B\u5F8C\u624D\u63A5\u53D7\u65B0\u7684\u9032\u5834\u8A0A\u865F\u3002\u624B\u7E8C\u8CBB\u3001\u4EA4\u6613\u7A05\u8207\u6ED1\u50F9\u70BA\u53EF\u8ABF\u6574\u7684\u5047\u8A2D\uFF0C\u5BE6\u969B\u8CBB\u7387\u53EF\u80FD\u4E0D\u540C\u3002" }), c.jsx("button", { className: "bt-run", disabled: !Gu || ol || !g, onClick: Ta, children: "\u958B\u59CB\u56DE\u6E2C" }), !Gu && c.jsx("p", { role: "alert", children: "\u8ACB\u78BA\u8A8D\u65E5\u671F\u7BC4\u570D\u81F3\u5C11\u5305\u542B\u5169\u500B\u4EA4\u6613\u65E5\uFF0C\u4E14\u9580\u6ABB\u3001\u6301\u6709\u5929\u6578\u53CA\u6210\u672C\u5747\u6709\u6548\u3002" }), ol && c.jsx("p", { children: "\u6B63\u5728\u8B80\u53D6\u8CC7\u6599\u2026" }), W && c.jsxs("p", { role: "alert", children: ["\u8CC7\u6599\u8B80\u53D6\u5931\u6557\uFF1A", W] })] }), ll && c.jsxs("section", { id: "backtest-result", className: "replay-workspace bt-result", children: [c.jsxs("div", { className: "replay-heading", children: [c.jsxs("div", { children: [c.jsx("span", { children: "\u56DE\u6E2C\u7D50\u679C" }), c.jsxs("h2", { children: [L.length > 1 ? `${L.length} \u6A94\u80A1\u7968\u540C\u6B65\u56DE\u653E` : g != null && g.stock_name ? `${g.stock_name}\uFF08${h}\uFF09` : h, " \xB7 \u63A2\u7D22\u6027\u7D50\u679C"] }), L.length > 1 && c.jsx("p", { className: "bt-result-symbols", children: L.map((s) => `${s.name}\uFF08${s.symbol}\uFF09`).join("\u3001") })] }), c.jsx("div", { className: "replay-status", children: "\u975E\u6295\u8CC7\u5EFA\u8B70" })] }), c.jsxs("div", { className: "replay-warning", children: [c.jsx("strong", { children: "\u8CC7\u6599\u8207\u7D50\u679C\u9650\u5236" }), c.jsxs("span", { children: ["\u6240\u9078\u671F\u9593\u5171 ", Yl.length, " \u500B\u6709\u6548\u4EA4\u6613\u65E5\uFF1B\u50F9\u683C\u672A\u9084\u539F\u4E14\u70BA\u4E8B\u5F8C\u5FEB\u7167\uFF0C\u9664\u6B0A\u606F\u3001\u505C\u724C\u53CA\u8CC7\u6599\u7F3A\u6F0F\u53EF\u80FD\u5F71\u97FF\u7D50\u679C\u3002\u6C92\u6709\u7368\u7ACB\u6A23\u672C\u5916\u9A57\u8B49\uFF0C\u4E0D\u80FD\u8B49\u660E\u7B56\u7565\u6709\u6548\u3002"] })] }), c.jsxs("div", { className: "bt-animation", role: "status", children: [c.jsxs("div", { children: [c.jsx("strong", { children: nt ? "\u56DE\u6E2C\u64AD\u653E\u5B8C\u6210" : q ? "\u6B63\u5728\u64AD\u653E\u6B77\u53F2\u56DE\u6E2C" : "\u56DE\u6E2C\u5DF2\u66AB\u505C" }), c.jsxs("span", { children: [st, " \xB7 ", z + 1, " / ", fl.length, " \u500B\u540C\u6B65\u4EA4\u6613\u65E5"] })] }), c.jsx("progress", { max: fl.length, value: z + 1 }), c.jsx("button", { onClick: () => {
      nt ? (bl(null), J(0), il(true)) : (bl(null), il(!q));
    }, children: nt ? "\u91CD\u65B0\u64AD\u653E" : q ? "\u66AB\u505C" : "\u7E7C\u7E8C\u64AD\u653E" }), c.jsxs("label", { children: ["\u64AD\u653E\u901F\u5EA6 ", c.jsxs("select", { "aria-label": "\u64AD\u653E\u901F\u5EA6", value: ml, onChange: (s) => Ol(Number(s.target.value)), children: [c.jsx("option", { value: 800, children: "\u6162" }), c.jsx("option", { value: 400, children: "\u4E00\u822C" }), c.jsx("option", { value: 180, children: "\u5FEB" })] })] }), c.jsx("button", { disabled: nt, onClick: () => {
      il(false), J(fl.length - 1);
    }, children: "\u76F4\u63A5\u770B\u7D50\u679C" })] }), c.jsxs("div", { className: "bt-frozen", children: [c.jsx("b", { children: "\u672C\u6B21\u56DE\u6E2C\u8A2D\u5B9A" }), c.jsxs("p", { children: ["\u671F\u9593 ", nl, " \u81F3 ", X, " \xB7 ", L.length, " \u6A94\u540C\u6B65\u56DE\u653E"] }), c.jsxs("small", { children: ["\u6307\u6A19 ", ll.strategy === "ewma" ? "EWMA \u6CE2\u52D5\u4E0B\u964D" : ll.strategy === "rsi" ? "14 \u65E5 RSI \u56DE\u5347" : ll.strategy === "macd" ? "MACD \u9EC3\u91D1\u4EA4\u53C9" : ll.strategy === "smc" ? "SMC \u6383\u4F4E\u2192\u7834\u7D50\u69CB\u2192\u56DE\u6E2C" : "20 \u65E5\u50F9\u683C\u7A81\u7834", ll.strategy !== "breakout" && ll.strategy !== "macd" ? ` \xB7 ${ll.strategy === "smc" ? "\u64FA\u52D5\u78BA\u8A8D" : "\u9580\u6ABB"} ${ll.threshold}${ll.strategy === "ewma" ? "%" : ""}` : "", " \xB7 \u51FA\u5834 ", ll.exitStrategy === "rsi" ? `RSI \u56DE\u843D\u81F3 ${ll.exitThreshold}` : ll.exitStrategy === "ewma" ? `\u6CE2\u52D5\u4E0A\u5347\u81F3 ${ll.exitThreshold}%` : ll.exitStrategy === "breakdown" ? "\u8DCC\u7834\u524D 20 \u65E5\u4F4E\u9EDE" : ll.exitStrategy === "macd" ? "MACD \u6B7B\u4EA1\u4EA4\u53C9" : ll.exitStrategy === "smc" ? "\u53CD\u5411 BOS\uFF0FCHOCH" : `\u6301\u6709 ${ll.holding} \u4EA4\u6613\u65E5`, " \xB7 \u624B\u7E8C\u8CBB ", ll.fee, "%\uFF0F\u908A \xB7 \u8CE3\u51FA\u7A05 ", ll.tax, "% \xB7 \u6ED1\u50F9 ", ll.slip, " bp\uFF0F\u908A"] })] }), c.jsxs("div", { className: "replay-data", children: [c.jsxs("div", { children: [c.jsx("span", { children: "\u8CC7\u6599\u671F\u9593" }), c.jsxs("b", { children: [(zt = Yl[0]) == null ? void 0 : zt.date, " \u81F3 ", (Bn = Yl[Yl.length - 1]) == null ? void 0 : Bn.date] })] }), c.jsxs("div", { children: [c.jsx("span", { children: "\u5DF2\u5B8C\u6210\u4EA4\u6613" }), c.jsxs("b", { children: [Rt.length, " \u7B46"] })] }), c.jsxs("div", { children: [c.jsx("span", { children: "\u5E73\u5747\u55AE\u7B46\u6DE8\u5831\u916C" }), c.jsx("b", { children: Rt.length ? `${(Rt.reduce((s, w) => s + w.net, 0) / Rt.length * 100).toFixed(2)}%` : "\u2014" })] }), c.jsxs("div", { children: [c.jsx("span", { children: "\u7372\u5229\u4EA4\u6613\u6BD4\u4F8B" }), c.jsx("b", { children: Rt.length ? `${(Rt.filter((s) => s.net > 0).length / Rt.length * 100).toFixed(1)}%` : "\u2014" })] }), c.jsxs("div", { children: [c.jsx("span", { children: "\u671F\u672B\u672A\u5E73\u5009" }), c.jsx("b", { children: nt ? ll.unfinished : "\u64AD\u653E\u4E2D" })] })] }), nt && ll.trades.length < 30 && c.jsx("p", { className: "bt-note", children: "\u5B8C\u6210\u4EA4\u6613\u5C11\u65BC 30 \u7B46\uFF0C\u6A23\u672C\u4E0D\u8DB3\u4EE5\u652F\u6301\u7A69\u5065\u7D50\u8AD6\u3002" }), !q && c.jsxs("div", { className: "bt-chart-navigation", children: [c.jsxs("label", { children: ["\u700F\u89BD\u6B77\u53F2 K \u7DDA ", c.jsx("input", { "aria-label": "\u700F\u89BD\u6B77\u53F2 K \u7DDA", type: "range", min: "0", max: nt ? fl.length - 1 : z, value: Ut, onChange: (s) => bl(Number(s.target.value)) })] }), c.jsxs("span", { children: ["\u622A\u81F3 ", st] }), c.jsxs("div", { className: "bt-zoom-control", role: "group", "aria-label": "K \u7DDA\u7E2E\u653E", children: [c.jsx("button", { "aria-label": "\u7E2E\u5C0F K \u7DDA", disabled: p >= 180, onClick: () => el((s) => Math.min(180, s + 10)), children: "\u2212" }), c.jsxs("label", { children: ["\u6BCF\u5C4F ", p, " \u6839", c.jsx("input", { "aria-label": "K \u7DDA\u7E2E\u653E", type: "range", min: "30", max: "180", step: "10", value: p, onChange: (s) => el(Number(s.target.value)) })] }), c.jsx("button", { "aria-label": "\u653E\u5927 K \u7DDA", disabled: p <= 30, onClick: () => el((s) => Math.max(30, s - 10)), children: "\uFF0B" })] }), c.jsx("button", { "aria-label": "\u5F80\u524D 30 \u500B\u4EA4\u6613\u65E5", onClick: () => bl(Math.max(0, Ut - 30)), children: "\u5F80\u524D 30 \u65E5" }), c.jsx("button", { "aria-label": "\u5F80\u5F8C 30 \u500B\u4EA4\u6613\u65E5", onClick: () => bl(Math.min(nt ? fl.length - 1 : z, Ut + 30)), children: "\u5F80\u5F8C 30 \u65E5" }), c.jsx("button", { onClick: () => bl(nt ? fl.length - 1 : z), children: "\u56DE\u5230\u6700\u65B0" })] }), L.length > 1 ? c.jsx("div", { className: "bt-multi-sync-scroll" + (q ? "" : " is-draggable"), ref: pt, onPointerDown: (s) => {
      q || s.button !== 0 || (kl.current = { x: s.clientX, index: Ut, width: s.currentTarget.clientWidth }, s.currentTarget.setPointerCapture(s.pointerId));
    }, onPointerMove: (s) => {
      if (!kl.current) return;
      const w = Math.round((s.clientX - kl.current.x) * p / Math.max(1, kl.current.width)), N = nt ? fl.length - 1 : z;
      bl(Math.max(0, Math.min(N, kl.current.index - w)));
    }, onPointerUp: (s) => {
      kl.current = null, s.currentTarget.hasPointerCapture(s.pointerId) && s.currentTarget.releasePointerCapture(s.pointerId);
    }, onPointerCancel: () => {
      kl.current = null;
    }, children: c.jsx(Ey, { stocks: L, asOfDate: st, zoomBars: p, smc: je, smcSpan: (ll == null ? void 0 : ll.strategy) === "smc" ? ll.threshold : 2, finished: nt }) }) : c.jsxs("div", { className: "replay-chart bt-interactive-chart" + (q ? "" : " is-draggable"), ref: pt, onPointerDown: (s) => {
      q || s.button !== 0 || (kl.current = { x: s.clientX, index: Ut, width: s.currentTarget.clientWidth }, s.currentTarget.setPointerCapture(s.pointerId));
    }, onPointerMove: (s) => {
      if (!kl.current) return;
      const w = Math.round((s.clientX - kl.current.x) * p / Math.max(1, kl.current.width)), N = nt ? fl.length - 1 : z;
      bl(Math.max(0, Math.min(N, kl.current.index - w)));
    }, onPointerUp: (s) => {
      kl.current = null, s.currentTarget.hasPointerCapture(s.pointerId) && s.currentTarget.releasePointerCapture(s.pointerId);
    }, onPointerCancel: () => {
      kl.current = null;
    }, children: [c.jsxs("svg", { viewBox: "0 0 900 315", role: "img", "aria-label": "\u56DE\u6E2C\u6B77\u53F2 K \u7DDA\u8207\u4EA4\u6613\u6A19\u8A18\uFF0C\u66AB\u505C\u6216\u56DE\u6E2C\u7D50\u675F\u5F8C\u53EF\u5DE6\u53F3\u62D6\u66F3", children: [[0, 1, 2, 3, 4].map((s) => c.jsxs("g", { children: [c.jsx("line", { x1: "70", x2: "870", y1: 25 + s * 62.5, y2: 25 + s * 62.5, stroke: "#e5ded2" }), c.jsx("text", { x: "62", y: 29 + s * 62.5, textAnchor: "end", children: (we + ba - (we - Un + 2 * ba) * s / 4).toFixed(0) })] }, s)), Ot && c.jsxs("g", { children: [c.jsx("rect", { x: "70", y: tl(Ot.high), width: "800", height: Math.max(0, tl(Ot.mid) - tl(Ot.high)), fill: "#aa6258", opacity: ".045" }), c.jsx("rect", { x: "70", y: tl(Ot.mid), width: "800", height: Math.max(0, tl(Ot.low) - tl(Ot.mid)), fill: "#4c8272", opacity: ".045" })] }), At.map((s, w) => {
      const N = Math.min(s.mitigatedAt ?? mt, mt), vl = Math.max(75, Nt(s.start) - ge * 0.5), ql = Math.min(870, Nt(N) + ge * 0.5), Ml = s.kind.endsWith("UP") ? "#4c8272" : "#aa6258", Vl = s.kind.startsWith("OB"), Gl = s.kind === "OB_UP" ? "\u9700\u6C42 OB" : s.kind === "OB_DOWN" ? "\u4F9B\u7D66 OB" : s.kind === "FVG_UP" ? "\u591A\u982D FVG" : "\u7A7A\u982D FVG", Pl = s.mitigatedAt !== null && s.mitigatedAt <= mt;
      return c.jsxs("g", { opacity: Pl ? 0.45 : 0.23, children: [c.jsx("rect", { x: vl, y: tl(s.high), width: Math.max(2, ql - vl), height: Math.max(2, tl(s.low) - tl(s.high)), fill: Ml, stroke: Ml, strokeWidth: Vl ? 1.2 : 0.7, strokeDasharray: Vl ? void 0 : "3 2" }), ql - vl > 40 && c.jsx("text", { x: vl + 4, y: Math.max(14, tl(s.high) + 11), style: { fill: Ml, fontSize: "9px", fontWeight: 700 }, children: Gl })] }, `${s.kind}-${s.start}-${w}`);
    }), Lt.map((s, w) => {
      const N = 75 + (w + 0.5) * ge, vl = s.close >= s.open ? "#ad6258" : "#59877c", ql = ll.trades.some((Gl) => Gl.start === w + Et), Ml = Rt.find((Gl) => Gl.end === w + Et), Vl = !!Ml;
      return c.jsxs("g", { children: [c.jsx("line", { x1: N, x2: N, y1: tl(s.high), y2: tl(s.low), stroke: vl }), c.jsx("rect", { x: N - Math.max(1, ge * 0.28), y: Math.min(tl(s.open), tl(s.close)), width: Math.max(2, ge * 0.56), height: Math.max(2, Math.abs(tl(s.open) - tl(s.close))), fill: vl }), ql && c.jsxs("g", { "aria-label": `${s.date} \u9032\u5834`, children: [c.jsx("line", { x1: N, x2: N, y1: tl(s.low) + 3, y2: Math.min(267, tl(s.low) + 20), stroke: "#94651d", strokeWidth: "2" }), c.jsx("rect", { x: Math.max(72, Math.min(832, N - 18)), y: Math.min(269, tl(s.low) + 20), width: "36", height: "18", rx: "3", fill: "#936c31" }), c.jsx("text", { x: Math.max(90, Math.min(850, N)), y: Math.min(282, tl(s.low) + 33), textAnchor: "middle", style: { fill: "#fffdfa", fontSize: "10px", fontWeight: 700 }, children: "\u9032\u5834" })] }), Ml && c.jsxs("g", { "aria-label": `${s.date} \u51FA\u5834\uFF0C\u6263\u6210\u672C${Ml.net < 0 ? "\u8667\u640D" : "\u7372\u5229"} ${Math.abs(Ml.net * 100).toFixed(2)}%`, children: [c.jsx("line", { x1: N, x2: N, y1: tl(s.high) - 3, y2: Math.max(20, tl(s.high) - 20), stroke: Ml.net < 0 ? "#a13f37" : "#396d5d", strokeWidth: "2" }), c.jsx("rect", { x: Math.max(72, Math.min(796, N - 37)), y: Math.max(2, tl(s.high) - 38), width: "74", height: "19", rx: "3", fill: Ml.net < 0 ? "#a13f37" : "#396d5d" }), c.jsxs("text", { x: Math.max(109, Math.min(833, N)), y: Math.max(15, tl(s.high) - 25), textAnchor: "middle", style: { fill: "#fffdfa", fontSize: "10px", fontWeight: 700 }, children: ["\u51FA ", Ml.net > 0 ? "+" : "", (Ml.net * 100).toFixed(2), "%"] })] }), c.jsx("title", { children: `${s.date} \u958B ${s.open} \u9AD8 ${s.high} \u4F4E ${s.low} \u6536 ${s.close}${ql ? " \xB7 \u9032\u5834" : ""}${Vl ? " \xB7 \u51FA\u5834" : ""}` })] }, s.date);
    }), cf.map((s, w) => {
      var se;
      const N = Nt(s.index), vl = s.kind.endsWith("UP") || s.kind === "SWEEP_LOW" || s.kind === "SL" || s.kind === "EQL" ? "#257565" : "#a54c43", ql = s.kind === "BOS_UP" || s.kind === "BOS_DOWN" || s.kind === "CHOCH_UP" || s.kind === "CHOCH_DOWN", Ml = s.kind === "EQH" || s.kind === "EQL", Vl = s.kind === "HH" || s.kind === "LH" || s.kind === "HL" || s.kind === "LL", Gl = s.kind === "ENTRY_UP", Pl = s.kind === "BOS_UP" ? "BOS \u2191" : s.kind === "BOS_DOWN" ? "BOS \u2193" : s.kind === "CHOCH_UP" ? "CHOCH \u2191" : s.kind === "CHOCH_DOWN" ? "CHOCH \u2193" : s.kind === "SWEEP_HIGH" ? "\u6383\u9AD8" : s.kind === "SWEEP_LOW" ? "\u6383\u4F4E" : s.kind === "HH" ? "HH" : s.kind === "LH" ? "LH" : s.kind === "HL" ? "HL" : s.kind === "LL" ? "LL" : s.kind === "EQH" ? "EQH" : s.kind === "EQL" ? "EQL" : s.kind === "ENTRY_UP" ? "SMC \u5165\u5834" : s.kind;
      return c.jsxs("g", { children: [c.jsxs("title", { children: [Pl, " \xB7 ", (se = Yl[s.index]) == null ? void 0 : se.date, " \xB7 ", s.level.toFixed(2)] }), ql && c.jsxs(c.Fragment, { children: [c.jsx("line", { x1: Nt(Math.max(Et, s.from ?? s.index - 8)), x2: N, y1: tl(s.level), y2: tl(s.level), stroke: vl, strokeWidth: "1.5", strokeDasharray: s.kind.startsWith("CHOCH") ? "4 3" : void 0 }), c.jsx("rect", { x: Math.max(72, Math.min(822, (Nt(Math.max(Et, s.from ?? s.index - 8)) + N) / 2 - 25)), y: Math.max(4, tl(s.level) - 17), width: "50", height: "15", rx: "3", fill: vl }), c.jsx("text", { x: Math.max(97, Math.min(847, (Nt(Math.max(Et, s.from ?? s.index - 8)) + N) / 2)), y: Math.max(15, tl(s.level) - 6), textAnchor: "middle", style: { fill: "#fff", fontSize: "9px", fontWeight: 700 }, children: Pl })] }), Ml && c.jsxs(c.Fragment, { children: [c.jsx("line", { x1: Nt(Math.max(Et, s.from ?? s.index)), x2: Nt(Math.max(Et, s.index - 2)), y1: tl(s.level), y2: tl(s.level), stroke: vl, strokeWidth: "1.3", strokeDasharray: "2 3" }), c.jsx("text", { x: Math.max(76, Math.min(850, (Nt(Math.max(Et, s.from ?? s.index)) + Nt(Math.max(Et, s.index - 2))) / 2)), y: tl(s.level) - 4, textAnchor: "middle", style: { fill: vl, fontSize: "9px", fontWeight: 700 }, children: Pl })] }), Vl && c.jsxs(c.Fragment, { children: [c.jsx("path", { d: `M ${N - 4} ${tl(s.level)} L ${N} ${tl(s.level) - 4} L ${N + 4} ${tl(s.level)} L ${N} ${tl(s.level) + 4} Z`, fill: vl }), c.jsx("text", { x: N, y: s.kind === "HH" || s.kind === "LH" ? tl(s.level) - 7 : tl(s.level) + 13, textAnchor: "middle", style: { fill: vl, fontSize: "8px", fontWeight: 700 }, children: s.kind })] }), (s.kind === "SWEEP_HIGH" || s.kind === "SWEEP_LOW") && c.jsxs(c.Fragment, { children: [c.jsx("circle", { cx: N, cy: s.kind === "SWEEP_HIGH" ? tl(Yl[s.index].high) - 8 : tl(Yl[s.index].low) + 8, r: "9", fill: vl }), c.jsx("text", { x: N, y: s.kind === "SWEEP_HIGH" ? tl(Yl[s.index].high) - 5 : tl(Yl[s.index].low) + 11, textAnchor: "middle", style: { fill: "#fff", fontSize: "8px", fontWeight: 700 }, children: Pl })] }), Gl && c.jsxs("g", { children: [c.jsx("circle", { cx: N, cy: tl(s.level) - 12, r: "10", fill: "#257565" }), c.jsx("text", { x: N, y: tl(s.level) - 9, textAnchor: "middle", style: { fill: "#fff", fontSize: "8px", fontWeight: 700 }, children: "SMC" })] })] }, `${s.kind}-${s.index}-${w}`);
    }), Ot && c.jsxs("g", { children: [c.jsx("line", { x1: "70", x2: "870", y1: tl(Ot.mid), y2: tl(Ot.mid), stroke: "#836e56", strokeWidth: "1", strokeDasharray: "5 4" }), c.jsx("text", { x: "74", y: tl(Ot.mid) - 4, style: { fill: "#836e56", fontSize: "9px", fontWeight: 700 }, children: "EQ 50%" }), c.jsx("text", { x: "860", y: Math.max(14, tl(Ot.high) + 12), textAnchor: "end", style: { fill: "#a54c43", fontSize: "9px" }, children: "Premium" }), c.jsx("text", { x: "860", y: Math.min(287, tl(Ot.low) - 4), textAnchor: "end", style: { fill: "#257565", fontSize: "9px" }, children: "Discount" })] }), c.jsx("text", { x: "75", y: "300", children: (Yn = Lt[0]) == null ? void 0 : Yn.date }), c.jsx("text", { x: "870", y: "300", textAnchor: "end", children: (qn = Lt[Lt.length - 1]) == null ? void 0 : qn.date })] }), je && c.jsxs("div", { className: "smc-legend", children: [c.jsxs("span", { children: [c.jsx("b", { className: "smc-bull", children: "BOS \u2191\uFF0FCHOCH \u2191" }), "\u591A\u65B9\u7A81\u7834\uFF0F\u8F49\u8B8A"] }), c.jsxs("span", { children: [c.jsx("b", { className: "smc-bear", children: "BOS \u2193\uFF0FCHOCH \u2193" }), "\u7A7A\u65B9\u7A81\u7834\uFF0F\u8F49\u8B8A"] }), c.jsxs("span", { children: [c.jsx("b", { children: "HH\uFF0FLH\uFF0FHL\uFF0FLL" }), "\u7D50\u69CB\u9AD8\u4F4E\u9EDE"] }), c.jsxs("span", { children: [c.jsx("b", { children: "Premium\uFF0FDiscount" }), "\u5340\u9593\u4E0A\u4E0B\u534A\u5834"] }), c.jsxs("span", { children: [c.jsx("b", { children: "\u6383\u9AD8\uFF0F\u6383\u4F4E" }), "\u523A\u7A7F\u5F8C\u6536\u56DE"] }), c.jsxs("span", { children: [c.jsx("b", { children: "EQH\uFF0FEQL" }), "\u76F8\u8FD1\u9AD8\uFF0F\u4F4E\u9EDE"] }), c.jsxs("span", { children: [c.jsx("b", { className: "smc-zone-key", children: "OB\uFF0FFVG" }), "\u8A02\u55AE\u5340\uFF0F\u4E09 K \u7F3A\u53E3"] }), c.jsxs("span", { children: [c.jsx("b", { className: "smc-bull", children: "SMC" }), "\u6383\u4F4E\u2192\u7834\u7D50\u69CB\u2192\u56DE\u6E2C\u9032\u5834"] })] }), c.jsxs("p", { className: "bt-note", children: [je ? `\u64FA\u52D5\u9EDE\u9808\u7B49\u53F3\u5074 ${ll.strategy === "smc" ? ll.threshold : 2} \u6839 K \u68D2\u6536\u5B8C\u624D\u78BA\u8A8D\uFF1B\u5716\u4E0A\u53EA\u5728\u78BA\u8A8D\u6642\u624D\u986F\u793A\u3002SMC \u591A\u65B9\u9032\u5834\u4F9D\u5E8F\u8981\u6C42\u6383\u4F4E\u3001\u5411\u4E0A BOS\uFF0FCHOCH\u3001\u518D\u56DE\u6E2C\u65B0\u5F62\u6210\u7684\u591A\u65B9 OB\uFF0FFVG\uFF1B\u53CD\u5411 BOS\uFF0FCHOCH \u51FA\u5834\u3002\u8A0A\u865F\u78BA\u8A8D\u6536\u76E4\u5F8C\uFF0C\u4E0B\u4E00\u6709\u6548\u4EA4\u6613\u65E5\u958B\u76E4\u6210\u4EA4\u3002\u9019\u4E9B\u662F\u660E\u78BA\u7684\u50F9\u683C\u578B\u614B\u898F\u5247\uFF0C\u4E0D\u4EE3\u8868\u80FD\u8B58\u5225\u6A5F\u69CB\u8CC7\u91D1\u3002` : "\u91D1\u8272\uFF1A\u9032\u5834 \xB7 \u51FA\u5834\u6A19\u7C64\u986F\u793A\u6263\u6210\u672C\u5831\u916C\uFF0C\u7D05\u8272\u70BA\u8667\u640D\u3001\u7DA0\u8272\u70BA\u7372\u5229\u6216\u6301\u5E73\u3002", " \u7E31\u8EF8\u4F7F\u7528\u56FA\u5B9A\u7D1A\u8DDD\u523B\u5EA6\uFF0C\u4E0D\u6703\u56E0\u6BCF\u6839 K \u68D2\u66F4\u65B0\u800C\u5FAE\u5E45\u8DF3\u52D5\u3002\u66AB\u505C\u6216\u56DE\u6E2C\u7D50\u675F\u5F8C\uFF0C\u53EF\u5DE6\u53F3\u62D6\u66F3\u5716\u8868\u6216\u5728\u5716\u8868\u4E0A\u5DE6\u53F3\u6ED1\u52D5\u89F8\u63A7\u677F\u700F\u89BD\u65E5\u671F\uFF1B\u5728\u5716\u8868\u4E0A\u634F\u5408\u53EF\u7E2E\u653E K \u7DDA\u3002\u5716\u8868\u5916\u5782\u76F4\u6ED1\u52D5\u4ECD\u53EF\u6372\u52D5\u6574\u9801\uFF1B\u61F8\u505C K \u68D2\u67E5\u770B\u7576\u65E5\u50F9\u683C\u3002"] })] }), c.jsxs("h3", { children: ["\u9010\u7B46\u4EA4\u6613", L.length > 1 ? " \xB7 \u5168\u90E8\u80A1\u7968" : ""] }), c.jsxs("div", { className: "bt-table bt-trade-ledger", children: [c.jsxs("table", { children: [c.jsx("thead", { children: c.jsxs("tr", { children: [L.length > 1 && c.jsx("th", { children: "\u80A1\u7968" }), c.jsx("th", { children: "\u8A0A\u865F\u65E5\u671F" }), c.jsx("th", { children: "\u9032\u5834\u65E5\u671F" }), c.jsx("th", { children: "\u9032\u5834\u50F9" }), c.jsx("th", { children: "\u51FA\u5834\u65E5\u671F" }), c.jsx("th", { children: "\u51FA\u5834\u50F9" }), c.jsx("th", { children: "\u6263\u6210\u672C\u5831\u916C" })] }) }), c.jsx("tbody", { children: qu.map((s) => c.jsxs("tr", { children: [L.length > 1 && c.jsxs("td", { children: [s.stockName, "\uFF08", s.stockSymbol, "\uFF09"] }), c.jsx("td", { children: s.signal }), c.jsx("td", { children: c.jsx("button", { className: "bt-trade-jump", onClick: () => {
      var N;
      il(false);
      const w = fl.findIndex((vl) => vl >= s.entry);
      bl(w >= 0 ? w : Ut), (N = document.getElementById("backtest-result")) == null || N.scrollIntoView({ behavior: "smooth", block: "start" });
    }, children: s.entry }) }), c.jsx("td", { children: s.buy.toFixed(2) }), c.jsx("td", { children: s.exit }), c.jsx("td", { children: s.sell.toFixed(2) }), c.jsxs("td", { children: [(s.net * 100).toFixed(2), "%"] })] }, `${s.stockSymbol}-${s.entry}`)) })] }), !qu.length && c.jsx("p", { children: nt ? "\u9019\u7D44\u689D\u4EF6\u5728\u76EE\u524D\u8CC7\u6599\u7BC4\u570D\u5167\u6C92\u6709\u5B8C\u6210\u4EA4\u6613\u3002" : "\u76EE\u524D\u5C1A\u7121\u5B8C\u6210\u4EA4\u6613\u3002" })] }), c.jsx("p", { className: "bt-note", children: "\u8CB7\u8CE3\u50F9\u5DF2\u53CD\u6620\u6ED1\u50F9\uFF1B\u6DE8\u5831\u916C\u53E6\u5916\u6263\u9664\u624B\u7E8C\u8CBB\u53CA\u8CE3\u51FA\u7A05\u3002\u7D50\u679C\u53EA\u5C0D\u61C9\u4E0A\u65B9\u672C\u6B21\u57F7\u884C\u6642\u7684\u8A2D\u5B9A\uFF1B\u4FEE\u6539\u8A2D\u5B9A\u5F8C\u9808\u91CD\u65B0\u57F7\u884C\u3002" })] }), c.jsxs("footer", { className: "replay-footer", children: [c.jsx("span", { children: "PYTHIA \xB7 BACKTEST STUDIO" }), c.jsx("span", { children: "\u6B77\u53F2\u63A2\u7D22\u4E0D\u4EE3\u8868\u672A\u4F86\u7E3E\u6548\u3002" })] })] });
  }
  function Ey({ stocks: T, asOfDate: R, zoomBars: K, smc: h, smcSpan: B, finished: U }) {
    const $ = Tl.useMemo(() => new Map(T.map((H) => [H.symbol, h ? Zs(H.candles, B) : { events: [], zones: [] }])), [T, h, B]), Y = T.map((H) => ({ stock: H, trades: H.trades.filter((L) => !!R && L.exit <= R) }));
    return c.jsxs("div", { className: "bt-multi-grid", children: [c.jsxs("div", { className: "bt-multi-grid-heading", children: [c.jsxs("h3", { children: [T.length, " \u6A94\u80A1\u7968\u540C\u6B65\u56DE\u653E"] }), c.jsxs("span", { children: ["\u5171\u540C\u65E5\u671F\u6E38\u6A19\uFF1A", R || "\u5C1A\u672A\u958B\u59CB"] })] }), c.jsxs("p", { className: "bt-note", children: ["\u5404\u5716\u4F7F\u7528\u540C\u6B65\u65E5\u671F\u6E38\u6A19\u548C\u76F8\u540C K \u68D2\u7E2E\u653E\uFF1B\u7E31\u8EF8\u63A1\u56FA\u5B9A\u7D1A\u8DDD\u523B\u5EA6\uFF0C\u907F\u514D\u6BCF\u6839 K \u7DDA\u90FD\u91CD\u65B0\u7E2E\u653E\u3002\u500B\u80A1\u82E5\u7576\u65E5\u7121\u6709\u6548\u65E5\u7DDA\uFF0C\u6703\u505C\u7559\u5728\u8A72\u65E5\u4EE5\u524D\u6700\u8FD1\u4E00\u6839\u3002\u5404\u6A94\u7368\u7ACB\u8A08\u7B97\uFF0C\u4E0D\u662F\u7B49\u6B0A\u6295\u8CC7\u7D44\u5408\u3002", h && " SMC \u5716\u5C64\u5305\u542B BOS\uFF0FCHOCH\u3001\u6383\u6D41\u52D5\u6027\u3001OB \u53CA FVG \u5340\u57DF\u3002"] }), c.jsx("div", { className: "bt-table bt-multi-summary", children: c.jsxs("table", { children: [c.jsx("thead", { children: c.jsxs("tr", { children: [c.jsx("th", { children: "\u80A1\u7968" }), c.jsx("th", { children: "\u6709\u6548\u4EA4\u6613\u65E5" }), c.jsx("th", { children: "\u5DF2\u5B8C\u6210\u4EA4\u6613" }), c.jsx("th", { children: "\u5E73\u5747\u55AE\u7B46\u6DE8\u5831\u916C" }), c.jsx("th", { children: "\u7372\u5229\u4EA4\u6613\u6BD4\u4F8B" }), c.jsx("th", { children: "\u672A\u5E73\u5009" })] }) }), c.jsx("tbody", { children: Y.map(({ stock: H, trades: L }) => {
      const A = L.length ? L.reduce((E, W) => E + W.net, 0) / L.length : null, g = L.length ? L.filter((E) => E.net > 0).length / L.length : null;
      return c.jsxs("tr", { children: [c.jsxs("th", { children: [H.name, "\uFF08", H.symbol, "\uFF09"] }), c.jsx("td", { children: H.candles.length }), c.jsxs("td", { children: [L.length, L.length > 0 && L.length < 30 ? " \xB7 \u6A23\u672C\u504F\u5C11" : ""] }), c.jsx("td", { children: A === null ? "\u2014" : `${(A * 100).toFixed(2)}%` }), c.jsx("td", { children: g === null ? "\u2014" : `${(g * 100).toFixed(1)}%` }), c.jsx("td", { children: U && H.unfinished ? "\u6709" : "\u2014" })] }, H.symbol);
    }) })] }) }), c.jsx("div", { className: "bt-stock-grid", children: T.map((H) => {
      var ft;
      const L = R ? H.candles.filter((M) => M.date <= R) : [], A = L.at(-1), g = A ? H.candles.findIndex((M) => M.date === A.date) : -1, E = Math.max(0, g - K + 1), W = g >= 0 ? H.candles.slice(E, g + 1) : [], D = W.length ? Math.max(...W.map((M) => M.high)) : 1, ol = W.length ? Math.min(...W.map((M) => M.low)) : 0, Q = Th(ol, D), nl = Q.high, Bl = Q.low, X = 0, I = (M) => 20 + (nl + X - M) / (nl - Bl + 2 * X) * 174, ut = 640 / K, bl = (M) => 44 + (M - E + 0.5) * ut, k = $.get(H.symbol) || { events: [], zones: [] }, Sl = k.events.filter((M) => g >= 0 && M.knownAt <= g && M.index >= E && M.index <= g && (M.kind.startsWith("BOS") || M.kind.startsWith("CHOCH") || M.kind.startsWith("SWEEP"))).slice(-16), Il = k.zones.filter((M) => g >= 0 && M.knownAt <= g && M.start <= g && (M.mitigatedAt === null || M.mitigatedAt >= E)).slice(-8);
      return c.jsxs("article", { className: "bt-stock-card", children: [c.jsxs("h4", { children: [H.name, " ", c.jsx("small", { children: H.symbol })] }), c.jsx("div", { className: "bt-stock-chart", children: c.jsxs("svg", { viewBox: "0 0 720 230", role: "img", "aria-label": `${H.name} ${H.symbol} \u540C\u6B65 K \u7DDA\uFF0C\u622A\u6B62 ${(A == null ? void 0 : A.date) || "\u5C1A\u7121\u4EA4\u6613\u65E5"}`, children: [c.jsx("line", { x1: "42", x2: "690", y1: "20", y2: "20", stroke: "#e5ded2" }), c.jsx("line", { x1: "42", x2: "690", y1: "107", y2: "107", stroke: "#e5ded2" }), c.jsx("line", { x1: "42", x2: "690", y1: "194", y2: "194", stroke: "#e5ded2" }), Il.map((M, Wl) => {
        const Ll = Math.min(M.mitigatedAt ?? g, g), pl = M.kind.endsWith("UP") ? "#4c8272" : "#aa6258", El = Math.max(44, bl(M.start) - ut / 2), C = Math.min(690, bl(Ll) + ut / 2);
        return c.jsx("rect", { x: El, y: I(M.high), width: Math.max(2, C - El), height: Math.max(2, I(M.low) - I(M.high)), fill: pl, opacity: ".13", stroke: pl, strokeDasharray: M.kind.startsWith("FVG") ? "3 2" : void 0 }, `${M.kind}-${M.start}-${Wl}`);
      }), W.map((M, Wl) => {
        const Ll = E + Wl, pl = bl(Ll), El = M.close >= M.open ? "#ad6258" : "#59877c", C = H.trades.find((P) => P.start === Ll), Z = H.trades.find((P) => P.end === Ll && P.exit <= R);
        return c.jsxs("g", { children: [c.jsx("line", { x1: pl, x2: pl, y1: I(M.high), y2: I(M.low), stroke: El }), c.jsx("rect", { x: pl - Math.max(1, ut * 0.28), y: Math.min(I(M.open), I(M.close)), width: Math.max(2, ut * 0.56), height: Math.max(2, Math.abs(I(M.open) - I(M.close))), fill: El }), C && c.jsxs("g", { "aria-label": `${M.date} \u9032\u5834`, children: [c.jsx("line", { x1: pl, x2: pl, y1: I(M.low) + 2, y2: Math.min(190, I(M.low) + 14), stroke: "#765016", strokeWidth: "2" }), c.jsx("rect", { x: Math.max(45, Math.min(635, pl - 21)), y: Math.min(176, I(M.low) + 14), width: "42", height: "16", rx: "3", fill: "#936c31", stroke: "#fffdfa", strokeWidth: "1" }), c.jsx("text", { x: Math.max(66, Math.min(656, pl)), y: Math.min(188, I(M.low) + 25), textAnchor: "middle", style: { fill: "#fffdfa", fontSize: "9px", fontWeight: 700 }, children: "\u9032\u5834" })] }), Z && c.jsxs("g", { "aria-label": `${M.date} \u51FA\u5834\uFF0C\u6263\u6210\u672C${Z.net < 0 ? "\u8667\u640D" : "\u7372\u5229"} ${Math.abs(Z.net * 100).toFixed(2)}%`, children: [c.jsx("line", { x1: pl, x2: pl, y1: I(M.high) - 2, y2: Math.max(22, I(M.high) - 14), stroke: Z.net < 0 ? "#8d302b" : "#245a4b", strokeWidth: "2" }), c.jsx("rect", { x: Math.max(45, Math.min(620, pl - 34)), y: Math.max(22, I(M.high) - 30), width: "68", height: "16", rx: "3", fill: Z.net < 0 ? "#a13f37" : "#396d5d", stroke: "#fffdfa", strokeWidth: "1" }), c.jsxs("text", { x: Math.max(79, Math.min(654, pl)), y: Math.max(33, I(M.high) - 19), textAnchor: "middle", style: { fill: "#fffdfa", fontSize: "8px", fontWeight: 700 }, children: ["\u51FA\u5834 ", Z.net < 0 ? "\u2212" : "+", Math.abs(Z.net * 100).toFixed(1), "%"] })] }), c.jsx("title", { children: `${M.date} \u958B ${M.open} \u9AD8 ${M.high} \u4F4E ${M.low} \u6536 ${M.close}${C ? " \xB7 \u9032\u5834" : ""}${Z ? ` \xB7 \u51FA\u5834 ${(Z.net * 100).toFixed(2)}%` : ""}` })] }, M.date);
      }), Sl.map((M, Wl) => {
        const Ll = bl(M.index), pl = M.kind.endsWith("UP") || M.kind === "SWEEP_LOW" ? "#257565" : "#a54c43", El = M.kind === "BOS_UP" ? "BOS\u2191" : M.kind === "BOS_DOWN" ? "BOS\u2193" : M.kind === "CHOCH_UP" ? "CH\u2191" : M.kind === "CHOCH_DOWN" ? "CH\u2193" : M.kind === "SWEEP_LOW" ? "\u6383\u4F4E" : "\u6383\u9AD8";
        return c.jsxs("g", { children: [c.jsx("line", { x1: Math.max(44, bl(Math.max(E, M.from ?? M.index - 8))), x2: Ll, y1: I(M.level), y2: I(M.level), stroke: pl, strokeWidth: "1", strokeDasharray: M.kind.startsWith("CHOCH") ? "3 2" : void 0 }), c.jsx("text", { x: Ll, y: Math.max(12, I(M.level) - 4), textAnchor: "middle", style: { fill: pl, fontSize: "8px", fontWeight: 700 }, children: El })] }, `${M.kind}-${M.index}-${Wl}`);
      }), c.jsx("text", { x: "44", y: "220", children: ((ft = W[0]) == null ? void 0 : ft.date) || "" }), c.jsx("text", { x: "690", y: "220", textAnchor: "end", children: (A == null ? void 0 : A.date) || "" })] }) }), c.jsxs("div", { className: "bt-stock-card-foot", children: [c.jsxs("span", { children: [W.length, " \u6839 K \u7DDA"] }), c.jsx("span", { children: "\u25CF \u9032\u5834" }), c.jsx("span", { children: "\u25CF \u51FA\u5834\uFF08\u7D05\u8667\u640D\uFF0F\u7DA0\u7372\u5229\uFF09" })] })] }, H.symbol);
    }) })] });
  }
  const Oy = "http://127.0.0.1:18001/api";
  yy.createRoot(document.getElementById("root")).render(c.jsx(Ty, { api: Oy }));
})();
