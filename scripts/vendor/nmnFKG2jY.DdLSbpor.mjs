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
  w as ee,
} from "./react.iNMCLRE-.mjs";
import { M as u, i as d, o as f, t as p } from "./motion.BnyVzGcg.mjs";
import {
  A as m,
  I as h,
  L as g,
  O as _,
  Q as v,
  R as y,
  S as b,
  T as x,
  W as S,
  _t as te,
  a as C,
  dt as w,
  it as T,
  k as E,
  r as D,
  rt as ne,
  u as re,
  vt as O,
  w as k,
  x as A,
} from "./framer.6pQtWwyR.mjs";
var j,
  M,
  N,
  P = e(() => {
    (S(),
      E.loadFonts([`GF;BenchNine-regular`, `GF;BenchNine-700`]),
      (j = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `BenchNine`,
              source: `google`,
              style: `normal`,
              uiFamilyName: `BenchNine`,
              url: `../../assets/fonts/ahcbv8612zF4jxrwMosrUsN1jU2gog.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `BenchNine`,
              source: `google`,
              style: `normal`,
              uiFamilyName: `BenchNine`,
              url: `https://fonts.gstatic.com/s/benchnine/v17/ahcev8612zF4jxrwMosT6-xRgGa8q0v8ag.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (M = [
        `.framer-mjXe5 .framer-styles-preset-o70wwq:not(.rich-text-wrapper), .framer-mjXe5 .framer-styles-preset-o70wwq.rich-text-wrapper h2 { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 21px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: 0.01em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-mjXe5 .framer-styles-preset-o70wwq:not(.rich-text-wrapper), .framer-mjXe5 .framer-styles-preset-o70wwq.rich-text-wrapper h2 { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: 0.01em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-mjXe5 .framer-styles-preset-o70wwq:not(.rich-text-wrapper), .framer-mjXe5 .framer-styles-preset-o70wwq.rich-text-wrapper h2 { --framer-font-family: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-family-bold: "BenchNine", "BenchNine Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 17px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: 0.01em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, #f2f0ea); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (N = `framer-mjXe5`));
  });
function F(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var I,
  L,
  R,
  z,
  B,
  V,
  ie,
  H,
  ae,
  U,
  W,
  G,
  K = e(() => {
    (l(),
      S(),
      p(),
      ee(),
      P(),
      (I = { DIjc1HAWZ: { hover: !0 }, O_jJWBtWt: { hover: !0 } }),
      (L = [`DIjc1HAWZ`, `O_jJWBtWt`]),
      (R = `framer-7uAzD`),
      (z = { DIjc1HAWZ: `framer-v-1dixvla`, O_jJWBtWt: `framer-v-5sqd75` }),
      (B = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (V = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (ie = ({ value: e, children: n }) => {
        let r = t(f),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(f.Provider, { value: o, children: n });
      }),
      (H = { "Variant 1": `DIjc1HAWZ`, "Variant 2": `O_jJWBtWt` }),
      (ae = u.create(r)),
      (U = ({
        amount: e,
        height: t,
        id: n,
        image: r,
        mouseEnter: i,
        title: a,
        width: o,
        ...s
      }) => ({
        ...s,
        KRmb4nBXY: i ?? s.KRmb4nBXY,
        L_Y0O5igG: r ??
          s.L_Y0O5igG ?? {
            alt: `Official poster: Maha Navratri 2023`,
            pixelHeight: 1600,
            pixelWidth: 800,
            src: `/assets/masshaw/strip-navaratri-2023.webp`,

          },
        variant: H[s.variant] ?? s.variant ?? `DIjc1HAWZ`,
        wZJnq3WdF: a ?? s.wZJnq3WdF ?? `BEFORE MIDNIGHT`,
        xwj2AzWc7: e ?? s.xwj2AzWc7 ?? `01  `,
      })),
      (W = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (G = O(
        c(function (e, t) {
          let a = i(null),
            c = t ?? a,
            l = n(),
            { activeLocale: ee, setLocale: f } = w(),
            p = T(),
            {
              style: m,
              className: h,
              layoutId: g,
              variant: v,
              xwj2AzWc7: b,
              wZJnq3WdF: x,
              L_Y0O5igG: S,
              KRmb4nBXY: C,
              ...E
            } = U(e),
            {
              baseVariant: D,
              classNames: O,
              clearLoadingGesture: k,
              gestureHandlers: j,
              gestureVariant: M,
              isLoading: P,
              setGestureState: H,
              setVariant: G,
              variants: K,
            } = te({
              cycleOrder: L,
              defaultVariant: `DIjc1HAWZ`,
              enabledGestures: I,
              ref: c,
              variant: v,
              variantClassNames: z,
            }),
            q = W(e, K),
            { activeVariantCallback: J, delay: oe } = ne(D),
            Y = J(async (...e) => {
              if ((H({ isHovered: !0 }), C && (await C(...e)) === !1)) return !1;
            }),
            X = _(R, N);
          return s(d, {
            id: g ?? l,
            children: s(ae, {
              animate: K,
              initial: !1,
              children: s(ie, {
                value: B,
                children: s(u.div, {
                  ...E,
                  ...j,
                  className: _(X, `framer-1dixvla`, h, O),
                  "data-framer-name": `Variant 1`,
                  "data-highlight": !0,
                  layoutDependency: q,
                  layoutId: `DIjc1HAWZ`,
                  onMouseEnter: Y,
                  ref: c,
                  style: { ...m },
                  ...F(
                    {
                      "DIjc1HAWZ-hover": { "data-framer-name": void 0 },
                      "O_jJWBtWt-hover": { "data-framer-name": void 0 },
                      O_jJWBtWt: { "data-framer-name": `Variant 2` },
                    },
                    D,
                    M
                  ),
                  children: o(re, {
                    background: {
                      alt: ``,
                      fit: `fill`,
                      intrinsicHeight: 1536,
                      intrinsicWidth: 2752,
                      loading: y(
                        (p?.y || 0) +
                          0 +
                          (((p?.height || 500) -
                            0 -
                            (Math.max(0, ((p?.height || 500) - 0 - 0) / 1) * 1 + 0)) /
                            2 +
                            0 +
                            0)
                      ),
                      pixelHeight: 1536,
                      pixelWidth: 2752,
                      sizes: p?.width || `100vw`,
                      ...V(S),
                    },
                    className: `framer-aeynwl`,
                    layoutDependency: q,
                    layoutId: `c_fFb7dgN`,
                    style: { filter: `none`, WebkitFilter: `none` },
                    variants: {
                      "DIjc1HAWZ-hover": { filter: `saturate(0)`, WebkitFilter: `saturate(0)` },
                      "O_jJWBtWt-hover": { filter: `saturate(1)`, WebkitFilter: `saturate(1)` },
                      O_jJWBtWt: { filter: `saturate(0)`, WebkitFilter: `saturate(0)` },
                    },
                    children: [
                      s(A, {
                        __fromCanvasComponent: !0,
                        children: s(r, {
                          children: s(u.p, {
                            className: `framer-styles-preset-o70wwq`,
                            "data-styles-preset": `zeiNmuG8P`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-1of0zx5, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                            },
                            children: `01  `,
                          }),
                        }),
                        className: `framer-1d2l8ul`,
                        fonts: [`Inter`],
                        layoutDependency: q,
                        layoutId: `XSyHhqquQ`,
                        style: {
                          "--extracted-1of0zx5": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        text: b,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      s(A, {
                        __fromCanvasComponent: !0,
                        children: s(r, {
                          children: s(u.p, {
                            className: `framer-styles-preset-o70wwq`,
                            "data-styles-preset": `zeiNmuG8P`,
                            dir: `auto`,
                            children: `BEFORE MIDNIGHT`,
                          }),
                        }),
                        className: `framer-qnkri6`,
                        fonts: [`Inter`],
                        layoutDependency: q,
                        layoutId: `MQ2ClRJkV`,
                        style: {
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        text: x,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      s(u.div, {
                        className: `framer-1fy6vzd`,
                        layoutDependency: q,
                        layoutId: `CGwGn6ibw`,
                        style: {
                          backgroundColor: `rgb(8, 8, 8)`,
                          mask: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0, 0, 0, 0.87931) 48%, rgba(0,0,0,1) 100%) add`,
                          WebkitMask: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0, 0, 0, 0.87931) 48%, rgba(0,0,0,1) 100%) add`,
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
          `.framer-7uAzD.framer-1l889s8, .framer-7uAzD .framer-1l889s8 { display: block; }`,
          `.framer-7uAzD.framer-1dixvla { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 500px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 174px; }`,
          `.framer-7uAzD .framer-aeynwl { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 14px; height: 1px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-7uAzD .framer-1d2l8ul, .framer-7uAzD .framer-qnkri6 { flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 2; }`,
          `.framer-7uAzD .framer-1fy6vzd { align-content: flex-start; align-items: flex-start; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 48px; justify-content: flex-end; left: 0px; overflow: visible; padding: 5px; position: absolute; right: 0px; z-index: 1; }`,
          ...M,
        ],
        `framer-7uAzD`
      )),
      (G.displayName = `image`),
      (G.defaultProps = { height: 500, width: 174 }),
      x(G, {
        variant: {
          options: [`DIjc1HAWZ`, `O_jJWBtWt`],
          optionTitles: [`Variant 1`, `Variant 2`],
          title: `Variant`,
          type: C.Enum,
        },
        xwj2AzWc7: { defaultValue: `01  `, displayTextArea: !1, title: `Amount`, type: C.String },
        onxwj2AzWc7Change: { changes: `xwj2AzWc7`, type: C.ChangeHandler },
        wZJnq3WdF: {
          defaultValue: `BEFORE MIDNIGHT`,
          displayTextArea: !1,
          title: `Title`,
          type: C.String,
        },
        onwZJnq3WdFChange: { changes: `wZJnq3WdF`, type: C.ChangeHandler },
        L_Y0O5igG: {
          __defaultAssetReference: `data:framer/asset-reference,u0cYSkaDDQXVdAebFGaPdx1Q.jpg?originalFilename=Gemini_Generated_Image_pnw8ddpnw8ddpnw8.jpg&width=2752&height=1536`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,u0cYSkaDDQXVdAebFGaPdx1Q.jpg?originalFilename=Gemini_Generated_Image_pnw8ddpnw8ddpnw8.jpg&width=2752&height=1536`,
          },
          title: `Image`,
          type: C.ResponsiveImage,
        },
        KRmb4nBXY: { title: `Mouse Enter`, type: C.EventHandler },
      }),
      k(
        G,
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
          ...g(j),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function q(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var J,
  oe,
  Y,
  X,
  se,
  Z,
  Q,
  ce,
  le,
  ue,
  de,
  fe,
  $,
  pe = e(() => {
    (l(),
      S(),
      p(),
      ee(),
      K(),
      (J = h(G)),
      (oe = [
        `hciU6i8xX`,
        `oOvYa2rwk`,
        `m_B8Mpotz`,
        `b7iPqsAT0`,
        `CSBkK0YFY`,
        `F8O5WMwcN`,
        `etxRHfZMI`,
        `CbVPYgZOT`,
      ]),
      (Y = `framer-cp9ce`),
      (X = {
        b7iPqsAT0: `framer-v-nmnjm5`,
        CbVPYgZOT: `framer-v-1j9ic07`,
        CSBkK0YFY: `framer-v-u9ta9l`,
        etxRHfZMI: `framer-v-gqhi9a`,
        F8O5WMwcN: `framer-v-1rsa605`,
        hciU6i8xX: `framer-v-6y284i`,
        m_B8Mpotz: `framer-v-1idyk9z`,
        oOvYa2rwk: `framer-v-xmcefa`,
      }),
      (se = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = (e, t) => {
        if (!(!e || typeof e != `object`)) return { ...e, alt: t };
      }),
      (ce = ({ value: e, children: n }) => {
        let r = t(f),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(f.Provider, { value: o, children: n });
      }),
      (le = {
        "Variant 1": `hciU6i8xX`,
        "Variant 2": `oOvYa2rwk`,
        "Variant 3": `m_B8Mpotz`,
        "Variant 4": `b7iPqsAT0`,
        "Variant 5": `CSBkK0YFY`,
        "Variant 6": `F8O5WMwcN`,
        "Variant 7": `etxRHfZMI`,
        "Variant for Mob": `CbVPYgZOT`,
      }),
      (ue = u.create(r)),
      (de = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: le[r.variant] ?? r.variant ?? `hciU6i8xX`,
      })),
      (fe = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = O(
        c(function (e, t) {
          let r = i(null),
            a = t ?? r,
            c = n(),
            { activeLocale: l, setLocale: ee } = w(),
            f = T(),
            { style: p, className: m, layoutId: h, variant: g, ...v } = de(e),
            {
              baseVariant: y,
              classNames: x,
              clearLoadingGesture: S,
              gestureHandlers: C,
              gestureVariant: E,
              isLoading: re,
              setGestureState: O,
              setVariant: k,
              variants: A,
            } = te({
              cycleOrder: oe,
              defaultVariant: `hciU6i8xX`,
              ref: a,
              variant: g,
              variantClassNames: X,
            }),
            j = fe(e, A),
            { activeVariantCallback: M, delay: N } = ne(y),
            P = M(async (...e) => {
              k(`oOvYa2rwk`);
            }),
            F = M(async (...e) => {
              k(`hciU6i8xX`);
            }),
            I = M(async (...e) => {
              k(`m_B8Mpotz`);
            }),
            L = M(async (...e) => {
              k(`b7iPqsAT0`);
            }),
            R = M(async (...e) => {
              k(`CSBkK0YFY`);
            }),
            z = M(async (...e) => {
              k(`F8O5WMwcN`);
            }),
            B = M(async (...e) => {
              k(`etxRHfZMI`);
            }),
            V = _(Y);
          return s(d, {
            id: h ?? c,
            children: s(ue, {
              animate: A,
              initial: !1,
              children: s(ce, {
                value: se,
                children: o(u.div, {
                  ...v,
                  ...C,
                  className: _(V, `framer-6y284i`, m, x),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: j,
                  layoutId: `hciU6i8xX`,
                  ref: a,
                  style: { ...p },
                  ...q(
                    {
                      b7iPqsAT0: { "data-framer-name": `Variant 4` },
                      CbVPYgZOT: { "data-framer-name": `Variant for Mob` },
                      CSBkK0YFY: { "data-framer-name": `Variant 5` },
                      etxRHfZMI: { "data-framer-name": `Variant 7` },
                      F8O5WMwcN: { "data-framer-name": `Variant 6` },
                      m_B8Mpotz: { "data-framer-name": `Variant 3` },
                      oOvYa2rwk: { "data-framer-name": `Variant 2` },
                    },
                    y,
                    E
                  ),
                  children: [
                    s(D, {
                      height: 500,
                      width: `max((${f?.width || `100vw`} - 105px) / 6, 1px)`,
                      y: (f?.y || 0) + (0 + ((f?.height || 500) - 0 - 500) / 2),
                      ...q(
                        {
                          b7iPqsAT0: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          CbVPYgZOT: {
                            width: f?.width || `100vw`,
                            y: (f?.y || 0) + 0 + (((f?.height || 3105) - 0 - 3105) / 2 + 0 + 0),
                          },
                          CSBkK0YFY: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          etxRHfZMI: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          F8O5WMwcN: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          m_B8Mpotz: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          oOvYa2rwk: { width: `max((${f?.width || `100vw`} - 105px) / 3.5, 1px)` },
                        },
                        y,
                        E
                      ),
                      children: s(b, {
                        className: `framer-1yzc3sh-container`,
                        layoutDependency: j,
                        layoutId: `XLIC5AxYy-container`,
                        nodeId: `XLIC5AxYy`,
                        rendersWithMotion: !0,
                        scopeId: `nmnFKG2jY`,
                        children: s(G, {
                          height: `100%`,
                          id: `XLIC5AxYy`,
                          KRmb4nBXY: P,
                          layoutId: `XLIC5AxYy`,
                          style: { height: `100%`, width: `100%` },
                          variant: Z(`DIjc1HAWZ`),
                          width: `100%`,
                          wZJnq3WdF: `MAHA NAVRATRI 2023`,
                          xwj2AzWc7: `01  `,
                          ...q(
                            {
                              b7iPqsAT0: { KRmb4nBXY: F },
                              CbVPYgZOT: { KRmb4nBXY: void 0 },
                              CSBkK0YFY: { KRmb4nBXY: F },
                              etxRHfZMI: { KRmb4nBXY: F },
                              F8O5WMwcN: { KRmb4nBXY: F },
                              oOvYa2rwk: { KRmb4nBXY: F },
                            },
                            y,
                            E
                          ),
                        }),
                      }),
                    }),
                    s(D, {
                      height: 500,
                      width: `max((${f?.width || `100vw`} - 105px) / 6, 1px)`,
                      y: (f?.y || 0) + (0 + ((f?.height || 500) - 0 - 500) / 2),
                      ...q(
                        {
                          b7iPqsAT0: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          CbVPYgZOT: {
                            width: f?.width || `100vw`,
                            y: (f?.y || 0) + 0 + (((f?.height || 3105) - 0 - 3105) / 2 + 500 + 21),
                          },
                          CSBkK0YFY: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          etxRHfZMI: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          F8O5WMwcN: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          m_B8Mpotz: { width: `max((${f?.width || `100vw`} - 105px) / 3.5, 1px)` },
                          oOvYa2rwk: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                        },
                        y,
                        E
                      ),
                      children: s(b, {
                        className: `framer-pgvl02-container`,
                        layoutDependency: j,
                        layoutId: `jqtjGGkZj-container`,
                        nodeId: `jqtjGGkZj`,
                        rendersWithMotion: !0,
                        scopeId: `nmnFKG2jY`,
                        children: s(G, {
                          height: `100%`,
                          id: `jqtjGGkZj`,
                          KRmb4nBXY: I,
                          L_Y0O5igG: Q(
                            {
                              pixelHeight: 1600,
                              pixelWidth: 800,
                              src: `/assets/masshaw/strip-new-year-2023.webp`,

                            },
                            `Official poster: New Year Bash 2023`
                          ),
                          layoutId: `jqtjGGkZj`,
                          style: { height: `100%`, width: `100%` },
                          variant: Z(`O_jJWBtWt`),
                          width: `100%`,
                          wZJnq3WdF: `NEW YEAR BASH 2023`,
                          xwj2AzWc7: `02 `,
                          ...q({ CbVPYgZOT: { KRmb4nBXY: void 0 } }, y, E),
                        }),
                      }),
                    }),
                    s(D, {
                      height: 500,
                      width: `max((${f?.width || `100vw`} - 105px) / 6, 1px)`,
                      y: (f?.y || 0) + (0 + ((f?.height || 500) - 0 - 500) / 2),
                      ...q(
                        {
                          b7iPqsAT0: { width: `max((${f?.width || `100vw`} - 105px) / 3.5, 1px)` },
                          CbVPYgZOT: {
                            width: f?.width || `100vw`,
                            y: (f?.y || 0) + 0 + (((f?.height || 3105) - 0 - 3105) / 2 + 1e3 + 42),
                          },
                          CSBkK0YFY: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          etxRHfZMI: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          F8O5WMwcN: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          m_B8Mpotz: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          oOvYa2rwk: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                        },
                        y,
                        E
                      ),
                      children: s(b, {
                        className: `framer-17v69fi-container`,
                        layoutDependency: j,
                        layoutId: `cIVguoeJx-container`,
                        nodeId: `cIVguoeJx`,
                        rendersWithMotion: !0,
                        scopeId: `nmnFKG2jY`,
                        children: s(G, {
                          height: `100%`,
                          id: `cIVguoeJx`,
                          KRmb4nBXY: L,
                          L_Y0O5igG: Q(
                            {
                              pixelHeight: 1600,
                              pixelWidth: 800,
                              src: `/assets/masshaw/strip-holi-2022.webp`,

                            },
                            `Official poster: Holi Bash 2022`
                          ),
                          layoutId: `cIVguoeJx`,
                          style: { height: `100%`, width: `100%` },
                          variant: Z(`DIjc1HAWZ`),
                          width: `100%`,
                          wZJnq3WdF: `HOLI BASH 2022`,
                          xwj2AzWc7: `03  `,
                          ...q({ CbVPYgZOT: { KRmb4nBXY: void 0 } }, y, E),
                        }),
                      }),
                    }),
                    s(D, {
                      height: 500,
                      width: `max((${f?.width || `100vw`} - 105px) / 6, 1px)`,
                      y: (f?.y || 0) + (0 + ((f?.height || 500) - 0 - 500) / 2),
                      ...q(
                        {
                          b7iPqsAT0: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          CbVPYgZOT: {
                            width: f?.width || `100vw`,
                            y: (f?.y || 0) + 0 + (((f?.height || 3105) - 0 - 3105) / 2 + 1500 + 63),
                          },
                          CSBkK0YFY: { width: `max((${f?.width || `100vw`} - 105px) / 3.5, 1px)` },
                          etxRHfZMI: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          F8O5WMwcN: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          m_B8Mpotz: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          oOvYa2rwk: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                        },
                        y,
                        E
                      ),
                      children: s(b, {
                        className: `framer-1vophcc-container`,
                        layoutDependency: j,
                        layoutId: `taZjoykBe-container`,
                        nodeId: `taZjoykBe`,
                        rendersWithMotion: !0,
                        scopeId: `nmnFKG2jY`,
                        children: s(G, {
                          height: `100%`,
                          id: `taZjoykBe`,
                          KRmb4nBXY: R,
                          L_Y0O5igG: Q(
                            {
                              pixelHeight: 1600,
                              pixelWidth: 800,
                              src: `/assets/masshaw/strip-navratri-2022.webp`,

                            },
                            `Official poster: Maha Navratri 2022`
                          ),
                          layoutId: `taZjoykBe`,
                          style: { height: `100%`, width: `100%` },
                          variant: Z(`DIjc1HAWZ`),
                          width: `100%`,
                          wZJnq3WdF: `MAHA NAVRATRI 2022`,
                          xwj2AzWc7: `04  `,
                          ...q({ CbVPYgZOT: { KRmb4nBXY: void 0 } }, y, E),
                        }),
                      }),
                    }),
                    s(D, {
                      height: 500,
                      width: `max((${f?.width || `100vw`} - 105px) / 6, 1px)`,
                      y: (f?.y || 0) + (0 + ((f?.height || 500) - 0 - 500) / 2),
                      ...q(
                        {
                          b7iPqsAT0: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          CbVPYgZOT: {
                            width: f?.width || `100vw`,
                            y: (f?.y || 0) + 0 + (((f?.height || 3105) - 0 - 3105) / 2 + 2e3 + 84),
                          },
                          CSBkK0YFY: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          etxRHfZMI: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          F8O5WMwcN: { width: `max((${f?.width || `100vw`} - 105px) / 3.5, 1px)` },
                          m_B8Mpotz: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          oOvYa2rwk: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                        },
                        y,
                        E
                      ),
                      children: s(b, {
                        className: `framer-1yu6xdb-container`,
                        layoutDependency: j,
                        layoutId: `eZheSsg2X-container`,
                        nodeId: `eZheSsg2X`,
                        rendersWithMotion: !0,
                        scopeId: `nmnFKG2jY`,
                        children: s(G, {
                          height: `100%`,
                          id: `eZheSsg2X`,
                          KRmb4nBXY: z,
                          L_Y0O5igG: Q(
                            {
                              pixelHeight: 1600,
                              pixelWidth: 800,
                              src: `/assets/masshaw/strip-war-of-the-djs.webp`,

                            },
                            `Official poster: War Of The Djs`
                          ),
                          layoutId: `eZheSsg2X`,
                          style: { height: `100%`, width: `100%` },
                          variant: Z(`O_jJWBtWt`),
                          width: `100%`,
                          wZJnq3WdF: `WAR OF THE DJS`,
                          xwj2AzWc7: `05  `,
                          ...q({ CbVPYgZOT: { KRmb4nBXY: void 0 } }, y, E),
                        }),
                      }),
                    }),
                    s(D, {
                      height: 500,
                      width: `max((${f?.width || `100vw`} - 105px) / 6, 1px)`,
                      y: (f?.y || 0) + (0 + ((f?.height || 500) - 0 - 500) / 2),
                      ...q(
                        {
                          b7iPqsAT0: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          CbVPYgZOT: {
                            width: f?.width || `100vw`,
                            y:
                              (f?.y || 0) + 0 + (((f?.height || 3105) - 0 - 3105) / 2 + 2500 + 105),
                          },
                          CSBkK0YFY: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          etxRHfZMI: { width: `max((${f?.width || `100vw`} - 105px) / 3.5, 1px)` },
                          F8O5WMwcN: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          m_B8Mpotz: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                          oOvYa2rwk: { width: `max((${f?.width || `100vw`} - 105px) / 7, 1px)` },
                        },
                        y,
                        E
                      ),
                      children: s(b, {
                        className: `framer-ehc889-container`,
                        layoutDependency: j,
                        layoutId: `WGst_GAT_-container`,
                        nodeId: `WGst_GAT_`,
                        rendersWithMotion: !0,
                        scopeId: `nmnFKG2jY`,
                        children: s(G, {
                          height: `100%`,
                          id: `WGst_GAT_`,
                          KRmb4nBXY: B,
                          L_Y0O5igG: Q(
                            {
                              pixelHeight: 1600,
                              pixelWidth: 800,


                              src: `/assets/masshaw/strip-ilaiyaraaja.webp`,

                            },
                            `Official poster: Ilaiyaraaja, Goa`
                          ),
                          layoutId: `WGst_GAT_`,
                          style: { height: `100%`, width: `100%` },
                          variant: Z(`O_jJWBtWt`),
                          width: `100%`,
                          wZJnq3WdF: `ILAIYARAAJA, GOA`,
                          xwj2AzWc7: `06 `,
                          ...q({ CbVPYgZOT: { KRmb4nBXY: void 0 } }, y, E),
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
          `.framer-cp9ce.framer-8364j1, .framer-cp9ce .framer-8364j1 { display: block; }`,
          `.framer-cp9ce.framer-6y284i { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 21px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1146px; }`,
          `.framer-cp9ce .framer-1yzc3sh-container, .framer-cp9ce .framer-pgvl02-container, .framer-cp9ce .framer-17v69fi-container, .framer-cp9ce .framer-1vophcc-container, .framer-cp9ce .framer-1yu6xdb-container, .framer-cp9ce .framer-ehc889-container { flex: 1 0 0px; height: 500px; position: relative; width: 1px; }`,
          `.framer-cp9ce.framer-v-xmcefa .framer-1yzc3sh-container, .framer-cp9ce.framer-v-1idyk9z .framer-pgvl02-container, .framer-cp9ce.framer-v-nmnjm5 .framer-17v69fi-container, .framer-cp9ce.framer-v-u9ta9l .framer-1vophcc-container, .framer-cp9ce.framer-v-1rsa605 .framer-1yu6xdb-container, .framer-cp9ce.framer-v-gqhi9a .framer-ehc889-container { flex: 2 0 0px; }`,
          `.framer-cp9ce.framer-v-1j9ic07.framer-6y284i { flex-direction: column; }`,
          `.framer-cp9ce.framer-v-1j9ic07 .framer-1yzc3sh-container, .framer-cp9ce.framer-v-1j9ic07 .framer-pgvl02-container, .framer-cp9ce.framer-v-1j9ic07 .framer-17v69fi-container, .framer-cp9ce.framer-v-1j9ic07 .framer-1vophcc-container, .framer-cp9ce.framer-v-1j9ic07 .framer-1yu6xdb-container, .framer-cp9ce.framer-v-1j9ic07 .framer-ehc889-container { flex: none; width: 100%; }`,
        ],
        `framer-cp9ce`
      )),
      ($.displayName = `cards`),
      ($.defaultProps = { height: 500, width: 1146 }),
      x($, {
        variant: {
          options: [
            `hciU6i8xX`,
            `oOvYa2rwk`,
            `m_B8Mpotz`,
            `b7iPqsAT0`,
            `CSBkK0YFY`,
            `F8O5WMwcN`,
            `etxRHfZMI`,
            `CbVPYgZOT`,
          ],
          optionTitles: [
            `Variant 1`,
            `Variant 2`,
            `Variant 3`,
            `Variant 4`,
            `Variant 5`,
            `Variant 6`,
            `Variant 7`,
            `Variant for Mob`,
          ],
          title: `Variant`,
          type: C.Enum,
        },
      }),
      k($, [{ explicitInter: !0, fonts: [] }, ...J], { supportsExplicitInterCodegen: !0 }),
      ($.loader = { load: (e, t) => v([() => m(G, {}, t)], t) }));
  });
export { j as a, M as i, pe as n, P as o, N as r, $ as t };
//# sourceMappingURL=nmnFKG2jY.DdLSbpor.mjs.map
