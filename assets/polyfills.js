/* لو المتصفح مانع التخزين (متصفحات التطبيقات أو الوضع الخاص) بنحوله لتخزين في الذاكرة
   عشان الأبلكيشن يفتح ويعمل بدل ما يقف خالص */
(function () {
  function shim(name) {
    var ok = true;
    try { var s = window[name]; s.setItem("__t", "1"); s.removeItem("__t"); } catch (e) { ok = false; }
    if (ok) return;
    var mem = {};
    var api = {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
      setItem: function (k, v) { mem[String(k)] = String(v); },
      removeItem: function (k) { delete mem[k]; },
      clear: function () { mem = {}; },
      key: function (i) { var ks = Object.keys(mem); return i < ks.length ? ks[i] : null; }
    };
    try { Object.defineProperty(window, name, { configurable: true, get: function () { return api; } }); } catch (e) {}
  }
  shim("localStorage");
  shim("sessionStorage");
})();
/* polyfills for older Android browsers — loaded before the app */
(function () {
  if (!Promise.allSettled) {
    Promise.allSettled = function (list) {
      return Promise.all((list || []).map(function (p) {
        return Promise.resolve(p).then(function (v) { return { status: "fulfilled", value: v }; },
          function (e) { return { status: "rejected", reason: e }; });
      }));
    };
  }
  if (!Array.prototype.at) {
    Object.defineProperty(Array.prototype, "at", {
      value: function (n) { n = Math.trunc(n) || 0; if (n < 0) n += this.length; return (n < 0 || n >= this.length) ? undefined : this[n]; },
      writable: true, configurable: true
    });
  }
  if (!Object.fromEntries) {
    Object.fromEntries = function (it) {
      var o = {};
      Array.from(it || []).forEach(function (kv) { o[kv[0]] = kv[1]; });
      return o;
    };
  }
  if (!String.prototype.replaceAll) {
    Object.defineProperty(String.prototype, "replaceAll", {
      value: function (a, b) { return this.split(a).join(b); },
      writable: true, configurable: true
    });
  }
  if (typeof structuredClone !== "function") {
    window.structuredClone = function (v) { return JSON.parse(JSON.stringify(v)); };
  }
  if (!Object.entries) {
    Object.entries = function (o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }); };
  }
  if (!Object.values) {
    Object.values = function (o) { return Object.keys(o).map(function (k) { return o[k]; }); };
  }
  if (!Array.prototype.flat) {
    Object.defineProperty(Array.prototype, "flat", {
      value: function (d) { var depth = d === undefined ? 1 : d; return this.reduce(function (a, v) { return a.concat((depth > 0 && Array.isArray(v)) ? v.flat(depth - 1) : v); }, []); },
      writable: true, configurable: true
    });
  }
  if (!Element.prototype.closest) {
    Element.prototype.closest = function (sel) {
      var el = this;
      while (el && el.nodeType === 1) { if (el.matches && el.matches(sel)) return el; el = el.parentElement; }
      return null;
    };
  }
})();
