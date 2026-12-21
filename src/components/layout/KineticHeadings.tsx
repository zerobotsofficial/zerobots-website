"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { queueScene } from "@/lib/sceneQueue";

/**
 * Page-wide scroll motion that doesn't belong to one section:
 *  - every section heading below the hero: reveal the complete heading so glyphs can extend beyond the line box
 *  - [data-reveal="scan"]: the panel is "printed" top-down behind a cyan scan line
 *  - [data-depth="n"]: decorative parts drift at their own speed (parallax)
 */
export function KineticHeadings() {
  useEffect(() => {
    let mm: gsap.MatchMedia | undefined;
    let cancelled = false;

    queueScene(() => {
      if (cancelled) return;
      mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("main section:not(#home) h2").forEach((heading) => {
          gsap.from(heading, {
            y: 20, opacity: 0, duration: 0.65, ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 92%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="scan"]').forEach((panel, i) => {
          const line = document.createElement("span");
          line.setAttribute("aria-hidden", "true");
          line.className = "scan-line";
          panel.appendChild(line);
          const tl = gsap.timeline({
            scrollTrigger: { trigger: panel, start: "top 85%", once: true },
            delay: (i % 2) * 0.15,
          });
          tl.fromTo(panel, { clipPath: "inset(0% 0% 100% 0% round 2rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 1.3, ease: "power3.inOut" })
            .fromTo(line, { top: "0%", opacity: 1 }, { top: "100%", duration: 1.3, ease: "power3.inOut" }, 0)
            .to(line, { opacity: 0, duration: 0.3 })
            .set(panel, { clipPath: "none" });
        });

        gsap.utils.toArray<HTMLElement>("[data-depth]:not(#about [data-depth])").forEach((p) => {
          const depth = Number(p.dataset.depth);
          gsap.fromTo(
            p,
            { y: 200 * depth, rotation: -25 * depth },
            {
              y: -200 * depth,
              rotation: 25 * depth,
              ease: "none",
              scrollTrigger: { trigger: p.closest("section") ?? p, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
      });
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return null;
}
