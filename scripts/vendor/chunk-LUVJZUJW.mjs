import { z as n } from "https://app.framerstatic.com/chunk-JZYECHIP.mjs";
function c(r, o = { referrer: !0 }) {
  if (n(r)) return;
  let e = document.createElement("a");
  ((e.href = r),
    (e.rel = `${o.referrer ? "" : " noreferrer"}`),
    (e.target = "_blank"),
    document.body.appendChild(e),
    e.click(),
    e.remove());
}
export { c as a };
//# sourceMappingURL=chunk-LUVJZUJW.mjs.map
