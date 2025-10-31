"use client";

import { useEffect, useRef, useState } from "react";

// Minimal top progress bar (no numbers)
export function TopProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let raf = 0;
    let progress = 0; // 0..100
    const tick = () => {
      // Ease towards 90% until load
      progress += (90 - progress) * 0.05;
      if (barRef.current) barRef.current.style.width = `${progress}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const done = () => {
      cancelAnimationFrame(raf);
      progress = 100;
      if (barRef.current) barRef.current.style.width = `100%`;
      // Hide after a brief delay for a smooth finish
      setTimeout(() => setVisible(false), 300);
    };

    if (document.readyState === "complete") {
      done();
    } else {
      window.addEventListener("load", done, { once: true });
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", done);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-black/5">
      <div ref={barRef} className="h-full bg-black" style={{ width: 0, transition: "width .2s ease" }} />
    </div>
  );
}
