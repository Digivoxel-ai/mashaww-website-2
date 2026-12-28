import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  I as t,
  O as n,
  R as r,
  _ as i,
  b as a,
  c as o,
  j as s,
  l as c,
  o as l,
  s as u,
  w as d,
  y as f,
} from "./react.iNMCLRE-.mjs";
import { G as ee, M as p, N as te, n as ne, t as m } from "./motion.BnyVzGcg.mjs";
import { T as h, W as g, a as _, y as v } from "./framer.6pQtWwyR.mjs";
function y(e, t, n) {
  return e + (t - e) * n;
}
function b(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function re(e) {
  if (!e) return null;
  let t = e.split(`?`)[0].toLowerCase();
  return t.endsWith(`.mp4`) || t.endsWith(`.webm`) || t.endsWith(`.mov`) ? `video` : `audio`;
}
function ie(e, t) {
  if (!e.startsWith(`#`) || (e.length !== 7 && e.length !== 4)) return e;
  let n = e;
  n.length === 4 && (n = `#` + [...n.slice(1)].map((e) => e + e).join(``));
  let r = parseInt(n.slice(1), 16);
  return `rgb(${b((r >> 16) + t, 0, 255)}, ${b(((r >> 8) & 255) + t, 0, 255)}, ${b((r & 255) + t, 0, 255)})`;
}
function x(e) {
  if (e.length === 0) return ``;
  if (e.length === 1) return `M ${e[0].x},${e[0].y}`;
  let t = `M ${e[0].x},${e[0].y}`;
  for (let n = 1; n < e.length; n++) {
    let r = e[n - 1],
      i = e[n];
    t += ` Q ${r.x},${r.y} ${(r.x + i.x) / 2},${(r.y + i.y) / 2}`;
  }
  let n = e[e.length - 1];
  return ((t += ` L ${n.x},${n.y}`), t);
}
function S(e, t, n) {
  let r = Array(141);
  for (let i = 0; i <= D; i++) {
    let a = i / D,
      o = a * w,
      s = Math.sin(Math.PI * a),
      c = Math.sin(2 * Math.PI * t * a + n),
      l = Math.sin(2 * Math.PI * t * 1.8 * a - n * 1.3);
    r[i] = { x: o, y: E - s * e * (c * 0.72 + l * 0.28) };
  }
  return x(r);
}
function C(e) {
  let {
      media: t,
      version: o,
      volume: u,
      manualMute: d,
      enableEditorAudio: ne,
      autoPlay: m,
      loop: h,
      showControls: g,
      controlsGap: _,
      fadeOnScroll: x,
      fadeDuration: C,
      glowColor: E,
      glowIntensity: D,
      borderRadius: ae,
      background: oe,
      waveColor: O,
      amplitude: k,
      frequency: A,
      strokeWidth: j,
      layerCount: M,
      speed: se,
      reactivity: ce,
      barColor: le,
      numberOfBars: N,
      barWidth: ue,
      barGap: de,
      barRadius: P,
      heightIntensity: F,
    } = e,
    I = v.current() === v.canvas && !ne,
    L = I || d,
    fe = s(() => re(t), [t]),
    R = s(() => `djv-${Math.random().toString(36).slice(2, 9)}`, []),
    pe = a(null),
    z = a(null),
    B = a(null),
    V = a(null),
    me = a(null),
    he = a(null),
    H = a([]),
    U = a(!1),
    [ge, W] = i(!1),
    [_e, G] = i(!1),
    K = a(!1),
    ve = a(!0),
    q = a(u),
    J = a(u),
    Y = a(0),
    X = a(0.35),
    Z = a([]);
  (Z.current.length !== M &&
    (Z.current = Array.from({ length: M }, (e, t) => ({
      phase: Math.random() * Math.PI * 2,
      speedMul: 0.55 + t * 0.14 + Math.random() * 0.08,
      ampMul: 1 - (0.7 / Math.max(1, M)) * t,
      freqOffset: t * 0.35,
    }))),
    (H.current = H.current.slice(0, M)));
  let Q = a([]);
  (Q.current.length !== N &&
    (Q.current = Array.from({ length: N }, () => ({
      scale: te(0.12),
      phase: Math.random() * Math.PI * 2,
      speedJitter: 0.7 + Math.random() * 0.6,
    }))),
    f(() => {
      z.current && (z.current.muted = L);
    }, [L, t]),
    f(() => {
      J.current = ve.current ? u : 0;
    }, [u]));
  let ye = n(() => {
      try {
        (me.current?.disconnect(), V.current?.disconnect());
      } catch {}
      ((me.current = null), (V.current = null));
    }, []),
    be = n(() => {
      if (I) return;
      let e = z.current;
      if (!(!e || !t))
        try {
          if (!B.current) {
            let e = r.AudioContext || r.webkitAudioContext;
            B.current = new e();
          }
          let t = B.current;
          ye();
          let n = t.createMediaElementSource(e),
            i = t.createAnalyser();
          ((i.fftSize = Math.max(64, 2 ** Math.ceil(Math.log2(Math.max(N * 2, 128))))),
            (i.smoothingTimeConstant = 0.78),
            n.connect(i),
            i.connect(t.destination),
            (me.current = n),
            (V.current = i),
            (he.current = new Uint8Array(i.frequencyBinCount)));
        } catch (e) {
          console.warn(`DJVisualizer: audio graph setup skipped`, e);
        }
    }, [t, N, ye, I]);
  f(() => {
    if (I || !t) return;
    be();
    let e = z.current;
    return e
      ? ((e.muted = L),
        (e.volume = u),
        (q.current = u),
        (J.current = u),
        (async () => {
          if (m)
            try {
              ((e.muted = L), await e.play(), W(!0), (U.current = !0), (K.current = !0), G(!1));
            } catch {
              (G(!0), W(!1), (U.current = !1));
            }
        })(),
        () => ye())
      : void 0;
  }, [t, I]);
  let xe = n(async () => {
    if (I) return;
    let e = z.current;
    if (e)
      if ((B.current?.state === `suspended` && (await B.current.resume()), e.paused))
        try {
          ((e.muted = L),
            (e.volume = q.current || u),
            await e.play(),
            W(!0),
            (U.current = !0),
            (K.current = !0),
            (J.current = ve.current ? u : 0),
            G(!1));
        } catch (e) {
          console.warn(`DJVisualizer: play() failed`, e);
        }
      else (e.pause(), W(!1), (U.current = !1), (K.current = !1));
  }, [L, I, u]);
  (f(() => {
    if (I || !x || !pe.current) return;
    let e = new IntersectionObserver(
      (e) => {
        let t = e[0],
          n = t.isIntersecting && t.intersectionRatio > 0.05;
        ve.current = n;
        let r = z.current;
        r &&
          (n
            ? ((J.current = u),
              K.current &&
                r.paused &&
                ((r.muted = L),
                (r.volume = 0),
                (q.current = 0),
                r
                  .play()
                  .then(() => {
                    (W(!0), (U.current = !0));
                  })
                  .catch(() => G(!0))))
            : (J.current = 0));
      },
      { threshold: [0, 0.05, 0.2, 0.5, 0.75, 1] }
    );
    return (e.observe(pe.current), () => e.disconnect());
  }, [x, L, I, u]),
    f(() => {
      if (I || !x) return;
      let e,
        t = () => {
          let n = z.current;
          (n &&
            ((q.current = y(q.current, J.current, 0.08)),
            Math.abs(q.current - J.current) < 0.001 && (q.current = J.current),
            (n.volume = b(q.current, 0, 1)),
            J.current === 0 &&
              q.current <= 0.002 &&
              !n.paused &&
              (n.pause(), W(!1), (U.current = !1))),
            (e = requestAnimationFrame(t)));
        };
      return ((e = requestAnimationFrame(t)), () => cancelAnimationFrame(e));
    }, [x, I]));
  let Se = s(
      () =>
        !I || o !== `wave`
          ? null
          : Z.current.map((e) => S(k * e.ampMul * 0.75, A + e.freqOffset, e.phase)),
      [I, o, k, A, M]
    ),
    Ce = F,
    $ = Math.max(2, F * 0.04);
  ee((e, t) => {
    if (I) return;
    let n = V.current,
      r = he.current,
      i = U.current && n && r;
    if (o === `wave`) {
      if (i) {
        n.getByteFrequencyData(r);
        let e = r,
          t = 0,
          i = Math.floor(e.length * 0.75);
        for (let n = 0; n < i; n++) t += e[n];
        let a = t / i / 255;
        X.current = y(X.current, 0.4 + a * ce, 0.12);
      } else {
        let e = 0.35 + Math.sin(Y.current * 0.5) * 0.08;
        X.current = y(X.current, e, 0.04);
      }
      Y.current += (t / 1e3) * se;
      for (let e = 0; e < Z.current.length; e++) {
        let n = Z.current[e];
        n.phase += (t / 1e3) * se * n.speedMul;
        let r = H.current[e];
        if (!r) continue;
        let i = k * n.ampMul * X.current;
        r.setAttribute(`d`, S(i, A + n.freqOffset, n.phase));
      }
    } else {
      let e = Q.current.length;
      if (e === 0) return;
      if (i) {
        n.getByteFrequencyData(r);
        let t = r,
          i = Math.floor(t.length * 0.85);
        for (let n = 0; n < e; n++) {
          let r = Q.current[n],
            a = n / e,
            o = 0.1 + (t[Math.min(i - 1, Math.floor(a ** 1.4 * i))] / 255) * (F / 140);
          r.scale.set(y(r.scale.get(), Math.min(1.5, o), 0.3));
        }
      } else {
        Y.current += (t / 1e3) * 1;
        let n = Y.current;
        for (let t = 0; t < e; t++) {
          let e = Q.current[t],
            r =
              Math.sin(n * 0.6 * e.speedJitter + e.phase) * 0.06 +
              Math.sin(n * 0.22 * e.speedJitter + e.phase * 1.7) * 0.03;
          e.scale.set(y(e.scale.get(), 0.13 + Math.abs(r), 0.05));
        }
      }
    }
  });
  let we = ie(le, 40),
    Te = ie(le, -30),
    Ee = Math.max(1, Ce - $);
  return c(`div`, {
    ref: pe,
    style: {
      width: `100%`,
      height: `100%`,
      position: `relative`,
      display: `flex`,
      alignItems: `center`,
      background: oe,
      borderRadius: ae,
      overflow: `hidden`,
      padding: `0 20px`,
      boxSizing: `border-box`,
      gap: _,
    },
    children: [
      t &&
        (fe === `video`
          ? l(`video`, {
              ref: z,
              src: t,
              loop: h,
              muted: L,
              playsInline: !0,
              crossOrigin: `anonymous`,
              style: {
                position: `absolute`,
                width: 1,
                height: 1,
                opacity: 0,
                pointerEvents: `none`,
              },
            })
          : l(`audio`, {
              ref: z,
              src: t,
              loop: h,
              muted: L,
              crossOrigin: `anonymous`,
              style: { display: `none` },
            })),
      c(`div`, {
        style: {
          position: `relative`,
          flex: `1 1 auto`,
          minWidth: 0,
          height: `100%`,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `center`,
        },
        children: [
          o === `wave`
            ? c(`svg`, {
                viewBox: `0 0 ${w} ${T}`,
                preserveAspectRatio: `none`,
                style: { width: `100%`, height: `100%` },
                children: [
                  c(`defs`, {
                    children: [
                      c(`linearGradient`, {
                        id: `${R}-stroke`,
                        x1: `0`,
                        y1: `0`,
                        x2: `1`,
                        y2: `0`,
                        children: [
                          l(`stop`, { offset: `0%`, stopColor: O, stopOpacity: 0 }),
                          l(`stop`, { offset: `18%`, stopColor: O, stopOpacity: 0.9 }),
                          l(`stop`, { offset: `50%`, stopColor: E, stopOpacity: 1 }),
                          l(`stop`, { offset: `82%`, stopColor: O, stopOpacity: 0.9 }),
                          l(`stop`, { offset: `100%`, stopColor: O, stopOpacity: 0 }),
                        ],
                      }),
                      c(`filter`, {
                        id: `${R}-glow`,
                        x: `-60%`,
                        y: `-200%`,
                        width: `220%`,
                        height: `500%`,
                        children: [
                          l(`feGaussianBlur`, {
                            stdDeviation: Math.max(0.4, D / 3),
                            result: `blur`,
                          }),
                          c(`feMerge`, {
                            children: [
                              l(`feMergeNode`, { in: `blur` }),
                              l(`feMergeNode`, { in: `blur` }),
                              l(`feMergeNode`, { in: `SourceGraphic` }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  l(`g`, {
                    filter: `url(#${R}-glow)`,
                    style: { mixBlendMode: `screen` },
                    children: Z.current.map((e, t) =>
                      l(
                        `path`,
                        {
                          ref: (e) => (H.current[t] = e),
                          d: Se ? Se[t] : S(k * e.ampMul * 0.6, A + e.freqOffset, e.phase),
                          fill: `none`,
                          stroke: `url(#${R}-stroke)`,
                          strokeWidth: Math.max(0.4, j * (1 - (0.35 / Math.max(1, M)) * t)),
                          strokeLinecap: `round`,
                          opacity: 1 - (0.55 / Math.max(1, M)) * t,
                        },
                        t
                      )
                    ),
                  }),
                ],
              })
            : l(`div`, {
                style: {
                  display: `flex`,
                  alignItems: `center`,
                  justifyContent: `center`,
                  gap: de,
                  width: `100%`,
                  height: `100%`,
                },
                children: Q.current.map((e, t) =>
                  l(
                    p.div,
                    {
                      style: {
                        width: ue,
                        height: $ + Ee,
                        minHeight: $,
                        borderRadius: P,
                        background: `linear-gradient(180deg, ${we} 0%, ${Te} 100%)`,
                        filter: `drop-shadow(0 0 ${D}px ${E}) drop-shadow(0 0 ${D * 2}px ${E})`,
                        transformOrigin: `center`,
                        scaleY: e.scale,
                        willChange: `transform`,
                        flexShrink: 0,
                      },
                    },
                    t
                  )
                ),
              }),
          d &&
            g &&
            t &&
            !I &&
            l(`div`, {
              style: {
                position: `absolute`,
                top: 10,
                right: 10,
                fontSize: 10,
                letterSpacing: 0.5,
                textTransform: `uppercase`,
                color: E,
                opacity: 0.7,
                fontFamily: `sans-serif`,
                pointerEvents: `none`,
                border: `1px solid ${E}`,
                borderRadius: 4,
                padding: `3px 6px`,
              },
              children: `Muted`,
            }),
          (_e || !t) &&
            g &&
            !L &&
            !I &&
            l(`div`, {
              style: {
                position: `absolute`,
                top: 10,
                left: 10,
                fontSize: 11,
                color: E,
                opacity: 0.75,
                fontFamily: `sans-serif`,
                pointerEvents: `none`,
              },
              children: t ? `Tap play to start audio` : `Audio not available yet`,
            }),
        ],
      }),
      g &&
        !I &&
        l(`button`, {
          onClick: xe, disabled: !t || void 0,
          style: {
            flex: `0 0 auto`,
            width: 48,
            height: 48,
            borderRadius: `50%`,
            border: `1.5px solid ${E}`,
            background: `rgba(0, 0, 0, 0.65)`,
            color: E,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            cursor: t ? `pointer` : `not-allowed`,
            fontSize: 13,
            backdropFilter: `blur(6px)`,
            WebkitBackdropFilter: `blur(6px)`,
            boxShadow: `0 0 ${D}px rgba(0,0,0,0.8), inset 0 0 10px rgba(0,0,0,0.5)`,
            outline: `none`,
            transition: `transform 0.2s ease, box-shadow 0.2s ease`,
          },
          "aria-label": t ? (ge ? `Pause` : `Play`) : `Play, audio not available yet`,
          children: ge ? `❚❚` : `▶`,
        }),
    ],
  });
}
var w,
  T,
  E,
  D,
  ae = e(() => {
    (t(),
      u(),
      d(),
      m(),
      g(),
      (w = 1e3),
      (T = 240),
      (E = T / 2),
      (D = 140),
      (C.defaultProps = {
        media: ``,
        version: `wave`,
        volume: 0.8,
        manualMute: !1,
        enableEditorAudio: !1,
        autoPlay: !0,
        loop: !0,
        showControls: !0,
        controlsGap: 28,
        fadeOnScroll: !0,
        fadeDuration: 1e3,
        glowColor: `#c9d4ff`,
        glowIntensity: 16,
        borderRadius: 0,
        background: `rgba(0,0,0,1)`,
        waveColor: `#6f7dff`,
        amplitude: 46,
        frequency: 3.5,
        strokeWidth: 1.6,
        layerCount: 5,
        speed: 1,
        reactivity: 1.3,
        barColor: `#ff2a2a`,
        numberOfBars: 60,
        barWidth: 4,
        barGap: 4,
        barRadius: 6,
        heightIntensity: 140,
      }),
      h(C, {
        media: {
          type: _.File,
          title: `Audio / Video`,
          allowedFileTypes: [`mp3`, `wav`, `ogg`, `mp4`, `webm`, `mov`],
        },
        version: {
          type: _.Enum,
          title: `Version`,
          options: [`wave`, `bars`],
          optionTitles: [`VR 1 – Smooth Wave`, `VR 2 – Equalizer Bars`],
          defaultValue: `wave`,
          displaySegmentedControl: !0,
        },
        volume: { type: _.Number, title: `Volume`, min: 0, max: 1, step: 0.05, defaultValue: 0.8 },
        manualMute: {
          type: _.Boolean,
          title: `Manual Mute`,
          defaultValue: !1,
          enabledTitle: `Muted`,
          disabledTitle: `Sound On`,
        },
        enableEditorAudio: {
          type: _.Boolean,
          title: `Enable Audio Preview In Editor`,
          defaultValue: !1,
          enabledTitle: `On`,
          disabledTitle: `Off`,
        },
        autoPlay: { type: _.Boolean, title: `Autoplay`, defaultValue: !0 },
        loop: { type: _.Boolean, title: `Loop`, defaultValue: !0 },
        showControls: { type: _.Boolean, title: `Show Play Button`, defaultValue: !0 },
        controlsGap: {
          type: _.Number,
          title: `Waveform ↔ Button Gap`,
          min: 16,
          max: 80,
          step: 1,
          defaultValue: 28,
          hidden: (e) => !e.showControls,
        },
        fadeOnScroll: { type: _.Boolean, title: `Fade On Scroll Out`, defaultValue: !0 },
        fadeDuration: {
          type: _.Number,
          title: `Fade Duration (ms)`,
          min: 100,
          max: 3e3,
          step: 50,
          defaultValue: 1e3,
          hidden: (e) => !e.fadeOnScroll,
        },
        glowColor: { type: _.Color, title: `Glow Color`, defaultValue: `#c9d4ff` },
        glowIntensity: {
          type: _.Number,
          title: `Glow Intensity`,
          min: 0,
          max: 40,
          step: 1,
          defaultValue: 16,
        },
        borderRadius: {
          type: _.Number,
          title: `Corner Radius`,
          min: 0,
          max: 100,
          step: 1,
          defaultValue: 0,
        },
        background: { type: _.Color, title: `Background`, defaultValue: `rgba(0,0,0,1)` },
        waveColor: {
          type: _.Color,
          title: `Wave Color`,
          defaultValue: `#6f7dff`,
          hidden: (e) => e.version !== `wave`,
        },
        amplitude: {
          type: _.Number,
          title: `Wave Amplitude`,
          min: 5,
          max: 110,
          step: 1,
          defaultValue: 46,
          hidden: (e) => e.version !== `wave`,
        },
        frequency: {
          type: _.Number,
          title: `Wave Frequency (Peaks)`,
          min: 1,
          max: 10,
          step: 0.5,
          defaultValue: 3.5,
          hidden: (e) => e.version !== `wave`,
        },
        strokeWidth: {
          type: _.Number,
          title: `Stroke Width`,
          min: 0.4,
          max: 6,
          step: 0.2,
          defaultValue: 1.6,
          hidden: (e) => e.version !== `wave`,
        },
        layerCount: {
          type: _.Number,
          title: `Layers`,
          min: 1,
          max: 8,
          step: 1,
          defaultValue: 5,
          hidden: (e) => e.version !== `wave`,
        },
        speed: {
          type: _.Number,
          title: `Flow Speed`,
          min: 0.1,
          max: 3,
          step: 0.1,
          defaultValue: 1,
          hidden: (e) => e.version !== `wave`,
        },
        reactivity: {
          type: _.Number,
          title: `Audio Reactivity`,
          min: 0.2,
          max: 3,
          step: 0.1,
          defaultValue: 1.3,
          description: `Crafted by [Mostafa Eladawy](https://x.com/Eladaawyy)`,
          hidden: (e) => e.version !== `wave`,
        },
        barColor: {
          type: _.Color,
          title: `Bar Color`,
          defaultValue: `#ff2a2a`,
          hidden: (e) => e.version !== `bars`,
        },
        numberOfBars: {
          type: _.Number,
          title: `Bar Count`,
          min: 10,
          max: 150,
          step: 1,
          defaultValue: 60,
          hidden: (e) => e.version !== `bars`,
        },
        barWidth: {
          type: _.Number,
          title: `Bar Width`,
          min: 1,
          max: 24,
          step: 1,
          defaultValue: 4,
          hidden: (e) => e.version !== `bars`,
        },
        barGap: {
          type: _.Number,
          title: `Bar Gap`,
          min: 0,
          max: 20,
          step: 1,
          defaultValue: 4,
          hidden: (e) => e.version !== `bars`,
        },
        barRadius: {
          type: _.Number,
          title: `Border Radius`,
          min: 0,
          max: 20,
          step: 1,
          defaultValue: 6,
          hidden: (e) => e.version !== `bars`,
        },
        heightIntensity: {
          type: _.Number,
          title: `Height Intensity`,
          min: 20,
          max: 400,
          step: 1,
          defaultValue: 140,
          description: `Crafted by [Mostafa Eladawy](https://x.com/Eladaawyy)`,
          hidden: (e) => e.version !== `bars`,
        },
      }));
  });
function oe(e, t) {
  let [o, s] = i(t),
    c = a([]);
  r !== void 0 && r.__framer__ !== void 0 && document.__framerCanvas__;
  let l = n(() => {
    if (typeof document > `u`) return [];
    let t = e && e.trim().length > 0 ? e.trim() : `audio, video`;
    return Array.from(document.querySelectorAll(t)).filter(
      (e) => e.tagName === `AUDIO` || e.tagName === `VIDEO`
    );
  }, [e]);
  return (
    f(() => {
      let e = l();
      ((c.current = e),
        e.forEach((e) => {
          try {
            e.muted = o;
          } catch {}
        }));
    }, []),
    {
      isMuted: o,
      toggle: n(() => {
        s((e) => {
          let t = !e,
            n = l();
          return (
            (c.current = n),
            n.forEach((e) => {
              try {
                ((e.muted = t),
                  !t && e.paused && e.tagName === `AUDIO` && e.play().catch(() => {}));
              } catch {}
            }),
            t
          );
        });
      }, [l]),
    }
  );
}
function O(e, t, n, r, i) {
  let a = { position: `fixed`, zIndex: 9999, transform: `scale(${i}) translate(${n}px, ${r}px)` };
  switch (e) {
    case `bottom-right`:
      return {
        ...a,
        bottom: t,
        right: t,
        transformOrigin: `bottom right`,
        transform: `scale(${i}) translate(${n}px, ${r}px)`,
      };
    case `bottom-left`:
      return {
        ...a,
        bottom: t,
        left: t,
        transformOrigin: `bottom left`,
        transform: `scale(${i}) translate(${n}px, ${r}px)`,
      };
    case `bottom-center`:
      return {
        ...a,
        bottom: t,
        left: `50%`,
        transformOrigin: `bottom center`,
        transform: `translateX(-50%) scale(${i}) translate(${n}px, ${r}px)`,
      };
    case `top-right`:
      return {
        ...a,
        top: t,
        right: t,
        transformOrigin: `top right`,
        transform: `scale(${i}) translate(${n}px, ${r}px)`,
      };
    case `top-left`:
      return {
        ...a,
        top: t,
        left: t,
        transformOrigin: `top left`,
        transform: `scale(${i}) translate(${n}px, ${r}px)`,
      };
    default:
      return { position: `relative`, transform: `scale(${i}) translate(${n}px, ${r}px)` };
  }
}
function k(e) {
  let {
      accentColor: t,
      textColor: n,
      mutedColor: s,
      backgroundColor: u,
      borderColor: d,
      fontFamily: ee,
      label: te,
      mutedLabel: m,
      hoverLabel: h,
      hoverMutedLabel: g,
      showTime: _,
      time: v,
      autoDetectDuration: y,
      targetSelector: b,
      startMuted: re,
      placement: ie,
      mobilePlacement: x,
      offset: S,
      scale: C,
      offsetX: w,
      offsetY: T,
      style: E,
    } = e,
    { isMuted: D, toggle: ae } = oe(b, re),
    [k, M] = i(!1),
    [se, ce] = i(!1),
    [le, N] = i(v),
    ue = a(null);
  (f(() => {
    let e = () => ce(r.innerWidth < 810);
    return (e(), r.addEventListener(`resize`, e), () => r.removeEventListener(`resize`, e));
  }, []),
    f(() => {
      if (!y || typeof document > `u`) return;
      let e = b && b.trim().length > 0 ? b.trim() : `audio, video`,
        t = document.querySelector(e);
      if (((ue.current = t), !t)) return;
      let n = (e) => {
          if (!isFinite(e) || e < 0) return `00:00`;
          let t = Math.floor(e / 60),
            n = Math.floor(e % 60);
          return `${String(t).padStart(2, `0`)}:${String(n).padStart(2, `0`)}`;
        },
        r = () => {
          let e = t.duration,
            r = t.currentTime,
            i = isFinite(e) ? Math.max(e - r, 0) : 0;
          N(isFinite(e) && e > 0 ? n(i) : v);
        };
      return (
        r(),
        t.addEventListener(`timeupdate`, r),
        t.addEventListener(`loadedmetadata`, r),
        () => {
          (t.removeEventListener(`timeupdate`, r), t.removeEventListener(`loadedmetadata`, r));
        }
      );
    }, [y, b, v]));
  let de = { ...O(se ? x : ie, S, w, T, C), ...E },
    P = D ? s : t,
    F = D ? s : t,
    I = D ? (k ? g : m) : k ? h : te;
  return l(`div`, {
    style: { ...de, fontFamily: ee },
    children: c(p.button, {
      onClick: e.disabled ? void 0 : ae, disabled: e.disabled || void 0,
      onMouseEnter: () => M(!0),
      onMouseLeave: () => M(!1),
      onFocus: () => M(!0),
      onBlur: () => M(!1),
      "aria-pressed": e.disabled ? void 0 : !D,
      "aria-label": e.disabled ? `Sound is off, no audio on this page` : D ? g : h,
      initial: !1,
      animate: {
        borderColor: k ? P : d,
        boxShadow: k ? `0 0 0 1px ${P}33` : `0 0 0 0 rgba(0,0,0,0)`,
      },
      transition: { duration: 0.25, ease: `easeOut` },
      style: {
        display: `flex`,
        alignItems: `center`,
        gap: 12,
        padding: `12px 18px`,
        background: u,
        border: `1px solid ${d}`,
        borderRadius: 6,
        cursor: e.disabled ? `default` : `pointer`,
        WebkitTapHighlightColor: `transparent`,
        userSelect: `none`,
        boxSizing: `border-box`,
      },
      children: [
        l(p.span, {
          "aria-hidden": !0,
          animate: { backgroundColor: F, opacity: D ? 0.5 : 1 },
          transition: { duration: 0.3 },
          style: {
            width: 6,
            height: 6,
            borderRadius: `50%`,
            display: `inline-block`,
            flexShrink: 0,
          },
        }),
        l(`div`, {
          "aria-hidden": !0,
          style: {
            display: `flex`,
            alignItems: `center`,
            gap: 3,
            height: 16,
            width: A * 5,
            flexShrink: 0,
          },
          children: j.map((e, n) =>
            l(
              p.span,
              {
                initial: !1,
                animate: D
                  ? { height: 4, backgroundColor: s, opacity: 0.4 }
                  : {
                      height: [e * 16 * 0.4, e * 16, e * 16 * 0.5, e * 16 * 0.85, e * 16 * 0.4],
                      backgroundColor: t,
                      opacity: 1,
                    },
                transition: D
                  ? { duration: 0.25 }
                  : { duration: 0.9 + n * 0.15, repeat: 1 / 0, ease: `easeInOut`, delay: n * 0.08 },
                style: {
                  width: 3,
                  borderRadius: 1,
                  display: `inline-block`,
                  transformOrigin: `bottom`,
                },
              },
              n
            )
          ),
        }),
        l(`span`, {
          "aria-hidden": !0,
          style: { width: 1, height: 18, background: d, flexShrink: 0 },
        }),
        c(`div`, {
          style: { display: `flex`, alignItems: `center`, gap: 6, minWidth: 96 },
          children: [
            l(ne, {
              mode: `wait`,
              initial: !1,
              children: l(
                p.span,
                {
                  initial: { opacity: 0, y: 2 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -2 },
                  transition: { duration: 0.18 },
                  style: {
                    color: k ? P : n,
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: `0.08em`,
                    textTransform: `uppercase`,
                    whiteSpace: `nowrap`,
                  },
                  children: I,
                },
                I
              ),
            }),
            l(ne, {
              children:
                k &&
                l(p.span, {
                  initial: { opacity: 0, x: -4 },
                  animate: { opacity: 1, x: 0 },
                  exit: { opacity: 0, x: -4 },
                  transition: { duration: 0.18 },
                  style: { color: P, fontSize: 13, lineHeight: 1, display: `inline-block` },
                  children: `↗`,
                }),
            }),
          ],
        }),
        _ &&
          c(o, {
            children: [
              l(`span`, {
                "aria-hidden": !0,
                style: { width: 1, height: 18, background: d, flexShrink: 0 },
              }),
              l(`span`, {
                style: {
                  color: `#777777`,
                  fontSize: 12,
                  letterSpacing: `0.04em`,
                  fontVariantNumeric: `tabular-nums`,
                  whiteSpace: `nowrap`,
                  flexShrink: 0,
                },
                children: y ? le : v,
              }),
            ],
          }),
      ],
    }),
  });
}
var A,
  j,
  M = e(() => {
    (t(),
      u(),
      d(),
      g(),
      m(),
      (A = 4),
      (j = [0.45, 1, 0.65, 0.85]),
      (k.defaultProps = {
        accentColor: `#9AFF47`,
        textColor: `#F2F1ED`,
        mutedColor: `#777777`,
        backgroundColor: `#0A0A0A`,
        borderColor: `#242024`,
        fontFamily: `'JetBrains Mono', 'Courier New', monospace`,
        label: `SOUND ON`,
        mutedLabel: `SOUND OFF`,
        hoverLabel: `MUTE SOUND`,
        hoverMutedLabel: `UNMUTE SOUND`,
        showTime: !0,
        time: `02:48`,
        autoDetectDuration: !1,
        targetSelector: ``,
        startMuted: !1,
        placement: `bottom-right`,
        mobilePlacement: `bottom-center`,
        offset: 24,
        scale: 1,
        offsetX: 0,
        offsetY: 0,
      }),
      h(k, {
        startMuted: { type: _.Boolean, title: `Start Muted`, defaultValue: !1 },
        targetSelector: {
          type: _.String,
          title: `Media Selector`,
          placeholder: `e.g. #bg-video or audio.hero-track`,
          description: `CSS selector for the audio/video element(s) to control. Leave blank to control all audio/video on the page.`,
        },
        placement: {
          type: _.Enum,
          title: `Desktop Position`,
          options: [
            `bottom-right`,
            `bottom-left`,
            `bottom-center`,
            `top-right`,
            `top-left`,
            `static`,
          ],
          optionTitles: [
            `Bottom Right`,
            `Bottom Left`,
            `Bottom Center`,
            `Top Right`,
            `Top Left`,
            `Static (in flow)`,
          ],
          defaultValue: `bottom-right`,
        },
        mobilePlacement: {
          type: _.Enum,
          title: `Mobile Position`,
          options: [
            `bottom-right`,
            `bottom-left`,
            `bottom-center`,
            `top-right`,
            `top-left`,
            `static`,
          ],
          optionTitles: [
            `Bottom Right`,
            `Bottom Left`,
            `Bottom Center`,
            `Top Right`,
            `Top Left`,
            `Static (in flow)`,
          ],
          defaultValue: `bottom-center`,
        },
        offset: {
          type: _.Number,
          title: `Edge Offset`,
          min: 0,
          max: 120,
          step: 1,
          defaultValue: 24,
        },
        scale: {
          type: _.Number,
          title: `Scale`,
          min: 0.5,
          max: 2,
          step: 0.05,
          defaultValue: 1,
          description: `Resize the entire sound control widget.`,
        },
        offsetX: {
          type: _.Number,
          title: `Offset X`,
          min: -200,
          max: 200,
          step: 1,
          defaultValue: 0,
          description: `Fine-tune horizontal position (Left / Right).`,
        },
        offsetY: {
          type: _.Number,
          title: `Offset Y`,
          min: -200,
          max: 200,
          step: 1,
          defaultValue: 0,
          description: `Fine-tune vertical position (Up / Down).`,
        },
        showTime: { type: _.Boolean, title: `Show Time`, defaultValue: !0 },
        autoDetectDuration: {
          type: _.Boolean,
          title: `Auto Time`,
          defaultValue: !1,
          description: `Reads remaining time from the matched media element instead of the static Time field.`,
          hidden: (e) => !e.showTime,
        },
        time: {
          type: _.String,
          title: `Time`,
          defaultValue: `02:48`,
          hidden: (e) => !e.showTime || e.autoDetectDuration,
        },
        label: { type: _.String, title: `Label (On)`, defaultValue: `SOUND ON` },
        hoverLabel: { type: _.String, title: `Hover (On)`, defaultValue: `MUTE SOUND` },
        mutedLabel: { type: _.String, title: `Label (Off)`, defaultValue: `SOUND OFF` },
        hoverMutedLabel: { type: _.String, title: `Hover (Off)`, defaultValue: `UNMUTE SOUND` },
        accentColor: { type: _.Color, title: `Accent`, defaultValue: `#9AFF47` },
        textColor: { type: _.Color, title: `Text`, defaultValue: `#F2F1ED` },
        mutedColor: { type: _.Color, title: `Muted`, defaultValue: `#777777` },
        backgroundColor: { type: _.Color, title: `Background`, defaultValue: `#0A0A0A` },
        borderColor: { type: _.Color, title: `Border`, defaultValue: `#242024` },
        fontFamily: {
          type: _.String,
          title: `Font`,
          defaultValue: `'JetBrains Mono', 'Courier New', monospace`,
        },
      }));
  });
export { ae as i, M as n, C as r, k as t };
//# sourceMappingURL=Sound_Control.Ng1pqxFM.mjs.map
