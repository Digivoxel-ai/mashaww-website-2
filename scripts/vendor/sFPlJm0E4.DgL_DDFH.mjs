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
import { M as u, i as te, o as d, t as f } from "./motion.BnyVzGcg.mjs";
import {
  A as p,
  I as m,
  L as h,
  O as g,
  Q as _,
  R as v,
  S as y,
  T as b,
  W as x,
  _t as ne,
  a as S,
  dt as re,
  it as ie,
  r as C,
  rt as ae,
  u as w,
  vt as T,
  w as E,
  x as D,
} from "./framer.6pQtWwyR.mjs";
import {
  S as O,
  _ as k,
  g as A,
  h as oe,
  m as j,
  p as M,
  v as N,
  x as se,
} from "./shared-lib.CDMvOAQt.mjs";
import { _ as ce, b as P, v as F, y as I } from "./QR5fLLhvL.C26gOWoa.mjs";
import { i as le, n as L, r as R, t as ue } from "./WEcFsFZzu.pQrhj4D1.mjs";
function z(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var B,
  de,
  V,
  H,
  fe,
  pe,
  U,
  W,
  G,
  K,
  me,
  q,
  he = e(() => {
    (l(),
      x(),
      f(),
      ee(),
      O(),
      N(),
      P(),
      le(),
      j(),
      (B = m(M)),
      (de = { qnUnOUwsz: { hover: !0 } }),
      (V = `framer-6fPxD`),
      (H = { qnUnOUwsz: `framer-v-1mai0fv` }),
      (fe = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (pe = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (U = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (W = ({ value: e, children: n }) => {
        let r = t(d),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(d.Provider, { value: o, children: n });
      }),
      (G = u.create(r)),
      (K = ({
        height: e,
        id: t,
        image: n,
        link: r,
        number: i,
        title: a,
        title2: o,
        title3: s,
        width: c,
        ...l
      }) => ({
        ...l,
        DTaE1ufMU: r ?? l.DTaE1ufMU,
        EhYKjbS6V: i ?? l.EhYKjbS6V ?? `17.07.26`,
        oCYz6VNfU: o ?? l.oCYz6VNfU ?? `CAIRO  EGYPT`,
        tHp_efUQs: a ?? l.tHp_efUQs ?? `masshaw 023`,
        WXG5u93D_: s ?? l.WXG5u93D_ ?? `SOLD OUT`,
        yzFhMbJ6s: n ??
          l.yzFhMbJ6s ?? {
            alt: ``,
            pixelHeight: 1536,
            pixelWidth: 2752,
            src: `../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?width=2752&height=1536`,
            srcSet: `../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg 2048w,../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?width=2752&height=1536 2752w`,
          },
      })),
      (me = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = T(
        c(function (e, t) {
          let a = i(null),
            c = t ?? a,
            l = n(),
            { activeLocale: ee, setLocale: d } = re(),
            f = ie(),
            {
              style: p,
              className: m,
              layoutId: h,
              variant: _,
              yzFhMbJ6s: b,
              tHp_efUQs: x,
              oCYz6VNfU: S,
              EhYKjbS6V: ae,
              WXG5u93D_: T,
              DTaE1ufMU: E,
              ...O
            } = K(e),
            {
              baseVariant: k,
              classNames: A,
              clearLoadingGesture: j,
              gestureHandlers: N,
              gestureVariant: P,
              isLoading: F,
              setGestureState: I,
              setVariant: le,
              variants: L,
            } = ne({
              defaultVariant: `qnUnOUwsz`,
              enabledGestures: de,
              ref: c,
              variant: _,
              variantClassNames: H,
            }),
            R = me(e, L),
            B = g(V, oe, ce, ue);
          return s(te, {
            id: h ?? l,
            children: s(G, {
              animate: L,
              initial: !1,
              children: s(W, {
                value: pe,
                children: o(w, {
                  ...O,
                  ...N,
                  background: {
                    alt: ``,
                    fit: `fill`,
                    intrinsicHeight: 1536,
                    intrinsicWidth: 2752,
                    loading: v(f?.y || 0),
                    pixelHeight: 1536,
                    pixelWidth: 2752,
                    sizes: f?.width || `100vw`,
                    ...fe(b),
                  },
                  className: g(B, `framer-1mai0fv`, m, A),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: R,
                  layoutId: `qnUnOUwsz`,
                  ref: c,
                  style: { filter: `saturate(0)`, WebkitFilter: `saturate(0)`, ...p },
                  variants: {
                    "qnUnOUwsz-hover": { filter: `saturate(1)`, WebkitFilter: `saturate(1)` },
                  },
                  ...z({ "qnUnOUwsz-hover": { "data-framer-name": void 0 } }, k, P),
                  children: [
                    s(u.div, {
                      className: `framer-19wzdpf`,
                      "data-border": !0,
                      layoutDependency: R,
                      layoutId: `imy8B7bmN`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `rgb(8, 8, 8)`,
                      },
                      children: s(D, {
                        __fromCanvasComponent: !0,
                        children: s(r, {
                          children: s(u.p, {
                            className: `framer-styles-preset-1jbvytf${T === `UPCOMING` ? ` mh-live` : ``}`,
                            "data-styles-preset": `fKPd4S2BO`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                            },
                            children: `SOLD OUT`,
                          }),
                        }),
                        className: `framer-j6teab`,
                        fonts: [`Inter`],
                        layoutDependency: R,
                        layoutId: `uYuaL8U15`,
                        style: {
                          "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        text: T,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    }),
                    o(u.div, {
                      className: `framer-4hq74q`,
                      layoutDependency: R,
                      layoutId: `lHRQOutX4`,
                      children: [
                        s(D, {
                          __fromCanvasComponent: !0,
                          children: s(r, {
                            children: s(u.h3, {
                              className: `framer-styles-preset-f84m8b`,
                              "data-styles-preset": `PxT2sfwTw`,
                              dir: `auto`,
                              children: `masshaw 023`,
                            }),
                          }),
                          className: `framer-1ghhkc6`,
                          fonts: [`Inter`],
                          layoutDependency: R,
                          layoutId: `vyudwJjJs`,
                          style: {
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: x,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        s(D, {
                          __fromCanvasComponent: !0,
                          children: s(r, {
                            children: s(u.p, {
                              className: `framer-styles-preset-681nve`,
                              "data-styles-preset": `WEcFsFZzu`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                              },
                              children: `CAIRO  EGYPT`,
                            }),
                          }),
                          className: `framer-zhq2tz`,
                          fonts: [`Inter`],
                          layoutDependency: R,
                          layoutId: `CMyZrPJoJ`,
                          style: {
                            "--extracted-gdpscs": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: S,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        s(D, {
                          __fromCanvasComponent: !0,
                          children: s(r, {
                            children: s(u.p, {
                              className: `framer-styles-preset-681nve`,
                              "data-styles-preset": `WEcFsFZzu`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                              },
                              children: `17.07.26`,
                            }),
                          }),
                          className: `framer-1guif0w`,
                          fonts: [`Inter`],
                          layoutDependency: R,
                          layoutId: `V5vTuZeiv`,
                          style: {
                            "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: ae,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        s(C, {
                          height: 38,
                          y: (f?.y || 0) + 14 + 324 + 0 + 110.4,
                          children: s(y, {
                            className: `framer-1wna06q-container`,
                            layoutDependency: R,
                            layoutId: `oxdSWqixH-container`,
                            nodeId: `oxdSWqixH`,
                            rendersWithMotion: !0,
                            scopeId: `dhzymvkYj`,
                            children: s(M, {
                              dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                              EW3uMFtQq: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              GooMqzmQk: `VIEW EVENT`,
                              height: `100%`,
                              id: `oxdSWqixH`,
                              IqENGdYIC: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              JGBxeCQgq: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              k92ig3Lpv: `rgb(0, 0, 0)`,
                              layoutId: `oxdSWqixH`,
                              O8e41ewhb: E,
                              oEL33yU3r: `rgba(186, 221, 255, 0)`,
                              QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              UTJvmsfmN: se,
                              variant: U(`KJjIfO06R`),
                              width: `100%`,
                              wu313NMLQ: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                              Xu_xOEbgX: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                              zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                            }),
                          }),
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
          `.framer-6fPxD.framer-1motoia, .framer-6fPxD .framer-1motoia { display: block; }`,
          `.framer-6fPxD.framer-1mai0fv { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 297px; height: 507px; justify-content: flex-start; overflow: visible; padding: 14px; position: relative; width: 1146px; }`,
          `.framer-6fPxD .framer-19wzdpf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 27px; justify-content: center; overflow: visible; padding: 3px 0px 0px 0px; position: relative; width: 82px; }`,
          `.framer-6fPxD .framer-j6teab, .framer-6fPxD .framer-1ghhkc6, .framer-6fPxD .framer-zhq2tz, .framer-6fPxD .framer-1guif0w { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-6fPxD .framer-4hq74q { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-6fPxD .framer-1wna06q-container { flex: none; height: auto; position: relative; width: auto; }`,
          ...A,
          ...F,
          ...L,
          `.framer-6fPxD[data-border="true"]::after, .framer-6fPxD [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-6fPxD`
      )),
      (q.displayName = `night`),
      (q.defaultProps = { height: 507, width: 1146 }),
      b(q, {
        yzFhMbJ6s: {
          __defaultAssetReference: `data:framer/asset-reference,ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?originalFilename=Gemini_Generated_Image_kfh27ikfh27ikfh2.jpg&width=2752&height=1536`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?originalFilename=Gemini_Generated_Image_kfh27ikfh27ikfh2.jpg&width=2752&height=1536`,
          },
          title: `Image`,
          type: S.ResponsiveImage,
        },
        tHp_efUQs: {
          defaultValue: `masshaw 023`,
          displayTextArea: !1,
          title: `Title`,
          type: S.String,
        },
        ontHp_efUQsChange: { changes: `tHp_efUQs`, type: S.ChangeHandler },
        oCYz6VNfU: {
          defaultValue: `CAIRO  EGYPT`,
          displayTextArea: !1,
          title: `Title 2`,
          type: S.String,
        },
        onoCYz6VNfUChange: { changes: `oCYz6VNfU`, type: S.ChangeHandler },
        EhYKjbS6V: {
          defaultValue: `17.07.26`,
          displayTextArea: !1,
          title: `Number`,
          type: S.String,
        },
        onEhYKjbS6VChange: { changes: `EhYKjbS6V`, type: S.ChangeHandler },
        WXG5u93D_: {
          defaultValue: `SOLD OUT`,
          displayTextArea: !1,
          title: `Title 3`,
          type: S.String,
        },
        onWXG5u93D_Change: { changes: `WXG5u93D_`, type: S.ChangeHandler },
        DTaE1ufMU: { title: `Link`, type: S.Link },
      }),
      E(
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
          ...B,
          ...h(k),
          ...h(I),
          ...h(R),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (q.loader = { load: (e, t) => _([() => p(M, {}, t)], t) }));
  });
function J(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ge,
  _e,
  ve,
  ye,
  be,
  Y,
  X,
  xe,
  Z,
  Se,
  Ce,
  we,
  Q,
  $ = e(() => {
    (l(),
      x(),
      f(),
      ee(),
      N(),
      P(),
      le(),
      j(),
      (ge = m(M)),
      (_e = [`CVs4HXdoS`, `Iz9rwsXQu`, `aVqA_luSO`, `KdpHDs5A1`, `zl16lWwrY`]),
      (ve = `framer-1ZACt`),
      (ye = {
        aVqA_luSO: `framer-v-1t5b92s`,
        CVs4HXdoS: `framer-v-1l8ff5r`,
        Iz9rwsXQu: `framer-v-1bhawsl`,
        KdpHDs5A1: `framer-v-1cry1eh`,
        zl16lWwrY: `framer-v-1g1knbi`,
      }),
      (be = { delay: 0, duration: 0.7, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (Y = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (X = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (xe = ({ value: e, children: n }) => {
        let r = t(d),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(d.Provider, { value: o, children: n });
      }),
      (Z = {
        "Variant 1": `CVs4HXdoS`,
        "Variant 2": `Iz9rwsXQu`,
        "Variant 3": `aVqA_luSO`,
        "Variant 4": `KdpHDs5A1`,
        "Variant 5": `zl16lWwrY`,
      }),
      (Se = u.create(r)),
      (Ce = ({
        dATE1: e,
        dATE2: t,
        date3: n,
        date4: r,
        height: i,
        id: a,
        image1: o,
        image2: s,
        image3: c,
        image4: l,
        location1: ee,
        location2: u,
        lOCATION3: te,
        location4: d,
        title1: f,
        title2: p,
        title3: m,
        title4: h,
        width: g,
        ..._
      }) => ({
        ..._,
        agF43zd2M: c ??
          _.agF43zd2M ?? {
            alt: ``,
            pixelHeight: 1536,
            pixelWidth: 2752,
            src: `https://framerusercontent.com/images/zCi2cCDGeqeY17CUJMhguWKIYE.jpg?width=2752&height=1536`,
            srcSet: `https://framerusercontent.com/images/zCi2cCDGeqeY17CUJMhguWKIYE.jpg?scale-down-to=512&width=2752&height=1536 512w,https://framerusercontent.com/images/zCi2cCDGeqeY17CUJMhguWKIYE.jpg?scale-down-to=1024&width=2752&height=1536 1024w,https://framerusercontent.com/images/zCi2cCDGeqeY17CUJMhguWKIYE.jpg?scale-down-to=2048&width=2752&height=1536 2048w,https://framerusercontent.com/images/zCi2cCDGeqeY17CUJMhguWKIYE.jpg?width=2752&height=1536 2752w`,
          },
        AY7AaME8t: p ?? _.AY7AaME8t ?? `masshaw 023`,
        Ds46Z3j9m: h ?? _.Ds46Z3j9m ?? `masshaw 023`,
        ECWzNyB8L: ee ?? _.ECWzNyB8L ?? `CAIRO  EGYPT`,
        Ep0xB4sR9: t ?? _.Ep0xB4sR9 ?? `17.07.26`,
        iD7TaspXa: m ?? _.iD7TaspXa ?? `masshaw 023`,
        kcnp_iTub: te ?? _.kcnp_iTub ?? `CAIRO EGYPT`,
        PtXdQTBXw: l ??
          _.PtXdQTBXw ?? {
            alt: ``,
            pixelHeight: 1536,
            pixelWidth: 2752,
            src: `https://framerusercontent.com/images/Px7MYyOzwE8uYzcb9RFjwBJdXWU.jpg?width=2752&height=1536`,
            srcSet: `https://framerusercontent.com/images/Px7MYyOzwE8uYzcb9RFjwBJdXWU.jpg?scale-down-to=512&width=2752&height=1536 512w,https://framerusercontent.com/images/Px7MYyOzwE8uYzcb9RFjwBJdXWU.jpg?scale-down-to=1024&width=2752&height=1536 1024w,https://framerusercontent.com/images/Px7MYyOzwE8uYzcb9RFjwBJdXWU.jpg?scale-down-to=2048&width=2752&height=1536 2048w,https://framerusercontent.com/images/Px7MYyOzwE8uYzcb9RFjwBJdXWU.jpg?width=2752&height=1536 2752w`,
          },
        QAmX_AdIW: n ?? _.QAmX_AdIW ?? `17.07.26`,
        RX65Zj_ix: e ?? _.RX65Zj_ix ?? `17.07.26`,
        s5aIz0GTG: f ?? _.s5aIz0GTG ?? `masshaw 023`,
        SlLi_Lgmk: s ??
          _.SlLi_Lgmk ?? {
            alt: ``,
            pixelHeight: 1536,
            pixelWidth: 2752,
            src: `https://framerusercontent.com/images/GgjAR1KWh3HfzP3CCTPcDioRhxc.jpg?width=2752&height=1536`,
            srcSet: `https://framerusercontent.com/images/GgjAR1KWh3HfzP3CCTPcDioRhxc.jpg?scale-down-to=512&width=2752&height=1536 512w,https://framerusercontent.com/images/GgjAR1KWh3HfzP3CCTPcDioRhxc.jpg?scale-down-to=1024&width=2752&height=1536 1024w,https://framerusercontent.com/images/GgjAR1KWh3HfzP3CCTPcDioRhxc.jpg?scale-down-to=2048&width=2752&height=1536 2048w,https://framerusercontent.com/images/GgjAR1KWh3HfzP3CCTPcDioRhxc.jpg?width=2752&height=1536 2752w`,
          },
        t85Oj5xX2: u ?? _.t85Oj5xX2 ?? `CAIRO  EGYPT`,
        UeEY1B2EA: d ?? _.UeEY1B2EA ?? `CAIRO  EGYPT`,
        UWdjLw5mI: o ??
          _.UWdjLw5mI ?? {
            alt: ``,
            pixelHeight: 1536,
            pixelWidth: 2752,
            src: `../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?width=2752&height=1536`,
            srcSet: `../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?scale-down-to=512&width=2752&height=1536 512w,../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?scale-down-to=1024&width=2752&height=1536 1024w,../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg 2048w,../../assets/images/ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?width=2752&height=1536 2752w`,
          },
        variant: Z[_.variant] ?? _.variant ?? `CVs4HXdoS`,
        vnN64K6E2: r ?? _.vnN64K6E2 ?? `17.07.26`,
      })),
      (we = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Q = T(
        c(function (e, t) {
          let a = i(null),
            c = t ?? a,
            l = n(),
            { activeLocale: ee, setLocale: d } = re(),
            f = ie(),
            {
              style: p,
              className: m,
              layoutId: h,
              variant: _,
              s5aIz0GTG: b,
              ECWzNyB8L: x,
              RX65Zj_ix: S,
              UWdjLw5mI: T,
              SlLi_Lgmk: E,
              AY7AaME8t: O,
              t85Oj5xX2: k,
              Ep0xB4sR9: A,
              agF43zd2M: j,
              PtXdQTBXw: N,
              Ds46Z3j9m: se,
              UeEY1B2EA: P,
              vnN64K6E2: F,
              iD7TaspXa: I,
              kcnp_iTub: le,
              QAmX_AdIW: L,
              ...R
            } = Ce(e),
            {
              baseVariant: z,
              classNames: B,
              clearLoadingGesture: de,
              gestureHandlers: V,
              gestureVariant: H,
              isLoading: fe,
              setGestureState: pe,
              setVariant: U,
              variants: W,
            } = ne({
              cycleOrder: _e,
              defaultVariant: `CVs4HXdoS`,
              ref: c,
              variant: _,
              variantClassNames: ye,
            }),
            G = we(e, W),
            { activeVariantCallback: K, delay: me } = ae(z),
            q = K(async (...e) => {
              U(`Iz9rwsXQu`);
            }),
            he = K(async (...e) => {
              U(`aVqA_luSO`);
            }),
            ge = K(async (...e) => {
              U(`KdpHDs5A1`);
            }),
            Z = K(async (...e) => {
              U(`zl16lWwrY`);
            }),
            Q = g(ve, ce, ue, oe),
            $ = () => !![`Iz9rwsXQu`, `aVqA_luSO`, `KdpHDs5A1`, `zl16lWwrY`].includes(z),
            Te = () => !![`aVqA_luSO`, `KdpHDs5A1`, `zl16lWwrY`].includes(z),
            Ee = () => !![`KdpHDs5A1`, `zl16lWwrY`].includes(z),
            De = () => z === `zl16lWwrY`;
          return s(te, {
            id: h ?? l,
            children: s(Se, {
              animate: W,
              initial: !1,
              children: s(xe, {
                value: be,
                children: o(u.div, {
                  ...R,
                  ...V,
                  className: g(Q, `framer-1l8ff5r`, m, B),
                  "data-framer-name": `Variant 1`,
                  layoutDependency: G,
                  layoutId: `CVs4HXdoS`,
                  ref: c,
                  style: { ...p },
                  ...J(
                    {
                      aVqA_luSO: { "data-framer-name": `Variant 3` },
                      Iz9rwsXQu: { "data-framer-name": `Variant 2` },
                      KdpHDs5A1: { "data-framer-name": `Variant 4` },
                      zl16lWwrY: { "data-framer-name": `Variant 5` },
                    },
                    z,
                    H
                  ),
                  children: [
                    s(u.div, {
                      className: `framer-137mjco`,
                      "data-highlight": !0,
                      layoutDependency: G,
                      layoutId: `bIOzay8l9`,
                      onMouseEnter: q,
                      children: o(w, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          intrinsicHeight: 1536,
                          intrinsicWidth: 2752,
                          loading: v(
                            (f?.y || 0) +
                              (0 + ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.15) / 2) +
                              0 +
                              ((((f?.height || 505) - 0) * 0.15 -
                                0 -
                                (Math.max(0, (((f?.height || 505) - 0) * 0.15 - 0 - 0) / 1) * 1 +
                                  0)) /
                                2 +
                                0 +
                                0)
                          ),
                          pixelHeight: 1536,
                          pixelWidth: 2752,
                          sizes: `calc(${f?.width || `100vw`} / 4)`,
                          ...Y(T),
                        },
                        className: `framer-1i25nvb`,
                        layoutDependency: G,
                        layoutId: `feLWo_x7o`,
                        ...J(
                          {
                            aVqA_luSO: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.25) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.25 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(T),
                              },
                            },
                            Iz9rwsXQu: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 1) / 2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 1 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 1 - 0 - 0) / 1) * 1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(T),
                              },
                            },
                            KdpHDs5A1: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.25) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.25 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(T),
                              },
                            },
                            zl16lWwrY: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.25) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.25 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(T),
                              },
                            },
                          },
                          z,
                          H
                        ),
                        children: [
                          $() &&
                            o(u.div, {
                              className: `framer-elu0xg`,
                              layoutDependency: G,
                              layoutId: `MCYwlzoD8`,
                              style: { opacity: 1 },
                              variants: {
                                aVqA_luSO: { opacity: 0 },
                                KdpHDs5A1: { opacity: 0 },
                                zl16lWwrY: { opacity: 0 },
                              },
                              children: [
                                $() &&
                                  s(D, {
                                    __fromCanvasComponent: !0,
                                    children: s(r, {
                                      children: s(u.h3, {
                                        className: `framer-styles-preset-f84m8b`,
                                        "data-styles-preset": `PxT2sfwTw`,
                                        dir: `auto`,
                                        children: `masshaw 023`,
                                      }),
                                    }),
                                    className: `framer-11dr607`,
                                    fonts: [`Inter`],
                                    layoutDependency: G,
                                    layoutId: `v5gayCqcG`,
                                    style: {
                                      "--framer-link-text-color": `rgb(0, 153, 255)`,
                                      "--framer-link-text-decoration": `underline`,
                                    },
                                    text: b,
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                $() &&
                                  s(D, {
                                    __fromCanvasComponent: !0,
                                    children: s(r, {
                                      children: s(u.p, {
                                        className: `framer-styles-preset-681nve`,
                                        "data-styles-preset": `WEcFsFZzu`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                        },
                                        children: `CAIRO  EGYPT`,
                                      }),
                                    }),
                                    className: `framer-iwy1w1`,
                                    fonts: [`Inter`],
                                    layoutDependency: G,
                                    layoutId: `OdIwcByLW`,
                                    style: {
                                      "--extracted-gdpscs": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      "--framer-link-text-color": `rgb(0, 153, 255)`,
                                      "--framer-link-text-decoration": `underline`,
                                    },
                                    text: x,
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                $() &&
                                  s(D, {
                                    __fromCanvasComponent: !0,
                                    children: s(r, {
                                      children: s(u.p, {
                                        className: `framer-styles-preset-681nve`,
                                        "data-styles-preset": `WEcFsFZzu`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                        },
                                        children: `17.07.26`,
                                      }),
                                    }),
                                    className: `framer-1shg1jg`,
                                    fonts: [`Inter`],
                                    layoutDependency: G,
                                    layoutId: `JV37P1G_O`,
                                    style: {
                                      "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                      "--framer-link-text-color": `rgb(0, 153, 255)`,
                                      "--framer-link-text-decoration": `underline`,
                                    },
                                    text: S,
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                $() &&
                                  s(C, {
                                    ...J(
                                      {
                                        aVqA_luSO: {
                                          height: 38,
                                          y:
                                            (f?.y || 0) +
                                            (0 +
                                              ((f?.height || 505) -
                                                0 -
                                                ((f?.height || 505) - 0) * 0.25) /
                                                2) +
                                            0 +
                                            ((((f?.height || 505) - 0) * 0.25 -
                                              0 -
                                              (Math.max(
                                                0,
                                                (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1
                                              ) *
                                                1 +
                                                0)) /
                                              2 +
                                              0 +
                                              0) +
                                            10 +
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1
                                            ) *
                                              1 -
                                              20 -
                                              482.4 +
                                              27 +
                                              307) +
                                            0 +
                                            110.4,
                                        },
                                        Iz9rwsXQu: {
                                          height: 38,
                                          y:
                                            (f?.y || 0) +
                                            (0 +
                                              ((f?.height || 505) -
                                                0 -
                                                ((f?.height || 505) - 0) * 1) /
                                                2) +
                                            0 +
                                            ((((f?.height || 505) - 0) * 1 -
                                              0 -
                                              (Math.max(
                                                0,
                                                (((f?.height || 505) - 0) * 1 - 0 - 0) / 1
                                              ) *
                                                1 +
                                                0)) /
                                              2 +
                                              0 +
                                              0) +
                                            10 +
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 1 - 0 - 0) / 1
                                            ) *
                                              1 -
                                              20 -
                                              482.4 +
                                              27 +
                                              307) +
                                            0 +
                                            110.4,
                                        },
                                        KdpHDs5A1: {
                                          height: 38,
                                          y:
                                            (f?.y || 0) +
                                            (0 +
                                              ((f?.height || 505) -
                                                0 -
                                                ((f?.height || 505) - 0) * 0.25) /
                                                2) +
                                            0 +
                                            ((((f?.height || 505) - 0) * 0.25 -
                                              0 -
                                              (Math.max(
                                                0,
                                                (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1
                                              ) *
                                                1 +
                                                0)) /
                                              2 +
                                              0 +
                                              0) +
                                            10 +
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1
                                            ) *
                                              1 -
                                              20 -
                                              482.4 +
                                              27 +
                                              307) +
                                            0 +
                                            110.4,
                                        },
                                        zl16lWwrY: {
                                          height: 38,
                                          y:
                                            (f?.y || 0) +
                                            (0 +
                                              ((f?.height || 505) -
                                                0 -
                                                ((f?.height || 505) - 0) * 0.25) /
                                                2) +
                                            0 +
                                            ((((f?.height || 505) - 0) * 0.25 -
                                              0 -
                                              (Math.max(
                                                0,
                                                (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1
                                              ) *
                                                1 +
                                                0)) /
                                              2 +
                                              0 +
                                              0) +
                                            10 +
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 0.25 - 0 - 0) / 1
                                            ) *
                                              1 -
                                              20 -
                                              482.4 +
                                              27 +
                                              307) +
                                            0 +
                                            110.4,
                                        },
                                      },
                                      z,
                                      H
                                    ),
                                    children: s(y, {
                                      className: `framer-afv4pq-container`,
                                      layoutDependency: G,
                                      layoutId: `jB2MPBTw1-container`,
                                      nodeId: `jB2MPBTw1`,
                                      rendersWithMotion: !0,
                                      scopeId: `sFPlJm0E4`,
                                      children: s(M, {
                                        dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                        GooMqzmQk: `VIEW NIGHT`,
                                        height: `100%`,
                                        id: `jB2MPBTw1`,
                                        layoutId: `jB2MPBTw1`,
                                        oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                        QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                        variant: X(`KJjIfO06R`),
                                        width: `100%`,
                                        zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                      }),
                                    }),
                                  }),
                              ],
                            }),
                          $() &&
                            s(u.div, {
                              className: `framer-1nkn8cl`,
                              "data-border": !0,
                              layoutDependency: G,
                              layoutId: `HTiQ16pv9`,
                              style: {
                                "--border-bottom-width": `1px`,
                                "--border-color": `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                                "--border-left-width": `1px`,
                                "--border-right-width": `1px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                                backgroundColor: `rgb(8, 8, 8)`,
                                opacity: 1,
                              },
                              variants: {
                                aVqA_luSO: { opacity: 0 },
                                KdpHDs5A1: { opacity: 0 },
                                zl16lWwrY: { opacity: 0 },
                              },
                              children: s(D, {
                                __fromCanvasComponent: !0,
                                children: s(r, {
                                  children: s(u.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                    },
                                    children: `SOLD OUT`,
                                  }),
                                }),
                                className: `framer-mqnuwd`,
                                fonts: [`Inter`],
                                layoutDependency: G,
                                layoutId: `ujpytJ_kI`,
                                style: {
                                  "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                        ],
                      }),
                    }),
                    s(u.div, {
                      className: `framer-p9xmub`,
                      layoutDependency: G,
                      layoutId: `kkgCNpTnW`,
                      ...J({ Iz9rwsXQu: { "data-highlight": !0, onMouseEnter: he } }, z, H),
                      children: o(w, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          intrinsicHeight: 1536,
                          intrinsicWidth: 2752,
                          loading: v(
                            (f?.y || 0) +
                              (0 + ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.3) / 2) +
                              0 +
                              ((((f?.height || 505) - 0) * 0.3 -
                                0 -
                                (Math.max(0, (((f?.height || 505) - 0) * 0.3 - 0 - 0) / 1) * 1 +
                                  0)) /
                                2 +
                                0 +
                                0)
                          ),
                          pixelHeight: 1536,
                          pixelWidth: 2752,
                          sizes: `calc(${f?.width || `100vw`} / 4)`,
                          ...Y(E),
                        },
                        className: `framer-40whgl`,
                        "data-highlight": !0,
                        layoutDependency: G,
                        layoutId: `H8o1oC7uv`,
                        onMouseEnter: he,
                        ...J(
                          {
                            aVqA_luSO: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 1) / 2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 1 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 1 - 0 - 0) / 1) * 1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(E),
                              },
                            },
                            Iz9rwsXQu: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.7) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.7 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.7 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(E),
                              },
                            },
                            KdpHDs5A1: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.5) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.5 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.5 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(E),
                              },
                            },
                            zl16lWwrY: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.5) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.5 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.5 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(E),
                              },
                            },
                          },
                          z,
                          H
                        ),
                        children: [
                          Te() &&
                            s(u.div, {
                              className: `framer-e15oq`,
                              "data-border": !0,
                              layoutDependency: G,
                              layoutId: `EmTKlbf8a`,
                              style: {
                                "--border-bottom-width": `1px`,
                                "--border-color": `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                                "--border-left-width": `1px`,
                                "--border-right-width": `1px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                                backgroundColor: `rgb(8, 8, 8)`,
                                opacity: 1,
                              },
                              variants: { KdpHDs5A1: { opacity: 0 }, zl16lWwrY: { opacity: 0 } },
                              children: s(D, {
                                __fromCanvasComponent: !0,
                                children: s(r, {
                                  children: s(u.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                    },
                                    children: `SOLD OUT`,
                                  }),
                                }),
                                className: `framer-xzip3e`,
                                fonts: [`Inter`],
                                layoutDependency: G,
                                layoutId: `f3stChshp`,
                                style: {
                                  "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          Te() &&
                            o(u.div, {
                              className: `framer-1p4nl5e`,
                              layoutDependency: G,
                              layoutId: `k3EJUoWX1`,
                              style: { opacity: 1 },
                              variants: { KdpHDs5A1: { opacity: 0 }, zl16lWwrY: { opacity: 0 } },
                              children: [
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.h3, {
                                      className: `framer-styles-preset-f84m8b`,
                                      "data-styles-preset": `PxT2sfwTw`,
                                      dir: `auto`,
                                      children: `masshaw 023`,
                                    }),
                                  }),
                                  className: `framer-14atkak`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `A6Gt0bSDT`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: O,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.p, {
                                      className: `framer-styles-preset-681nve`,
                                      "data-styles-preset": `WEcFsFZzu`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                      },
                                      children: `CAIRO  EGYPT`,
                                    }),
                                  }),
                                  className: `framer-1g2thu3`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `F8j9mQ42E`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: k,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.p, {
                                      className: `framer-styles-preset-681nve`,
                                      "data-styles-preset": `WEcFsFZzu`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                      },
                                      children: `17.07.26`,
                                    }),
                                  }),
                                  className: `framer-ynnmew`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `PhVo0JqXV`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: A,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(C, {
                                  height: 38,
                                  ...J(
                                    {
                                      aVqA_luSO: {
                                        y:
                                          (f?.y || 0) +
                                          (0 +
                                            ((f?.height || 505) -
                                              0 -
                                              ((f?.height || 505) - 0) * 1) /
                                              2) +
                                          0 +
                                          ((((f?.height || 505) - 0) * 1 -
                                            0 -
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 1 - 0 - 0) / 1
                                            ) *
                                              1 +
                                              0)) /
                                            2 +
                                            0 +
                                            0) +
                                          10 +
                                          ((Math.max(
                                            0,
                                            (((f?.height || 505) - 0) * 1 - 0 - 0) / 1
                                          ) *
                                            1 -
                                            20 -
                                            482.4) /
                                            2 +
                                            27 +
                                            307) +
                                          0 +
                                          110.4,
                                      },
                                      KdpHDs5A1: {
                                        y:
                                          (f?.y || 0) +
                                          (0 +
                                            ((f?.height || 505) -
                                              0 -
                                              ((f?.height || 505) - 0) * 0.5) /
                                              2) +
                                          0 +
                                          ((((f?.height || 505) - 0) * 0.5 -
                                            0 -
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 0.5 - 0 - 0) / 1
                                            ) *
                                              1 +
                                              0)) /
                                            2 +
                                            0 +
                                            0) +
                                          10 +
                                          ((Math.max(
                                            0,
                                            (((f?.height || 505) - 0) * 0.5 - 0 - 0) / 1
                                          ) *
                                            1 -
                                            20 -
                                            482.4) /
                                            2 +
                                            27 +
                                            307) +
                                          0 +
                                          110.4,
                                      },
                                      zl16lWwrY: {
                                        y:
                                          (f?.y || 0) +
                                          (0 +
                                            ((f?.height || 505) -
                                              0 -
                                              ((f?.height || 505) - 0) * 0.5) /
                                              2) +
                                          0 +
                                          ((((f?.height || 505) - 0) * 0.5 -
                                            0 -
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 0.5 - 0 - 0) / 1
                                            ) *
                                              1 +
                                              0)) /
                                            2 +
                                            0 +
                                            0) +
                                          10 +
                                          ((Math.max(
                                            0,
                                            (((f?.height || 505) - 0) * 0.5 - 0 - 0) / 1
                                          ) *
                                            1 -
                                            20 -
                                            482.4) /
                                            2 +
                                            27 +
                                            307) +
                                          0 +
                                          110.4,
                                      },
                                    },
                                    z,
                                    H
                                  ),
                                  children: s(y, {
                                    className: `framer-kedn37-container`,
                                    layoutDependency: G,
                                    layoutId: `mte34fMvW-container`,
                                    nodeId: `mte34fMvW`,
                                    rendersWithMotion: !0,
                                    scopeId: `sFPlJm0E4`,
                                    children: s(M, {
                                      dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                      GooMqzmQk: `VIEW NIGHT`,
                                      height: `100%`,
                                      id: `mte34fMvW`,
                                      layoutId: `mte34fMvW`,
                                      oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                      QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                      variant: X(`KJjIfO06R`),
                                      width: `100%`,
                                      zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                        ],
                      }),
                    }),
                    s(u.div, {
                      className: `framer-1vhbtqx`,
                      "data-highlight": !0,
                      layoutDependency: G,
                      layoutId: `Fq_vMaxkT`,
                      onMouseEnter: ge,
                      children: o(w, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          intrinsicHeight: 1536,
                          intrinsicWidth: 2752,
                          loading: v(
                            (f?.y || 0) +
                              (0 + ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.7) / 2) +
                              0 +
                              ((((f?.height || 505) - 0) * 0.7 -
                                0 -
                                (Math.max(0, (((f?.height || 505) - 0) * 0.7 - 0 - 0) / 1) * 1 +
                                  0)) /
                                2 +
                                0 +
                                0)
                          ),
                          pixelHeight: 1536,
                          pixelWidth: 2752,
                          sizes: `calc(${f?.width || `100vw`} / 4)`,
                          ...Y(j),
                        },
                        className: `framer-1h7qsrh`,
                        layoutDependency: G,
                        layoutId: `wAv5VPZkz`,
                        ...J(
                          {
                            aVqA_luSO: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.5) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.5 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.5 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(j),
                              },
                            },
                            Iz9rwsXQu: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.5) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.5 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.5 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(j),
                              },
                            },
                            KdpHDs5A1: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 1) / 2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 1 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 1 - 0 - 0) / 1) * 1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(j),
                              },
                            },
                          },
                          z,
                          H
                        ),
                        children: [
                          Ee() &&
                            s(u.div, {
                              className: `framer-1tfnu1f`,
                              "data-border": !0,
                              layoutDependency: G,
                              layoutId: `JwHk9Mq37`,
                              style: {
                                "--border-bottom-width": `1px`,
                                "--border-color": `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                                "--border-left-width": `1px`,
                                "--border-right-width": `1px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                                backgroundColor: `rgb(8, 8, 8)`,
                                opacity: 1,
                              },
                              variants: { zl16lWwrY: { opacity: 0 } },
                              children: s(D, {
                                __fromCanvasComponent: !0,
                                children: s(r, {
                                  children: s(u.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                    },
                                    children: `SOLD OUT`,
                                  }),
                                }),
                                className: `framer-1lzpxqi`,
                                fonts: [`Inter`],
                                layoutDependency: G,
                                layoutId: `lyDkCdYs2`,
                                style: {
                                  "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          Ee() &&
                            o(u.div, {
                              className: `framer-13so7ib`,
                              layoutDependency: G,
                              layoutId: `iC9Vz_QT2`,
                              style: { opacity: 1 },
                              variants: { zl16lWwrY: { opacity: 0 } },
                              children: [
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.h3, {
                                      className: `framer-styles-preset-f84m8b`,
                                      "data-styles-preset": `PxT2sfwTw`,
                                      dir: `auto`,
                                      children: `masshaw 023`,
                                    }),
                                  }),
                                  className: `framer-wnptug`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `EAFVhHgKv`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...J({ KdpHDs5A1: { text: I } }, z, H),
                                }),
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.p, {
                                      className: `framer-styles-preset-681nve`,
                                      "data-styles-preset": `WEcFsFZzu`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                      },
                                      children: `text`,
                                    }),
                                  }),
                                  className: `framer-13gj9k`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `zqek9NEmh`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...J(
                                    {
                                      KdpHDs5A1: {
                                        children: s(r, {
                                          children: s(u.p, {
                                            className: `framer-styles-preset-681nve`,
                                            "data-styles-preset": `WEcFsFZzu`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                            },
                                            children: `CAIRO EGYPT`,
                                          }),
                                        }),
                                        text: le,
                                      },
                                    },
                                    z,
                                    H
                                  ),
                                }),
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.p, {
                                      className: `framer-styles-preset-681nve`,
                                      "data-styles-preset": `WEcFsFZzu`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                      },
                                      children: `17.07.26`,
                                    }),
                                  }),
                                  className: `framer-ma1i4z`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `PLhLfU_r8`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...J({ KdpHDs5A1: { text: L } }, z, H),
                                }),
                                s(C, {
                                  height: 38,
                                  ...J(
                                    {
                                      KdpHDs5A1: {
                                        y:
                                          (f?.y || 0) +
                                          (0 +
                                            ((f?.height || 505) -
                                              0 -
                                              ((f?.height || 505) - 0) * 1) /
                                              2) +
                                          0 +
                                          ((((f?.height || 505) - 0) * 1 -
                                            0 -
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 1 - 0 - 0) / 1
                                            ) *
                                              1 +
                                              0)) /
                                            2 +
                                            0 +
                                            0) +
                                          10 +
                                          ((Math.max(
                                            0,
                                            (((f?.height || 505) - 0) * 1 - 0 - 0) / 1
                                          ) *
                                            1 -
                                            20 -
                                            482.4) /
                                            2 +
                                            27 +
                                            307) +
                                          0 +
                                          110.4,
                                      },
                                      zl16lWwrY: {
                                        y:
                                          (f?.y || 0) +
                                          (0 +
                                            ((f?.height || 505) -
                                              0 -
                                              ((f?.height || 505) - 0) * 0.7) /
                                              2) +
                                          0 +
                                          ((((f?.height || 505) - 0) * 0.7 -
                                            0 -
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 0.7 - 0 - 0) / 1
                                            ) *
                                              1 +
                                              0)) /
                                            2 +
                                            0 +
                                            0) +
                                          10 +
                                          ((Math.max(
                                            0,
                                            (((f?.height || 505) - 0) * 0.7 - 0 - 0) / 1
                                          ) *
                                            1 -
                                            20 -
                                            482.4) /
                                            2 +
                                            27 +
                                            307) +
                                          0 +
                                          110.4,
                                      },
                                    },
                                    z,
                                    H
                                  ),
                                  children: s(y, {
                                    className: `framer-1295oxg-container`,
                                    layoutDependency: G,
                                    layoutId: `sa96p3k8_-container`,
                                    nodeId: `sa96p3k8_`,
                                    rendersWithMotion: !0,
                                    scopeId: `sFPlJm0E4`,
                                    children: s(M, {
                                      dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                      GooMqzmQk: `VIEW NIGHT`,
                                      height: `100%`,
                                      id: `sa96p3k8_`,
                                      layoutId: `sa96p3k8_`,
                                      oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                      QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                      variant: X(`KJjIfO06R`),
                                      width: `100%`,
                                      zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                        ],
                      }),
                    }),
                    s(u.div, {
                      className: `framer-1vi3q07`,
                      layoutDependency: G,
                      layoutId: `lkkOBBuV7`,
                      ...J(
                        {
                          aVqA_luSO: { "data-highlight": !0, onMouseEnter: Z },
                          Iz9rwsXQu: { "data-highlight": !0, onMouseEnter: Z },
                          KdpHDs5A1: { "data-highlight": !0, onMouseEnter: Z },
                        },
                        z,
                        H
                      ),
                      children: o(w, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          intrinsicHeight: 1536,
                          intrinsicWidth: 2752,
                          loading: v(
                            (f?.y || 0) +
                              (0 + ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.8) / 2) +
                              0 +
                              ((((f?.height || 505) - 0) * 0.8 -
                                0 -
                                (Math.max(0, (((f?.height || 505) - 0) * 0.8 - 0 - 0) / 1) * 1 +
                                  0)) /
                                2 +
                                0 +
                                0)
                          ),
                          pixelHeight: 1536,
                          pixelWidth: 2752,
                          sizes: `calc(${f?.width || `100vw`} / 4)`,
                          ...Y(N),
                        },
                        className: `framer-1pthm3l`,
                        layoutDependency: G,
                        layoutId: `WQ656duQY`,
                        ...J(
                          {
                            aVqA_luSO: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.2) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.2 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.2 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(N),
                              },
                            },
                            Iz9rwsXQu: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.2) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.2 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.2 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(N),
                              },
                            },
                            KdpHDs5A1: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 0.2) /
                                        2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 0.2 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 0.2 - 0 - 0) / 1) *
                                        1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(N),
                              },
                            },
                            zl16lWwrY: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                intrinsicHeight: 1536,
                                intrinsicWidth: 2752,
                                loading: v(
                                  (f?.y || 0) +
                                    (0 +
                                      ((f?.height || 505) - 0 - ((f?.height || 505) - 0) * 1) / 2) +
                                    0 +
                                    ((((f?.height || 505) - 0) * 1 -
                                      0 -
                                      (Math.max(0, (((f?.height || 505) - 0) * 1 - 0 - 0) / 1) * 1 +
                                        0)) /
                                      2 +
                                      0 +
                                      0)
                                ),
                                pixelHeight: 1536,
                                pixelWidth: 2752,
                                sizes: `calc(${f?.width || `100vw`} / 4)`,
                                ...Y(N),
                              },
                            },
                          },
                          z,
                          H
                        ),
                        children: [
                          De() &&
                            s(u.div, {
                              className: `framer-15zld5`,
                              "data-border": !0,
                              layoutDependency: G,
                              layoutId: `RixYxguIq`,
                              style: {
                                "--border-bottom-width": `1px`,
                                "--border-color": `var(--token-ffea9e0d-03ae-4e12-a659-cab61e1b1666, rgb(36, 36, 36))`,
                                "--border-left-width": `1px`,
                                "--border-right-width": `1px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                                backgroundColor: `rgb(8, 8, 8)`,
                              },
                              children: s(D, {
                                __fromCanvasComponent: !0,
                                children: s(r, {
                                  children: s(u.p, {
                                    className: `framer-styles-preset-1jbvytf`,
                                    "data-styles-preset": `fKPd4S2BO`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                    },
                                    children: `SOLD OUT`,
                                  }),
                                }),
                                className: `framer-l63dod`,
                                fonts: [`Inter`],
                                layoutDependency: G,
                                layoutId: `i9YeJQ3oQ`,
                                style: {
                                  "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          De() &&
                            o(u.div, {
                              className: `framer-15pe2nt`,
                              layoutDependency: G,
                              layoutId: `VKjPuO8Ch`,
                              children: [
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.h3, {
                                      className: `framer-styles-preset-f84m8b`,
                                      "data-styles-preset": `PxT2sfwTw`,
                                      dir: `auto`,
                                      children: `masshaw 023`,
                                    }),
                                  }),
                                  className: `framer-1ognh9k`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `K3VdlmN77`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: se,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.p, {
                                      className: `framer-styles-preset-681nve`,
                                      "data-styles-preset": `WEcFsFZzu`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237)))`,
                                      },
                                      children: `CAIRO  EGYPT`,
                                    }),
                                  }),
                                  className: `framer-b0ef5t`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `jZDup_t1x`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: P,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(D, {
                                  __fromCanvasComponent: !0,
                                  children: s(r, {
                                    children: s(u.p, {
                                      className: `framer-styles-preset-681nve`,
                                      "data-styles-preset": `WEcFsFZzu`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71)))`,
                                      },
                                      children: `17.07.26`,
                                    }),
                                  }),
                                  className: `framer-ddff8y`,
                                  fonts: [`Inter`],
                                  layoutDependency: G,
                                  layoutId: `Hkhyr13uQ`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(154, 255, 71))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: F,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                s(C, {
                                  height: 38,
                                  ...J(
                                    {
                                      zl16lWwrY: {
                                        y:
                                          (f?.y || 0) +
                                          (0 +
                                            ((f?.height || 505) -
                                              0 -
                                              ((f?.height || 505) - 0) * 1) /
                                              2) +
                                          0 +
                                          ((((f?.height || 505) - 0) * 1 -
                                            0 -
                                            (Math.max(
                                              0,
                                              (((f?.height || 505) - 0) * 1 - 0 - 0) / 1
                                            ) *
                                              1 +
                                              0)) /
                                            2 +
                                            0 +
                                            0) +
                                          10 +
                                          ((Math.max(
                                            0,
                                            (((f?.height || 505) - 0) * 1 - 0 - 0) / 1
                                          ) *
                                            1 -
                                            20 -
                                            482.4) /
                                            2 +
                                            27 +
                                            307) +
                                          0 +
                                          110.4,
                                      },
                                    },
                                    z,
                                    H
                                  ),
                                  children: s(y, {
                                    className: `framer-v50nrd-container`,
                                    layoutDependency: G,
                                    layoutId: `Nn6A4_XNW-container`,
                                    nodeId: `Nn6A4_XNW`,
                                    rendersWithMotion: !0,
                                    scopeId: `sFPlJm0E4`,
                                    children: s(M, {
                                      dgroMrUvV: `var(--token-914ca7eb-5a3f-4b30-91f2-b0673fccbddd, rgb(233, 240, 86))`,
                                      GooMqzmQk: `VIEW NIGHT`,
                                      height: `100%`,
                                      id: `Nn6A4_XNW`,
                                      layoutId: `Nn6A4_XNW`,
                                      oEL33yU3r: `rgba(186, 221, 255, 0)`,
                                      QG5QUe5YY: `var(--token-bfeeed00-ba1d-4bff-9fe6-7dffa0b0429a, rgb(8, 8, 8))`,
                                      variant: X(`KJjIfO06R`),
                                      width: `100%`,
                                      zDrpHkw8r: `var(--token-8fd54f50-bedb-437c-8f4a-a55f910f3b8a, rgb(242, 241, 237))`,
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
              }),
            }),
          });
        }),
        [
          `.framer-1ZACt.framer-14lpu32, .framer-1ZACt .framer-14lpu32 { display: block; }`,
          `.framer-1ZACt.framer-1l8ff5r { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: 505px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1146px; }`,
          `.framer-1ZACt .framer-137mjco { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 15%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 25%; }`,
          `.framer-1ZACt .framer-1i25nvb, .framer-1ZACt .framer-40whgl { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-1ZACt .framer-elu0xg { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; min-height: 280px; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-1ZACt .framer-11dr607, .framer-1ZACt .framer-iwy1w1, .framer-1ZACt .framer-1shg1jg, .framer-1ZACt .framer-mqnuwd, .framer-1ZACt .framer-xzip3e, .framer-1ZACt .framer-14atkak, .framer-1ZACt .framer-1g2thu3, .framer-1ZACt .framer-ynnmew, .framer-1ZACt .framer-1lzpxqi, .framer-1ZACt .framer-wnptug, .framer-1ZACt .framer-13gj9k, .framer-1ZACt .framer-ma1i4z, .framer-1ZACt .framer-l63dod, .framer-1ZACt .framer-1ognh9k, .framer-1ZACt .framer-b0ef5t, .framer-1ZACt .framer-ddff8y { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-1ZACt .framer-afv4pq-container, .framer-1ZACt .framer-kedn37-container, .framer-1ZACt .framer-1295oxg-container, .framer-1ZACt .framer-v50nrd-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-1ZACt .framer-1nkn8cl, .framer-1ZACt .framer-e15oq, .framer-1ZACt .framer-1tfnu1f, .framer-1ZACt .framer-15zld5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 27px; justify-content: center; overflow: visible; padding: 3px 0px 0px 0px; position: relative; width: 82px; }`,
          `.framer-1ZACt .framer-p9xmub { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 30%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 25%; }`,
          `.framer-1ZACt .framer-1p4nl5e { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-1ZACt .framer-1vhbtqx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 70%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 25%; }`,
          `.framer-1ZACt .framer-1h7qsrh, .framer-1ZACt .framer-1pthm3l { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-1ZACt .framer-13so7ib, .framer-1ZACt .framer-15pe2nt { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 266px; }`,
          `.framer-1ZACt .framer-1vi3q07 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 80%; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 25%; }`,
          `.framer-1ZACt.framer-v-1bhawsl .framer-137mjco, .framer-1ZACt.framer-v-1t5b92s .framer-p9xmub, .framer-1ZACt.framer-v-1cry1eh .framer-1vhbtqx, .framer-1ZACt.framer-v-1g1knbi .framer-1vi3q07 { height: 100%; }`,
          `.framer-1ZACt.framer-v-1bhawsl .framer-1i25nvb, .framer-1ZACt.framer-v-1t5b92s .framer-1i25nvb, .framer-1ZACt.framer-v-1cry1eh .framer-1i25nvb, .framer-1ZACt.framer-v-1g1knbi .framer-1i25nvb { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 307px; justify-content: flex-end; padding: 10px; }`,
          `.framer-1ZACt.framer-v-1bhawsl .framer-elu0xg, .framer-1ZACt.framer-v-1t5b92s .framer-elu0xg, .framer-1ZACt.framer-v-1cry1eh .framer-elu0xg, .framer-1ZACt.framer-v-1g1knbi .framer-elu0xg { flex: none; flex-direction: column; min-height: unset; order: 1; width: 100%; }`,
          `.framer-1ZACt.framer-v-1bhawsl .framer-1nkn8cl, .framer-1ZACt.framer-v-1t5b92s .framer-1nkn8cl, .framer-1ZACt.framer-v-1cry1eh .framer-1nkn8cl, .framer-1ZACt.framer-v-1g1knbi .framer-1nkn8cl { order: 0; }`,
          `.framer-1ZACt.framer-v-1bhawsl .framer-p9xmub { height: 70%; }`,
          `.framer-1ZACt.framer-v-1bhawsl .framer-1vhbtqx, .framer-1ZACt.framer-v-1t5b92s .framer-1vhbtqx, .framer-1ZACt.framer-v-1cry1eh .framer-p9xmub, .framer-1ZACt.framer-v-1g1knbi .framer-p9xmub { height: 50%; }`,
          `.framer-1ZACt.framer-v-1bhawsl .framer-1vi3q07, .framer-1ZACt.framer-v-1t5b92s .framer-1vi3q07, .framer-1ZACt.framer-v-1cry1eh .framer-1vi3q07 { height: 20%; }`,
          `.framer-1ZACt.framer-v-1t5b92s .framer-137mjco, .framer-1ZACt.framer-v-1cry1eh .framer-137mjco, .framer-1ZACt.framer-v-1g1knbi .framer-137mjco { height: 25%; }`,
          `.framer-1ZACt.framer-v-1t5b92s .framer-40whgl, .framer-1ZACt.framer-v-1cry1eh .framer-40whgl, .framer-1ZACt.framer-v-1g1knbi .framer-40whgl { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 307px; padding: 10px; }`,
          `.framer-1ZACt.framer-v-1t5b92s .framer-1p4nl5e, .framer-1ZACt.framer-v-1cry1eh .framer-1p4nl5e, .framer-1ZACt.framer-v-1g1knbi .framer-1p4nl5e { flex: none; width: 100%; }`,
          `.framer-1ZACt.framer-v-1cry1eh .framer-1h7qsrh, .framer-1ZACt.framer-v-1g1knbi .framer-1h7qsrh, .framer-1ZACt.framer-v-1g1knbi .framer-1pthm3l { align-content: flex-start; align-items: flex-start; gap: 307px; padding: 10px; }`,
          ...F,
          ...L,
          ...A,
          `.framer-1ZACt[data-border="true"]::after, .framer-1ZACt [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-1ZACt`
      )),
      (Q.displayName = `The Nights`),
      (Q.defaultProps = { height: 505, width: 1146 }),
      b(Q, {
        variant: {
          options: [`CVs4HXdoS`, `Iz9rwsXQu`, `aVqA_luSO`, `KdpHDs5A1`, `zl16lWwrY`],
          optionTitles: [`Variant 1`, `Variant 2`, `Variant 3`, `Variant 4`, `Variant 5`],
          title: `Variant`,
          type: S.Enum,
        },
        s5aIz0GTG: {
          defaultValue: `masshaw 023`,
          displayTextArea: !1,
          title: `Title 1`,
          type: S.String,
        },
        ons5aIz0GTGChange: { changes: `s5aIz0GTG`, type: S.ChangeHandler },
        ECWzNyB8L: {
          defaultValue: `CAIRO  EGYPT`,
          displayTextArea: !1,
          title: `location 1`,
          type: S.String,
        },
        onECWzNyB8LChange: { changes: `ECWzNyB8L`, type: S.ChangeHandler },
        RX65Zj_ix: {
          defaultValue: `17.07.26`,
          displayTextArea: !1,
          title: `DATE 1`,
          type: S.String,
        },
        onRX65Zj_ixChange: { changes: `RX65Zj_ix`, type: S.ChangeHandler },
        UWdjLw5mI: {
          __defaultAssetReference: `data:framer/asset-reference,ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?originalFilename=Gemini_Generated_Image_kfh27ikfh27ikfh2.jpg&width=2752&height=1536`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,ncTOiJI97FtIUbZDOuU1jpjjjd8.jpg?originalFilename=Gemini_Generated_Image_kfh27ikfh27ikfh2.jpg&width=2752&height=1536`,
          },
          title: `Image 1`,
          type: S.ResponsiveImage,
        },
        SlLi_Lgmk: {
          __defaultAssetReference: `data:framer/asset-reference,GgjAR1KWh3HfzP3CCTPcDioRhxc.jpg?originalFilename=Gemini_Generated_Image_sbuco2sbuco2sbuc.jpg&width=2752&height=1536`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,GgjAR1KWh3HfzP3CCTPcDioRhxc.jpg?originalFilename=Gemini_Generated_Image_sbuco2sbuco2sbuc.jpg&width=2752&height=1536`,
          },
          title: `Image 2`,
          type: S.ResponsiveImage,
        },
        AY7AaME8t: {
          defaultValue: `masshaw 023`,
          displayTextArea: !1,
          title: `Title 2`,
          type: S.String,
        },
        onAY7AaME8tChange: { changes: `AY7AaME8t`, type: S.ChangeHandler },
        t85Oj5xX2: {
          defaultValue: `CAIRO  EGYPT`,
          displayTextArea: !1,
          title: `Location 2`,
          type: S.String,
        },
        ont85Oj5xX2Change: { changes: `t85Oj5xX2`, type: S.ChangeHandler },
        Ep0xB4sR9: {
          defaultValue: `17.07.26`,
          displayTextArea: !1,
          title: `DATE 2`,
          type: S.String,
        },
        onEp0xB4sR9Change: { changes: `Ep0xB4sR9`, type: S.ChangeHandler },
        agF43zd2M: {
          __defaultAssetReference: `data:framer/asset-reference,zCi2cCDGeqeY17CUJMhguWKIYE.jpg?originalFilename=Gemini_Generated_Image_vypkizvypkizvypk.jpg&width=2752&height=1536`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,zCi2cCDGeqeY17CUJMhguWKIYE.jpg?originalFilename=Gemini_Generated_Image_vypkizvypkizvypk.jpg&width=2752&height=1536`,
          },
          title: `Image 3`,
          type: S.ResponsiveImage,
        },
        PtXdQTBXw: {
          __defaultAssetReference: `data:framer/asset-reference,Px7MYyOzwE8uYzcb9RFjwBJdXWU.jpg?originalFilename=Gemini_Generated_Image_r66nq6r66nq6r66n.jpg&width=2752&height=1536`,
          __vekterDefault: {
            alt: ``,
            assetReference: `data:framer/asset-reference,Px7MYyOzwE8uYzcb9RFjwBJdXWU.jpg?originalFilename=Gemini_Generated_Image_r66nq6r66nq6r66n.jpg&width=2752&height=1536`,
          },
          title: `Image 4`,
          type: S.ResponsiveImage,
        },
        Ds46Z3j9m: {
          defaultValue: `masshaw 023`,
          displayTextArea: !1,
          title: `Title 4`,
          type: S.String,
        },
        onDs46Z3j9mChange: { changes: `Ds46Z3j9m`, type: S.ChangeHandler },
        UeEY1B2EA: {
          defaultValue: `CAIRO  EGYPT`,
          displayTextArea: !1,
          title: `location 4`,
          type: S.String,
        },
        onUeEY1B2EAChange: { changes: `UeEY1B2EA`, type: S.ChangeHandler },
        vnN64K6E2: {
          defaultValue: `17.07.26`,
          displayTextArea: !1,
          title: `Date 4`,
          type: S.String,
        },
        onvnN64K6E2Change: { changes: `vnN64K6E2`, type: S.ChangeHandler },
        iD7TaspXa: {
          defaultValue: `masshaw 023`,
          displayTextArea: !1,
          title: `Title 3`,
          type: S.String,
        },
        oniD7TaspXaChange: { changes: `iD7TaspXa`, type: S.ChangeHandler },
        kcnp_iTub: {
          defaultValue: `CAIRO EGYPT`,
          displayTextArea: !1,
          title: `lOCATION 3`,
          type: S.String,
        },
        onkcnp_iTubChange: { changes: `kcnp_iTub`, type: S.ChangeHandler },
        QAmX_AdIW: {
          defaultValue: `17.07.26`,
          displayTextArea: !1,
          title: `Date 3`,
          type: S.String,
        },
        onQAmX_AdIWChange: { changes: `QAmX_AdIW`, type: S.ChangeHandler },
      }),
      E(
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
          ...ge,
          ...h(I),
          ...h(R),
          ...h(k),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = { load: (e, t) => (t.locale, Promise.allSettled([p(M, {}, t)])) }));
  });
export { he as i, $ as n, q as r, Q as t };
//# sourceMappingURL=sFPlJm0E4.DgL_DDFH.mjs.map
