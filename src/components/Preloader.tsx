"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let progress = 0;
    const duration = 2000; // 2 segundos
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      progress = Math.min((elapsed / duration) * 100, 100);

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          width: `${progress}%`,
          duration: 0.1,
          ease: "none"
        });
      }

      if (percentRef.current) {
        percentRef.current.textContent = Math.floor(progress).toString();
      }

      if (progress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Animación de salida
        setTimeout(() => {
          if (preloaderRef.current) {
            gsap.to(preloaderRef.current, {
              yPercent: -100,
              duration: 0.8,
              ease: "power3.inOut",
              onComplete: () => {
                setIsLoading(false);
              }
            });
          }
        }, 300);
      }
    };

    // Animar entrada de elementos
    const ctx = gsap.context(() => {
      gsap.from(".preloader-logo", {
        scale: 0.8,
        autoAlpha: 0,
        duration: 0.6,
        ease: "back.out(1.5)"
      });

      gsap.from(".preloader-bar", {
        scaleX: 0,
        duration: 0.5,
        delay: 0.3,
        ease: "power2.out"
      });

      gsap.from(".preloader-percent", {
        autoAlpha: 0,
        duration: 0.4,
        delay: 0.5
      });
    });

    requestAnimationFrame(updateProgress);

    return () => ctx.revert();
  }, []);

  if (!isLoading) return null;

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] bg-[#f7f7f8] flex items-center justify-center"
    >
      <div className="flex flex-col items-center gap-8">
        {/* Logo/Brand */}
        <div className="preloader-logo text-center">
          <div className="text-6xl md:text-8xl font-bold uppercase font-mono tracking-tight leading-none">
            <div className="block">DFDEZ</div>
            <div className="block -mt-2">PHOTOS</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="preloader-bar w-[300px] md:w-[400px]">
          <div className="relative h-[2px] bg-zinc-200 overflow-hidden">
            <div
              ref={progressRef}
              className="absolute inset-y-0 left-0 bg-black"
              style={{ width: "0%" }}
            ></div>
          </div>
          
          {/* Percentage */}
          <div className="preloader-percent flex items-center justify-between mt-3">
            <span className="text-xs uppercase tracking-widest font-mono text-zinc-400">
              Loading
            </span>
            <span className="text-sm font-mono font-bold flex items-baseline gap-1">
              <span ref={percentRef}>0</span>
              <span className="text-xs text-zinc-400">%</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
