import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  j as ee,
  l as a,
  o,
  p as s,
  s as te,
  w as c,
} from "./react.iNMCLRE-.mjs";
import { M as l, i as ne, o as re, t as u } from "./motion.BnyVzGcg.mjs";
import {
  A as d,
  C as ie,
  Ct as ae,
  I as f,
  L as p,
  O as m,
  Q as h,
  R as g,
  W as _,
  _ as v,
  b as y,
  c as oe,
  ct as se,
  dt as ce,
  ft as le,
  ht as ue,
  i as b,
  it as de,
  lt as x,
  mt as fe,
  r as S,
  st as pe,
  u as C,
  vt as w,
  w as T,
  x as E,
  xt as me,
} from "./framer.6pQtWwyR.mjs";
import {
  S as D,
  a as O,
  b as k,
  c as A,
  d as j,
  f as M,
  i as N,
  l as he,
  m as P,
  o as ge,
  p as F,
  r as _e,
  s as I,
  u as ve,
  x as L,
  y as R,
} from "./shared-lib.CDMvOAQt.mjs";
import {
  E as ye,
  T as z,
  _ as be,
  a as B,
  b as xe,
  c as Se,
  g as Ce,
  h as V,
  i as we,
  l as Te,
  n as Ee,
  o as De,
  r as Oe,
  s as ke,
  t as Ae,
  u as je,
  v as Me,
  y as Ne,
} from "./QR5fLLhvL.C26gOWoa.mjs";
import { i as Pe, n as Fe, r as Ie, t as Le } from "./WEcFsFZzu.pQrhj4D1.mjs";
import { n as Re, t as H } from "./nmnFKG2jY.DdLSbpor.mjs";
import { n as ze, t as U } from "./tSauuNabW.DzMHWMkR.mjs";
import { i as Be, n as Ve, r as He, t as Ue } from "./z_zvLfFib.DMl7g5N0.mjs";
import We, { t as Ge } from "./bNtvyAKHs37dx2CUSN4Qd5AqE26qIb8BkYvDezcsLSA.Bp-YJ_1B.mjs";
var W, G, K, q, Ke, qe, Je, Ye, Xe, Ze, Qe, J, Y, $e, et, tt, X, nt, rt, Z, Q, it, at, $, ot;
e(() => {
  (te(),
    _(),
    u(),
    c(),
    D(),
    ye(),
    k(),
    A(),
    Ce(),
    P(),
    De(),
    Re(),
    ze(),
    je(),
    ge(),
    M(),
    xe(),
    we(),
    Pe(),
    Be(),
    Ge(),
    (W = f(I)),
    (G = me(l.div)),
    (K = f(U)),
    (q = f(H)),
    (Ke = ae(l.div)),
    (qe = f(V)),
    (Je = f(F)),
    (Ye = f(B)),
    (Xe = f(z)),
    (Ze = f(R)),
    (Qe = {
      H2wmEXQQh: `(max-width: 809.98px)`,
      NkZxuya_Y: `(min-width: 810px) and (max-width: 1199.98px)`,
      vbKYVgt6v: `(min-width: 1200px)`,
    }),
    (J = () => typeof document < `u`),
    (Y = []),
    ($e = `framer-e6ljx`),
    (et = {
      H2wmEXQQh: `framer-v-1bvyewy`,
      NkZxuya_Y: `framer-v-12qw9bs`,
      vbKYVgt6v: `framer-v-11mavox`,
    }),
    (tt = (e, t, n) => (e && t ? `position` : n)),
    (X = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (nt = {
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      transition: { delay: 0, duration: 1, ease: [0.44, 0, 0.56, 1], type: `tween` },
      x: 0,
      y: 0,
    }),
    (rt = {
      opacity: 0.001,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 50,
    }),
    (Z = (e, t) => {
      if (!(!e || typeof e != `object`)) return { ...e, alt: t };
    }),
    (Q = { Desktop: `vbKYVgt6v`, Phone: `H2wmEXQQh`, Tablet: `NkZxuya_Y` }),
    (it = ({ value: e }) =>
      x()
        ? null
        : o(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (at = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: Q[r.variant] ?? r.variant ?? `vbKYVgt6v`,
    })),
    ($ = w(
      s(function (e, s) {
        let te = i(null),
          c = s ?? te,
          u = n(),
          { activeLocale: d, setLocale: ae } = ce(),
          f = de(),
          { style: p, className: h, layoutId: _, variant: x, ...w } = at(e);
        le(ee(() => We({}, d), [d]));
        let [T, me] = se(x, Qe, !1),
          D = m($e, he, Ue, Le, ke, Ae, _e, be),
          O = t(oe)?.isLayoutTemplate,
          k = !!t(re)?.transition?.layout,
          A = tt(O, k);
        ue();
        let j = fe(`fJ8Mg_9fC`),
          M = i(null),
          N = () => !J() || T !== `NkZxuya_Y`,
          P = () => !J() || T !== `H2wmEXQQh`;
        return (
          pe({}),
          o(oe.Provider, {
            value: {
              activeVariantId: T,
              humanReadableVariantMap: Q,
              primaryVariantId: `vbKYVgt6v`,
              variantClassNames: et,
            },
            children: a(ne, {
              id: _ ?? u,
              children: [
                o(it, {
                  value: `html body { background: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8)); }`,
                }),
                a(l.div, {
                  ...w,
                  className: m(D, `framer-11mavox`, h),
                  ref: c,
                  style: { ...p },
                  children: [
                    o(S, {
                      height: 63,
                      width: `100vw`,
                      y: 0,
                      children: o(b, {
                        className: `framer-105gs8w-container`,
                        layout: A,
                        layoutScroll: !0,
                        nodeId: `Nozx_7HSX`,
                        scopeId: `F_W0d1vzb`,
                        children: o(v, {
                          breakpoint: T,
                          overrides: {
                            H2wmEXQQh: { variant: X(`yI3Dd7Yac`) },
                            NkZxuya_Y: { variant: X(`NyH6mbgjz`) },
                          },
                          children: o(I, {
                            Bkfx7rK1b: `aG2J3r7lF`,
                            height: `100%`,
                            IAf6xJOPf: `zj1EY419S`,
                            id: `Nozx_7HSX`,
                            layoutId: `Nozx_7HSX`,
                            lTK2rxs3_: `aG2J3r7lF`,
                            n8Z1OXILl: `aG2J3r7lF`,
                            style: { width: `100%` },
                            variant: X(`BcA15DXdM`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    o(l.div, {
                      className: `framer-1cr4cgu`,
                      "data-framer-name": `Hero`,
                      layout: A,
                      children: o(v, {
                        breakpoint: T,
                        overrides: {
                          H2wmEXQQh: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1080,
                              intrinsicWidth: 1920,
                              loading: g((f?.y || 0) + 0 + 0 + 0 + 0),
                              pixelHeight: 1080,
                              pixelWidth: 1920,
                              sizes: f?.width || `100vw`,
                              src: `../../assets/images/QfzpqVSV8mslSkNWwoeatIEYB4.jpg`,
                              srcSet: `../../assets/images/QfzpqVSV8mslSkNWwoeatIEYB4.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/QfzpqVSV8mslSkNWwoeatIEYB4.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/QfzpqVSV8mslSkNWwoeatIEYB4.jpg 1920w`,
                            },
                          },
                        },
                        children: a(C, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 1080,
                            intrinsicWidth: 1920,
                            loading: g((f?.y || 0) + 0 + 0 + 0),
                            pixelHeight: 1080,
                            pixelWidth: 1920,
                            sizes: `max(${f?.width || `100vw`}, 1px)`,
                            src: `../../assets/images/QfzpqVSV8mslSkNWwoeatIEYB4.jpg`,
                            srcSet: `../../assets/images/QfzpqVSV8mslSkNWwoeatIEYB4.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/QfzpqVSV8mslSkNWwoeatIEYB4.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/QfzpqVSV8mslSkNWwoeatIEYB4.jpg 1920w`,
                          },
                          className: `framer-1cj9ows`,
                          children: [
                            a(`div`, {
                              className: `framer-gmfkc7`,
                              children: [
                                o(E, {
                                  __fromCanvasComponent: !0,
                                  children: o(r, {
                                    children: o(`h1`, {
                                      className: `framer-styles-preset-r95tpu`,
                                      "data-styles-preset": `niQiXe9r3`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(200, 90, 70))`,
                                      },
                                      children: `THE MINDS BEHIND THE SOUND.`,
                                    }),
                                  }),
                                  className: `framer-wedjjw`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                o(E, {
                                  __fromCanvasComponent: !0,
                                  children: o(r, {
                                    children: o(`h3`, {
                                      className: `framer-styles-preset-zmqg8i`,
                                      "data-styles-preset": `z_zvLfFib`,
                                      dir: `auto`,
                                      children: `ARTISTS`,
                                    }),
                                  }),
                                  className: `framer-1inhnik`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                o(E, {
                                  __fromCanvasComponent: !0,
                                  children: o(r, {
                                    children: o(`h1`, {
                                      className: `framer-styles-preset-681nve`,
                                      "data-styles-preset": `WEcFsFZzu`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-dfde1fa1-ea3b-4d6a-ade8-c6fb566d516e, rgba(255, 255, 255, 0.8))`,
                                      },
                                      children: `EXPLORE THE ARTISTS SHAPING OUR NIGHTS.`,
                                    }),
                                  }),
                                  className: `framer-1i6g5lx`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            o(`div`, {
                              className: `framer-19xx5xp`,
                              children: o(E, {
                                __fromCanvasComponent: !0,
                                children: o(r, {
                                  children: o(`h3`, {
                                    className: `framer-styles-preset-l2f0ny`,
                                    "data-styles-preset": `dLBf9J5bU`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                    },
                                    children: o(`strong`, {
                                      children: `VISIONARIES. CREATORS. NOCTRA.`,
                                    }),
                                  }),
                                }),
                                className: `framer-1ye2squ`,
                                fonts: [`Inter`, `Inter-Bold`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          ],
                        }),
                      }),
                    }),
                    a(l.div, {
                      className: `framer-4w5ouy`,
                      "data-framer-name": `NightMakers`,
                      layout: A,
                      children: [
                        a(`div`, {
                          className: `framer-1cwi3px`,
                          children: [
                            a(`div`, {
                              className: `framer-wopjut`,
                              children: [
                                o(E, {
                                  __fromCanvasComponent: !0,
                                  children: o(r, {
                                    children: a(`p`, {
                                      className: `framer-styles-preset-hckx6c`,
                                      "data-styles-preset": `QR5fLLhvL`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      },
                                      children: [
                                        o(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(200, 90, 70))`,
                                          },
                                          children: `03  `,
                                        }),
                                        `Lineup`,
                                      ],
                                    }),
                                  }),
                                  className: `framer-707do6`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                o(E, {
                                  __fromCanvasComponent: !0,
                                  children: o(r, {
                                    children: a(`h1`, {
                                      className: `framer-styles-preset-14kbhic`,
                                      "data-styles-preset": `JSJpXdoFj`,
                                      dir: `auto`,
                                      children: [
                                        `meet the`,
                                        o(`br`, {}),
                                        `nightmakers`,
                                        o(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                          },
                                          children: `.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-14ndioy`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            o(G, {
                              animate: nt,
                              className: `framer-16xxmoj`,
                              "data-framer-appear-id": `16xxmoj`,
                              initial: rt,
                              optimized: !0,
                            }),
                          ],
                        }),
                        a(`div`, {
                          className: `framer-1j362hf`,
                          children: [
                            o(`div`, {
                              className: `framer-1hsulii`,
                              children: o(y, {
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
                                  o(v, {
                                    breakpoint: T,
                                    overrides: {
                                      H2wmEXQQh: {
                                        width: `calc(${f?.width || `100vw`} - 54px)`,
                                        y: (f?.y || 0) + 0 + 1010 + 27 + 233 + 0 + 0 + 0,
                                      },
                                      NkZxuya_Y: {
                                        width: `max(${f?.width || `100vw`} - 54px, 1px)`,
                                        y: (f?.y || 0) + 0 + 1010 + 27 + 126 + 0 + 0 + 0,
                                      },
                                    },
                                    children: o(S, {
                                      height: 518,
                                      width: `calc((${f?.width || `100vw`} - 54px) / 4)`,
                                      y: (f?.y || 0) + 0 + 1010 + 27 + 126 + 0 + 0,
                                      children: o(b, {
                                        className: `framer-1s94nit-container`,
                                        nodeId: `G7EoI6Kc0`,
                                        scopeId: `F_W0d1vzb`,
                                        children: o(v, {
                                          breakpoint: T,
                                          overrides: {
                                            H2wmEXQQh: { IjoDPOezk: e[2] },
                                            NkZxuya_Y: {
                                              IjoDPOezk: e[1],
                                              qtoQAS31g: void 0,
                                              style: { width: `100%` },
                                              variant: X(`XYDOk_0g7`),
                                            },
                                          },
                                          children: o(U, {
                                            AIPpBULqI: `Nova`,
                                            c69Wl4RAj: `DJ/producer`,
                                            EnDJLeWSD: `CAIRO`,
                                            height: `100%`,
                                            id: `G7EoI6Kc0`,
                                            IjoDPOezk: e[0],
                                            layoutId: `G7EoI6Kc0`,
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
                                            style: { height: `100%`, width: `100%` },
                                            variant: X(`M2FRJhB3C`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                            }),
                            o(`div`, {
                              className: `framer-dnfs61`,
                              children: o(y, {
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
                                  o(v, {
                                    breakpoint: T,
                                    overrides: {
                                      H2wmEXQQh: {
                                        width: `calc(${f?.width || `100vw`} - 54px)`,
                                        y: (f?.y || 0) + 0 + 1010 + 27 + 233 + 0 + 522 + 0,
                                      },
                                      NkZxuya_Y: {
                                        width: `max(${f?.width || `100vw`} - 54px, 1px)`,
                                        y: (f?.y || 0) + 0 + 1010 + 27 + 126 + 0 + 518 + 0,
                                      },
                                    },
                                    children: o(S, {
                                      height: 518,
                                      width: `calc((${f?.width || `100vw`} - 54px) / 4)`,
                                      y: (f?.y || 0) + 0 + 1010 + 27 + 126 + 0 + 0,
                                      children: o(b, {
                                        className: `framer-9zuhga-container`,
                                        nodeId: `BkEeBYyNJ`,
                                        scopeId: `F_W0d1vzb`,
                                        children: o(v, {
                                          breakpoint: T,
                                          overrides: {
                                            H2wmEXQQh: { IjoDPOezk: e[2] },
                                            NkZxuya_Y: {
                                              IjoDPOezk: e[1],
                                              qtoQAS31g: Z(
                                                {
                                                  pixelHeight: 2432,
                                                  pixelWidth: 1752,
                                                  positionX: `0%`,
                                                  positionY: `0%`,
                                                  src: `../../assets/images/AuGTB8IGfgZesDAcBe6wlEmoU5M.jpg?width=1752&height=2432`,
                                                  srcSet: `../../assets/images/AuGTB8IGfgZesDAcBe6wlEmoU5M.jpg 737w,../../assets/images/AuGTB8IGfgZesDAcBe6wlEmoU5M.jpg?scale-down-to=2048&width=1752&height=2432 1475w,../../assets/images/AuGTB8IGfgZesDAcBe6wlEmoU5M.jpg?width=1752&height=2432 1752w`,
                                                },
                                                ``
                                              ),
                                              style: { width: `100%` },
                                              variant: X(`XYDOk_0g7`),
                                            },
                                          },
                                          children: o(U, {
                                            AIPpBULqI: `KAYO`,
                                            c69Wl4RAj: `DJ/producer`,
                                            EnDJLeWSD: `Berlin`,
                                            height: `100%`,
                                            id: `BkEeBYyNJ`,
                                            IjoDPOezk: e[0],
                                            layoutId: `BkEeBYyNJ`,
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
                                            style: { height: `100%`, width: `100%` },
                                            variant: X(`M2FRJhB3C`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                            }),
                            o(`div`, {
                              className: `framer-ipvmym`,
                              children: o(y, {
                                links: [
                                  {
                                    href: {
                                      pathVariables: { WQVpIM6vK: `mira` },
                                      unresolvedPathSlugs: {
                                        WQVpIM6vK: {
                                          collectionId: `amDPEnHnW`,
                                          collectionItemId: `C4V6K4bhH`,
                                        },
                                      },
                                      webPageId: `ThY9aDmxH`,
                                    },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: {
                                      pathVariables: { WQVpIM6vK: `mira` },
                                      unresolvedPathSlugs: {
                                        WQVpIM6vK: {
                                          collectionId: `amDPEnHnW`,
                                          collectionItemId: `C4V6K4bhH`,
                                        },
                                      },
                                      webPageId: `ThY9aDmxH`,
                                    },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: {
                                      pathVariables: { WQVpIM6vK: `mira` },
                                      unresolvedPathSlugs: {
                                        WQVpIM6vK: {
                                          collectionId: `amDPEnHnW`,
                                          collectionItemId: `C4V6K4bhH`,
                                        },
                                      },
                                      webPageId: `ThY9aDmxH`,
                                    },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  o(v, {
                                    breakpoint: T,
                                    overrides: {
                                      H2wmEXQQh: {
                                        width: `calc(${f?.width || `100vw`} - 54px)`,
                                        y: (f?.y || 0) + 0 + 1010 + 27 + 233 + 0 + 1044 + 0,
                                      },
                                      NkZxuya_Y: {
                                        width: `max(${f?.width || `100vw`} - 54px, 1px)`,
                                        y: (f?.y || 0) + 0 + 1010 + 27 + 126 + 0 + 1036 + 0,
                                      },
                                    },
                                    children: o(S, {
                                      height: 518,
                                      width: `calc((${f?.width || `100vw`} - 54px) / 4)`,
                                      y: (f?.y || 0) + 0 + 1010 + 27 + 126 + 0 + 0,
                                      children: o(b, {
                                        className: `framer-1lo8abb-container`,
                                        nodeId: `zrcYO1osb`,
                                        scopeId: `F_W0d1vzb`,
                                        children: o(v, {
                                          breakpoint: T,
                                          overrides: {
                                            H2wmEXQQh: { IjoDPOezk: e[2] },
                                            NkZxuya_Y: {
                                              IjoDPOezk: e[1],
                                              style: { width: `100%` },
                                              variant: X(`XYDOk_0g7`),
                                            },
                                          },
                                          children: o(U, {
                                            AIPpBULqI: `MIRA`,
                                            c69Wl4RAj: `DJ/producer`,
                                            EnDJLeWSD: `Amsterdam`,
                                            height: `100%`,
                                            id: `zrcYO1osb`,
                                            IjoDPOezk: e[0],
                                            layoutId: `zrcYO1osb`,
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
                                            style: { height: `100%`, width: `100%` },
                                            variant: X(`M2FRJhB3C`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                            }),
                            o(`div`, {
                              className: `framer-133cswb`,
                              children: o(y, {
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
                                  o(v, {
                                    breakpoint: T,
                                    overrides: {
                                      H2wmEXQQh: {
                                        width: `calc(${f?.width || `100vw`} - 54px)`,
                                        y: (f?.y || 0) + 0 + 1010 + 27 + 233 + 0 + 1566 + 0,
                                      },
                                      NkZxuya_Y: {
                                        width: `max(${f?.width || `100vw`} - 54px, 1px)`,
                                        y: (f?.y || 0) + 0 + 1010 + 27 + 126 + 0 + 1554 + 0,
                                      },
                                    },
                                    children: o(S, {
                                      height: 518,
                                      width: `calc((${f?.width || `100vw`} - 54px) / 4)`,
                                      y: (f?.y || 0) + 0 + 1010 + 27 + 126 + 0 + 0,
                                      children: o(b, {
                                        className: `framer-xmtsv9-container`,
                                        nodeId: `nTA5PMObH`,
                                        scopeId: `F_W0d1vzb`,
                                        children: o(v, {
                                          breakpoint: T,
                                          overrides: {
                                            H2wmEXQQh: { IjoDPOezk: e[2] },
                                            NkZxuya_Y: {
                                              IjoDPOezk: e[1],
                                              style: { width: `100%` },
                                              variant: X(`XYDOk_0g7`),
                                            },
                                          },
                                          children: o(U, {
                                            AIPpBULqI: `Alex`,
                                            c69Wl4RAj: `DJ/producer`,
                                            EnDJLeWSD: `London`,
                                            height: `100%`,
                                            id: `nTA5PMObH`,
                                            IjoDPOezk: e[0],
                                            layoutId: `nTA5PMObH`,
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
                                            style: { height: `100%`, width: `100%` },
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
                    a(l.div, {
                      className: `framer-tp5gu8`,
                      "data-framer-name": `Visual Archive`,
                      id: j,
                      layout: A,
                      ref: M,
                      children: [
                        a(`div`, {
                          className: `framer-1bw7p07`,
                          children: [
                            a(`div`, {
                              className: `framer-r8q7bd`,
                              children: [
                                o(E, {
                                  __fromCanvasComponent: !0,
                                  children: o(r, {
                                    children: o(`p`, {
                                      className: `framer-styles-preset-hckx6c`,
                                      "data-styles-preset": `QR5fLLhvL`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(200, 90, 70))`,
                                      },
                                      children: `05  VISUAL ARCHIVE`,
                                    }),
                                  }),
                                  className: `framer-1hrqcd8`,
                                  "data-framer-name": `VISUAL ARCHIVE`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                o(E, {
                                  __fromCanvasComponent: !0,
                                  children: a(r, {
                                    children: [
                                      o(`h1`, {
                                        className: `framer-styles-preset-14kbhic`,
                                        "data-styles-preset": `JSJpXdoFj`,
                                        dir: `auto`,
                                        children: `THROUGH OUR`,
                                      }),
                                      a(`h1`, {
                                        className: `framer-styles-preset-14kbhic`,
                                        "data-styles-preset": `JSJpXdoFj`,
                                        dir: `auto`,
                                        children: [
                                          `EYES`,
                                          o(`span`, {
                                            style: {
                                              "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                            },
                                            children: `.`,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  className: `framer-17d8cd3`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            o(`div`, {
                              className: `framer-hg0lc0`,
                              children: o(E, {
                                __fromCanvasComponent: !0,
                                children: o(r, {
                                  children: a(`h3`, {
                                    className: `framer-styles-preset-l2f0ny`,
                                    "data-styles-preset": `dLBf9J5bU`,
                                    dir: `auto`,
                                    children: [
                                      `The lights. The noise. The faces. The moments`,
                                      o(`br`, {}),
                                      `between the moments.`,
                                    ],
                                  }),
                                }),
                                className: `framer-v9w6rd`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          ],
                        }),
                        o(v, {
                          breakpoint: T,
                          overrides: { H2wmEXQQh: { tickerEffectEnabled: void 0 } },
                          children: o(Ke, {
                            className: `framer-opavsd`,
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
                            children: o(ie, {
                              width: `calc((100% - var(--ticker-total-not-fr,0px) - (var(--ticker-gap,0px) * (var(--ticker-cms-total-children, var(--ticker-total-children,1)) - 1))) / (var(--ticker-total-fr,1) * var(--ticker-cms-total-children,1)) * 1)`,
                              children: o(v, {
                                breakpoint: T,
                                overrides: {
                                  H2wmEXQQh: { y: (f?.y || 0) + 0 + 3391 + 27 + 298 + 0 },
                                  NkZxuya_Y: { y: (f?.y || 0) + 0 + 3272 + 27 + 230 + 0 },
                                },
                                children: o(S, {
                                  height: 500,
                                  width: `max(${f?.width || `100vw`} - 54px, 1px)`,
                                  y: (f?.y || 0) + 0 + 1718 + 27 + 230 + 0,
                                  children: o(b, {
                                    className: `framer-4kwhbt-container`,
                                    nodeId: `I_NX4QB34`,
                                    scopeId: `F_W0d1vzb`,
                                    children: o(v, {
                                      breakpoint: T,
                                      overrides: { H2wmEXQQh: { variant: X(`CbVPYgZOT`) } },
                                      children: o(H, {
                                        height: `100%`,
                                        id: `I_NX4QB34`,
                                        layoutId: `I_NX4QB34`,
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
                    o(l.div, {
                      className: `framer-99b8of`,
                      "data-framer-name": `About`,
                      layout: A,
                      children: o(v, {
                        breakpoint: T,
                        overrides: {
                          H2wmEXQQh: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1536,
                              intrinsicWidth: 2752,
                              loading: g((f?.y || 0) + 0 + 4253 + 0 + 0),
                              pixelHeight: 1536,
                              pixelWidth: 2752,
                              sizes: f?.width || `100vw`,
                              src: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536`,
                              srcSet: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg 2048w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536 2752w`,
                            },
                          },
                          NkZxuya_Y: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1536,
                              intrinsicWidth: 2752,
                              loading: g((f?.y || 0) + 0 + 4066 + 0 + 0),
                              pixelHeight: 1536,
                              pixelWidth: 2752,
                              sizes: f?.width || `100vw`,
                              src: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536`,
                              srcSet: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg 2048w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536 2752w`,
                            },
                          },
                        },
                        children: a(C, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 1536,
                            intrinsicWidth: 2752,
                            loading: g((f?.y || 0) + 0 + 2512 + 0 + 0),
                            pixelHeight: 1536,
                            pixelWidth: 2752,
                            sizes: f?.width || `100vw`,
                            src: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536`,
                            srcSet: `../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg 2048w,../../assets/images/9ByI9enlYD124dfuknkrXQkT7w.jpg?width=2752&height=1536 2752w`,
                          },
                          className: `framer-ibolem`,
                          "data-framer-name": `BG Image`,
                          children: [
                            a(`div`, {
                              className: `framer-ckmiuz`,
                              children: [
                                a(`div`, {
                                  className: `framer-kwxkw6`,
                                  children: [
                                    a(`div`, {
                                      className: `framer-1wc8ejx`,
                                      children: [
                                        o(E, {
                                          __fromCanvasComponent: !0,
                                          children: o(r, {
                                            children: o(`p`, {
                                              className: `framer-styles-preset-hckx6c`,
                                              "data-styles-preset": `QR5fLLhvL`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(200, 90, 70))`,
                                              },
                                              children: `06  about`,
                                            }),
                                          }),
                                          className: `framer-7632al`,
                                          "data-framer-name": `The Nights`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        o(E, {
                                          __fromCanvasComponent: !0,
                                          children: a(r, {
                                            children: [
                                              o(`h1`, {
                                                className: `framer-styles-preset-14kbhic`,
                                                "data-styles-preset": `JSJpXdoFj`,
                                                dir: `auto`,
                                                children: `THIS IS`,
                                              }),
                                              a(`h1`, {
                                                className: `framer-styles-preset-14kbhic`,
                                                "data-styles-preset": `JSJpXdoFj`,
                                                dir: `auto`,
                                                children: [
                                                  `NOCTRA`,
                                                  o(`span`, {
                                                    style: {
                                                      "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                                    },
                                                    children: `.`,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          className: `framer-1nz684z`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    o(`div`, {
                                      className: `framer-2fhl9z`,
                                      children: o(E, {
                                        __fromCanvasComponent: !0,
                                        children: a(r, {
                                          children: [
                                            a(`h3`, {
                                              className: `framer-styles-preset-l2f0ny`,
                                              "data-styles-preset": `dLBf9J5bU`,
                                              dir: `auto`,
                                              children: [
                                                `NOCTRA is an independent nightlife`,
                                                o(`br`, {}),
                                                `collective built around music,`,
                                              ],
                                            }),
                                            a(`h3`, {
                                              className: `framer-styles-preset-l2f0ny`,
                                              "data-styles-preset": `dLBf9J5bU`,
                                              dir: `auto`,
                                              children: [
                                                `visual culture, and the people `,
                                                o(`br`, {}),
                                                `who make the night`,
                                                o(`br`, {}),
                                                ` `,
                                                o(`br`, {}),
                                                o(`br`, {}),
                                                `worth remembering.`,
                                              ],
                                            }),
                                            a(`h3`, {
                                              className: `framer-styles-preset-l2f0ny`,
                                              "data-styles-preset": `dLBf9J5bU`,
                                              dir: `auto`,
                                              children: [
                                                `From intimate warehouse`,
                                                o(`br`, {}),
                                                `sessions to large-scale events,`,
                                              ],
                                            }),
                                            a(`h3`, {
                                              className: `framer-styles-preset-l2f0ny`,
                                              "data-styles-preset": `dLBf9J5bU`,
                                              dir: `auto`,
                                              children: [
                                                `we create spaces where sound `,
                                                o(`br`, {}),
                                                `and visual culture collide.`,
                                              ],
                                            }),
                                          ],
                                        }),
                                        className: `framer-29zb0b`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                o(`div`, { className: `framer-clnkd` }),
                                o(`div`, {
                                  className: `framer-8ns0y4`,
                                  children: o(`div`, {
                                    className: `framer-1wqogmi`,
                                    children: o(E, {
                                      __fromCanvasComponent: !0,
                                      children: a(r, {
                                        children: [
                                          o(`h1`, {
                                            className: `framer-styles-preset-f84m8b`,
                                            "data-styles-preset": `PxT2sfwTw`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                            },
                                            children: `NO RULES.`,
                                          }),
                                          o(`h1`, {
                                            className: `framer-styles-preset-f84m8b`,
                                            "data-styles-preset": `PxT2sfwTw`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                            },
                                            children: `NO ROUTINE.`,
                                          }),
                                          o(`h1`, {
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
                                      className: `framer-obcc8`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            o(`div`, { className: `framer-107bugg` }),
                            a(`div`, {
                              className: `framer-1pc3kmd`,
                              children: [
                                o(v, {
                                  breakpoint: T,
                                  overrides: {
                                    H2wmEXQQh: {
                                      width: `calc(${f?.width || `100vw`} - 86px)`,
                                      y: (f?.y || 0) + 0 + 4253 + 0 + 0 + 0 + 694 + 0 + 0,
                                    },
                                    NkZxuya_Y: {
                                      width: `calc(${f?.width || `100vw`} - 86px)`,
                                      y: (f?.y || 0) + 0 + 4066 + 0 + 0 + 43 + 549 + 0 + 0,
                                    },
                                  },
                                  children: o(S, {
                                    height: 192,
                                    width: `calc((${f?.width || `100vw`} - 86px) / 4)`,
                                    y: (f?.y || 0) + 0 + 2512 + 0 + 0 + 43 + 522 + 0,
                                    children: o(b, {
                                      className: `framer-leuj2f-container`,
                                      "data-framer-name": `NIGHTS CREATED`,
                                      name: `NIGHTS CREATED`,
                                      nodeId: `RwlawBcRQ`,
                                      scopeId: `F_W0d1vzb`,
                                      children: o(V, {
                                        height: `100%`,
                                        id: `RwlawBcRQ`,
                                        layoutId: `RwlawBcRQ`,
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
                                N() && o(`div`, { className: `framer-1gtqfq7 hidden-12qw9bs` }),
                                o(v, {
                                  breakpoint: T,
                                  overrides: {
                                    H2wmEXQQh: {
                                      height: 175,
                                      width: `calc((${f?.width || `100vw`} - 86px) * 1.2237)`,
                                      y: (f?.y || 0) + 0 + 4253 + 0 + 0 + 0 + 694 + 0 + 193,
                                    },
                                    NkZxuya_Y: {
                                      width: `calc(${f?.width || `100vw`} - 86px)`,
                                      y: (f?.y || 0) + 0 + 4066 + 0 + 0 + 43 + 549 + 0 + 202,
                                    },
                                  },
                                  children: o(S, {
                                    height: 192,
                                    width: `calc((${f?.width || `100vw`} - 86px) * 0.4)`,
                                    y: (f?.y || 0) + 0 + 2512 + 0 + 0 + 43 + 522 + 0,
                                    children: o(v, {
                                      breakpoint: T,
                                      overrides: { H2wmEXQQh: { style: { scale: 0.8 } } },
                                      children: o(b, {
                                        className: `framer-17ar91l-container`,
                                        "data-framer-name": `NIGHTS CREATED`,
                                        name: `NIGHTS CREATED`,
                                        nodeId: `QFgxHOv8l`,
                                        rendersWithMotion: !0,
                                        scopeId: `F_W0d1vzb`,
                                        children: o(v, {
                                          breakpoint: T,
                                          overrides: { NkZxuya_Y: { style: { width: `100%` } } },
                                          children: o(V, {
                                            height: `100%`,
                                            id: `QFgxHOv8l`,
                                            layoutId: `QFgxHOv8l`,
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
                                N() && o(`div`, { className: `framer-m704mm hidden-12qw9bs` }),
                                o(v, {
                                  breakpoint: T,
                                  overrides: {
                                    H2wmEXQQh: {
                                      height: 175,
                                      width: `calc(${f?.width || `100vw`} - 86px)`,
                                      y: (f?.y || 0) + 0 + 4253 + 0 + 0 + 0 + 694 + 0 + 369,
                                    },
                                    NkZxuya_Y: {
                                      width: `calc(${f?.width || `100vw`} - 86px)`,
                                      y: (f?.y || 0) + 0 + 4066 + 0 + 0 + 43 + 549 + 0 + 404,
                                    },
                                  },
                                  children: o(S, {
                                    height: 192,
                                    width: `calc((${f?.width || `100vw`} - 86px) / 4)`,
                                    y: (f?.y || 0) + 0 + 2512 + 0 + 0 + 43 + 522 + 0,
                                    children: o(b, {
                                      className: `framer-olvpyi-container`,
                                      "data-framer-name": `NIGHTS CREATED`,
                                      name: `NIGHTS CREATED`,
                                      nodeId: `K6nyNR1KO`,
                                      scopeId: `F_W0d1vzb`,
                                      children: o(v, {
                                        breakpoint: T,
                                        overrides: { NkZxuya_Y: { style: { width: `100%` } } },
                                        children: o(V, {
                                          height: `100%`,
                                          id: `K6nyNR1KO`,
                                          layoutId: `K6nyNR1KO`,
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
                    o(l.div, {
                      className: `framer-7hpe4d`,
                      "data-framer-name": `THE BELIEF`,
                      layout: A,
                      children: o(v, {
                        breakpoint: T,
                        overrides: {
                          H2wmEXQQh: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1080,
                              intrinsicWidth: 1920,
                              loading: g((f?.y || 0) + 0 + 5501 + 0 + 0),
                              pixelHeight: 1080,
                              pixelWidth: 1920,
                              sizes: f?.width || `100vw`,
                              src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                              srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                            },
                          },
                          NkZxuya_Y: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1080,
                              intrinsicWidth: 1920,
                              loading: g((f?.y || 0) + 0 + 5307 + 0 + 0),
                              pixelHeight: 1080,
                              pixelWidth: 1920,
                              sizes: f?.width || `100vw`,
                              src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                              srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                            },
                          },
                        },
                        children: o(C, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 1080,
                            intrinsicWidth: 1920,
                            loading: g((f?.y || 0) + 0 + 3322 + 0 + 0),
                            pixelHeight: 1080,
                            pixelWidth: 1920,
                            sizes: f?.width || `100vw`,
                            src: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg`,
                            srcSet: `../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=512&width=1920&height=1080 512w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg?scale-down-to=1024&width=1920&height=1080 1024w,../../assets/images/yYRxgSaJjZa8Bl9yhogAkVc9tM.jpg 1920w`,
                          },
                          className: `framer-1nfxyf1`,
                          "data-framer-name": `BG Image`,
                          children: a(`div`, {
                            className: `framer-ub3mtl`,
                            children: [
                              o(E, {
                                __fromCanvasComponent: !0,
                                children: o(r, {
                                  children: a(`p`, {
                                    className: `framer-styles-preset-hckx6c`,
                                    "data-styles-preset": `QR5fLLhvL`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    },
                                    children: [
                                      o(`span`, {
                                        style: {
                                          "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(200, 90, 70))`,
                                        },
                                        children: `07  `,
                                      }),
                                      `THE BELIEF`,
                                    ],
                                  }),
                                }),
                                className: `framer-1y2vl7m`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              o(E, {
                                __fromCanvasComponent: !0,
                                children: o(r, {
                                  children: a(`h1`, {
                                    className: `framer-styles-preset-14kbhic`,
                                    "data-styles-preset": `JSJpXdoFj`,
                                    dir: `auto`,
                                    children: [
                                      `the night`,
                                      o(`br`, {}),
                                      `belongs `,
                                      o(`br`, {}),
                                      `to everyone`,
                                      o(`span`, {
                                        style: {
                                          "--framer-text-color": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                        },
                                        children: `.`,
                                      }),
                                    ],
                                  }),
                                }),
                                className: `framer-1mn06c9`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              a(`div`, {
                                className: `framer-ftvz9g`,
                                children: [
                                  o(y, {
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
                                      o(v, {
                                        breakpoint: T,
                                        overrides: {
                                          H2wmEXQQh: {
                                            y:
                                              (f?.y || 0) +
                                              0 +
                                              5501 +
                                              0 +
                                              0 +
                                              43 +
                                              342.5 +
                                              0 +
                                              144 +
                                              0 +
                                              0,
                                          },
                                          NkZxuya_Y: {
                                            y:
                                              (f?.y || 0) +
                                              0 +
                                              5307 +
                                              0 +
                                              0 +
                                              43 +
                                              366 +
                                              0 +
                                              144 +
                                              0,
                                          },
                                        },
                                        children: o(S, {
                                          height: 38,
                                          y:
                                            (f?.y || 0) + 0 + 3322 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                          children: o(b, {
                                            className: `framer-44jbv-container`,
                                            nodeId: `z0lpAkmG9`,
                                            scopeId: `F_W0d1vzb`,
                                            children: o(v, {
                                              breakpoint: T,
                                              overrides: {
                                                H2wmEXQQh: { O8e41ewhb: e[2] },
                                                NkZxuya_Y: { O8e41ewhb: e[1] },
                                              },
                                              children: o(F, {
                                                dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                                EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                                GooMqzmQk: `EXPLORE THE NIGHT `,
                                                height: `100%`,
                                                id: `z0lpAkmG9`,
                                                IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                k92ig3Lpv: `rgb(0, 0, 0)`,
                                                layoutId: `z0lpAkmG9`,
                                                O8e41ewhb: e[0],
                                                oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                                QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                                UTJvmsfmN: L,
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
                                  o(v, {
                                    breakpoint: T,
                                    overrides: {
                                      H2wmEXQQh: {
                                        y:
                                          (f?.y || 0) +
                                          0 +
                                          5501 +
                                          0 +
                                          0 +
                                          43 +
                                          342.5 +
                                          0 +
                                          144 +
                                          0 +
                                          47,
                                      },
                                      NkZxuya_Y: {
                                        y: (f?.y || 0) + 0 + 5307 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                      },
                                    },
                                    children: o(S, {
                                      height: 38,
                                      y: (f?.y || 0) + 0 + 3322 + 0 + 0 + 43 + 366 + 0 + 144 + 0,
                                      children: o(b, {
                                        className: `framer-16hrmjn-container`,
                                        nodeId: `mJd1QmVAx`,
                                        scopeId: `F_W0d1vzb`,
                                        children: o(F, {
                                          dgroMrUvV: `var(--token-dfde1fa1-ea3b-4d6a-ade8-c6fb566d516e, rgba(255, 255, 255, 0.8))`,
                                          EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                          GooMqzmQk: `GET TICKET`,
                                          height: `100%`,
                                          id: `mJd1QmVAx`,
                                          IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          k92ig3Lpv: `rgb(0, 0, 0)`,
                                          layoutId: `mJd1QmVAx`,
                                          O8e41ewhb: `https://www.framer.com/marketplace/templates/`,
                                          oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                          QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                          UTJvmsfmN: L,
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
                    o(l.div, {
                      className: `framer-1atg805`,
                      "data-framer-name": `Footer`,
                      layout: A,
                      children: o(v, {
                        breakpoint: T,
                        overrides: {
                          H2wmEXQQh: { height: 1602, y: (f?.y || 0) + 0 + 6511 + 0 + 0 },
                          NkZxuya_Y: { y: (f?.y || 0) + 0 + 6317 + 0 + 0 },
                        },
                        children: o(S, {
                          height: 900,
                          width: f?.width || `100vw`,
                          y: (f?.y || 0) + 0 + 4332 + 0 + 0,
                          children: o(b, {
                            className: `framer-fc67ld-container`,
                            nodeId: `s8j6Xg3tI`,
                            scopeId: `F_W0d1vzb`,
                            children: o(v, {
                              breakpoint: T,
                              overrides: {
                                H2wmEXQQh: { variant: X(`cDSekUAIa`) },
                                NkZxuya_Y: { variant: X(`VQ2BaCoG6`) },
                              },
                              children: o(B, {
                                height: `100%`,
                                id: `s8j6Xg3tI`,
                                layoutId: `s8j6Xg3tI`,
                                style: { height: `100%`, width: `100%` },
                                variant: X(`yoqoBKFza`),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                      }),
                    }),
                    o(S, {
                      children: o(b, {
                        className: `framer-lu54sz-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layout: A,
                        nodeId: `OepXq2vcr`,
                        scopeId: `F_W0d1vzb`,
                        children: o(z, {
                          height: `100%`,
                          id: `OepXq2vcr`,
                          intensity: 20,
                          layoutId: `OepXq2vcr`,
                          width: `100%`,
                        }),
                      }),
                    }),
                    P() &&
                      o(S, {
                        height: 44,
                        width: `242px`,
                        y: (f?.y || 0) + 2e4,
                        children: o(b, {
                          className: `framer-anyt2z-container hidden-1bvyewy`,
                          layout: A,
                          nodeId: `z6HzB9jlz`,
                          scopeId: `F_W0d1vzb`,
                          children: o(R, {
                            height: `100%`,
                            id: `z6HzB9jlz`,
                            layoutId: `z6HzB9jlz`,
                            style: { height: `100%`, width: `100%` },
                            width: `100%`,
                          }),
                        }),
                      }),
                  ],
                }),
                o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      }),
      [
        `.framer-e6ljx.framer-1oqialr, .framer-e6ljx .framer-1oqialr { display: block; }`,
        `.framer-e6ljx.framer-11mavox { align-content: center; align-items: center; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-e6ljx .framer-105gs8w-container { flex: none; height: auto; left: 50%; position: fixed; top: 0px; transform: translateX(-50%); width: 100%; z-index: 8; }`,
        `.framer-e6ljx .framer-1cr4cgu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-1cj9ows { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 399px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 17px; position: relative; width: 1px; will-change: var(--framer-will-change-filter-override, filter); }`,
        `.framer-e6ljx .framer-gmfkc7 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-e6ljx .framer-wedjjw, .framer-e6ljx .framer-1i6g5lx, .framer-e6ljx .framer-707do6, .framer-e6ljx .framer-1hrqcd8, .framer-e6ljx .framer-7632al, .framer-e6ljx .framer-1y2vl7m { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 1; }`,
        `.framer-e6ljx .framer-1inhnik, .framer-e6ljx .framer-1ye2squ, .framer-e6ljx .framer-14ndioy, .framer-e6ljx .framer-17d8cd3, .framer-e6ljx .framer-v9w6rd, .framer-e6ljx .framer-1nz684z, .framer-e6ljx .framer-29zb0b, .framer-e6ljx .framer-obcc8 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-e6ljx .framer-19xx5xp { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
        `.framer-e6ljx .framer-4w5ouy, .framer-e6ljx .framer-tp5gu8 { align-content: flex-start; align-items: flex-start; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 27px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-e6ljx .framer-1cwi3px { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-wopjut, .framer-e6ljx .framer-r8q7bd, .framer-e6ljx .framer-1wc8ejx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-e6ljx .framer-16xxmoj { align-content: center; align-items: center; align-self: stretch; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 61px; height: auto; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-e6ljx .framer-1j362hf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-1hsulii, .framer-e6ljx .framer-dnfs61, .framer-e6ljx .framer-ipvmym, .framer-e6ljx .framer-133cswb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 25%; }`,
        `.framer-e6ljx .framer-1s94nit-container, .framer-e6ljx .framer-9zuhga-container, .framer-e6ljx .framer-1lo8abb-container, .framer-e6ljx .framer-xmtsv9-container { flex: none; height: 518px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-1bw7p07 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-hg0lc0 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 0px 0px 90px; position: relative; width: min-content; }`,
        `.framer-e6ljx .framer-opavsd { --ticker-gap: 21px; --ticker-total-children: 1; --ticker-total-fr: 1; align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 21px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-4kwhbt-container { flex: 1 0 0px; height: auto; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-99b8of { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-e6ljx .framer-ibolem { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 800px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 43px; position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
        `.framer-e6ljx .framer-ckmiuz { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-kwxkw6 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 11px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 35%; }`,
        `.framer-e6ljx .framer-2fhl9z { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-e6ljx .framer-clnkd { align-content: center; align-items: center; background-color: #bbddff; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 547px; justify-content: center; opacity: 0; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 36%; }`,
        `.framer-e6ljx .framer-8ns0y4 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 11px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 22%; }`,
        `.framer-e6ljx .framer-1wqogmi { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
        `.framer-e6ljx .framer-107bugg { align-content: center; align-items: center; background-color: var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, #242424); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 2px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-1pc3kmd { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 35px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-leuj2f-container { flex: none; height: auto; position: relative; width: 25%; }`,
        `.framer-e6ljx .framer-1gtqfq7, .framer-e6ljx .framer-m704mm { align-content: center; align-items: center; background-color: var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, #242424); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 175px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 2px; }`,
        `.framer-e6ljx .framer-17ar91l-container { align-self: stretch; flex: none; height: auto; position: relative; width: 40%; }`,
        `.framer-e6ljx .framer-olvpyi-container { align-self: stretch; flex: none; height: auto; position: relative; width: 25%; }`,
        `.framer-e6ljx .framer-7hpe4d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-e6ljx .framer-1nfxyf1 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 13px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 43px; position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
        `.framer-e6ljx .framer-ub3mtl { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 553px; }`,
        `.framer-e6ljx .framer-1mn06c9 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; text-shadow: 2px 5px 5px #000000; white-space: pre; width: auto; }`,
        `.framer-e6ljx .framer-ftvz9g { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-44jbv-container, .framer-e6ljx .framer-16hrmjn-container, .framer-e6ljx .framer-lu54sz-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-e6ljx .framer-1atg805 { align-content: center; align-items: center; background-color: var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, #080808); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 90vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 3; }`,
        `.framer-e6ljx .framer-fc67ld-container { flex: 1 0 0px; height: 1px; position: relative; width: 100%; }`,
        `.framer-e6ljx .framer-anyt2z-container { flex: none; height: 44px; position: absolute; right: 504px; top: 20000px; width: 242px; z-index: 10; }`,
        ...ve,
        ...Ve,
        ...Fe,
        ...Se,
        ...Ee,
        ...N,
        ...Me,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-e6ljx.framer-11mavox { width: 810px; } .framer-e6ljx .framer-1cj9ows { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 753px; justify-content: flex-start; } .framer-e6ljx .framer-gmfkc7 { padding: 174px 0px 19px 0px; } .framer-e6ljx .framer-19xx5xp { flex: none; height: min-content; width: min-content; } .framer-e6ljx .framer-1j362hf { flex-direction: column; gap: 0px; } .framer-e6ljx .framer-1hsulii, .framer-e6ljx .framer-dnfs61, .framer-e6ljx .framer-ipvmym, .framer-e6ljx .framer-133cswb, .framer-e6ljx .framer-leuj2f-container { width: 100%; } .framer-e6ljx .framer-1s94nit-container, .framer-e6ljx .framer-9zuhga-container, .framer-e6ljx .framer-1lo8abb-container, .framer-e6ljx .framer-xmtsv9-container { flex: 1 0 0px; height: auto; width: 1px; } .framer-e6ljx .framer-ibolem { gap: 0px; height: min-content; justify-content: center; } .framer-e6ljx .framer-1pc3kmd { flex-direction: column; gap: 10px; } .framer-e6ljx .framer-17ar91l-container, .framer-e6ljx .framer-olvpyi-container { align-self: unset; width: 100%; }}`,
        `@media (max-width: 809.98px) { .framer-e6ljx.framer-11mavox { width: 390px; } .framer-e6ljx .framer-1cr4cgu, .framer-e6ljx .framer-1cwi3px, .framer-e6ljx .framer-1j362hf, .framer-e6ljx .framer-ftvz9g { flex-direction: column; } .framer-e6ljx .framer-1cj9ows { flex: none; flex-direction: column; gap: 555px; padding: 26px; width: 100%; } .framer-e6ljx .framer-19xx5xp { flex: none; height: min-content; width: min-content; } .framer-e6ljx .framer-16xxmoj { align-content: flex-start; align-items: flex-start; align-self: unset; flex: none; gap: 0px; height: 107px; justify-content: flex-start; width: 100%; } .framer-e6ljx .framer-1hsulii, .framer-e6ljx .framer-dnfs61, .framer-e6ljx .framer-ipvmym, .framer-e6ljx .framer-133cswb, .framer-e6ljx .framer-leuj2f-container, .framer-e6ljx .framer-ub3mtl { width: 100%; } .framer-e6ljx .framer-1bw7p07 { flex-direction: column; gap: 15px; padding: 13px 0px 13px 0px; } .framer-e6ljx .framer-hg0lc0 { padding: 0px; } .framer-e6ljx .framer-4kwhbt-container { width: 1px; } .framer-e6ljx .framer-ibolem { gap: 0px; height: min-content; justify-content: center; padding: 0px 43px 0px 43px; } .framer-e6ljx .framer-ckmiuz { flex-direction: column; gap: 0px; height: 692px; } .framer-e6ljx .framer-kwxkw6 { height: 547px; width: 100%; } .framer-e6ljx .framer-clnkd { height: 1px; width: 100%; } .framer-e6ljx .framer-8ns0y4 { align-content: flex-start; align-items: flex-start; width: 100%; } .framer-e6ljx .framer-1pc3kmd { flex-direction: column; gap: 0px; } .framer-e6ljx .framer-1gtqfq7 { height: 1px; width: 12px; } .framer-e6ljx .framer-17ar91l-container { align-self: unset; height: 175px; width: 122%; } .framer-e6ljx .framer-m704mm { height: 1px; } .framer-e6ljx .framer-olvpyi-container { align-self: unset; height: 175px; width: 100%; } .framer-e6ljx .framer-1atg805 { height: min-content; } .framer-e6ljx .framer-fc67ld-container { flex: none; height: 1602px; }}`,
      ],
      `framer-e6ljx`
    )),
    ($.displayName = `Page`),
    ($.defaultProps = { height: 4766, width: 1200 }),
    T(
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
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
          ],
        },
        ...W,
        ...K,
        ...q,
        ...qe,
        ...Je,
        ...Ye,
        ...Xe,
        ...Ze,
        ...p(j),
        ...p(He),
        ...p(Ie),
        ...p(Te),
        ...p(Oe),
        ...p(O),
        ...p(Ne),
      ],
      { supportsExplicitInterCodegen: !0 }
    ),
    ($.loader = {
      load: (e, t) =>
        h(
          [
            () => d(I, {}, t),
            () => d(F, {}, t),
            () => d(U, {}, t),
            () => d(H, {}, t),
            () => d(V, {}, t),
            () => d(B, {}, t),
            () => d(R, {}, t),
          ],
          t
        ),
    }),
    (ot = {
      exports: {
        default: {
          type: `reactComponent`,
          name: `FramerF_W0d1vzb`,
          slots: [],
          annotations: {
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"NkZxuya_Y":{"layout":["fixed","auto"]},"H2wmEXQQh":{"layout":["fixed","auto"]}}}`,
            framerContractVersion: `1`,
            framerComponentViewportWidth: `true`,
            framerIntrinsicHeight: `4766`,
            framerColorSyntax: `true`,
            framerDisplayContentsDiv: `false`,
            framerResponsiveScreen: `true`,
            framerImmutableVariables: `true`,
            framerAutoSizeImages: `true`,
            framerIntrinsicWidth: `1200`,
            framerLayoutTemplateFlowEffect: `true`,
            framerAcceptsLayoutTemplate: `true`,
            framerScrollSections: `{"fJ8Mg_9fC":{"pattern":":fJ8Mg_9fC","name":"visual-archive"}}`,
          },
        },
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { ot as __FramerMetadata__, $ as default, Y as queryParamNames };
//# sourceMappingURL=8czBeFpbj-kMPcheZiQs_yBHrQNSdc0iX1ZsQsTw8KQ.B4oqSZzD.mjs.map
