import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  j as a,
  l as o,
  o as s,
  p as c,
  s as l,
  w as u,
} from "./react.iNMCLRE-.mjs";
import { M as d, i as ee, o as f, t as p } from "./motion.BnyVzGcg.mjs";
import {
  A as m,
  B as h,
  C as te,
  Ct as g,
  I as _,
  L as v,
  O as y,
  Q as b,
  R as x,
  T as S,
  W as C,
  X as ne,
  _ as w,
  _t as T,
  a as E,
  at as D,
  b as O,
  c as re,
  ct as ie,
  dt as k,
  ft as ae,
  gt as A,
  ht as oe,
  i as j,
  it as se,
  k as M,
  lt as ce,
  m as le,
  mt as ue,
  p as de,
  pt as fe,
  r as N,
  st as pe,
  u as me,
  ut as he,
  vt as P,
  w as F,
  x as I,
} from "./framer.6pQtWwyR.mjs";
import {
  S as ge,
  _ as _e,
  a as ve,
  b as ye,
  c as L,
  g as be,
  h as xe,
  i as Se,
  m as Ce,
  o as R,
  p as z,
  r as we,
  s as B,
  v as Te,
  x as V,
  y as Ee,
} from "./shared-lib.CDMvOAQt.mjs";
import {
  E as De,
  T as Oe,
  _ as ke,
  a as Ae,
  b as je,
  c as Me,
  g as Ne,
  h as H,
  i as Pe,
  l as Fe,
  n as Ie,
  o as Le,
  r as Re,
  s as ze,
  t as Be,
  u as Ve,
  v as He,
  y as Ue,
} from "./QR5fLLhvL.C26gOWoa.mjs";
import { n as We, t as Ge } from "./nmnFKG2jY.DdLSbpor.mjs";
import { n as Ke, t as U } from "./tSauuNabW.DzMHWMkR.mjs";
import { i as qe, n as Je, r as Ye, t as Xe } from "./qy15fbGJW.CpMAGA3h.mjs";
import { i as Ze, n as Qe, r as $e, t as et } from "./oYwIkNtY6.7jez3z1p.mjs";
import { n as tt, t as nt } from "./JRu4ioUcV.SLqX6YI2.mjs";
import { a as rt, n as it } from "./FeHC8_bnS.Dyu62A5U.mjs";
import at, { t as ot } from "./JwxSjkpWetTWkLUYnQXkHwlsbl-AA-MNMRetBfNXmDM.Bc8m0JYk.mjs";
var st,
  ct,
  lt,
  ut,
  dt,
  ft,
  W,
  pt = e(() => {
    (l(),
      C(),
      u(),
      (st = `var(--framer-icon-mask)`),
      (ct = c(function (e, t) {
        return s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (lt = d.create(ct)),
      (ut = c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? s(lt, { ...a, layoutId: r, ref: t, children: i })
          : s(`svg`, { ...a, ref: t, children: i });
      })),
      (dt = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 14.5 6.5 L 14.5 4 C 14.5 2.895 13.605 2 12.5 2 L 2 2 C 0.895 2 0 2.895 0 4 L 0 12.5 C 0 13.605 0.895 14.5 2 14.5 L 6.5 14.5 M 12.25 10 L 12.25 14.5 M 14.5 12.25 L 10 12.25 M 3.25 0 L 3.25 3.5 M 11.25 0 L 11.25 3.5 M 3 6 L 11.5 6" fill="transparent" height="14.5px" id="ePKQNht2B" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(4.75 4.75)" width="14.5px"/></svg>`),
      (ft = ({ dots: e, height: t, id: n, stroke: r, width: i, width1: a, ...o }) => ({
        ...o,
        BKVe8Pgvw: e ?? o.BKVe8Pgvw ?? 1,
        fICyAUQY1: r ?? o.fICyAUQY1 ?? `rgb(0, 0, 0)`,
        lKf_CQTz5: a ?? o.lKf_CQTz5 ?? 1.5,
      })),
      (W = P(
        c(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              fICyAUQY1: o,
              lKf_CQTz5: c,
              BKVe8Pgvw: l,
              ...u
            } = ft(e),
            d = A(`876076720`, dt);
          return s(ut, {
            ...u,
            className: y(`framer-rAITo`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1335ju": c, "--18mrqx2": o, ...n },
            viewBox: `0 0 24 24`,
            children: s(`use`, { href: d }),
          });
        }),
        [
          `.framer-rAITo { -webkit-mask: ${st}; aspect-ratio: 1; display: block; mask: ${st}; width: 24px; }`,
        ],
        `framer-rAITo`
      )),
      (W.displayName = `Calendar Plus`),
      S(W, {
        fICyAUQY1: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: E.Color },
        lKf_CQTz5: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: E.Number,
        },
        BKVe8Pgvw: {
          defaultValue: 1,
          displayStepper: !0,
          hidden: !0,
          max: 4,
          min: 1,
          title: `Dots`,
          type: E.Number,
        },
      }));
  }),
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  G,
  bt = e(() => {
    (l(),
      C(),
      u(),
      (mt = `var(--framer-icon-mask)`),
      (ht = c(function (e, t) {
        return s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (gt = d.create(ht)),
      (_t = c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? s(gt, { ...a, layoutId: r, ref: t, children: i })
          : s(`svg`, { ...a, ref: t, children: i });
      })),
      (vt = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 18.128 1.46 L 13.748 0 C 13.748 2.209 11.957 4 9.748 4 C 7.539 4 5.748 2.209 5.748 0 L 1.368 1.46 C 0.433 1.772 -0.136 2.718 0.028 3.69 L 0.608 7.16 C 0.687 7.645 1.106 8.001 1.598 8 L 3.748 8 L 3.748 18 C 3.748 19.1 4.648 20 5.748 20 L 13.748 20 C 14.853 20 15.748 19.105 15.748 18 L 15.748 8 L 17.898 8 C 18.39 8.001 18.809 7.645 18.888 7.16 L 19.468 3.69 C 19.632 2.718 19.063 1.772 18.128 1.46 Z" fill="transparent" height="20px" id="Wafc9XPn6" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2.252 2)" width="19.496065105595022px"/></svg>`),
      (yt = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        JEeZYcamG: i ?? a.JEeZYcamG ?? 2,
        P_DcoRcrY: e ?? a.P_DcoRcrY ?? `rgb(0, 0, 0)`,
      })),
      (G = P(
        c(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              P_DcoRcrY: o,
              JEeZYcamG: c,
              ...l
            } = yt(e),
            u = A(`2339096416`, vt);
          return s(_t, {
            ...l,
            className: y(`framer-FVcUF`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m973uw": o, "--js9iwy": c, ...n },
            viewBox: `0 0 24 24`,
            children: s(`use`, { href: u }),
          });
        }),
        [
          `.framer-FVcUF { -webkit-mask: ${mt}; aspect-ratio: 1; display: block; mask: ${mt}; width: 24px; }`,
        ],
        `framer-FVcUF`
      )),
      (G.displayName = `Shirt`),
      S(G, {
        P_DcoRcrY: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: E.Color },
        JEeZYcamG: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 16,
          min: 1,
          title: `Width`,
          type: E.Number,
        },
      }));
  }),
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  K,
  Dt = e(() => {
    (l(),
      C(),
      u(),
      (xt = `var(--framer-icon-mask)`),
      (St = c(function (e, t) {
        return s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Ct = d.create(St)),
      (wt = c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? s(Ct, { ...a, layoutId: r, ref: t, children: i })
          : s(`svg`, { ...a, ref: t, children: i });
      })),
      (Tt = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 2 C 0 0.895 0.895 0 2 0 L 12.5 0 C 13.605 0 14.5 0.895 14.5 2 L 14.5 12.5 C 14.5 13.605 13.605 14.5 12.5 14.5 L 2 14.5 C 0.895 14.5 0 13.605 0 12.5 Z" fill="transparent" height="14.5px" id="eRoPrpBFw" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(4.75 4.75)" width="14.5px"/><path d="M 0 0 L 0 14" fill="transparent" height="14px" id="mX1AqLxlF" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(12 5)" width="1px"/></svg>`),
      (Et = ({ dots: e, height: t, id: n, stroke: r, width: i, width1: a, ...o }) => ({
        ...o,
        BKVe8Pgvw: e ?? o.BKVe8Pgvw ?? 1,
        fICyAUQY1: r ?? o.fICyAUQY1 ?? `rgb(0, 0, 0)`,
        lKf_CQTz5: a ?? o.lKf_CQTz5 ?? 1.5,
      })),
      (K = P(
        c(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              fICyAUQY1: o,
              lKf_CQTz5: c,
              BKVe8Pgvw: l,
              ...u
            } = Et(e),
            d = A(`1714399734`, Tt);
          return s(wt, {
            ...u,
            className: y(`framer-Z7ZLy`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1335ju": c, "--18mrqx2": o, ...n },
            viewBox: `0 0 24 24`,
            children: s(`use`, { href: d }),
          });
        }),
        [
          `.framer-Z7ZLy { -webkit-mask: ${xt}; aspect-ratio: 1; display: block; mask: ${xt}; width: 24px; }`,
        ],
        `framer-Z7ZLy`
      )),
      (K.displayName = `Columns Vertical`),
      S(K, {
        fICyAUQY1: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: E.Color },
        lKf_CQTz5: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: E.Number,
        },
        BKVe8Pgvw: {
          defaultValue: 1,
          displayStepper: !0,
          hidden: !0,
          max: 4,
          min: 1,
          title: `Dots`,
          type: E.Number,
        },
      }));
  });
function Ot(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  q,
  Rt = e(() => {
    (l(),
      C(),
      p(),
      u(),
      Te(),
      (kt = [`heeK21u3s`, `sY8MhYPTc`]),
      (At = `framer-XGoqW`),
      (jt = { heeK21u3s: `framer-v-1mwmv6b`, sY8MhYPTc: `framer-v-glb6c2` }),
      (Mt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Nt = ({ value: e, children: n }) => {
        let r = t(f),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(f.Provider, { value: o, children: n });
      }),
      (Pt = { archive: `sY8MhYPTc`, upcoming: `heeK21u3s` }),
      (Ft = d.create(r)),
      (It = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Pt[r.variant] ?? r.variant ?? `heeK21u3s`,
      })),
      (Lt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = P(
        c(function (e, t) {
          let a = i(null),
            o = t ?? a,
            c = n(),
            { activeLocale: l, setLocale: u } = k();
          se();
          let { style: f, className: p, layoutId: m, variant: h, ...te } = It(e),
            {
              baseVariant: g,
              classNames: _,
              clearLoadingGesture: v,
              gestureHandlers: b,
              gestureVariant: x,
              isLoading: S,
              setGestureState: C,
              setVariant: ne,
              variants: w,
            } = T({
              cycleOrder: kt,
              defaultVariant: `heeK21u3s`,
              ref: o,
              variant: h,
              variantClassNames: jt,
            }),
            E = Lt(e, w),
            D = y(At, xe);
          return s(ee, {
            id: m ?? c,
            children: s(Ft, {
              animate: w,
              initial: !1,
              children: s(Nt, {
                value: Mt,
                children: s(d.div, {
                  ...te,
                  ...b,
                  className: y(D, `framer-1mwmv6b`, p, _),
                  "data-framer-name": `upcoming`,
                  layoutDependency: E,
                  layoutId: `heeK21u3s`,
                  ref: o,
                  style: { ...f },
                  ...Ot({ sY8MhYPTc: { "data-framer-name": `archive` } }, g, x),
                  children: s(d.div, {
                    className: `framer-9ln4vc`,
                    "data-border": !0,
                    layoutDependency: E,
                    layoutId: `wOyfqGqX0`,
                    style: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-style": `solid`,
                      "--border-top-width": `1px`,
                      backgroundColor: `rgb(8, 8, 8)`,
                    },
                    children: s(I, {
                      __fromCanvasComponent: !0,
                      children: s(r, {
                        children: s(d.h1, {
                          className: `framer-styles-preset-1jbvytf`,
                          "data-styles-preset": `fKPd4S2BO`,
                          dir: `auto`,
                          style: {
                            "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                          },
                          children: `upcoming`,
                        }),
                      }),
                      className: `framer-8zg2ai`,
                      fonts: [`Inter`],
                      layoutDependency: E,
                      layoutId: `pgmAmbrZ0`,
                      style: {
                        "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...Ot(
                        {
                          sY8MhYPTc: {
                            children: s(r, {
                              children: s(d.h1, {
                                className: `framer-styles-preset-1jbvytf`,
                                "data-styles-preset": `fKPd4S2BO`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                },
                                children: `archive`,
                              }),
                            }),
                          },
                        },
                        g,
                        x
                      ),
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-XGoqW.framer-vh66dm, .framer-XGoqW .framer-vh66dm { display: block; }`,
          `.framer-XGoqW.framer-1mwmv6b { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 641px; }`,
          `.framer-XGoqW .framer-9ln4vc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 27px; justify-content: center; overflow: visible; padding: 3px 0px 0px 1px; position: relative; width: 82px; }`,
          `.framer-XGoqW .framer-8zg2ai { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          ...be,
          `.framer-XGoqW[data-border="true"]::after, .framer-XGoqW [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-XGoqW`
      )),
      (q.displayName = `upcoming`),
      (q.defaultProps = { height: 27, width: 641 }),
      S(q, {
        variant: {
          options: [`heeK21u3s`, `sY8MhYPTc`],
          optionTitles: [`upcoming`, `archive`],
          title: `Variant`,
          type: E.Enum,
        },
      }),
      F(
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
          ...v(_e),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }),
  zt,
  Bt,
  Vt,
  J,
  Ht = e(() => {
    (l(),
      C(),
      u(),
      (zt = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 5 10 L 0 5 L 5 0" fill="transparent" height="10px" id="GoN7zApek" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(6 7)" width="5px"/><path d="M 5 10 L 0 5 L 5 0" fill="transparent" height="10px" id="SbThj_9rU" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(13 7)" width="5px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (Bt = c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? s(d.div, { ...a, layoutId: r, ref: t }) : s(`div`, { ...a, ref: t });
      })),
      (Vt = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        UO5clYVeQ: n ?? i.UO5clYVeQ ?? `rgb(0, 0, 0)`,
      })),
      (J = P(
        c(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, UO5clYVeQ: o, ...c } = Vt(e);
          return s(Bt, {
            ...c,
            className: y(`framer-VBg4K`, r),
            layoutId: i,
            ref: t,
            style: { "--43q7um": o, ...n },
          });
        }),
        [
          `.framer-VBg4K { -webkit-mask: ${zt}; aspect-ratio: 1; background-color: var(--43q7um); mask: ${zt}; width: 24px; }`,
        ],
        `framer-VBg4K`
      )),
      (J.displayName = `Chevrons Left`),
      S(J, {
        UO5clYVeQ: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: E.Color },
      }));
  });
function Ut(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  Y,
  $t = e(() => {
    (l(),
      C(),
      p(),
      u(),
      Ht(),
      Pe(),
      (Wt = _(J)),
      (Gt = { FPSbqP3mx: { hover: !0, pressed: !0 } }),
      (Kt = `framer-vIjuQ`),
      (qt = { FPSbqP3mx: `framer-v-19fbfyo` }),
      (Jt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Yt = ({ value: e, children: n }) => {
        let r = t(f),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(f.Provider, { value: o, children: n });
      }),
      (Xt = d.create(r)),
      (Zt = ({ height: e, id: t, link: n, width: r, ...i }) => ({
        ...i,
        w2kl22zYN: n ?? i.w2kl22zYN,
      })),
      (Qt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Y = P(
        c(function (e, t) {
          let a = i(null),
            c = t ?? a,
            l = n(),
            { activeLocale: u, setLocale: f } = k();
          se();
          let { style: p, className: m, layoutId: h, variant: te, w2kl22zYN: g, ..._ } = Zt(e),
            {
              baseVariant: v,
              classNames: b,
              clearLoadingGesture: x,
              gestureHandlers: S,
              gestureVariant: C,
              isLoading: ne,
              setGestureState: w,
              setVariant: E,
              variants: D,
            } = T({
              defaultVariant: `FPSbqP3mx`,
              enabledGestures: Gt,
              ref: c,
              variant: te,
              variantClassNames: qt,
            }),
            O = Qt(e, D),
            re = y(Kt, Be);
          return s(ee, {
            id: h ?? l,
            children: s(Xt, {
              animate: D,
              initial: !1,
              children: s(Yt, {
                value: Jt,
                children: s(de, {
                  href: g,
                  motionChild: !0,
                  nodeId: `FPSbqP3mx`,
                  openInNewTab: !1,
                  scopeId: `krziggRAC`,
                  children: o(d.a, {
                    ..._,
                    ...S,
                    className: `${y(re, `framer-19fbfyo`, m, b)} framer-1kxfk4u`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: O,
                    layoutId: `FPSbqP3mx`,
                    ref: c,
                    style: { filter: `none`, WebkitFilter: `none`, ...p },
                    variants: {
                      "FPSbqP3mx-pressed": { filter: `sepia(1)`, WebkitFilter: `sepia(1)` },
                    },
                    ...Ut(
                      {
                        "FPSbqP3mx-hover": { "data-framer-name": void 0 },
                        "FPSbqP3mx-pressed": { "data-framer-name": void 0 },
                      },
                      v,
                      C
                    ),
                    children: [
                      s(J, {
                        animated: !0,
                        className: `framer-nmq8qb`,
                        layoutDependency: O,
                        layoutId: `JZuv7KwHE`,
                        style: {
                          "--43q7um": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                          scale: 1,
                        },
                        variants: {
                          "FPSbqP3mx-hover": {
                            "--43q7um": `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                            scale: 0.9,
                          },
                          "FPSbqP3mx-pressed": { scale: 0.9 },
                        },
                      }),
                      s(I, {
                        __fromCanvasComponent: !0,
                        children: s(r, {
                          children: s(d.p, {
                            className: `framer-styles-preset-hckx6c`,
                            "data-styles-preset": `QR5fLLhvL`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                            },
                            children: `Back To Events`,
                          }),
                        }),
                        className: `framer-1tva7y5`,
                        fonts: [`Inter`],
                        layoutDependency: O,
                        layoutId: `fWP4nI3wV`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        variants: {
                          "FPSbqP3mx-hover": {
                            "--extracted-r6o4lv": `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...Ut(
                          {
                            "FPSbqP3mx-hover": {
                              children: s(r, {
                                children: s(d.p, {
                                  className: `framer-styles-preset-hckx6c`,
                                  "data-styles-preset": `QR5fLLhvL`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5)))`,
                                  },
                                  children: `Back To Events`,
                                }),
                              }),
                            },
                          },
                          v,
                          C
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
          `.framer-vIjuQ.framer-1kxfk4u, .framer-vIjuQ .framer-1kxfk4u { display: block; }`,
          `.framer-vIjuQ.framer-19fbfyo { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-vIjuQ .framer-nmq8qb { flex: none; height: auto; position: relative; width: 24px; }`,
          `.framer-vIjuQ .framer-1tva7y5 { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          ...Ie,
        ],
        `framer-vIjuQ`
      )),
      (Y.displayName = `Back to events`),
      (Y.defaultProps = { height: 24, width: 116 }),
      S(Y, { w2kl22zYN: { title: `Link`, type: E.Link } }),
      F(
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
          ...Wt,
          ...v(Re),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }),
  en,
  tn,
  nn,
  rn = e(() => {
    (C(),
      M.loadFonts([`GF;BenchNine-700`]),
      (en = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `BenchNine`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `BenchNine`,
              url: `../../assets/fonts/ahcev8612zF4jxrwMosT6-xRgGa8q0v8ag.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (tn = [
        `.framer-sFv0w .framer-styles-preset-38e085:not(.rich-text-wrapper), .framer-sFv0w .framer-styles-preset-38e085.rich-text-wrapper h1 { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 29px; --framer-font-style: normal; --framer-font-variation-axes: normal; --framer-font-weight: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5)); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (nn = `framer-sFv0w`));
  }),
  an,
  on,
  sn,
  cn = e(() => {
    (C(),
      M.loadFonts([`Inter-SemiBold`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-SemiBoldItalic`]),
      (an = [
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
              url: `https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/yDtI2UI8XcEg1W2je9XPN3Noo.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2`,
              weight: `600`,
            },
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
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/vxBnBhH8768IFAXAb4Qf6wQHKs.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/zSsEuoJdh8mcFVk976C05ZfQr8.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/b8ezwLrN7h2AUoPEENcsTMVJ0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/mvNEIBLyHbscgHtwfsByjXUz3XY.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/6FI2EneKzM3qBy5foOZXey7coCA.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/fuyXZpVvOjq8NesCOfgirHCWyg.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/NHHeAKJVP0ZWHk5YZnQQChIsBM.woff2`,
              weight: `600`,
            },
          ],
        },
      ]),
      (on = [
        `.framer-spR53 .framer-styles-preset-1lmcid2:not(.rich-text-wrapper), .framer-spR53 .framer-styles-preset-1lmcid2.rich-text-wrapper h6 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-spR53 .framer-styles-preset-1lmcid2:not(.rich-text-wrapper), .framer-spR53 .framer-styles-preset-1lmcid2.rich-text-wrapper h6 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-spR53 .framer-styles-preset-1lmcid2:not(.rich-text-wrapper), .framer-spR53 .framer-styles-preset-1lmcid2.rich-text-wrapper h6 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 10px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (sn = `framer-spR53`));
  }),
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  X,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Z,
  Fn,
  In,
  Q,
  Ln,
  $,
  Rn;
e(() => {
  (l(),
    C(),
    p(),
    u(),
    pt(),
    bt(),
    Dt(),
    tt(),
    ge(),
    De(),
    ye(),
    L(),
    Ne(),
    Rt(),
    $t(),
    Ce(),
    Le(),
    We(),
    Ke(),
    rt(),
    rn(),
    Ve(),
    R(),
    Ze(),
    je(),
    Pe(),
    qe(),
    cn(),
    ot(),
    (ln = _(B)),
    (un = _(Y)),
    (dn = _(q)),
    (fn = _(W)),
    (pn = _(nt)),
    (mn = _(z)),
    (hn = _(K)),
    (gn = _(G)),
    (_n = _(U)),
    (vn = _(Ge)),
    (yn = g(d.div)),
    (bn = _(H)),
    (xn = _(Ae)),
    (Sn = _(Oe)),
    (Cn = _(Ee)),
    (wn = {
      ac3_D5ttk: `(min-width: 810px) and (max-width: 1199.98px)`,
      MNf01_Yqc: `(max-width: 809.98px)`,
      zdesSzHtq: `(min-width: 1200px)`,
    }),
    (Tn = () => typeof document < `u`),
    (En = []),
    (Dn = `framer-QAdci`),
    (On = {
      ac3_D5ttk: `framer-v-1pn9odd`,
      MNf01_Yqc: `framer-v-1i1zwrl`,
      zdesSzHtq: `framer-v-1ow8a61`,
    }),
    (kn = (e, t, n) => (e && t ? `position` : n)),
    (X = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (An = (e) =>
      typeof e == `object` && e && typeof e.src == `string`
        ? e
        : typeof e == `string`
          ? { src: e }
          : void 0),
    (jn = (e, t) => {
      switch (e) {
        case `A8HOeGvSb`:
          return `heeK21u3s`;
        case `aH4EL1fXS`:
          return `sY8MhYPTc`;
        default:
          return `heeK21u3s`;
      }
    }),
    (Mn = (e, t, n) => {
      if (typeof e != `string`) return ``;
      let r = new Date(e);
      if (isNaN(r.getTime())) return ``;
      let i = `en-US`;
      try {
        return r.toLocaleString(n || i, t);
      } catch {
        return r.toLocaleString(i, t);
      }
    }),
    (Nn = { dateStyle: `medium`, timeZone: `UTC` }),
    (Pn = (e, t) => Mn(e, Nn, t)),
    (Z = (e, t) => {
      if (!(!e || typeof e != `object`)) return { ...e, alt: t };
    }),
    (Fn = { Desktop: `zdesSzHtq`, Phone: `MNf01_Yqc`, Tablet: `ac3_D5ttk` }),
    (In = ({ value: e }) =>
      ce()
        ? null
        : s(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (Q = (e) => ({
      from: { alias: `ij69FhW2v`, data: it, type: `Collection` },
      select: [
        { collection: `ij69FhW2v`, name: `ewqFckkee`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `gf0qGrfQq`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `picZBhqWb`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `JYvPmn751`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `vQyuyQhCk`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `gzVl5L74L`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `qRnk1PQeS`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `Wp7PcRZ3_`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `ruZO2d9KZ`, type: `Identifier` },
        { collection: `ij69FhW2v`, name: `GQyIdgL0Q`, type: `Identifier` },
      ],
      where: e,
    })),
    (Ln = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: Fn[r.variant] ?? r.variant ?? `zdesSzHtq`,
    })),
    ($ = P(
      c(function (e, c) {
        let l = i(null),
          u = c ?? l,
          p = n(),
          { activeLocale: m, setLocale: g } = k(),
          _ = se(),
          v = D(),
          [b] = fe(Q(h(v, `ij69FhW2v`)));
        if (!b) throw new le(`No data matches path variables: ${JSON.stringify(v)}`);
        let {
          style: S,
          className: C,
          layoutId: ne,
          variant: T,
          ewqFckkee: E = b.ewqFckkee ?? ``,
          gf0qGrfQq: A = b.gf0qGrfQq,
          picZBhqWb: M = b.picZBhqWb,
          JYvPmn751: ce = b.JYvPmn751 ?? ``,
          vQyuyQhCk: de = b.vQyuyQhCk ?? ``,
          gzVl5L74L: P = b.gzVl5L74L ?? ``,
          qRnk1PQeS: F = b.qRnk1PQeS ?? ``,
          Wp7PcRZ3_: ge = b.Wp7PcRZ3_ ?? ``,
          ruZO2d9KZ: _e = b.ruZO2d9KZ ?? ``,
          GQyIdgL0Q: ve = b.GQyIdgL0Q,
          ...ye
        } = Ln(e);
        ae(a(() => at({ ewqFckkee: E, picZBhqWb: M }, m), [E, M, m]));
        let [L, be] = ie(T, wn, !1),
          xe = y(Dn, we, et, Xe, nn, sn, Be, ze, ke),
          Se = t(re)?.isLayoutTemplate,
          Ce = !!t(f)?.transition?.layout,
          R = kn(Se, Ce);
        oe();
        let Te = he(),
          De = Pn(A, Te),
          je = ue(`HLd8DPpX8`),
          Me = i(null),
          Ne = () => !Tn() || L !== `ac3_D5ttk`,
          Pe = () => !Tn() || L !== `MNf01_Yqc`;
        return (
          pe({}),
          s(re.Provider, {
            value: {
              activeVariantId: L,
              humanReadableVariantMap: Fn,
              primaryVariantId: `zdesSzHtq`,
              variantClassNames: On,
            },
            children: o(ee, {
              id: ne ?? p,
              children: [
                s(In, {
                  value: `html body { background: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)); }`,
                }),
                o(d.div, {
                  ...ye,
                  className: y(xe, `framer-1ow8a61`, C),
                  ref: u,
                  style: { ...S },
                  children: [
                    s(N, {
                      height: 63,
                      width: `100vw`,
                      y: 0,
                      children: s(j, {
                        className: `framer-1dchiah-container`,
                        id: `1dchiah`,
                        layout: R,
                        layoutScroll: !0,
                        nodeId: `PEfz3YVAC`,
                        scopeId: `ij69FhW2v`,
                        children: s(w, {
                          breakpoint: L,
                          overrides: {
                            ac3_D5ttk: { variant: X(`NyH6mbgjz`) },
                            MNf01_Yqc: { variant: X(`yI3Dd7Yac`) },
                          },
                          children: s(B, {
                            Bkfx7rK1b: `aG2J3r7lF`,
                            height: `100%`,
                            IAf6xJOPf: `aG2J3r7lF`,
                            id: `PEfz3YVAC`,
                            layoutId: `PEfz3YVAC`,
                            lTK2rxs3_: `aG2J3r7lF`,
                            n8Z1OXILl: `aG2J3r7lF`,
                            style: { width: `100%` },
                            variant: X(`A0boZPS2f`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    o(me, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        intrinsicHeight: 1080,
                        intrinsicWidth: 1920,
                        loading: x((_?.y || 0) + 0 + 0),
                        pixelHeight: 941,
                        pixelWidth: 1672,
                        sizes: _?.width || `100vw`,
                        ...An(M),
                      },
                      className: `framer-603in1`,
                      "data-framer-name": `hero`,
                      layout: R,
                      children: [
                        o(`div`, {
                          className: `framer-uo0ixj`,
                          children: [
                            o(`div`, {
                              className: `framer-aokiiq`,
                              children: [
                                s(O, {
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
                                    s(w, {
                                      breakpoint: L,
                                      overrides: {
                                        MNf01_Yqc: {
                                          y: (_?.y || 0) + 0 + 0 + 43 + 0 + 40 + 96 + 0 + 0,
                                        },
                                      },
                                      children: s(N, {
                                        height: 24,
                                        y: (_?.y || 0) + 0 + 0 + 43 + 0 + 40 + 0 + 0,
                                        children: s(j, {
                                          className: `framer-kk5l4x-container`,
                                          nodeId: `MutjakFDq`,
                                          scopeId: `ij69FhW2v`,
                                          children: s(w, {
                                            breakpoint: L,
                                            overrides: {
                                              ac3_D5ttk: { w2kl22zYN: e[1] },
                                              MNf01_Yqc: { w2kl22zYN: e[2] },
                                            },
                                            children: s(Y, {
                                              height: `100%`,
                                              id: `MutjakFDq`,
                                              layoutId: `MutjakFDq`,
                                              w2kl22zYN: e[0],
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                }),
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`h1`, {
                                      className: `framer-styles-preset-14kbhic`,
                                      "data-styles-preset": `JSJpXdoFj`,
                                      dir: `auto`,
                                      children: `Noctra 024`,
                                    }),
                                  }),
                                  className: `framer-micwxc`,
                                  fonts: [`Inter`],
                                  text: E,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`h2`, {
                                      className: `framer-styles-preset-47h5tj`,
                                      "data-styles-preset": `oYwIkNtY6`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      },
                                      children: `THE WAREHOUSE`,
                                    }),
                                  }),
                                  className: `framer-18qfnup`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            s(w, {
                              breakpoint: L,
                              overrides: {
                                MNf01_Yqc: {
                                  width: `calc(${_?.width || `100vw`} - 86px)`,
                                  y: (_?.y || 0) + 0 + 0 + 43 + 0 + 40 + 0,
                                },
                              },
                              children: s(N, {
                                height: 27,
                                width: `max(${_?.width || `100vw`} - 559px, 1px)`,
                                y: (_?.y || 0) + 0 + 0 + 43 + 0 + 40,
                                children: s(j, {
                                  className: `framer-5bm083-container`,
                                  nodeId: `pl_8mgutb`,
                                  scopeId: `ij69FhW2v`,
                                  children: s(q, {
                                    height: `100%`,
                                    id: `pl_8mgutb`,
                                    layoutId: `pl_8mgutb`,
                                    style: { width: `100%` },
                                    variant: X(jn(ve, m)),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                        o(`div`, {
                          className: `framer-1rybjw`,
                          children: [
                            o(`div`, {
                              className: `framer-1k56t6q`,
                              children: [
                                s(W, {
                                  animated: !1,
                                  BKVe8Pgvw: !0,
                                  className: `framer-ioksta`,
                                  fICyAUQY1: !0,
                                  layoutId: `pd0uFSx9G`,
                                  lKf_CQTz5: !0,
                                }),
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`p`, {
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      },
                                      children: `17 July 2024`,
                                    }),
                                  }),
                                  className: `framer-4i3e03`,
                                  fonts: [`Inter`],
                                  text: s(`time`, { dateTime: A, children: De }),
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            o(`div`, {
                              className: `framer-8nelw4`,
                              children: [
                                s(nt, {
                                  animated: !1,
                                  BKVe8Pgvw: !0,
                                  className: `framer-9j2dtw`,
                                  fICyAUQY1: !0,
                                  layoutId: `FVJ5dDSti`,
                                  lKf_CQTz5: !0,
                                }),
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`p`, {
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      },
                                      children: `CAIRO  EGYPT`,
                                    }),
                                  }),
                                  className: `framer-1ml6uf1`,
                                  fonts: [`Inter`],
                                  text: P,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            s(N, {
                              height: 38,
                              y: (_?.y || 0) + 0 + 0 + 43 + 808 + 0 + 68,
                              children: s(j, {
                                className: `framer-1ocpw8q-container`,
                                nodeId: `UyuYwFRls`,
                                scopeId: `ij69FhW2v`,
                                children: s(z, {
                                  dgroMrUvV: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                  EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                  GooMqzmQk: `GET TICKET`,
                                  height: `100%`,
                                  id: `UyuYwFRls`,
                                  IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                  JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                  k92ig3Lpv: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                  layoutId: `UyuYwFRls`,
                                  O8e41ewhb: `https://www.framer.com/marketplace/templates/`,
                                  oEL33yU3r: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                  QG5QUe5YY: `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                                  UTJvmsfmN: V,
                                  variant: X(`KJjIfO06R`),
                                  width: `100%`,
                                  wu313NMLQ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                  Xu_xOEbgX: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                  zDrpHkw8r: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                }),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    o(d.div, {
                      className: `framer-pvgimt`,
                      layout: R,
                      children: [
                        o(`div`, {
                          className: `framer-vasvpc`,
                          children: [
                            o(`div`, {
                              className: `framer-11ta61d`,
                              children: [
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`h1`, {
                                      className: `framer-styles-preset-lppzup`,
                                      "data-styles-preset": `qy15fbGJW`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      },
                                      children: `ABOUT`,
                                    }),
                                  }),
                                  className: `framer-1kyjtab`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: ce,
                                  className: `framer-1pxpgak`,
                                  fonts: [`Inter`],
                                  stylesPresetsClassNames: { h1: `framer-styles-preset-14kbhic` },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: de,
                                  className: `framer-bapon`,
                                  fonts: [`Inter`],
                                  stylesPresetsClassNames: { h1: `framer-styles-preset-38e085` },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            o(`div`, {
                              className: `framer-98ncv9`,
                              children: [
                                s(`div`, {
                                  className: `framer-1nkkr6x`,
                                  children: s(I, {
                                    __fromCanvasComponent: !0,
                                    children: s(r, {
                                      children: s(`h1`, {
                                        className: `framer-styles-preset-lppzup`,
                                        "data-styles-preset": `qy15fbGJW`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                        },
                                        children: `EVENT INFORMATION`,
                                      }),
                                    }),
                                    className: `framer-kih0cg`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                o(`div`, {
                                  className: `framer-1tmldsp`,
                                  "data-border": !0,
                                  children: [
                                    o(`div`, {
                                      className: `framer-oekrzl`,
                                      children: [
                                        s(W, {
                                          animated: !1,
                                          BKVe8Pgvw: !0,
                                          className: `framer-fdegk5`,
                                          fICyAUQY1: !0,
                                          layoutId: `Y4ik0veFX`,
                                          lKf_CQTz5: !0,
                                        }),
                                        s(I, {
                                          __fromCanvasComponent: !0,
                                          children: s(r, {
                                            children: s(`h6`, {
                                              className: `framer-styles-preset-1lmcid2`,
                                              "data-styles-preset": `X8ClfFmVT`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                              },
                                              children: `DATE`,
                                            }),
                                          }),
                                          className: `framer-df7tr4`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    s(`div`, {
                                      className: `framer-30jvkl`,
                                      children: s(I, {
                                        __fromCanvasComponent: !0,
                                        children: s(r, {
                                          children: s(`h6`, {
                                            className: `framer-styles-preset-1lmcid2`,
                                            "data-styles-preset": `X8ClfFmVT`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                            },
                                            children: `Sep 6, 2026`,
                                          }),
                                        }),
                                        className: `framer-pta595`,
                                        fonts: [`Inter`],
                                        text: s(`time`, { dateTime: A, children: De }),
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                o(`div`, {
                                  className: `framer-1t0dzrp`,
                                  "data-border": !0,
                                  children: [
                                    o(`div`, {
                                      className: `framer-1mhrfyu`,
                                      children: [
                                        s(K, {
                                          animated: !1,
                                          BKVe8Pgvw: !0,
                                          className: `framer-1bk7c5i`,
                                          fICyAUQY1: !0,
                                          layoutId: `lL7_wHwZn`,
                                          lKf_CQTz5: !0,
                                        }),
                                        s(I, {
                                          __fromCanvasComponent: !0,
                                          children: s(r, {
                                            children: s(`h6`, {
                                              className: `framer-styles-preset-1lmcid2`,
                                              "data-styles-preset": `X8ClfFmVT`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                              },
                                              children: `DOORS`,
                                            }),
                                          }),
                                          className: `framer-1tkfjft`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    s(`div`, {
                                      className: `framer-1bon0p`,
                                      children: s(I, {
                                        __fromCanvasComponent: !0,
                                        children: s(r, {
                                          children: s(`h6`, {
                                            className: `framer-styles-preset-1lmcid2`,
                                            "data-styles-preset": `X8ClfFmVT`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                            },
                                            children: `23:00`,
                                          }),
                                        }),
                                        className: `framer-iqgy66`,
                                        fonts: [`Inter`],
                                        text: F,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                o(`div`, {
                                  className: `framer-8qf3c2`,
                                  "data-border": !0,
                                  children: [
                                    o(`div`, {
                                      className: `framer-1g4xv98`,
                                      children: [
                                        s(nt, {
                                          animated: !1,
                                          BKVe8Pgvw: !0,
                                          className: `framer-1bai2f1`,
                                          fICyAUQY1: !0,
                                          layoutId: `iaM7RLH63`,
                                          lKf_CQTz5: !0,
                                        }),
                                        s(I, {
                                          __fromCanvasComponent: !0,
                                          children: s(r, {
                                            children: s(`h6`, {
                                              className: `framer-styles-preset-1lmcid2`,
                                              "data-styles-preset": `X8ClfFmVT`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                              },
                                              children: `LOCATION`,
                                            }),
                                          }),
                                          className: `framer-as6865`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    s(`div`, {
                                      className: `framer-1injwwo`,
                                      children: s(I, {
                                        __fromCanvasComponent: !0,
                                        children: s(r, {
                                          children: s(`h6`, {
                                            className: `framer-styles-preset-1lmcid2`,
                                            "data-styles-preset": `X8ClfFmVT`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                            },
                                            children: `THE WAREHOUSE | CAIRO`,
                                          }),
                                        }),
                                        className: `framer-kz2j9r`,
                                        fonts: [`Inter`],
                                        text: P,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                o(`div`, {
                                  className: `framer-1pwf5d5`,
                                  "data-border": !0,
                                  children: [
                                    o(`div`, {
                                      className: `framer-d9uobg`,
                                      children: [
                                        s(G, {
                                          animated: !1,
                                          className: `framer-ko5ryh`,
                                          JEeZYcamG: !0,
                                          layoutId: `tRE7Y_ecf`,
                                          P_DcoRcrY: !0,
                                        }),
                                        s(I, {
                                          __fromCanvasComponent: !0,
                                          children: s(r, {
                                            children: s(`h6`, {
                                              className: `framer-styles-preset-1lmcid2`,
                                              "data-styles-preset": `X8ClfFmVT`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                              },
                                              children: `DRESS CODE`,
                                            }),
                                          }),
                                          className: `framer-1wrtvdj`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    s(`div`, {
                                      className: `framer-vh6ick`,
                                      children: s(I, {
                                        __fromCanvasComponent: !0,
                                        children: s(r, {
                                          children: s(`h6`, {
                                            className: `framer-styles-preset-1lmcid2`,
                                            "data-styles-preset": `X8ClfFmVT`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                            },
                                            children: `COME AS YOU ARE`,
                                          }),
                                        }),
                                        className: `framer-5f42d7`,
                                        fonts: [`Inter`],
                                        text: ge,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                o(`div`, {
                                  className: `framer-1ftlbtu`,
                                  "data-border": !0,
                                  children: [
                                    o(`div`, {
                                      className: `framer-j8dx79`,
                                      children: [
                                        s(W, {
                                          animated: !1,
                                          BKVe8Pgvw: !0,
                                          className: `framer-1b7dcs2`,
                                          fICyAUQY1: !0,
                                          layoutId: `g8T8sjLC4`,
                                          lKf_CQTz5: !0,
                                        }),
                                        s(I, {
                                          __fromCanvasComponent: !0,
                                          children: s(r, {
                                            children: s(`h6`, {
                                              className: `framer-styles-preset-1lmcid2`,
                                              "data-styles-preset": `X8ClfFmVT`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                              },
                                              children: `AGE`,
                                            }),
                                          }),
                                          className: `framer-1cm2pvp`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    s(`div`, {
                                      className: `framer-ktdpx`,
                                      children: s(I, {
                                        __fromCanvasComponent: !0,
                                        children: s(r, {
                                          children: s(`h6`, {
                                            className: `framer-styles-preset-1lmcid2`,
                                            "data-styles-preset": `X8ClfFmVT`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                            },
                                            children: `+23`,
                                          }),
                                        }),
                                        className: `framer-ozm2o8`,
                                        fonts: [`Inter`],
                                        text: _e,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        o(`div`, {
                          className: `framer-1lxm09i`,
                          children: [
                            o(`div`, {
                              className: `framer-1u9lhre`,
                              children: [
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`h1`, {
                                      className: `framer-styles-preset-lppzup`,
                                      "data-styles-preset": `qy15fbGJW`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      },
                                      children: `LINEUP`,
                                    }),
                                  }),
                                  className: `framer-110vaxg`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(O, {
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
                                    s(w, {
                                      breakpoint: L,
                                      overrides: {
                                        MNf01_Yqc: {
                                          y: (_?.y || 0) + 0 + 1e3 + 43 + 349.6 + 0 + 0 + 0,
                                        },
                                      },
                                      children: s(N, {
                                        height: 38,
                                        y: (_?.y || 0) + 0 + 1e3 + 43 + 447 + 0 + 0 + 0,
                                        children: s(j, {
                                          className: `framer-1n36wjr-container`,
                                          nodeId: `SOwL_80M0`,
                                          scopeId: `ij69FhW2v`,
                                          children: s(w, {
                                            breakpoint: L,
                                            overrides: {
                                              ac3_D5ttk: { O8e41ewhb: e[1] },
                                              MNf01_Yqc: { O8e41ewhb: e[2] },
                                            },
                                            children: s(z, {
                                              dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                              EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                              GooMqzmQk: `VIEW ARTISTS`,
                                              height: `100%`,
                                              id: `SOwL_80M0`,
                                              IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                              JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                              k92ig3Lpv: `rgb(0, 0, 0)`,
                                              layoutId: `SOwL_80M0`,
                                              O8e41ewhb: e[0],
                                              oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                              QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                              UTJvmsfmN: V,
                                              variant: X(`KJjIfO06R`),
                                              width: `100%`,
                                              wu313NMLQ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                              Xu_xOEbgX: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                              zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                            o(`div`, {
                              className: `framer-2cpb0p`,
                              children: [
                                s(`div`, {
                                  className: `framer-yav9g4`,
                                  children: s(O, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `nova` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `P4YrjB37D`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `nova` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `P4YrjB37D`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `nova` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `P4YrjB37D`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      s(w, {
                                        breakpoint: L,
                                        overrides: {
                                          MNf01_Yqc: {
                                            width: `max(${_?.width || `100vw`} - 86px, 1px)`,
                                            y:
                                              (_?.y || 0) +
                                              0 +
                                              1e3 +
                                              43 +
                                              349.6 +
                                              0 +
                                              44 +
                                              0 +
                                              0 +
                                              0,
                                          },
                                        },
                                        children: s(N, {
                                          height: 518,
                                          width: `max((${_?.width || `100vw`} - 104px) / 4, 1px)`,
                                          y: (_?.y || 0) + 0 + 1e3 + 43 + 447 + 0 + 44 + 0 + 0,
                                          children: s(j, {
                                            className: `framer-xv4ou4-container`,
                                            nodeId: `zoC0X8xaS`,
                                            scopeId: `ij69FhW2v`,
                                            children: s(w, {
                                              breakpoint: L,
                                              overrides: {
                                                ac3_D5ttk: { IjoDPOezk: e[1] },
                                                MNf01_Yqc: { IjoDPOezk: e[2] },
                                              },
                                              children: s(U, {
                                                AIPpBULqI: `Nova`,
                                                c69Wl4RAj: `DJ/producer`,
                                                EnDJLeWSD: `CAIRO`,
                                                height: `100%`,
                                                id: `zoC0X8xaS`,
                                                IjoDPOezk: e[0],
                                                layoutId: `zoC0X8xaS`,
                                                qtoQAS31g: Z(
                                                  {
                                                    pixelHeight: 2460,
                                                    pixelWidth: 1690,
                                                    positionX: `50.9%`,
                                                    positionY: `26.1%`,
                                                    src: `../../assets/images/Qo1YwoXPpyf3HUsicpU5nVRHuo.jpg?width=1690&height=2460`,
                                                    srcSet: `../../assets/images/Qo1YwoXPpyf3HUsicpU5nVRHuo.jpg 703w,../../assets/images/Qo1YwoXPpyf3HUsicpU5nVRHuo.jpg?scale-down-to=2048&width=1690&height=2460 1406w,../../assets/images/Qo1YwoXPpyf3HUsicpU5nVRHuo.jpg?width=1690&height=2460 1690w`,
                                                  },
                                                  ``
                                                ),
                                                style: { width: `100%` },
                                                variant: X(`M2FRJhB3C`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                }),
                                s(`div`, {
                                  className: `framer-1atbe6v`,
                                  children: s(O, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `kayo` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `sZ3ZR_gft`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `kayo` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `sZ3ZR_gft`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `kayo` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `sZ3ZR_gft`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      s(w, {
                                        breakpoint: L,
                                        overrides: {
                                          MNf01_Yqc: {
                                            width: `max(${_?.width || `100vw`} - 86px, 1px)`,
                                            y:
                                              (_?.y || 0) +
                                              0 +
                                              1e3 +
                                              43 +
                                              349.6 +
                                              0 +
                                              44 +
                                              0 +
                                              524 +
                                              0,
                                          },
                                        },
                                        children: s(N, {
                                          height: 518,
                                          width: `max((${_?.width || `100vw`} - 104px) / 4, 1px)`,
                                          y: (_?.y || 0) + 0 + 1e3 + 43 + 447 + 0 + 44 + 0 + 0,
                                          children: s(j, {
                                            className: `framer-xv287b-container`,
                                            nodeId: `d5n1pKzyJ`,
                                            scopeId: `ij69FhW2v`,
                                            children: s(w, {
                                              breakpoint: L,
                                              overrides: {
                                                ac3_D5ttk: { IjoDPOezk: e[1] },
                                                MNf01_Yqc: { IjoDPOezk: e[2] },
                                              },
                                              children: s(U, {
                                                AIPpBULqI: `KAYO`,
                                                c69Wl4RAj: `DJ/producer`,
                                                EnDJLeWSD: `Berlin`,
                                                height: `100%`,
                                                id: `d5n1pKzyJ`,
                                                IjoDPOezk: e[0],
                                                layoutId: `d5n1pKzyJ`,
                                                qtoQAS31g: Z(
                                                  {
                                                    pixelHeight: 2432,
                                                    pixelWidth: 1752,
                                                    positionX: `51.5%`,
                                                    positionY: `30.8%`,
                                                    src: `../../assets/images/AuGTB8IGfgZesDAcBe6wlEmoU5M.jpg?width=1752&height=2432`,
                                                    srcSet: `../../assets/images/AuGTB8IGfgZesDAcBe6wlEmoU5M.jpg 737w,../../assets/images/AuGTB8IGfgZesDAcBe6wlEmoU5M.jpg?scale-down-to=2048&width=1752&height=2432 1475w,../../assets/images/AuGTB8IGfgZesDAcBe6wlEmoU5M.jpg?width=1752&height=2432 1752w`,
                                                  },
                                                  ``
                                                ),
                                                style: { width: `100%` },
                                                variant: X(`M2FRJhB3C`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                }),
                                s(`div`, {
                                  className: `framer-1s3r4r3`,
                                  children: s(O, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `nova` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `P4YrjB37D`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `nova` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `P4YrjB37D`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `nova` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `P4YrjB37D`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      s(w, {
                                        breakpoint: L,
                                        overrides: {
                                          MNf01_Yqc: {
                                            width: `max(${_?.width || `100vw`} - 86px, 1px)`,
                                            y:
                                              (_?.y || 0) +
                                              0 +
                                              1e3 +
                                              43 +
                                              349.6 +
                                              0 +
                                              44 +
                                              0 +
                                              1048 +
                                              0,
                                          },
                                        },
                                        children: s(N, {
                                          height: 518,
                                          width: `max((${_?.width || `100vw`} - 104px) / 4, 1px)`,
                                          y: (_?.y || 0) + 0 + 1e3 + 43 + 447 + 0 + 44 + 0 + 0,
                                          children: s(j, {
                                            className: `framer-1ysoae2-container`,
                                            nodeId: `HCXMBKAmh`,
                                            scopeId: `ij69FhW2v`,
                                            children: s(w, {
                                              breakpoint: L,
                                              overrides: {
                                                ac3_D5ttk: { IjoDPOezk: e[1] },
                                                MNf01_Yqc: { IjoDPOezk: e[2] },
                                              },
                                              children: s(U, {
                                                AIPpBULqI: `Nova`,
                                                c69Wl4RAj: `DJ/producer`,
                                                EnDJLeWSD: `Amsterdam`,
                                                height: `100%`,
                                                id: `HCXMBKAmh`,
                                                IjoDPOezk: e[0],
                                                layoutId: `HCXMBKAmh`,
                                                qtoQAS31g: Z(
                                                  {
                                                    pixelHeight: 2472,
                                                    pixelWidth: 1728,
                                                    positionX: `52.5%`,
                                                    positionY: `22.9%`,
                                                    src: `../../assets/images/wZrXHZVY4xM9vVybLAW5LIPc.jpg?width=1728&height=2472`,
                                                    srcSet: `../../assets/images/wZrXHZVY4xM9vVybLAW5LIPc.jpg 715w,../../assets/images/wZrXHZVY4xM9vVybLAW5LIPc.jpg?scale-down-to=2048&width=1728&height=2472 1431w,../../assets/images/wZrXHZVY4xM9vVybLAW5LIPc.jpg?width=1728&height=2472 1728w`,
                                                  },
                                                  ``
                                                ),
                                                style: { width: `100%` },
                                                variant: X(`M2FRJhB3C`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                }),
                                s(`div`, {
                                  className: `framer-gu8c7`,
                                  children: s(O, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `alex` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `uGcOU1NBf`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `alex` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `uGcOU1NBf`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { WQVpIM6vK: `alex` },
                                          unresolvedPathSlugs: {
                                            WQVpIM6vK: {
                                              collectionId: `amDPEnHnW`,
                                              collectionItemId: `uGcOU1NBf`,
                                            },
                                          },
                                          webPageId: `ThY9aDmxH`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      s(w, {
                                        breakpoint: L,
                                        overrides: {
                                          MNf01_Yqc: {
                                            width: `max(${_?.width || `100vw`} - 86px, 1px)`,
                                            y:
                                              (_?.y || 0) +
                                              0 +
                                              1e3 +
                                              43 +
                                              349.6 +
                                              0 +
                                              44 +
                                              0 +
                                              1572 +
                                              0,
                                          },
                                        },
                                        children: s(N, {
                                          height: 518,
                                          width: `max((${_?.width || `100vw`} - 104px) / 4, 1px)`,
                                          y: (_?.y || 0) + 0 + 1e3 + 43 + 447 + 0 + 44 + 0 + 0,
                                          children: s(j, {
                                            className: `framer-457385-container`,
                                            nodeId: `yUAvJ_TkA`,
                                            scopeId: `ij69FhW2v`,
                                            children: s(w, {
                                              breakpoint: L,
                                              overrides: {
                                                ac3_D5ttk: { IjoDPOezk: e[1] },
                                                MNf01_Yqc: { IjoDPOezk: e[2] },
                                              },
                                              children: s(U, {
                                                AIPpBULqI: `Alex`,
                                                c69Wl4RAj: `DJ/producer`,
                                                EnDJLeWSD: `London`,
                                                height: `100%`,
                                                id: `yUAvJ_TkA`,
                                                IjoDPOezk: e[0],
                                                layoutId: `yUAvJ_TkA`,
                                                qtoQAS31g: Z(
                                                  {
                                                    pixelHeight: 2460,
                                                    pixelWidth: 1690,
                                                    positionX: `56.4%`,
                                                    positionY: `29.4%`,
                                                    src: `../../assets/images/eGjP5QAqUZUsutinQH7y6dxIE8.jpg?width=1690&height=2460`,
                                                    srcSet: `../../assets/images/eGjP5QAqUZUsutinQH7y6dxIE8.jpg 703w,../../assets/images/eGjP5QAqUZUsutinQH7y6dxIE8.jpg?scale-down-to=2048&width=1690&height=2460 1406w,../../assets/images/eGjP5QAqUZUsutinQH7y6dxIE8.jpg?width=1690&height=2460 1690w`,
                                                  },
                                                  ``
                                                ),
                                                style: { width: `100%` },
                                                variant: X(`M2FRJhB3C`),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    o(d.div, {
                      className: `framer-z30fj2`,
                      "data-framer-name": `Visual Archive`,
                      id: je,
                      layout: R,
                      ref: Me,
                      children: [
                        o(`div`, {
                          className: `framer-1brh9lj`,
                          children: [
                            o(`div`, {
                              className: `framer-wwxx3r`,
                              children: [
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`p`, {
                                      className: `framer-styles-preset-hckx6c`,
                                      "data-styles-preset": `QR5fLLhvL`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(200, 90, 70))`,
                                      },
                                      children: `05  VISUAL ARCHIVE`,
                                    }),
                                  }),
                                  className: `framer-10ywanc`,
                                  "data-framer-name": `VISUAL ARCHIVE`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(I, {
                                  __fromCanvasComponent: !0,
                                  children: o(r, {
                                    children: [
                                      s(`h1`, {
                                        className: `framer-styles-preset-14kbhic`,
                                        "data-styles-preset": `JSJpXdoFj`,
                                        dir: `auto`,
                                        children: `THROUGH OUR`,
                                      }),
                                      o(`h1`, {
                                        className: `framer-styles-preset-14kbhic`,
                                        "data-styles-preset": `JSJpXdoFj`,
                                        dir: `auto`,
                                        children: [
                                          `EYES`,
                                          s(`span`, {
                                            style: {
                                              "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                            },
                                            children: `.`,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  className: `framer-m84kvg`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            s(`div`, {
                              className: `framer-1u04bpx`,
                              children: s(I, {
                                __fromCanvasComponent: !0,
                                children: s(r, {
                                  children: o(`h3`, {
                                    className: `framer-styles-preset-l2f0ny`,
                                    "data-styles-preset": `dLBf9J5bU`,
                                    dir: `auto`,
                                    children: [
                                      `The lights. The noise. The faces. The moments`,
                                      s(`br`, {}),
                                      `between the moments.`,
                                    ],
                                  }),
                                }),
                                className: `framer-m6y811`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          ],
                        }),
                        s(w, {
                          breakpoint: L,
                          overrides: { MNf01_Yqc: { tickerEffectEnabled: void 0 } },
                          children: s(yn, {
                            className: `framer-1o4k7c8`,
                            tickerEffectAlign: `center`,
                            tickerEffectDirectionModifier: `default`,
                            tickerEffectDraggable: !1,
                            tickerEffectEnabled: !0,
                            tickerEffectGap: `21px`,
                            tickerEffectHoverModifier: 40,
                            tickerEffectOverflow: `clip`,
                            tickerEffectPosition: `relative`,
                            tickerEffectStackDirection: `row`,
                            tickerEffectVelocity: 60,
                            children: s(te, {
                              width: `calc((100% - var(--ticker-total-not-fr,0px) - (var(--ticker-gap,0px) * (var(--ticker-cms-total-children, var(--ticker-total-children,1)) - 1))) / (var(--ticker-total-fr,1) * var(--ticker-cms-total-children,1)) * 1)`,
                              children: s(w, {
                                breakpoint: L,
                                overrides: {
                                  MNf01_Yqc: { y: (_?.y || 0) + 0 + 3569.6 + 27 + 298 + 0 },
                                },
                                children: s(N, {
                                  height: 500,
                                  width: `max(${_?.width || `100vw`} - 54px, 1px)`,
                                  y: (_?.y || 0) + 0 + 2095 + 27 + 230 + 0,
                                  children: s(j, {
                                    className: `framer-qjs6cn-container`,
                                    nodeId: `EBVZFD49b`,
                                    scopeId: `ij69FhW2v`,
                                    children: s(w, {
                                      breakpoint: L,
                                      overrides: { MNf01_Yqc: { variant: X(`CbVPYgZOT`) } },
                                      children: s(Ge, {
                                        height: `100%`,
                                        id: `EBVZFD49b`,
                                        layoutId: `EBVZFD49b`,
                                        style: { width: `100%` },
                                        variant: X(`hciU6i8xX`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                            }),
                          }),
                        }),
                      ],
                    }),
                    s(d.div, {
                      className: `framer-joou1v`,
                      "data-framer-name": `About`,
                      layout: R,
                      children: s(w, {
                        breakpoint: L,
                        overrides: {
                          MNf01_Yqc: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1536,
                              intrinsicWidth: 2752,
                              loading: x((_?.y || 0) + 0 + 4421.6 + 0 + 0),
                              pixelHeight: 1536,
                              pixelWidth: 2752,
                              sizes: _?.width || `100vw`,
                              src: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536`,
                              srcSet: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg 2048w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536 2752w`,
                            },
                          },
                        },
                        children: o(me, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 1536,
                            intrinsicWidth: 2752,
                            loading: x((_?.y || 0) + 0 + 2879 + 0 + 0),
                            pixelHeight: 1536,
                            pixelWidth: 2752,
                            sizes: _?.width || `100vw`,
                            src: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536`,
                            srcSet: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg 2048w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536 2752w`,
                          },
                          className: `framer-1ursdhf`,
                          "data-framer-name": `BG Image`,
                          children: [
                            o(`div`, {
                              className: `framer-spcf5x`,
                              children: [
                                o(`div`, {
                                  className: `framer-1gduarn`,
                                  children: [
                                    o(`div`, {
                                      className: `framer-cg46et`,
                                      children: [
                                        s(I, {
                                          __fromCanvasComponent: !0,
                                          children: s(r, {
                                            children: s(`p`, {
                                              className: `framer-styles-preset-hckx6c`,
                                              "data-styles-preset": `QR5fLLhvL`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(200, 90, 70))`,
                                              },
                                              children: `06  about`,
                                            }),
                                          }),
                                          className: `framer-4a1tjs`,
                                          "data-framer-name": `The Nights`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        s(I, {
                                          __fromCanvasComponent: !0,
                                          children: o(r, {
                                            children: [
                                              s(`h1`, {
                                                className: `framer-styles-preset-14kbhic`,
                                                "data-styles-preset": `JSJpXdoFj`,
                                                dir: `auto`,
                                                children: `THIS IS`,
                                              }),
                                              o(`h1`, {
                                                className: `framer-styles-preset-14kbhic`,
                                                "data-styles-preset": `JSJpXdoFj`,
                                                dir: `auto`,
                                                children: [
                                                  `NOCTRA`,
                                                  s(`span`, {
                                                    style: {
                                                      "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                                    },
                                                    children: `.`,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          className: `framer-11z5pwy`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    s(`div`, {
                                      className: `framer-p85i0d`,
                                      children: s(I, {
                                        __fromCanvasComponent: !0,
                                        children: o(r, {
                                          children: [
                                            o(`h3`, {
                                              className: `framer-styles-preset-l2f0ny`,
                                              "data-styles-preset": `dLBf9J5bU`,
                                              dir: `auto`,
                                              children: [
                                                `NOCTRA is an independent nightlife`,
                                                s(`br`, {}),
                                                `collective built around music,`,
                                              ],
                                            }),
                                            o(`h3`, {
                                              className: `framer-styles-preset-l2f0ny`,
                                              "data-styles-preset": `dLBf9J5bU`,
                                              dir: `auto`,
                                              children: [
                                                `visual culture, and the people `,
                                                s(`br`, {}),
                                                `who make the night`,
                                                s(`br`, {}),
                                                ` `,
                                                s(`br`, {}),
                                                s(`br`, {}),
                                                `worth remembering.`,
                                              ],
                                            }),
                                            o(`h3`, {
                                              className: `framer-styles-preset-l2f0ny`,
                                              "data-styles-preset": `dLBf9J5bU`,
                                              dir: `auto`,
                                              children: [
                                                `From intimate warehouse`,
                                                s(`br`, {}),
                                                `sessions to large-scale events,`,
                                              ],
                                            }),
                                            o(`h3`, {
                                              className: `framer-styles-preset-l2f0ny`,
                                              "data-styles-preset": `dLBf9J5bU`,
                                              dir: `auto`,
                                              children: [
                                                `we create spaces where sound `,
                                                s(`br`, {}),
                                                `and visual culture collide.`,
                                              ],
                                            }),
                                          ],
                                        }),
                                        className: `framer-1nqytsk`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                s(`div`, { className: `framer-2cu5uw` }),
                                s(`div`, {
                                  className: `framer-cv7uyr`,
                                  children: s(`div`, {
                                    className: `framer-1v94hk6`,
                                    children: s(I, {
                                      __fromCanvasComponent: !0,
                                      children: o(r, {
                                        children: [
                                          s(`h1`, {
                                            className: `framer-styles-preset-f84m8b`,
                                            "data-styles-preset": `PxT2sfwTw`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                            },
                                            children: `NO RULES.`,
                                          }),
                                          s(`h1`, {
                                            className: `framer-styles-preset-f84m8b`,
                                            "data-styles-preset": `PxT2sfwTw`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                            },
                                            children: `NO ROUTINE.`,
                                          }),
                                          s(`h1`, {
                                            className: `framer-styles-preset-f84m8b`,
                                            "data-styles-preset": `PxT2sfwTw`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                            },
                                            children: `NO SLEEP.`,
                                          }),
                                        ],
                                      }),
                                      className: `framer-14bo6oq`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            s(`div`, { className: `framer-q1qs31` }),
                            o(`div`, {
                              className: `framer-1qzqsym`,
                              children: [
                                s(w, {
                                  breakpoint: L,
                                  overrides: {
                                    ac3_D5ttk: {
                                      width: `calc(${_?.width || `100vw`} - 86px)`,
                                      y: (_?.y || 0) + 0 + 2879 + 0 + 0 + 43 + 549 + 0 + 0,
                                    },
                                    MNf01_Yqc: {
                                      width: `calc(${_?.width || `100vw`} - 86px)`,
                                      y: (_?.y || 0) + 0 + 4421.6 + 0 + 0 + 0 + 694 + 0 + 0,
                                    },
                                  },
                                  children: s(N, {
                                    height: 192,
                                    width: `calc((${_?.width || `100vw`} - 86px) / 4)`,
                                    y: (_?.y || 0) + 0 + 2879 + 0 + 0 + 43 + 522 + 0,
                                    children: s(j, {
                                      className: `framer-1qbomzw-container`,
                                      "data-framer-name": `NIGHTS CREATED`,
                                      name: `NIGHTS CREATED`,
                                      nodeId: `vcIPyRDOz`,
                                      scopeId: `ij69FhW2v`,
                                      children: s(H, {
                                        height: `100%`,
                                        id: `vcIPyRDOz`,
                                        layoutId: `vcIPyRDOz`,
                                        name: `NIGHTS CREATED`,
                                        OQ95pT60v: `NIGHTS CREATED `,
                                        style: { width: `100%` },
                                        width: `100%`,
                                        WlfwEPMLj: `+`,
                                        Xs6jlbFsP: 24,
                                        yZXHy2HVX: 1,
                                      }),
                                    }),
                                  }),
                                }),
                                Ne() && s(`div`, { className: `framer-zphdwu hidden-1pn9odd` }),
                                s(w, {
                                  breakpoint: L,
                                  overrides: {
                                    ac3_D5ttk: {
                                      width: `calc(${_?.width || `100vw`} - 86px)`,
                                      y: (_?.y || 0) + 0 + 2879 + 0 + 0 + 43 + 549 + 0 + 202,
                                    },
                                    MNf01_Yqc: {
                                      height: 175,
                                      width: `calc((${_?.width || `100vw`} - 86px) * 1.2237)`,
                                      y: (_?.y || 0) + 0 + 4421.6 + 0 + 0 + 0 + 694 + 0 + 193,
                                    },
                                  },
                                  children: s(N, {
                                    height: 192,
                                    width: `calc((${_?.width || `100vw`} - 86px) * 0.4)`,
                                    y: (_?.y || 0) + 0 + 2879 + 0 + 0 + 43 + 522 + 0,
                                    children: s(w, {
                                      breakpoint: L,
                                      overrides: { MNf01_Yqc: { style: { scale: 0.8 } } },
                                      children: s(j, {
                                        className: `framer-12olsjd-container`,
                                        "data-framer-name": `NIGHTS CREATED`,
                                        name: `NIGHTS CREATED`,
                                        nodeId: `TKkXVaSHl`,
                                        rendersWithMotion: !0,
                                        scopeId: `ij69FhW2v`,
                                        children: s(w, {
                                          breakpoint: L,
                                          overrides: { ac3_D5ttk: { style: { width: `100%` } } },
                                          children: s(H, {
                                            height: `100%`,
                                            id: `TKkXVaSHl`,
                                            layoutId: `TKkXVaSHl`,
                                            name: `NIGHTS CREATED`,
                                            OQ95pT60v: `PEOPLE THROUGH THE DOOR`,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
                                            WlfwEPMLj: `+`,
                                            Xs6jlbFsP: 1500,
                                            yZXHy2HVX: 1200,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                                Ne() && s(`div`, { className: `framer-1suuqyi hidden-1pn9odd` }),
                                s(w, {
                                  breakpoint: L,
                                  overrides: {
                                    ac3_D5ttk: {
                                      width: `calc(${_?.width || `100vw`} - 86px)`,
                                      y: (_?.y || 0) + 0 + 2879 + 0 + 0 + 43 + 549 + 0 + 404,
                                    },
                                    MNf01_Yqc: {
                                      height: 175,
                                      width: `calc(${_?.width || `100vw`} - 86px)`,
                                      y: (_?.y || 0) + 0 + 4421.6 + 0 + 0 + 0 + 694 + 0 + 369,
                                    },
                                  },
                                  children: s(N, {
                                    height: 192,
                                    width: `calc((${_?.width || `100vw`} - 86px) / 4)`,
                                    y: (_?.y || 0) + 0 + 2879 + 0 + 0 + 43 + 522 + 0,
                                    children: s(j, {
                                      className: `framer-10cclv4-container`,
                                      "data-framer-name": `NIGHTS CREATED`,
                                      name: `NIGHTS CREATED`,
                                      nodeId: `ZBAqf6iC4`,
                                      scopeId: `ij69FhW2v`,
                                      children: s(w, {
                                        breakpoint: L,
                                        overrides: { ac3_D5ttk: { style: { width: `100%` } } },
                                        children: s(H, {
                                          height: `100%`,
                                          id: `ZBAqf6iC4`,
                                          layoutId: `ZBAqf6iC4`,
                                          name: `NIGHTS CREATED`,
                                          OQ95pT60v: `CITIES`,
                                          style: { height: `100%`, width: `100%` },
                                          width: `100%`,
                                          WlfwEPMLj: ``,
                                          Xs6jlbFsP: 6,
                                          yZXHy2HVX: 1,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                    s(d.div, {
                      className: `framer-335oe3`,
                      "data-framer-name": `THE BELIEF`,
                      layout: R,
                      children: s(w, {
                        breakpoint: L,
                        overrides: {
                          ac3_D5ttk: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1080,
                              intrinsicWidth: 1920,
                              loading: x((_?.y || 0) + 0 + 4110 + 0 + 0),
                              pixelHeight: 1080,
                              pixelWidth: 1920,
                              sizes: _?.width || `100vw`,
                              src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                              srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                            },
                          },
                          MNf01_Yqc: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1080,
                              intrinsicWidth: 1920,
                              loading: x((_?.y || 0) + 0 + 5659.6 + 0 + 0),
                              pixelHeight: 1080,
                              pixelWidth: 1920,
                              sizes: _?.width || `100vw`,
                              src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                              srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                            },
                          },
                        },
                        children: s(me, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 1080,
                            intrinsicWidth: 1920,
                            loading: x((_?.y || 0) + 0 + 3679 + 0 + 0),
                            pixelHeight: 1080,
                            pixelWidth: 1920,
                            sizes: _?.width || `100vw`,
                            src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                            srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                          },
                          className: `framer-1d4491u`,
                          "data-framer-name": `BG Image`,
                          children: o(`div`, {
                            className: `framer-j27qt6`,
                            children: [
                              s(I, {
                                __fromCanvasComponent: !0,
                                children: s(r, {
                                  children: o(`p`, {
                                    className: `framer-styles-preset-hckx6c`,
                                    "data-styles-preset": `QR5fLLhvL`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    },
                                    children: [
                                      s(`span`, {
                                        style: {
                                          "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(200, 90, 70))`,
                                        },
                                        children: `07  `,
                                      }),
                                      `THE BELIEF`,
                                    ],
                                  }),
                                }),
                                className: `framer-y95wyi`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              s(I, {
                                __fromCanvasComponent: !0,
                                children: s(r, {
                                  children: o(`h1`, {
                                    className: `framer-styles-preset-14kbhic`,
                                    "data-styles-preset": `JSJpXdoFj`,
                                    dir: `auto`,
                                    children: [
                                      `the night`,
                                      s(`br`, {}),
                                      `belongs `,
                                      s(`br`, {}),
                                      `to everyone`,
                                      s(`span`, {
                                        style: {
                                          "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                        },
                                        children: `.`,
                                      }),
                                    ],
                                  }),
                                }),
                                className: `framer-1lex4xb`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              o(`div`, {
                                className: `framer-uqp1u`,
                                children: [
                                  s(O, {
                                    links: [
                                      {
                                        href: { webPageId: `KfUoHXmo4` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `KfUoHXmo4` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `KfUoHXmo4` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      s(w, {
                                        breakpoint: L,
                                        overrides: {
                                          ac3_D5ttk: {
                                            y:
                                              (_?.y || 0) +
                                              0 +
                                              4110 +
                                              0 +
                                              0 +
                                              43 +
                                              366 +
                                              0 +
                                              144 +
                                              0,
                                          },
                                          MNf01_Yqc: {
                                            y:
                                              (_?.y || 0) +
                                              0 +
                                              5659.6 +
                                              0 +
                                              0 +
                                              43 +
                                              342.5 +
                                              0 +
                                              144 +
                                              0 +
                                              0,
                                          },
                                        },
                                        children: s(N, {
                                          height: 38,
                                          y:
                                            (_?.y || 0) + 0 + 3679 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                          children: s(j, {
                                            className: `framer-1odjouv-container`,
                                            nodeId: `C5x6qpGJo`,
                                            scopeId: `ij69FhW2v`,
                                            children: s(w, {
                                              breakpoint: L,
                                              overrides: {
                                                ac3_D5ttk: { O8e41ewhb: e[1] },
                                                MNf01_Yqc: { O8e41ewhb: e[2] },
                                              },
                                              children: s(z, {
                                                dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                                EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                                GooMqzmQk: `EXPLORE THE NIGHT `,
                                                height: `100%`,
                                                id: `C5x6qpGJo`,
                                                IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                k92ig3Lpv: `rgb(0, 0, 0)`,
                                                layoutId: `C5x6qpGJo`,
                                                O8e41ewhb: e[0],
                                                oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                                QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                UTJvmsfmN: V,
                                                variant: X(`KJjIfO06R`),
                                                width: `100%`,
                                                wu313NMLQ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                                Xu_xOEbgX: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  s(w, {
                                    breakpoint: L,
                                    overrides: {
                                      ac3_D5ttk: {
                                        y: (_?.y || 0) + 0 + 4110 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                      },
                                      MNf01_Yqc: {
                                        y:
                                          (_?.y || 0) +
                                          0 +
                                          5659.6 +
                                          0 +
                                          0 +
                                          43 +
                                          342.5 +
                                          0 +
                                          144 +
                                          0 +
                                          47,
                                      },
                                    },
                                    children: s(N, {
                                      height: 38,
                                      y: (_?.y || 0) + 0 + 3679 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                      children: s(j, {
                                        className: `framer-1s1n4vv-container`,
                                        nodeId: `dtQTHRq2q`,
                                        scopeId: `ij69FhW2v`,
                                        children: s(z, {
                                          dgroMrUvV: `var(--token-dfde1fa1-ea3b-4d6a-ade8-c6fb566d516e, rgba(255, 255, 255, 0.8))`,
                                          EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          GooMqzmQk: `GET TICKET`,
                                          height: `100%`,
                                          id: `dtQTHRq2q`,
                                          IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          k92ig3Lpv: `rgb(0, 0, 0)`,
                                          layoutId: `dtQTHRq2q`,
                                          oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                          QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          UTJvmsfmN: V,
                                          variant: X(`KJjIfO06R`),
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
                            ],
                          }),
                        }),
                      }),
                    }),
                    s(d.div, {
                      className: `framer-buuo24`,
                      "data-framer-name": `Footer`,
                      layout: R,
                      children: s(w, {
                        breakpoint: L,
                        overrides: {
                          ac3_D5ttk: { y: (_?.y || 0) + 0 + 5110 + 0 + 0 },
                          MNf01_Yqc: { height: 1602, y: (_?.y || 0) + 0 + 6659.6 + 0 + 0 },
                        },
                        children: s(N, {
                          height: 900,
                          width: _?.width || `100vw`,
                          y: (_?.y || 0) + 0 + 4679 + 0 + 0,
                          children: s(j, {
                            className: `framer-e2od93-container`,
                            nodeId: `FXjEbU1k7`,
                            scopeId: `ij69FhW2v`,
                            children: s(w, {
                              breakpoint: L,
                              overrides: {
                                ac3_D5ttk: { variant: X(`VQ2BaCoG6`) },
                                MNf01_Yqc: { variant: X(`cDSekUAIa`) },
                              },
                              children: s(Ae, {
                                height: `100%`,
                                id: `FXjEbU1k7`,
                                layoutId: `FXjEbU1k7`,
                                style: { height: `100%`, width: `100%` },
                                variant: X(`yoqoBKFza`),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                      }),
                    }),
                    s(N, {
                      children: s(j, {
                        className: `framer-1gmwdrp-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layout: R,
                        nodeId: `d0NSMJWmc`,
                        scopeId: `ij69FhW2v`,
                        children: s(Oe, {
                          height: `100%`,
                          id: `d0NSMJWmc`,
                          intensity: 20,
                          layoutId: `d0NSMJWmc`,
                          width: `100%`,
                        }),
                      }),
                    }),
                    Pe() &&
                      s(N, {
                        height: 44,
                        width: `242px`,
                        y: (_?.y || 0) + 2e4,
                        children: s(j, {
                          className: `framer-aboym2-container hidden-1i1zwrl`,
                          layout: R,
                          nodeId: `ADPqTzUqY`,
                          scopeId: `ij69FhW2v`,
                          children: s(Ee, {
                            height: `100%`,
                            id: `ADPqTzUqY`,
                            layoutId: `ADPqTzUqY`,
                            style: { height: `100%`, width: `100%` },
                            width: `100%`,
                          }),
                        }),
                      }),
                  ],
                }),
                s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      }),
      [
        `.framer-QAdci.framer-1hu4669, .framer-QAdci .framer-1hu4669 { display: block; }`,
        `.framer-QAdci.framer-1ow8a61 { align-content: center; align-items: center; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-QAdci .framer-1dchiah-container { flex: none; height: auto; left: 50%; position: fixed; top: 0px; transform: translateX(-50%); width: 100%; z-index: 8; }`,
        `.framer-QAdci .framer-603in1 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 100vh; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 43px; position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); }`,
        `.framer-QAdci .framer-uo0ixj { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 1px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 40px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-aokiiq { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 473px; }`,
        `.framer-QAdci .framer-kk5l4x-container { flex: none; height: auto; position: relative; width: auto; z-index: 3; }`,
        `.framer-QAdci .framer-micwxc, .framer-QAdci .framer-18qfnup, .framer-QAdci .framer-1kyjtab, .framer-QAdci .framer-1pxpgak, .framer-QAdci .framer-kih0cg, .framer-QAdci .framer-110vaxg { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
        `.framer-QAdci .framer-5bm083-container, .framer-QAdci .framer-xv4ou4-container, .framer-QAdci .framer-xv287b-container, .framer-QAdci .framer-1ysoae2-container, .framer-QAdci .framer-457385-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
        `.framer-QAdci .framer-1rybjw { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-QAdci .framer-1k56t6q, .framer-QAdci .framer-8nelw4, .framer-QAdci .framer-oekrzl, .framer-QAdci .framer-30jvkl, .framer-QAdci .framer-1mhrfyu, .framer-QAdci .framer-1bon0p, .framer-QAdci .framer-1g4xv98, .framer-QAdci .framer-1injwwo, .framer-QAdci .framer-d9uobg, .framer-QAdci .framer-vh6ick, .framer-QAdci .framer-j8dx79, .framer-QAdci .framer-ktdpx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-QAdci .framer-ioksta, .framer-QAdci .framer-9j2dtw, .framer-QAdci .framer-fdegk5, .framer-QAdci .framer-1bk7c5i, .framer-QAdci .framer-1bai2f1, .framer-QAdci .framer-1b7dcs2 { --1335ju: 1.5; --18mrqx2: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f1ed); --3it368: 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-QAdci .framer-4i3e03, .framer-QAdci .framer-1ml6uf1, .framer-QAdci .framer-df7tr4, .framer-QAdci .framer-pta595, .framer-QAdci .framer-1tkfjft, .framer-QAdci .framer-iqgy66, .framer-QAdci .framer-as6865, .framer-QAdci .framer-kz2j9r, .framer-QAdci .framer-1wrtvdj, .framer-QAdci .framer-5f42d7, .framer-QAdci .framer-1cm2pvp, .framer-QAdci .framer-ozm2o8, .framer-QAdci .framer-m84kvg, .framer-QAdci .framer-m6y811, .framer-QAdci .framer-11z5pwy, .framer-QAdci .framer-1nqytsk, .framer-QAdci .framer-14bo6oq { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-QAdci .framer-1ocpw8q-container, .framer-QAdci .framer-1n36wjr-container, .framer-QAdci .framer-1odjouv-container, .framer-QAdci .framer-1s1n4vv-container, .framer-QAdci .framer-1gmwdrp-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-QAdci .framer-pvgimt { align-content: flex-start; align-items: flex-start; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 43px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-vasvpc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 435px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-11ta61d { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 435px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-QAdci .framer-bapon { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; --framer-paragraph-spacing: 0px; -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre-wrap; width: 481px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-QAdci .framer-98ncv9 { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 39px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-QAdci .framer-1nkkr6x, .framer-QAdci .framer-spcf5x { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-1tmldsp, .framer-QAdci .framer-1t0dzrp, .framer-QAdci .framer-8qf3c2, .framer-QAdci .framer-1pwf5d5, .framer-QAdci .framer-1ftlbtu { --border-bottom-width: 1px; --border-color: #222222; --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-ko5ryh { --1m973uw: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f1ed); --js9iwy: 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-QAdci .framer-1lxm09i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-1u9lhre { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-2cpb0p { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-yav9g4, .framer-QAdci .framer-1atbe6v, .framer-QAdci .framer-1s3r4r3, .framer-QAdci .framer-gu8c7 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-QAdci .framer-z30fj2 { align-content: flex-start; align-items: flex-start; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 27px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-QAdci .framer-1brh9lj { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-wwxx3r, .framer-QAdci .framer-cg46et { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-QAdci .framer-10ywanc, .framer-QAdci .framer-4a1tjs, .framer-QAdci .framer-y95wyi { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 1; }`,
        `.framer-QAdci .framer-1u04bpx { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 0px 0px 90px; position: relative; width: min-content; }`,
        `.framer-QAdci .framer-1o4k7c8 { --ticker-gap: 21px; --ticker-total-children: 1; --ticker-total-fr: 1; align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 21px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-qjs6cn-container { flex: 1 0 0px; height: auto; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-joou1v { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-QAdci .framer-1ursdhf { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 800px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 43px; position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
        `.framer-QAdci .framer-1gduarn { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 11px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 35%; }`,
        `.framer-QAdci .framer-p85i0d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-QAdci .framer-2cu5uw { align-content: center; align-items: center; background-color: #bbddff; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 547px; justify-content: center; opacity: 0; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 36%; }`,
        `.framer-QAdci .framer-cv7uyr { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 11px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 22%; }`,
        `.framer-QAdci .framer-1v94hk6 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-QAdci .framer-q1qs31 { align-content: center; align-items: center; background-color: var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, #242424); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 2px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-1qzqsym { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 35px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-1qbomzw-container { flex: none; height: auto; position: relative; width: 25%; }`,
        `.framer-QAdci .framer-zphdwu, .framer-QAdci .framer-1suuqyi { align-content: center; align-items: center; background-color: var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, #242424); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 175px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 2px; }`,
        `.framer-QAdci .framer-12olsjd-container { align-self: stretch; flex: none; height: auto; position: relative; width: 40%; }`,
        `.framer-QAdci .framer-10cclv4-container { align-self: stretch; flex: none; height: auto; position: relative; width: 25%; }`,
        `.framer-QAdci .framer-335oe3 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-QAdci .framer-1d4491u { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 13px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 43px; position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
        `.framer-QAdci .framer-j27qt6 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 553px; }`,
        `.framer-QAdci .framer-1lex4xb { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; text-shadow: 2px 5px 5px #000000; white-space: pre; width: auto; }`,
        `.framer-QAdci .framer-uqp1u { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-buuo24 { align-content: center; align-items: center; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 90vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 3; }`,
        `.framer-QAdci .framer-e2od93-container { flex: 1 0 0px; height: 1px; position: relative; width: 100%; }`,
        `.framer-QAdci .framer-aboym2-container { flex: none; height: 44px; position: absolute; right: 504px; top: 20000px; width: 242px; z-index: 10; }`,
        ...Se,
        ...Qe,
        ...Je,
        ...tn,
        ...on,
        ...Ie,
        ...Me,
        ...He,
        `.framer-QAdci[data-border="true"]::after, .framer-QAdci [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-QAdci.framer-1ow8a61 { width: 810px; } .framer-QAdci .framer-11ta61d { height: min-content; } .framer-QAdci .framer-bapon, .framer-QAdci .framer-1qbomzw-container { width: 100%; } .framer-QAdci .framer-1ursdhf { gap: 0px; height: min-content; justify-content: center; } .framer-QAdci .framer-1qzqsym { flex-direction: column; gap: 10px; } .framer-QAdci .framer-12olsjd-container, .framer-QAdci .framer-10cclv4-container { align-self: unset; width: 100%; }}`,
        `@media (max-width: 809.98px) { .framer-QAdci.framer-1ow8a61 { width: 390px; } .framer-QAdci .framer-uo0ixj { flex-direction: column; gap: 69px; } .framer-QAdci .framer-aokiiq { order: 1; width: min-content; } .framer-QAdci .framer-5bm083-container { flex: none; order: 0; width: 100%; } .framer-QAdci .framer-vasvpc { flex-direction: column; gap: 48px; height: min-content; } .framer-QAdci .framer-11ta61d { flex: none; height: min-content; width: 100%; } .framer-QAdci .framer-bapon, .framer-QAdci .framer-1qbomzw-container, .framer-QAdci .framer-j27qt6 { width: 100%; } .framer-QAdci .framer-98ncv9 { flex: none; gap: 0px; width: 100%; } .framer-QAdci .framer-2cpb0p, .framer-QAdci .framer-uqp1u { flex-direction: column; } .framer-QAdci .framer-yav9g4, .framer-QAdci .framer-1atbe6v, .framer-QAdci .framer-1s3r4r3, .framer-QAdci .framer-gu8c7 { flex: none; width: 100%; } .framer-QAdci .framer-1brh9lj { flex-direction: column; gap: 15px; padding: 13px 0px 13px 0px; } .framer-QAdci .framer-1u04bpx { padding: 0px; } .framer-QAdci .framer-qjs6cn-container { width: 1px; } .framer-QAdci .framer-1ursdhf { gap: 0px; height: min-content; justify-content: center; padding: 0px 43px 0px 43px; } .framer-QAdci .framer-spcf5x { flex-direction: column; gap: 0px; height: 692px; } .framer-QAdci .framer-1gduarn { height: 547px; width: 100%; } .framer-QAdci .framer-2cu5uw { height: 1px; width: 100%; } .framer-QAdci .framer-cv7uyr { align-content: flex-start; align-items: flex-start; width: 100%; } .framer-QAdci .framer-1qzqsym { flex-direction: column; gap: 0px; } .framer-QAdci .framer-zphdwu { height: 1px; width: 12px; } .framer-QAdci .framer-12olsjd-container { align-self: unset; height: 175px; width: 122%; } .framer-QAdci .framer-1suuqyi { height: 1px; } .framer-QAdci .framer-10cclv4-container { align-self: unset; height: 175px; width: 100%; } .framer-QAdci .framer-buuo24 { height: min-content; } .framer-QAdci .framer-e2od93-container { flex: none; height: 1602px; }}`,
      ],
      `framer-QAdci`
    )),
    ($.displayName = `Articles`),
    ($.defaultProps = { height: 4999, width: 1200 }),
    F(
      $,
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
        ...ln,
        ...un,
        ...dn,
        ...fn,
        ...pn,
        ...mn,
        ...hn,
        ...gn,
        ..._n,
        ...vn,
        ...bn,
        ...xn,
        ...Sn,
        ...Cn,
        ...v(ve),
        ...v($e),
        ...v(Ye),
        ...v(en),
        ...v(an),
        ...v(Re),
        ...v(Fe),
        ...v(Ue),
      ],
      { supportsExplicitInterCodegen: !0 }
    ),
    ($.loader = {
      load: (e, t) => {
        let n = t.locale,
          r = t.priority;
        return b(
          [
            () => ne.get(Q(h(t.pathVariables, `ij69FhW2v`)), n, r).preload(),
            () => m(B, {}, t),
            () => m(Y, {}, t),
            () => m(q, {}, t),
            () => m(z, {}, t),
            () => m(U, {}, t),
            () => m(Ge, {}, t),
            () => m(H, {}, t),
            () => m(Ae, {}, t),
            () => m(Ee, {}, t),
          ],
          t
        );
      },
    }),
    (Rn = {
      exports: {
        default: {
          type: `reactComponent`,
          name: `Framerij69FhW2v`,
          slots: [],
          annotations: {
            framerComponentViewportWidth: `true`,
            framerColorSyntax: `true`,
            framerAutoSizeImages: `true`,
            framerLayoutTemplateFlowEffect: `true`,
            framerAcceptsLayoutTemplate: `true`,
            framerScrollSections: `{"HLd8DPpX8":{"pattern":":HLd8DPpX8","name":"visual-archive"}}`,
            framerResponsiveScreen: `true`,
            framerImmutableVariables: `true`,
            framerContractVersion: `1`,
            framerIntrinsicWidth: `1200`,
            framerIntrinsicHeight: `4999`,
            framerDisplayContentsDiv: `false`,
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"ac3_D5ttk":{"layout":["fixed","auto"]},"MNf01_Yqc":{"layout":["fixed","auto"]}}}`,
          },
        },
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { Rn as __FramerMetadata__, $ as default, En as queryParamNames };
//# sourceMappingURL=l7zF-WtH1W8VJ-sGJAagMG0MNrtGJtjbRhU1voDwuE0.iDX9S6hd.mjs.map
