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
import { M as d, i as f, o as p, t as m } from "./motion.BnyVzGcg.mjs";
import {
  A as h,
  C as g,
  Ct as _,
  I as v,
  L as y,
  O as b,
  Q as x,
  R as S,
  T as C,
  W as w,
  _ as T,
  _t as E,
  a as D,
  b as ee,
  bt as te,
  c as O,
  ct as k,
  dt as A,
  ft as j,
  ht as ne,
  i as M,
  it as N,
  lt as re,
  mt as ie,
  r as P,
  st as ae,
  u as F,
  vt as I,
  w as L,
  x as R,
} from "./framer.6pQtWwyR.mjs";
import { i as z, n as oe, r as se, t as ce } from "./Sound_Control.Ng1pqxFM.mjs";
import {
  S as le,
  _ as B,
  a as ue,
  b as de,
  c as fe,
  d as pe,
  f as me,
  g as he,
  h as ge,
  i as _e,
  l as ve,
  m as ye,
  o as be,
  p as V,
  r as xe,
  s as H,
  u as Se,
  v as Ce,
  x as we,
  y as Te,
} from "./shared-lib.CDMvOAQt.mjs";
import {
  E as Ee,
  T as De,
  _ as Oe,
  a as ke,
  b as Ae,
  c as je,
  g as Me,
  h as U,
  i as Ne,
  l as Pe,
  n as Fe,
  o as Ie,
  r as Le,
  s as Re,
  t as ze,
  u as Be,
  v as Ve,
  y as He,
} from "./QR5fLLhvL.C26gOWoa.mjs";
import { n as Ue, t as W } from "./nmnFKG2jY.DdLSbpor.mjs";
import { i as We, n as Ge, r as Ke, t as qe } from "./qy15fbGJW.CpMAGA3h.mjs";
import Je, { t as Ye } from "./YnuzNLDgtp8zaH_v6FckBQXZdYHkSlkE36pms0dC_jE.C9gMq3-S.mjs";
function Xe(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ze,
  Qe,
  $e,
  et,
  tt,
  nt,
  rt,
  it,
  at,
  G,
  ot = e(() => {
    (l(),
      w(),
      m(),
      u(),
      (Ze = { sL2EMkRDT: { hover: !0 } }),
      (Qe = `framer-5zCSi`),
      ($e = { sL2EMkRDT: `framer-v-j9xd4n` }),
      (et = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (tt = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (nt = ({ value: e, children: n }) => {
        let r = t(p),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(p.Provider, { value: o, children: n });
      }),
      (rt = d.create(r)),
      (it = ({ height: e, id: t, image: n, width: r, ...i }) => ({
        ...i,
        DsVmiFoV3: n ??
          i.DsVmiFoV3 ?? {
            alt: ``,
            pixelHeight: 2048,
            pixelWidth: 1406,
            src: `../../assets/images/sq2RgP0mKjQLPxIhDXzP5JMM7g.jpg?width=1406&height=2048`,
            srcSet: `../../assets/images/sq2RgP0mKjQLPxIhDXzP5JMM7g.jpg 703w,../../assets/images/sq2RgP0mKjQLPxIhDXzP5JMM7g.jpg?width=1406&height=2048 1406w`,
          },
      })),
      (at = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (G = I(
        c(function (e, t) {
          let r = i(null),
            a = t ?? r,
            o = n(),
            { activeLocale: c, setLocale: l } = A(),
            u = N(),
            { style: p, className: m, layoutId: h, variant: g, DsVmiFoV3: _, ...v } = it(e),
            {
              baseVariant: y,
              classNames: x,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: D,
              setGestureState: ee,
              setVariant: te,
              variants: O,
            } = E({
              defaultVariant: `sL2EMkRDT`,
              enabledGestures: Ze,
              ref: a,
              variant: g,
              variantClassNames: $e,
            }),
            k = at(e, O),
            j = b(Qe);
          return s(f, {
            id: h ?? o,
            children: s(rt, {
              animate: O,
              initial: !1,
              children: s(nt, {
                value: et,
                children: s(d.div, {
                  ...v,
                  ...w,
                  className: b(j, `framer-j9xd4n`, m, x),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: k,
                  layoutId: `sL2EMkRDT`,
                  ref: a,
                  style: { ...p },
                  ...Xe({ "sL2EMkRDT-hover": { "data-framer-name": void 0 } }, y, T),
                  children: s(F, {
                    background: {
                      alt: ``,
                      fit: `fill`,
                      intrinsicHeight: 2048,
                      intrinsicWidth: 1406,
                      loading: S((u?.y || 0) + 0),
                      pixelHeight: 2048,
                      pixelWidth: 1406,
                      sizes: `max(${u?.width || `100vw`}, 1px)`,
                      ...tt(_),
                    },
                    className: `framer-npl07y`,
                    layoutDependency: k,
                    layoutId: `njcFha65O`,
                    style: { scale: 1 },
                    variants: { "sL2EMkRDT-hover": { scale: 1.1 } },
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-5zCSi.framer-135slmp, .framer-5zCSi .framer-135slmp { display: block; }`,
          `.framer-5zCSi.framer-j9xd4n { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 394px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 293px; }`,
          `.framer-5zCSi .framer-npl07y { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        ],
        `framer-5zCSi`
      )),
      (G.displayName = `image 1`),
      (G.defaultProps = { height: 394, width: 293 }),
      C(G, {
        DsVmiFoV3: {
          __defaultAssetReference: `data:framer/asset-reference,sq2RgP0mKjQLPxIhDXzP5JMM7g.jpg?originalFilename=Alex.jpg&width=1406&height=2048`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,sq2RgP0mKjQLPxIhDXzP5JMM7g.jpg?originalFilename=Alex.jpg&width=1406&height=2048`,
          },
          title: `Image`,
          type: D.ResponsiveImage,
        },
      }),
      L(G, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
function st(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  K,
  _t = e(() => {
    (l(),
      w(),
      m(),
      u(),
      (ct = { cFxo8SMgh: { hover: !0 } }),
      (lt = `framer-GV3y4`),
      (ut = { cFxo8SMgh: `framer-v-1kuf20` }),
      (dt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (ft = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (pt = ({ value: e, children: n }) => {
        let r = t(p),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(p.Provider, { value: o, children: n });
      }),
      (mt = d.create(r)),
      (ht = ({ height: e, id: t, image: n, width: r, ...i }) => ({
        ...i,
        F6FCXw7Si: n ??
          i.F6FCXw7Si ?? {
            alt: ``,
            pixelHeight: 507,
            pixelWidth: 908,
            src: `../../assets/images/c1X8RY1olxvFJuU0JzoUxM7zeQ.png?width=908&height=507`,
            srcSet: `../../assets/images/c1X8RY1olxvFJuU0JzoUxM7zeQ.png 512w,../../assets/images/c1X8RY1olxvFJuU0JzoUxM7zeQ.png?width=908&height=507 908w`,
          },
      })),
      (gt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (K = I(
        c(function (e, t) {
          let r = i(null),
            a = t ?? r,
            o = n(),
            { activeLocale: c, setLocale: l } = A(),
            u = N(),
            { style: p, className: m, layoutId: h, variant: g, F6FCXw7Si: _, ...v } = ht(e),
            {
              baseVariant: y,
              classNames: x,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: D,
              setGestureState: ee,
              setVariant: te,
              variants: O,
            } = E({
              defaultVariant: `cFxo8SMgh`,
              enabledGestures: ct,
              ref: a,
              variant: g,
              variantClassNames: ut,
            }),
            k = gt(e, O),
            j = b(lt);
          return s(f, {
            id: h ?? o,
            children: s(mt, {
              animate: O,
              initial: !1,
              children: s(pt, {
                value: dt,
                children: s(d.div, {
                  ...v,
                  ...w,
                  className: b(j, `framer-1kuf20`, m, x),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: k,
                  layoutId: `cFxo8SMgh`,
                  ref: a,
                  style: { ...p },
                  ...st({ "cFxo8SMgh-hover": { "data-framer-name": void 0 } }, y, T),
                  children: s(F, {
                    background: {
                      alt: ``,
                      fit: `fill`,
                      intrinsicHeight: 507,
                      intrinsicWidth: 908,
                      loading: S((u?.y || 0) + 0),
                      pixelHeight: 507,
                      pixelWidth: 908,
                      sizes: `max(${u?.width || `100vw`}, 1px)`,
                      ...ft(_),
                    },
                    className: `framer-x8fphi`,
                    layoutDependency: k,
                    layoutId: `M5q1Dzq75`,
                    style: { scale: 1 },
                    variants: { "cFxo8SMgh-hover": { scale: 1.1 } },
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-GV3y4.framer-14lizhh, .framer-GV3y4 .framer-14lizhh { display: block; }`,
          `.framer-GV3y4.framer-1kuf20 { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 193px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 293px; }`,
          `.framer-GV3y4 .framer-x8fphi { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        ],
        `framer-GV3y4`
      )),
      (K.displayName = `image 5`),
      (K.defaultProps = { height: 193, width: 293 }),
      C(K, {
        F6FCXw7Si: {
          __defaultAssetReference: `data:framer/asset-reference,c1X8RY1olxvFJuU0JzoUxM7zeQ.png?originalFilename=night+3.png&width=908&height=507`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,c1X8RY1olxvFJuU0JzoUxM7zeQ.png?originalFilename=night+3.png&width=908&height=507`,
          },
          title: `Image`,
          type: D.ResponsiveImage,
        },
      }),
      L(K, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
function vt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  q,
  Ot = e(() => {
    (l(),
      w(),
      m(),
      u(),
      (yt = { BNY3jiJNl: { hover: !0 } }),
      (bt = `framer-CpgFX`),
      (xt = { BNY3jiJNl: `framer-v-1oelqku` }),
      (St = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Ct = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (wt = ({ value: e, children: n }) => {
        let r = t(p),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(p.Provider, { value: o, children: n });
      }),
      (Tt = d.create(r)),
      (Et = ({ height: e, id: t, image: n, width: r, ...i }) => ({
        ...i,
        Ml1DOFY29: n ??
          i.Ml1DOFY29 ?? {
            alt: ``,
            pixelHeight: 941,
            pixelWidth: 1672,
            src: `../../assets/images/v0nZG0qkGSWJlhfNRUosoRhkpac.png?width=1672&height=941`,
            srcSet: `../../assets/images/v0nZG0qkGSWJlhfNRUosoRhkpac.png?scale-down-to=512&width=1672&height=941 512w,../../assets/images/v0nZG0qkGSWJlhfNRUosoRhkpac.png 1024w,../../assets/images/v0nZG0qkGSWJlhfNRUosoRhkpac.png?width=1672&height=941 1672w`,
          },
      })),
      (Dt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = I(
        c(function (e, t) {
          let r = i(null),
            a = t ?? r,
            o = n(),
            { activeLocale: c, setLocale: l } = A(),
            u = N(),
            { style: p, className: m, layoutId: h, variant: g, Ml1DOFY29: _, ...v } = Et(e),
            {
              baseVariant: y,
              classNames: x,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: D,
              setGestureState: ee,
              setVariant: te,
              variants: O,
            } = E({
              defaultVariant: `BNY3jiJNl`,
              enabledGestures: yt,
              ref: a,
              variant: g,
              variantClassNames: xt,
            }),
            k = Dt(e, O),
            j = b(bt);
          return s(f, {
            id: h ?? o,
            children: s(Tt, {
              animate: O,
              initial: !1,
              children: s(wt, {
                value: St,
                children: s(d.div, {
                  ...v,
                  ...w,
                  className: b(j, `framer-1oelqku`, m, x),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: k,
                  layoutId: `BNY3jiJNl`,
                  ref: a,
                  style: { ...p },
                  ...vt({ "BNY3jiJNl-hover": { "data-framer-name": void 0 } }, y, T),
                  children: s(F, {
                    background: {
                      alt: ``,
                      fit: `fill`,
                      intrinsicHeight: 941,
                      intrinsicWidth: 1672,
                      loading: S((u?.y || 0) + 0),
                      pixelHeight: 941,
                      pixelWidth: 1672,
                      sizes: `max(${u?.width || `100vw`}, 1px)`,
                      ...Ct(_),
                    },
                    className: `framer-1twzxn9`,
                    layoutDependency: k,
                    layoutId: `P2GV57Fs0`,
                    style: { scale: 1 },
                    variants: { "BNY3jiJNl-hover": { scale: 1.1 } },
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-CpgFX.framer-1jkzk7u, .framer-CpgFX .framer-1jkzk7u { display: block; }`,
          `.framer-CpgFX.framer-1oelqku { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 294px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 595px; }`,
          `.framer-CpgFX .framer-1twzxn9 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        ],
        `framer-CpgFX`
      )),
      (q.displayName = `image 3`),
      (q.defaultProps = { height: 294, width: 595 }),
      C(q, {
        Ml1DOFY29: {
          __defaultAssetReference: `data:framer/asset-reference,v0nZG0qkGSWJlhfNRUosoRhkpac.png?originalFilename=Neon+Green+Backlit+Guardian.png&width=1672&height=941`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,v0nZG0qkGSWJlhfNRUosoRhkpac.png?originalFilename=Neon+Green+Backlit+Guardian.png&width=1672&height=941`,
          },
          title: `Image`,
          type: D.ResponsiveImage,
        },
      }),
      L(q, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
function kt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  J,
  zt = e(() => {
    (l(),
      w(),
      m(),
      u(),
      (At = { EED6vlH6P: { hover: !0 } }),
      (jt = `framer-pCCSn`),
      (Mt = { EED6vlH6P: `framer-v-esy4df` }),
      (Nt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Pt = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Ft = ({ value: e, children: n }) => {
        let r = t(p),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(p.Provider, { value: o, children: n });
      }),
      (It = d.create(r)),
      (Lt = ({ height: e, id: t, image: n, width: r, ...i }) => ({
        ...i,
        J9ciUDsNm: n ??
          i.J9ciUDsNm ?? {
            alt: ``,
            pixelHeight: 941,
            pixelWidth: 1672,
            src: `../../assets/images/qgwJ2DcuV4nU2GZmnws4wtxbYU.png?width=1672&height=941`,
            srcSet: `../../assets/images/qgwJ2DcuV4nU2GZmnws4wtxbYU.png 512w,../../assets/images/qgwJ2DcuV4nU2GZmnws4wtxbYU.png?scale-down-to=1024&width=1672&height=941 1024w,../../assets/images/qgwJ2DcuV4nU2GZmnws4wtxbYU.png?width=1672&height=941 1672w`,
          },
      })),
      (Rt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = I(
        c(function (e, t) {
          let r = i(null),
            a = t ?? r,
            o = n(),
            { activeLocale: c, setLocale: l } = A(),
            u = N(),
            { style: p, className: m, layoutId: h, variant: g, J9ciUDsNm: _, ...v } = Lt(e),
            {
              baseVariant: y,
              classNames: x,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: D,
              setGestureState: ee,
              setVariant: te,
              variants: O,
            } = E({
              defaultVariant: `EED6vlH6P`,
              enabledGestures: At,
              ref: a,
              variant: g,
              variantClassNames: Mt,
            }),
            k = Rt(e, O),
            j = b(jt);
          return s(f, {
            id: h ?? o,
            children: s(It, {
              animate: O,
              initial: !1,
              children: s(Ft, {
                value: Nt,
                children: s(d.div, {
                  ...v,
                  ...w,
                  className: b(j, `framer-esy4df`, m, x),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: k,
                  layoutId: `EED6vlH6P`,
                  ref: a,
                  style: { ...p },
                  ...kt({ "EED6vlH6P-hover": { "data-framer-name": void 0 } }, y, T),
                  children: s(F, {
                    background: {
                      alt: ``,
                      fit: `fill`,
                      intrinsicHeight: 941,
                      intrinsicWidth: 1672,
                      loading: S((u?.y || 0) + 0),
                      pixelHeight: 941,
                      pixelWidth: 1672,
                      sizes: `max(${u?.width || `100vw`}, 1px)`,
                      ...Pt(_),
                    },
                    className: `framer-14oe5tu`,
                    layoutDependency: k,
                    layoutId: `N8_TQ2BMN`,
                    style: { scale: 1 },
                    variants: { "EED6vlH6P-hover": { scale: 1.1 } },
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-pCCSn.framer-12p63ev, .framer-pCCSn .framer-12p63ev { display: block; }`,
          `.framer-pCCSn.framer-esy4df { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 193px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 595px; }`,
          `.framer-pCCSn .framer-14oe5tu { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        ],
        `framer-pCCSn`
      )),
      (J.displayName = `image 4`),
      (J.defaultProps = { height: 193, width: 595 }),
      C(J, {
        J9ciUDsNm: {
          __defaultAssetReference: `data:framer/asset-reference,qgwJ2DcuV4nU2GZmnws4wtxbYU.png?originalFilename=30d62c2f-dedf-4211-9c61-81b639e9ee28.png&width=1672&height=941`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,qgwJ2DcuV4nU2GZmnws4wtxbYU.png?originalFilename=30d62c2f-dedf-4211-9c61-81b639e9ee28.png&width=1672&height=941`,
          },
          title: `Image`,
          type: D.ResponsiveImage,
        },
      }),
      L(J, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
function Bt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Y,
  Xt = e(() => {
    (l(),
      w(),
      m(),
      u(),
      (Vt = { nfHw8EJwY: { hover: !0 } }),
      (Ht = `framer-cLIQz`),
      (Ut = { nfHw8EJwY: `framer-v-f2mo3m` }),
      (Wt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Gt = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Kt = ({ value: e, children: n }) => {
        let r = t(p),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(p.Provider, { value: o, children: n });
      }),
      (qt = d.create(r)),
      (Jt = ({ height: e, id: t, image: n, width: r, ...i }) => ({
        ...i,
        cU99PfRBg: n ??
          i.cU99PfRBg ?? {
            alt: ``,
            pixelHeight: 507,
            pixelWidth: 908,
            src: `../../assets/images/WGWIFcMZDOYBZMLU7WBXnNxrDJQ.png?width=908&height=507`,
            srcSet: `../../assets/images/WGWIFcMZDOYBZMLU7WBXnNxrDJQ.png 512w,../../assets/images/WGWIFcMZDOYBZMLU7WBXnNxrDJQ.png?width=908&height=507 908w`,
          },
      })),
      (Yt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Y = I(
        c(function (e, t) {
          let r = i(null),
            a = t ?? r,
            o = n(),
            { activeLocale: c, setLocale: l } = A(),
            u = N(),
            { style: p, className: m, layoutId: h, variant: g, cU99PfRBg: _, ...v } = Jt(e),
            {
              baseVariant: y,
              classNames: x,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: D,
              setGestureState: ee,
              setVariant: te,
              variants: O,
            } = E({
              defaultVariant: `nfHw8EJwY`,
              enabledGestures: Vt,
              ref: a,
              variant: g,
              variantClassNames: Ut,
            }),
            k = Yt(e, O),
            j = b(Ht);
          return s(f, {
            id: h ?? o,
            children: s(qt, {
              animate: O,
              initial: !1,
              children: s(Kt, {
                value: Wt,
                children: s(d.div, {
                  ...v,
                  ...w,
                  className: b(j, `framer-f2mo3m`, m, x),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: k,
                  layoutId: `nfHw8EJwY`,
                  ref: a,
                  style: { ...p },
                  ...Bt({ "nfHw8EJwY-hover": { "data-framer-name": void 0 } }, y, T),
                  children: s(F, {
                    background: {
                      alt: ``,
                      fit: `fill`,
                      intrinsicHeight: 507,
                      intrinsicWidth: 908,
                      loading: S((u?.y || 0) + 0),
                      pixelHeight: 507,
                      pixelWidth: 908,
                      sizes: `max(${u?.width || `100vw`}, 1px)`,
                      ...Gt(_),
                    },
                    className: `framer-19obiyz`,
                    layoutDependency: k,
                    layoutId: `cGdNxmoxi`,
                    style: { scale: 1 },
                    variants: { "nfHw8EJwY-hover": { scale: 1.1 } },
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-cLIQz.framer-1oe2l3i, .framer-cLIQz .framer-1oe2l3i { display: block; }`,
          `.framer-cLIQz.framer-f2mo3m { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 193px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 291px; }`,
          `.framer-cLIQz .framer-19obiyz { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        ],
        `framer-cLIQz`
      )),
      (Y.displayName = `image 2`),
      (Y.defaultProps = { height: 193, width: 291 }),
      C(Y, {
        cU99PfRBg: {
          __defaultAssetReference: `data:framer/asset-reference,WGWIFcMZDOYBZMLU7WBXnNxrDJQ.png?originalFilename=Night+2.png&width=908&height=507`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,WGWIFcMZDOYBZMLU7WBXnNxrDJQ.png?originalFilename=Night+2.png&width=908&height=507`,
          },
          title: `Image`,
          type: D.ResponsiveImage,
        },
      }),
      L(Y, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }),
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  X,
  hn,
  gn,
  _n,
  vn,
  Z,
  Q,
  yn,
  bn,
  xn,
  $,
  Sn;
e(() => {
  (l(),
    w(),
    m(),
    u(),
    z(),
    le(),
    Ee(),
    de(),
    ot(),
    fe(),
    Me(),
    ye(),
    Ie(),
    _t(),
    Ot(),
    Ue(),
    zt(),
    Xt(),
    oe(),
    Be(),
    Ce(),
    be(),
    me(),
    Ae(),
    Ne(),
    We(),
    Ye(),
    (Zt = v(ce)),
    (Qt = v(H)),
    ($t = v(V)),
    (en = v(se)),
    (tn = te(F)),
    (nn = v(G)),
    (rn = v(J)),
    (an = v(K)),
    (on = v(Y)),
    (sn = v(q)),
    (cn = v(W)),
    (ln = _(d.div)),
    (un = v(U)),
    (dn = v(ke)),
    (fn = v(De)),
    (pn = v(Te)),
    (mn = {
      KeNF_lLOB: `(min-width: 810px) and (max-width: 1199.98px)`,
      nfiXJgn6a: `(max-width: 809.98px)`,
      prmkrRqnq: `(min-width: 1200px)`,
    }),
    (X = () => typeof document < `u`),
    (hn = []),
    (gn = `framer-bmRBX`),
    (_n = {
      KeNF_lLOB: `framer-v-19sl7kg`,
      nfiXJgn6a: `framer-v-1f7dpg2`,
      prmkrRqnq: `framer-v-1qi807`,
    }),
    (vn = (e, t, n) => (e && t ? `position` : n)),
    (Z = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (Q = (e, t) => {
      if (!(!e || typeof e != `object`)) return { ...e, alt: t };
    }),
    (yn = { Desktop: `prmkrRqnq`, Phone: `nfiXJgn6a`, Tablet: `KeNF_lLOB` }),
    (bn = ({ value: e }) =>
      re()
        ? null
        : s(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (xn = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: yn[r.variant] ?? r.variant ?? `prmkrRqnq`,
    })),
    ($ = I(
      c(function (e, c) {
        let l = i(null),
          u = c ?? l,
          m = n(),
          { activeLocale: h, setLocale: _ } = A(),
          v = N(),
          { style: y, className: x, layoutId: C, variant: w, ...E } = xn(e);
        j(a(() => Je({}, h), [h]));
        let [D, te] = k(w, mn, !1),
          re = b(gn, ve, xe, qe, ge, ze, Re, Oe),
          I = t(O)?.isLayoutTemplate,
          L = !!t(p)?.transition?.layout,
          z = vn(I, L);
        ne();
        let oe = ie(`IJIcBPq5E`),
          le = i(null),
          B = () => !X() || D !== `KeNF_lLOB`,
          ue = () => !X() || D !== `nfiXJgn6a`;
        return (
          ae({}),
          s(O.Provider, {
            value: {
              activeVariantId: D,
              humanReadableVariantMap: yn,
              primaryVariantId: `prmkrRqnq`,
              variantClassNames: _n,
            },
            children: o(f, {
              id: C ?? m,
              children: [
                s(bn, {
                  value: `html body { background: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)); }`,
                }),
                o(d.div, {
                  ...E,
                  className: b(re, `framer-1qi807`, x),
                  ref: u,
                  style: { ...y },
                  children: [
                    s(d.div, {
                      className: `framer-wau1la`,
                      layout: z,
                      children: s(P, {
                        children: s(M, {
                          className: `framer-16yzc29-container`,
                          isAuthoredByUser: !0,
                          nodeId: `ptgHinOyb`,
                          scopeId: `Sw_C0KiiC`,
                          children: s(T, {
                            breakpoint: D,
                            overrides: {
                              nfiXJgn6a: {
                                mobilePlacement: `top-left`,
                                offset: 0,
                                offsetX: 15,
                                offsetY: 1,
                                placement: `top-left`,
                                scale: 0.6,
                                showTime: !1,
                                style: { width: `100%` },
                              },
                            },
                            children: s(ce, {
                              accentColor: `rgb(154, 255, 71)`,
                              autoDetectDuration: !0,
                              backgroundColor: `rgb(10, 10, 10)`,
                              borderColor: `rgb(36, 32, 36)`,
                              fontFamily: `'JetBrains Mono', 'Courier New', monospace`,
                              height: `100%`,
                              hoverLabel: `MUTE SOUND`,
                              hoverMutedLabel: `UNMUTE SOUND`,
                              id: `ptgHinOyb`,
                              label: `SOUND ON`,
                              layoutId: `ptgHinOyb`,
                              mobilePlacement: `bottom-right`,
                              mutedColor: `rgb(119, 119, 119)`,
                              mutedLabel: `SOUND OFF`,
                              offset: 10,
                              offsetX: 0,
                              offsetY: 0,
                              placement: `top-right`,
                              scale: 1,
                              showTime: !0,
                              startMuted: !1,
                              targetSelector: ``,
                              textColor: `rgb(242, 241, 237)`,
                              time: `02:48`,
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                    s(P, {
                      height: 63,
                      width: `100vw`,
                      y: 0,
                      children: s(M, {
                        className: `framer-v9vm66-container`,
                        layout: z,
                        layoutScroll: !0,
                        nodeId: `ojEGuC8B9`,
                        scopeId: `Sw_C0KiiC`,
                        children: s(T, {
                          breakpoint: D,
                          overrides: {
                            KeNF_lLOB: { variant: Z(`NyH6mbgjz`) },
                            nfiXJgn6a: { variant: Z(`yI3Dd7Yac`) },
                          },
                          children: s(H, {
                            Bkfx7rK1b: `zj1EY419S`,
                            height: `100%`,
                            IAf6xJOPf: `aG2J3r7lF`,
                            id: `ojEGuC8B9`,
                            layoutId: `ojEGuC8B9`,
                            lTK2rxs3_: `aG2J3r7lF`,
                            n8Z1OXILl: `aG2J3r7lF`,
                            style: { width: `100%` },
                            variant: Z(`A0boZPS2f`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    o(tn, {
                      __framer__adjustPosition: !1,
                      __framer__offset: 0,
                      __framer__parallaxTransformEnabled: !0,
                      __framer__speed: 110,
                      __perspectiveFX: !1,
                      __targetOpacity: 1,
                      background: {
                        alt: ``,
                        fit: `fill`,
                        intrinsicHeight: 1080,
                        intrinsicWidth: 1920,
                        loading: S((v?.y || 0) + 0 + 200),
                        pixelHeight: 1080,
                        pixelWidth: 1920,
                        sizes: v?.width || `100vw`,
                        src: `../../assets/images/57ymshLO87FGSnVXCW9inwwbkk.jpg`,
                        srcSet: `../../assets/images/57ymshLO87FGSnVXCW9inwwbkk.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/57ymshLO87FGSnVXCW9inwwbkk.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/57ymshLO87FGSnVXCW9inwwbkk.jpg 1920w`,
                      },
                      className: `framer-1ex574v`,
                      "data-framer-name": `hero`,
                      layout: z,
                      children: [
                        o(`div`, {
                          className: `framer-1b4ibo9`,
                          children: [
                            o(`div`, {
                              className: `framer-12gixys`,
                              children: [
                                s(R, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`h1`, {
                                      className: `framer-styles-preset-r95tpu`,
                                      "data-styles-preset": `niQiXe9r3`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      },
                                      children: `VISUAL ARCHIVE`,
                                    }),
                                  }),
                                  className: `framer-yyep9e`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(R, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(`h1`, {
                                      className: `framer-styles-preset-14kbhic`,
                                      "data-styles-preset": `JSJpXdoFj`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      },
                                      children: `GALLERY`,
                                    }),
                                  }),
                                  className: `framer-h4iv72`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(R, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: o(`h1`, {
                                      className: `framer-styles-preset-lppzup`,
                                      "data-styles-preset": `qy15fbGJW`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      },
                                      children: [
                                        `NIGHTS IN `,
                                        s(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                          },
                                          children: `MOTION.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-1etg3ex`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            o(`div`, {
                              className: `framer-jstmtj`,
                              children: [
                                s(R, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: o(`h1`, {
                                      className: `framer-styles-preset-1jbvytf`,
                                      "data-styles-preset": `fKPd4S2BO`,
                                      dir: `auto`,
                                      children: [
                                        s(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                                          },
                                          children: `A COLLECTION OF MOMENTS,`,
                                        }),
                                        s(`br`, {}),
                                        s(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                                          },
                                          children: `FACES, LIGHTS AND SOUNDS`,
                                        }),
                                        s(`br`, {}),
                                        s(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-e154efe7-5b2d-4626-bfa8-f9dc768d3d69, rgba(255, 255, 255, 0.5))`,
                                          },
                                          children: `FROM THE NOCTRA NIGHTS.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-m1bru7`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(ee, {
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
                                    s(P, {
                                      height: 38,
                                      y: (v?.y || 0) + 0 + 200 + 200 + 0 + 21 + 188.2 + 0 + 23.2,
                                      children: s(M, {
                                        className: `framer-1n2lvqg-container`,
                                        nodeId: `Jr9ejJGg3`,
                                        scopeId: `Sw_C0KiiC`,
                                        children: s(T, {
                                          breakpoint: D,
                                          overrides: {
                                            KeNF_lLOB: { O8e41ewhb: e[1] },
                                            nfiXJgn6a: { O8e41ewhb: e[2] },
                                          },
                                          children: s(V, {
                                            dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                            EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                            GooMqzmQk: `EXPLORE THE NIGHT `,
                                            height: `100%`,
                                            id: `Jr9ejJGg3`,
                                            IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                            JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                            k92ig3Lpv: `rgb(0, 0, 0)`,
                                            layoutId: `Jr9ejJGg3`,
                                            O8e41ewhb: e[0],
                                            oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                            QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                            UTJvmsfmN: we,
                                            variant: Z(`KJjIfO06R`),
                                            width: `100%`,
                                            wu313NMLQ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                            Xu_xOEbgX: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                            zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          }),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        s(`div`, {
                          className: `framer-s7fubk`,
                          children: s(P, {
                            children: s(T, {
                              breakpoint: D,
                              overrides: { nfiXJgn6a: { style: { scale: 0.9 } } },
                              children: s(M, {
                                className: `framer-zm36t2-container`,
                                isAuthoredByUser: !0,
                                isModuleExternal: !0,
                                nodeId: `M37PEW8Zr`,
                                rendersWithMotion: !0,
                                scopeId: `Sw_C0KiiC`,
                                children: s(se, {
                                  amplitude: 75,
                                  autoPlay: !0,
                                  background: `rgba(0, 0, 0, 0)`,
                                  barColor: `rgb(255, 42, 42)`,
                                  barGap: 5,
                                  barRadius: 11,
                                  barWidth: 6,
                                  borderRadius: 8,
                                  controlsGap: 28,
                                  enableEditorAudio: !1,
                                  fadeDuration: 2100,
                                  fadeOnScroll: !0,
                                  frequency: 8.5,
                                  glowColor: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                  glowIntensity: 1,
                                  height: `100%`,
                                  heightIntensity: 140,
                                  id: `M37PEW8Zr`,
                                  layerCount: 3,
                                  layoutId: `M37PEW8Zr`,
                                  loop: !0,
                                  manualMute: !1,
                                  media: `../../assets/misc/o4g3FXYuiUJIG0e5Lhik1jhMbVs.mp3`,
                                  numberOfBars: 51,
                                  reactivity: 2.5,
                                  showControls: !0,
                                  speed: 2.7,
                                  strokeWidth: 6,
                                  version: `wave`,
                                  volume: 0.35,
                                  waveColor: `rgb(84, 138, 40)`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                        }),
                      ],
                    }),
                    o(d.div, {
                      className: `framer-1nt9fla`,
                      "data-framer-name": `Gallery`,
                      layout: z,
                      children: [
                        o(`div`, {
                          className: `framer-14t7ecp`,
                          children: [
                            o(`div`, {
                              className: `framer-1uvrhiv`,
                              children: [
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    nfiXJgn6a: {
                                      height: 438,
                                      width: `max((${v?.width || `100vw`} - 10px) / 2, 1px)`,
                                      y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 0 + 0,
                                    },
                                  },
                                  children: s(P, {
                                    height: 594,
                                    width: `max((max((${v?.width || `100vw`} - 10px) / 2, 1px) - 10px) / 2, 1px)`,
                                    y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 0,
                                    children: s(M, {
                                      className: `framer-16xnjzj-container`,
                                      nodeId: `upBere8sU`,
                                      scopeId: `Sw_C0KiiC`,
                                      children: s(G, {
                                        height: `100%`,
                                        id: `upBere8sU`,
                                        layoutId: `upBere8sU`,
                                        style: { height: `100%`, width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    nfiXJgn6a: {
                                      height: 438,
                                      width: `max((${v?.width || `100vw`} - 10px) / 2, 1px)`,
                                      y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 0 + 0,
                                    },
                                  },
                                  children: s(P, {
                                    height: 594,
                                    width: `max((max((${v?.width || `100vw`} - 10px) / 2, 1px) - 10px) / 2, 1px)`,
                                    y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 0,
                                    children: s(M, {
                                      className: `framer-1l58ot6-container`,
                                      nodeId: `FS8CB7bwn`,
                                      scopeId: `Sw_C0KiiC`,
                                      children: s(G, {
                                        DsVmiFoV3: Q(
                                          {
                                            pixelHeight: 2470,
                                            pixelWidth: 1696,
                                            src: `../../assets/images/iiaSmtFBd5v6TgOxvOiyzlEMzM.jpg?width=1696&height=2470`,
                                            srcSet: `../../assets/images/iiaSmtFBd5v6TgOxvOiyzlEMzM.jpg 703w,../../assets/images/iiaSmtFBd5v6TgOxvOiyzlEMzM.jpg?scale-down-to=2048&width=1696&height=2470 1406w,../../assets/images/iiaSmtFBd5v6TgOxvOiyzlEMzM.jpg?width=1696&height=2470 1696w`,
                                          },
                                          ``
                                        ),
                                        height: `100%`,
                                        id: `FS8CB7bwn`,
                                        layoutId: `FS8CB7bwn`,
                                        style: { height: `100%`, width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            s(T, {
                              breakpoint: D,
                              overrides: {
                                nfiXJgn6a: {
                                  width: v?.width || `100vw`,
                                  y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 448,
                                },
                              },
                              children: s(P, {
                                height: 193,
                                width: `max((${v?.width || `100vw`} - 10px) / 2, 1px)`,
                                y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 604,
                                children: s(M, {
                                  className: `framer-1xboe7v-container`,
                                  nodeId: `biPZr8mdq`,
                                  scopeId: `Sw_C0KiiC`,
                                  children: s(J, {
                                    height: `100%`,
                                    id: `biPZr8mdq`,
                                    J9ciUDsNm: Q(
                                      {
                                        pixelHeight: 622,
                                        pixelWidth: 1114,
                                        positionX: `50%`,
                                        positionY: `50%`,
                                        src: `../../assets/images/5bSzIWmuswHbVj8gc3424Grgkk.png?width=1114&height=622`,
                                        srcSet: `../../assets/images/5bSzIWmuswHbVj8gc3424Grgkk.png?scale-down-to=512&width=1114&height=622 512w,../../assets/images/5bSzIWmuswHbVj8gc3424Grgkk.png 1024w,../../assets/images/5bSzIWmuswHbVj8gc3424Grgkk.png?width=1114&height=622 1114w`,
                                      },
                                      ``
                                    ),
                                    layoutId: `biPZr8mdq`,
                                    style: { height: `100%`, width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            o(`div`, {
                              className: `framer-1u9iup1`,
                              children: [
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    nfiXJgn6a: {
                                      width: `max((${v?.width || `100vw`} - 10px) / 2, 1px)`,
                                      y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 651 + 0,
                                    },
                                  },
                                  children: s(P, {
                                    height: 193,
                                    width: `max((max((${v?.width || `100vw`} - 10px) / 2, 1px) - 10px) / 2, 1px)`,
                                    y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 807 + 0,
                                    children: s(M, {
                                      className: `framer-1fd9p1o-container`,
                                      nodeId: `Rpr896Uy5`,
                                      scopeId: `Sw_C0KiiC`,
                                      children: s(K, {
                                        height: `100%`,
                                        id: `Rpr896Uy5`,
                                        layoutId: `Rpr896Uy5`,
                                        style: { height: `100%`, width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    nfiXJgn6a: {
                                      width: `max((${v?.width || `100vw`} - 10px) / 2, 1px)`,
                                      y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 651 + 0,
                                    },
                                  },
                                  children: s(P, {
                                    height: 193,
                                    width: `max((max((${v?.width || `100vw`} - 10px) / 2, 1px) - 10px) / 2, 1px)`,
                                    y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 807 + 0,
                                    children: s(M, {
                                      className: `framer-77jd2v-container`,
                                      nodeId: `EAi1wU3yY`,
                                      scopeId: `Sw_C0KiiC`,
                                      children: s(K, {
                                        F6FCXw7Si: Q(
                                          {
                                            pixelHeight: 941,
                                            pixelWidth: 1672,
                                            src: `../../assets/images/7jDQ9QO18F3RnPYjUf7GWoehsw.png?width=1672&height=941`,
                                            srcSet: `../../assets/images/7jDQ9QO18F3RnPYjUf7GWoehsw.png 512w,../../assets/images/7jDQ9QO18F3RnPYjUf7GWoehsw.png?scale-down-to=1024&width=1672&height=941 1024w,../../assets/images/7jDQ9QO18F3RnPYjUf7GWoehsw.png?width=1672&height=941 1672w`,
                                          },
                                          ``
                                        ),
                                        height: `100%`,
                                        id: `EAi1wU3yY`,
                                        layoutId: `EAi1wU3yY`,
                                        style: { height: `100%`, width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        o(`div`, {
                          className: `framer-i4q0sw`,
                          children: [
                            o(`div`, {
                              className: `framer-13vu7u6`,
                              children: [
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    nfiXJgn6a: {
                                      width: `max((${v?.width || `100vw`} - 13px) / 2, 1px)`,
                                      y: (v?.y || 0) + 0 + 1200 + 0 + 854 + 0 + 0 + 0,
                                    },
                                  },
                                  children: s(P, {
                                    height: 193,
                                    width: `max((max((${v?.width || `100vw`} - 10px) / 2, 1px) - 13px) / 2, 1px)`,
                                    y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 0,
                                    children: s(M, {
                                      className: `framer-1i8dlyn-container`,
                                      nodeId: `IV51Wes70`,
                                      scopeId: `Sw_C0KiiC`,
                                      children: s(Y, {
                                        height: `100%`,
                                        id: `IV51Wes70`,
                                        layoutId: `IV51Wes70`,
                                        style: { height: `100%`, width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    nfiXJgn6a: {
                                      width: `max((${v?.width || `100vw`} - 13px) / 2, 1px)`,
                                      y: (v?.y || 0) + 0 + 1200 + 0 + 854 + 0 + 0 + 0,
                                    },
                                  },
                                  children: s(P, {
                                    height: 193,
                                    width: `max((max((${v?.width || `100vw`} - 10px) / 2, 1px) - 13px) / 2, 1px)`,
                                    y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 0 + 0,
                                    children: s(M, {
                                      className: `framer-1wkh4b3-container`,
                                      nodeId: `hA2EkTCkJ`,
                                      scopeId: `Sw_C0KiiC`,
                                      children: s(Y, {
                                        cU99PfRBg: Q(
                                          {
                                            pixelHeight: 941,
                                            pixelWidth: 1672,
                                            src: `../../assets/images/qgwJ2DcuV4nU2GZmnws4wtxbYU.png?width=1672&height=941`,
                                            srcSet: `../../assets/images/qgwJ2DcuV4nU2GZmnws4wtxbYU.png 512w,../../assets/images/qgwJ2DcuV4nU2GZmnws4wtxbYU.png?scale-down-to=1024&width=1672&height=941 1024w,../../assets/images/qgwJ2DcuV4nU2GZmnws4wtxbYU.png?width=1672&height=941 1672w`,
                                          },
                                          ``
                                        ),
                                        height: `100%`,
                                        id: `hA2EkTCkJ`,
                                        layoutId: `hA2EkTCkJ`,
                                        style: { height: `100%`, width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            s(T, {
                              breakpoint: D,
                              overrides: {
                                nfiXJgn6a: {
                                  height: 294,
                                  width: v?.width || `100vw`,
                                  y: (v?.y || 0) + 0 + 1200 + 0 + 854 + 0 + 203,
                                },
                              },
                              children: s(P, {
                                height: 393.5,
                                width: `max((${v?.width || `100vw`} - 10px) / 2, 1px)`,
                                y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 203,
                                children: s(M, {
                                  className: `framer-hi4slp-container`,
                                  nodeId: `nXcMd1TVS`,
                                  scopeId: `Sw_C0KiiC`,
                                  children: s(T, {
                                    breakpoint: D,
                                    overrides: {
                                      nfiXJgn6a: {
                                        Ml1DOFY29: Q(
                                          {
                                            pixelHeight: 941,
                                            pixelWidth: 1672,
                                            positionX: `29.4%`,
                                            positionY: `10.8%`,
                                            src: `../../assets/images/v0nZG0qkGSWJlhfNRUosoRhkpac.png?width=1672&height=941`,
                                            srcSet: `../../assets/images/v0nZG0qkGSWJlhfNRUosoRhkpac.png?scale-down-to=512&width=1672&height=941 512w,../../assets/images/v0nZG0qkGSWJlhfNRUosoRhkpac.png 1024w,../../assets/images/v0nZG0qkGSWJlhfNRUosoRhkpac.png?width=1672&height=941 1672w`,
                                          },
                                          ``
                                        ),
                                        style: { width: `100%` },
                                      },
                                    },
                                    children: s(q, {
                                      height: `100%`,
                                      id: `nXcMd1TVS`,
                                      layoutId: `nXcMd1TVS`,
                                      style: { height: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            }),
                            s(T, {
                              breakpoint: D,
                              overrides: {
                                nfiXJgn6a: {
                                  height: 294,
                                  width: v?.width || `100vw`,
                                  y: (v?.y || 0) + 0 + 1200 + 0 + 854 + 0 + 507,
                                },
                              },
                              children: s(P, {
                                height: 393.5,
                                width: `max((${v?.width || `100vw`} - 10px) / 2, 1px)`,
                                y: (v?.y || 0) + 0 + 1200 + 0 + 0 + 606.5,
                                children: s(M, {
                                  className: `framer-zqd2nm-container`,
                                  nodeId: `nLvutvhwN`,
                                  scopeId: `Sw_C0KiiC`,
                                  children: s(T, {
                                    breakpoint: D,
                                    overrides: {
                                      nfiXJgn6a: {
                                        Ml1DOFY29: Q(
                                          {
                                            pixelHeight: 941,
                                            pixelWidth: 1672,
                                            positionX: `47.7%`,
                                            positionY: `10.8%`,
                                            src: `../../assets/images/RL3qR4o4kVpaZXNjWIqfugMaFns.png?width=1672&height=941`,
                                            srcSet: `../../assets/images/RL3qR4o4kVpaZXNjWIqfugMaFns.png?scale-down-to=512&width=1672&height=941 512w,../../assets/images/RL3qR4o4kVpaZXNjWIqfugMaFns.png 1024w,../../assets/images/RL3qR4o4kVpaZXNjWIqfugMaFns.png?width=1672&height=941 1672w`,
                                          },
                                          ``
                                        ),
                                        style: { width: `100%` },
                                      },
                                    },
                                    children: s(q, {
                                      height: `100%`,
                                      id: `nLvutvhwN`,
                                      layoutId: `nLvutvhwN`,
                                      Ml1DOFY29: Q(
                                        {
                                          pixelHeight: 941,
                                          pixelWidth: 1672,
                                          src: `../../assets/images/RL3qR4o4kVpaZXNjWIqfugMaFns.png?width=1672&height=941`,
                                          srcSet: `../../assets/images/RL3qR4o4kVpaZXNjWIqfugMaFns.png?scale-down-to=512&width=1672&height=941 512w,../../assets/images/RL3qR4o4kVpaZXNjWIqfugMaFns.png 1024w,../../assets/images/RL3qR4o4kVpaZXNjWIqfugMaFns.png?width=1672&height=941 1672w`,
                                        },
                                        ``
                                      ),
                                      style: { height: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    o(d.div, {
                      className: `framer-1pyo9o2`,
                      "data-framer-name": `Visual Archive`,
                      id: oe,
                      layout: z,
                      ref: le,
                      children: [
                        o(`div`, {
                          className: `framer-cxbhej`,
                          children: [
                            o(`div`, {
                              className: `framer-8rl7wg`,
                              children: [
                                s(R, {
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
                                  className: `framer-1li4mvh`,
                                  "data-framer-name": `VISUAL ARCHIVE`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(R, {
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
                                  className: `framer-1ufds8k`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            s(`div`, {
                              className: `framer-1jzspc`,
                              children: s(R, {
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
                                className: `framer-ysmuy1`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          ],
                        }),
                        s(T, {
                          breakpoint: D,
                          overrides: { nfiXJgn6a: { tickerEffectEnabled: void 0 } },
                          children: s(ln, {
                            className: `framer-zdtpd6`,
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
                            children: s(g, {
                              width: `calc((100% - var(--ticker-total-not-fr,0px) - (var(--ticker-gap,0px) * (var(--ticker-cms-total-children, var(--ticker-total-children,1)) - 1))) / (var(--ticker-total-fr,1) * var(--ticker-cms-total-children,1)) * 1)`,
                              children: s(T, {
                                breakpoint: D,
                                overrides: {
                                  nfiXJgn6a: { y: (v?.y || 0) + 0 + 2855 + 27 + 298 + 0 },
                                },
                                children: s(P, {
                                  height: 500,
                                  width: `max(${v?.width || `100vw`} - 54px, 1px)`,
                                  y: (v?.y || 0) + 0 + 2200 + 27 + 230 + 0,
                                  children: s(M, {
                                    className: `framer-mbno8q-container`,
                                    nodeId: `q7HTNHaMG`,
                                    scopeId: `Sw_C0KiiC`,
                                    children: s(T, {
                                      breakpoint: D,
                                      overrides: { nfiXJgn6a: { variant: Z(`CbVPYgZOT`) } },
                                      children: s(W, {
                                        height: `100%`,
                                        id: `q7HTNHaMG`,
                                        layoutId: `q7HTNHaMG`,
                                        style: { width: `100%` },
                                        variant: Z(`hciU6i8xX`),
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
                      className: `framer-upzi0x`,
                      "data-framer-name": `About`,
                      layout: z,
                      children: s(T, {
                        breakpoint: D,
                        overrides: {
                          nfiXJgn6a: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1536,
                              intrinsicWidth: 2752,
                              loading: S((v?.y || 0) + 0 + 3707 + 0 + 0),
                              pixelHeight: 1536,
                              pixelWidth: 2752,
                              sizes: v?.width || `100vw`,
                              src: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536`,
                              srcSet: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg 2048w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536 2752w`,
                            },
                          },
                        },
                        children: o(F, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 1536,
                            intrinsicWidth: 2752,
                            loading: S((v?.y || 0) + 0 + 2984 + 0 + 0),
                            pixelHeight: 1536,
                            pixelWidth: 2752,
                            sizes: v?.width || `100vw`,
                            src: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536`,
                            srcSet: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg 2048w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536 2752w`,
                          },
                          className: `framer-vd8mty`,
                          "data-framer-name": `BG Image`,
                          children: [
                            o(`div`, {
                              className: `framer-1vmk2xl`,
                              children: [
                                o(`div`, {
                                  className: `framer-1deu19e`,
                                  children: [
                                    o(`div`, {
                                      className: `framer-19c90it`,
                                      children: [
                                        s(R, {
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
                                          className: `framer-1yglnjt`,
                                          "data-framer-name": `The Nights`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        s(R, {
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
                                          className: `framer-1220cki`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    s(`div`, {
                                      className: `framer-xozfgt`,
                                      children: s(R, {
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
                                        className: `framer-1u5ibp`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                s(`div`, { className: `framer-k6fwn4` }),
                                s(`div`, {
                                  className: `framer-5qn4vf`,
                                  children: s(`div`, {
                                    className: `framer-h4zjds`,
                                    children: s(R, {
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
                                      className: `framer-nfyybq`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            s(`div`, { className: `framer-1k86bys` }),
                            o(`div`, {
                              className: `framer-wdmj5t`,
                              children: [
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    KeNF_lLOB: {
                                      width: `calc(${v?.width || `100vw`} - 86px)`,
                                      y: (v?.y || 0) + 0 + 2984 + 0 + 0 + 43 + 549 + 0 + 0,
                                    },
                                    nfiXJgn6a: {
                                      width: `calc(${v?.width || `100vw`} - 86px)`,
                                      y: (v?.y || 0) + 0 + 3707 + 0 + 0 + 0 + 694 + 0 + 0,
                                    },
                                  },
                                  children: s(P, {
                                    height: 192,
                                    width: `calc((${v?.width || `100vw`} - 86px) / 4)`,
                                    y: (v?.y || 0) + 0 + 2984 + 0 + 0 + 43 + 522 + 0,
                                    children: s(M, {
                                      className: `framer-1gvk2fg-container`,
                                      "data-framer-name": `NIGHTS CREATED`,
                                      name: `NIGHTS CREATED`,
                                      nodeId: `DRe0ntFMl`,
                                      scopeId: `Sw_C0KiiC`,
                                      children: s(U, {
                                        height: `100%`,
                                        id: `DRe0ntFMl`,
                                        layoutId: `DRe0ntFMl`,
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
                                B() && s(`div`, { className: `framer-1ujbqrj hidden-19sl7kg` }),
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    KeNF_lLOB: {
                                      width: `calc(${v?.width || `100vw`} - 86px)`,
                                      y: (v?.y || 0) + 0 + 2984 + 0 + 0 + 43 + 549 + 0 + 202,
                                    },
                                    nfiXJgn6a: {
                                      height: 175,
                                      width: `calc((${v?.width || `100vw`} - 86px) * 1.2237)`,
                                      y: (v?.y || 0) + 0 + 3707 + 0 + 0 + 0 + 694 + 0 + 193,
                                    },
                                  },
                                  children: s(P, {
                                    height: 192,
                                    width: `calc((${v?.width || `100vw`} - 86px) * 0.4)`,
                                    y: (v?.y || 0) + 0 + 2984 + 0 + 0 + 43 + 522 + 0,
                                    children: s(T, {
                                      breakpoint: D,
                                      overrides: { nfiXJgn6a: { style: { scale: 0.8 } } },
                                      children: s(M, {
                                        className: `framer-191kpg2-container`,
                                        "data-framer-name": `NIGHTS CREATED`,
                                        name: `NIGHTS CREATED`,
                                        nodeId: `x2bbNZp8y`,
                                        rendersWithMotion: !0,
                                        scopeId: `Sw_C0KiiC`,
                                        children: s(T, {
                                          breakpoint: D,
                                          overrides: { KeNF_lLOB: { style: { width: `100%` } } },
                                          children: s(U, {
                                            height: `100%`,
                                            id: `x2bbNZp8y`,
                                            layoutId: `x2bbNZp8y`,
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
                                B() && s(`div`, { className: `framer-y59g1h hidden-19sl7kg` }),
                                s(T, {
                                  breakpoint: D,
                                  overrides: {
                                    KeNF_lLOB: {
                                      width: `calc(${v?.width || `100vw`} - 86px)`,
                                      y: (v?.y || 0) + 0 + 2984 + 0 + 0 + 43 + 549 + 0 + 404,
                                    },
                                    nfiXJgn6a: {
                                      height: 175,
                                      width: `calc(${v?.width || `100vw`} - 86px)`,
                                      y: (v?.y || 0) + 0 + 3707 + 0 + 0 + 0 + 694 + 0 + 369,
                                    },
                                  },
                                  children: s(P, {
                                    height: 192,
                                    width: `calc((${v?.width || `100vw`} - 86px) / 4)`,
                                    y: (v?.y || 0) + 0 + 2984 + 0 + 0 + 43 + 522 + 0,
                                    children: s(M, {
                                      className: `framer-1vgem2-container`,
                                      "data-framer-name": `NIGHTS CREATED`,
                                      name: `NIGHTS CREATED`,
                                      nodeId: `saRpRinhd`,
                                      scopeId: `Sw_C0KiiC`,
                                      children: s(T, {
                                        breakpoint: D,
                                        overrides: { KeNF_lLOB: { style: { width: `100%` } } },
                                        children: s(U, {
                                          height: `100%`,
                                          id: `saRpRinhd`,
                                          layoutId: `saRpRinhd`,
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
                      className: `framer-11zs2g1`,
                      "data-framer-name": `THE BELIEF`,
                      layout: z,
                      children: s(T, {
                        breakpoint: D,
                        overrides: {
                          KeNF_lLOB: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1080,
                              intrinsicWidth: 1920,
                              loading: S((v?.y || 0) + 0 + 4215 + 0 + 0),
                              pixelHeight: 1080,
                              pixelWidth: 1920,
                              sizes: v?.width || `100vw`,
                              src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                              srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                            },
                          },
                          nfiXJgn6a: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1080,
                              intrinsicWidth: 1920,
                              loading: S((v?.y || 0) + 0 + 4945 + 0 + 0),
                              pixelHeight: 1080,
                              pixelWidth: 1920,
                              sizes: v?.width || `100vw`,
                              src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                              srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                            },
                          },
                        },
                        children: s(F, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 1080,
                            intrinsicWidth: 1920,
                            loading: S((v?.y || 0) + 0 + 3784 + 0 + 0),
                            pixelHeight: 1080,
                            pixelWidth: 1920,
                            sizes: v?.width || `100vw`,
                            src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                            srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                          },
                          className: `framer-p872ol`,
                          "data-framer-name": `BG Image`,
                          children: o(`div`, {
                            className: `framer-16yfqxx`,
                            children: [
                              s(R, {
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
                                className: `framer-cvek46`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              s(R, {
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
                                className: `framer-18fd0gd`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              o(`div`, {
                                className: `framer-x0ulcu`,
                                children: [
                                  s(ee, {
                                    links: [
                                      {
                                        href: {
                                          pathVariables: { j5B6EdFcY: `noctra-024` },
                                          unresolvedPathSlugs: {
                                            j5B6EdFcY: {
                                              collectionId: `FeHC8_bnS`,
                                              collectionItemId: `drn5GC1_3`,
                                            },
                                          },
                                          webPageId: `ij69FhW2v`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { j5B6EdFcY: `noctra-024` },
                                          unresolvedPathSlugs: {
                                            j5B6EdFcY: {
                                              collectionId: `FeHC8_bnS`,
                                              collectionItemId: `drn5GC1_3`,
                                            },
                                          },
                                          webPageId: `ij69FhW2v`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: {
                                          pathVariables: { j5B6EdFcY: `noctra-024` },
                                          unresolvedPathSlugs: {
                                            j5B6EdFcY: {
                                              collectionId: `FeHC8_bnS`,
                                              collectionItemId: `drn5GC1_3`,
                                            },
                                          },
                                          webPageId: `ij69FhW2v`,
                                        },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      s(T, {
                                        breakpoint: D,
                                        overrides: {
                                          KeNF_lLOB: {
                                            y:
                                              (v?.y || 0) +
                                              0 +
                                              4215 +
                                              0 +
                                              0 +
                                              43 +
                                              366 +
                                              0 +
                                              144 +
                                              0,
                                          },
                                          nfiXJgn6a: {
                                            y:
                                              (v?.y || 0) +
                                              0 +
                                              4945 +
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
                                        children: s(P, {
                                          height: 38,
                                          y:
                                            (v?.y || 0) + 0 + 3784 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                          children: s(M, {
                                            className: `framer-oiznz4-container`,
                                            nodeId: `LzgF4v6ou`,
                                            scopeId: `Sw_C0KiiC`,
                                            children: s(T, {
                                              breakpoint: D,
                                              overrides: {
                                                KeNF_lLOB: { O8e41ewhb: e[1] },
                                                nfiXJgn6a: { O8e41ewhb: e[2] },
                                              },
                                              children: s(V, {
                                                dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                                EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                                GooMqzmQk: `EXPLORE THE NIGHT `,
                                                height: `100%`,
                                                id: `LzgF4v6ou`,
                                                IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                k92ig3Lpv: `rgb(0, 0, 0)`,
                                                layoutId: `LzgF4v6ou`,
                                                O8e41ewhb: e[0],
                                                oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                                QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                UTJvmsfmN: we,
                                                variant: Z(`KJjIfO06R`),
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
                                  s(T, {
                                    breakpoint: D,
                                    overrides: {
                                      KeNF_lLOB: {
                                        y: (v?.y || 0) + 0 + 4215 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                      },
                                      nfiXJgn6a: {
                                        y:
                                          (v?.y || 0) +
                                          0 +
                                          4945 +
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
                                    children: s(P, {
                                      height: 38,
                                      y: (v?.y || 0) + 0 + 3784 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                      children: s(M, {
                                        className: `framer-s1w5lp-container`,
                                        nodeId: `lFL1NXJFt`,
                                        scopeId: `Sw_C0KiiC`,
                                        children: s(V, {
                                          dgroMrUvV: `var(--token-dfde1fa1-ea3b-4d6a-ade8-c6fb566d516e, rgba(255, 255, 255, 0.8))`,
                                          EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          GooMqzmQk: `GET TICKET`,
                                          height: `100%`,
                                          id: `lFL1NXJFt`,
                                          IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          k92ig3Lpv: `rgb(0, 0, 0)`,
                                          layoutId: `lFL1NXJFt`,
                                          O8e41ewhb: `https://www.framer.com/marketplace/templates/`,
                                          oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                          QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          UTJvmsfmN: we,
                                          variant: Z(`KJjIfO06R`),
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
                      className: `framer-1hrgwz1`,
                      "data-framer-name": `Footer`,
                      layout: z,
                      children: s(T, {
                        breakpoint: D,
                        overrides: {
                          KeNF_lLOB: { y: (v?.y || 0) + 0 + 5215 + 0 + 0 },
                          nfiXJgn6a: { height: 1602, y: (v?.y || 0) + 0 + 5945 + 0 + 0 },
                        },
                        children: s(P, {
                          height: 900,
                          width: v?.width || `100vw`,
                          y: (v?.y || 0) + 0 + 4784 + 0 + 0,
                          children: s(M, {
                            className: `framer-1bjvxla-container`,
                            nodeId: `DAt96coYc`,
                            scopeId: `Sw_C0KiiC`,
                            children: s(T, {
                              breakpoint: D,
                              overrides: {
                                KeNF_lLOB: { variant: Z(`VQ2BaCoG6`) },
                                nfiXJgn6a: { variant: Z(`cDSekUAIa`) },
                              },
                              children: s(ke, {
                                height: `100%`,
                                id: `DAt96coYc`,
                                layoutId: `DAt96coYc`,
                                style: { height: `100%`, width: `100%` },
                                variant: Z(`yoqoBKFza`),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                      }),
                    }),
                    s(P, {
                      children: s(M, {
                        className: `framer-x1akfk-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layout: z,
                        nodeId: `WGSlULuR4`,
                        scopeId: `Sw_C0KiiC`,
                        children: s(De, {
                          height: `100%`,
                          id: `WGSlULuR4`,
                          intensity: 20,
                          layoutId: `WGSlULuR4`,
                          width: `100%`,
                        }),
                      }),
                    }),
                    ue() &&
                      s(P, {
                        height: 44,
                        width: `242px`,
                        y: (v?.y || 0) + 2e4,
                        children: s(M, {
                          className: `framer-zkd1or-container hidden-1f7dpg2`,
                          layout: z,
                          nodeId: `PgjYkncc9`,
                          scopeId: `Sw_C0KiiC`,
                          children: s(Te, {
                            height: `100%`,
                            id: `PgjYkncc9`,
                            layoutId: `PgjYkncc9`,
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
        `.framer-bmRBX.framer-1jyw3pj, .framer-bmRBX .framer-1jyw3pj { display: block; }`,
        `.framer-bmRBX.framer-1qi807 { align-content: center; align-items: center; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-bmRBX .framer-wau1la, .framer-bmRBX .framer-xozfgt { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-bmRBX .framer-16yzc29-container { flex: none; height: auto; position: relative; width: auto; z-index: 9; }`,
        `.framer-bmRBX .framer-v9vm66-container { flex: none; height: auto; left: 50%; position: fixed; top: 0px; transform: translateX(-50%); width: 100%; z-index: 8; }`,
        `.framer-bmRBX .framer-1ex574v { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 68px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 200px 0px 0px 0px; position: sticky; top: 0px; width: 100%; will-change: var(--framer-will-change-filter-override, filter); z-index: 2; }`,
        `.framer-bmRBX .framer-1b4ibo9 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 21px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-12gixys { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-yyep9e, .framer-bmRBX .framer-h4iv72, .framer-bmRBX .framer-1etg3ex, .framer-bmRBX .framer-m1bru7, .framer-bmRBX .framer-1ufds8k, .framer-bmRBX .framer-ysmuy1, .framer-bmRBX .framer-1220cki, .framer-bmRBX .framer-1u5ibp, .framer-bmRBX .framer-nfyybq { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-bmRBX .framer-jstmtj { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 7px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-bmRBX .framer-1n2lvqg-container, .framer-bmRBX .framer-oiznz4-container, .framer-bmRBX .framer-s1w5lp-container, .framer-bmRBX .framer-x1akfk-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-bmRBX .framer-s7fubk { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 100px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-zm36t2-container { flex: none; height: auto; position: relative; width: auto; z-index: 1; }`,
        `.framer-bmRBX .framer-1nt9fla { align-content: flex-start; align-items: flex-start; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100vh; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 2; }`,
        `.framer-bmRBX .framer-14t7ecp, .framer-bmRBX .framer-i4q0sw { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-bmRBX .framer-1uvrhiv { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-16xnjzj-container, .framer-bmRBX .framer-1l58ot6-container, .framer-bmRBX .framer-1fd9p1o-container, .framer-bmRBX .framer-77jd2v-container { flex: 1 0 0px; height: 100%; position: relative; width: 1px; }`,
        `.framer-bmRBX .framer-1xboe7v-container { flex: none; height: 193px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-1u9iup1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 193px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-13vu7u6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 13px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-1i8dlyn-container, .framer-bmRBX .framer-1wkh4b3-container { flex: 1 0 0px; height: 193px; position: relative; width: 1px; }`,
        `.framer-bmRBX .framer-hi4slp-container, .framer-bmRBX .framer-zqd2nm-container, .framer-bmRBX .framer-1bjvxla-container { flex: 1 0 0px; height: 1px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-1pyo9o2 { align-content: flex-start; align-items: flex-start; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 27px; position: relative; width: 100%; z-index: 3; }`,
        `.framer-bmRBX .framer-cxbhej { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-8rl7wg, .framer-bmRBX .framer-19c90it { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-bmRBX .framer-1li4mvh, .framer-bmRBX .framer-1yglnjt, .framer-bmRBX .framer-cvek46 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 1; }`,
        `.framer-bmRBX .framer-1jzspc { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 0px 0px 90px; position: relative; width: min-content; }`,
        `.framer-bmRBX .framer-zdtpd6 { --ticker-gap: 21px; --ticker-total-children: 1; --ticker-total-fr: 1; align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 21px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-mbno8q-container { flex: 1 0 0px; height: auto; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-upzi0x { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 3; }`,
        `.framer-bmRBX .framer-vd8mty { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 800px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 43px; position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
        `.framer-bmRBX .framer-1vmk2xl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-1deu19e { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 11px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 35%; }`,
        `.framer-bmRBX .framer-k6fwn4 { align-content: center; align-items: center; background-color: #bbddff; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 547px; justify-content: center; opacity: 0; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 36%; }`,
        `.framer-bmRBX .framer-5qn4vf { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 11px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 22%; }`,
        `.framer-bmRBX .framer-h4zjds { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-bmRBX .framer-1k86bys { align-content: center; align-items: center; background-color: var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, #242424); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 2px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-wdmj5t { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 35px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-1gvk2fg-container { flex: none; height: auto; position: relative; width: 25%; }`,
        `.framer-bmRBX .framer-1ujbqrj, .framer-bmRBX .framer-y59g1h { align-content: center; align-items: center; background-color: var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, #242424); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 175px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 2px; }`,
        `.framer-bmRBX .framer-191kpg2-container { align-self: stretch; flex: none; height: auto; position: relative; width: 40%; }`,
        `.framer-bmRBX .framer-1vgem2-container { align-self: stretch; flex: none; height: auto; position: relative; width: 25%; }`,
        `.framer-bmRBX .framer-11zs2g1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 3; }`,
        `.framer-bmRBX .framer-p872ol { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 13px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 43px; position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
        `.framer-bmRBX .framer-16yfqxx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 553px; }`,
        `.framer-bmRBX .framer-18fd0gd { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; text-shadow: 2px 5px 5px #000000; white-space: pre; width: auto; }`,
        `.framer-bmRBX .framer-x0ulcu { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-bmRBX .framer-1hrgwz1 { align-content: center; align-items: center; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 90vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 5; }`,
        `.framer-bmRBX .framer-zkd1or-container { flex: none; height: 44px; position: absolute; right: 504px; top: 20000px; width: 242px; z-index: 10; }`,
        ...Se,
        ..._e,
        ...Ge,
        ...he,
        ...Fe,
        ...je,
        ...Ve,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-bmRBX.framer-1qi807 { width: 810px; } .framer-bmRBX .framer-vd8mty { gap: 0px; height: min-content; justify-content: center; } .framer-bmRBX .framer-wdmj5t { flex-direction: column; gap: 10px; } .framer-bmRBX .framer-1gvk2fg-container { width: 100%; } .framer-bmRBX .framer-191kpg2-container, .framer-bmRBX .framer-1vgem2-container { align-self: unset; width: 100%; }}`,
        `@media (max-width: 809.98px) { .framer-bmRBX.framer-1qi807 { width: 390px; } .framer-bmRBX .framer-16yzc29-container, .framer-bmRBX .framer-1gvk2fg-container, .framer-bmRBX .framer-16yfqxx { width: 100%; } .framer-bmRBX .framer-1nt9fla { flex-direction: column; height: min-content; } .framer-bmRBX .framer-14t7ecp, .framer-bmRBX .framer-i4q0sw { flex: none; height: min-content; width: 100%; } .framer-bmRBX .framer-1uvrhiv { flex: none; height: 438px; } .framer-bmRBX .framer-hi4slp-container, .framer-bmRBX .framer-zqd2nm-container { flex: none; height: auto; } .framer-bmRBX .framer-cxbhej { flex-direction: column; gap: 15px; padding: 13px 0px 13px 0px; } .framer-bmRBX .framer-1jzspc { padding: 0px; } .framer-bmRBX .framer-mbno8q-container { width: 1px; } .framer-bmRBX .framer-vd8mty { gap: 0px; height: min-content; justify-content: center; padding: 0px 43px 0px 43px; } .framer-bmRBX .framer-1vmk2xl { flex-direction: column; gap: 0px; height: 692px; } .framer-bmRBX .framer-1deu19e { height: 547px; width: 100%; } .framer-bmRBX .framer-k6fwn4 { height: 1px; width: 100%; } .framer-bmRBX .framer-5qn4vf { align-content: flex-start; align-items: flex-start; width: 100%; } .framer-bmRBX .framer-wdmj5t { flex-direction: column; gap: 0px; } .framer-bmRBX .framer-1ujbqrj { height: 1px; width: 12px; } .framer-bmRBX .framer-191kpg2-container { align-self: unset; height: 175px; width: 122%; } .framer-bmRBX .framer-y59g1h { height: 1px; } .framer-bmRBX .framer-1vgem2-container { align-self: unset; height: 175px; width: 100%; } .framer-bmRBX .framer-x0ulcu { flex-direction: column; } .framer-bmRBX .framer-1hrgwz1 { height: min-content; } .framer-bmRBX .framer-1bjvxla-container { flex: none; height: 1602px; }}`,
      ],
      `framer-bmRBX`
    )),
    ($.displayName = `Page`),
    ($.defaultProps = { height: 4704, width: 1200 }),
    L(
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
        ...Zt,
        ...Qt,
        ...$t,
        ...en,
        ...nn,
        ...rn,
        ...an,
        ...on,
        ...sn,
        ...cn,
        ...un,
        ...dn,
        ...fn,
        ...pn,
        ...y(pe),
        ...y(ue),
        ...y(Ke),
        ...y(B),
        ...y(Le),
        ...y(Pe),
        ...y(He),
      ],
      { supportsExplicitInterCodegen: !0 }
    ),
    ($.loader = {
      load: (e, t) =>
        x(
          [
            () => h(H, {}, t),
            () => h(V, {}, t),
            () => h(G, {}, t),
            () => h(J, {}, t),
            () => h(K, {}, t),
            () => h(Y, {}, t),
            () => h(q, {}, t),
            () => h(W, {}, t),
            () => h(U, {}, t),
            () => h(ke, {}, t),
            () => h(Te, {}, t),
          ],
          t
        ),
    }),
    (Sn = {
      exports: {
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        default: {
          type: `reactComponent`,
          name: `FramerSw_C0KiiC`,
          slots: [],
          annotations: {
            framerAcceptsLayoutTemplate: `true`,
            framerIntrinsicHeight: `4704`,
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"KeNF_lLOB":{"layout":["fixed","auto"]},"nfiXJgn6a":{"layout":["fixed","auto"]}}}`,
            framerResponsiveScreen: `true`,
            framerComponentViewportWidth: `true`,
            framerLayoutTemplateFlowEffect: `true`,
            framerIntrinsicWidth: `1200`,
            framerContractVersion: `1`,
            framerDisplayContentsDiv: `false`,
            framerColorSyntax: `true`,
            framerAutoSizeImages: `true`,
            framerScrollSections: `{"IJIcBPq5E":{"pattern":":IJIcBPq5E","name":"visual-archive"}}`,
            framerImmutableVariables: `true`,
          },
        },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { Sn as __FramerMetadata__, $ as default, hn as queryParamNames };
//# sourceMappingURL=zHQqIBsLNcSMJ02rUPYT8IqEzxRSXjQMGg_sSts8oQM.77695nyw.mjs.map
