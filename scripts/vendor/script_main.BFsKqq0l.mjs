import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  E as t,
  I as n,
  L as r,
  N as i,
  O as a,
  P as o,
  R as s,
  S as c,
  _ as l,
  a as u,
  b as d,
  d as f,
  g as p,
  h as m,
  i as h,
  n as g,
  r as _,
  t as v,
  w as y,
  y as b,
} from "./react.iNMCLRE-.mjs";
import {
  $ as x,
  G as S,
  H as C,
  St as w,
  U as T,
  W as E,
  Y as D,
  Z as O,
  dt as k,
  et as A,
  f as j,
  g as M,
  h as N,
  ht as P,
  l as F,
  nt as I,
  o as L,
  ot as R,
  q as z,
  wt as B,
} from "./framer.6pQtWwyR.mjs";
async function V({
  routeId: e,
  pathVariables: n,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: u,
  contentLocaleId: p,
  shouldResolveInitialRouteContentState: m = !1,
}) {
  let g = W[e].page.preload();
  (A({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    onPageLocalizationSupport: !0,
    onPageMoveTool: !0,
    onPageRichTextBlockSelection: !0,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    x(J));
  let _ = f(N, {
    children: f(F, {
      children: f(M, {
        isWebsite: !0,
        environment: `site`,
        routeId: e,
        pathVariables: n,
        canonicalPathVariables: r,
        routes: W,
        collectionUtils: K,
        serverDatabaseClient: q,
        framerSiteId: J,
        notFoundPage: S(() => import(`./CjxmTinz1CX36Ne_I1-YZELwXaTIK1XELqc276NisE8.CplcIef4.mjs`)),
        isReducedMotion: void 0,
        localeId: i,
        locales: G,
        preserveQueryParams: void 0,
        siteCanonicalURL: void 0,
        EditorBar:
          !0
            ? void 0
            : (() => {
                if (X) {
                  console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
                  return;
                }
                return S(async () => {
                  s.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: R, useLocaleInfo: k, useRouter: P },
                    react: {
                      createElement: f,
                      Fragment: o,
                      memo: c,
                      useCallback: a,
                      useEffect: b,
                      useRef: d,
                      useState: l,
                      useLayoutEffect: t,
                    },
                    "react-dom": { createPortal: h },
                  };
                  let { createEditorBar: e } = await import(`init.mjs`);
                  return { default: e() };
                });
              })(),
        adaptLayoutToTextDirection: !0,
        loadSnippetsModule: new j(
          () => import(`./4WaEJQQ45YPxdtmhbGI0Hrqj3ixDQhwQ87YyMd_CHTw.dObCGW41.mjs`)
        ),
        initialCollectionItemId: u,
        initialContentLocaleIdOverride: p,
      }),
    }),
    value: {
      global: {
        enter: {
          mask: { angle: 309, type: `wipe`, width: `27%` },
          opacity: 1,
          rotate: 0,
          rotate3d: !1,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          transition: {
            damping: 30,
            delay: 0.2,
            duration: 2.1,
            ease: [0.27, 0, 0.51, 1],
            mass: 1,
            stiffness: 400,
            type: `tween`,
          },
          x: `0px`,
          y: `0px`,
        },
      },
      routes: {},
    },
  });
  return (await g, _);
}
function H() {
  Y && s.__framer_events.push(arguments);
}
async function U(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || s.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    H(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, o, c, l, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (a = d.localeId),
        (o = d.contentLocaleId),
        (c = d.pathVariables),
        (l = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = D(W, r)));
    else {
      D(W, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((c ??= {}), (c[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = C(W, decodeURIComponent(location.pathname), !0, G);
        ((r = e.routeId), (a = e.localeId), (c = e.pathVariables));
      }
    }
    let f = V({
      routeId: r,
      localeId: a,
      contentLocaleId: o,
      pathVariables: c,
      canonicalPathVariables: l,
      collectionItemId: e ? d?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    s !== void 0 &&
      (async () => {
        let e = W[r],
          t = G.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n = d?.collectionItemId ?? null;
        if (n === null && e?.collectionId && K) {
          let r = await K[e.collectionId]?.(),
            [i] = Object.values(c);
          r && typeof i == `string` && (n = (await r.getRecordIdBySlug(i, t || void 0)) ?? null);
        }
        let i = Intl.DateTimeFormat().resolvedOptions(),
          o = i.timeZone,
          l = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          s.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: J,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: s.location.href,
              hostname: s.location.hostname || null,
              pathname: s.location.pathname || null,
              hash: s.location.hash || null,
              search: s.location.search || null,
              timezone: o,
              locale: l,
            },
            `eager`,
          ]),
          await B({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, { detail: { framerLocale: t || null } })
          ));
      })();
    let p = await f;
    e
      ? (w(`framer-rewrite-breakpoints`, () => {
          (O(u), s.__framer_onRewriteBreakpoints?.(u));
        }),
        (X ? (e) => e() : i)(() => {
          (z(), I(), v(t, p, { onRecoverableError: n }));
        }))
      : _(t, { onRecoverableError: n }).render(p);
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var W, G, K, q, J, Y, X;
e(() => {
  if (
    (n(),
    E(),
    y(),
    u(),
    g(),
    (W = {
      augiA20Il: {
        elements: {
          BdhXrHwyG: `night-2`,
          CmlmHkVPR: `night-4-1`,
          kwnP0wBoj: `nights`,
          OxKY1gUla: `visual-archive`,
          RUO_aQ7Vp: `night-1`,
          tIUXLnFLZ: `night-3`,
          uHD8mpgaR: `night-4`,
        },
        page: S(() => import(`./QK2nRfMNR58sqQGW5KO5Qbjsa8HPcOK_KwbY-MSJymM.B8Ee6bJw.mjs`)),
        path: `/`,
      },
      KfUoHXmo4: {
        elements: {},
        page: S(() => import(`./CjxmTinz1CX36Ne_I1-YZELwXaTIK1XELqc276NisE8.CplcIef4.mjs`)),
        path: `/404`,
      },
      xHmsw0fEy: {
        elements: {
          AbilCc1f4: `night-4`,
          deNXX7xIF: `night-3`,
          lajFhSgIR: `nights`,
          mHJP6h1Mb: `visual-archive`,
          nRiAFsSnM: `night-1`,
          Ok3zQTTcy: `night-4-1`,
          SJgqbE1UO: `night-2`,
        },
        page: S(() => import(`./wBi9adBmoptxlBFTOuDHQvmj3Ojw-gECOqfm6s1bKec.DgOrnuhc.mjs`)),
        path: `/events/nights`,
      },
      F_W0d1vzb: {
        elements: { fJ8Mg_9fC: `visual-archive` },
        page: S(() => import(`./8czBeFpbj-kMPcheZiQs_yBHrQNSdc0iX1ZsQsTw8KQ.B4oqSZzD.mjs`)),
        path: `/artists/artists`,
      },
      Sw_C0KiiC: {
        elements: { IJIcBPq5E: `visual-archive` },
        page: S(() => import(`./zHQqIBsLNcSMJ02rUPYT8IqEzxRSXjQMGg_sSts8oQM.77695nyw.mjs`)),
        path: `/gallery`,
      },
      WUtVtHF2s: {
        elements: { q9pkXyF98: `visual-archive` },
        page: S(() => import(`./z51MaPPMTcxuklMO11laFqibTCFVoXgTM68LR9Z9hP0.Cxf0CMnW.mjs`)),
        path: `/about`,
      },
      ij69FhW2v: {
        collectionId: `FeHC8_bnS`,
        elements: { HLd8DPpX8: `visual-archive` },
        page: S(() => import(`./l7zF-WtH1W8VJ-sGJAagMG0MNrtGJtjbRhU1voDwuE0.iDX9S6hd.mjs`)),
        path: `/events/nights/:j5B6EdFcY`,
      },
      ThY9aDmxH: {
        collectionId: `amDPEnHnW`,
        elements: {},
        page: S(() => import(`./kTj1h_S5e-RuDYxFjmkn1FtfvlBRMmZVRoU8tlVECaM.XtBvI9mV.mjs`)),
        path: `/artists/artists/:WQVpIM6vK`,
      },
    }),
    (G = [{ code: `en-US`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
    (K = {
      amDPEnHnW: async () =>
        (await import(`./rm_EuyZQUtAoya01JCcvtNnw8A-Uz81TLqzBO5OT4ao._htkU1tU.mjs`))?.utils,
      FeHC8_bnS: async () =>
        (await import(`./F0w2Mp5qB67pOHVBeXwkTbZV1cOkgUa2u2zHzbajG60.a71qVzEc.mjs`))?.utils,
    }),
    (q = void 0),
    (J = `ab15f93430a5f6d0d95bb55ccf37ec19f27ecb5c9f872e8a7683cbedc55639b7`),
    (Y = typeof document < `u`),
    (X = Y && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(r.userAgent)),
    Y)
  ) {
    ((s.__framer_importFromPackage = (e, t) => () =>
      f(L, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
      (s.__framer_events = s.__framer_events || []),
      T());
    let e = document.getElementById(`main`);
    `framerHydrateV2` in e.dataset ? U(!0, e) : U(!1, e);
  }
  (function () {
    Y && document.getElementById(`__framer-badge-container`) &&
      i(() => {
        v(
          document.getElementById(`__framer-badge-container`),
          f(m, {}, f(p(() => import(`./PX9hIOIVM.CIxfRO72.mjs`))))
        );
      });
  })();
})();
export { V as getPageRoot };
//# sourceMappingURL=script_main.BFsKqq0l.mjs.map
