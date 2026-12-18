"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function Slider() {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const trackElement = track.current;
    if (!trackElement) return;

    const groups = trackElement.querySelectorAll<HTMLElement>(".slide-group");
    const bars = trackElement.querySelectorAll<HTMLElement>(".slide-bar");
    if (groups.length < 2) return;

    // The second copy starts exactly where the first copy ends.
    const loopDistance = groups[1].offsetLeft;

    gsap.to(trackElement, {
      x: -loopDistance,
      duration: 9,
      ease: "none",
      repeat: -1,
    });

    gsap.to(bars, {
      scaleY: 10,
      transformOrigin: "bottom",
      duration: 0.8,
      ease: "power2.inOut",
      stagger: 0.12,
      repeat: -1,
      yoyo: true,
    });
  }, { scope: track });

  const bars = Array.from({ length: 10 });

  return (
    <div className="flex justify-center">
      <div className="absolute top-20 z-20 h-[130px] w-[70vw] overflow-hidden">
        <div ref={track} className="flex h-full w-max gap-3">
          {[0, 1].map((copy) => (
            <div className="slide-group flex h-full shrink-0 items-end gap-3" key={copy}>
              {bars.map((_, index) => (
                <div
                  className="slide-bar h-1 w-40 shrink-0 bg-red-300"
                  key={`${copy}-${index}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Slider;
