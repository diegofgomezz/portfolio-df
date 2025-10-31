"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { personal } from "@/config/personal";
import Image from "next/image";

const smoothScrollTo = (target: string) => {
  const element = document.querySelector(target);
  if (element) {
    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
};

export function Hero() {
  const root = useRef<HTMLDivElement | null>(null);
  const image1Ref = useRef<HTMLDivElement | null>(null);
  const image2Ref = useRef<HTMLDivElement | null>(null);
  const image3Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ 
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
      
      // Animaciones iniciales más dramáticas
      tl.from(".hero-label", { 
        y: -20, 
        autoAlpha: 0, 
        duration: 0.6,
        ease: "back.out(1.5)" 
      })
      .from(".hero-title-line", { 
        y: 100, 
        autoAlpha: 0, 
        duration: 0.8,
        stagger: 0.1,
        ease: "power4.out"
      }, "-=0.3")
      .from(".hero-subtitle", { 
        y: 30, 
        autoAlpha: 0, 
        duration: 0.7 
      }, "-=0.4")
      .from(".hero-cta-btn", { 
        scale: 0.8,
        autoAlpha: 0, 
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)"
      }, "-=0.3")
      .from(".hero-image", { 
        scale: 1.2,
        autoAlpha: 0, 
        duration: 1.2,
        ease: "power3.out"
      }, "-=0.8");

      // Animación continua sutil en las imágenes
      gsap.to(".hero-image-float", {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Parallax en scroll
      gsap.to(".hero-image", {
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        y: 100,
        ease: "none"
      });
    }, root);

    return () => ctx.revert();
  }, []);

  // Efecto de seguimiento del cursor en las imágenes
  useEffect(() => {
    if (typeof window === "undefined") return;

    const images = [image1Ref.current, image2Ref.current, image3Ref.current];
    
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      images.forEach((img, index) => {
        if (!img) return;
        
        const speed = (index + 1) * 0.02; // Diferentes velocidades
        const x = (clientX - centerX) * speed;
        const y = (clientY - centerY) * speed;

        gsap.to(img, {
          x: x,
          y: y,
          duration: 1.5,
          ease: "power2.out"
        });
      });
    };

    const handleMouseEnter = (imgRef: HTMLDivElement | null) => {
      if (!imgRef) return;
      gsap.to(imgRef, {
        scale: 1.05,
        duration: 0.4,
        ease: "power2.out"
      });
    };

    const handleMouseLeave = (imgRef: HTMLDivElement | null) => {
      if (!imgRef) return;
      gsap.to(imgRef, {
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
      });
    };

    // Event listeners
    window.addEventListener("mousemove", handleMouseMove);
    
    images.forEach((img) => {
      if (img) {
        img.addEventListener("mouseenter", () => handleMouseEnter(img));
        img.addEventListener("mouseleave", () => handleMouseLeave(img));
      }
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      images.forEach((img) => {
        if (img) {
          img.removeEventListener("mouseenter", () => handleMouseEnter(img));
          img.removeEventListener("mouseleave", () => handleMouseLeave(img));
        }
      });
    };
  }, []);

  const featuredImages = [
    require("@/media/DSC04711-Mejorado-NR.jpg"),
    require("@/media/DSC06125-Mejorado-NR.jpg"),
    require("@/media/CS-25-10-25--16.jpg"),
  ];

  return (
    <section ref={root} className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="hero-label inline-block">
              <span className="px-4 py-2 border-2 border-black uppercase font-mono tracking-widest text-xs font-bold">
                [ PHOTOGRAPHER ]
              </span>
            </div>

            <div className="space-y-2 overflow-hidden">
              <h1 className="text-6xl md:text-8xl font-bold uppercase font-mono tracking-tight leading-none">
                <div className="hero-title-line overflow-hidden">
                  <span className="block">DFDEZ</span>
                </div>
                <div className="hero-title-line overflow-hidden">
                  <span className="block">PHOTOS</span>
                </div>
              </h1>
            </div>

            <p className="hero-subtitle text-xl md:text-2xl text-zinc-600 max-w-lg leading-relaxed">
              {personal.tagline}
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                className="hero-cta-btn inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-mono uppercase tracking-wider text-sm font-bold hover:scale-105 transition-transform duration-300"
                href="#galeria"
                onClick={(e) => { e.preventDefault(); smoothScrollTo("#galeria"); }}
              >
                Ver Galería
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
              <a 
                className="hero-cta-btn inline-flex items-center gap-2 px-8 py-4 border-2 border-black text-black rounded-full font-mono uppercase tracking-wider text-sm font-bold hover:bg-black hover:text-white transition-all duration-300"
                href="#contacto"
                onClick={(e) => { e.preventDefault(); smoothScrollTo("#contacto"); }}
              >
                Contactar
              </a>
            </div>
          </div>

          {/* Right Images Grid */}
          <div className="relative h-[600px] lg:h-[700px]">
            {/* Main large image */}
            <div 
              ref={image1Ref}
              className="hero-image hero-image-float absolute top-0 right-0 w-[70%] h-[55%] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 cursor-pointer"
            >
              <Image
                src={featuredImages[0]}
                alt="Featured work"
                fill
                className="object-cover pointer-events-none"
                priority
              />
            </div>

            {/* Second image */}
            <div 
              ref={image2Ref}
              className="hero-image absolute bottom-[15%] left-0 w-[55%] h-[45%] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 cursor-pointer" 
              style={{ animationDelay: "0.2s" }}
            >
              <Image
                src={featuredImages[1]}
                alt="Featured work"
                fill
                className="object-cover pointer-events-none"
              />
            </div>

            {/* Third accent image */}
            <div 
              ref={image3Ref}
              className="hero-image hero-image-float absolute top-[45%] right-[15%] w-[40%] h-[30%] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 cursor-pointer" 
              style={{ animationDelay: "0.4s" }}
            >
              <Image
                src={featuredImages[2]}
                alt="Featured work"
                fill
                className="object-cover pointer-events-none"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hero-subtitle">
        <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-zinc-400 to-transparent"></div>
      </div>
    </section>
  );
}
