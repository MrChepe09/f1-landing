"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ScrollProgressCarProps = {
  image: string;
  theme: "ferrari" | "mercedes";
  reverse?: boolean;
};

export function ScrollProgressCar({
  image,
  theme,
  reverse = false,
}: ScrollProgressCarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, ratio)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const adjustedProgress = reverse ? 1 - progress : progress;
  const xPosition = -15 + adjustedProgress * 130;

  return (
    <div className="pointer-events-none fixed -bottom-10 left-0 z-50 hidden h-40 w-full overflow-visible md:block">
      <div
        className={`absolute ${theme === 'ferrari' ? 'bottom-4' : '-bottom-7'} transition-transform duration-100 ease-out`}
        style={{ transform: `translateX(${xPosition}vw)` }}
      >
        <div
          className={`absolute bottom-4 left-0 right-0 h-6 rounded-full blur-xl ${
            theme === "ferrari" ? "bg-red-500/50" : "bg-cyan-400/50"
          }`}
        />
        <Image
          src={image}
          alt={`${theme} F1 car side view`}
          width={500}
          height={160}
          className={`${theme === "ferrari" ? "h-40" : "h-50"} w-auto object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.5)] ${
            reverse ? "-scale-x-100" : ""
          }`}
          priority
        />
      </div>
    </div>
  );
}
