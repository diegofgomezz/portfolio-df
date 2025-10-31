"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { personal } from "@/config/personal";

export function Contact() {
  const root = useRef<HTMLDivElement | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const optionsRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      // Animación de entrada con scroll trigger
      gsap.from(".contact-title", {
        scrollTrigger: {
          trigger: ".contact-title",
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        y: 40,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      gsap.from(".contact-subtitle", {
        scrollTrigger: {
          trigger: ".contact-subtitle",
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        y: 30,
        autoAlpha: 0,
        duration: 0.7,
        delay: 0.1,
        ease: "power3.out"
      });

      gsap.from(".contact-item", {
        scrollTrigger: {
          trigger: ".contact-item",
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        y: 25,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
      });

      gsap.from(".contact-cta", {
        scrollTrigger: {
          trigger: ".contact-cta",
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        scale: 0.95,
        autoAlpha: 0,
        duration: 0.7,
        delay: 0.4,
        ease: "back.out(1.3)"
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const handleEmailClick = () => {
    setShowOptions(true);
    if (optionsRef.current) {
      gsap.fromTo(optionsRef.current,
        { autoAlpha: 0, y: 20, scale: 0.95 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: "back.out(1.5)" }
      );
    }
  };

  const handleOpenForm = () => {
    setShowOptions(false);
    setShowForm(true);
    if (formRef.current) {
      gsap.fromTo(formRef.current,
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }
      );
    }
  };

  const handleCloseForm = () => {
    if (formRef.current) {
      gsap.to(formRef.current, {
        autoAlpha: 0,
        y: 20,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => setShowForm(false)
      });
    }
  };

  const handleCloseOptions = () => {
    if (optionsRef.current) {
      gsap.to(optionsRef.current, {
        autoAlpha: 0,
        y: 10,
        scale: 0.95,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => setShowOptions(false)
      });
    }
  };

  return (
    <section ref={root} id="contacto" className="section bg-zinc-50 relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Title */}
          <div className="contact-title mb-6">
            <span className="inline-block px-4 py-2 border-2 border-black uppercase font-mono tracking-widest text-sm font-bold">
              [ CONTACT ]
            </span>
          </div>

          {/* Subtitle */}
          <h2 className="contact-subtitle text-4xl md:text-6xl font-bold mb-4 uppercase font-mono tracking-wider">
            LET'S WORK
            <br />
            TOGETHER
          </h2>

          <p className="contact-subtitle text-lg text-zinc-600 mb-12 max-w-xl mx-auto">
            ¿Tienes un proyecto en mente? Me encantaría saber más sobre tu visión y cómo podemos crear algo increíble juntos.
          </p>

          {/* Contact Info */}
          <div className="space-y-4 mb-12">
            <div className="contact-item">
              <button
                onClick={handleEmailClick}
                className="inline-flex items-center gap-3 px-6 py-4 bg-white rounded-2xl border border-zinc-200 hover:border-black hover:shadow-lg transition-all duration-300 group"
              >
                <svg className="w-5 h-5 text-zinc-600 group-hover:text-black transition" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <span className="uppercase font-mono tracking-wider text-sm font-semibold">
                  {personal.email}
                </span>
              </button>
            </div>

            <div className="contact-item flex justify-center gap-4 flex-wrap">
              <a
                href={`https://instagram.com/${personal.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white rounded-full border border-zinc-200 hover:border-black hover:bg-black hover:text-white transition-all duration-300 uppercase font-mono tracking-wider text-xs font-semibold"
              >
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
                @{personal.instagram}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Options Modal */}
      {showOptions && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={handleCloseOptions}>
          <div
            ref={optionsRef}
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold uppercase font-mono tracking-wider mb-6 text-center">
              ¿Cómo prefieres contactar?
            </h3>
            
            <div className="space-y-4">
              <button
                onClick={handleOpenForm}
                className="w-full flex items-center justify-between gap-3 px-6 py-4 bg-black text-white rounded-2xl hover:bg-zinc-800 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  <span className="uppercase font-mono tracking-wider text-sm font-semibold">
                    Formulario Web
                  </span>
                </div>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/>
                  <path d="m12 5 7 7-7 7"/>
                </svg>
              </button>

              <a
                href={`mailto:${personal.email}?subject=Hola! Me gustaría trabajar contigo`}
                className="w-full flex items-center justify-between gap-3 px-6 py-4 bg-white border-2 border-black text-black rounded-2xl hover:bg-black hover:text-white transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  <span className="uppercase font-mono tracking-wider text-sm font-semibold">
                    Abrir Email
                  </span>
                </div>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/>
                  <path d="m12 5 7 7-7 7"/>
                </svg>
              </a>
            </div>

            <button
              onClick={handleCloseOptions}
              className="mt-6 w-full text-sm text-zinc-500 hover:text-black uppercase tracking-wider font-mono"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={handleCloseForm}>
          <div
            ref={formRef}
            className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold uppercase font-mono tracking-wider">
                Enviar Mensaje
              </h3>
              <button
                onClick={handleCloseForm}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors"
              >
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18"/>
                  <path d="m6 6 12 12"/>
                </svg>
              </button>
            </div>

            <form className="space-y-5" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const subject = `Nuevo mensaje de ${formData.get('name')}`;
              const body = `Nombre: ${formData.get('name')}%0D%0AEmail: ${formData.get('email')}%0D%0A%0D%0AMensaje:%0D%0A${formData.get('message')}`;
              window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
            }}>
              <div>
                <label className="block text-sm font-mono uppercase tracking-wider text-zinc-600 mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:border-black outline-none transition-colors font-mono"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label className="block text-sm font-mono uppercase tracking-wider text-zinc-600 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:border-black outline-none transition-colors font-mono"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-mono uppercase tracking-wider text-zinc-600 mb-2">
                  Mensaje
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border-2 border-zinc-200 focus:border-black outline-none transition-colors resize-none font-mono"
                  placeholder="Cuéntame sobre tu proyecto..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-black text-white rounded-full font-mono uppercase tracking-wider text-sm font-bold hover:bg-zinc-800 transition-all duration-300"
              >
                Enviar Mensaje
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m22 2-7 20-4-9-9-4Z"/>
                  <path d="M22 2 11 13"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
