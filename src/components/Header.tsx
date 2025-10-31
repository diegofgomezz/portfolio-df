"use client";

import { personal } from "@/config/personal";
import { useMemo } from "react";

export function Header() {
  const brand = useMemo(() => {
    return { top: "DFDEZ", bottom: "PHOTOS" };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      // Usar Lenis si está disponible, sino scroll nativo
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(offsetPosition, { duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      } else {
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  };

  const LinkBracket = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a 
      href={href} 
      onClick={(e) => handleClick(e, href)}
      className="uppercase font-mono tracking-widest text-sm text-zinc-700 hover:text-black transition cursor-pointer"
    >
      [ {children} ]
    </a>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur border-b border-black/10 bg-white/70">
      <div className="container grid [grid-template-columns:auto_1fr_auto] items-center h-16">
        {/* Brand stacked */}
        <a href="#" className="leading-[0.95] font-extrabold uppercase text-black select-none">
          <span className="block text-xl">{brand.top}</span>
          <span className="block text-xl -mt-1">{brand.bottom}</span>
        </a>

        {/* Centered nav */}
        <nav className="hidden md:flex justify-center items-center gap-8 whitespace-nowrap">
          <LinkBracket href="#sobre">About</LinkBracket>
          <LinkBracket href="#galeria">Gallery</LinkBracket>
          <LinkBracket href="#contacto">Contact</LinkBracket>
        </nav>

        {/* Right contact */}
        <div className="flex justify-end">
          <a 
            href="#contacto" 
            onClick={(e) => handleClick(e, "#contacto")}
            className="group uppercase tracking-wider text-sm flex items-center gap-2 text-black cursor-pointer relative overflow-hidden px-4 py-2 rounded-full border border-black/10 hover:border-black/30 transition-all duration-300"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Contact me</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[1px] relative z-10 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white">
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
            {/* Background animation */}
            <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"></span>
          </a>
        </div>
      </div>
    </header>
  );
}
