import { g as e } from "https://app.framerstatic.com/chunk-UZPM4XYH.mjs";
function y(r) {
  return (
    Array.isArray(r) && r.every((t) => e(t) && Object.values(t).every((o) => o === null || n(o)))
  );
}
function n(r) {
  return e(r) && typeof r.type == "string" && "value" in r;
}
export { y as a };
//# sourceMappingURL=chunk-7AXRIJCH.mjs.map
