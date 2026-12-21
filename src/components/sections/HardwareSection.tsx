"use client";

import { useRef } from "react";
import { CheckCircle2, Sparkles, Clock } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useScrollScene } from "@/lib/useScrollScene";
import { FadeInSection } from "@/components/layout/FadeInSection";
import { BlobUnit, BLOB_EXPLODE } from "@/components/graphic/BlobUnit";
import { hardwareProducts } from "@/data/products";

export function HardwareSection() {
  const blobProduct = hardwareProducts[0];
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ q, roomy, mobile }) => {
    const stage = q(".blob-stage")[0];
    const layer = (n: string) => q(`[data-layer="${n}"]`);
    const order = Object.keys(BLOB_EXPLODE);

    Object.entries(BLOB_EXPLODE).forEach(([name, [x, y]]) => {
      gsap.set(layer(name), {
        x: mobile ? x * 0.42 : x,
        y: mobile ? y * 0.45 : y,
        opacity: name === "face" && !mobile ? 0 : 1,
      });
    });
    gsap.set(q(".blob-eyes"), { scaleY: 0, transformOrigin: "50% 50%" });
    gsap.set(q(".blob-reveal"), { opacity: 0, y: 30 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: roomy
        ? { trigger: stage, start: "center center", end: "+=220%", scrub: 1, pin: true, pinSpacing: true, anticipatePin: 1 }
        : { trigger: q(".blob-unit")[0], start: "top 90%", end: "center 45%", scrub: 1 },
    });

    gsap.to(q(".blob-reveal"), { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: stage, start: "top 75%" } });

    order.forEach((name, index) => {
      const at = mobile && name === "face" ? order.indexOf("head") : index;
      tl.to(layer(name), { x: 0, y: 0, opacity: 1, duration: 0.75, ease: "power3.inOut" }, at * 0.22);
    });
    tl.to(q(".blob-eyes"), { scaleY: 1, duration: 0.35, ease: "back.out(2)" }, 2)
      .to(q(".blob-wave"), { rotation: -19, svgOrigin: "384 283", duration: 0.36, repeat: 3, yoyo: true, ease: "sine.inOut" }, 2.4);

    // Feature list lights up item by item across the whole film
    tl.fromTo(q(".blob-feature"), { opacity: 0.15, x: 24 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.55, ease: "power2.out" }, 1.4).to({}, { duration: 0.3 });
  });

  return (
    <FadeInSection id="hardware" className="relative" still ref={root}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-[0.25em] text-white mb-6">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Robotics Hardware</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6">Our Products</h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Meet BLOB, our desktop companion robot.
          </p>
        </div>

        {/* BLOB STAGE */}
        {blobProduct && (
          <div className="blob-stage relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center md:min-h-[80vh]">
            <div className="md:col-span-6 relative flex items-center justify-center">
              <div className="absolute inset-[10%] rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
              <div className="w-full max-w-[min(560px,73svh)]">
                <div className="blob-unit max-md:mt-6 max-md:overflow-hidden">
                  <BlobUnit className="w-full h-auto" />
                </div>
              </div>
              <span className="absolute left-0 top-0 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
                Fig. 01 — BLOB prototype
              </span>
            </div>

            <div className="md:col-span-6">
              <div className="blob-reveal flex flex-wrap items-center gap-3 mb-4">
                <span className="px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-black bg-white">
                  {blobProduct.badge}
                </span>
                <span className="px-4 py-1.5 rounded-full text-xs font-mono tracking-wider text-white bg-white/5 border border-white/10 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{blobProduct.status}</span>
                </span>
              </div>

              <h3 className="blob-reveal text-4xl sm:text-6xl font-black text-white mb-2">{blobProduct.name}</h3>
              <p className="blob-reveal text-cyan-400 text-sm font-mono mb-6">{blobProduct.tagline}</p>
              <p className="blob-reveal text-slate-300 text-sm sm:text-base leading-relaxed font-light">{blobProduct.description}</p>

              <div className="mt-8 pt-6 border-t border-white/10">
                <span className="blob-reveal text-xs font-mono uppercase tracking-wider text-white font-semibold block mb-4">
                  What BLOB brings to your desk
                </span>
                <ul className="space-y-3 text-sm text-slate-300">
                  {blobProduct.aboutHighlights.map((highlight) => (
                    <li key={highlight} className="blob-feature flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="font-light">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </FadeInSection>
  );
}
