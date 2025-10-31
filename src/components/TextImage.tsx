"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";

export function TextImage() {
  const root = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      // Animación del badge
      gsap.from(".about-badge", {
        scrollTrigger: {
          trigger: ".about-badge",
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        scale: 0.8,
        autoAlpha: 0,
        duration: 0.6,
        ease: "back.out(1.5)"
      });

      // Animación de la imagen
      gsap.from(".ti-image", {
        scrollTrigger: {
          trigger: root.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        x: -60,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Animación del título con split
      gsap.from(".ti-title", {
        scrollTrigger: {
          trigger: ".ti-title",
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        y: 40,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      // Animación de texto revelándose letra por letra
      if (textRef.current) {
        const text = textRef.current.textContent || "";
        textRef.current.innerHTML = "";
        
        const chars = text.split("");
        
        chars.forEach((char) => {
          const span = document.createElement("span");
          span.textContent = char;
          span.style.opacity = "0";
          span.style.display = "inline";
          if (char === " ") {
            span.style.whiteSpace = "pre";
          }
          textRef.current?.appendChild(span);
        });
        
        gsap.to(textRef.current.children, {
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse"
          },
          opacity: 1,
          duration: 0.03,
          stagger: 0.015,
          ease: "none"
        });
      }

      gsap.from(".ti-paragraph", {
        scrollTrigger: {
          trigger: ".ti-paragraph",
          start: "top 90%",
          toggleActions: "play none none reverse"
        },
        y: 30,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power2.out"
      });

      gsap.from(".ti-cta", {
        scrollTrigger: {
          trigger: ".ti-cta",
          start: "top 90%",
          toggleActions: "play none none reverse"
        },
        scale: 0.9,
        autoAlpha: 0,
        duration: 0.6,
        ease: "back.out(1.5)"
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const img = require("@/media/DSC04667.jpg") as unknown as { src: string; height: number; width: number };

  return (
    <section ref={root} className="section bg-white">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div ref={imageRef} className="ti-image relative aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-black/5">
            <Image 
              src={img} 
              alt="Sobre mí" 
              fill 
              className="object-cover" 
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Content */}
          <div className="ti-copy space-y-6">
            <div className="about-badge inline-block px-4 py-2 border-2 border-black uppercase font-mono tracking-widest text-xs font-bold">
              [ ABOUT ME ]
            </div>

            <h2 className="ti-title text-4xl md:text-6xl font-bold uppercase font-mono tracking-wider leading-tight">
              CAPTURING
              <br />
              MOMENTS
            </h2>

            <p ref={textRef} className="ti-text text-zinc-700 text-lg leading-relaxed break-words">
              Fotógrafo especializado en capturar la esencia y la emoción de cada momento. Mi trabajo se centra en crear imágenes que cuenten historias y transmitan sensaciones.
            </p>

            <p className="ti-paragraph text-zinc-600 leading-relaxed">
              Con pasión por la fotografía automotriz y editorial, trabajo con marcas y particulares para crear contenido visual único que destaque y conecte con su audiencia.
            </p>

            <div className="ti-cta pt-4">
              <a 
                className="btn inline-flex items-center gap-2" 
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector("#contacto");
                  if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                  }
                }}
              >
                Hablemos
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
