
"use client";

import { useEffect, useState } from "react";

type AuraScrollBackgroundProps = {
  darkColor?: string;
  lightColor?: string;
};

export function AuraScrollBackground({
  darkColor = "#080B0D",
  lightColor = "#FFFFFF",
}: AuraScrollBackgroundProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const scenes = Array.from(
          document.querySelectorAll<HTMLElement>("[data-aura-scene]")
        );

        if (scenes.length === 0) return;

        const viewportCenter = window.innerHeight / 2;

        let current = scenes[0];
        let next = scenes[0];
        let blend = 0;

        for (let i = 0; i < scenes.length - 1; i++) {
          const a = scenes[i].getBoundingClientRect();
          const b = scenes[i + 1].getBoundingClientRect();

          const start = a.top + a.height / 2;
          const end = b.top + b.height / 2;

          if (viewportCenter >= start && viewportCenter <= end) {
            current = scenes[i];
            next = scenes[i + 1];
            blend = (viewportCenter - start) / (end - start);
            break;
          }

          if (viewportCenter > end) {
            current = scenes[i + 1];
            next = scenes[i + 1];
          }
        }

        const currentDark = current.dataset.auraTheme === "dark";
        const nextDark = next.dataset.auraTheme === "dark";

        const value =
          (currentDark ? 0 : 1) * (1 - blend) +
          (nextDark ? 0 : 1) * blend;

        setProgress(value);
      });
    };

    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundColor: `color-mix(in srgb, ${darkColor} ${(1 - progress) * 100}%, ${lightColor})`,
      }}
    />
  );
}
