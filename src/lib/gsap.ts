"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Register once in module scope
if (typeof window !== "undefined" && gsap && (gsap as any).registerPlugin) {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
