import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import { o as t, p as n, s as r, w as i } from "./react.iNMCLRE-.mjs";
import { M as a } from "./motion.BnyVzGcg.mjs";
import { O as o, T as s, W as c, a as l, gt as u, vt as d } from "./framer.6pQtWwyR.mjs";
var f,
  p,
  m,
  h,
  g,
  _,
  v,
  y = e(() => {
    (r(),
      c(),
      i(),
      (f = `var(--framer-icon-mask)`),
      (p = n(function (e, n) {
        return t(`svg`, { ...e, ref: n, children: e.children });
      })),
      (m = a.create(p)),
      (h = n((e, n) => {
        let { animated: r, layoutId: i, children: a, ...o } = e;
        return r
          ? t(m, { ...o, layoutId: i, ref: n, children: a })
          : t(`svg`, { ...o, ref: n, children: a });
      })),
      (g = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 7.25 C 0 3.246 3.246 0 7.25 0 C 11.254 0 14.5 3.246 14.5 7.25 C 14.5 11.254 11.254 14.5 7.25 14.5 C 3.246 14.5 0 11.254 0 7.25 Z" fill="transparent" height="14.5px" id="NIZB4iVIO" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(4.75 4.75)" width="14.5px"/><path d="M 6.5 7.25 C 6.5 11.75 4.493 14.5 3.25 14.5 C 2.007 14.5 0 11.75 0 7.25 C 0 2.75 2.007 0 3.25 0 C 4.493 0 6.5 2.75 6.5 7.25 Z" fill="transparent" height="14.5px" id="On0NJj9_U" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(8.75 4.75)" width="6.5px"/><path d="M 0 0 L 7 0 L 14 0" fill="transparent" height="1px" id="skCiKaN5Z" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1335ju, 1.5)" stroke="var(--18mrqx2, rgb(0, 0, 0))" transform="translate(5 12)" width="14px"/></svg>`),
      (_ = ({ dots: e, height: t, id: n, stroke: r, width: i, width1: a, ...o }) => ({
        ...o,
        BKVe8Pgvw: e ?? o.BKVe8Pgvw ?? 1,
        fICyAUQY1: r ?? o.fICyAUQY1 ?? `rgb(0, 0, 0)`,
        lKf_CQTz5: a ?? o.lKf_CQTz5 ?? 1.5,
      })),
      (v = d(
        n(function (e, n) {
          let {
              style: r,
              className: i,
              layoutId: a,
              variant: s,
              fICyAUQY1: c,
              lKf_CQTz5: l,
              BKVe8Pgvw: d,
              ...f
            } = _(e),
            p = u(`1881833003`, g);
          return t(h, {
            ...f,
            className: o(`framer-70HWK`, i),
            layoutId: a,
            ref: n,
            role: `presentation`,
            style: { "--1335ju": l, "--18mrqx2": c, ...r },
            viewBox: `0 0 24 24`,
            children: t(`use`, { href: p }),
          });
        }),
        [
          `.framer-70HWK { -webkit-mask: ${f}; aspect-ratio: 1; display: block; mask: ${f}; width: 24px; }`,
        ],
        `framer-70HWK`
      )),
      (v.displayName = `Globe`),
      s(v, {
        fICyAUQY1: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: l.Color },
        lKf_CQTz5: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: l.Number,
        },
        BKVe8Pgvw: {
          defaultValue: 1,
          displayStepper: !0,
          hidden: !0,
          max: 4,
          min: 1,
          title: `Dots`,
          type: l.Number,
        },
      }));
  });
export { y as n, v as t };
//# sourceMappingURL=JRu4ioUcV.SLqX6YI2.mjs.map
