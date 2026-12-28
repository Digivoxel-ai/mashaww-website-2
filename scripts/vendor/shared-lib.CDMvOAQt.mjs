import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  I as r,
  O as i,
  P as a,
  R as o,
  _ as s,
  a as c,
  b as l,
  i as u,
  j as d,
  l as f,
  o as p,
  p as m,
  s as h,
  w as g,
  y as _,
} from "./react.iNMCLRE-.mjs";
import { G as v, M as y, i as b, n as ee, o as x, t as S } from "./motion.BnyVzGcg.mjs";
import {
  A as C,
  I as w,
  L as T,
  O as E,
  Q as D,
  R as O,
  S as k,
  T as A,
  W as j,
  _t as M,
  a as N,
  b as P,
  d as te,
  dt as F,
  gt as I,
  ht as ne,
  it as L,
  k as R,
  p as z,
  r as B,
  rt as re,
  u as ie,
  vt as V,
  w as H,
  x as ae,
  y as oe,
  z as se,
} from "./framer.6pQtWwyR.mjs";
var ce,
  le,
  ue,
  U,
  de = e(() => {
    (h(),
      j(),
      g(),
      (ce = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 4 C 0 1.791 1.791 0 4 0 C 6.209 0 8 1.791 8 4 C 8 6.209 6.209 8 4 8 C 1.791 8 0 6.209 0 4 Z" fill="transparent" height="8px" id="NQawF2yL1" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--1df8v9o, rgb(0,0,0))" transform="translate(8 8)" width="8px"/><path d="M 5 20 C 2.239 20 0 17.761 0 15 L 0 5 C 0 2.239 2.239 0 5 0 L 15 0 C 17.761 0 20 2.239 20 5 L 20 15 C 20 17.761 17.761 20 15 20 Z" fill="transparent" height="20px" id="PagLHxSxQ" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--1df8v9o, rgb(0,0,0))" transform="translate(2 2)" width="20px"/><path d="M 0 0 L 0 0" fill="transparent" height="1px" id="HgrPz15zt" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--1df8v9o, rgb(0,0,0))" transform="translate(17.5 6.5)" width="1px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (le = m((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? p(y.div, { ...a, layoutId: r, ref: t }) : p(`div`, { ...a, ref: t });
      })),
      (ue = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        n2nHSaXfp: n ?? i.n2nHSaXfp ?? `rgb(0, 0, 0)`,
      })),
      (U = V(
        m(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, n2nHSaXfp: o, ...s } = ue(e);
          return p(le, {
            ...s,
            className: E(`framer-gZkvf`, r),
            layoutId: i,
            ref: t,
            style: { "--1df8v9o": o, ...n },
          });
        }),
        [
          `.framer-gZkvf { -webkit-mask: ${ce}; aspect-ratio: 1; background-color: var(--1df8v9o); mask: ${ce}; width: 24px; }`,
        ],
        `framer-gZkvf`
      )),
      (U.displayName = `Instagram`),
      A(U, {
        n2nHSaXfp: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: N.Color },
      }));
  });
function W(e) {
  let {
      color: t,
      accentColor: n,
      trailLength: r,
      flowEase: c,
      trailSizeStart: d,
      trailSizeEnd: m,
      ringSize: h,
      ringThickness: g,
      dotSize: b,
      hideNativeCursor: x,
      enableInteractiveStates: S,
      enableClickPulse: C,
    } = e,
    w = oe.current() === oe.canvas,
    T = l(null),
    E = l(null),
    D = l([]),
    O = l({ x: 0, y: 0 }),
    k = l({ x: 0, y: 0 }),
    A = l([]),
    j = l(!1),
    [M, N] = s(`default`),
    [P, te] = s(!1),
    [F, I] = s([]),
    ne = l(0),
    [L, R] = s(!1),
    [mhReady, mhSet] = s(!1);
  (_(() => mhSet(!0), []),
    _(() => {
    if (!w) {
      if (G) {
        R(!0);
        return;
      }
      return (
        (G = !0),
        () => {
          G = !1;
        }
      );
    }
  }, [w]),
    _(() => {
      let e = j.current ? k.current : { x: O.current.x, y: O.current.y };
      ((A.current = Array.from({ length: r }, () => ({ x: e.x, y: e.y }))), (D.current.length = r));
    }, [r]),
    _(() => {
      if (w || L || o === void 0) return;
      let e = (e, t) => {
          ((k.current.x = e),
            (k.current.y = t),
            (A.current = A.current.map(() => ({ x: e, y: t }))),
            (j.current = !0),
            T.current && (T.current.style.opacity = `1`));
        },
        t = (t) => {
          ((O.current.x = t.clientX),
            (O.current.y = t.clientY),
            j.current || e(t.clientX, t.clientY));
        },
        n = () => {
          T.current && (T.current.style.opacity = `0`);
        },
        r = (t) => {
          (j.current || e(t.clientX, t.clientY), T.current && (T.current.style.opacity = `1`));
        };
      (o.addEventListener(`mousemove`, t, { passive: !0 }),
        document.documentElement.addEventListener(`mouseleave`, n),
        document.documentElement.addEventListener(`mouseenter`, r));
      let i = null;
      return (
        x &&
          ((i = document.createElement(`style`)),
          i.setAttribute(`data-noctra-cursor`, `true`),
          (i.innerHTML = `
                * { cursor: none !important; }
                @keyframes noctraSpin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .noctra-orbit-spin {
                    animation: noctraSpin 2.2s linear infinite;
                }
            `),
          document.head.appendChild(i)),
        () => {
          (o.removeEventListener(`mousemove`, t),
            document.documentElement.removeEventListener(`mouseleave`, n),
            document.documentElement.removeEventListener(`mouseenter`, r),
            i && document.head.removeChild(i));
        }
      );
    }, [w, L, x]),
    _(() => {
      if (w || L || o === void 0) return;
      if (!S) {
        N(`default`);
        return;
      }
      let e = (e) => {
          if (!e) return `default`;
          let t = e.closest(
            `[data-cursor="play"], [data-cursor="drag"], [data-cursor="view"], [data-cursor="hover"]`
          );
          if (t) {
            let e = t.getAttribute(`data-cursor`);
            if (e === `play` || e === `drag` || e === `view` || e === `hover`) return e;
          }
          return e.closest(`[draggable="true"]`)
            ? `drag`
            : e.closest(`a, button, [role="button"], input, textarea, select, summary`)
              ? `hover`
              : `default`;
        },
        t = (t) => {
          let n = e(t.target);
          N((e) => (e === n ? e : n));
        },
        n = () => te(!0),
        r = () => te(!1),
        i = () => N(`drag`),
        a = (t) => {
          let n = e(t.target);
          N(n === `drag` ? `default` : n);
        };
      return (
        o.addEventListener(`mouseover`, t, { passive: !0 }),
        o.addEventListener(`mousedown`, n, { passive: !0 }),
        o.addEventListener(`mouseup`, r, { passive: !0 }),
        o.addEventListener(`dragstart`, i),
        o.addEventListener(`dragend`, a),
        () => {
          (o.removeEventListener(`mouseover`, t),
            o.removeEventListener(`mousedown`, n),
            o.removeEventListener(`mouseup`, r),
            o.removeEventListener(`dragstart`, i),
            o.removeEventListener(`dragend`, a));
        }
      );
    }, [w, L, S]));
  let z = i(() => {
    if (!C) return;
    let e = ne.current++;
    (I((t) => [...t, e]),
      o.setTimeout(() => {
        I((t) => t.filter((t) => t !== e));
      }, 620));
  }, [C]);
  if (
    (_(() => {
      P && z();
    }, [P, z]),
    v(() => {
      if (w || L || !j.current) return;
      let e = Math.min(c * 2.4, 0.95);
      ((k.current.x += (O.current.x - k.current.x) * e),
        (k.current.y += (O.current.y - k.current.y) * e),
        E.current &&
          (E.current.style.transform = `translate3d(${k.current.x}px, ${k.current.y}px, 0) translate(-50%, -50%)`));
      let t = A.current,
        n = k.current.x,
        r = k.current.y,
        i = Math.max(t.length - 1, 1);
      for (let e = 0; e < t.length; e++) {
        let a = t[e];
        ((a.x += (n - a.x) * c), (a.y += (r - a.y) * c), (n = a.x), (r = a.y));
        let o = D.current[e];
        if (!o) continue;
        let s = e / i,
          l = d + (m - d) * s,
          u = (1 - s) * 0.6;
        ((o.style.transform = `translate3d(${a.x}px, ${a.y}px, 0) translate(-50%, -50%)`),
          (o.style.width = `${l}px`),
          (o.style.height = `${l}px`),
          (o.style.opacity = `${u}`),
          (o.style.filter = `blur(${s * 6}px)`));
      }
    }),
    w)
  )
    return f(`div`, {
      style: {
        width: `100%`,
        height: `100%`,
        minWidth: 40,
        minHeight: 40,
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        background: `rgba(10,10,14,0.6)`,
        color: `#8892a0`,
        fontSize: 11,
        fontFamily: `ui-monospace, SFMono-Regular, Menlo, monospace`,
        border: `1px dashed rgba(255,255,255,0.15)`,
        borderRadius: 6,
        textAlign: `center`,
        padding: 8,
      },
      children: [`NOCTRA Cursor`, p(`br`, {}), `(renders in Preview / Published site)`],
    });
  if (L || !mhReady || typeof document > `u`) return null;
  let B = M === `hover` ? 1.55 : M === `drag` ? 1.1 : M === `play` || M === `view` ? 1.35 : 1,
    re = M === "default" ? t : n,
    ie = M === `hover`,
    V = M === `drag`,
    H = !(M === `play` || M === `view`);
  return u(
    f(`div`, {
      ref: T,
      style: {
        position: `fixed`,
        inset: 0,
        width: `100vw`,
        height: `100vh`,
        pointerEvents: `none`,
        zIndex: 999999,
        opacity: 0,
        transition: `opacity 0.25s ease`,
      },
      children: [
        Array.from({ length: r }).map((e, n) =>
          p(
            `div`,
            {
              ref: (e) => (D.current[n] = e),
              style: {
                position: `absolute`,
                top: 0,
                left: 0,
                borderRadius: `50%`,
                background: `radial-gradient(circle, ${t} 0%, ${t}00 72%)`,
                willChange: `transform, opacity, width, height, filter`,
                pointerEvents: `none`,
              },
            },
            n
          )
        ),
        f(`div`, {
          ref: E,
          style: {
            position: `absolute`,
            top: 0,
            left: 0,
            width: 0,
            height: 0,
            willChange: `transform`,
          },
          children: [
            p(ee, {
              children: F.map((e) =>
                f(
                  a,
                  {
                    children: [
                      p(y.div, {
                        initial: { scale: 0.6, opacity: 0.7 },
                        animate: { scale: 2.4, opacity: 0 },
                        exit: { opacity: 0 },
                        transition: { duration: 0.6, ease: `easeOut` },
                        style: {
                          position: `absolute`,
                          top: `50%`,
                          left: `50%`,
                          width: h,
                          height: h,
                          marginLeft: -h / 2,
                          marginTop: -h / 2,
                          borderRadius: `50%`,
                          border: `1.5px solid ${n}`,
                          pointerEvents: `none`,
                        },
                      }),
                      p(y.div, {
                        initial: { scale: 0.4, opacity: 0.9 },
                        animate: { scale: 1.6, opacity: 0 },
                        exit: { opacity: 0 },
                        transition: { duration: 0.6, ease: `easeOut`, delay: 0.06 },
                        style: {
                          position: `absolute`,
                          top: `50%`,
                          left: `50%`,
                          width: h,
                          height: h,
                          marginLeft: -h / 2,
                          marginTop: -h / 2,
                          borderRadius: `50%`,
                          boxShadow: `0 0 14px 2px ${n}`,
                          pointerEvents: `none`,
                        },
                      }),
                    ],
                  },
                  e
                )
              ),
            }),
            p(y.div, {
              animate: { opacity: V ? 0.55 : 0, x: V ? h * 0.55 : 0, scale: V ? 1 : 0.6 },
              transition: { duration: 0.35, ease: `easeOut` },
              style: {
                position: `absolute`,
                top: `50%`,
                left: `50%`,
                width: h * 0.8,
                height: h * 0.8,
                marginLeft: -(h * 0.8) / 2,
                marginTop: -(h * 0.8) / 2,
                borderRadius: `50%`,
                background: n,
                filter: `blur(10px)`,
                pointerEvents: `none`,
              },
            }),
            f(y.div, {
              animate: {
                scale: B,
                borderColor: re,
                boxShadow: M === "default" ? `0 0 0px 0px ${t}00` : `0 0 10px 1px ${n}55`,
              },
              transition: { type: `spring`, stiffness: 260, damping: 20, mass: 0.4 },
              style: {
                position: `absolute`,
                top: `50%`,
                left: `50%`,
                width: h,
                height: h,
                marginLeft: -h / 2,
                marginTop: -h / 2,
                borderRadius: `50%`,
                border: `${g}px solid ${t}`,
                pointerEvents: `none`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                willChange: `transform`,
              },
              children: [
                p(y.div, {
                  animate: { opacity: +!!ie },
                  transition: { duration: 0.25 },
                  style: {
                    position: `absolute`,
                    top: 0,
                    left: 0,
                    width: `100%`,
                    height: `100%`,
                    pointerEvents: `none`,
                  },
                  children: p(`div`, {
                    className: ie ? `noctra-orbit-spin` : ``,
                    style: {
                      position: `absolute`,
                      width: `100%`,
                      height: `100%`,
                      top: 0,
                      left: 0,
                      pointerEvents: `none`,
                    },
                    children: p(`div`, {
                      style: {
                        position: `absolute`,
                        top: -g,
                        left: `50%`,
                        width: Math.max(b * 0.7, 2.5),
                        height: Math.max(b * 0.7, 2.5),
                        borderRadius: `50%`,
                        background: n,
                        boxShadow: `0 0 6px 1px ${n}`,
                        transform: `translate(-50%, -50%)`,
                      },
                    }),
                  }),
                }),
                p(y.svg, {
                  width: h * 0.34,
                  height: h * 0.34,
                  viewBox: `0 0 24 24`,
                  animate: { opacity: +(M === `play`), scale: M === `play` ? 1 : 0.5 },
                  transition: { duration: 0.25, ease: `easeOut` },
                  style: { position: `absolute`, pointerEvents: `none` },
                  children: p(`path`, { d: `M7 4.5v15l13 -7.5z`, fill: n }),
                }),
                p(y.svg, {
                  width: h * 0.36,
                  height: h * 0.36,
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  animate: {
                    opacity: +(M === `view`),
                    scale: M === `view` ? 1 : 0.5,
                    rotate: M === `view` ? 0 : -35,
                  },
                  transition: { duration: 0.25, ease: `easeOut` },
                  style: { position: `absolute`, pointerEvents: `none` },
                  children: p(`path`, {
                    d: `M6 18L18 6M18 6H9M18 6V15`,
                    stroke: n,
                    strokeWidth: 2,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                  }),
                }),
                p(y.div, {
                  animate: {
                    opacity: H ? (M === `drag` ? 0.45 : 1) : 0,
                    scale: H ? (M === `hover` ? 1.9 : M === `drag` ? 0.7 : 1) : 0,
                    rotate: M === `hover` ? 0 : 45,
                    borderRadius: M === `hover` ? `50%` : `2px`,
                  },
                  transition: { type: `spring`, stiffness: 300, damping: 22 },
                  style: {
                    width: b,
                    height: b,
                    background: re,
                    boxShadow: `0 0 6px 1px ${re}`,
                    pointerEvents: `none`,
                  },
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    document.body
  );
}
var G,
  fe = e(() => {
    (r(),
      h(),
      g(),
      c(),
      S(),
      j(),
      (G = !1),
      (W.defaultProps = {
        color: `#00FFF0`,
        accentColor: `#D7FF3D`,
        trailLength: 18,
        flowEase: 0.18,
        trailSizeStart: 14,
        trailSizeEnd: 1,
        ringSize: 30,
        ringThickness: 1.5,
        dotSize: 4,
        hideNativeCursor: !0,
        enableInteractiveStates: !0,
        enableClickPulse: !0,
      }),
      A(W, {
        color: { type: N.Color, title: `Base Color`, defaultValue: `#00FFF0` },
        accentColor: {
          type: N.Color,
          title: `Accent Color`,
          defaultValue: `#D7FF3D`,
          description: `Used for hover / click / drag / play / view states.`,
        },
        trailLength: {
          type: N.Number,
          title: `Trail Length`,
          min: 2,
          max: 50,
          step: 1,
          defaultValue: 18,
          description: `Number of points making up the fluid ribbon.`,
        },
        flowEase: {
          type: N.Number,
          title: `Flow Ease`,
          min: 0.02,
          max: 0.6,
          step: 0.01,
          defaultValue: 0.18,
          description: `Lower = looser / floatier tail. Higher = tighter / snappier tail.`,
        },
        trailSizeStart: {
          type: N.Number,
          title: `Trail Size (Start)`,
          min: 1,
          max: 60,
          step: 1,
          defaultValue: 14,
        },
        trailSizeEnd: {
          type: N.Number,
          title: `Trail Size (End)`,
          min: 0,
          max: 30,
          step: 1,
          defaultValue: 1,
        },
        ringSize: {
          type: N.Number,
          title: `Ring Size`,
          min: 12,
          max: 80,
          step: 1,
          defaultValue: 30,
        },
        ringThickness: {
          type: N.Number,
          title: `Ring Thickness`,
          min: 0.5,
          max: 6,
          step: 0.5,
          defaultValue: 1.5,
        },
        dotSize: {
          type: N.Number,
          title: `Center Dot Size`,
          min: 1,
          max: 20,
          step: 1,
          defaultValue: 4,
        },
        hideNativeCursor: {
          type: N.Boolean,
          title: `Native Cursor`,
          defaultValue: !0,
          enabledTitle: `Hidden`,
          disabledTitle: `Visible`,
        },
        enableInteractiveStates: {
          type: N.Boolean,
          title: `State Detection`,
          defaultValue: !0,
          enabledTitle: `On`,
          disabledTitle: `Off`,
          description: `Detects hover / drag / play / view targets via data-cursor attributes and tags. Turn off to keep the cursor in its default state everywhere.`,
        },
        enableClickPulse: {
          type: N.Boolean,
          title: `Click Pulse`,
          defaultValue: !0,
          enabledTitle: `On`,
          disabledTitle: `Off`,
          description: `Crafted by [Mostafa Eladawy](https://x.com/Eladaawyy)`,
        },
      }));
  }),
  pe,
  me,
  he,
  ge,
  _e,
  ve,
  ye,
  be,
  K,
  xe = e(() => {
    (h(),
      j(),
      S(),
      g(),
      fe(),
      (pe = w(W)),
      (me = `framer-IFlAr`),
      (he = { F2RHd8YXa: `framer-v-1ka7gn2` }),
      (ge = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (_e = ({ value: e, children: n }) => {
        let r = t(x),
          i = e ?? r.transition,
          a = d(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(x.Provider, { value: a, children: n });
      }),
      (ve = y.create(a)),
      (ye = ({ height: e, id: t, width: n, ...r }) => ({ ...r })),
      (be = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (K = V(
        m(function (e, t) {
          let r = l(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = F();
          L();
          let { style: c, className: u, layoutId: d, variant: f, ...m } = ye(e),
            {
              baseVariant: h,
              classNames: g,
              clearLoadingGesture: _,
              gestureHandlers: v,
              gestureVariant: ee,
              isLoading: x,
              setGestureState: S,
              setVariant: C,
              variants: w,
            } = M({ defaultVariant: `F2RHd8YXa`, ref: i, variant: f, variantClassNames: he }),
            T = be(e, w),
            D = E(me);
          return p(b, {
            id: d ?? a,
            children: p(ve, {
              animate: w,
              initial: !1,
              children: p(_e, {
                value: ge,
                children: p(y.div, {
                  ...m,
                  ...v,
                  className: E(D, `framer-1ka7gn2`, u, g),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: T,
                  layoutId: `F2RHd8YXa`,
                  ref: i,
                  style: { ...c },
                  children: p(B, {
                    children: p(k, {
                      className: `framer-1vyvt0p-container`,
                      isAuthoredByUser: !0,
                      isModuleExternal: !0,
                      layoutDependency: T,
                      layoutId: `NJ7j7Beus-container`,
                      nodeId: `NJ7j7Beus`,
                      rendersWithMotion: !0,
                      scopeId: `AeBk1h3Mp`,
                      children: p(W, {
                        accentColor: `rgb(215, 255, 61)`,
                        color: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                        dotSize: 1,
                        enableClickPulse: !0,
                        enableInteractiveStates: !0,
                        flowEase: 0.6,
                        height: `100%`,
                        hideNativeCursor: !0,
                        id: `NJ7j7Beus`,
                        layoutId: `NJ7j7Beus`,
                        ringSize: 40,
                        ringThickness: 1,
                        trailLength: 22,
                        trailSizeEnd: 1,
                        trailSizeStart: 26,
                        width: `100%`,
                      }),
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-IFlAr.framer-on2mhq, .framer-IFlAr .framer-on2mhq { display: block; }`,
          `.framer-IFlAr.framer-1ka7gn2 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 44px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 242px; }`,
          `.framer-IFlAr .framer-1vyvt0p-container { flex: none; height: auto; position: relative; width: auto; }`,
        ],
        `framer-IFlAr`
      )),
      (K.displayName = `cus`),
      (K.defaultProps = { height: 44, width: 242 }),
      H(K, [{ explicitInter: !0, fonts: [] }, ...pe], { supportsExplicitInterCodegen: !0 }));
  }),
  Se,
  Ce,
  we,
  Te = e(() => {
    (j(),
      R.loadFonts([`FS;Bebas Neue-regular`]),
      (Se = [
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
          ],
        },
      ]),
      (Ce = [
        `.framer-xO2A2 .framer-styles-preset-1jbvytf:not(.rich-text-wrapper), .framer-xO2A2 .framer-styles-preset-1jbvytf.rich-text-wrapper h1 { --framer-font-family: "Bebas Neue", "Bebas Neue Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-letter-spacing: 0.08em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5)); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (we = `framer-xO2A2`));
  }),
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me,
  Ne = e(() => {
    (h(),
      j(),
      g(),
      (Ee = `var(--framer-icon-mask)`),
      (De = m(function (e, t) {
        return p(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Oe = y.create(De)),
      (ke = m((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? p(Oe, { ...a, layoutId: r, ref: t, children: i })
          : p(`svg`, { ...a, ref: t, children: i });
      })),
      (Ae = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 5.5 0 L 0 5.25 L 5.5 10.5" fill="transparent" height="10.5px" id="qjdrtIpc7" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(4.75 6.75)" width="5.5px"/><path d="M 14.25 0 L 0 0" fill="transparent" height="1px" id="A7wAxaPFZ" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(5 12)" width="14.25px"/></svg>`),
      (je = ({ dots: e, height: t, id: n, stroke: r, width: i, width1: a, ...o }) => ({
        ...o,
        BKVe8Pgvw: e ?? o.BKVe8Pgvw ?? 1,
        fICyAUQY1: r ?? o.fICyAUQY1 ?? `rgb(0, 0, 0)`,
        lKf_CQTz5: a ?? o.lKf_CQTz5 ?? 1.5,
      })),
      (Me = V(
        m(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              fICyAUQY1: o,
              lKf_CQTz5: s,
              BKVe8Pgvw: c,
              ...l
            } = je(e),
            u = I(`156361677`, Ae);
          return p(ke, {
            ...l,
            className: E(`framer-Yela7`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1335ju": s, "--18mrqx2": o, ...n },
            viewBox: `0 0 24 24`,
            children: p(`use`, { href: u }),
          });
        }),
        [
          `.framer-Yela7 { -webkit-mask: ${Ee}; aspect-ratio: 1; display: block; mask: ${Ee}; width: 24px; }`,
        ],
        `framer-Yela7`
      )),
      (Me.displayName = `Arrow Left`),
      A(Me, {
        fICyAUQY1: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: N.Color },
        lKf_CQTz5: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: N.Number,
        },
        BKVe8Pgvw: {
          defaultValue: 1,
          displayStepper: !0,
          hidden: !0,
          max: 4,
          min: 1,
          title: `Dots`,
          type: N.Number,
        },
      }));
  });
function Pe(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He,
  Ue,
  We,
  Ge,
  Ke,
  q,
  qe = e(() => {
    (h(),
      j(),
      S(),
      g(),
      Ne(),
      de(),
      Te(),
      (Fe = w(Me)),
      (Ie = {
        DgOgCHSGs: { hover: !0, pressed: !0 },
        KJjIfO06R: { hover: !0, pressed: !0 },
        mFpri4WzN: { hover: !0, pressed: !0 },
      }),
      (Le = [`mFpri4WzN`, `KJjIfO06R`, `DgOgCHSGs`]),
      (Re = `framer-JPfKy`),
      (ze = {
        DgOgCHSGs: `framer-v-19l7kas`,
        KJjIfO06R: `framer-v-fjercg`,
        mFpri4WzN: `framer-v-smpv4c`,
      }),
      (Be = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Ve = { bounce: 0, delay: 0, duration: 0.4, type: `spring` }),
      (He = ({ value: e, children: n }) => {
        let r = t(x),
          i = e ?? r.transition,
          a = d(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(x.Provider, { value: a, children: n });
      }),
      (Ue = { "Variant 1": `mFpri4WzN`, "Variant 2": `KJjIfO06R`, "Variant 3": `DgOgCHSGs` }),
      (We = y.create(a)),
      (Ge = ({
        circleColor: e,
        color: t,
        color2: n,
        fill: r,
        height: i,
        hover: a,
        icon: o,
        id: s,
        link: c,
        main: l,
        preesd: u,
        stroke: d,
        stroke2: f,
        stroke3: p,
        titleForArtist: m,
        width: h,
        ...g
      }) => ({
        ...g,
        dgroMrUvV:
          l ??
          g.dgroMrUvV ??
          `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
        EW3uMFtQq:
          t ??
          g.EW3uMFtQq ??
          `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
        GooMqzmQk: m ?? g.GooMqzmQk ?? `GET TEKET`,
        IqENGdYIC:
          n ?? g.IqENGdYIC ?? `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
        JGBxeCQgq:
          p ?? g.JGBxeCQgq ?? `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
        k92ig3Lpv: d ?? g.k92ig3Lpv ?? `rgb(0, 0, 0)`,
        O8e41ewhb: c ?? g.O8e41ewhb,
        oEL33yU3r: u ?? g.oEL33yU3r ?? `rgba(186, 221, 255, 0)`,
        QG5QUe5YY:
          a ?? g.QG5QUe5YY ?? `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
        UTJvmsfmN: o ?? g.UTJvmsfmN ?? U,
        variant: Ue[g.variant] ?? g.variant ?? `mFpri4WzN`,
        wu313NMLQ:
          f ??
          g.wu313NMLQ ??
          `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
        Xu_xOEbgX:
          r ?? g.Xu_xOEbgX ?? `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
        zDrpHkw8r:
          e ??
          g.zDrpHkw8r ??
          `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
      })),
      (Ke = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = V(
        m(function (e, t) {
          let r = l(null),
            i = t ?? r,
            o = n(),
            { activeLocale: s, setLocale: c } = F();
          L();
          let {
              style: u,
              className: d,
              layoutId: m,
              variant: h,
              GooMqzmQk: g,
              dgroMrUvV: _,
              QG5QUe5YY: v,
              oEL33yU3r: ee,
              zDrpHkw8r: x,
              O8e41ewhb: S,
              k92ig3Lpv: C,
              UTJvmsfmN: w,
              wu313NMLQ: T,
              Xu_xOEbgX: D,
              EW3uMFtQq: O,
              IqENGdYIC: k,
              JGBxeCQgq: A,
              ...j
            } = Ge(e),
            {
              baseVariant: N,
              classNames: P,
              clearLoadingGesture: I,
              gestureHandlers: ne,
              gestureVariant: R,
              isLoading: B,
              setGestureState: re,
              setVariant: ie,
              variants: V,
            } = M({
              cycleOrder: Le,
              defaultVariant: `mFpri4WzN`,
              enabledGestures: Ie,
              ref: i,
              variant: h,
              variantClassNames: ze,
            }),
            H = Ke(e, V),
            oe = E(Re, we),
            se = () =>
              !!([`DgOgCHSGs-hover`, `DgOgCHSGs-pressed`].includes(R) || N === `DgOgCHSGs`);
          return p(b, {
            id: m ?? o,
            children: p(We, {
              animate: V,
              initial: !1,
              children: p(He, {
                value: Be,
                ...Pe({ DgOgCHSGs: { value: Ve }, KJjIfO06R: { value: Ve } }, N, R),
                children: p(z, {
                  motionChild: !0,
                  nodeId: `mFpri4WzN`,
                  scopeId: `L84rCjGj9`,
                  ...Pe(
                    {
                      DgOgCHSGs: { href: S, openInNewTab: !1 },
                      KJjIfO06R: { href: S, openInNewTab: !1 },
                    },
                    N,
                    R
                  ),
                  children: p(y.a, {
                    ...j,
                    ...ne,
                    className: `${E(oe, `framer-smpv4c`, d, P)} framer-lk3i26`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: H,
                    layoutId: `mFpri4WzN`,
                    ref: i,
                    style: {
                      backgroundColor: `rgba(186, 221, 255, 0)`,
                      filter: `none`,
                      WebkitFilter: `none`,
                      ...u,
                    },
                    variants: {
                      "DgOgCHSGs-hover": { filter: `none`, WebkitFilter: `none` },
                      "DgOgCHSGs-pressed": { filter: `saturate(0)`, WebkitFilter: `saturate(0)` },
                      "KJjIfO06R-hover": { filter: `none`, WebkitFilter: `none` },
                      "KJjIfO06R-pressed": {
                        backgroundColor: ee,
                        filter: `saturate(0)`,
                        WebkitFilter: `saturate(0)`,
                      },
                      "mFpri4WzN-pressed": { filter: `saturate(0)`, WebkitFilter: `saturate(0)` },
                    },
                    ...Pe(
                      {
                        "DgOgCHSGs-hover": { "data-framer-name": void 0 },
                        "DgOgCHSGs-pressed": { "data-framer-name": void 0 },
                        "KJjIfO06R-hover": { "data-framer-name": void 0 },
                        "KJjIfO06R-pressed": { "data-framer-name": void 0 },
                        "mFpri4WzN-hover": { "data-framer-name": void 0 },
                        "mFpri4WzN-pressed": { "data-framer-name": void 0 },
                        DgOgCHSGs: { "data-framer-name": `Variant 3` },
                        KJjIfO06R: { "data-framer-name": `Variant 2` },
                      },
                      N,
                      R
                    ),
                    children: f(y.div, {
                      className: `framer-1iihi4k`,
                      "data-border": !0,
                      layoutDependency: H,
                      layoutId: `pECKcTPQK`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `0px`,
                        "--border-style": `solid`,
                        "--border-top-width": `0px`,
                        backgroundColor: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                      },
                      variants: {
                        "DgOgCHSGs-hover": { backgroundColor: D },
                        "DgOgCHSGs-pressed": {
                          backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                        },
                        "KJjIfO06R-hover": {
                          "--border-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                          backgroundColor: v,
                        },
                        "KJjIfO06R-pressed": {
                          "--border-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                          backgroundColor: `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                        },
                        "mFpri4WzN-hover": {
                          "--border-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                          backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                        },
                        "mFpri4WzN-pressed": {
                          "--border-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                          backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                        },
                        DgOgCHSGs: {
                          "--border-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                          backgroundColor: _,
                        },
                        KJjIfO06R: {
                          "--border-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                          backgroundColor: _,
                        },
                      },
                      children: [
                        p(ae, {
                          __fromCanvasComponent: !0,
                          children: p(a, {
                            children: p(y.p, {
                              className: `framer-styles-preset-1jbvytf`,
                              "data-styles-preset": `fKPd4S2BO`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86)))`,
                              },
                              children: `GET TEKET`,
                            }),
                          }),
                          className: `framer-1eeabcy`,
                          fonts: [`Inter`],
                          layoutDependency: H,
                          layoutId: `iAkAGtaSM`,
                          style: {
                            "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                            "--variable-reference-EW3uMFtQq-L84rCjGj9": O,
                            "--variable-reference-IqENGdYIC-L84rCjGj9": k,
                            scale: 1,
                          },
                          text: g,
                          variants: {
                            "DgOgCHSGs-hover": {
                              "--extracted-gdpscs": `var(--variable-reference-EW3uMFtQq-L84rCjGj9)`,
                              "--variable-reference-EW3uMFtQq-L84rCjGj9": O,
                              scale: 1,
                            },
                            "DgOgCHSGs-pressed": {
                              "--extracted-gdpscs": `var(--variable-reference-IqENGdYIC-L84rCjGj9)`,
                              "--variable-reference-IqENGdYIC-L84rCjGj9": k,
                              scale: 1,
                            },
                            "KJjIfO06R-hover": {
                              "--extracted-gdpscs": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              scale: 1,
                            },
                            "KJjIfO06R-pressed": {
                              "--extracted-gdpscs": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              scale: 1.1,
                            },
                            "mFpri4WzN-hover": {
                              "--extracted-gdpscs": `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                            },
                            "mFpri4WzN-pressed": {
                              "--extracted-gdpscs": `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              scale: 1.1,
                            },
                            DgOgCHSGs: {
                              "--extracted-gdpscs": `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                            },
                            KJjIfO06R: {
                              "--extracted-gdpscs": `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                            },
                          },
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                          ...Pe(
                            {
                              "DgOgCHSGs-hover": {
                                children: p(a, {
                                  children: p(y.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--variable-reference-EW3uMFtQq-L84rCjGj9))`,
                                    },
                                    children: `GET TEKET`,
                                  }),
                                }),
                              },
                              "DgOgCHSGs-pressed": {
                                children: p(a, {
                                  children: p(y.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--variable-reference-IqENGdYIC-L84rCjGj9))`,
                                    },
                                    children: `GET TEKET`,
                                  }),
                                }),
                              },
                              "KJjIfO06R-hover": {
                                children: p(a, {
                                  children: p(y.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                    },
                                    children: `GET TEKET`,
                                  }),
                                }),
                              },
                              "KJjIfO06R-pressed": {
                                children: p(a, {
                                  children: p(y.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                    },
                                    children: `GET TEKET`,
                                  }),
                                }),
                              },
                              "mFpri4WzN-hover": {
                                children: p(a, {
                                  children: p(y.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)))`,
                                    },
                                    children: `GET TEKET`,
                                  }),
                                }),
                              },
                              "mFpri4WzN-pressed": {
                                children: p(a, {
                                  children: p(y.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)))`,
                                    },
                                    children: `GET TEKET`,
                                  }),
                                }),
                              },
                              DgOgCHSGs: {
                                children: p(a, {
                                  children: p(y.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)))`,
                                    },
                                    children: `GET TEKET`,
                                  }),
                                }),
                              },
                              KJjIfO06R: {
                                children: p(a, {
                                  children: p(y.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)))`,
                                    },
                                    children: `GET TEKET`,
                                  }),
                                }),
                              },
                            },
                            N,
                            R
                          ),
                        }),
                        p(y.div, {
                          className: `framer-1s5avu6`,
                          layoutDependency: H,
                          layoutId: `kFh9BMGdB`,
                          style: {
                            backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                            borderBottomLeftRadius: 55,
                            borderBottomRightRadius: 55,
                            borderTopLeftRadius: 55,
                            borderTopRightRadius: 55,
                            scale: 1,
                          },
                          variants: {
                            "DgOgCHSGs-hover": { scale: 1 },
                            "DgOgCHSGs-pressed": { scale: 1 },
                            "KJjIfO06R-hover": {
                              backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                              scale: 1,
                            },
                            "KJjIfO06R-pressed": {
                              backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                              scale: 1.1,
                            },
                            "mFpri4WzN-hover": {
                              backgroundColor: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                            },
                            "mFpri4WzN-pressed": {
                              backgroundColor: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              scale: 1.2,
                            },
                            DgOgCHSGs: { backgroundColor: x },
                            KJjIfO06R: { backgroundColor: x },
                          },
                          children: p(Me, {
                            animated: !0,
                            className: `framer-g5tl8n`,
                            layoutDependency: H,
                            layoutId: `E2nlgtsZ0`,
                            style: {
                              "--1335ju": 1.5,
                              "--18mrqx2": `rgb(0, 0, 0)`,
                              "--3it368": 1,
                              rotate: 180,
                            },
                            variants: {
                              "KJjIfO06R-hover": { rotate: 140 },
                              "KJjIfO06R-pressed": { rotate: 140 },
                              "mFpri4WzN-hover": { rotate: 140 },
                              "mFpri4WzN-pressed": { rotate: 140 },
                              DgOgCHSGs: { "--18mrqx2": C },
                              KJjIfO06R: { "--18mrqx2": C },
                            },
                          }),
                        }),
                        se() &&
                          p(te, {
                            animated: !0,
                            className: `framer-1fa52r`,
                            Component: w,
                            layoutDependency: H,
                            layoutId: `u4GB4jHuw`,
                            style: { "--1df8v9o": T },
                            variants: { "DgOgCHSGs-pressed": { "--1df8v9o": A } },
                          }),
                      ],
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-JPfKy.framer-lk3i26, .framer-JPfKy .framer-lk3i26 { display: block; }`,
          `.framer-JPfKy.framer-smpv4c { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
          `.framer-JPfKy .framer-1iihi4k { -webkit-user-select: none; align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 29px; height: 38px; justify-content: center; overflow: visible; padding: 8px; position: relative; user-select: none; width: min-content; }`,
          `.framer-JPfKy .framer-1eeabcy { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-JPfKy .framer-1s5avu6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 25px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 25px; }`,
          `.framer-JPfKy .framer-g5tl8n { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 24px; }`,
          `.framer-JPfKy .framer-1fa52r { aspect-ratio: 0.9259259259259259 / 1; flex: none; height: auto; position: relative; width: 50px; }`,
          `.framer-JPfKy.framer-v-fjercg.framer-smpv4c { height: 38px; text-decoration: none; }`,
          `.framer-JPfKy.framer-v-fjercg .framer-1iihi4k { gap: 28px; height: min-content; padding: 30px; }`,
          `.framer-JPfKy.framer-v-19l7kas.framer-smpv4c { text-decoration: none; }`,
          `.framer-JPfKy.framer-v-19l7kas .framer-1iihi4k { gap: 28px; height: min-content; padding: 0px 30px 0px 30px; }`,
          `.framer-JPfKy.framer-v-19l7kas .framer-1eeabcy { order: 1; }`,
          `.framer-JPfKy.framer-v-19l7kas .framer-1s5avu6 { order: 2; }`,
          `.framer-JPfKy.framer-v-19l7kas .framer-1fa52r { order: 0; }`,
          ...Ce,
          `.framer-JPfKy[data-border="true"]::after, .framer-JPfKy [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-JPfKy`
      )),
      (q.displayName = `Button`),
      (q.defaultProps = { height: 38, width: 140 }),
      A(q, {
        variant: {
          options: [`mFpri4WzN`, `KJjIfO06R`, `DgOgCHSGs`],
          optionTitles: [`Variant 1`, `Variant 2`, `Variant 3`],
          title: `Variant`,
          type: N.Enum,
        },
        GooMqzmQk: {
          defaultValue: `GET TEKET`,
          displayTextArea: !1,
          title: `Title for artist`,
          type: N.String,
        },
        onGooMqzmQkChange: { changes: `GooMqzmQk`, type: N.ChangeHandler },
        dgroMrUvV: {
          defaultValue: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86)) /* {"name":"Accent"} */`,
          title: `main`,
          type: N.Color,
        },
        QG5QUe5YY: {
          defaultValue: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)) /* {"name":"Background"} */`,
          title: `hover`,
          type: N.Color,
        },
        oEL33yU3r: { defaultValue: `rgba(186, 221, 255, 0)`, title: `preesd`, type: N.Color },
        zDrpHkw8r: {
          defaultValue: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)) /* {"name":"Primary text"} */`,
          title: `circle color`,
          type: N.Color,
        },
        O8e41ewhb: { title: `Link`, type: N.Link },
        k92ig3Lpv: { defaultValue: `rgb(0, 0, 0)`, title: `Stroke`, type: N.Color },
        UTJvmsfmN: {
          defaultValue: {
            identifier: `module:mN6FkVMPCKGrhKemZkMV/LlQSDOYy21pyQyIhZN97/shNduWi8h.js:default`,
            moduleId: `mN6FkVMPCKGrhKemZkMV`,
          },
          setModuleId: `eO37kitVCMcNEgHMGd3K`,
          title: `Icon`,
          type: N.VectorSetItem,
        },
        wu313NMLQ: {
          defaultValue: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)) /* {"name":"Primary text"} */`,
          title: `Stroke 2`,
          type: N.Color,
        },
        Xu_xOEbgX: {
          defaultValue: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)) /* {"name":"Background"} */`,
          title: `Fill`,
          type: N.Color,
        },
        EW3uMFtQq: {
          defaultValue: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
          title: `Color`,
          type: N.Color,
        },
        IqENGdYIC: {
          defaultValue: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
          title: `Color 2`,
          type: N.Color,
        },
        JGBxeCQgq: {
          defaultValue: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)) /* {"name":"Background"} */`,
          title: `Stroke 3`,
          type: N.Color,
        },
      }),
      H(
        q,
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
          ...Fe,
          ...T(Se),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Je(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ye,
  Xe,
  Ze,
  Qe,
  $e,
  et,
  tt,
  nt,
  rt,
  it,
  J,
  at = e(() => {
    (h(),
      j(),
      S(),
      g(),
      (Ye = { mW5GX8Kmq: { hover: !0, pressed: !0 }, v9gj3GKh8: { hover: !0, pressed: !0 } }),
      (Xe = [`v9gj3GKh8`, `mW5GX8Kmq`]),
      (Ze = `framer-G8g6f`),
      (Qe = { mW5GX8Kmq: `framer-v-8rcah2`, v9gj3GKh8: `framer-v-19bjkhn` }),
      ($e = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (et = ({ value: e, children: n }) => {
        let r = t(x),
          i = e ?? r.transition,
          a = d(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(x.Provider, { value: a, children: n });
      }),
      (tt = { "Variant 1": `v9gj3GKh8`, "Variant 2": `mW5GX8Kmq` }),
      (nt = y.create(a)),
      (rt = ({ click: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        carVzZryg: e ?? i.carVzZryg,
        variant: tt[i.variant] ?? i.variant ?? `v9gj3GKh8`,
      })),
      (it = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = V(
        m(function (e, t) {
          let r = l(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = F();
          L();
          let { style: c, className: u, layoutId: d, variant: m, carVzZryg: h, ...g } = rt(e),
            {
              baseVariant: _,
              classNames: v,
              clearLoadingGesture: ee,
              gestureHandlers: x,
              gestureVariant: S,
              isLoading: C,
              setGestureState: w,
              setVariant: T,
              variants: D,
            } = M({
              cycleOrder: Xe,
              defaultVariant: `v9gj3GKh8`,
              enabledGestures: Ye,
              ref: i,
              variant: m,
              variantClassNames: Qe,
            }),
            O = it(e, D),
            { activeVariantCallback: k, delay: A } = re(_),
            j = k(async (...e) => {
              if ((w({ isPressed: !1 }), h && (await h(...e)) === !1)) return !1;
            }),
            N = E(Ze),
            P = () => !([`mW5GX8Kmq-hover`, `mW5GX8Kmq-pressed`].includes(S) || _ === `mW5GX8Kmq`);
          return p(b, {
            id: d ?? a,
            children: p(nt, {
              animate: D,
              initial: !1,
              children: p(et, {
                value: $e,
                children: p(y.div, {
                  ...g,
                  ...x,
                  className: E(N, `framer-19bjkhn`, u, v),
                  "data-framer-name": `Variant 1`,
                  "data-highlight": !0,
                  layoutDependency: O,
                  layoutId: `v9gj3GKh8`,
                  onTap: j,
                  ref: i,
                  style: { ...c },
                  ...Je(
                    {
                      "mW5GX8Kmq-hover": { "data-framer-name": void 0 },
                      "mW5GX8Kmq-pressed": { "data-framer-name": void 0 },
                      "v9gj3GKh8-hover": { "data-framer-name": void 0 },
                      "v9gj3GKh8-pressed": { "data-framer-name": void 0 },
                      mW5GX8Kmq: { "data-framer-name": `Variant 2` },
                    },
                    _,
                    S
                  ),
                  children: f(y.div, {
                    className: `framer-155i26k`,
                    layoutDependency: O,
                    layoutId: `ZBPEFaQxP`,
                    style: { scale: 1 },
                    variants: {
                      "mW5GX8Kmq-hover": { scale: 1.2 },
                      "mW5GX8Kmq-pressed": { scale: 1 },
                      "v9gj3GKh8-hover": { scale: 1.2 },
                      "v9gj3GKh8-pressed": { scale: 1.2 },
                    },
                    children: [
                      p(y.div, {
                        className: `framer-19ze8q6`,
                        layoutDependency: O,
                        layoutId: `q3Oku301h`,
                        style: { backgroundColor: `rgb(255, 255, 255)`, rotate: 0 },
                        variants: {
                          "mW5GX8Kmq-hover": {
                            backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                          },
                          "mW5GX8Kmq-pressed": {
                            backgroundColor: `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                          },
                          "v9gj3GKh8-hover": {
                            backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                            rotate: 0,
                          },
                          "v9gj3GKh8-pressed": {
                            backgroundColor: `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                            rotate: 0,
                          },
                          mW5GX8Kmq: { rotate: 40 },
                        },
                      }),
                      p(y.div, {
                        className: `framer-mza9b6`,
                        layoutDependency: O,
                        layoutId: `NR8qS653m`,
                        style: { backgroundColor: `rgb(255, 255, 255)`, rotate: 0 },
                        variants: {
                          "mW5GX8Kmq-hover": {
                            backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                          },
                          "mW5GX8Kmq-pressed": {
                            backgroundColor: `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                          },
                          "v9gj3GKh8-hover": {
                            backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                            rotate: 0,
                          },
                          "v9gj3GKh8-pressed": {
                            backgroundColor: `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                            rotate: 0,
                          },
                          mW5GX8Kmq: { rotate: -40 },
                        },
                      }),
                      P() &&
                        p(y.div, {
                          className: `framer-phqmdg`,
                          layoutDependency: O,
                          layoutId: `efiXHjEbm`,
                          style: { backgroundColor: `rgb(255, 255, 255)` },
                          variants: {
                            "v9gj3GKh8-hover": {
                              backgroundColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                            },
                            "v9gj3GKh8-pressed": {
                              backgroundColor: `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                            },
                          },
                        }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-G8g6f.framer-1bw3jcl, .framer-G8g6f .framer-1bw3jcl { display: block; }`,
          `.framer-G8g6f.framer-19bjkhn { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: visible; padding: 5px; position: relative; width: min-content; }`,
          `.framer-G8g6f .framer-155i26k { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-G8g6f .framer-19ze8q6, .framer-G8g6f .framer-phqmdg { flex: none; height: 4px; overflow: visible; position: relative; width: 42px; }`,
          `.framer-G8g6f .framer-mza9b6 { flex: none; height: 5px; overflow: visible; position: relative; width: 42px; }`,
          `.framer-G8g6f.framer-v-8rcah2.framer-19bjkhn { padding: 13px 0px 13px 0px; }`,
          `.framer-G8g6f.framer-v-8rcah2 .framer-155i26k { flex-direction: row; gap: 0px; height: 4px; width: 34px; }`,
          `.framer-G8g6f.framer-v-8rcah2 .framer-19ze8q6 { bottom: 0px; height: 4px; left: 0px; position: absolute; width: 34px; z-index: 0; }`,
          `.framer-G8g6f.framer-v-8rcah2 .framer-mza9b6 { height: 4px; width: 34px; }`,
        ],
        `framer-G8g6f`
      )),
      (J.displayName = `X 2`),
      (J.defaultProps = { height: 30, width: 52 }),
      A(J, {
        variant: {
          options: [`v9gj3GKh8`, `mW5GX8Kmq`],
          optionTitles: [`Variant 1`, `Variant 2`],
          title: `Variant`,
          type: N.Enum,
        },
        carVzZryg: { title: `Click`, type: N.EventHandler },
      }),
      H(J, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }),
  ot,
  st,
  ct,
  lt = e(() => {
    (j(),
      R.loadFonts([
        `FS;Bebas Neue-regular`,
        `Inter-Black`,
        `Inter-BlackItalic`,
        `Inter-BoldItalic`,
      ]),
      (ot = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Bebas Neue`,
              openType: !0,
              source: `fontshare`,
              style: `normal`,
              uiFamilyName: `Bebas Neue`,
              url: `../../assets/misc/2TXZKBJMJVP3NQX7K7MGJDQFMD4ZMJR7.woff2`,
              weight: `400`,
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
      (st = [
        `.framer-X4GeC .framer-styles-preset-r95tpu:not(.rich-text-wrapper), .framer-X4GeC .framer-styles-preset-r95tpu.rich-text-wrapper h1 { --framer-font-family: "Bebas Neue", "Bebas Neue Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 17px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: 0.29em; --framer-line-height: 1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f1ed); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (ct = `framer-X4GeC`));
  });
function ut(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  Y,
  St = e(() => {
    (h(),
      j(),
      S(),
      g(),
      lt(),
      (dt = { aG2J3r7lF: { hover: !0, pressed: !0 }, zj1EY419S: { hover: !0, pressed: !0 } }),
      (ft = [`aG2J3r7lF`, `zj1EY419S`]),
      (pt = `framer-MBo2J`),
      (mt = { aG2J3r7lF: `framer-v-86d8u6`, zj1EY419S: `framer-v-1uhm0et` }),
      (ht = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (gt = (e, t) => `translate(-50%, -50%) ${t}`),
      (_t = ({ value: e, children: n }) => {
        let r = t(x),
          i = e ?? r.transition,
          a = d(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(x.Provider, { value: a, children: n });
      }),
      (vt = { "Variant 1": `aG2J3r7lF`, "Variant 2": `zj1EY419S` }),
      (yt = y.create(a)),
      (bt = ({ height: e, id: t, link: n, title: r, width: i, ...a }) => ({
        ...a,
        tZBfi7FU9: r ?? a.tZBfi7FU9 ?? `EVENTS`,
        variant: vt[a.variant] ?? a.variant ?? `aG2J3r7lF`,
        Y5FmgGmUZ: n ?? a.Y5FmgGmUZ,
      })),
      (xt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Y = V(
        m(function (e, t) {
          let r = l(null),
            i = t ?? r,
            o = n(),
            { activeLocale: s, setLocale: c } = F();
          L();
          let {
              style: u,
              className: d,
              layoutId: f,
              variant: m,
              tZBfi7FU9: h,
              Y5FmgGmUZ: g,
              ..._
            } = bt(e),
            {
              baseVariant: v,
              classNames: ee,
              clearLoadingGesture: x,
              gestureHandlers: S,
              gestureVariant: C,
              isLoading: w,
              setGestureState: T,
              setVariant: D,
              variants: O,
            } = M({
              cycleOrder: ft,
              defaultVariant: `aG2J3r7lF`,
              enabledGestures: dt,
              ref: i,
              variant: m,
              variantClassNames: mt,
            }),
            k = xt(e, O),
            A = E(pt, ct);
          return p(b, {
            id: f ?? o,
            children: p(yt, {
              animate: O,
              initial: !1,
              children: p(_t, {
                value: ht,
                children: p(z, {
                  href: g,
                  motionChild: !0,
                  nodeId: `aG2J3r7lF`,
                  openInNewTab: !1,
                  scopeId: `mYFqD1Irj`,
                  children: p(y.a, {
                    ..._,
                    ...S,
                    className: `${E(A, `framer-86d8u6`, d, ee)} framer-ortcae`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: k,
                    layoutId: `aG2J3r7lF`,
                    ref: i,
                    style: { ...u },
                    ...ut(
                      {
                        "aG2J3r7lF-hover": { "data-framer-name": void 0 },
                        "aG2J3r7lF-pressed": { "data-framer-name": void 0 },
                        "zj1EY419S-hover": { "data-framer-name": void 0 },
                        "zj1EY419S-pressed": { "data-framer-name": void 0 },
                        zj1EY419S: { "data-framer-name": `Variant 2` },
                      },
                      v,
                      C
                    ),
                    children: p(ae, {
                      __fromCanvasComponent: !0,
                      children: p(a, {
                        children: p(y.p, {
                          className: `framer-styles-preset-r95tpu`,
                          "data-styles-preset": `niQiXe9r3`,
                          dir: `auto`,
                          children: `EVENTS`,
                        }),
                      }),
                      className: `framer-ishnp7`,
                      fonts: [`Inter`],
                      layoutDependency: k,
                      layoutId: `D1YhESpxO`,
                      style: {
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                        scale: 1,
                      },
                      text: h,
                      transformTemplate: gt,
                      variants: {
                        "aG2J3r7lF-hover": {
                          "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                        },
                        "aG2J3r7lF-pressed": { scale: 0.9 },
                        "zj1EY419S-hover": {
                          "--extracted-gdpscs": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                          scale: 1,
                        },
                        "zj1EY419S-pressed": { scale: 0.9 },
                        zj1EY419S: {
                          "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                        },
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...ut(
                        {
                          "aG2J3r7lF-hover": {
                            children: p(a, {
                              children: p(y.p, {
                                className: `framer-styles-preset-r95tpu`,
                                "data-styles-preset": `niQiXe9r3`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86)))`,
                                },
                                children: `EVENTS`,
                              }),
                            }),
                          },
                          "zj1EY419S-hover": {
                            children: p(a, {
                              children: p(y.p, {
                                className: `framer-styles-preset-r95tpu`,
                                "data-styles-preset": `niQiXe9r3`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                },
                                children: `EVENTS`,
                              }),
                            }),
                          },
                          zj1EY419S: {
                            children: p(a, {
                              children: p(y.p, {
                                className: `framer-styles-preset-r95tpu`,
                                "data-styles-preset": `niQiXe9r3`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                },
                                children: `EVENTS`,
                              }),
                            }),
                          },
                        },
                        v,
                        C
                      ),
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-MBo2J.framer-ortcae, .framer-MBo2J .framer-ortcae { display: block; }`,
          `.framer-MBo2J.framer-86d8u6 { cursor: pointer; height: 44px; overflow: visible; position: relative; text-decoration: none; width: 114px; }`,
          `.framer-MBo2J .framer-ishnp7 { flex: none; height: auto; left: 50%; position: absolute; top: 50%; white-space: pre; width: auto; }`,
          ...st,
        ],
        `framer-MBo2J`
      )),
      (Y.displayName = `Hover`),
      (Y.defaultProps = { height: 44, width: 114 }),
      A(Y, {
        variant: {
          options: [`aG2J3r7lF`, `zj1EY419S`],
          optionTitles: [`Variant 1`, `Variant 2`],
          title: `Variant`,
          type: N.Enum,
        },
        tZBfi7FU9: { defaultValue: `EVENTS`, displayTextArea: !1, title: `Title`, type: N.String },
        ontZBfi7FU9Change: { changes: `tZBfi7FU9`, type: N.ChangeHandler },
        Y5FmgGmUZ: { title: `Link`, type: N.Link },
      }),
      H(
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
          ...T(ot),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function X(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ct,
  wt,
  Tt,
  Z,
  Et,
  Dt,
  Ot,
  kt,
  Q,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  $,
  It = e(() => {
    (h(),
      j(),
      S(),
      g(),
      de(),
      at(),
      qe(),
      St(),
      (Ct = w(Y)),
      (wt = w(q)),
      (Tt = w(J)),
      (Z = se(Y)),
      (Et = [`A0boZPS2f`, `BcA15DXdM`, `NyH6mbgjz`, `M9lAurYFn`, `QY8YrZG_L`, `yI3Dd7Yac`]),
      (Dt = `framer-Q5yN1`),
      (Ot = {
        A0boZPS2f: `framer-v-sw8bl0`,
        BcA15DXdM: `framer-v-1cq7xg0`,
        M9lAurYFn: `framer-v-1xi9ig6`,
        NyH6mbgjz: `framer-v-1oo30kk`,
        QY8YrZG_L: `framer-v-17j8lw9`,
        yI3Dd7Yac: `framer-v-1kyvict`,
      }),
      (kt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Q = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (At = ({ value: e, children: n }) => {
        let r = t(x),
          i = e ?? r.transition,
          a = d(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(x.Provider, { value: a, children: n });
      }),
      (jt = {
        "Closed For Phone": `yI3Dd7Yac`,
        "Closed For Tablet ": `NyH6mbgjz`,
        "Opened For Phone": `QY8YrZG_L`,
        "Opened For Tablet ": `M9lAurYFn`,
        "Variant 1": `A0boZPS2f`,
        "Variant 2": `BcA15DXdM`,
      }),
      (Mt = y.create(a)),
      (Nt = { "Variant 1": `aG2J3r7lF`, "Variant 2": `zj1EY419S` }),
      (Pt = ({
        height: e,
        id: t,
        variantAbout: n,
        variantArtist: r,
        variantEvents: i,
        variantGallery: a,
        width: o,
        ...s
      }) => ({
        ...s,
        Bkfx7rK1b: Nt[a] ?? a ?? s.Bkfx7rK1b ?? `aG2J3r7lF`,
        IAf6xJOPf: Nt[r] ?? r ?? s.IAf6xJOPf ?? `aG2J3r7lF`,
        lTK2rxs3_: Nt[i] ?? i ?? s.lTK2rxs3_ ?? `aG2J3r7lF`,
        n8Z1OXILl: Nt[n] ?? n ?? s.n8Z1OXILl ?? `aG2J3r7lF`,
        variant: jt[s.variant] ?? s.variant ?? `A0boZPS2f`,
      })),
      (Ft = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = V(
        m(function (e, t) {
          let r = l(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = F(),
            c = L(),
            {
              style: u,
              className: d,
              layoutId: m,
              variant: h,
              IAf6xJOPf: g,
              lTK2rxs3_: _,
              Bkfx7rK1b: v,
              n8Z1OXILl: ee,
              ...x
            } = Pt(e),
            {
              baseVariant: S,
              classNames: C,
              clearLoadingGesture: w,
              gestureHandlers: T,
              gestureVariant: D,
              isLoading: A,
              setGestureState: j,
              setVariant: N,
              variants: te,
            } = M({
              cycleOrder: Et,
              defaultVariant: `A0boZPS2f`,
              ref: i,
              variant: h,
              variantClassNames: Ot,
            }),
            I = Ft(e, te),
            { activeVariantCallback: R, delay: V } = re(S),
            H = R(async (...e) => {
              N(`M9lAurYFn`);
            }),
            ae = R(async (...e) => {
              N(`NyH6mbgjz`);
            }),
            oe = R(async (...e) => {
              N(`yI3Dd7Yac`);
            }),
            se = R(async (...e) => {
              N(`QY8YrZG_L`);
            }),
            ce = E(Dt),
            le = () => S !== `yI3Dd7Yac`,
            ue = () => S !== `NyH6mbgjz`;
          ne();
          let de = () => ![`BcA15DXdM`, `NyH6mbgjz`, `M9lAurYFn`, `QY8YrZG_L`].includes(S),
            W = () => !![`BcA15DXdM`, `M9lAurYFn`, `QY8YrZG_L`].includes(S),
            G = () => !![`NyH6mbgjz`, `M9lAurYFn`, `QY8YrZG_L`, `yI3Dd7Yac`].includes(S);
          return p(b, {
            id: m ?? a,
            children: p(Mt, {
              animate: te,
              initial: !1,
              children: p(At, {
                value: kt,
                children: f(y.div, {
                  ...x,
                  ...T,
                  className: E(ce, `framer-sw8bl0`, d, C),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: I,
                  layoutId: `A0boZPS2f`,
                  ref: i,
                  style: { backgroundColor: `rgba(8, 8, 8, 0.75)`, ...u },
                  ...X(
                    {
                      BcA15DXdM: { "data-framer-name": `Variant 2` },
                      M9lAurYFn: { "data-framer-name": `Opened For Tablet ` },
                      NyH6mbgjz: { "data-framer-name": `Closed For Tablet ` },
                      QY8YrZG_L: { "data-framer-name": `Opened For Phone` },
                      yI3Dd7Yac: { "data-framer-name": `Closed For Phone` },
                    },
                    S,
                    D
                  ),
                  children: [
                    le() &&
                      f(y.div, {
                        className: `framer-vodh4e`,
                        layoutDependency: I,
                        layoutId: `NzApHCtrB`,
                        children: [
                          p(z, {
                            href: { webPageId: `augiA20Il` },
                            motionChild: !0,
                            nodeId: `CEobHoRkV`,
                            openInNewTab: !1,
                            scopeId: `DyvZeY5BQ`,
                            children: p(ie, {
                              as: `a`,
                              background: {
                                alt: `MASSHAW Live`,
                                fit: `fill`,
                                intrinsicHeight: 1000,
                                intrinsicWidth: 1000,
                                loading: O(
                                  (c?.y || 0) + (0 + ((c?.height || 63) - 0 - 224) / 2) + 0
                                ),
                                pixelHeight: 1000,
                                pixelWidth: 1000,
                                sizes: `215px`,
                                src: `/assets/masshaw/logo-nav.png`,

                              },
                              className: `framer-1tiaz4l framer-t75yp5`,
                              fitImageDimension: `height`,
                              layoutDependency: I,
                              layoutId: `CEobHoRkV`,
                              ...X(
                                {
                                  BcA15DXdM: {
                                    background: {
                                      alt: `MASSHAW Live`,
                                      fit: `fill`,
                                      intrinsicHeight: 1000,
                                      intrinsicWidth: 1000,
                                      loading: O(
                                        (c?.y || 0) + (13 + ((c?.height || 63) - 26 - 224) / 2) + 0
                                      ),
                                      pixelHeight: 1000,
                                      pixelWidth: 1000,
                                      sizes: `215px`,
                                      src: `/assets/masshaw/logo-nav.png`,

                                    },
                                  },
                                  M9lAurYFn: {
                                    background: {
                                      alt: `MASSHAW Live`,
                                      fit: `fill`,
                                      intrinsicHeight: 1000,
                                      intrinsicWidth: 1000,
                                      loading: O(
                                        (c?.y || 0) +
                                          13 +
                                          (((c?.height || 420) - 26 - 383) / 2 + 30 + 23) +
                                          0 +
                                          0
                                      ),
                                      pixelHeight: 1000,
                                      pixelWidth: 1000,
                                      sizes: `215px`,
                                      src: `/assets/masshaw/logo-nav.png`,

                                    },
                                    fitImageDimension: void 0,
                                  },
                                  NyH6mbgjz: {
                                    background: {
                                      alt: `MASSHAW Live`,
                                      fit: `fill`,
                                      intrinsicHeight: 1000,
                                      intrinsicWidth: 1000,
                                      loading: O(
                                        (c?.y || 0) + (0 + ((c?.height || 76) - 0 - 76) / 2) + 0 + 0
                                      ),
                                      pixelHeight: 1000,
                                      pixelWidth: 1000,
                                      sizes: `215px`,
                                      src: `/assets/masshaw/logo-nav.png`,

                                    },
                                    fitImageDimension: void 0,
                                  },
                                  QY8YrZG_L: {
                                    background: {
                                      alt: `MASSHAW Live`,
                                      fit: `fill`,
                                      intrinsicHeight: 1000,
                                      intrinsicWidth: 1000,
                                      loading: O(
                                        (c?.y || 0) +
                                          13 +
                                          (((c?.height || 420) - 26 - 391) / 2 + 30 + 27) +
                                          0 +
                                          0
                                      ),
                                      pixelHeight: 1000,
                                      pixelWidth: 1000,
                                      sizes: `215px`,
                                      src: `/assets/masshaw/logo-nav.png`,

                                    },
                                    fitImageDimension: void 0,
                                  },
                                },
                                S,
                                D
                              ),
                            }),
                          }),
                          ue() &&
                            f(y.div, {
                              className: `framer-15pzahc`,
                              layoutDependency: I,
                              layoutId: `TW04dunhk`,
                              children: [
                                p(P, {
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
                                    {
                                      href: { webPageId: `xHmsw0fEy` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    p(B, {
                                      height: 44,
                                      width: `114px`,
                                      y:
                                        (c?.y || 0) +
                                        (0 + ((c?.height || 63) - 0 - 224) / 2) +
                                        80 +
                                        11,
                                      ...X(
                                        {
                                          BcA15DXdM: {
                                            y:
                                              (c?.y || 0) +
                                              (13 + ((c?.height || 63) - 26 - 224) / 2) +
                                              80 +
                                              11,
                                          },
                                          M9lAurYFn: {
                                            y:
                                              (c?.y || 0) +
                                              13 +
                                              (((c?.height || 420) - 26 - 383) / 2 + 30 + 23) +
                                              0 +
                                              46 +
                                              11 +
                                              0,
                                          },
                                          QY8YrZG_L: {
                                            y:
                                              (c?.y || 0) +
                                              13 +
                                              (((c?.height || 420) - 26 - 391) / 2 + 30 + 27) +
                                              0 +
                                              46 +
                                              11 +
                                              0,
                                          },
                                        },
                                        S,
                                        D
                                      ),
                                      children: p(k, {
                                        className: `framer-1lr1bke-container`,
                                        layoutDependency: I,
                                        layoutId: `w1pSClReh-container`,
                                        nodeId: `w1pSClReh`,
                                        rendersWithMotion: !0,
                                        scopeId: `DyvZeY5BQ`,
                                        children: p(Y, {
                                          height: `100%`,
                                          id: `w1pSClReh`,
                                          layoutId: `w1pSClReh`,
                                          style: { height: `100%`, width: `100%` },
                                          tZBfi7FU9: `EVENTS`,
                                          variant: Q(_),
                                          width: `100%`,
                                          Y5FmgGmUZ: e[0],
                                          ...X(
                                            {
                                              BcA15DXdM: { Y5FmgGmUZ: e[1] },
                                              M9lAurYFn: { Y5FmgGmUZ: e[2] },
                                              QY8YrZG_L: { Y5FmgGmUZ: e[3] },
                                            },
                                            S,
                                            D
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                p(P, {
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
                                    {
                                      href: { webPageId: `F_W0d1vzb` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    p(B, {
                                      height: 44,
                                      width: `114px`,
                                      y:
                                        (c?.y || 0) +
                                        (0 + ((c?.height || 63) - 0 - 224) / 2) +
                                        80 +
                                        11,
                                      ...X(
                                        {
                                          BcA15DXdM: {
                                            y:
                                              (c?.y || 0) +
                                              (13 + ((c?.height || 63) - 26 - 224) / 2) +
                                              80 +
                                              11,
                                          },
                                          M9lAurYFn: {
                                            y:
                                              (c?.y || 0) +
                                              13 +
                                              (((c?.height || 420) - 26 - 383) / 2 + 30 + 23) +
                                              0 +
                                              46 +
                                              11 +
                                              53,
                                          },
                                          QY8YrZG_L: {
                                            y:
                                              (c?.y || 0) +
                                              13 +
                                              (((c?.height || 420) - 26 - 391) / 2 + 30 + 27) +
                                              0 +
                                              46 +
                                              11 +
                                              53,
                                          },
                                        },
                                        S,
                                        D
                                      ),
                                      children: p(k, {
                                        className: `framer-q8qmmq-container`,
                                        layoutDependency: I,
                                        layoutId: `SCrNygez2-container`,
                                        nodeId: `SCrNygez2`,
                                        rendersWithMotion: !0,
                                        scopeId: `DyvZeY5BQ`,
                                        children: p(Y, {
                                          height: `100%`,
                                          id: `SCrNygez2`,
                                          layoutId: `SCrNygez2`,
                                          style: { height: `100%`, width: `100%` },
                                          tZBfi7FU9: `ARTISTS`,
                                          variant: Q(g),
                                          width: `100%`,
                                          Y5FmgGmUZ: e[0],
                                          ...X(
                                            {
                                              BcA15DXdM: { Y5FmgGmUZ: e[1] },
                                              M9lAurYFn: { Y5FmgGmUZ: e[2] },
                                              QY8YrZG_L: { Y5FmgGmUZ: e[3] },
                                            },
                                            S,
                                            D
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                p(P, {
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
                                    {
                                      href: { webPageId: `Sw_C0KiiC` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    p(B, {
                                      height: 44,
                                      width: `114px`,
                                      y:
                                        (c?.y || 0) +
                                        (0 + ((c?.height || 63) - 0 - 224) / 2) +
                                        80 +
                                        11,
                                      ...X(
                                        {
                                          BcA15DXdM: {
                                            y:
                                              (c?.y || 0) +
                                              (13 + ((c?.height || 63) - 26 - 224) / 2) +
                                              80 +
                                              11,
                                          },
                                          M9lAurYFn: {
                                            y:
                                              (c?.y || 0) +
                                              13 +
                                              (((c?.height || 420) - 26 - 383) / 2 + 30 + 23) +
                                              0 +
                                              46 +
                                              11 +
                                              106,
                                          },
                                          QY8YrZG_L: {
                                            y:
                                              (c?.y || 0) +
                                              13 +
                                              (((c?.height || 420) - 26 - 391) / 2 + 30 + 27) +
                                              0 +
                                              46 +
                                              11 +
                                              106,
                                          },
                                        },
                                        S,
                                        D
                                      ),
                                      children: p(k, {
                                        className: `framer-z0ido8-container`,
                                        layoutDependency: I,
                                        layoutId: `g1LsjzSjf-container`,
                                        nodeId: `g1LsjzSjf`,
                                        rendersWithMotion: !0,
                                        scopeId: `DyvZeY5BQ`,
                                        children: p(Y, {
                                          height: `100%`,
                                          id: `g1LsjzSjf`,
                                          layoutId: `g1LsjzSjf`,
                                          style: { height: `100%`, width: `100%` },
                                          tZBfi7FU9: `gallery`,
                                          variant: Q(v),
                                          width: `100%`,
                                          Y5FmgGmUZ: e[0],
                                          ...X(
                                            {
                                              BcA15DXdM: { Y5FmgGmUZ: e[1] },
                                              M9lAurYFn: { Y5FmgGmUZ: e[2] },
                                              QY8YrZG_L: { Y5FmgGmUZ: e[3] },
                                            },
                                            S,
                                            D
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                p(P, {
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
                                    {
                                      href: { webPageId: `WUtVtHF2s` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    p(B, {
                                      height: 44,
                                      width: `114px`,
                                      y:
                                        (c?.y || 0) +
                                        (0 + ((c?.height || 63) - 0 - 224) / 2) +
                                        80 +
                                        11,
                                      ...X(
                                        {
                                          BcA15DXdM: {
                                            y:
                                              (c?.y || 0) +
                                              (13 + ((c?.height || 63) - 26 - 224) / 2) +
                                              80 +
                                              11,
                                          },
                                          M9lAurYFn: {
                                            y:
                                              (c?.y || 0) +
                                              13 +
                                              (((c?.height || 420) - 26 - 383) / 2 + 30 + 23) +
                                              0 +
                                              46 +
                                              11 +
                                              159,
                                          },
                                          QY8YrZG_L: {
                                            y:
                                              (c?.y || 0) +
                                              13 +
                                              (((c?.height || 420) - 26 - 391) / 2 + 30 + 27) +
                                              0 +
                                              46 +
                                              11 +
                                              159,
                                          },
                                        },
                                        S,
                                        D
                                      ),
                                      children: p(k, {
                                        className: `framer-bn8sd-container`,
                                        layoutDependency: I,
                                        layoutId: `TtU3JjvY4-container`,
                                        nodeId: `TtU3JjvY4`,
                                        rendersWithMotion: !0,
                                        scopeId: `DyvZeY5BQ`,
                                        children: p(Y, {
                                          height: `100%`,
                                          id: `TtU3JjvY4`,
                                          layoutId: `TtU3JjvY4`,
                                          style: { height: `100%`, width: `100%` },
                                          tZBfi7FU9: `ABOUT`,
                                          variant: Q(ee),
                                          width: `100%`,
                                          Y5FmgGmUZ: e[0],
                                          ...X(
                                            {
                                              BcA15DXdM: { Y5FmgGmUZ: e[1] },
                                              M9lAurYFn: { Y5FmgGmUZ: e[2] },
                                              QY8YrZG_L: { Y5FmgGmUZ: e[3] },
                                            },
                                            S,
                                            D
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                          de() &&
                            p(y.div, {
                              className: `framer-k4s114`,
                              layoutDependency: I,
                              layoutId: `GiJqg4LEa`,
                              children: p(B, {
                                height: 38,
                                y: (c?.y || 0) + (0 + ((c?.height || 63) - 0 - 224) / 2) + 84 + 9,
                                children: p(k, {
                                  className: `framer-1wrvtcb-container`,
                                  layoutDependency: I,
                                  layoutId: `Rf5O_ltSe-container`,
                                  nodeId: `Rf5O_ltSe`,
                                  rendersWithMotion: !0,
                                  scopeId: `DyvZeY5BQ`,
                                  children: p(q, {
                                    dgroMrUvV: `var(--token-dfde1fa1-ea3b-4d6a-ade8-c6fb566d516e, rgba(255, 255, 255, 0.8))`,
                                    EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    GooMqzmQk: `GET TICKETS`,
                                    height: `100%`,
                                    id: `Rf5O_ltSe`,
                                    IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                    JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                    k92ig3Lpv: `rgb(0, 0, 0)`,
                                    layoutId: `Rf5O_ltSe`,
                                    O8e41ewhb: `/#next-event`,
                                    oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                    QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                    UTJvmsfmN: U,
                                    variant: Q(`KJjIfO06R`),
                                    width: `100%`,
                                    wu313NMLQ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    Xu_xOEbgX: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                    zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                  }),
                                }),
                              }),
                            }),
                        ],
                      }),
                    W() &&
                      p(y.div, {
                        className: `framer-1mekv8v`,
                        layoutDependency: I,
                        layoutId: `hCps_bc9B`,
                        children: p(B, {
                          height: 38,
                          ...X(
                            {
                              BcA15DXdM: {
                                y: (c?.y || 0) + (13 + ((c?.height || 63) - 26 - 47) / 2) + 4.5,
                              },
                              M9lAurYFn: {
                                y:
                                  (c?.y || 0) +
                                  13 +
                                  (((c?.height || 420) - 26 - 383) / 2 + 290 + 46) +
                                  4.5,
                              },
                              QY8YrZG_L: {
                                y:
                                  (c?.y || 0) +
                                  13 +
                                  (((c?.height || 420) - 26 - 391) / 2 + 290 + 54) +
                                  4.5,
                              },
                            },
                            S,
                            D
                          ),
                          children: p(k, {
                            className: `framer-1qhqp1v-container`,
                            layoutDependency: I,
                            layoutId: `UTYLuW8rO-container`,
                            nodeId: `UTYLuW8rO`,
                            rendersWithMotion: !0,
                            scopeId: `DyvZeY5BQ`,
                            children: p(q, {
                              dgroMrUvV: `var(--token-dfde1fa1-ea3b-4d6a-ade8-c6fb566d516e, rgba(255, 255, 255, 0.8))`,
                              EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              GooMqzmQk: `GET TICKETS`,
                              height: `100%`,
                              id: `UTYLuW8rO`,
                              IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              k92ig3Lpv: `rgb(0, 0, 0)`,
                              layoutId: `UTYLuW8rO`,
                              oEL33yU3r: `rgba(186, 221, 255, 0)`,
                              QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              UTJvmsfmN: U,
                              variant: Q(`KJjIfO06R`),
                              width: `100%`,
                              wu313NMLQ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              Xu_xOEbgX: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              ...X(
                                {
                                  BcA15DXdM: {
                                    O8e41ewhb: `/#next-event`,
                                  },
                                  M9lAurYFn: {
                                    O8e41ewhb: `/#next-event`,
                                  },
                                  QY8YrZG_L: {
                                    O8e41ewhb: `/#next-event`,
                                  },
                                },
                                S,
                                D
                              ),
                            }),
                          }),
                        }),
                      }),
                    G() &&
                      p(B, {
                        ...X(
                          {
                            M9lAurYFn: {
                              height: 30,
                              y: (c?.y || 0) + 13 + (((c?.height || 420) - 26 - 383) / 2 + 0 + 0),
                            },
                            NyH6mbgjz: {
                              height: 30,
                              y: (c?.y || 0) + (0 + ((c?.height || 76) - 0 - 30) / 2),
                            },
                            QY8YrZG_L: {
                              height: 30,
                              y: (c?.y || 0) + 13 + (((c?.height || 420) - 26 - 391) / 2 + 0 + 0),
                            },
                            yI3Dd7Yac: {
                              height: 30,
                              y: (c?.y || 0) + 0 + ((c?.height || 31) - 0 - 30),
                            },
                          },
                          S,
                          D
                        ),
                        children: p(k, {
                          className: `framer-7y7917-container`,
                          layoutDependency: I,
                          layoutId: `fI2z50q1m-container`,
                          nodeId: `fI2z50q1m`,
                          rendersWithMotion: !0,
                          scopeId: `DyvZeY5BQ`,
                          children: p(J, {
                            carVzZryg: H,
                            height: `100%`,
                            id: `fI2z50q1m`,
                            layoutId: `fI2z50q1m`,
                            style: { width: `100%` },
                            variant: Q(`v9gj3GKh8`),
                            width: `100%`,
                            ...X(
                              {
                                M9lAurYFn: { carVzZryg: ae, variant: Q(`mW5GX8Kmq`) },
                                QY8YrZG_L: { carVzZryg: oe, variant: Q(`mW5GX8Kmq`) },
                                yI3Dd7Yac: { carVzZryg: se },
                              },
                              S,
                              D
                            ),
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
          `.framer-Q5yN1.framer-t75yp5, .framer-Q5yN1 .framer-t75yp5 { display: block; }`,
          `.framer-Q5yN1.framer-sw8bl0 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 63px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1353px; }`,
          `.framer-Q5yN1 .framer-vodh4e { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 13px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px 0px 9px 0px; position: relative; width: 1px; }`,
          `.framer-Q5yN1 .framer-1tiaz4l { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: 215px; }`,
          `.framer-Q5yN1 .framer-15pzahc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 11px 0px 0px 0px; position: relative; width: min-content; }`,
          `.framer-Q5yN1 .framer-1lr1bke-container, .framer-Q5yN1 .framer-q8qmmq-container, .framer-Q5yN1 .framer-z0ido8-container, .framer-Q5yN1 .framer-bn8sd-container { -webkit-user-select: none; flex: none; height: 44px; position: relative; user-select: none; width: 114px; }`,
          `.framer-Q5yN1 .framer-k4s114 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 9px 0px 0px 0px; position: relative; width: min-content; }`,
          `.framer-Q5yN1 .framer-1wrvtcb-container, .framer-Q5yN1 .framer-1qhqp1v-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-Q5yN1 .framer-1mekv8v { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 47px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 188px; }`,
          `.framer-Q5yN1 .framer-7y7917-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
          `.framer-Q5yN1.framer-v-1cq7xg0.framer-sw8bl0 { gap: 0px; padding: 13px; }`,
          `.framer-Q5yN1.framer-v-1oo30kk.framer-sw8bl0 { gap: 249px; height: min-content; justify-content: flex-start; padding: 0px 260px 0px 121px; width: min-content; }`,
          `.framer-Q5yN1.framer-v-1oo30kk .framer-vodh4e { flex: none; flex-direction: column; gap: 0px; order: 0; padding: 0px; width: 13px; }`,
          `.framer-Q5yN1.framer-v-1oo30kk .framer-1tiaz4l { height: 76px; order: 0; }`,
          `.framer-Q5yN1.framer-v-1oo30kk .framer-7y7917-container, .framer-Q5yN1.framer-v-1kyvict .framer-7y7917-container { flex: none; order: 2; width: auto; }`,
          `.framer-Q5yN1.framer-v-1xi9ig6.framer-sw8bl0 { flex-direction: column; gap: 23px; height: 420px; padding: 13px; width: 546px; }`,
          `.framer-Q5yN1.framer-v-1xi9ig6 .framer-vodh4e, .framer-Q5yN1.framer-v-17j8lw9 .framer-vodh4e { flex: none; flex-direction: column; gap: 0px; order: 1; padding: 0px; width: 100%; }`,
          `.framer-Q5yN1.framer-v-1xi9ig6 .framer-1tiaz4l, .framer-Q5yN1.framer-v-17j8lw9 .framer-1tiaz4l { height: 46px; order: 0; }`,
          `.framer-Q5yN1.framer-v-1xi9ig6 .framer-15pzahc, .framer-Q5yN1.framer-v-17j8lw9 .framer-15pzahc { flex-direction: column; gap: 9px; order: 1; }`,
          `.framer-Q5yN1.framer-v-1xi9ig6 .framer-1mekv8v, .framer-Q5yN1.framer-v-17j8lw9 .framer-1mekv8v { order: 2; }`,
          `.framer-Q5yN1.framer-v-1xi9ig6 .framer-7y7917-container, .framer-Q5yN1.framer-v-17j8lw9 .framer-7y7917-container { flex: none; order: 0; width: auto; }`,
          `.framer-Q5yN1.framer-v-17j8lw9.framer-sw8bl0 { flex-direction: column; gap: 27px; height: 420px; padding: 13px; width: 546px; }`,
          `.framer-Q5yN1.framer-v-1kyvict.framer-sw8bl0 { align-content: flex-end; align-items: flex-end; gap: 61px; height: min-content; width: min-content; }`,
        ],
        `framer-Q5yN1`
      )),
      ($.displayName = `Navigation`),
      ($.defaultProps = { height: 63, width: 1353 }),
      A($, {
        variant: {
          options: [`A0boZPS2f`, `BcA15DXdM`, `NyH6mbgjz`, `M9lAurYFn`, `QY8YrZG_L`, `yI3Dd7Yac`],
          optionTitles: [
            `Variant 1`,
            `Variant 2`,
            `Closed For Tablet `,
            `Opened For Tablet `,
            `Opened For Phone`,
            `Closed For Phone`,
          ],
          title: `Variant`,
          type: N.Enum,
        },
        IAf6xJOPf: Z?.variant && {
          ...Z.variant,
          defaultValue: `aG2J3r7lF`,
          description: void 0,
          hidden: void 0,
          optional: void 0,
          title: `Variant Artist`,
        },
        onIAf6xJOPfChange: { changes: `IAf6xJOPf`, type: N.ChangeHandler },
        lTK2rxs3_: Z?.variant && {
          ...Z.variant,
          defaultValue: `aG2J3r7lF`,
          description: void 0,
          hidden: void 0,
          optional: void 0,
          title: `Variant Events`,
        },
        onlTK2rxs3_Change: { changes: `lTK2rxs3_`, type: N.ChangeHandler },
        Bkfx7rK1b: Z?.variant && {
          ...Z.variant,
          defaultValue: `aG2J3r7lF`,
          description: void 0,
          hidden: void 0,
          optional: void 0,
          title: `Variant gallery`,
        },
        onBkfx7rK1bChange: { changes: `Bkfx7rK1b`, type: N.ChangeHandler },
        n8Z1OXILl: Z?.variant && {
          ...Z.variant,
          defaultValue: `aG2J3r7lF`,
          description: void 0,
          hidden: void 0,
          optional: void 0,
          title: `Variant About`,
        },
        onn8Z1OXILlChange: { changes: `n8Z1OXILl`, type: N.ChangeHandler },
      }),
      H($, [{ explicitInter: !0, fonts: [] }, ...Ct, ...wt, ...Tt], {
        supportsExplicitInterCodegen: !0,
      }),
      ($.loader = {
        load: (e, t) => D([() => C(Y, {}, t), () => C(q, {}, t), () => C(J, {}, t)], t),
      }));
  }),
  Lt,
  Rt,
  zt,
  Bt = e(() => {
    (j(),
      R.loadFonts([`FS;Bebas Neue-regular`]),
      (Lt = [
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
          ],
        },
      ]),
      (Rt = [
        `.framer-VkuCb .framer-styles-preset-14kbhic:not(.rich-text-wrapper), .framer-VkuCb .framer-styles-preset-14kbhic.rich-text-wrapper h1 { --framer-font-family: "Bebas Neue", "Bebas Neue Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 130px; --framer-font-style: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-letter-spacing: -0.01em; --framer-line-height: 0.8em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-VkuCb .framer-styles-preset-14kbhic:not(.rich-text-wrapper), .framer-VkuCb .framer-styles-preset-14kbhic.rich-text-wrapper h1 { --framer-font-family: "Bebas Neue", "Bebas Neue Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 81px; --framer-font-style: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-letter-spacing: -0.01em; --framer-line-height: 0.8em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-VkuCb .framer-styles-preset-14kbhic:not(.rich-text-wrapper), .framer-VkuCb .framer-styles-preset-14kbhic.rich-text-wrapper h1 { --framer-font-family: "Bebas Neue", "Bebas Neue Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 53px; --framer-font-style: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-letter-spacing: -0.01em; --framer-line-height: 0.8em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (zt = `framer-VkuCb`));
  });
function Vt(e, t) {
  return {
    description: `MASSHAW Events & Advertising LLP, Hyderabad.`,
    robots: `max-image-preview:large`,
    title: `MASSHAW`,
  };
}
var Ht = e(() => {});
export {
  de as S,
  Se as _,
  Lt as a,
  xe as b,
  It as c,
  ot as d,
  lt as f,
  Ce as g,
  we as h,
  Rt as i,
  ct as l,
  qe as m,
  Vt as n,
  Bt as o,
  q as p,
  zt as r,
  $ as s,
  Ht as t,
  st as u,
  Te as v,
  U as x,
  K as y,
};
//# sourceMappingURL=shared-lib.CDMvOAQt.mjs.map
