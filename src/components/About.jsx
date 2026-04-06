import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

const DATA = [
  { left: "Origins", right: "Born from a collective desire to elevate the digital experience." },
  { left: "Team", right: "A focused group of artisans, strategists, and technologists." },
  { left: "Culture", right: "Driven by curiosity, bound by uncompromising dedication to craft." },
  { left: "Vision", right: "Creating immersive digital spaces that leave a lasting legacy." },
];

const About = () => {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);

  const leftWordRefs = useRef([]);
  const rightBlockRefs = useRef([]);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    const pinEl = pinRef.current;
    if (!sectionEl || !pinEl) return;

    const NAVY = "#0b1f3a";
    const ORANGE = "#ff6a00";

    const ctx = gsap.context(() => {
      // Ensure deterministic initial states to avoid flicker.
      gsap.set(leftWordRefs.current, {
        color: NAVY,
        scale: 1,
        transformOrigin: "left center",
      });

      gsap.set(rightBlockRefs.current, {
        opacity: 0,
        y: 120,
        scale: 0.96,
        filter: "blur(8px)",
        transformOrigin: "50% 50%",
      });

      // Timeline mapped to scroll progress.
      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });

      const SEG = 1; // 1 segment per step (4 steps total => 4 segments)
      const IN = 0.46;
      const HOLD = 0.08;
      const OUT = 0.46;

      // Build steps: clean, non-overlapping, cinematic.
      DATA.forEach((_, i) => {
        const t0 = i * SEG;

        const leftEl = leftWordRefs.current[i];
        const rightEl = rightBlockRefs.current[i];
        if (!leftEl || !rightEl) return;

        // Keep ONLY this right block visible within its step window.
        tl.addLabel(`step-${i}`, t0);

        // Left word highlight begins at step start.
        tl.to(
          leftEl,
          {
            color: ORANGE,
            scale: 1.08,
            ease: "power4.out",
            duration: 0.2,
          },
          t0
        );

        // Right text enters (from below, blurred, slightly scaled down).
        tl.to(
          rightEl,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            ease: "power4.out",
            duration: IN,
          },
          t0
        );

        // Tiny hold for “cinematic” readability (still scroll-linked).
        tl.to(
          rightEl,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            ease: "none",
            duration: HOLD,
          },
          t0 + IN
        );

        // Right text exits upward with blur + fade.
        tl.to(
          rightEl,
          {
            y: -120,
            opacity: 0,
            filter: "blur(8px)",
            scale: 1,
            ease: "power4.in",
            duration: OUT,
          },
          t0 + IN + HOLD
        );

        // Left word returns to default near the end of the step.
        tl.to(
          leftEl,
          {
            color: NAVY,
            scale: 1,
            ease: "power4.in",
            duration: 0.25,
          },
          t0 + IN + HOLD + OUT - 0.25
        );

        // Safety: hard-set end state to avoid any interpolation artifacts.
        tl.set(
          rightEl,
          { opacity: 0, y: 120, scale: 0.96, filter: "blur(8px)" },
          t0 + SEG
        );
      });

      // Pin the inner layout while the section provides the scroll space (400vh).
      ScrollTrigger.create({
        trigger: sectionEl,
        start: "top top",
        end: "+=400%", // exactly 4 viewport heights of scroll
        scrub: true,
        pin: pinEl,
        pinSpacing: false, // section height (400vh) is the spacer; avoids double-spacing
        anticipatePin: 1,
        invalidateOnRefresh: true,
        animation: tl,
      });

      // Refresh after layout settles (fonts/responsive).
      ScrollTrigger.refresh();
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="story">
      <div ref={pinRef} className="story__pin">
        <div className="story__grid">
          {/* LEFT */}
          <div className="story__left" aria-label="Story steps">
            <div className="story__leftInner">
              {DATA.map((item, idx) => (
                <div
                  key={item.left}
                  ref={(el) => {
                    leftWordRefs.current[idx] = el;
                  }}
                  className="story__word"
                >
                  {item.left}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="story__right" aria-label="Story content">
            <div className="story__stage">
              {DATA.map((item, idx) => (
                <div
                  key={item.right}
                  ref={(el) => {
                    rightBlockRefs.current[idx] = el;
                  }}
                  className="story__block"
                >
                  <div className="story__blockInner">
                    <p className="story__rightText">{item.right}</p>
                  </div>
                </div>
              ))}
              {/* subtle baseline line for polish */}
              <div className="story__hairline" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
