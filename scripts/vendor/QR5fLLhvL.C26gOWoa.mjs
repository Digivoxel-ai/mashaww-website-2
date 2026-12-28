import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  I as r,
  O as i,
  P as a,
  R as o,
  _ as s,
  b as c,
  c as l,
  j as u,
  l as d,
  o as f,
  p,
  s as m,
  w as h,
  y as g,
} from "./react.iNMCLRE-.mjs";
import {
  M as _,
  S as v,
  Z as y,
  at as b,
  i as x,
  o as S,
  ot as C,
  q as w,
  t as T,
  tt as ee,
} from "./motion.BnyVzGcg.mjs";
import {
  A as E,
  C as D,
  Ct as O,
  I as k,
  L as A,
  O as j,
  Q as M,
  R as N,
  S as P,
  T as F,
  W as I,
  _t as L,
  a as R,
  b as z,
  bt as te,
  d as ne,
  dt as B,
  ht as re,
  it as V,
  k as ie,
  p as H,
  r as U,
  s as ae,
  u as oe,
  vt as W,
  w as G,
  x as K,
  y as se,
} from "./framer.6pQtWwyR.mjs";
import { S as ce, _ as le, g as ue, h as de, v as fe, x as pe } from "./shared-lib.CDMvOAQt.mjs";
function me(e, t, n) {
  return Math.max(e, Math.min(t, n));
}
var he,
  ge,
  _e,
  q,
  ve,
  ye,
  be = e(() => {
    (r(),
      (he = class {
        advance(e) {
          if (!this.isRunning) return;
          let t = !1;
          if (this.lerp)
            ((this.value = (function (e, t, n, r) {
              return (function (e, t, n) {
                return (1 - n) * e + n * t;
              })(e, t, 1 - Math.exp(-n * r));
            })(this.value, this.to, 60 * this.lerp, e)),
              Math.round(this.value) === this.to && ((this.value = this.to), (t = !0)));
          else {
            this.currentTime += e;
            let n = me(0, this.currentTime / this.duration, 1);
            t = n >= 1;
            let r = t ? 1 : this.easing(n);
            this.value = this.from + (this.to - this.from) * r;
          }
          (t && this.stop(), this.onUpdate?.(this.value, t));
        }
        stop() {
          this.isRunning = !1;
        }
        fromTo(
          e,
          t,
          { lerp: n = 0.1, duration: r = 1, easing: i = (e) => e, onStart: a, onUpdate: o }
        ) {
          ((this.from = this.value = e),
            (this.to = t),
            (this.lerp = n),
            (this.duration = r),
            (this.easing = i),
            (this.currentTime = 0),
            (this.isRunning = !0),
            a?.(),
            (this.onUpdate = o));
        }
      }),
      (ge = class {
        constructor({ wrapper: e, content: t, autoResize: n = !0, debounce: r = 250 } = {}) {
          ((this.wrapper = e),
            (this.content = t),
            n &&
              ((this.debouncedResize = (function (e, t) {
                let n;
                return function () {
                  let r = arguments,
                    i = this;
                  (clearTimeout(n),
                    (n = setTimeout(function () {
                      e.apply(i, r);
                    }, t)));
                };
              })(this.resize, r)),
              this.wrapper === o
                ? o.addEventListener(`resize`, this.debouncedResize, !1)
                : ((this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize)),
                  this.wrapperResizeObserver.observe(this.wrapper)),
              (this.contentResizeObserver = new ResizeObserver(this.debouncedResize)),
              this.contentResizeObserver.observe(this.content)),
            this.resize());
        }
        destroy() {
          (this.wrapperResizeObserver?.disconnect(),
            this.contentResizeObserver?.disconnect(),
            o.removeEventListener(`resize`, this.debouncedResize, !1));
        }
        resize = () => {
          (this.onWrapperResize(), this.onContentResize());
        };
        onWrapperResize = () => {
          this.wrapper === o
            ? ((this.width = o.innerWidth), (this.height = o.innerHeight))
            : ((this.width = this.wrapper.clientWidth), (this.height = this.wrapper.clientHeight));
        };
        onContentResize = () => {
          this.wrapper === o
            ? ((this.scrollHeight = this.content.scrollHeight),
              (this.scrollWidth = this.content.scrollWidth))
            : ((this.scrollHeight = this.wrapper.scrollHeight),
              (this.scrollWidth = this.wrapper.scrollWidth));
        };
        get limit() {
          return { x: this.scrollWidth - this.width, y: this.scrollHeight - this.height };
        }
      }),
      (_e = class {
        constructor() {
          this.events = {};
        }
        emit(e, ...t) {
          let n = this.events[e] || [];
          for (let e = 0, r = n.length; e < r; e++) n[e](...t);
        }
        on(e, t) {
          return (
            this.events[e]?.push(t) || (this.events[e] = [t]),
            () => {
              this.events[e] = this.events[e]?.filter((e) => t !== e);
            }
          );
        }
        off(e, t) {
          this.events[e] = this.events[e]?.filter((e) => t !== e);
        }
        destroy() {
          this.events = {};
        }
      }),
      (q = 100 / 6),
      (ve = class {
        constructor(e, { wheelMultiplier: t = 1, touchMultiplier: n = 1 }) {
          ((this.element = e),
            (this.wheelMultiplier = t),
            (this.touchMultiplier = n),
            (this.touchStart = { x: null, y: null }),
            (this.emitter = new _e()),
            o.addEventListener(`resize`, this.onWindowResize, !1),
            this.onWindowResize(),
            this.element.addEventListener(`wheel`, this.onWheel, { passive: !1 }),
            this.element.addEventListener(`touchstart`, this.onTouchStart, { passive: !1 }),
            this.element.addEventListener(`touchmove`, this.onTouchMove, { passive: !1 }),
            this.element.addEventListener(`touchend`, this.onTouchEnd, { passive: !1 }));
        }
        on(e, t) {
          return this.emitter.on(e, t);
        }
        destroy() {
          (this.emitter.destroy(),
            o.removeEventListener(`resize`, this.onWindowResize, !1),
            this.element.removeEventListener(`wheel`, this.onWheel, { passive: !1 }),
            this.element.removeEventListener(`touchstart`, this.onTouchStart, { passive: !1 }),
            this.element.removeEventListener(`touchmove`, this.onTouchMove, { passive: !1 }),
            this.element.removeEventListener(`touchend`, this.onTouchEnd, { passive: !1 }));
        }
        onTouchStart = (e) => {
          let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e;
          ((this.touchStart.x = t),
            (this.touchStart.y = n),
            (this.lastDelta = { x: 0, y: 0 }),
            this.emitter.emit(`scroll`, { deltaX: 0, deltaY: 0, event: e }));
        };
        onTouchMove = (e) => {
          let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e,
            r = -(t - this.touchStart.x) * this.touchMultiplier,
            i = -(n - this.touchStart.y) * this.touchMultiplier;
          ((this.touchStart.x = t),
            (this.touchStart.y = n),
            (this.lastDelta = { x: r, y: i }),
            this.emitter.emit(`scroll`, { deltaX: r, deltaY: i, event: e }));
        };
        onTouchEnd = (e) => {
          this.emitter.emit(`scroll`, {
            deltaX: this.lastDelta.x,
            deltaY: this.lastDelta.y,
            event: e,
          });
        };
        onWheel = (e) => {
          let { deltaX: t, deltaY: n, deltaMode: r } = e;
          ((t *= r === 1 ? q : r === 2 ? this.windowWidth : 1),
            (n *= r === 1 ? q : r === 2 ? this.windowHeight : 1),
            (t *= this.wheelMultiplier),
            (n *= this.wheelMultiplier),
            this.emitter.emit(`scroll`, { deltaX: t, deltaY: n, event: e }));
        };
        onWindowResize = () => {
          ((this.windowWidth = o.innerWidth), (this.windowHeight = o.innerHeight));
        };
      }),
      (ye = class {
        constructor({
          wrapper: e = o,
          content: t = document.documentElement,
          wheelEventsTarget: n = e,
          eventsTarget: r = n,
          smoothWheel: i = !0,
          syncTouch: a = !1,
          syncTouchLerp: s = 0.075,
          touchInertiaMultiplier: c = 35,
          duration: l,
          easing: u = (e) => Math.min(1, 1.001 - 2 ** (-10 * e)),
          lerp: d = !l && 0.1,
          infinite: f = !1,
          orientation: p = `vertical`,
          gestureOrientation: m = `vertical`,
          touchMultiplier: h = 1,
          wheelMultiplier: g = 1,
          autoResize: _ = !0,
          prevent: v = !1,
          __experimental__naiveDimensions: y = !1,
        } = {}) {
          ((this.__isScrolling = !1),
            (this.__isStopped = !1),
            (this.__isLocked = !1),
            (this.onVirtualScroll = ({ deltaX: e, deltaY: t, event: n }) => {
              if (n.ctrlKey) return;
              let r = n.type.includes(`touch`),
                i = n.type.includes(`wheel`);
              if (
                ((this.isTouching = n.type === `touchstart` || n.type === `touchmove`),
                this.options.syncTouch &&
                  r &&
                  n.type === `touchstart` &&
                  !this.isStopped &&
                  !this.isLocked)
              )
                return void this.reset();
              let a = e === 0 && t === 0,
                o =
                  (this.options.gestureOrientation === `vertical` && t === 0) ||
                  (this.options.gestureOrientation === `horizontal` && e === 0);
              if (a || o) return;
              let s = n.composedPath();
              s = s.slice(0, s.indexOf(this.rootElement));
              let c = this.options.prevent;
              if (
                s.find(
                  (e) =>
                    (typeof c == `function` ? c?.(e) : c) ||
                    e.hasAttribute?.call(e, `data-lenis-prevent`) ||
                    (r && e.hasAttribute?.call(e, `data-lenis-prevent-touch`)) ||
                    (i && e.hasAttribute?.call(e, `data-lenis-prevent-wheel`)) ||
                    (e.classList?.contains(`lenis`) && !e.classList?.contains(`lenis-stopped`))
                )
              )
                return;
              if (this.isStopped || this.isLocked) return void n.preventDefault();
              if (!((this.options.syncTouch && r) || (this.options.smoothWheel && i)))
                return ((this.isScrolling = `native`), void this.animate.stop());
              n.preventDefault();
              let l = t;
              this.options.gestureOrientation === `both`
                ? (l = Math.abs(t) > Math.abs(e) ? t : e)
                : this.options.gestureOrientation === `horizontal` && (l = e);
              let u = r && this.options.syncTouch,
                d = r && n.type === `touchend` && Math.abs(l) > 5;
              (d && (l = this.velocity * this.options.touchInertiaMultiplier),
                this.scrollTo(
                  this.targetScroll + l,
                  Object.assign(
                    { programmatic: !1 },
                    u
                      ? { lerp: d ? this.options.syncTouchLerp : 1 }
                      : {
                          lerp: this.options.lerp,
                          duration: this.options.duration,
                          easing: this.options.easing,
                        }
                  )
                ));
            }),
            (this.onNativeScroll = () => {
              if (
                (clearTimeout(this.__resetVelocityTimeout),
                delete this.__resetVelocityTimeout,
                this.__preventNextNativeScrollEvent)
              )
                delete this.__preventNextNativeScrollEvent;
              else if (!1 === this.isScrolling || this.isScrolling === `native`) {
                let e = this.animatedScroll;
                ((this.animatedScroll = this.targetScroll = this.actualScroll),
                  (this.lastVelocity = this.velocity),
                  (this.velocity = this.animatedScroll - e),
                  (this.direction = Math.sign(this.animatedScroll - e)),
                  (this.isScrolling = `native`),
                  this.emit(),
                  this.velocity !== 0 &&
                    (this.__resetVelocityTimeout = setTimeout(() => {
                      ((this.lastVelocity = this.velocity),
                        (this.velocity = 0),
                        (this.isScrolling = !1),
                        this.emit());
                    }, 400)));
              }
            }),
            (o.lenisVersion = `1.1.2`),
            (e !== document.documentElement && e !== document.body) || (e = o),
            (this.options = {
              wrapper: e,
              content: t,
              wheelEventsTarget: n,
              eventsTarget: r,
              smoothWheel: i,
              syncTouch: a,
              syncTouchLerp: s,
              touchInertiaMultiplier: c,
              duration: l,
              easing: u,
              lerp: d,
              infinite: f,
              gestureOrientation: m,
              orientation: p,
              touchMultiplier: h,
              wheelMultiplier: g,
              autoResize: _,
              prevent: v,
              __experimental__naiveDimensions: y,
            }),
            (this.animate = new he()),
            (this.emitter = new _e()),
            (this.dimensions = new ge({ wrapper: e, content: t, autoResize: _ })),
            this.updateClassName(),
            (this.userData = {}),
            (this.time = 0),
            (this.velocity = this.lastVelocity = 0),
            (this.isLocked = !1),
            (this.isStopped = !1),
            (this.isScrolling = !1),
            (this.targetScroll = this.animatedScroll = this.actualScroll),
            this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll, !1),
            (this.virtualScroll = new ve(r, { touchMultiplier: h, wheelMultiplier: g })),
            this.virtualScroll.on(`scroll`, this.onVirtualScroll));
        }
        destroy() {
          (this.emitter.destroy(),
            this.options.wrapper.removeEventListener(`scroll`, this.onNativeScroll, !1),
            this.virtualScroll.destroy(),
            this.dimensions.destroy(),
            this.cleanUpClassName());
        }
        on(e, t) {
          return this.emitter.on(e, t);
        }
        off(e, t) {
          return this.emitter.off(e, t);
        }
        setScroll(e) {
          this.isHorizontal ? (this.rootElement.scrollLeft = e) : (this.rootElement.scrollTop = e);
        }
        resize() {
          this.dimensions.resize();
        }
        emit({ userData: e = {} } = {}) {
          ((this.userData = e), this.emitter.emit(`scroll`, this), (this.userData = {}));
        }
        reset() {
          ((this.isLocked = !1),
            (this.isScrolling = !1),
            (this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.lastVelocity = this.velocity = 0),
            this.animate.stop());
        }
        start() {
          this.isStopped && ((this.isStopped = !1), this.reset());
        }
        stop() {
          this.isStopped || ((this.isStopped = !0), this.animate.stop(), this.reset());
        }
        raf(e) {
          let t = e - (this.time || e);
          ((this.time = e), this.animate.advance(0.001 * t));
        }
        scrollTo(
          e,
          {
            offset: t = 0,
            immediate: n = !1,
            lock: r = !1,
            duration: i = this.options.duration,
            easing: a = this.options.easing,
            lerp: s = !i && this.options.lerp,
            onStart: c,
            onComplete: l,
            force: u = !1,
            programmatic: d = !0,
            userData: f = {},
          } = {}
        ) {
          if ((!this.isStopped && !this.isLocked) || u) {
            if ([`top`, `left`, `start`].includes(e)) e = 0;
            else if ([`bottom`, `right`, `end`].includes(e)) e = this.limit;
            else {
              let n;
              if (
                (typeof e == `string`
                  ? (n = document.querySelector(e))
                  : e != null && e.nodeType && (n = e),
                n)
              ) {
                if (this.options.wrapper !== o) {
                  let e = this.options.wrapper.getBoundingClientRect();
                  t -= this.isHorizontal ? e.left : e.top;
                }
                let r = n.getBoundingClientRect();
                e = (this.isHorizontal ? r.left : r.top) + this.animatedScroll;
              }
            }
            if (typeof e == `number`) {
              if (
                ((e += t),
                (e = Math.round(e)),
                this.options.infinite
                  ? d && (this.targetScroll = this.animatedScroll = this.scroll)
                  : (e = me(0, e, this.limit)),
                n)
              )
                return (
                  (this.animatedScroll = this.targetScroll = e),
                  this.setScroll(this.scroll),
                  this.reset(),
                  void (l == null || l(this))
                );
              e !== this.targetScroll &&
                (d || (this.targetScroll = e),
                this.animate.fromTo(this.animatedScroll, e, {
                  duration: i,
                  easing: a,
                  lerp: s,
                  onStart: () => {
                    (r && (this.isLocked = !0), (this.isScrolling = `smooth`), c?.(this));
                  },
                  onUpdate: (e, t) => {
                    ((this.isScrolling = `smooth`),
                      (this.lastVelocity = this.velocity),
                      (this.velocity = e - this.animatedScroll),
                      (this.direction = Math.sign(this.velocity)),
                      (this.animatedScroll = e),
                      this.setScroll(this.scroll),
                      d && (this.targetScroll = e),
                      t || this.emit({ userData: f }),
                      t &&
                        (this.reset(),
                        this.emit({ userData: f }),
                        l?.(this),
                        (this.__preventNextNativeScrollEvent = !0)));
                  },
                }));
            }
          }
        }
        get rootElement() {
          return this.options.wrapper === o ? document.documentElement : this.options.wrapper;
        }
        get limit() {
          return this.options.__experimental__naiveDimensions
            ? this.isHorizontal
              ? this.rootElement.scrollWidth - this.rootElement.clientWidth
              : this.rootElement.scrollHeight - this.rootElement.clientHeight
            : this.dimensions.limit[this.isHorizontal ? `x` : `y`];
        }
        get isHorizontal() {
          return this.options.orientation === `horizontal`;
        }
        get actualScroll() {
          return this.isHorizontal ? this.rootElement.scrollLeft : this.rootElement.scrollTop;
        }
        get scroll() {
          return this.options.infinite
            ? (function (e, t) {
                return ((e % t) + t) % t;
              })(this.animatedScroll, this.limit)
            : this.animatedScroll;
        }
        get progress() {
          return this.limit === 0 ? 1 : this.scroll / this.limit;
        }
        get isScrolling() {
          return this.__isScrolling;
        }
        set isScrolling(e) {
          this.__isScrolling !== e && ((this.__isScrolling = e), this.updateClassName());
        }
        get isStopped() {
          return this.__isStopped;
        }
        set isStopped(e) {
          this.__isStopped !== e && ((this.__isStopped = e), this.updateClassName());
        }
        get isLocked() {
          return this.__isLocked;
        }
        set isLocked(e) {
          this.__isLocked !== e && ((this.__isLocked = e), this.updateClassName());
        }
        get isSmooth() {
          return this.isScrolling === `smooth`;
        }
        get className() {
          let e = `lenis`;
          return (
            this.isStopped && (e += ` lenis-stopped`),
            this.isLocked && (e += ` lenis-locked`),
            this.isScrolling && (e += ` lenis-scrolling`),
            this.isScrolling === `smooth` && (e += ` lenis-smooth`),
            e
          );
        }
        updateClassName() {
          (this.cleanUpClassName(),
            (this.rootElement.className =
              `${this.rootElement.className} ${this.className}`.trim()));
        }
        cleanUpClassName() {
          this.rootElement.className = this.rootElement.className
            .replace(/lenis(-\w+)?/g, ``)
            .trim();
        }
      }));
  });
function xe(e) {
  let { intensity: t } = e,
    n = c(null);
  return (
    g(() => {
      if (n.current)
        try {
          n.current.scrollTo(0, { immediate: !0 });
        } catch (e) {
          console.error(`Error scrolling to top:`, e);
        }
    }, [n]),
    g(() => {
      let e = () => {
        try {
          let e = document.querySelector(`[data-frameruni-stop-scroll]`),
            t = document.documentElement,
            r = t && t.style && t.style.overflow === `hidden`;
          n.current && (e || r ? n.current.stop() : n.current.start());
        } catch (e) {
          console.error(`Error in checkForStopScroll:`, e);
        }
      };
      e();
      let t, r;
      try {
        ((t = new MutationObserver(e)),
          (r = new MutationObserver(e)),
          document &&
            document.documentElement &&
            (t.observe(document.documentElement, {
              childList: !0,
              subtree: !0,
              attributes: !0,
              attributeFilter: [`data-frameruni-stop-scroll`],
            }),
            r.observe(document.documentElement, { attributes: !0, attributeFilter: [`style`] })));
      } catch (e) {
        console.error(`Error setting up observers:`, e);
      }
      return () => {
        try {
          (t && t.disconnect(), r && r.disconnect());
        } catch (e) {
          console.error(`Error disconnecting observers:`, e);
        }
      };
    }, []),
    g(() => {
      try {
        if (!document) return;
        let e = document.getElementsByTagName(`*`);
        for (let t = 0; t < e.length; t++) {
          let n = e[t];
          if (n)
            try {
              let e = o.getComputedStyle(n);
              e &&
                e.getPropertyValue(`overflow`) === `auto` &&
                n.setAttribute(`data-lenis-prevent`, `true`);
            } catch (e) {
              console.error(`Error getting computed style:`, e);
            }
        }
      } catch (e) {
        console.error(`Error in overflow detection:`, e);
      }
    }, []),
    g(() => {
      try {
        if (typeof ye != `function`) {
          console.error(`Lenis is not available`);
          return;
        }
        n.current = new ye({ duration: (t || 10) / 10 });
        let e = (t) => {
            if (n.current)
              try {
                (n.current.raf(t), requestAnimationFrame(e));
              } catch (e) {
                console.error(`Error in animation frame:`, e);
              }
          },
          r = requestAnimationFrame(e);
        return () => {
          if ((cancelAnimationFrame(r), n.current))
            try {
              (n.current.destroy(), (n.current = null));
            } catch (e) {
              console.error(`Error destroying Lenis:`, e);
            }
        };
      } catch (e) {
        return (console.error(`Error initializing Lenis:`, e), () => {});
      }
    }, [t]),
    g(() => {
      try {
        if (!document || !n.current) return;
        let e = Array.from(document.querySelectorAll(`a[href]`) || [])
            .filter((e) => {
              if (!e) return !1;
              let t = e;
              if (!t.href) return !1;
              let n =
                  t.href.startsWith(o.location.origin) ||
                  t.href.startsWith(`./`) ||
                  t.href.startsWith(`/`),
                r = t.href.includes(`#`);
              return n && r;
            })
            .map((e) => {
              try {
                let t = e,
                  n = t.href.includes(`#`) ? `#${t.href.split(`#`).pop()}` : ``,
                  r = n ? decodeURIComponent(n) : ``,
                  i = 0;
                try {
                  if (r) {
                    let e = document.querySelector(r);
                    if (e) {
                      let t = o.getComputedStyle(e).scrollMarginTop;
                      i = (t && parseInt(t)) || 0;
                    }
                  }
                } catch (e) {
                  console.error(`Error finding target element:`, e);
                }
                return { href: n, scrollMargin: i, anchorElement: t };
              } catch (e) {
                return (console.error(`Error processing anchor:`, e), null);
              }
            })
            .filter(Boolean),
          t = (e, t, r) => {
            try {
              (e && e.preventDefault && e.preventDefault(),
                n.current && t && n.current.scrollTo(t, { offset: -(r || 0) }));
            } catch (e) {
              console.error(`Error in anchor click handler:`, e);
            }
          },
          r = e.map(
            ({ href: e, scrollMargin: n }) =>
              (r) =>
                t(r, e, n)
          );
        return (
          e.forEach(({ anchorElement: e }, t) => {
            e && r[t] && e.addEventListener(`click`, r[t]);
          }),
          () => {
            e.forEach(({ anchorElement: e }, t) => {
              e && r[t] && e.removeEventListener(`click`, r[t]);
            });
          }
        );
      } catch (e) {
        return (console.error(`Error setting up anchor links:`, e), () => {});
      }
    }, [n]),
    f(`div`, { style: e.style })
  );
}
var J,
  Se = e(() => {
    (r(),
      m(),
      I(),
      be(),
      h(),
      (J = W(
        xe,
        [
          `html.lenis { height: auto; }`,
          `.lenis.lenis-smooth { scroll-behavior: auto !important; }`,
          `.lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }`,
          `.lenis.lenis-stopped { overflow: hidden; }`,
          `.lenis.lenis-scrolling iframe { pointer-events: none; }`,
        ],
        ``
      )),
      (J.displayName = `Smooth Scroll`),
      F(J, {
        intensity: {
          title: `Intensity`,
          type: R.Number,
          defaultValue: 10,
          min: 0,
          description: `More components at [Framer University](https://frameruni.link/cc).`,
        },
      }));
  }),
  Ce,
  we,
  Te,
  Ee = e(() => {
    (I(),
      ie.loadFonts([`Inter-Bold`, `Inter-Black`, `Inter-BlackItalic`, `Inter-BoldItalic`]),
      (Ce = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/X5hj6qzcHUYv7h1390c8Rhm6550.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/cugnVhSraaRyANCaUtI5FV17wk.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/5HcVoGak8k5agFJSaKa4floXVu0.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/rZ5DdENNqIdFTIyQQiP5isO7M.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/P2Bw01CtL0b9wqygO0sSVogWbo.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/3ZmXbBKToJifDV9gwcifVd1tEY.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/gcnfba68tfm7qAyrWRCf9r34jg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (we = [
        `.framer-FwNfq .framer-styles-preset-9iyuwu:not(.rich-text-wrapper), .framer-FwNfq .framer-styles-preset-9iyuwu.rich-text-wrapper h2 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 30px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 700; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-FwNfq .framer-styles-preset-9iyuwu:not(.rich-text-wrapper), .framer-FwNfq .framer-styles-preset-9iyuwu.rich-text-wrapper h2 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 21px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 700; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-FwNfq .framer-styles-preset-9iyuwu:not(.rich-text-wrapper), .framer-FwNfq .framer-styles-preset-9iyuwu.rich-text-wrapper h2 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 700; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Te = `framer-FwNfq`));
  }),
  De,
  Oe,
  ke,
  Ae = e(() => {
    (I(),
      ie.loadFonts([
        `FS;Bebas Neue-regular`,
        `Inter-Black`,
        `Inter-BlackItalic`,
        `Inter-BoldItalic`,
      ]),
      (De = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Bebas Neue`,
              source: `fontshare`,
              style: `normal`,
              uiFamilyName: `Bebas Neue`,
              url: `../../assets/misc/2TXZKBJMJVP3NQX7K7MGJDQFMD4ZMJR7.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/X5hj6qzcHUYv7h1390c8Rhm6550.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/cugnVhSraaRyANCaUtI5FV17wk.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/5HcVoGak8k5agFJSaKa4floXVu0.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/rZ5DdENNqIdFTIyQQiP5isO7M.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/P2Bw01CtL0b9wqygO0sSVogWbo.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/3ZmXbBKToJifDV9gwcifVd1tEY.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/gcnfba68tfm7qAyrWRCf9r34jg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Oe = [
        `.framer-fl1tG .framer-styles-preset-f84m8b:not(.rich-text-wrapper), .framer-fl1tG .framer-styles-preset-f84m8b.rich-text-wrapper h1 { --framer-font-family: "Bebas Neue", "Bebas Neue Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 60px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 0.8em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-fl1tG .framer-styles-preset-f84m8b:not(.rich-text-wrapper), .framer-fl1tG .framer-styles-preset-f84m8b.rich-text-wrapper h1 { --framer-font-family: "Bebas Neue", "Bebas Neue Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 34px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 0.8em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-fl1tG .framer-styles-preset-f84m8b:not(.rich-text-wrapper), .framer-fl1tG .framer-styles-preset-f84m8b.rich-text-wrapper h1 { --framer-font-family: "Bebas Neue", "Bebas Neue Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 19px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 0.8em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (ke = `framer-fl1tG`));
  });
function je(e) {
  let { mode: t, start: n, end: r, value: i, decimals: a, commas: o, color: u, animation: f } = e,
    p = se.current() === se.canvas,
    m = e.tag,
    h = _[e.tag],
    b = t == "default",
    x = b ? n : i,
    S = b ? f.transition : e.transition,
    C = (e) => {
      let t = e.toFixed(a);
      return (o && (t = t.replace(/\B(?=(\d{3})+(?!\d))/g, `,`)), t);
    },
    [T, ee] = s(x),
    [E, D] = s(T),
    [O, k] = s(null),
    A = c(null),
    j = w(A, { once: !e.animation.replay, amount: `some` });
  y(i);
  let M = (e, t) => {
    p ||
      (O && O.stop(),
      D(t),
      k(
        v(e, t, {
          ...S,
          onUpdate: (e) => {
            ee(e);
          },
        })
      ));
  };
  return (
    g(() => {
      b && f.trigger == `appear` && M(n, r);
    }, []),
    g(() => {
      b && f.trigger == `layerInView` && (j ? M(n, r) : (O && O.stop(), ee(n)));
    }, [j]),
    g(() => {
      b || M(T, i);
    }, [i]),
    d(l, {
      children: [
        d(m, {
          style: {
            ...e.style,
            margin: 0,
            opacity: 0,
            pointerEvents: `none`,
            userSelect: `none`,
            textWrap: e.balance ? `balance` : void 0,
            fontVariantNumeric: e.monospace ? `tabular-nums` : void 0,
            textAlign: `center`,
            ...e.font,
          },
          children: [e.prefix, C(p ? x : E), e.suffix],
        }),
        d(h, {
          ref: A,
          style: {
            position: `absolute`,
            inset: 0,
            userSelect: e.userSelect ? `auto` : `none`,
            fontVariantNumeric: e.monospace ? `tabular-nums` : void 0,
            margin: 0,
            ...(u.mode == `solid`
              ? { color: u.color }
              : {
                  WebkitBackgroundClip: `text`,
                  WebkitTextFillColor: `transparent`,
                  backgroundImage: `linear-gradient(${u.angle}deg, ${u.startColor}, ${u.endColor})`,
                }),
            textDecoration: e.decoration,
            textWrap: e.balance ? `balance` : void 0,
            textAlign: `center`,
            ...e.font,
            ...e.style,
          },
          children: [e.prefix, C(p ? x : T), e.suffix],
        }),
      ],
    })
  );
}
var Me = e(() => {
    (m(),
      I(),
      h(),
      T(),
      (je.displayName = `Animated Number Counter`),
      F(je, {
        mode: {
          type: R.Enum,
          options: [`default`, `variants`],
          optionTitles: [`Default`, `Variants`],
          displaySegmentedControl: !0,
        },
        value: { type: R.Number, defaultValue: 0, hidden: (e) => e.mode !== `variants` },
        start: { type: R.Number, defaultValue: 0, hidden: (e) => e.mode !== "default" },
        end: { type: R.Number, defaultValue: 100, hidden: (e) => e.mode !== "default" },
        animation: {
          type: R.Object,
          icon: `effect`,
          hidden: (e) => e.mode !== "default",
          controls: {
            trigger: {
              type: R.Enum,
              defaultValue: `layerInView`,
              options: [`appear`, `layerInView`],
              optionTitles: [`Appear`, `Layer in View`],
              displaySegmentedControl: !0,
              segmentedControlDirection: `vertical`,
            },
            replay: {
              type: R.Boolean,
              defaultValue: !0,
              hidden(e) {
                return e.trigger !== `layerInView`;
              },
            },
            transition: {
              type: R.Transition,
              defaultValue: { type: `spring`, duration: 1, bounce: 0 },
            },
          },
        },
        transition: {
          type: R.Transition,
          defaultValue: { type: `spring`, duration: 1, bounce: 0 },
          hidden: (e) => e.mode !== `variants`,
        },
        decimals: {
          type: R.Enum,
          defaultValue: 0,
          options: [0, 1, 2, 3],
          optionTitles: [`Off`, `1`, `2`, `3`],
          displaySegmentedControl: !0,
        },
        commas: { type: R.Boolean, defaultValue: !0 },
        font: {
          type: `font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 16, lineHeight: 1 },
        },
        color: {
          type: R.Object,
          controls: {
            mode: {
              type: R.Enum,
              defaultValue: `solid`,
              options: [`solid`, `gradient`],
              optionTitles: [`Solid`, `Gradient`],
              displaySegmentedControl: !0,
            },
            color: { type: R.Color, defaultValue: `#000`, hidden: (e) => e.mode !== `solid` },
            startColor: {
              type: R.Color,
              defaultValue: `#000`,
              hidden: (e) => e.mode !== `gradient`,
            },
            endColor: { type: R.Color, defaultValue: `#FFF`, hidden: (e) => e.mode !== `gradient` },
            angle: {
              type: R.Number,
              defaultValue: 180,
              min: -360,
              max: 360,
              unit: `°`,
              hidden: (e) => e.mode !== `gradient`,
            },
          },
        },
        prefix: { type: R.String, placeholder: `Prefix` },
        suffix: { type: R.String, placeholder: `Suffix` },
        decoration: {
          type: R.Enum,
          defaultValue: `none`,
          options: [`none`, `underline`, `line-through`],
          optionTitles: [`None`, `Underline`, `Strikethrough`],
        },
        balance: { type: R.Boolean, defaultValue: !1 },
        userSelect: { type: R.Boolean, defaultValue: !0 },
        tag: {
          type: R.Enum,
          defaultValue: `p`,
          displaySegmentedControl: !0,
          options: [`h1`, `h2`, `h3`, `p`],
          optionTitles: [`H1`, `H2`, `H3`, `P`],
        },
        monospace: {
          type: R.Boolean,
          defaultValue: !1,
          description: `More components at [Framer University](https://frameruni.link/cc).`,
        },
      }));
  }),
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He = e(() => {
    (m(),
      I(),
      T(),
      h(),
      Me(),
      Ee(),
      (Ne = k(je)),
      (Pe = `framer-1LKLJ`),
      (Fe = { oQVblIedv: `framer-v-rpgt5u` }),
      (Ie = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Le = ({ value: e, children: n }) => {
        let r = t(S),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return f(S.Provider, { value: a, children: n });
      }),
      (Re = _.create(a)),
      (ze = ({ end: e, height: t, id: n, start: r, suffix: i, title: a, width: o, ...s }) => ({
        ...s,
        OQ95pT60v: a ?? s.OQ95pT60v ?? `NIGHTS CREATED `,
        WlfwEPMLj: i ?? s.WlfwEPMLj ?? `+`,
        Xs6jlbFsP: e ?? s.Xs6jlbFsP ?? 80,
        yZXHy2HVX: r ?? s.yZXHy2HVX ?? 8,
      })),
      (Be = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ve = W(
        p(function (e, t) {
          let r = c(null),
            i = t ?? r,
            o = n(),
            { activeLocale: s, setLocale: l } = B();
          V();
          let {
              style: u,
              className: p,
              layoutId: m,
              variant: h,
              yZXHy2HVX: g,
              Xs6jlbFsP: v,
              WlfwEPMLj: y,
              OQ95pT60v: b,
              ...S
            } = ze(e),
            {
              baseVariant: C,
              classNames: w,
              clearLoadingGesture: T,
              gestureHandlers: ee,
              gestureVariant: E,
              isLoading: D,
              setGestureState: O,
              setVariant: k,
              variants: A,
            } = L({ defaultVariant: `oQVblIedv`, ref: i, variant: h, variantClassNames: Fe }),
            M = Be(e, A),
            N = j(Pe, Te);
          return f(x, {
            id: m ?? o,
            children: f(Re, {
              animate: A,
              initial: !1,
              children: f(Le, {
                value: Ie,
                children: d(_.div, {
                  ...S,
                  ...ee,
                  className: j(N, `framer-rpgt5u`, p, w),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: M,
                  layoutId: `oQVblIedv`,
                  ref: i,
                  style: { backgroundColor: `rgba(8, 8, 8, 0.5)`, ...u },
                  children: [
                    f(U, {
                      children: f(P, {
                        className: `framer-d76q6-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layoutDependency: M,
                        layoutId: `VMs83cUsN-container`,
                        nodeId: `VMs83cUsN`,
                        rendersWithMotion: !0,
                        scopeId: `iTqrW4N2r`,
                        children: f(je, {
                          animation: {
                            replay: !1,
                            transition: { bounce: 0, delay: 0, duration: 2, type: `spring` },
                            trigger: `layerInView`,
                          },
                          balance: !1,
                          color: {
                            angle: 180,
                            color: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                            endColor: `rgb(255, 255, 255)`,
                            mode: `solid`,
                            startColor: `rgb(0, 0, 0)`,
                          },
                          commas: v !== 2019,
                          decimals: 0,
                          decoration: `none`,
                          end: v,
                          font: {
                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                            fontFeatureSettings: `'zero' on, 'tnum' on, 'cv06' on, 'cv13' on, 'cv07' on, 'cv05' on, 'cv10' on, 'cv12' on, 'cv08' on, 'cv11' on, 'cv04' on, 'cv03' on, 'cv02' on, 'cv09' on`,
                            fontSize: `128px`,
                            fontStyle: `normal`,
                            fontWeight: 600,
                            letterSpacing: `-10px`,
                            lineHeight: `148px`,
                          },
                          height: `100%`,
                          id: `VMs83cUsN`,
                          layoutId: `VMs83cUsN`,
                          mode: `default`,
                          monospace: !1,
                          prefix: ``,
                          start: g,
                          suffix: y,
                          tag: `p`,
                          transition: { bounce: 0, delay: 0, duration: 1, type: `spring` },
                          userSelect: !0,
                          value: 90,
                          width: `100%`,
                        }),
                      }),
                    }),
                    f(K, {
                      __fromCanvasComponent: !0,
                      children: f(a, {
                        children: f(_.p, {
                          className: `framer-styles-preset-9iyuwu`,
                          "data-styles-preset": `mBqipj6pz`,
                          dir: `auto`,
                          style: {
                            "--framer-text-color": `var(--extracted-1of0zx5, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                          },
                          children: `NIGHTS CREATED `,
                        }),
                      }),
                      className: `framer-xn7w4f`,
                      fonts: [`Inter`],
                      layoutDependency: M,
                      layoutId: `Cl76lnXN2`,
                      style: {
                        "--extracted-1of0zx5": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      text: b,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `.framer-1LKLJ.framer-1kwpgx5, .framer-1LKLJ .framer-1kwpgx5 { display: block; }`,
          `.framer-1LKLJ.framer-rpgt5u { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
          `.framer-1LKLJ .framer-d76q6-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-1LKLJ .framer-xn7w4f { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          ...we,
        ],
        `framer-1LKLJ`
      )),
      (Ve.displayName = `nIGHTS CREATED`),
      (Ve.defaultProps = { height: 192, width: 252 }),
      F(Ve, {
        yZXHy2HVX: { defaultValue: 8, title: `Start`, type: R.Number },
        onyZXHy2HVXChange: { changes: `yZXHy2HVX`, type: R.ChangeHandler },
        Xs6jlbFsP: { defaultValue: 80, title: `End`, type: R.Number },
        onXs6jlbFsPChange: { changes: `Xs6jlbFsP`, type: R.ChangeHandler },
        WlfwEPMLj: { defaultValue: `+`, placeholder: `Suffix`, title: `Suffix`, type: R.String },
        onWlfwEPMLjChange: { changes: `WlfwEPMLj`, type: R.ChangeHandler },
        OQ95pT60v: {
          defaultValue: `NIGHTS CREATED `,
          displayTextArea: !1,
          title: `Title`,
          type: R.String,
        },
        onOQ95pT60vChange: { changes: `OQ95pT60v`, type: R.ChangeHandler },
      }),
      G(
        Ve,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/gazZKZuUEtvr9ULhdA4SprP0AZ0.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/pe8RoujoPxuTZhqoNzYqHX2MXA.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/teGhWnhH3bCqefKGsIsqFy3hK8.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/qQHxgTnEk6Czu1yW4xS82HQWFOk.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/MJ3N6lfN4iP5Um8rJGqLYl03tE.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/PfdOpgzFf7N2Uye9JX7xRKYTgSc.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/0SEEmmWc3vovhaai4RlRQSWRrz0.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Ne,
          ...A(Ce),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }),
  Ue,
  We,
  Ge,
  Ke,
  qe = e(() => {
    (m(),
      I(),
      h(),
      (Ue = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 17 3 L 14.5 3 C 12 3 10 5 10 7.5 L 10 10 L 7 10 L 7 14 L 10 14 L 10 21 L 14 21 L 14 14 L 16.5 14 L 17.5 10 L 14 10 L 14 7.5 C 14 7.2 14.2 7 14.5 7 L 17 7 Z" fill="transparent" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--1df8v9o, rgb(0,0,0))"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (We = p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? f(_.div, { ...a, layoutId: r, ref: t }) : f(`div`, { ...a, ref: t });
      })),
      (Ge = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        n2nHSaXfp: n ?? i.n2nHSaXfp ?? `rgb(0, 0, 0)`,
      })),
      (Ke = W(
        p(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, n2nHSaXfp: o, ...s } = Ge(e);
          return f(We, {
            ...s,
            className: j(`framer-1DFoq`, r),
            layoutId: i,
            ref: t,
            style: { "--1df8v9o": o, ...n },
          });
        }),
        [
          `.framer-1DFoq { -webkit-mask: ${Ue}; aspect-ratio: 1; background-color: var(--1df8v9o); mask: ${Ue}; width: 24px; }`,
        ],
        `framer-1DFoq`
      )),
      (Ke.displayName = `Soundcloud`),
      F(Ke, {
        n2nHSaXfp: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: R.Color },
      }));
  }),
  Je,
  Ye,
  Xe,
  Ze,
  Qe = e(() => {
    (m(),
      I(),
      h(),
      (Je = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 6 3 L 18 3 C 19.7 3 21 4.3 21 6 L 21 18 C 21 19.7 19.7 21 18 21 L 6 21 C 4.3 21 3 19.7 3 18 L 3 6 C 3 4.3 4.3 3 6 3 Z M 8 11 L 8 16 M 8 8 L 8 8.01 M 12 16 L 12 11 M 16 16 L 16 13 C 16 11 12 11 12 13" fill="transparent" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--1df8v9o, rgb(0,0,0))"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (Ye = p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? f(_.div, { ...a, layoutId: r, ref: t }) : f(`div`, { ...a, ref: t });
      })),
      (Xe = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        n2nHSaXfp: n ?? i.n2nHSaXfp ?? `rgb(0, 0, 0)`,
      })),
      (Ze = W(
        p(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, n2nHSaXfp: o, ...s } = Xe(e);
          return f(Ye, {
            ...s,
            className: j(`framer-dt5KQ`, r),
            layoutId: i,
            ref: t,
            style: { "--1df8v9o": o, ...n },
          });
        }),
        [
          `.framer-dt5KQ { -webkit-mask: ${Je}; aspect-ratio: 1; background-color: var(--1df8v9o); mask: ${Je}; width: 24px; }`,
        ],
        `framer-dt5KQ`
      )),
      (Ze.displayName = `Spotify`),
      F(Ze, {
        n2nHSaXfp: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: R.Color },
      }));
  }),
  $e,
  et,
  tt,
  nt,
  rt = e(() => {
    (m(),
      I(),
      h(),
      ($e = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0.5 13 C -0.167 9.333 -0.167 6 0.5 3 C 0.767 1.533 1.6 0.7 3 0.5 C 8.333 -0.167 13.667 -0.167 19 0.5 C 20.4 0.7 21.233 1.533 21.5 3 C 22.167 6 22.167 9.333 21.5 13 C 21.233 14.467 20.4 15.3 19 15.5 C 13.667 16.167 8.333 16.167 3 15.5 C 1.6 15.3 0.767 14.467 0.5 13 Z M 8.5 4.5 L 8.5 11.5 L 14.5 8 Z" fill="transparent" height="16px" id="IL5LaBUiM" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--1df8v9o, rgb(0,0,0))" transform="translate(1 4)" width="22px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (et = p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? f(_.div, { ...a, layoutId: r, ref: t }) : f(`div`, { ...a, ref: t });
      })),
      (tt = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        n2nHSaXfp: n ?? i.n2nHSaXfp ?? `rgb(0, 0, 0)`,
      })),
      (nt = W(
        p(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, n2nHSaXfp: o, ...s } = tt(e);
          return f(et, {
            ...s,
            className: j(`framer-IHk45`, r),
            layoutId: i,
            ref: t,
            style: { "--1df8v9o": o, ...n },
          });
        }),
        [
          `.framer-IHk45 { -webkit-mask: ${$e}; aspect-ratio: 1; background-color: var(--1df8v9o); mask: ${$e}; width: 24px; }`,
        ],
        `framer-IHk45`
      )),
      (nt.displayName = `Youtube`),
      F(nt, {
        n2nHSaXfp: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: R.Color },
      }));
  });
function it(e, t) {
  let n = t ?? (o === void 0 ? null : o);
  if (!n) return;
  let r = () => (n === o ? o.scrollY || document.documentElement.scrollTop || 0 : n.scrollTop),
    i = (e) => {
      n === o ? o.scrollTo(0, e) : (n.scrollTop = e);
    },
    a = r();
  if (a <= 0) return;
  let s = Math.max(e, 0.05) * 1e3,
    c = performance.now(),
    l = (e) => 1 - (1 - e) ** 3;
  function u(e) {
    let t = e - c,
      n = Math.min(t / s, 1),
      r = l(n);
    (i(a * (1 - r)), n < 1 ? requestAnimationFrame(u) : i(0));
  }
  requestAnimationFrame(u);
}
function at(e) {
  let t = e;
  for (; t && t.parentElement; ) {
    t = t.parentElement;
    let e = o.getComputedStyle(t).overflowY;
    if ((e === `auto` || e === `scroll`) && t.scrollHeight > t.clientHeight) return t;
  }
  return o;
}
function ot() {
  let [e, t] = s(o === void 0 ? 1200 : o.innerWidth);
  return (
    g(() => {
      if (o === void 0) return;
      let e = () => t(o.innerWidth);
      return (o.addEventListener(`resize`, e), () => o.removeEventListener(`resize`, e));
    }, []),
    e
  );
}
function st(e) {
  let {
      brandLogoText: t,
      ticketBadge: r,
      headingLine1: l,
      headingLine2: p,
      location: m,
      ticketNumber: h,
      smallLabel: v,
      interactionLabel: x,
      backgroundColor: S,
      ticketColor: w,
      primaryTextColor: T,
      secondaryTextColor: E,
      accentColor: D,
      borderColor: O,
      ticketWidth: k,
      ticketHeight: A,
      borderRadius: j,
      tearAnimationDuration: M,
      enableHoverTilt: N,
      enableHoverGlow: P,
      scrollToTopOnClick: F,
      scrollAnimationDuration: I,
    } = e,
    L = c(null),
    [R, z] = s(`idle`),
    [te, ne] = s(!1),
    B = ee(),
    re = ot(),
    V = re < 520,
    ie = re >= 520 && re < 900,
    H = y(0),
    U = y(0),
    ae = 2.5,
    oe = C(H, [-0.5, 0.5], [-2.5, ae]),
    W = b(C(U, [-0.5, 0.5], [ae, -2.5]), { stiffness: 260, damping: 24, mass: 0.4 }),
    G = b(oe, { stiffness: 260, damping: 24, mass: 0.4 }),
    K = i(
      (e) => {
        if (!N || V || R !== `idle`) return;
        let t = e.currentTarget.getBoundingClientRect();
        (H.set((e.clientX - t.left) / t.width - 0.5), U.set((e.clientY - t.top) / t.height - 0.5));
      },
      [N, V, R, H, U]
    ),
    se = i(() => {
      (ne(!1), H.set(0), U.set(0), W.jump(0), G.jump(0));
    }, [H, U, W, G]),
    ce = c([]);
  g(
    () => () => {
      ce.current.forEach((e) => o.clearTimeout(e));
    },
    []
  );
  let le = i(() => {
      if (!F) return;
      let e = at(L.current);
      it(I, e === o ? o : e);
    }, [F, I]),
    ue = i(() => {
      if (R !== `idle`) return;
      if (B) {
        z(`revealed`);
        let e = o.setTimeout(() => {
          le();
          let e = o.setTimeout(() => z(`idle`), 400);
          ce.current.push(e);
        }, 180);
        ce.current.push(e);
        return;
      }
      let e = Math.max(M, 0.3) * 1e3 * 0.55,
        t = Math.max(M, 0.3) * 1e3 * 0.45;
      z(`pressed`);
      let n = o.setTimeout(() => z(`tearing`), 110),
        r = o.setTimeout(() => z(`revealed`), 110 + e),
        i = o.setTimeout(
          () => {
            le();
          },
          110 + e + t * 0.4
        ),
        a = o.setTimeout(
          () => {
            (z(`idle`), H.set(0), U.set(0), W.jump(0), G.jump(0));
          },
          110 + e + t + 500
        );
      ce.current.push(n, r, i, a);
    }, [R, B, M, le, H, U, W, G]),
    de = i(
      (e) => {
        (e.key === `Enter` || e.key === ` ` || e.key === `Spacebar`) && (e.preventDefault(), ue());
      },
      [ue]
    ),
    fe = V ? `62%` : `70%`,
    pe = V ? `38%` : `30%`,
    me = V
      ? `clamp(20px, 6vw, 26px)`
      : ie
        ? `clamp(26px, 3.4vw, 38px)`
        : `clamp(32px, 2.6vw, 46px)`,
    he = V ? 12 : 14,
    ge = V ? 9 : 10.5,
    _e = V ? 16 : ie ? 24 : 32,
    q = V ? 44 : 90,
    ve = V ? 130 : 260,
    ye = u(
      () =>
        R === `pressed`
          ? { x: 0, y: 0, rotate: 0, opacity: 1, filter: `blur(0px)` }
          : R === `tearing`
            ? { x: -q * 0.35, y: -4, rotate: -3.5, opacity: 1, filter: `blur(0.3px)` }
            : R === `revealed`
              ? { x: -ve, y: -14, rotate: -9, opacity: 0, filter: `blur(1px)` }
              : { x: 0, y: 0, rotate: 0, opacity: 1, filter: `blur(0px)` },
      [R, q, ve]
    ),
    be = u(
      () =>
        R === `pressed`
          ? { x: 0, y: 0, rotate: 0, opacity: 1, filter: `blur(0px)` }
          : R === `tearing`
            ? { x: q * 0.35, y: 4, rotate: 3.5, opacity: 1, filter: `blur(0.3px)` }
            : R === `revealed`
              ? { x: ve, y: 14, rotate: 9, opacity: 0, filter: `blur(1px)` }
              : { x: 0, y: 0, rotate: 0, opacity: 1, filter: `blur(0px)` },
      [R, q, ve]
    ),
    xe = R === `pressed` ? 0.975 : 1,
    J = [0.22, 0.61, 0.36, 1],
    Se = { duration: R === `tearing` ? Math.max(M, 0.3) * 0.55 : Math.max(M, 0.3) * 0.45, ease: J },
    Ce = +(R === `tearing`),
    we = N && !V && R === `idle`,
    Te = P && te && R === `idle`,
    Ee = R === `idle`,
    De = n();
  return f(`div`, {
    ref: L,
    style: {
      width: `100%`,
      height: `100%`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
      background: `transparent`,
      perspective: 1e3,
    },
    children: d(_.div, {
      role: `button`,
      tabIndex: 0,
      "aria-label": `${x} — tear the last ticket and return to the top of the page`,
      onClick: ue,
      onKeyDown: de,
      onMouseEnter: () => ne(!0),
      onMouseMove: K,
      onMouseLeave: se,
      animate: { scale: xe },
      transition: { duration: 0.15, ease: J },
      style: {
        position: `relative`,
        width: `100%`,
        maxWidth: k,
        height: V ? Math.max(A * 0.62, 130) : A,
        cursor: `pointer`,
        rotateX: we ? W : 0,
        rotateY: we ? G : 0,
        transformStyle: `preserve-3d`,
        backfaceVisibility: `hidden`,
        WebkitBackfaceVisibility: `hidden`,
        outline: `none`,
      },
      whileFocus: { scale: 1.002 },
      children: [
        f(_.div, {
          "aria-hidden": `true`,
          animate: {
            opacity: +!!Te,
            boxShadow: Te
              ? `0 24px 60px -20px rgba(0,0,0,0.75), 0 0 40px -10px ${D}33`
              : `0 10px 30px -18px rgba(0,0,0,0.6)`,
          },
          transition: { duration: 0.35, ease: J },
          style: { position: `absolute`, inset: 0, borderRadius: j, pointerEvents: `none` },
        }),
        d(_.div, {
          animate: ye,
          transition: Se,
          style: {
            position: `absolute`,
            top: 0,
            left: 0,
            bottom: 0,
            width: fe,
            background: w,
            border: `1px solid ${O}`,
            borderTopLeftRadius: j,
            borderBottomLeftRadius: j,
            borderRight: `none`,
            overflow: `hidden`,
            isolation: `isolate`,
            contain: `layout paint style`,
            display: `flex`,
            flexDirection: `column`,
            justifyContent: `space-between`,
            padding: _e,
            boxSizing: `border-box`,
            willChange: `transform, opacity, filter`,
            backfaceVisibility: `hidden`,
            WebkitBackfaceVisibility: `hidden`,
          },
          children: [
            f(lt, { radius: j, uid: `${De}-l`, visible: Ee }),
            f(ut, { color: E, style: { top: 10, left: 10 } }),
            f(ut, { color: E, style: { bottom: 10, left: 10 } }),
            f(_.div, {
              "aria-hidden": `true`,
              animate: { opacity: Ce },
              transition: { duration: 0.18, ease: `easeOut` },
              style: {
                position: `absolute`,
                top: 0,
                right: 0,
                bottom: 0,
                width: 3,
                background: D,
                boxShadow: `0 0 12px 2px ${D}`,
              },
            }),
            d(`div`, {
              style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                zIndex: 1,
              },
              children: [
                f(`span`, {
                  style: {
                    fontFamily: `'Helvetica Neue', Arial, sans-serif`,
                    fontWeight: 700,
                    letterSpacing: `0.18em`,
                    fontSize: he,
                    color: T,
                    textTransform: `uppercase`,
                  },
                  children: t,
                }),
                f(`span`, {
                  style: {
                    fontFamily: `'Helvetica Neue', Arial, sans-serif`,
                    fontWeight: 500,
                    letterSpacing: `0.14em`,
                    fontSize: ge,
                    color: E,
                    textTransform: `uppercase`,
                    border: `1px solid ${O}`,
                    borderRadius: 2,
                    padding: `3px 8px`,
                  },
                  children: r,
                }),
              ],
            }),
            f(`div`, {
              style: { zIndex: 1 },
              children: d(`div`, {
                style: {
                  fontFamily: `'Helvetica Neue', Arial, sans-serif`,
                  fontWeight: 600,
                  lineHeight: 1.02,
                  letterSpacing: `-0.01em`,
                  fontSize: me,
                  color: T,
                  textTransform: `uppercase`,
                },
                children: [
                  f(`div`, { children: l }),
                  f(`div`, {
                    children: p
                      .split(``)
                      .map((e, t) =>
                        t === p.length - 1 && (e === `.` || e === `!`)
                          ? f(`span`, { style: { color: D }, children: e }, t)
                          : f(a, { children: e }, t)
                      ),
                  }),
                ],
              }),
            }),
            d(`div`, {
              style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                zIndex: 1,
                borderTop: `1px solid ${O}`,
                paddingTop: V ? 8 : 12,
              },
              children: [
                f(`span`, {
                  style: {
                    fontFamily: `'Helvetica Neue', Arial, sans-serif`,
                    fontWeight: 500,
                    letterSpacing: `0.1em`,
                    fontSize: ge,
                    color: E,
                    textTransform: `uppercase`,
                  },
                  children: m,
                }),
                f(`span`, {
                  style: {
                    fontFamily: `'Helvetica Neue', Arial, sans-serif`,
                    fontWeight: 500,
                    letterSpacing: `0.1em`,
                    fontSize: ge,
                    color: E,
                    textTransform: `uppercase`,
                  },
                  children: h,
                }),
              ],
            }),
          ],
        }),
        R === `idle` &&
          f(`div`, {
            "aria-hidden": `true`,
            style: {
              position: `absolute`,
              top: 0,
              bottom: 0,
              left: fe,
              display: `flex`,
              alignItems: `stretch`,
              zIndex: 2,
              transform: `translateX(-0.5px)`,
            },
            children: f(dt, { color: O, backgroundColor: S, isMobile: V }),
          }),
        d(_.div, {
          animate: be,
          transition: Se,
          style: {
            position: `absolute`,
            top: 0,
            right: 0,
            bottom: 0,
            width: pe,
            background: w,
            border: `1px solid ${O}`,
            borderTopRightRadius: j,
            borderBottomRightRadius: j,
            borderLeft: `none`,
            overflow: `hidden`,
            isolation: `isolate`,
            contain: `layout paint style`,
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            justifyContent: `space-between`,
            padding: V ? `10px 8px` : `16px 14px`,
            boxSizing: `border-box`,
            willChange: `transform, opacity, filter`,
            backfaceVisibility: `hidden`,
            WebkitBackfaceVisibility: `hidden`,
          },
          children: [
            f(lt, { radius: j, uid: `${De}-r`, visible: Ee }),
            f(ut, { color: E, style: { top: 10, right: 10 } }),
            f(`span`, {
              style: {
                fontFamily: `'Helvetica Neue', Arial, sans-serif`,
                fontWeight: 500,
                letterSpacing: `0.14em`,
                fontSize: V ? 7.5 : 9,
                color: E,
                textTransform: `uppercase`,
                textAlign: `center`,
                zIndex: 1,
              },
              children: v,
            }),
            f(`div`, {
              style: {
                flex: 1,
                display: `flex`,
                alignItems: `center`,
                padding: V ? `6px 0` : `10px 0`,
                zIndex: 1,
              },
              children: f(ft, { color: E, height: V ? 46 : 84 }),
            }),
            f(_.div, {
              animate: { color: te && R === `idle` ? D : E, x: te && R === `idle` ? 2 : 0 },
              transition: { duration: 0.3, ease: J },
              style: {
                fontFamily: `'Helvetica Neue', Arial, sans-serif`,
                fontWeight: 600,
                letterSpacing: `0.08em`,
                fontSize: V ? 8.5 : 10.5,
                textTransform: `uppercase`,
                whiteSpace: `nowrap`,
                zIndex: 1,
              },
              children: x,
            }),
          ],
        }),
      ],
    }),
  });
}
var ct,
  lt,
  ut,
  dt,
  ft,
  pt = e(() => {
    (r(),
      m(),
      h(),
      T(),
      I(),
      (ct = [3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 4, 1, 1, 3, 2, 1, 2, 1, 3, 4, 1, 2, 1]),
      (lt = ({ radius: e, uid: t, visible: n }) => {
        let r = `noctra-grain-${t}`;
        return f(`div`, {
          "aria-hidden": `true`,
          style: {
            position: `absolute`,
            inset: 0,
            borderRadius: e,
            overflow: `hidden`,
            isolation: `isolate`,
            contain: `paint`,
            pointerEvents: `none`,
            opacity: n ? 0.05 : 0,
            transition: `opacity 0.16s ease-out`,
            willChange: `opacity`,
          },
          children: d(`svg`, {
            width: `100%`,
            height: `100%`,
            style: { display: `block`, mixBlendMode: `overlay` },
            children: [
              d(`filter`, {
                id: r,
                children: [
                  f(`feTurbulence`, {
                    type: `fractalNoise`,
                    baseFrequency: `0.9`,
                    numOctaves: `2`,
                    stitchTiles: `stitch`,
                  }),
                  f(`feColorMatrix`, { type: `saturate`, values: `0` }),
                ],
              }),
              f(`rect`, { width: `100%`, height: `100%`, filter: `url(#${r})` }),
            ],
          }),
        });
      }),
      (ut = ({ color: e, style: t }) =>
        d(`div`, {
          "aria-hidden": `true`,
          style: { position: `absolute`, width: 10, height: 10, ...t },
          children: [
            f(`div`, {
              style: {
                position: `absolute`,
                top: `50%`,
                left: 0,
                width: `100%`,
                height: 1,
                background: e,
                opacity: 0.5,
              },
            }),
            f(`div`, {
              style: {
                position: `absolute`,
                left: `50%`,
                top: 0,
                height: `100%`,
                width: 1,
                background: e,
                opacity: 0.5,
              },
            }),
            f(`div`, {
              style: {
                position: `absolute`,
                top: `50%`,
                left: `50%`,
                width: 3,
                height: 3,
                borderRadius: `50%`,
                border: `1px solid ${e}`,
                transform: `translate(-50%, -50%)`,
                opacity: 0.6,
              },
            }),
          ],
        })),
      (dt = ({ color: e, backgroundColor: t, isMobile: n }) =>
        d(`div`, {
          "aria-hidden": `true`,
          style: {
            position: `relative`,
            width: 1,
            alignSelf: `stretch`,
            flexShrink: 0,
            backgroundImage: `repeating-linear-gradient(to bottom, ${e} 0, ${e} 4px, transparent 4px, transparent 10px)`,
            opacity: 0.55,
          },
          children: [
            f(`div`, {
              style: {
                position: `absolute`,
                top: -9,
                left: `50%`,
                width: 16,
                height: 16,
                borderRadius: `50%`,
                background: t,
                transform: `translateX(-50%)`,
              },
            }),
            f(`div`, {
              style: {
                position: `absolute`,
                bottom: -9,
                left: `50%`,
                width: 16,
                height: 16,
                borderRadius: `50%`,
                background: t,
                transform: `translateX(-50%)`,
              },
            }),
          ],
        })),
      (ft = ({ color: e, height: t }) =>
        f(`div`, {
          "aria-hidden": `true`,
          style: {
            display: `flex`,
            flexDirection: `column`,
            gap: 2,
            width: `100%`,
            height: t,
            justifyContent: `center`,
          },
          children: ct.map((t, n) =>
            f(`div`, { style: { width: `100%`, height: t, background: e, opacity: 0.85 } }, n)
          ),
        })),
      F(st, {
        brandLogoText: { type: R.String, title: `Brand Logo Text`, defaultValue: `NOCTRA` },
        ticketBadge: { type: R.String, title: `Ticket Badge`, defaultValue: `ADMIT ONE` },
        headingLine1: { type: R.String, title: `Heading Line 1`, defaultValue: `SEE YOU` },
        headingLine2: { type: R.String, title: `Heading Line 2`, defaultValue: `AFTER DARK.` },
        location: { type: R.String, title: `Location`, defaultValue: `CAIRO / EGYPT` },
        ticketNumber: { type: R.String, title: `Ticket Number`, defaultValue: `NIGHT / 001` },
        smallLabel: { type: R.String, title: `Small Label`, defaultValue: `VALID AFTER DARK` },
        interactionLabel: {
          type: R.String,
          title: `Interaction Label`,
          defaultValue: `TEAR HERE ↗`,
        },
        backgroundColor: { type: R.Color, title: `Background`, defaultValue: `#080808` },
        ticketColor: { type: R.Color, title: `Ticket Color`, defaultValue: `#111111` },
        primaryTextColor: { type: R.Color, title: `Primary Text`, defaultValue: `#F2F1ED` },
        secondaryTextColor: { type: R.Color, title: `Secondary Text`, defaultValue: `#777777` },
        accentColor: { type: R.Color, title: `Accent Color`, defaultValue: `#9AFF47` },
        borderColor: { type: R.Color, title: `Border Color`, defaultValue: `#242424` },
        ticketWidth: {
          type: R.Number,
          title: `Ticket Width`,
          defaultValue: 900,
          min: 320,
          max: 1600,
          step: 10,
        },
        ticketHeight: {
          type: R.Number,
          title: `Ticket Height`,
          defaultValue: 280,
          min: 140,
          max: 480,
          step: 5,
        },
        borderRadius: {
          type: R.Number,
          title: `Border Radius`,
          defaultValue: 4,
          min: 0,
          max: 40,
          step: 1,
        },
        tearAnimationDuration: {
          type: R.Number,
          title: `Tear Duration (s)`,
          defaultValue: 0.8,
          min: 0.3,
          max: 2,
          step: 0.05,
        },
        enableHoverTilt: { type: R.Boolean, title: `Hover Tilt`, defaultValue: !0 },
        enableHoverGlow: { type: R.Boolean, title: `Hover Glow`, defaultValue: !0 },
        scrollToTopOnClick: { type: R.Boolean, title: `Scroll To Top`, defaultValue: !0 },
        scrollAnimationDuration: {
          type: R.Number,
          title: `Scroll Duration (s)`,
          defaultValue: 0.9,
          min: 0.2,
          max: 2.5,
          step: 0.05,
        },
      }));
  });
function mt() {
  return u(() => {
    let e = yt.split(`,`).map(Number),
      t = [];
    for (let n = 0; n < e.length; n += 2) t.push({ x: e[n], y: e[n + 1] });
    return t;
  }, []);
}
function ht(e) {
  let {
      headerText: t,
      footerText: n,
      accentColor: r,
      mapDotColor: i,
      targetX: a,
      targetY: o,
      mapScale: s,
      mapOffsetX: c,
      mapOffsetY: l,
      dotSize: u,
      backgroundColor: p,
      transparentBackground: m,
      enableCrosshairPulse: h,
      pulseSpeed: g,
      headerFontSize: v,
      headerFontColor: y,
      headerLetterSpacing: b,
      headerFontWeight: x,
      headerFontFamily: S,
      footerFontSize: C,
      footerFontColor: w,
      footerLetterSpacing: T,
      footerFontWeight: ee,
      footerFontFamily: E,
    } = e,
    D = mt(),
    O = _t * 10,
    k = vt * 10,
    A = (a / 100) * O,
    j = (o / 100) * k;
  return d(`div`, {
    style: {
      width: `100%`,
      height: `100%`,
      position: `relative`,
      background: m ? `transparent` : p,
      display: `flex`,
      flexDirection: `column`,
      overflow: `hidden`,
      fontFamily: `'JetBrains Mono', 'IBM Plex Mono', 'Roboto Mono', 'Courier New', monospace`,
      boxSizing: `border-box`,
      padding: `5% 7%`,
    },
    children: [
      f(`style`, {
        children: `@keyframes tlr-crosshair-pulse {0%, 100% { transform: scale(1); filter: drop-shadow(0 0 1px var(--tlr-accent)) drop-shadow(0 0 2px var(--tlr-accent)); }50% { transform: scale(1.1); filter: drop-shadow(0 0 6px var(--tlr-accent)) drop-shadow(0 0 12px var(--tlr-accent)); }}`,
      }),
      f(`div`, {
        style: {
          position: `absolute`,
          inset: 0,
          pointerEvents: `none`,
          background:
            `radial-gradient(circle at ` +
            a +
            `% ` +
            o +
            `%, ` +
            gt(r, 0.14) +
            ` 0%, rgba(0,0,0,0) 42%)`,
        },
      }),
      d(`div`, {
        style: { display: `flex`, alignItems: `center`, gap: `0.6em`, flexShrink: 0, zIndex: 2 },
        children: [
          f(_.div, {
            animate: { opacity: [1, 0.15, 1] },
            transition: { duration: 1.3, repeat: 1 / 0, ease: `easeInOut` },
            style: {
              width: `0.5em`,
              height: `0.5em`,
              borderRadius: `50%`,
              background: r,
              boxShadow: `0 0 8px ` + gt(r, 0.9),
              flexShrink: 0,
            },
          }),
          f(`span`, {
            style: {
              color: y,
              fontSize: v + `px`,
              letterSpacing: b + `em`,
              textTransform: `uppercase`,
              fontWeight: bt[x],
              fontFamily: S,
              whiteSpace: `nowrap`,
            },
            children: t,
          }),
        ],
      }),
      f(`div`, {
        style: {
          flex: 1,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `center`,
          minHeight: 0,
          zIndex: 1,
        },
        children: f(`svg`, {
          viewBox: `0 0 1100 550`,
          preserveAspectRatio: `xMidYMid meet`,
          style: { width: `100%`, height: `100%`, display: `block` },
          children: d(`g`, {
            transform: `translate(` + c + `,` + l + `) scale(` + s + `)`,
            style: { transformOrigin: `550px 275px` },
            children: [
              D.map((e, t) =>
                f(`circle`, { cx: e.x * 10 + 5, cy: e.y * 10 + 5, r: u, fill: i }, t)
              ),
              [0, 1, 2].map((e) =>
                f(
                  _.circle,
                  {
                    cx: A,
                    cy: j,
                    r: 6,
                    fill: `none`,
                    stroke: r,
                    strokeWidth: 1.4,
                    initial: { opacity: 0.7, r: 6 },
                    animate: { opacity: [0.7, 0], r: [6, 46] },
                    transition: { duration: 2.4, repeat: 1 / 0, ease: `easeOut`, delay: e * 0.8 },
                  },
                  `ping` + e
                )
              ),
              d(`g`, {
                style: {
                  "--tlr-accent": r,
                  transformBox: `fill-box`,
                  transformOrigin: `center`,
                  animation: h ? `tlr-crosshair-pulse ` + g + `s ease-in-out infinite` : void 0,
                },
                children: [
                  f(`circle`, {
                    cx: A,
                    cy: j,
                    r: 22,
                    fill: `none`,
                    stroke: gt(r, 0.55),
                    strokeWidth: 1,
                  }),
                  f(`line`, { x1: A - 34, y1: j, x2: A - 10, y2: j, stroke: r, strokeWidth: 1.4 }),
                  f(`line`, { x1: A + 10, y1: j, x2: A + 34, y2: j, stroke: r, strokeWidth: 1.4 }),
                  f(`line`, { x1: A, y1: j - 34, x2: A, y2: j - 10, stroke: r, strokeWidth: 1.4 }),
                  f(`line`, { x1: A, y1: j + 10, x2: A, y2: j + 34, stroke: r, strokeWidth: 1.4 }),
                  f(`circle`, { cx: A, cy: j, r: 3.2, fill: r }),
                ],
              }),
            ],
          }),
        }),
      }),
      f(`div`, {
        style: { flexShrink: 0, textAlign: `center`, zIndex: 2 },
        children: f(`span`, {
          style: {
            color: w,
            fontSize: C + `px`,
            letterSpacing: T + `em`,
            textTransform: `uppercase`,
            fontWeight: bt[ee],
            fontFamily: E,
          },
          children: n,
        }),
      }),
    ],
  });
}
function gt(e, t) {
  let n = e.replace(`#`, ``);
  n.length === 3 &&
    (n = n
      .split(``)
      .map((e) => e + e)
      .join(``));
  let r = parseInt(n, 16),
    i = (r >> 16) & 255,
    a = (r >> 8) & 255,
    o = r & 255;
  return `rgba(` + i + `,` + a + `,` + o + `,` + t + `)`;
}
var _t,
  vt,
  yt,
  bt,
  xt,
  St = e(() => {
    (m(),
      h(),
      T(),
      I(),
      (_t = 110),
      (vt = 55),
      (yt = `27,2,28,2,29,2,30,2,31,2,32,2,33,2,34,2,36,2,37,2,38,2,39,2,40,2,41,2,42,2,43,2,44,2,45,2,46,2,47,2,50,2,23,3,25,3,26,3,27,3,28,3,29,3,30,3,31,3,33,3,34,3,35,3,36,3,37,3,38,3,39,3,40,3,41,3,42,3,43,3,44,3,45,3,46,3,47,3,48,3,59,3,60,3,86,3,19,4,20,4,21,4,22,4,24,4,27,4,28,4,29,4,30,4,37,4,38,4,39,4,40,4,41,4,42,4,43,4,44,4,45,4,46,4,47,4,48,4,72,4,73,4,82,4,83,4,84,4,85,4,86,4,87,4,88,4,89,4,97,4,98,4,100,4,17,5,19,5,20,5,21,5,22,5,24,5,27,5,28,5,29,5,30,5,31,5,38,5,39,5,40,5,41,5,42,5,43,5,44,5,45,5,46,5,47,5,71,5,76,5,78,5,79,5,80,5,81,5,82,5,83,5,84,5,85,5,86,5,87,5,88,5,89,5,90,5,91,5,92,5,93,5,98,5,99,5,100,5,4,6,5,6,6,6,7,6,8,6,9,6,10,6,11,6,12,6,13,6,14,6,15,6,16,6,17,6,18,6,19,6,20,6,22,6,26,6,27,6,29,6,32,6,33,6,39,6,40,6,41,6,42,6,43,6,44,6,45,6,46,6,60,6,61,6,62,6,63,6,64,6,65,6,66,6,71,6,74,6,76,6,78,6,79,6,80,6,81,6,82,6,83,6,84,6,85,6,86,6,87,6,88,6,89,6,90,6,91,6,92,6,93,6,94,6,95,6,96,6,97,6,98,6,99,6,100,6,101,6,102,6,103,6,104,6,105,6,106,6,107,6,108,6,109,6,0,7,1,7,4,7,5,7,6,7,7,7,8,7,9,7,10,7,11,7,12,7,13,7,14,7,15,7,16,7,17,7,18,7,19,7,20,7,21,7,22,7,23,7,24,7,25,7,26,7,27,7,32,7,33,7,35,7,39,7,40,7,41,7,42,7,48,7,49,7,50,7,59,7,60,7,61,7,63,7,64,7,65,7,67,7,68,7,69,7,70,7,71,7,72,7,73,7,74,7,75,7,76,7,77,7,78,7,79,7,80,7,81,7,82,7,83,7,84,7,85,7,86,7,87,7,88,7,89,7,90,7,91,7,92,7,93,7,94,7,95,7,96,7,97,7,98,7,99,7,100,7,101,7,102,7,103,7,104,7,105,7,106,7,107,7,108,7,109,7,4,8,5,8,6,8,7,8,8,8,9,8,10,8,11,8,12,8,13,8,14,8,15,8,16,8,17,8,18,8,19,8,20,8,21,8,22,8,23,8,24,8,25,8,26,8,29,8,30,8,31,8,32,8,34,8,40,8,41,8,57,8,58,8,59,8,62,8,63,8,64,8,65,8,66,8,67,8,68,8,69,8,70,8,71,8,72,8,73,8,74,8,75,8,76,8,77,8,78,8,79,8,80,8,81,8,82,8,83,8,84,8,85,8,86,8,87,8,88,8,89,8,90,8,91,8,92,8,93,8,94,8,95,8,96,8,97,8,98,8,99,8,100,8,101,8,102,8,103,8,104,8,105,8,106,8,107,8,108,8,5,9,6,9,7,9,13,9,14,9,15,9,16,9,17,9,18,9,19,9,20,9,21,9,22,9,23,9,24,9,25,9,31,9,32,9,33,9,35,9,57,9,58,9,59,9,62,9,63,9,64,9,65,9,66,9,67,9,68,9,69,9,70,9,71,9,72,9,73,9,74,9,75,9,76,9,77,9,78,9,79,9,80,9,81,9,82,9,83,9,84,9,85,9,86,9,87,9,88,9,89,9,90,9,91,9,92,9,93,9,94,9,95,9,96,9,97,9,101,9,104,9,5,10,15,10,16,10,17,10,18,10,19,10,20,10,21,10,22,10,23,10,24,10,25,10,26,10,27,10,28,10,31,10,32,10,33,10,34,10,35,10,36,10,57,10,58,10,61,10,62,10,63,10,64,10,65,10,66,10,67,10,68,10,69,10,70,10,71,10,72,10,73,10,74,10,75,10,76,10,77,10,78,10,79,10,80,10,81,10,82,10,83,10,84,10,85,10,86,10,87,10,88,10,89,10,90,10,91,10,92,10,93,10,94,10,95,10,96,10,103,10,16,11,17,11,18,11,19,11,20,11,21,11,22,11,23,11,24,11,25,11,26,11,27,11,28,11,29,11,31,11,32,11,33,11,34,11,35,11,36,11,37,11,52,11,54,11,56,11,57,11,58,11,59,11,60,11,61,11,62,11,63,11,64,11,65,11,66,11,67,11,68,11,69,11,70,11,71,11,72,11,73,11,74,11,75,11,76,11,77,11,78,11,79,11,80,11,81,11,82,11,83,11,84,11,85,11,86,11,87,11,88,11,89,11,90,11,91,11,92,11,93,11,94,11,95,11,96,11,97,11,98,11,17,12,18,12,19,12,20,12,21,12,22,12,23,12,24,12,25,12,26,12,27,12,28,12,29,12,30,12,31,12,32,12,33,12,37,12,38,12,54,12,55,12,56,12,57,12,58,12,59,12,60,12,61,12,62,12,63,12,64,12,65,12,66,12,67,12,68,12,69,12,70,12,71,12,72,12,73,12,74,12,75,12,76,12,77,12,78,12,79,12,80,12,81,12,82,12,83,12,84,12,85,12,86,12,87,12,88,12,89,12,90,12,91,12,92,12,93,12,94,12,95,12,96,12,97,12,98,12,17,13,18,13,19,13,20,13,21,13,22,13,23,13,24,13,25,13,26,13,27,13,28,13,29,13,30,13,31,13,32,13,33,13,34,13,35,13,36,13,55,13,56,13,57,13,58,13,59,13,60,13,61,13,62,13,63,13,65,13,67,13,68,13,69,13,71,13,72,13,73,13,74,13,75,13,76,13,77,13,78,13,79,13,80,13,81,13,82,13,83,13,84,13,85,13,86,13,87,13,88,13,89,13,90,13,91,13,92,13,93,13,94,13,95,13,96,13,17,14,18,14,19,14,20,14,21,14,22,14,23,14,24,14,25,14,26,14,27,14,28,14,29,14,30,14,31,14,32,14,52,14,53,14,54,14,55,14,58,14,61,14,62,14,68,14,69,14,71,14,72,14,73,14,74,14,75,14,76,14,77,14,78,14,79,14,80,14,81,14,82,14,83,14,84,14,85,14,86,14,87,14,88,14,89,14,90,14,91,14,92,14,93,14,94,14,98,14,17,15,18,15,19,15,20,15,21,15,22,15,23,15,24,15,25,15,26,15,27,15,28,15,29,15,30,15,31,15,52,15,53,15,54,15,61,15,63,15,64,15,65,15,66,15,67,15,68,15,69,15,71,15,72,15,73,15,74,15,75,15,76,15,77,15,78,15,79,15,80,15,81,15,82,15,83,15,84,15,85,15,86,15,87,15,88,15,89,15,90,15,93,15,18,16,19,16,20,16,21,16,22,16,23,16,24,16,25,16,26,16,27,16,28,16,29,16,30,16,31,16,55,16,56,16,57,16,66,16,67,16,68,16,69,16,70,16,71,16,72,16,73,16,74,16,75,16,76,16,77,16,78,16,79,16,80,16,81,16,82,16,83,16,84,16,85,16,86,16,87,16,88,16,89,16,90,16,91,16,94,16,97,16,19,17,20,17,21,17,22,17,23,17,24,17,25,17,26,17,27,17,28,17,29,17,30,17,52,17,53,17,54,17,55,17,56,17,57,17,58,17,61,17,66,17,67,17,68,17,69,17,70,17,71,17,72,17,73,17,74,17,75,17,76,17,77,17,78,17,79,17,80,17,81,17,82,17,83,17,84,17,85,17,86,17,87,17,88,17,89,17,90,17,91,17,21,18,22,18,23,18,24,18,25,18,27,18,52,18,53,18,54,18,55,18,56,18,57,18,58,18,59,18,60,18,61,18,62,18,63,18,64,18,65,18,66,18,67,18,68,18,69,18,70,18,71,18,72,18,73,18,74,18,75,18,76,18,77,18,78,18,79,18,80,18,81,18,82,18,83,18,84,18,85,18,86,18,87,18,88,18,89,18,90,18,91,18,22,19,23,19,24,19,30,19,51,19,52,19,53,19,54,19,55,19,56,19,57,19,58,19,59,19,60,19,61,19,62,19,63,19,64,19,66,19,67,19,68,19,69,19,72,19,73,19,74,19,75,19,76,19,77,19,78,19,79,19,80,19,81,19,82,19,83,19,84,19,85,19,86,19,87,19,88,19,89,19,90,19,91,19,23,20,24,20,29,20,30,20,50,20,51,20,52,20,53,20,54,20,55,20,56,20,57,20,58,20,59,20,60,20,61,20,62,20,63,20,64,20,65,20,67,20,68,20,69,20,70,20,71,20,72,20,76,20,77,20,78,20,79,20,80,20,81,20,82,20,83,20,84,20,85,20,86,20,87,20,88,20,89,20,7,21,23,21,24,21,25,21,27,21,33,21,50,21,51,21,52,21,53,21,54,21,55,21,56,21,57,21,58,21,59,21,60,21,61,21,62,21,63,21,64,21,65,21,67,21,68,21,69,21,70,21,71,21,72,21,77,21,78,21,79,21,80,21,84,21,85,21,86,21,88,21,25,22,26,22,27,22,50,22,51,22,52,22,53,22,54,22,55,22,56,22,57,22,58,22,59,22,60,22,61,22,62,22,63,22,64,22,65,22,66,22,68,22,69,22,70,22,77,22,78,22,79,22,85,22,86,22,87,22,28,23,50,23,51,23,52,23,53,23,54,23,55,23,56,23,57,23,58,23,59,23,60,23,61,23,62,23,63,23,64,23,65,23,66,23,67,23,68,23,78,23,79,23,85,23,86,23,87,23,29,24,32,24,33,24,34,24,35,24,51,24,52,24,53,24,54,24,55,24,56,24,57,24,58,24,59,24,60,24,61,24,62,24,63,24,64,24,65,24,66,24,67,24,68,24,69,24,78,24,87,24,92,24,31,25,32,25,33,25,34,25,35,25,36,25,52,25,53,25,54,25,55,25,56,25,57,25,58,25,59,25,60,25,61,25,62,25,63,25,64,25,65,25,66,25,67,25,68,25,69,25,79,25,31,26,32,26,33,26,34,26,35,26,36,26,37,26,38,26,58,26,59,26,60,26,61,26,62,26,63,26,64,26,65,26,66,26,67,26,68,26,86,26,90,26,30,27,31,27,32,27,33,27,34,27,35,27,36,27,37,27,38,27,39,27,58,27,59,27,60,27,61,27,62,27,63,27,64,27,65,27,66,27,67,27,85,27,86,27,88,27,89,27,90,27,30,28,31,28,32,28,33,28,34,28,35,28,36,28,37,28,38,28,39,28,40,28,41,28,42,28,58,28,59,28,60,28,61,28,62,28,63,28,64,28,65,28,66,28,86,28,90,28,91,28,94,28,96,28,97,28,98,28,101,28,30,29,31,29,32,29,33,29,34,29,35,29,36,29,37,29,38,29,39,29,40,29,41,29,42,29,43,29,59,29,60,29,61,29,62,29,63,29,64,29,65,29,66,29,87,29,97,29,98,29,99,29,102,29,31,30,32,30,33,30,34,30,35,30,36,30,37,30,38,30,39,30,40,30,41,30,42,30,43,30,59,30,60,30,61,30,62,30,63,30,64,30,65,30,66,30,100,30,32,31,33,31,34,31,35,31,36,31,37,31,38,31,39,31,40,31,41,31,42,31,59,31,60,31,61,31,62,31,63,31,64,31,65,31,66,31,95,31,96,31,98,31,33,32,34,32,35,32,36,32,37,32,38,32,39,32,40,32,41,32,42,32,59,32,60,32,61,32,62,32,63,32,64,32,65,32,66,32,69,32,93,32,94,32,95,32,96,32,98,32,34,33,35,33,36,33,37,33,38,33,39,33,40,33,41,33,42,33,59,33,60,33,61,33,62,33,63,33,64,33,65,33,69,33,92,33,93,33,94,33,95,33,96,33,97,33,98,33,99,33,34,34,35,34,36,34,37,34,38,34,39,34,40,34,41,34,59,34,60,34,61,34,62,34,63,34,64,34,65,34,68,34,69,34,90,34,91,34,92,34,93,34,94,34,95,34,96,34,97,34,98,34,99,34,100,34,33,35,34,35,35,35,36,35,37,35,38,35,39,35,60,35,61,35,62,35,63,35,64,35,90,35,91,35,92,35,93,35,94,35,95,35,96,35,97,35,98,35,99,35,100,35,101,35,33,36,34,36,35,36,36,36,37,36,38,36,39,36,60,36,61,36,62,36,63,36,64,36,90,36,91,36,92,36,93,36,94,36,95,36,96,36,97,36,98,36,99,36,100,36,101,36,33,37,34,37,35,37,36,37,37,37,38,37,60,37,61,37,62,37,63,37,90,37,91,37,92,37,96,37,97,37,98,37,99,37,100,37,101,37,33,38,34,38,35,38,36,38,98,38,99,38,100,38,33,39,34,39,35,39,108,39,32,40,33,40,34,40,35,40,99,40,107,40,32,41,33,41,106,41,32,42,33,42,76,42,32,43,33,43`),
      (bt = { Regular: 400, Medium: 500, Bold: 700, "Extra Bold": 800 }),
      (xt = `'JetBrains Mono', 'IBM Plex Mono', 'Roboto Mono', 'Courier New', monospace`),
      (ht.defaultProps = {
        headerText: `03 / LOCATION`,
        footerText: `CAIRO / EGYPT`,
        accentColor: `#FF1E1E`,
        mapDotColor: `#3A3A3A`,
        targetX: 58.7,
        targetY: 33.3,
        mapScale: 1,
        mapOffsetX: 0,
        mapOffsetY: 0,
        dotSize: 3,
        backgroundColor: `#000000`,
        transparentBackground: !1,
        enableCrosshairPulse: !0,
        pulseSpeed: 2,
        headerFontSize: 15,
        headerFontColor: `#E6E6E6`,
        headerLetterSpacing: 0.18,
        headerFontWeight: `Medium`,
        headerFontFamily: xt,
        footerFontSize: 19,
        footerFontColor: `#F2F2F2`,
        footerLetterSpacing: 0.35,
        footerFontWeight: `Bold`,
        footerFontFamily: xt,
      }),
      F(ht, {
        headerText: {
          type: R.String,
          title: `Header Text`,
          defaultValue: `03 / LOCATION`,
          placeholder: `03 / LOCATION`,
        },
        footerText: {
          type: R.String,
          title: `Footer Text`,
          defaultValue: `CAIRO / EGYPT`,
          placeholder: `CAIRO / EGYPT`,
        },
        transparentBackground: {
          type: R.Boolean,
          title: `Transparent BG`,
          defaultValue: !1,
          enabledTitle: `Transparent`,
          disabledTitle: `Solid`,
          description: `Turn on to remove the background entirely, so the map can sit on any section background.`,
        },
        backgroundColor: {
          type: R.Color,
          title: `Background Color`,
          defaultValue: `#000000`,
          hidden: (e) => e.transparentBackground,
        },
        accentColor: { type: R.Color, title: `Accent Color`, defaultValue: `#FF1E1E` },
        mapDotColor: { type: R.Color, title: `Map Dot Color`, defaultValue: `#3A3A3A` },
        dotSize: { type: R.Number, title: `Dot Size`, min: 1, max: 6, step: 0.5, defaultValue: 3 },
        targetX: {
          type: R.Number,
          title: `Target X %`,
          min: 0,
          max: 100,
          step: 0.1,
          defaultValue: 58.7,
          description: `Horizontal position of the target reticle`,
        },
        targetY: {
          type: R.Number,
          title: `Target Y %`,
          min: 0,
          max: 100,
          step: 0.1,
          defaultValue: 33.3,
          description: `Vertical position of the target reticle`,
        },
        mapScale: {
          type: R.Number,
          title: `Map Scale`,
          min: 0.5,
          max: 2,
          step: 0.01,
          defaultValue: 1,
        },
        mapOffsetX: {
          type: R.Number,
          title: `Map Offset X`,
          min: -400,
          max: 400,
          step: 1,
          defaultValue: 0,
        },
        mapOffsetY: {
          type: R.Number,
          title: `Map Offset Y`,
          min: -400,
          max: 400,
          step: 1,
          defaultValue: 0,
        },
        enableCrosshairPulse: {
          type: R.Boolean,
          title: `Crosshair Pulse`,
          defaultValue: !0,
          enabledTitle: `On`,
          disabledTitle: `Off`,
        },
        pulseSpeed: {
          type: R.Number,
          title: `Pulse Speed (s)`,
          min: 0.6,
          max: 5,
          step: 0.1,
          defaultValue: 2,
          hidden: (e) => !e.enableCrosshairPulse,
        },
        headerFontSize: {
          type: R.Number,
          title: `Header Size`,
          min: 8,
          max: 48,
          step: 1,
          defaultValue: 15,
          unit: `px`,
        },
        headerFontColor: { type: R.Color, title: `Header Color`, defaultValue: `#E6E6E6` },
        headerLetterSpacing: {
          type: R.Number,
          title: `Header Tracking`,
          min: 0,
          max: 1,
          step: 0.01,
          defaultValue: 0.18,
          unit: `em`,
        },
        headerFontWeight: {
          type: R.Enum,
          title: `Header Weight`,
          options: [`Regular`, `Medium`, `Bold`, `Extra Bold`],
          optionTitles: [`Regular`, `Medium`, `Bold`, `Extra Bold`],
          defaultValue: `Medium`,
          displaySegmentedControl: !1,
        },
        headerFontFamily: {
          type: R.String,
          title: `Header Font`,
          defaultValue: `'JetBrains Mono', 'IBM Plex Mono', 'Roboto Mono', 'Courier New', monospace`,
          placeholder: `Font family / stack`,
        },
        footerFontSize: {
          type: R.Number,
          title: `Footer Size`,
          min: 8,
          max: 64,
          step: 1,
          defaultValue: 19,
          unit: `px`,
        },
        footerFontColor: { type: R.Color, title: `Footer Color`, defaultValue: `#F2F2F2` },
        footerLetterSpacing: {
          type: R.Number,
          title: `Footer Tracking`,
          min: 0,
          max: 1,
          step: 0.01,
          defaultValue: 0.35,
          unit: `em`,
        },
        footerFontWeight: {
          type: R.Enum,
          title: `Footer Weight`,
          options: [`Regular`, `Medium`, `Bold`, `Extra Bold`],
          optionTitles: [`Regular`, `Medium`, `Bold`, `Extra Bold`],
          defaultValue: `Bold`,
          displaySegmentedControl: !1,
        },
        footerFontFamily: {
          type: R.String,
          title: `Footer Font`,
          defaultValue: `'JetBrains Mono', 'IBM Plex Mono', 'Roboto Mono', 'Courier New', monospace`,
          placeholder: `Font family / stack`,
        },
      }));
  }),
  Ct,
  wt,
  Tt,
  Et = e(() => {
    (I(),
      ie.loadFonts([`GF;BenchNine-300`, `GF;BenchNine-regular`]),
      (Ct = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `BenchNine`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `BenchNine`,
              url: `../../assets/fonts/ahcev8612zF4jxrwMosT--tRgGa8q0v8ag.woff2`,
              weight: `300`,
            },
            {
              cssFamilyName: `BenchNine`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `BenchNine`,
              url: `../../assets/fonts/ahcbv8612zF4jxrwMosrUsN1jU2gog.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (wt = [
        `.framer-nIT5B .framer-styles-preset-l2f0ny:not(.rich-text-wrapper), .framer-nIT5B .framer-styles-preset-l2f0ny.rich-text-wrapper h3 { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 30px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 300; --framer-font-weight-bold: 400; --framer-letter-spacing: 0.08em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: rgba(255, 255, 255, 0.8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-nIT5B .framer-styles-preset-l2f0ny:not(.rich-text-wrapper), .framer-nIT5B .framer-styles-preset-l2f0ny.rich-text-wrapper h3 { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 300; --framer-font-weight-bold: 400; --framer-letter-spacing: 0.08em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: rgba(255, 255, 255, 0.8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-nIT5B .framer-styles-preset-l2f0ny:not(.rich-text-wrapper), .framer-nIT5B .framer-styles-preset-l2f0ny.rich-text-wrapper h3 { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 19px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 300; --framer-font-weight-bold: 400; --framer-letter-spacing: 0.08em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: rgba(255, 255, 255, 0.8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Tt = `framer-nIT5B`));
  });
function Dt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Y,
  Lt = e(() => {
    (m(),
      I(),
      T(),
      h(),
      Et(),
      (Ot = { DQgmPnA3i: { hover: !0, pressed: !0 } }),
      (kt = `framer-6GBD4`),
      (At = { DQgmPnA3i: `framer-v-ubkye3` }),
      (jt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Mt = (e, t) => `translate(-50%, -50%) ${t}`),
      (Nt = ({ value: e, children: n }) => {
        let r = t(S),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return f(S.Provider, { value: a, children: n });
      }),
      (Pt = _.create(a)),
      (Ft = ({
        color: e,
        color2: t,
        color3: n,
        height: r,
        id: i,
        link: a,
        title: o,
        width: s,
        ...c
      }) => ({
        ...c,
        hOrjFMBQZ: a ?? c.hOrjFMBQZ,
        J9nN2z8Vo: o ?? c.J9nN2z8Vo ?? `Navigation`,
        kDU4ukucj:
          n ??
          c.kDU4ukucj ??
          `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
        MDFA9T5c3: t ?? c.MDFA9T5c3 ?? `rgb(0, 0, 0)`,
        vHMaBCRFt:
          e ??
          c.vHMaBCRFt ??
          `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
      })),
      (It = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Y = W(
        p(function (e, t) {
          let r = c(null),
            i = t ?? r,
            o = n(),
            { activeLocale: s, setLocale: l } = B();
          V();
          let {
              style: u,
              className: d,
              layoutId: p,
              variant: m,
              vHMaBCRFt: h,
              MDFA9T5c3: g,
              kDU4ukucj: v,
              J9nN2z8Vo: y,
              hOrjFMBQZ: b,
              ...S
            } = Ft(e),
            {
              baseVariant: C,
              classNames: w,
              clearLoadingGesture: T,
              gestureHandlers: ee,
              gestureVariant: E,
              isLoading: D,
              setGestureState: O,
              setVariant: k,
              variants: A,
            } = L({
              defaultVariant: `DQgmPnA3i`,
              enabledGestures: Ot,
              ref: i,
              variant: m,
              variantClassNames: At,
            }),
            M = It(e, A),
            N = j(kt, Tt);
          return f(x, {
            id: p ?? o,
            children: f(Pt, {
              animate: A,
              initial: !1,
              children: f(Nt, {
                value: jt,
                children: f(H, {
                  href: b,
                  motionChild: !0,
                  nodeId: `DQgmPnA3i`,
                  openInNewTab: !1,
                  scopeId: `AnI9xK4Kv`,
                  children: f(_.a, {
                    ...S,
                    ...ee,
                    className: `${j(N, `framer-ubkye3`, d, w)} framer-1xczhhz`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: M,
                    layoutId: `DQgmPnA3i`,
                    ref: i,
                    style: { ...u },
                    ...Dt(
                      {
                        "DQgmPnA3i-hover": { "data-framer-name": void 0 },
                        "DQgmPnA3i-pressed": { "data-framer-name": void 0 },
                      },
                      C,
                      E
                    ),
                    children: f(K, {
                      __fromCanvasComponent: !0,
                      children: f(a, {
                        children: f(_.p, {
                          className: `framer-styles-preset-l2f0ny`,
                          "data-styles-preset": `dLBf9J5bU`,
                          dir: `auto`,
                          style: {
                            "--framer-text-color": `var(--extracted-a0htzi, var(--variable-reference-MDFA9T5c3-AnI9xK4Kv))`,
                          },
                          children: `Navigation`,
                        }),
                      }),
                      className: `framer-13n4095`,
                      fonts: [`Inter`],
                      layoutDependency: M,
                      layoutId: `f2jMtcj4L`,
                      style: {
                        "--extracted-a0htzi": `var(--variable-reference-MDFA9T5c3-AnI9xK4Kv)`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                        "--variable-reference-kDU4ukucj-AnI9xK4Kv": v,
                        "--variable-reference-MDFA9T5c3-AnI9xK4Kv": g,
                        "--variable-reference-vHMaBCRFt-AnI9xK4Kv": h,
                      },
                      text: y,
                      transformTemplate: Mt,
                      variants: {
                        "DQgmPnA3i-hover": {
                          "--extracted-a0htzi": `var(--variable-reference-vHMaBCRFt-AnI9xK4Kv)`,
                          "--variable-reference-vHMaBCRFt-AnI9xK4Kv": h,
                        },
                        "DQgmPnA3i-pressed": {
                          "--extracted-a0htzi": `var(--variable-reference-kDU4ukucj-AnI9xK4Kv)`,
                          "--variable-reference-kDU4ukucj-AnI9xK4Kv": v,
                        },
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...Dt(
                        {
                          "DQgmPnA3i-hover": {
                            children: f(a, {
                              children: f(_.p, {
                                className: `framer-styles-preset-l2f0ny`,
                                "data-styles-preset": `dLBf9J5bU`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-a0htzi, var(--variable-reference-vHMaBCRFt-AnI9xK4Kv))`,
                                },
                                children: `Navigation`,
                              }),
                            }),
                          },
                          "DQgmPnA3i-pressed": {
                            children: f(a, {
                              children: f(_.p, {
                                className: `framer-styles-preset-l2f0ny`,
                                "data-styles-preset": `dLBf9J5bU`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-a0htzi, var(--variable-reference-kDU4ukucj-AnI9xK4Kv))`,
                                },
                                children: `Navigation`,
                              }),
                            }),
                          },
                        },
                        C,
                        E
                      ),
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-6GBD4.framer-1xczhhz, .framer-6GBD4 .framer-1xczhhz { display: block; }`,
          `.framer-6GBD4.framer-ubkye3 { cursor: pointer; height: 27px; overflow: visible; position: relative; text-decoration: none; width: 110px; }`,
          `.framer-6GBD4 .framer-13n4095 { flex: none; height: auto; left: 50%; position: absolute; top: 48%; white-space: pre; width: auto; }`,
          ...wt,
        ],
        `framer-6GBD4`
      )),
      (Y.displayName = `EVENTS`),
      (Y.defaultProps = { height: 27, width: 110 }),
      F(Y, {
        vHMaBCRFt: {
          defaultValue: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
          title: `Color`,
          type: R.Color,
        },
        MDFA9T5c3: { defaultValue: `rgb(0, 0, 0)`, title: `Color 2`, type: R.Color },
        kDU4ukucj: {
          defaultValue: `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
          title: `Color 3`,
          type: R.Color,
        },
        J9nN2z8Vo: {
          defaultValue: `Navigation`,
          displayTextArea: !1,
          title: `Title`,
          type: R.String,
        },
        onJ9nN2z8VoChange: { changes: `J9nN2z8Vo`, type: R.ChangeHandler },
        hOrjFMBQZ: { title: `Link`, type: R.Link },
      }),
      G(
        Y,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...A(Ct),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Rt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  X,
  $t = e(() => {
    (m(),
      I(),
      T(),
      h(),
      (zt = te(_.div)),
      (Bt = { IKNIdHlxB: { hover: !0, pressed: !0 } }),
      (Vt = [`IKNIdHlxB`, `ADbz30KMn`, `w4crVQSCJ`, `NSYcDUr1d`, `oKUP3zW9a`]),
      (Ht = `framer-cATgK`),
      (Ut = {
        ADbz30KMn: `framer-v-3qqdh8`,
        IKNIdHlxB: `framer-v-cr9i8z`,
        NSYcDUr1d: `framer-v-wq6amo`,
        oKUP3zW9a: `framer-v-q6ztj3`,
        w4crVQSCJ: `framer-v-1tjhx7i`,
      }),
      (Wt = { delay: 0, duration: 0.2, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (Gt = { delay: 0, duration: 1, ease: [0, 0, 1, 1], type: `tween` }),
      (Kt = {
        opacity: 1,
        rotate: 360,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (qt = (e, t) => `translateX(-50%) ${t}`),
      (Jt = ({ value: e, children: n }) => {
        let r = t(S),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return f(S.Provider, { value: a, children: n });
      }),
      (Yt = {
        Default: `IKNIdHlxB`,
        Disabled: `w4crVQSCJ`,
        Error: `oKUP3zW9a`,
        Loading: `ADbz30KMn`,
        Success: `NSYcDUr1d`,
      }),
      (Xt = _.create(a)),
      (Zt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Yt[r.variant] ?? r.variant ?? `IKNIdHlxB`,
      })),
      (Qt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (X = W(
        p(function (e, t) {
          let r = c(null),
            i = t ?? r,
            o = n(),
            { activeLocale: s, setLocale: l } = B();
          V();
          let { style: u, className: p, layoutId: m, variant: h, ...g } = Zt(e),
            {
              baseVariant: v,
              classNames: y,
              clearLoadingGesture: b,
              gestureHandlers: S,
              gestureVariant: C,
              isLoading: w,
              setGestureState: T,
              setVariant: ee,
              variants: E,
            } = L({
              cycleOrder: Vt,
              defaultVariant: `IKNIdHlxB`,
              enabledGestures: Bt,
              ref: i,
              variant: h,
              variantClassNames: Ut,
            }),
            D = Qt(e, E),
            O = j(Ht),
            k = () => v !== `ADbz30KMn`,
            A = () => v === `ADbz30KMn`;
          return f(x, {
            id: m ?? o,
            children: f(Xt, {
              animate: E,
              initial: !1,
              children: f(Jt, {
                value: Wt,
                children: d(_.button, {
                  ...g,
                  ...S,
                  className: j(O, `framer-cr9i8z`, p, y),
                  "data-framer-name": `Default`,
                  "data-reset": `button`,
                  layoutDependency: D,
                  layoutId: `IKNIdHlxB`,
                  ref: i,
                  style: {
                    backgroundColor: `rgb(51, 51, 51)`,
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                    opacity: 1,
                    ...u,
                  },
                  variants: {
                    "IKNIdHlxB-hover": { backgroundColor: `rgba(51, 51, 51, 0.85)`, opacity: 1 },
                    "IKNIdHlxB-pressed": { opacity: 1 },
                    NSYcDUr1d: { opacity: 1 },
                    oKUP3zW9a: { backgroundColor: `rgba(255, 34, 68, 0.15)`, opacity: 1 },
                    w4crVQSCJ: { opacity: 0.5 },
                  },
                  ...Rt(
                    {
                      "IKNIdHlxB-hover": { "data-framer-name": void 0 },
                      "IKNIdHlxB-pressed": { "data-framer-name": void 0 },
                      ADbz30KMn: { "data-framer-name": `Loading` },
                      NSYcDUr1d: { "data-framer-name": `Success` },
                      oKUP3zW9a: { "data-framer-name": `Error` },
                      w4crVQSCJ: { "data-framer-name": `Disabled` },
                    },
                    v,
                    C
                  ),
                  children: [
                    k() &&
                      f(K, {
                        __fromCanvasComponent: !0,
                        children: f(a, {
                          children: f(_.p, {
                            style: {
                              "--font-selector": `SW50ZXItU2VtaUJvbGQ=`,
                              "--framer-font-family": `"Inter", "Inter Placeholder", sans-serif`,
                              "--framer-font-size": `14px`,
                              "--framer-font-weight": `600`,
                              "--framer-text-color": `var(--extracted-r6o4lv, rgb(255, 255, 255))`,
                            },
                            children: `Submit`,
                          }),
                        }),
                        className: `framer-1wg83me`,
                        fonts: [`Inter-SemiBold`],
                        layoutDependency: D,
                        layoutId: `e6d3CLOHC`,
                        style: {
                          "--extracted-r6o4lv": `rgb(255, 255, 255)`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        variants: {
                          "IKNIdHlxB-hover": {
                            "--extracted-r6o4lv": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                          },
                          oKUP3zW9a: {
                            "--extracted-2gxw0f": `rgb(255, 34, 68)`,
                            "--extracted-r6o4lv": `rgb(255, 34, 68)`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...Rt(
                          {
                            "IKNIdHlxB-hover": {
                              children: f(a, {
                                children: f(_.p, {
                                  dir: `auto`,
                                  style: {
                                    "--font-selector": `SW50ZXItU2VtaUJvbGQ=`,
                                    "--framer-font-size": `14px`,
                                    "--framer-font-weight": `600`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                  },
                                  children: `Submit`,
                                }),
                              }),
                            },
                            NSYcDUr1d: {
                              children: f(a, {
                                children: f(_.p, {
                                  style: {
                                    "--font-selector": `SW50ZXItU2VtaUJvbGQ=`,
                                    "--framer-font-family": `"Inter", "Inter Placeholder", sans-serif`,
                                    "--framer-font-size": `14px`,
                                    "--framer-font-weight": `600`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, rgb(255, 255, 255))`,
                                  },
                                  children: `Thank you`,
                                }),
                              }),
                            },
                            oKUP3zW9a: {
                              children: d(a, {
                                children: [
                                  f(_.p, {
                                    dir: `auto`,
                                    style: {
                                      "--font-selector": `SW50ZXItU2VtaUJvbGQ=`,
                                      "--framer-font-size": `12px`,
                                      "--framer-font-weight": `600`,
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, rgb(255, 34, 68))`,
                                    },
                                    children: `Something `,
                                  }),
                                  f(_.p, {
                                    dir: `auto`,
                                    style: {
                                      "--font-selector": `SW50ZXItU2VtaUJvbGQ=`,
                                      "--framer-font-size": `12px`,
                                      "--framer-font-weight": `600`,
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--extracted-2gxw0f, rgb(255, 34, 68))`,
                                    },
                                    children: `wrong`,
                                  }),
                                ],
                              }),
                            },
                          },
                          v,
                          C
                        ),
                      }),
                    A() &&
                      f(_.div, {
                        className: `framer-vw2lmf`,
                        "data-framer-name": `Spinner`,
                        layoutDependency: D,
                        layoutId: `dKaeYZR_4`,
                        style: {
                          mask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                          WebkitMask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                        },
                        children: f(zt, {
                          __framer__loop: Kt,
                          __framer__loopEffectEnabled: !0,
                          __framer__loopPauseOffscreen: !0,
                          __framer__loopRepeatDelay: 0,
                          __framer__loopRepeatType: `loop`,
                          __framer__loopTransition: Gt,
                          __perspectiveFX: !1,
                          __smartComponentFX: !0,
                          __targetOpacity: 1,
                          className: `framer-1p2t233`,
                          "data-framer-name": `Conic`,
                          layoutDependency: D,
                          layoutId: `akQdnEcNB`,
                          style: {
                            background: `conic-gradient(from 0deg at 50% 50%, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)) 7.208614864864882deg, rgb(255, 255, 255) 342deg)`,
                            mask: `none`,
                            WebkitMask: `none`,
                          },
                          variants: {
                            ADbz30KMn: {
                              mask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                              WebkitMask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                            },
                          },
                          children: f(_.div, {
                            className: `framer-uc0vu9`,
                            "data-framer-name": `Rounding`,
                            layoutDependency: D,
                            layoutId: `i_CzYanRE`,
                            style: {
                              backgroundColor: `rgb(255, 255, 255)`,
                              borderBottomLeftRadius: 1,
                              borderBottomRightRadius: 1,
                              borderTopLeftRadius: 1,
                              borderTopRightRadius: 1,
                            },
                            transformTemplate: qt,
                          }),
                        }),
                      }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `.framer-cATgK.framer-x4uhcv, .framer-cATgK .framer-x4uhcv { display: block; }`,
          `.framer-cATgK.framer-cr9i8z { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 34px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 90px; }`,
          `.framer-cATgK .framer-1wg83me { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          `.framer-cATgK .framer-vw2lmf { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: auto; overflow: hidden; position: relative; width: 20px; }`,
          `.framer-cATgK .framer-1p2t233 { bottom: 0px; flex: none; left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }`,
          `.framer-cATgK .framer-uc0vu9 { aspect-ratio: 1 / 1; flex: none; height: auto; left: 50%; overflow: visible; position: absolute; top: 0px; width: 2px; }`,
          `.framer-cATgK.framer-v-3qqdh8.framer-cr9i8z, .framer-cATgK.framer-v-1tjhx7i.framer-cr9i8z, .framer-cATgK.framer-v-wq6amo.framer-cr9i8z, .framer-cATgK.framer-v-q6ztj3.framer-cr9i8z { cursor: unset; }`,
          `.framer-cATgK.framer-v-3qqdh8 .framer-1p2t233 { overflow: hidden; }`,
        ],
        `framer-cATgK`
      )),
      (X.displayName = `Button 2`),
      (X.defaultProps = { height: 34, width: 90 }),
      F(X, {
        variant: {
          options: [`IKNIdHlxB`, `ADbz30KMn`, `w4crVQSCJ`, `NSYcDUr1d`, `oKUP3zW9a`],
          optionTitles: [`Default`, `Loading`, `Disabled`, `Success`, `Error`],
          title: `Variant`,
          type: R.Enum,
        },
      }),
      G(
        X,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/yDtI2UI8XcEg1W2je9XPN3Noo.woff2`,
                weight: `600`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2`,
                weight: `600`,
              },
            ],
          },
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function en(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  Z,
  un = e(() => {
    (m(),
      I(),
      T(),
      h(),
      Ee(),
      (tn = { Wg_KhXg3V: { hover: !0 } }),
      (nn = `framer-BD2Uv`),
      (rn = { Wg_KhXg3V: `framer-v-14naus5` }),
      (an = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (on = ({ value: e, children: n }) => {
        let r = t(S),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return f(S.Provider, { value: a, children: n });
      }),
      (sn = _.create(a)),
      (cn = ({ color: e, color2: t, height: n, id: r, title: i, width: a, ...o }) => ({
        ...o,
        ins8T6Y4Q: i ?? o.ins8T6Y4Q ?? `NIGHT `,
        Kc9I8KuEC:
          t ??
          o.Kc9I8KuEC ??
          `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
        zoBZrEvkz:
          e ??
          o.zoBZrEvkz ??
          `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
      })),
      (ln = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Z = W(
        p(function (e, t) {
          let r = c(null),
            i = t ?? r,
            o = n(),
            { activeLocale: s, setLocale: l } = B();
          V();
          let {
              style: u,
              className: d,
              layoutId: p,
              variant: m,
              ins8T6Y4Q: h,
              zoBZrEvkz: g,
              Kc9I8KuEC: v,
              ...y
            } = cn(e),
            {
              baseVariant: b,
              classNames: S,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: ee,
              setGestureState: E,
              setVariant: D,
              variants: O,
            } = L({
              defaultVariant: `Wg_KhXg3V`,
              enabledGestures: tn,
              ref: i,
              variant: m,
              variantClassNames: rn,
            }),
            k = ln(e, O),
            A = j(nn, Te);
          return f(x, {
            id: p ?? o,
            children: f(sn, {
              animate: O,
              initial: !1,
              children: f(on, {
                value: an,
                children: f(_.div, {
                  ...y,
                  ...w,
                  className: j(A, `framer-14naus5`, d, S),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: k,
                  layoutId: `Wg_KhXg3V`,
                  ref: i,
                  style: { ...u },
                  ...en({ "Wg_KhXg3V-hover": { "data-framer-name": void 0 } }, b, T),
                  children: f(K, {
                    __fromCanvasComponent: !0,
                    children: f(a, {
                      children: f(_.p, {
                        className: `framer-styles-preset-9iyuwu`,
                        "data-styles-preset": `mBqipj6pz`,
                        dir: `auto`,
                        style: {
                          "--framer-text-color": `var(--extracted-1of0zx5, var(--variable-reference-zoBZrEvkz-EjGbb6EnN))`,
                        },
                        children: `NIGHT `,
                      }),
                    }),
                    className: `framer-9aiqpb`,
                    fonts: [`Inter`],
                    layoutDependency: k,
                    layoutId: `Q943DxjRU`,
                    style: {
                      "--extracted-1of0zx5": `var(--variable-reference-zoBZrEvkz-EjGbb6EnN)`,
                      "--framer-link-text-color": `rgb(0, 153, 255)`,
                      "--framer-link-text-decoration": `underline`,
                      "--variable-reference-Kc9I8KuEC-EjGbb6EnN": v,
                      "--variable-reference-zoBZrEvkz-EjGbb6EnN": g,
                    },
                    text: h,
                    variants: {
                      "Wg_KhXg3V-hover": {
                        "--extracted-1of0zx5": `var(--variable-reference-Kc9I8KuEC-EjGbb6EnN)`,
                        "--variable-reference-Kc9I8KuEC-EjGbb6EnN": v,
                      },
                    },
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                    ...en(
                      {
                        "Wg_KhXg3V-hover": {
                          children: f(a, {
                            children: f(_.p, {
                              className: `framer-styles-preset-9iyuwu`,
                              "data-styles-preset": `mBqipj6pz`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-1of0zx5, var(--variable-reference-Kc9I8KuEC-EjGbb6EnN))`,
                              },
                              children: `NIGHT `,
                            }),
                          }),
                        },
                      },
                      b,
                      T
                    ),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-BD2Uv.framer-1nlvhfv, .framer-BD2Uv .framer-1nlvhfv { display: block; }`,
          `.framer-BD2Uv.framer-14naus5 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 286px; }`,
          `.framer-BD2Uv .framer-9aiqpb { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          ...we,
        ],
        `framer-BD2Uv`
      )),
      (Z.displayName = `statement`),
      (Z.defaultProps = { height: 42, width: 286 }),
      F(Z, {
        ins8T6Y4Q: { defaultValue: `NIGHT `, displayTextArea: !1, title: `Title`, type: R.String },
        onins8T6Y4QChange: { changes: `ins8T6Y4Q`, type: R.ChangeHandler },
        zoBZrEvkz: {
          defaultValue: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
          title: `Color`,
          type: R.Color,
        },
        Kc9I8KuEC: {
          defaultValue: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
          title: `Color 2`,
          type: R.Color,
        },
      }),
      G(
        Z,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...A(Ce),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function dn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  Q,
  bn = e(() => {
    (m(),
      I(),
      T(),
      h(),
      qe(),
      Et(),
      (fn = { fAlQ6G8Cc: { hover: !0, pressed: !0 } }),
      (pn = `framer-wUisx`),
      (mn = { fAlQ6G8Cc: `framer-v-1h13j1d` }),
      (hn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (gn = ({ value: e, children: n }) => {
        let r = t(S),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return f(S.Provider, { value: a, children: n });
      }),
      (_n = _.create(a)),
      (vn = ({
        height: e,
        icon: t,
        id: n,
        link: r,
        stroke: i,
        stroke2: a,
        title: o,
        width: s,
        ...c
      }) => ({
        ...c,
        amqUiDYhZ:
          i ??
          c.amqUiDYhZ ??
          `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
        EDjNfg2jG: r ?? c.EDjNfg2jG,
        FamudL473:
          a ??
          c.FamudL473 ??
          `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
        X3o2nUUpi: o ?? c.X3o2nUUpi ?? `INSTAGRAM`,
        zAurrucra: t ?? c.zAurrucra ?? Ke,
      })),
      (yn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Q = W(
        p(function (e, t) {
          let r = c(null),
            i = t ?? r,
            o = n(),
            { activeLocale: s, setLocale: l } = B();
          V();
          let {
              style: u,
              className: p,
              layoutId: m,
              variant: h,
              zAurrucra: g,
              amqUiDYhZ: v,
              FamudL473: y,
              EDjNfg2jG: b,
              X3o2nUUpi: S,
              ...C
            } = vn(e),
            {
              baseVariant: w,
              classNames: T,
              clearLoadingGesture: ee,
              gestureHandlers: E,
              gestureVariant: D,
              isLoading: O,
              setGestureState: k,
              setVariant: A,
              variants: M,
            } = L({
              defaultVariant: `fAlQ6G8Cc`,
              enabledGestures: fn,
              ref: i,
              variant: h,
              variantClassNames: mn,
            }),
            N = yn(e, M),
            P = j(pn, Tt);
          return f(x, {
            id: m ?? o,
            children: f(_n, {
              animate: M,
              initial: !1,
              children: f(gn, {
                value: hn,
                children: f(H, {
                  href: b,
                  motionChild: !0,
                  nodeId: `fAlQ6G8Cc`,
                  openInNewTab: !1,
                  scopeId: `ig_jJjpJR`,
                  children: d(_.a, {
                    ...C,
                    ...E,
                    className: `${j(P, `framer-1h13j1d`, p, T)} framer-2rjd5v`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: N,
                    layoutId: `fAlQ6G8Cc`,
                    ref: i,
                    style: { ...u },
                    ...dn(
                      {
                        "fAlQ6G8Cc-hover": { "data-framer-name": void 0 },
                        "fAlQ6G8Cc-pressed": { "data-framer-name": void 0 },
                      },
                      w,
                      D
                    ),
                    children: [
                      f(ne, {
                        animated: !0,
                        className: `framer-1jm8sz1`,
                        Component: g,
                        layoutDependency: N,
                        layoutId: `Uu4XlCIU4`,
                        style: { "--1df8v9o": v, scale: 1 },
                        variants: {
                          "fAlQ6G8Cc-hover": { "--1df8v9o": y },
                          "fAlQ6G8Cc-pressed": { "--1df8v9o": y, scale: 1.1 },
                        },
                      }),
                      f(K, {
                        __fromCanvasComponent: !0,
                        children: f(a, {
                          children: f(_.p, {
                            className: `framer-styles-preset-l2f0ny`,
                            "data-styles-preset": `dLBf9J5bU`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-a0htzi, rgb(255, 255, 255))`,
                            },
                            children: `INSTAGRAM`,
                          }),
                        }),
                        className: `framer-puker5`,
                        fonts: [`Inter`],
                        layoutDependency: N,
                        layoutId: `Y5EmUBKU4`,
                        style: {
                          "--extracted-a0htzi": `rgb(255, 255, 255)`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                          scale: 1,
                        },
                        text: S,
                        variants: {
                          "fAlQ6G8Cc-pressed": {
                            "--extracted-a0htzi": `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                            scale: 0.9,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...dn(
                          {
                            "fAlQ6G8Cc-pressed": {
                              children: f(a, {
                                children: f(_.p, {
                                  className: `framer-styles-preset-l2f0ny`,
                                  "data-styles-preset": `dLBf9J5bU`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-a0htzi, var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5)))`,
                                  },
                                  children: `INSTAGRAM`,
                                }),
                              }),
                            },
                          },
                          w,
                          D
                        ),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-wUisx.framer-2rjd5v, .framer-wUisx .framer-2rjd5v { display: block; }`,
          `.framer-wUisx.framer-1h13j1d { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-wUisx .framer-1jm8sz1 { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 36px; }`,
          `.framer-wUisx .framer-puker5 { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          ...wt,
        ],
        `framer-wUisx`
      )),
      (Q.displayName = `Social`),
      (Q.defaultProps = { height: 36, width: 168 }),
      F(Q, {
        zAurrucra: {
          defaultValue: {
            identifier: `module:Ca2AcxE9b4IZVkLA2Lhm/VWTHTPkhUBwF2HyMmTkE/UKnlwzPZs.js:default`,
            moduleId: `Ca2AcxE9b4IZVkLA2Lhm`,
          },
          setModuleId: `eO37kitVCMcNEgHMGd3K`,
          title: `Icon`,
          type: R.VectorSetItem,
        },
        amqUiDYhZ: {
          defaultValue: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)) /* {"name":"Primary text"} */`,
          title: `Stroke`,
          type: R.Color,
        },
        FamudL473: {
          defaultValue: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)) /* {"name":"Accent"} */`,
          title: `Stroke 2`,
          type: R.Color,
        },
        EDjNfg2jG: { title: `Link`, type: R.Link },
        X3o2nUUpi: {
          defaultValue: `INSTAGRAM`,
          displayTextArea: !1,
          title: `Title`,
          type: R.String,
        },
        onX3o2nUUpiChange: { changes: `X3o2nUUpi`, type: R.ChangeHandler },
      }),
      G(
        Q,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...A(Ct),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function $(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn = e(() => {
    (m(),
      I(),
      T(),
      h(),
      qe(),
      ce(),
      Qe(),
      rt(),
      pt(),
      St(),
      fe(),
      Ae(),
      Lt(),
      $t(),
      un(),
      bn(),
      (xn = k(Z)),
      (Sn = k(X)),
      (Cn = k(Y)),
      (wn = k(Q)),
      (Tn = k(ht)),
      (En = k(st)),
      (Dn = O(_.div)),
      (On = [`yoqoBKFza`, `VQ2BaCoG6`, `cDSekUAIa`]),
      (kn = `framer-iQy6k`),
      (An = {
        cDSekUAIa: `framer-v-rfwy42`,
        VQ2BaCoG6: `framer-v-166pqp0`,
        yoqoBKFza: `framer-v-1dmeikn`,
      }),
      (jn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Mn = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Nn = (e, t) => `translateY(-50%) ${t}`),
      (Pn = ({ value: e, children: n }) => {
        let r = t(S),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return f(S.Provider, { value: a, children: n });
      }),
      (Fn = { "footer for tablet": `VQ2BaCoG6`, "Variant 3": `cDSekUAIa`, footer: `yoqoBKFza` }),
      (In = _.create(a)),
      (Ln = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Fn[r.variant] ?? r.variant ?? `yoqoBKFza`,
      })),
      (Rn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (zn = W(
        p(function (e, t) {
          let r = c(null),
            i = t ?? r,
            o = n(),
            { activeLocale: s, setLocale: l } = B(),
            u = V(),
            { style: p, className: m, layoutId: h, variant: g, ...v } = Ln(e),
            {
              baseVariant: y,
              classNames: b,
              clearLoadingGesture: S,
              gestureHandlers: C,
              gestureVariant: w,
              isLoading: T,
              setGestureState: ee,
              setVariant: E,
              variants: O,
            } = L({
              cycleOrder: On,
              defaultVariant: `yoqoBKFza`,
              ref: i,
              variant: g,
              variantClassNames: An,
            }),
            k = Rn(e, O),
            A = j(kn, de, ke);
          re();
          let M = () => y !== `cDSekUAIa`;
          return f(x, {
            id: h ?? o,
            children: f(In, {
              animate: O,
              initial: !1,
              children: f(Pn, {
                value: jn,
                children: d(_.div, {
                  ...v,
                  ...C,
                  className: j(A, `framer-1dmeikn`, m, b),
                  "data-framer-name": `footer`,
                  layoutDependency: k,
                  layoutId: `yoqoBKFza`,
                  ref: i,
                  style: {
                    backgroundColor: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                    ...p,
                  },
                  ...$(
                    {
                      cDSekUAIa: { "data-framer-name": `Variant 3` },
                      VQ2BaCoG6: { "data-framer-name": `footer for tablet` },
                    },
                    y,
                    w
                  ),
                  children: [
                    d(_.div, {
                      className: `framer-1izv1sr`,
                      "data-border": !0,
                      layoutDependency: k,
                      layoutId: `hD5ZhSZfE`,
                      style: {
                        "--border-bottom-width": `2px`,
                        "--border-color": `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                        "--border-left-width": `0px`,
                        "--border-right-width": `0px`,
                        "--border-style": `solid`,
                        "--border-top-width": `0px`,
                        backgroundColor: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                      },
                      children: [
                        f(oe, {
                          background: {
                            alt: `MASSHAW Live`,
                            fit: `fill`,
                            intrinsicHeight: 1350,
                            intrinsicWidth: 1350,
                            loading: N(
                              (u?.y || 0) +
                                0 +
                                (((u?.height || 800) -
                                  0 -
                                  (((u?.height || 800) - 0) * 0.22 +
                                    ((u?.height || 800) - 0) * 0.34 +
                                    ((u?.height || 800) - 0) * 0.44 +
                                    0)) /
                                  2 +
                                  0 +
                                  0) +
                                (0 + (((u?.height || 800) - 0) * 0.22 - 31 - 300) / 2)
                            ),
                            pixelHeight: 1350,
                            pixelWidth: 1350,
                            sizes: `400px`,
                            src: `/assets/masshaw/logo-footer.png`,

                          },
                          className: `framer-1so6grd`,
                          layoutDependency: k,
                          layoutId: `WQX8jSkCo`,
                          ...$(
                            {
                              cDSekUAIa: {
                                background: {
                                  alt: `MASSHAW Live`,
                                  fit: `fill`,
                                  intrinsicHeight: 1350,
                                  intrinsicWidth: 1350,
                                  loading: N(
                                    (u?.y || 0) +
                                      0 +
                                      (((u?.height || 1729) - 0 - 1630) / 2 + 0 + 0) +
                                      0 +
                                      0
                                  ),
                                  pixelHeight: 1350,
                                  pixelWidth: 1350,
                                  sizes: `423px`,
                                  src: `/assets/masshaw/logo-footer.png`,

                                },
                              },
                              VQ2BaCoG6: {
                                background: {
                                  alt: `MASSHAW Live`,
                                  fit: `fill`,
                                  intrinsicHeight: 1350,
                                  intrinsicWidth: 1350,
                                  loading: N(
                                    (u?.y || 0) +
                                      0 +
                                      (((u?.height || 939) - 0 - 990.2) / 2 + 0 + 0) +
                                      0 +
                                      0
                                  ),
                                  pixelHeight: 1350,
                                  pixelWidth: 1350,
                                  sizes: `423px`,
                                  src: `/assets/masshaw/logo-footer.png`,

                                },
                              },
                            },
                            y,
                            w
                          ),
                        }),
                        d(_.div, {
                          className: `framer-1390ppx`,
                          layoutDependency: k,
                          layoutId: `Vvyd9CUkF`,
                          children: [
                            d(_.div, {
                              className: `framer-1x3vk3x`,
                              layoutDependency: k,
                              layoutId: `K6otHmaO5`,
                              children: [
                                f(U, {
                                  height: 42,
                                  width: `165px`,
                                  y:
                                    (u?.y || 0) +
                                    0 +
                                    (((u?.height || 800) -
                                      0 -
                                      (((u?.height || 800) - 0) * 0.22 +
                                        ((u?.height || 800) - 0) * 0.34 +
                                        ((u?.height || 800) - 0) * 0.44 +
                                        0)) /
                                      2 +
                                      0 +
                                      0) +
                                    (0 + (((u?.height || 800) - 0) * 0.22 - 31 - 160.2) / 2) +
                                    25 +
                                    0 +
                                    0,
                                  ...$(
                                    {
                                      cDSekUAIa: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 1729) - 0 - 1630) / 2 + 0 + 0) +
                                          0 +
                                          124 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                      VQ2BaCoG6: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 939) - 0 - 990.2) / 2 + 0 + 0) +
                                          0 +
                                          124 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                  children: f(P, {
                                    className: `framer-1en1q12-container`,
                                    layoutDependency: k,
                                    layoutId: `bKv_lapa4-container`,
                                    nodeId: `bKv_lapa4`,
                                    rendersWithMotion: !0,
                                    scopeId: `lOhS48Ngz`,
                                    children: f(Z, {
                                      height: `100%`,
                                      id: `bKv_lapa4`,
                                      ins8T6Y4Q: `STAGE `,
                                      Kc9I8KuEC: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      layoutId: `bKv_lapa4`,
                                      style: { width: `100%` },
                                      width: `100%`,
                                      zoBZrEvkz: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                    }),
                                  }),
                                }),
                                f(U, {
                                  height: 42,
                                  width: `165px`,
                                  y:
                                    (u?.y || 0) +
                                    0 +
                                    (((u?.height || 800) -
                                      0 -
                                      (((u?.height || 800) - 0) * 0.22 +
                                        ((u?.height || 800) - 0) * 0.34 +
                                        ((u?.height || 800) - 0) * 0.44 +
                                        0)) /
                                      2 +
                                      0 +
                                      0) +
                                    (0 + (((u?.height || 800) - 0) * 0.22 - 31 - 160.2) / 2) +
                                    25 +
                                    0 +
                                    0,
                                  ...$(
                                    {
                                      cDSekUAIa: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 1729) - 0 - 1630) / 2 + 0 + 0) +
                                          0 +
                                          124 +
                                          0 +
                                          0 +
                                          0 +
                                          42,
                                      },
                                      VQ2BaCoG6: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 939) - 0 - 990.2) / 2 + 0 + 0) +
                                          0 +
                                          124 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                  children: f(P, {
                                    className: `framer-pv82nb-container`,
                                    layoutDependency: k,
                                    layoutId: `icJLne630-container`,
                                    nodeId: `icJLne630`,
                                    rendersWithMotion: !0,
                                    scopeId: `lOhS48Ngz`,
                                    children: f(Z, {
                                      height: `100%`,
                                      id: `icJLne630`,
                                      ins8T6Y4Q: `CULTURE`,
                                      Kc9I8KuEC: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      layoutId: `icJLne630`,
                                      style: { width: `100%` },
                                      width: `100%`,
                                      zoBZrEvkz: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    }),
                                  }),
                                }),
                                f(U, {
                                  height: 42,
                                  width: `165px`,
                                  y:
                                    (u?.y || 0) +
                                    0 +
                                    (((u?.height || 800) -
                                      0 -
                                      (((u?.height || 800) - 0) * 0.22 +
                                        ((u?.height || 800) - 0) * 0.34 +
                                        ((u?.height || 800) - 0) * 0.44 +
                                        0)) /
                                      2 +
                                      0 +
                                      0) +
                                    (0 + (((u?.height || 800) - 0) * 0.22 - 31 - 160.2) / 2) +
                                    25 +
                                    0 +
                                    0,
                                  ...$(
                                    {
                                      cDSekUAIa: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 1729) - 0 - 1630) / 2 + 0 + 0) +
                                          0 +
                                          124 +
                                          0 +
                                          0 +
                                          0 +
                                          84,
                                      },
                                      VQ2BaCoG6: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 939) - 0 - 990.2) / 2 + 0 + 0) +
                                          0 +
                                          124 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                  children: f(P, {
                                    className: `framer-1xb2t7z-container`,
                                    layoutDependency: k,
                                    layoutId: `CqSQK9zeu-container`,
                                    nodeId: `CqSQK9zeu`,
                                    rendersWithMotion: !0,
                                    scopeId: `lOhS48Ngz`,
                                    children: f(Z, {
                                      height: `100%`,
                                      id: `CqSQK9zeu`,
                                      ins8T6Y4Q: `MUSIC`,
                                      Kc9I8KuEC: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      layoutId: `CqSQK9zeu`,
                                      style: { width: `100%` },
                                      width: `100%`,
                                      zoBZrEvkz: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                    }),
                                  }),
                                }),
                                f(U, {
                                  height: 42,
                                  width: `165px`,
                                  y:
                                    (u?.y || 0) +
                                    0 +
                                    (((u?.height || 800) -
                                      0 -
                                      (((u?.height || 800) - 0) * 0.22 +
                                        ((u?.height || 800) - 0) * 0.34 +
                                        ((u?.height || 800) - 0) * 0.44 +
                                        0)) /
                                      2 +
                                      0 +
                                      0) +
                                    (0 + (((u?.height || 800) - 0) * 0.22 - 31 - 160.2) / 2) +
                                    25 +
                                    0 +
                                    0,
                                  ...$(
                                    {
                                      cDSekUAIa: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 1729) - 0 - 1630) / 2 + 0 + 0) +
                                          0 +
                                          124 +
                                          0 +
                                          0 +
                                          0 +
                                          126,
                                      },
                                      VQ2BaCoG6: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 939) - 0 - 990.2) / 2 + 0 + 0) +
                                          0 +
                                          124 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                  children: f(P, {
                                    className: `framer-e05r5y-container`,
                                    layoutDependency: k,
                                    layoutId: `pDPY98bwc-container`,
                                    nodeId: `pDPY98bwc`,
                                    rendersWithMotion: !0,
                                    scopeId: `lOhS48Ngz`,
                                    children: f(Z, {
                                      height: `100%`,
                                      id: `pDPY98bwc`,
                                      ins8T6Y4Q: `MOMENTS`,
                                      Kc9I8KuEC: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      layoutId: `pDPY98bwc`,
                                      style: { width: `100%` },
                                      width: `100%`,
                                      zoBZrEvkz: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            f(_.div, {
                              className: `framer-t9pnne`,
                              layoutDependency: k,
                              layoutId: `FG1u28Q42`,
                              children: d(_.label, {
                                className: `framer-nat550`,
                                layoutDependency: k,
                                layoutId: `re1RLIeim`,
                                children: [
                                  f(K, {
                                    __fromCanvasComponent: !0,
                                    children: f(a, {
                                      children: f(_.p, {
                                        className: `framer-styles-preset-1jbvytf`,
                                        "data-styles-preset": `fKPd4S2BO`,
                                        dir: `auto`,
                                        children: `newsletter: not active yet`,
                                      }),
                                    }),
                                    className: `framer-1fxekje`,
                                    fonts: [`Inter`],
                                    layoutDependency: k,
                                    layoutId: `mqPgHGCaC`,
                                    style: {
                                      "--framer-link-text-color": `rgb(0, 153, 255)`,
                                      "--framer-link-text-decoration": `underline`,
                                    },
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  d(_.div, {
                                    className: `framer-1c8lzhn`,
                                    layoutDependency: k,
                                    layoutId: `I5bMMvtgm`, inert: ``, "aria-disabled": !0,
                                    children: [
                                      f(ae, {
                                        className: `framer-cvdkog`,
                                        inputName: `Email`,
                                        layoutDependency: k,
                                        layoutId: `svB1soLcm`,
                                        placeholder: `Sign-up is not open yet`,
                                        style: {
                                          "--framer-input-background": `rgba(187, 187, 187, 0.15)`,
                                          "--framer-input-border-bottom-width": `1px`,
                                          "--framer-input-border-color": `rgba(136, 136, 136, 0.1)`,
                                          "--framer-input-border-left-width": `1px`,
                                          "--framer-input-border-radius-bottom-left": `10px`,
                                          "--framer-input-border-radius-bottom-right": `10px`,
                                          "--framer-input-border-radius-top-left": `10px`,
                                          "--framer-input-border-radius-top-right": `10px`,
                                          "--framer-input-border-right-width": `1px`,
                                          "--framer-input-border-style": `solid`,
                                          "--framer-input-border-top-width": `1px`,
                                          "--framer-input-font-color": `rgb(153, 153, 153)`,
                                          "--framer-input-icon-mask-image": `none`,
                                          "--framer-input-placeholder-color": `rgb(153, 153, 153)`,
                                        },
                                        type: `email`,
                                      }),
                                      f(U, {
                                        height: 34,
                                        width: `76px`,
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 800) -
                                            0 -
                                            (((u?.height || 800) - 0) * 0.22 +
                                              ((u?.height || 800) - 0) * 0.34 +
                                              ((u?.height || 800) - 0) * 0.44 +
                                              0)) /
                                            2 +
                                            0 +
                                            0) +
                                          (0 + (((u?.height || 800) - 0) * 0.22 - 31 - 160.2) / 2) +
                                          25 +
                                          72 +
                                          0 +
                                          0 +
                                          0 +
                                          23.2 +
                                          3,
                                        ...$(
                                          {
                                            cDSekUAIa: {
                                              y:
                                                (u?.y || 0) +
                                                0 +
                                                (((u?.height || 1729) - 0 - 1630) / 2 + 0 + 0) +
                                                0 +
                                                124 +
                                                0 +
                                                168 +
                                                9 +
                                                0 +
                                                0 +
                                                23.2 +
                                                0 +
                                                54,
                                            },
                                            VQ2BaCoG6: {
                                              y:
                                                (u?.y || 0) +
                                                0 +
                                                (((u?.height || 939) - 0 - 990.2) / 2 + 0 + 0) +
                                                0 +
                                                124 +
                                                0 +
                                                125 +
                                                0 +
                                                0 +
                                                0 +
                                                23.2 +
                                                3,
                                            },
                                          },
                                          y,
                                          w
                                        ),
                                        children: f(P, {
                                          className: `framer-qduxac-container`,
                                          layoutDependency: k,
                                          layoutId: `FM2BDoW4a-container`,
                                          nodeId: `FM2BDoW4a`,
                                          rendersWithMotion: !0,
                                          scopeId: `lOhS48Ngz`,
                                          children: f(X, {
                                            height: `100%`,
                                            id: `FM2BDoW4a`,
                                            layoutId: `FM2BDoW4a`,
                                            style: { height: `100%`, width: `100%` },
                                            variant: Mn(`IKNIdHlxB`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    d(_.div, {
                      className: `framer-1cdp8z9`,
                      "data-border": !0,
                      layoutDependency: k,
                      layoutId: `bb792c_Ql`,
                      style: {
                        "--border-bottom-width": `2px`,
                        "--border-color": `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                        "--border-left-width": `0px`,
                        "--border-right-width": `0px`,
                        "--border-style": `solid`,
                        "--border-top-width": `0px`,
                        backgroundColor: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                      },
                      children: [
                        d(_.div, {
                          className: `framer-7on38l`,
                          layoutDependency: k,
                          layoutId: `MHb9FJjEt`,
                          children: [
                            f(K, {
                              __fromCanvasComponent: !0,
                              children: f(a, {
                                children: f(_.h3, {
                                  className: `framer-styles-preset-f84m8b`,
                                  "data-styles-preset": `PxT2sfwTw`,
                                  dir: `auto`,
                                  children: `Navigation`,
                                }),
                              }),
                              className: `framer-11cynd5`,
                              fonts: [`Inter`],
                              layoutDependency: k,
                              layoutId: `NEfm4L09z`,
                              style: {
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            d(_.div, {
                              className: `framer-107xxam`,
                              layoutDependency: k,
                              layoutId: `wtuL6TZpF`,
                              children: [
                                f(z, {
                                  links: [
                                    {
                                      href: { webPageId: `xHmsw0fEy` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `xHmsw0fEy` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `xHmsw0fEy` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    f(U, {
                                      height: 27,
                                      width: `110px`,
                                      y:
                                        (u?.y || 0) +
                                        0 +
                                        (((u?.height || 800) -
                                          0 -
                                          (((u?.height || 800) - 0) * 0.22 +
                                            ((u?.height || 800) - 0) * 0.34 +
                                            ((u?.height || 800) - 0) * 0.44 +
                                            0)) /
                                          2 +
                                          ((u?.height || 800) - 0) * 0.22 +
                                          0) +
                                        (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 225) / 2) +
                                        0 +
                                        58 +
                                        0 +
                                        0,
                                      ...$(
                                        {
                                          cDSekUAIa: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                              10 +
                                              0 +
                                              0 +
                                              58 +
                                              0 +
                                              0,
                                          },
                                          VQ2BaCoG6: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                              31.5 +
                                              0 +
                                              58 +
                                              0 +
                                              0,
                                          },
                                        },
                                        y,
                                        w
                                      ),
                                      children: f(P, {
                                        className: `framer-flqlhm-container`,
                                        layoutDependency: k,
                                        layoutId: `CsG75MI8h-container`,
                                        nodeId: `CsG75MI8h`,
                                        rendersWithMotion: !0,
                                        scopeId: `lOhS48Ngz`,
                                        children: f(Y, {
                                          height: `100%`,
                                          hOrjFMBQZ: e[0],
                                          id: `CsG75MI8h`,
                                          J9nN2z8Vo: `EVENTS`,
                                          kDU4ukucj: `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                                          layoutId: `CsG75MI8h`,
                                          MDFA9T5c3: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          style: { height: `100%`, width: `100%` },
                                          vHMaBCRFt: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                          width: `100%`,
                                          ...$(
                                            {
                                              cDSekUAIa: { hOrjFMBQZ: e[2] },
                                              VQ2BaCoG6: { hOrjFMBQZ: e[1] },
                                            },
                                            y,
                                            w
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                f(z, {
                                  links: [
                                    {
                                      href: { webPageId: `F_W0d1vzb` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `F_W0d1vzb` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `F_W0d1vzb` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    f(U, {
                                      height: 27,
                                      width: `110px`,
                                      y:
                                        (u?.y || 0) +
                                        0 +
                                        (((u?.height || 800) -
                                          0 -
                                          (((u?.height || 800) - 0) * 0.22 +
                                            ((u?.height || 800) - 0) * 0.34 +
                                            ((u?.height || 800) - 0) * 0.44 +
                                            0)) /
                                          2 +
                                          ((u?.height || 800) - 0) * 0.22 +
                                          0) +
                                        (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 225) / 2) +
                                        0 +
                                        58 +
                                        0 +
                                        35,
                                      ...$(
                                        {
                                          cDSekUAIa: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                              10 +
                                              0 +
                                              0 +
                                              58 +
                                              0 +
                                              35,
                                          },
                                          VQ2BaCoG6: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                              31.5 +
                                              0 +
                                              58 +
                                              0 +
                                              35,
                                          },
                                        },
                                        y,
                                        w
                                      ),
                                      children: f(P, {
                                        className: `framer-6anvqu-container`,
                                        "data-framer-name": `ARTISTS`,
                                        layoutDependency: k,
                                        layoutId: `k7YzSHr7z-container`,
                                        name: `ARTISTS`,
                                        nodeId: `k7YzSHr7z`,
                                        rendersWithMotion: !0,
                                        scopeId: `lOhS48Ngz`,
                                        children: f(Y, {
                                          height: `100%`,
                                          hOrjFMBQZ: e[0],
                                          id: `k7YzSHr7z`,
                                          J9nN2z8Vo: `ARTISTS`,
                                          kDU4ukucj: `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                                          layoutId: `k7YzSHr7z`,
                                          MDFA9T5c3: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          name: `ARTISTS`,
                                          style: { height: `100%`, width: `100%` },
                                          vHMaBCRFt: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                          width: `100%`,
                                          ...$(
                                            {
                                              cDSekUAIa: { hOrjFMBQZ: e[2] },
                                              VQ2BaCoG6: { hOrjFMBQZ: e[1] },
                                            },
                                            y,
                                            w
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                f(z, {
                                  links: [
                                    {
                                      href: { hash: `:mHJP6h1Mb`, webPageId: `xHmsw0fEy` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:mHJP6h1Mb`, webPageId: `xHmsw0fEy` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:mHJP6h1Mb`, webPageId: `xHmsw0fEy` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    f(U, {
                                      height: 27,
                                      width: `110px`,
                                      y:
                                        (u?.y || 0) +
                                        0 +
                                        (((u?.height || 800) -
                                          0 -
                                          (((u?.height || 800) - 0) * 0.22 +
                                            ((u?.height || 800) - 0) * 0.34 +
                                            ((u?.height || 800) - 0) * 0.44 +
                                            0)) /
                                          2 +
                                          ((u?.height || 800) - 0) * 0.22 +
                                          0) +
                                        (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 225) / 2) +
                                        0 +
                                        58 +
                                        0 +
                                        70,
                                      ...$(
                                        {
                                          cDSekUAIa: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                              10 +
                                              0 +
                                              0 +
                                              58 +
                                              0 +
                                              70,
                                          },
                                          VQ2BaCoG6: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                              31.5 +
                                              0 +
                                              58 +
                                              0 +
                                              70,
                                          },
                                        },
                                        y,
                                        w
                                      ),
                                      children: f(P, {
                                        className: `framer-o0r0od-container`,
                                        "data-framer-name": `ARCHIVE`,
                                        layoutDependency: k,
                                        layoutId: `zFq28S90f-container`,
                                        name: `ARCHIVE`,
                                        nodeId: `zFq28S90f`,
                                        rendersWithMotion: !0,
                                        scopeId: `lOhS48Ngz`,
                                        children: f(Y, {
                                          height: `100%`,
                                          hOrjFMBQZ: e[0],
                                          id: `zFq28S90f`,
                                          J9nN2z8Vo: `ARCHIVE`,
                                          kDU4ukucj: `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                                          layoutId: `zFq28S90f`,
                                          MDFA9T5c3: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          name: `ARCHIVE`,
                                          style: { height: `100%`, width: `100%` },
                                          vHMaBCRFt: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                          width: `100%`,
                                          ...$(
                                            {
                                              cDSekUAIa: { hOrjFMBQZ: e[2] },
                                              VQ2BaCoG6: { hOrjFMBQZ: e[1] },
                                            },
                                            y,
                                            w
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                f(z, {
                                  links: [
                                    {
                                      href: { webPageId: `WUtVtHF2s` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `WUtVtHF2s` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `WUtVtHF2s` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    f(U, {
                                      height: 27,
                                      width: `110px`,
                                      y:
                                        (u?.y || 0) +
                                        0 +
                                        (((u?.height || 800) -
                                          0 -
                                          (((u?.height || 800) - 0) * 0.22 +
                                            ((u?.height || 800) - 0) * 0.34 +
                                            ((u?.height || 800) - 0) * 0.44 +
                                            0)) /
                                          2 +
                                          ((u?.height || 800) - 0) * 0.22 +
                                          0) +
                                        (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 225) / 2) +
                                        0 +
                                        58 +
                                        0 +
                                        105,
                                      ...$(
                                        {
                                          cDSekUAIa: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                              10 +
                                              0 +
                                              0 +
                                              58 +
                                              0 +
                                              105,
                                          },
                                          VQ2BaCoG6: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                              31.5 +
                                              0 +
                                              58 +
                                              0 +
                                              105,
                                          },
                                        },
                                        y,
                                        w
                                      ),
                                      children: f(P, {
                                        className: `framer-nmzu9q-container`,
                                        "data-framer-name": `ABOUT`,
                                        layoutDependency: k,
                                        layoutId: `fnIR8X1x6-container`,
                                        name: `ABOUT`,
                                        nodeId: `fnIR8X1x6`,
                                        rendersWithMotion: !0,
                                        scopeId: `lOhS48Ngz`,
                                        children: f(Y, {
                                          height: `100%`,
                                          hOrjFMBQZ: e[0],
                                          id: `fnIR8X1x6`,
                                          J9nN2z8Vo: `ABOUT`,
                                          kDU4ukucj: `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                                          layoutId: `fnIR8X1x6`,
                                          MDFA9T5c3: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          name: `ABOUT`,
                                          style: { height: `100%`, width: `100%` },
                                          vHMaBCRFt: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                          width: `100%`,
                                          ...$(
                                            {
                                              cDSekUAIa: { hOrjFMBQZ: e[2] },
                                              VQ2BaCoG6: { hOrjFMBQZ: e[1] },
                                            },
                                            y,
                                            w
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                f(z, {
                                  links: [
                                    {
                                      href: { webPageId: `Sw_C0KiiC` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `Sw_C0KiiC` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `Sw_C0KiiC` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    f(U, {
                                      height: 27,
                                      width: `110px`,
                                      y:
                                        (u?.y || 0) +
                                        0 +
                                        (((u?.height || 800) -
                                          0 -
                                          (((u?.height || 800) - 0) * 0.22 +
                                            ((u?.height || 800) - 0) * 0.34 +
                                            ((u?.height || 800) - 0) * 0.44 +
                                            0)) /
                                          2 +
                                          ((u?.height || 800) - 0) * 0.22 +
                                          0) +
                                        (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 225) / 2) +
                                        0 +
                                        58 +
                                        0 +
                                        140,
                                      ...$(
                                        {
                                          cDSekUAIa: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                              10 +
                                              0 +
                                              0 +
                                              58 +
                                              0 +
                                              140,
                                          },
                                          VQ2BaCoG6: {
                                            y:
                                              (u?.y || 0) +
                                              0 +
                                              (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                              31.5 +
                                              0 +
                                              58 +
                                              0 +
                                              140,
                                          },
                                        },
                                        y,
                                        w
                                      ),
                                      children: f(P, {
                                        className: `framer-p618e6-container`,
                                        "data-framer-name": `CONTACT`,
                                        layoutDependency: k,
                                        layoutId: `LDjlRi7sw-container`,
                                        name: `CONTACT`,
                                        nodeId: `LDjlRi7sw`,
                                        rendersWithMotion: !0,
                                        scopeId: `lOhS48Ngz`,
                                        children: f(Y, {
                                          height: `100%`,
                                          hOrjFMBQZ: e[0],
                                          id: `LDjlRi7sw`,
                                          J9nN2z8Vo: `GALLERY`,
                                          kDU4ukucj: `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                                          layoutId: `LDjlRi7sw`,
                                          MDFA9T5c3: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          name: `CONTACT`,
                                          style: { height: `100%`, width: `100%` },
                                          vHMaBCRFt: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                          width: `100%`,
                                          ...$(
                                            {
                                              cDSekUAIa: { hOrjFMBQZ: e[2] },
                                              VQ2BaCoG6: { hOrjFMBQZ: e[1] },
                                            },
                                            y,
                                            w
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        d(_.div, {
                          className: `framer-jp4on5`,
                          layoutDependency: k,
                          layoutId: `ya6OxVm_O`,
                          children: [
                            f(K, {
                              __fromCanvasComponent: !0,
                              children: f(a, {
                                children: f(_.h3, {
                                  className: `framer-styles-preset-f84m8b`,
                                  "data-styles-preset": `PxT2sfwTw`,
                                  dir: `auto`,
                                  children: `Social`,
                                }),
                              }),
                              className: `framer-1i09z04`,
                              fonts: [`Inter`],
                              layoutDependency: k,
                              layoutId: `MW8DIIFR_`,
                              style: {
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            d(_.div, {
                              className: `framer-8ub1yi`,
                              layoutDependency: k,
                              layoutId: `OH4cqP1Cx`,
                              children: [
                                f(U, {
                                  height: 36,
                                  y:
                                    (u?.y || 0) +
                                    0 +
                                    (((u?.height || 800) -
                                      0 -
                                      (((u?.height || 800) - 0) * 0.22 +
                                        ((u?.height || 800) - 0) * 0.34 +
                                        ((u?.height || 800) - 0) * 0.44 +
                                        0)) /
                                      2 +
                                      ((u?.height || 800) - 0) * 0.22 +
                                      0) +
                                    (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 253) / 2) +
                                    0 +
                                    58 +
                                    0 +
                                    0,
                                  ...$(
                                    {
                                      cDSekUAIa: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                          10 +
                                          245 +
                                          0 +
                                          60 +
                                          0 +
                                          0,
                                      },
                                      VQ2BaCoG6: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                          17.5 +
                                          0 +
                                          60 +
                                          0 +
                                          0,
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                  children: f(P, {
                                    className: `framer-1lnormy-container`,
                                    layoutDependency: k,
                                    layoutId: `OkuZNrJhc-container`,
                                    nodeId: `OkuZNrJhc`,
                                    rendersWithMotion: !0,
                                    scopeId: `lOhS48Ngz`,
                                    children: f(Q, {
                                      amqUiDYhZ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      FamudL473: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      height: `100%`,
                                      id: `OkuZNrJhc`,
                                      layoutId: `OkuZNrJhc`,
                                      width: `100%`,
                                      X3o2nUUpi: `INSTAGRAM`, EDjNfg2jG: `https://www.instagram.com/masshawevents/`,
                                      zAurrucra: pe,
                                    }),
                                  }),
                                }),
                                f(U, {
                                  height: 36,
                                  y:
                                    (u?.y || 0) +
                                    0 +
                                    (((u?.height || 800) -
                                      0 -
                                      (((u?.height || 800) - 0) * 0.22 +
                                        ((u?.height || 800) - 0) * 0.34 +
                                        ((u?.height || 800) - 0) * 0.44 +
                                        0)) /
                                      2 +
                                      ((u?.height || 800) - 0) * 0.22 +
                                      0) +
                                    (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 253) / 2) +
                                    0 +
                                    58 +
                                    0 +
                                    53,
                                  ...$(
                                    {
                                      cDSekUAIa: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                          10 +
                                          245 +
                                          0 +
                                          60 +
                                          0 +
                                          53,
                                      },
                                      VQ2BaCoG6: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                          17.5 +
                                          0 +
                                          60 +
                                          0 +
                                          53,
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                  children: f(P, {
                                    className: `framer-ytd0hh-container`,
                                    layoutDependency: k,
                                    layoutId: `oupezgyew-container`,
                                    nodeId: `oupezgyew`,
                                    rendersWithMotion: !0,
                                    scopeId: `lOhS48Ngz`,
                                    children: f(Q, {
                                      amqUiDYhZ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      FamudL473: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      height: `100%`,
                                      id: `oupezgyew`,
                                      layoutId: `oupezgyew`,
                                      width: `100%`,
                                      X3o2nUUpi: `FACEBOOK`, EDjNfg2jG: `https://www.facebook.com/share/18Ps8euH8f/?mibextid=wwXIfr`,
                                      zAurrucra: Ke,
                                    }),
                                  }),
                                }),
                                f(U, {
                                  height: 36,
                                  y:
                                    (u?.y || 0) +
                                    0 +
                                    (((u?.height || 800) -
                                      0 -
                                      (((u?.height || 800) - 0) * 0.22 +
                                        ((u?.height || 800) - 0) * 0.34 +
                                        ((u?.height || 800) - 0) * 0.44 +
                                        0)) /
                                      2 +
                                      ((u?.height || 800) - 0) * 0.22 +
                                      0) +
                                    (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 253) / 2) +
                                    0 +
                                    58 +
                                    0 +
                                    106,
                                  ...$(
                                    {
                                      cDSekUAIa: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                          10 +
                                          245 +
                                          0 +
                                          60 +
                                          0 +
                                          106,
                                      },
                                      VQ2BaCoG6: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                          17.5 +
                                          0 +
                                          60 +
                                          0 +
                                          106,
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                  children: f(P, {
                                    className: `framer-orbml5-container`,
                                    layoutDependency: k,
                                    layoutId: `QHXYMQnO9-container`,
                                    nodeId: `QHXYMQnO9`,
                                    rendersWithMotion: !0,
                                    scopeId: `lOhS48Ngz`,
                                    children: f(Q, {
                                      amqUiDYhZ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      FamudL473: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      height: `100%`,
                                      id: `QHXYMQnO9`,
                                      layoutId: `QHXYMQnO9`,
                                      width: `100%`,
                                      X3o2nUUpi: `LINKEDIN`, EDjNfg2jG: `https://www.linkedin.com/in/masshaw-events-462543458/`,
                                      zAurrucra: Ze,
                                    }),
                                  }),
                                }),
                                f(U, {
                                  height: 36,
                                  y:
                                    (u?.y || 0) +
                                    0 +
                                    (((u?.height || 800) -
                                      0 -
                                      (((u?.height || 800) - 0) * 0.22 +
                                        ((u?.height || 800) - 0) * 0.34 +
                                        ((u?.height || 800) - 0) * 0.44 +
                                        0)) /
                                      2 +
                                      ((u?.height || 800) - 0) * 0.22 +
                                      0) +
                                    (10 + (((u?.height || 800) - 0) * 0.34 - 20 - 253) / 2) +
                                    0 +
                                    58 +
                                    0 +
                                    159,
                                  ...$(
                                    {
                                      cDSekUAIa: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 1729) - 0 - 1630) / 2 + 453 + 0) +
                                          10 +
                                          245 +
                                          0 +
                                          60 +
                                          0 +
                                          159,
                                      },
                                      VQ2BaCoG6: {
                                        y:
                                          (u?.y || 0) +
                                          0 +
                                          (((u?.height || 939) - 0 - 990.2) / 2 + 330.2 + 0) +
                                          17.5 +
                                          0 +
                                          60 +
                                          0 +
                                          159,
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                  children: f(P, {
                                    className: `framer-1ekkqll-container`,
                                    layoutDependency: k,
                                    layoutId: `eT3kiG9k0-container`,
                                    nodeId: `eT3kiG9k0`,
                                    rendersWithMotion: !0,
                                    scopeId: `lOhS48Ngz`,
                                    children: f(Q, {
                                      amqUiDYhZ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      FamudL473: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      height: `100%`,
                                      id: `eT3kiG9k0`,
                                      layoutId: `eT3kiG9k0`,
                                      width: `100%`,
                                      X3o2nUUpi: `YOUTUBE`, EDjNfg2jG: `https://www.youtube.com/@masshawevents7057`,
                                      zAurrucra: nt,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        d(_.div, {
                          className: `framer-1byk8kv`,
                          layoutDependency: k,
                          layoutId: `KjPyYhjdB`,
                          children: [
                            f(K, {
                              __fromCanvasComponent: !0,
                              children: f(a, {
                                children: f(_.h3, {
                                  className: `framer-styles-preset-f84m8b`,
                                  "data-styles-preset": `PxT2sfwTw`,
                                  dir: `auto`,
                                  children: `Location`,
                                }),
                              }),
                              className: `framer-sbzv45`,
                              fonts: [`Inter`],
                              layoutDependency: k,
                              layoutId: `cj7YSubUT`,
                              style: {
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            f(U, {
                              children: f(P, {
                                className: `framer-1a0horj-container`,
                                isAuthoredByUser: !0,
                                layoutDependency: k,
                                layoutId: `GgTQC16Vn-container`,
                                nodeId: `GgTQC16Vn`,
                                rendersWithMotion: !0,
                                scopeId: `lOhS48Ngz`,
                                children: f(ht, {
                                  accentColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                  backgroundColor: `rgb(0, 0, 0)`,
                                  dotSize: 2.5,
                                  enableCrosshairPulse: !0,
                                  footerFontColor: `rgb(242, 242, 242)`,
                                  footerFontFamily: `'JetBrains Mono', 'IBM Plex Mono', 'Roboto Mono', 'Courier New', monospace`,
                                  footerFontSize: 15,
                                  footerFontWeight: `Bold`,
                                  footerLetterSpacing: 0.35,
                                  footerText: `HYDERABAD/INDIA`,
                                  headerFontColor: `rgb(230, 230, 230)`,
                                  headerFontFamily: `'JetBrains Mono', 'IBM Plex Mono', 'Roboto Mono', 'Courier New', monospace`,
                                  headerFontSize: 14,
                                  headerFontWeight: `Medium`,
                                  headerLetterSpacing: 0.18,
                                  headerText: `03/LOCATION`,
                                  height: `100%`,
                                  id: `GgTQC16Vn`,
                                  layoutId: `GgTQC16Vn`,
                                  mapDotColor: `rgb(59, 59, 59)`,
                                  mapOffsetX: 0,
                                  mapOffsetY: 56,
                                  mapScale: 1.1,
                                  pulseSpeed: 2,
                                  targetX: 71.6,
                                  targetY: 46.2,
                                  transparentBackground: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    d(_.div, {
                      className: `framer-1nytldl`,
                      layoutDependency: k,
                      layoutId: `TXEkyNLii`,
                      children: [
                        f(_.div, {
                          className: `framer-9jhsa2`,
                          layoutDependency: k,
                          layoutId: `SHRCUs1y0`,
                          style: {
                            backgroundColor: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                          },
                          children: f(K, {
                            __fromCanvasComponent: !0,
                            children: f(a, {
                              children: f(_.p, {
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                },
                                children: `MADE FOR THE STAGE.`,
                              }),
                            }),
                            className: `framer-1vq7k2o`,
                            fonts: [`Inter`],
                            layoutDependency: k,
                            layoutId: `KJsq8fD_x`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...$(
                              {
                                cDSekUAIa: {
                                  children: f(a, {
                                    children: f(_.p, {
                                      dir: `auto`,
                                      style: {
                                        "--framer-font-size": `8px`,
                                        "--framer-text-alignment": `end`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                      },
                                      children: `MADE FOR THE STAGE.`,
                                    }),
                                  }),
                                },
                              },
                              y,
                              w
                            ),
                          }),
                        }),
                        f(_.div, {
                          className: `framer-1nct0w6`,
                          layoutDependency: k,
                          layoutId: `GgPRUkNoB`,
                          style: {
                            backgroundColor: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                          },
                          children: f(U, {
                            children: f(P, {
                              className: `framer-1bjjbbn-container`,
                              isAuthoredByUser: !0,
                              layoutDependency: k,
                              layoutId: `Mm71APwCk-container`,
                              nodeId: `Mm71APwCk`,
                              rendersWithMotion: !0,
                              scopeId: `lOhS48Ngz`,
                              children: f(st, {
                                accentColor: `rgb(154, 255, 71)`,
                                backgroundColor: `rgb(8, 8, 8)`,
                                borderColor: `rgb(36, 36, 36)`,
                                borderRadius: 4,
                                brandLogoText: `MASSHAW`,
                                enableHoverGlow: !0,
                                enableHoverTilt: !0,
                                headingLine1: `SEE YOU`,
                                headingLine2: `AT THE SHOW.`,
                                height: `100%`,
                                id: `Mm71APwCk`,
                                interactionLabel: `TEAR HERE ↗`,
                                layoutId: `Mm71APwCk`,
                                location: `HYDERABAD / INDIA`,
                                primaryTextColor: `rgb(242, 241, 237)`,
                                scrollAnimationDuration: 0.9,
                                scrollToTopOnClick: !0,
                                secondaryTextColor: `rgb(119, 119, 119)`,
                                smallLabel: `MADE FOR THE STAGE`,
                                style: { height: `100%`, width: `100%` },
                                tearAnimationDuration: 0.8,
                                ticketBadge: `ADMIT ONE`,
                                ticketColor: `rgb(17, 17, 17)`,
                                ticketHeight: 280,
                                ticketNumber: `EST. 2019`,
                                ticketWidth: 900,
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                        d(_.div, {
                          className: `framer-1cnkyd6`,
                          layoutDependency: k,
                          layoutId: `mm6RJ3xmc`,
                          style: {
                            backgroundColor: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                          },
                          children: [
                            M() &&
                              f(Dn, {
                                className: `framer-jdwngd`,
                                layoutDependency: k,
                                layoutId: `v5sdT3rx2`,
                                tickerEffectAlign: `center`,
                                tickerEffectDirectionModifier: `default`,
                                tickerEffectDraggable: !1,
                                tickerEffectEnabled: !0,
                                tickerEffectGap: 10,
                                tickerEffectHoverModifier: 100,
                                tickerEffectOverflow: `visible`,
                                tickerEffectPosition: `absolute`,
                                tickerEffectStackDirection: `row`,
                                tickerEffectVelocity: 100,
                                transformTemplate: Nn,
                                children: f(D, {
                                  children: f(K, {
                                    __fromCanvasComponent: !0,
                                    children: f(a, {
                                      children: f(_.p, {
                                        dir: `auto`,
                                        style: {
                                          "--font-selector": `RlM7QmViYXMgTmV1ZS1yZWd1bGFy`,
                                          "--framer-font-family": `"Bebas Neue", "Bebas Neue Placeholder", sans-serif`,
                                          "--framer-font-size": `128px`,
                                          "--framer-letter-spacing": `-0.01em`,
                                          "--framer-line-height": `0.8em`,
                                          "--framer-text-color": `var(--extracted-gdpscs, rgba(242, 241, 237, 0.04))`,
                                        },
                                        children: `MASSHAW`,
                                      }),
                                    }),
                                    className: `framer-1k7foae`,
                                    fonts: [`FS;Bebas Neue-regular`],
                                    layoutDependency: k,
                                    layoutId: `glgO8yTwt`,
                                    style: {
                                      "--extracted-gdpscs": `rgba(242, 241, 237, 0.04)`,
                                      "--framer-link-text-color": `rgb(0, 153, 255)`,
                                      "--framer-link-text-decoration": `underline`,
                                    },
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                              }),
                            f(K, {
                              __fromCanvasComponent: !0,
                              children: f(a, {
                                children: f(_.p, {
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                  },
                                  children: `© 2026 MASSHAW. ALL RIGHTS RESERVED`,
                                }),
                              }),
                              className: `framer-1gd8r0j`,
                              fonts: [`Inter`],
                              layoutDependency: k,
                              layoutId: `nlxll8mF8`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...$(
                                {
                                  cDSekUAIa: {
                                    children: f(a, {
                                      children: f(_.p, {
                                        dir: `auto`,
                                        style: {
                                          "--framer-font-size": `8px`,
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                        },
                                        children: `© 2026 MASSHAW`,
                                      }),
                                    }),
                                  },
                                },
                                y,
                                w
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `.framer-iQy6k.framer-mj8tzy, .framer-iQy6k .framer-mj8tzy { display: block; }`,
          `.framer-iQy6k.framer-1dmeikn { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 800px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
          `.framer-iQy6k .framer-1izv1sr { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 22%; justify-content: space-between; overflow: visible; padding: 0px 0px 31px 0px; position: relative; width: 100%; }`,
          `.framer-iQy6k .framer-1so6grd { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 300px; justify-content: flex-start; padding: 0px; position: relative; width: 400px; }`,
          `.framer-iQy6k .framer-1390ppx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 30px; height: min-content; justify-content: center; overflow: visible; padding: 25px 51px 0px 0px; position: relative; width: min-content; }`,
          `.framer-iQy6k .framer-1x3vk3x { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-iQy6k .framer-1en1q12-container, .framer-iQy6k .framer-pv82nb-container, .framer-iQy6k .framer-1xb2t7z-container, .framer-iQy6k .framer-e05r5y-container { flex: none; height: auto; position: relative; width: 165px; }`,
          `.framer-iQy6k .framer-t9pnne { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px 16px 0px 104px; position: relative; width: min-content; }`,
          `.framer-iQy6k .framer-nat550 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 7px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 425px; }`,
          `.framer-iQy6k .framer-1fxekje, .framer-iQy6k .framer-11cynd5, .framer-iQy6k .framer-1i09z04, .framer-iQy6k .framer-sbzv45, .framer-iQy6k .framer-1vq7k2o, .framer-iQy6k .framer-1gd8r0j { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-iQy6k .framer-1c8lzhn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 33px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-iQy6k .framer-cvdkog { --framer-input-focused-border-color: #0099ff; --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 1px; --framer-input-font-family: "Inter"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.2em; --framer-input-font-size: 14px; --framer-input-font-weight: 400; --framer-input-padding: 12px; flex: 1 0 0px; height: 40px; position: relative; width: 1px; }`,
          `.framer-iQy6k .framer-qduxac-container { flex: none; height: 34px; position: relative; width: 76px; }`,
          `.framer-iQy6k .framer-1cdp8z9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 269px; height: 34%; justify-content: center; overflow: visible; padding: 10px; position: relative; width: 100%; }`,
          `.framer-iQy6k .framer-7on38l { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-iQy6k .framer-107xxam { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-iQy6k .framer-flqlhm-container, .framer-iQy6k .framer-6anvqu-container, .framer-iQy6k .framer-o0r0od-container, .framer-iQy6k .framer-nmzu9q-container, .framer-iQy6k .framer-p618e6-container { flex: none; height: 27px; position: relative; width: 110px; }`,
          `.framer-iQy6k .framer-jp4on5 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-iQy6k .framer-8ub1yi { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 17px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-iQy6k .framer-1lnormy-container, .framer-iQy6k .framer-ytd0hh-container, .framer-iQy6k .framer-orbml5-container, .framer-iQy6k .framer-1ekkqll-container, .framer-iQy6k .framer-1a0horj-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-iQy6k .framer-1byk8kv { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 42px; height: min-content; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-iQy6k .framer-1nytldl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 44%; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-iQy6k .framer-9jhsa2 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: flex-end; overflow: visible; padding: 15px; position: relative; width: 1px; }`,
          `.framer-iQy6k .framer-1nct0w6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; z-index: 2; }`,
          `.framer-iQy6k .framer-1bjjbbn-container { flex: none; height: 284px; position: relative; width: 454px; }`,
          `.framer-iQy6k .framer-1cnkyd6 { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: flex-end; overflow: visible; padding: 15px; position: relative; width: 1px; }`,
          `.framer-iQy6k .framer-jdwngd { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: flex-start; left: -790px; overflow: visible; padding: 0px; position: absolute; top: 50%; width: 410px; }`,
          `.framer-iQy6k .framer-1k7foae { flex: none; height: 146px; position: relative; white-space: pre-wrap; width: 417px; word-break: break-word; word-wrap: break-word; z-index: 2; }`,
          `.framer-iQy6k.framer-v-166pqp0.framer-1dmeikn { height: 939px; width: 810px; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-1izv1sr { flex-direction: column; gap: 0px; height: min-content; justify-content: center; padding: 0px; width: min-content; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-1so6grd, .framer-iQy6k.framer-v-rfwy42 .framer-1so6grd { flex-direction: column; height: 124px; width: 423px; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-1390ppx { gap: 83px; padding: 0px 262px 18px 236px; width: 810px; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-1cdp8z9 { gap: 0px; height: 288px; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-7on38l, .framer-iQy6k.framer-v-rfwy42 .framer-7on38l { flex: none; width: 263px; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-jp4on5, .framer-iQy6k.framer-v-rfwy42 .framer-jp4on5 { flex: none; gap: 14px; height: 253px; width: 264px; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-1byk8kv { flex: none; gap: 38px; height: 267px; width: 263px; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-1nytldl, .framer-iQy6k.framer-v-rfwy42 .framer-1nytldl { height: min-content; }`,
          `.framer-iQy6k.framer-v-166pqp0 .framer-9jhsa2, .framer-iQy6k.framer-v-166pqp0 .framer-1cnkyd6, .framer-iQy6k.framer-v-rfwy42 .framer-9jhsa2, .framer-iQy6k.framer-v-rfwy42 .framer-1cnkyd6 { height: 372px; }`,
          `.framer-iQy6k.framer-v-rfwy42.framer-1dmeikn { height: 1729px; width: 390px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1izv1sr { flex-direction: column; gap: 0px; height: min-content; justify-content: center; padding: 0px; width: 390px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1390ppx { gap: 0px; padding: 0px 262px 18px 236px; width: 810px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1x3vk3x { flex-direction: column; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-t9pnne { padding: 9px 0px 0px 32px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-nat550 { height: 134px; width: 352px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1c8lzhn { flex-direction: column; gap: 14px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-cvdkog { flex: none; width: 330px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1cdp8z9 { flex-direction: column; gap: 20px; height: min-content; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1byk8kv { flex: none; gap: 27px; height: 267px; width: 263px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1vq7k2o { white-space: pre-wrap; width: 102px; word-break: break-word; word-wrap: break-word; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1bjjbbn-container { height: 294px; width: 375px; }`,
          `.framer-iQy6k.framer-v-rfwy42 .framer-1gd8r0j { white-space: pre-wrap; width: 158px; word-break: break-word; word-wrap: break-word; }`,
          ...ue,
          ...Oe,
          `.framer-iQy6k[data-border="true"]::after, .framer-iQy6k [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-iQy6k`
      )),
      (zn.displayName = `Footer`),
      (zn.defaultProps = { height: 800, width: 1200 }),
      F(zn, {
        variant: {
          options: [`yoqoBKFza`, `VQ2BaCoG6`, `cDSekUAIa`],
          optionTitles: [`footer`, `footer for tablet`, `Variant 3`],
          title: `Variant`,
          type: R.Enum,
        },
      }),
      G(
        zn,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Bebas Neue`,
                source: `fontshare`,
                style: `normal`,
                uiFamilyName: `Bebas Neue`,
                url: `../../assets/misc/2TXZKBJMJVP3NQX7K7MGJDQFMD4ZMJR7.woff2`,
                weight: `400`,
              },
            ],
          },
          ...xn,
          ...Sn,
          ...Cn,
          ...wn,
          ...Tn,
          ...En,
          ...A(le),
          ...A(De),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (zn.loader = {
        load: (e, t) =>
          M([() => E(Z, {}, t), () => E(X, {}, t), () => E(Y, {}, t), () => E(Q, {}, t)], t),
      }));
  }),
  Vn,
  Hn,
  Un,
  Wn = e(() => {
    (I(),
      ie.loadFonts([`GF;BenchNine-regular`, `GF;BenchNine-700`]),
      (Vn = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `BenchNine`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `BenchNine`,
              url: `../../assets/fonts/ahcbv8612zF4jxrwMosrUsN1jU2gog.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `BenchNine`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `BenchNine`,
              url: `https://fonts.gstatic.com/s/benchnine/v17/ahcev8612zF4jxrwMosT6-xRgGa8q0v8ag.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Hn = [
        `.framer-qu6GM .framer-styles-preset-hckx6c:not(.rich-text-wrapper), .framer-qu6GM .framer-styles-preset-hckx6c.rich-text-wrapper p { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 20px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5)); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-qu6GM .framer-styles-preset-hckx6c:not(.rich-text-wrapper), .framer-qu6GM .framer-styles-preset-hckx6c.rich-text-wrapper p { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5)); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-qu6GM .framer-styles-preset-hckx6c:not(.rich-text-wrapper), .framer-qu6GM .framer-styles-preset-hckx6c.rich-text-wrapper p { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5)); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Un = `framer-qu6GM`));
  });
export {
  Ce as C,
  Se as E,
  we as S,
  J as T,
  ke as _,
  zn as a,
  Ae as b,
  wt as c,
  Ze as d,
  Qe as f,
  He as g,
  Ve as h,
  Wn as i,
  Ct as l,
  qe as m,
  Hn as n,
  Bn as o,
  Ke as p,
  Vn as r,
  Tt as s,
  Un as t,
  Et as u,
  Oe as v,
  Ee as w,
  Te as x,
  De as y,
};
//# sourceMappingURL=QR5fLLhvL.C26gOWoa.mjs.map
