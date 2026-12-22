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

  useScrollScene(root, ({ q, roomy, mobile, ctx }) => {
    const stage = q<HTMLElement>(".blob-stage")[0];
    const rig = q(".blob-rig")[0];
    const layer = (n: string) => q(`[data-layer="${n}"]`);
    const eyes = q(".blob-eyes")[0];
    const dockLed = q(".blob-dock-led")[0];
    const guides = q(".blob-guides")[0];
    const aura = q(".blob-aura")[0];

    const xFactor = mobile ? 0.26 : 1;
    const yFactor = mobile ? 0.65 : 1;
    const rotFactor = mobile ? 0.65 : 1;
    Object.entries(BLOB_EXPLODE).forEach(([name, spec]) => {
      gsap.set(layer(name), {
        x: spec.x * xFactor,
        y: spec.y * yFactor,
        rotation: (spec.rotation ?? 0) * rotFactor,
        scale: spec.scale ?? 1,
        opacity: spec.opacity ?? 0.25,
        transformOrigin: "50% 50%",
      });
    });

    gsap.set(rig, {
      transformPerspective: 1100,
      rotationY: mobile ? 0 : -14,
      rotationX: mobile ? 4 : 7,
    });
    gsap.set(aura, { scale: 0.55, opacity: 0.15 });
    gsap.set(guides, { opacity: 0.85 });
    gsap.set(eyes, { scaleY: 0, opacity: 0, transformOrigin: "50% 50%" });
    gsap.set(dockLed, { opacity: 0.12 });
    gsap.set(q(".blob-reveal"), { opacity: 0, y: 30 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: roomy
        ? { trigger: stage, start: "center center", end: "+=220%", scrub: 1, pin: true, pinSpacing: true, anticipatePin: 1 }
        : { trigger: q(".blob-unit")[0], start: "top 90%", end: "center 45%", scrub: 1 },
    });

    gsap.to(q(".blob-reveal"), {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: stage, start: "top 75%", once: true },
    });

    // Bring 3D stage upright while scattered parts fly in from behind text and assemble
    tl.to(rig, { rotationY: 0, rotationX: 0, duration: 1.5, ease: "power2.out" }, 0)
      .to(layer("dock"), { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.85, ease: "power3.inOut" }, 0.05)
      .to(layer("body"), { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.85, ease: "power3.inOut" }, 0.22)
      .to(layer("left"), { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.85, ease: "power3.inOut" }, 0.42)
      .to(layer("right"), { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.85, ease: "power3.inOut" }, 0.48)
      .to(layer("head"), { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.88, ease: "power3.inOut" }, 0.7)
      .to(layer("ear-left"), { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.78, ease: "power3.inOut" }, 0.9)
      .to(layer("ear-right"), { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.78, ease: "power3.inOut" }, 0.9)
      .to(layer("face"), { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.78, ease: "power3.out" }, 1.12)
      .to(guides, { opacity: 0, duration: 0.45 }, 1.35)
      // Power on dock LED, aura, and wake up smiling cyan eyes
      .to(dockLed, { opacity: 1, duration: 0.35, ease: "power2.out" }, 1.65)
      .to(aura, { scale: 1, opacity: 0.9, duration: 0.7, ease: "power2.out" }, 1.55)
      .to(eyes, { scaleY: 1, opacity: 1, duration: 0.4, ease: "back.out(2.2)" }, 1.95)
      // Subtle 3D inspection turn & friendly settle
      .to(rig, { rotationY: mobile ? 0 : 7, duration: 0.55, ease: "sine.inOut" }, 2.2)
      .to(rig, { rotationY: 0, duration: 0.55, ease: "sine.out" }, 2.75)
      // Feature list lights up item by item across the film
      .fromTo(q(".blob-feature"), { opacity: 0.15, x: 24 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.5, ease: "power2.out" }, 1.35)
      .to({}, { duration: 0.3 });

    // Subtle desktop pointer parallax on the SVG inside the 3D rig
    if (!mobile) {
      const model = q(".blob-rig svg")[0];
      const rx = gsap.quickTo(model, "rotationX", { duration: 0.9, ease: "power3.out" });
      const ry = gsap.quickTo(model, "rotationY", { duration: 0.9, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width || 1);
        const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height || 1);
        ry(gsap.utils.clamp(-1, 1, nx) * 7);
        rx(gsap.utils.clamp(-1, 1, ny) * -4.5);
      };
      const onLeave = () => {
        rx(0);
        ry(0);
      };
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
      ctx.add(() => () => {
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerleave", onLeave);
      });
    }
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
            <div className="md:col-span-6 relative z-0 flex items-center justify-center">
              <div className="w-full max-w-[min(360px,48svh)]">
                <div className="blob-unit max-md:mt-6">
                  <BlobUnit />
                </div>
              </div>
              <span className="absolute left-0 top-0 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
                Fig. 01 — BLOB prototype
              </span>
            </div>

            <div className="md:col-span-6 relative z-10">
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
