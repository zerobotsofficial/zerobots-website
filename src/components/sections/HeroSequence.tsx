"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { queueScene } from "@/lib/sceneQueue";
import { blurIn } from "@/lib/device";
import { zeroBotsFont } from "@/app/fonts";
import { handleSectionLink } from "@/lib/scroll";
import { AmrUnit } from "@/components/graphic/AmrUnit";
// Each floating part travels to a staging point, then seats in the chassis.
// Start coordinates are fractions of the viewport. Approach offsets use SVG units.
const assembly = [
  { name: "base", start: [0.23, 0.73], approach: [0, 176], angle: -12, scale: 0.43 },
  { name: "wheel", start: [0.87, 0.63], approach: [102, 62], angle: 75, scale: 1.45 },
  { name: "battery", start: [0.16, 0.28], approach: [0, 77], angle: 21, scale: 0.55 },
  { name: "pcb", start: [0.54, 0.17], approach: [0, -20], angle: -24, scale: 0.62 },
  { name: "shell", start: [0.68, 0.78], approach: [0, -159], angle: 12, scale: 0.41 },
  { name: "deck", start: [0.82, 0.29], approach: [0, -243], angle: -15, scale: 0.39 },
];

export function HeroSequence() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let mm: gsap.MatchMedia | undefined;
    let cancelled = false;

    // Split text only once the brand font is in, so letters measure correctly.
    queueScene(() => {
      if (cancelled) return;
      mm = gsap.matchMedia(el);
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
          mobile: "(max-width: 767px)",
        },
        (ctx) => {
          const { reduce, mobile } = ctx.conditions as { reduce: boolean; mobile: boolean };
          const q = gsap.utils.selector(el);
          const asm = (name: string) => q<SVGGElement>(`[data-asm="${name}"]`);

          const brand = SplitText.create(q(".hero-brand-word"), { type: "chars" });
          const lines = q(".hero-line");
          const finalTitle = q(".hero-final-title");

          const counter = q(".hero-counter")[0];

          gsap.set(q(".hero-amr-layer"), { xPercent: -50, yPercent: -50, z: mobile ? -60 : -150 });

          if (reduce) {
            gsap.set(q(".hero-line-wrap, .hero-brand, .hero-scroll-hint"), { autoAlpha: 0 });
            gsap.set(q(".hero-final"), { autoAlpha: 1 });
            return;
          }

          /* ── Initial state ─────────────────────────────── */
          const frame = q<HTMLElement>(".hero-amr-layer")[0];
          const parts = assembly.map(({ name, start, angle, scale, approach }) => {
            const part = asm(name)[0];
            const box = part.getBBox();
            const initial = {
              x: () => (el.clientWidth * start[0] - frame.offsetLeft) * 620 / frame.offsetWidth + 300 - box.x - box.width / 2,
              y: () => (el.clientHeight * start[1] - frame.offsetTop) * 620 / frame.offsetWidth + 260 - box.y - box.height / 2,
              rotation: angle, scale,
            };
            gsap.set(part, { ...initial, transformOrigin: "50% 50%", opacity: 0 });
            return { part, initial, approach };
          });
          gsap.set(q(".amr-led"), { opacity: 0.12 });
          gsap.set(q(".hero-final"), { autoAlpha: 1 });
          gsap.set(q(".hero-line-wrap"), { autoAlpha: 1 });
          gsap.set(finalTitle, { y: 18, autoAlpha: 0 });
          gsap.set(q(".hero-final-fade"), { autoAlpha: 0, y: 24 });
          gsap.set(lines, { y: 16, autoAlpha: 0 });
          const kickers = q(".hero-line-kicker");
          gsap.set(kickers, { autoAlpha: 0, x: -16 });

          /* ── Ambient life (independent of scroll) ─────── */
          gsap.to(q(".hero-scroll-line"), { scaleY: 1, transformOrigin: "50% 0%", duration: 1.2, ease: "expo.inOut", repeat: -1, yoyo: true });

          // Subtle mouse parallax on the whole rig (desktop only)
          if (!mobile) {
            const rig = q(".hero-rig")[0];
            const rx = gsap.quickTo(rig, "rotationX", { duration: 1.2, ease: "power3.out" });
            const ry = gsap.quickTo(rig, "rotationY", { duration: 1.2, ease: "power3.out" });
            const onMove = (e: PointerEvent) => {
              ry((e.clientX / window.innerWidth - 0.5) * 6);
              rx((e.clientY / window.innerHeight - 0.5) * -4);
            };
            window.addEventListener("pointermove", onMove);
            ctx.add(() => () => window.removeEventListener("pointermove", onMove));
          }

          /* ── Intro: the name assembles itself ─────────── */
          const intro = gsap.timeline({ delay: 0.15 });
          intro
            .from(brand.chars, {
              opacity: 0,
              z: () => gsap.utils.random(-900, -300),
              xPercent: () => gsap.utils.random(-260, 260),
              yPercent: () => gsap.utils.random(-220, 220),
              rotationY: () => gsap.utils.random(-120, 120),
              rotationX: () => gsap.utils.random(-90, 90),
              ...blurIn(18),
              duration: 1.8,
              ease: "expo.out",
              stagger: { each: 0.07, from: "random" },
            })
            .from(q(".hero-brand-sub"), { opacity: 0, letterSpacing: "1.4em", duration: 1.4, ease: "expo.out" }, 0.9)
            .to(q("[data-asm]"), { opacity: 0.72, duration: 1.6, stagger: { each: 0.06, from: "random" } }, 0.6)
            .from(q(".hero-hud-fade"), { opacity: 0, y: 12, duration: 1, stagger: 0.1 }, 1.2);
          // Arriving mid-page (e.g. a #section link): skip straight to the end of the intro
          if (window.scrollY > 5) intro.progress(1);

          /* ── Scroll film ──────────────────────────────── */
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: mobile ? "+=420%" : "+=520%",
              scrub: 1.1,
              invalidateOnRefresh: true,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                // Scrolling during the intro: finish it at once so the two never fight
                if (intro.isActive()) intro.progress(1);
                if (counter) counter.textContent = (self.progress * 100).toFixed(1).padStart(5, "0");
              },
            },
          });

          const camera = q(".hero-camera");

          // 1 · Camera dives in; the name breaks apart past the lens
          // The name's break-apart is added only once the intro has finished. GSAP
          // remembers a tween's starting look when it is first set up; set up during
          // the intro, scrolling back to the top would restore half-built letters.
          const addBrandExplode = () => {
            tl.to(q(".hero-scroll-hint"), { autoAlpha: 0, duration: 0.3 }, 0)
            .fromTo(
              brand.chars,
              { x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, opacity: 1, ...blurIn(0) },
              {
                x: () => gsap.utils.random(-500, 500),
                y: () => gsap.utils.random(-320, 320),
                z: () => gsap.utils.random(400, 900),
                rotationX: () => gsap.utils.random(-120, 120),
                rotationY: () => gsap.utils.random(-120, 120),
                opacity: 0,
                ...blurIn(14),
                duration: 1.3,
                ease: "power2.in",
                stagger: { each: 0.03, from: "center" },
                immediateRender: false,
              },
              0
            )
            .to(q(".hero-brand-sub"), { opacity: 0, y: -30, duration: 0.6 }, 0);
          };
          if (intro.progress() === 1) addBrandExplode();
          else intro.eventCallback("onComplete", addBrandExplode);

          tl.fromTo(camera, { z: 0, rotationY: 0, rotationX: 0 }, { z: 125, rotationY: -3, rotationX: 0, duration: 3.2, ease: "power1.inOut" }, 0);

          // Hold the cutaway before seating the layers from the drive up.
          parts.forEach(({ part, initial, approach }, index) => {
            const exploded = {
              x: approach[0], y: approach[1], scale: index === 1 ? 1 : 0.68,
              rotation: 0, opacity: 1,
            };
            tl.fromTo(part, { ...initial, opacity: 0.72 }, {
              ...exploded, duration: 1.15, ease: "power2.inOut", immediateRender: false,
            }, 0.12 + index * 0.21);
            tl.fromTo(part, exploded, {
              x: 0, y: 0, scale: 1, duration: 0.63, ease: "power2.inOut", immediateRender: false,
            }, 3.36 + index * 0.54);
          });

          // Each step = one kicker + its headline lines (two h2s for two-line steps)
          const steps = [lines.slice(0, 2), lines.slice(2, 3), lines.slice(3, 5)];
          const showLine = (i: number, at: number) =>
            tl.to(kickers[i], { autoAlpha: 1, x: 0, duration: 0.4, ease: "power3.out" }, at)
              .to(steps[i], { y: 0, autoAlpha: 1, duration: 0.32, ease: "power2.out" }, at);
          const hideLine = (i: number, at: number) =>
            tl.to(kickers[i], { autoAlpha: 0, x: 16, duration: 0.3 }, at)
              .to(steps[i], { y: -12, autoAlpha: 0, duration: 0.22, ease: "power2.in" }, at);

          showLine(0, 1.0);
          hideLine(0, 6.1);

          tl.to(q(".amr-led"), { opacity: 1, duration: 0.4, stagger: 0.12 }, 6.66);
          showLine(1, 6.4);
          hideLine(1, 7.38);
          showLine(2, 7.65);
          hideLine(2, 9.25);
          tl.to(camera, { z: 180, rotationY: 11, rotationX: -2, duration: 2.55, ease: "sine.inOut" }, 6.66)
            .to(camera, { z: 90, rotationY: -4, rotationX: 0, duration: 1.6, ease: "power2.inOut" }, 9.25)
            .to(finalTitle, { y: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out" }, 9.65)
            .to(q(".hero-final-fade"), { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }, 10.05)
            .to({}, { duration: 0.6 });

          // On phones the closing words share the screen with the AMR: lift and
          // shrink the AMR so the text has room.
          if (mobile) {
            tl.to(q(".hero-amr-layer"), { y: -44, scale: 0.8, duration: 1.4, ease: "power2.inOut" }, 9.25);
          }
        }
      );
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section id="home" ref={root} className="relative h-[100svh] w-full overflow-hidden">
      {/* ── 3D STAGE ─────────────────────────────────── */}
      <div className="absolute inset-0" style={{ perspective: "1100px" }}>
        <div className="hero-rig hero-3d absolute inset-0">
          <div className="hero-camera hero-3d absolute inset-0">
            <div className="hero-amr-layer absolute left-1/2 top-[37%] w-[min(76vw,44svh)] md:left-[71%] md:top-[51%] md:w-[min(39vw,67svh,740px)]">
              <AmrUnit className="w-full h-auto overflow-visible" />
            </div>
          </div>
        </div>
      </div>

      {/* ── HUD / TYPOGRAPHY ─────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="hero-hud-fade absolute left-5 sm:left-10 top-24 sm:top-28 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
          <span>ZB-01 / Assembly sequence</span>
          <span className="hero-counter text-cyan-400">000.0</span>
        </div>

        <div className="hero-brand absolute inset-x-0 top-1/2 -translate-y-1/2 text-center px-4" style={{ perspective: "800px" }}>
          <div
            className={`${zeroBotsFont.className} hero-brand-word hero-3d whitespace-nowrap text-[13vw] md:text-[11vw] leading-none tracking-[0.05em] text-white`}
          >
            ZER<span className="text-[#00f0ff] drop-shadow-[0_0_18px_#00f0ff]">O</span>BOTS
          </div>
          <p className="hero-brand-sub mt-4 sm:mt-6 font-mono text-[10px] sm:text-sm uppercase tracking-[0.5em] text-slate-400">
            Robotics · Reimagined
          </p>
        </div>

        <div className="absolute left-5 right-5 bottom-16 h-[34vh] sm:left-10 md:right-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:h-[40vh] md:w-[48vw]">
          {[
            ["Every part", "finds its place."],
            ["Power on."],
            ["Built to move", "with you."],
          ].map((lines, i) => (
            <div key={i} className="hero-line-wrap invisible absolute inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2" style={{ perspective: "600px" }}>
              <span className="hero-line-kicker block font-mono text-[10px] uppercase tracking-[0.35em] text-cyan-400/80 mb-4">
                {["01 — Assemble", "02 — Initialise", "03 — Animate"][i]}
              </span>
              {lines.map((l) => (
                <h2
                  key={l}
                  className="hero-line block text-[9.5vw] md:text-[3.9vw] font-semibold tracking-[-0.02em] leading-[1.15] text-white"
                >
                  {l}
                </h2>
              ))}
            </div>
          ))}

          <div className="hero-final invisible absolute inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
            <span className="hero-final-fade block font-mono text-[10px] uppercase tracking-[0.35em] text-cyan-400/80 mb-5">
              ZeroBots — Robotics Reimagined
            </span>
            <h1 className="hero-final-title text-2xl sm:text-3xl lg:text-[2.6vw] font-light leading-[1.2] tracking-[-0.01em] text-slate-300">
              Designing intelligent, indigenous autonomous systems and{" "}
              <span className="text-white font-medium">premium digital architectures.</span>
            </h1>
            <div className="hero-final-fade mt-8 flex flex-wrap gap-3 pointer-events-auto">
              <a
                href="#hardware"
                onClick={(e) => handleSectionLink(e, "hardware")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-black bg-white hover:bg-slate-200 transition-colors"
              >
                Meet Blob
              </a>
              <a
                href="#enquiries"
                onClick={(e) => handleSectionLink(e, "enquiries")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-white border border-white/20 hover:bg-white/10 transition-colors"
              >
                Enquiries
              </a>
            </div>
          </div>
        </div>

        <div className="hero-scroll-hint hero-hud-fade absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-slate-500">
          <span>Scroll to assemble</span>
          <span className="relative block h-10 w-px bg-white/10 overflow-hidden">
            <span className="hero-scroll-line absolute inset-0 bg-cyan-400 scale-y-0" />
          </span>
        </div>
      </div>
    </section>
  );
}
