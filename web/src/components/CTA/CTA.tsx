import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const CTA: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Darken background and show orbits when entering CTA
      gsap.to(containerRef.current, {
        backgroundColor: '#1a1818',
        duration: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 50%',
          end: 'bottom bottom',
          scrub: true,
        }
      });

      gsap.from(orbitRef.current, {
        scale: 0.5,
        opacity: 0,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        }
      });

      if (textRef.current) {
        gsap.fromTo(textRef.current.children, {
          y: 30,
          opacity: 0,
        }, {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
          }
        });
      }

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-cta" ref={containerRef} className="py-40 relative overflow-hidden transition-colors duration-1000">
      {/* Saturn Abstraction Composition */}
      <div 
        ref={orbitRef}
        className="absolute top-1/2 left-1/2 w-[1200px] h-[1200px] pointer-events-none flex items-center justify-center opacity-40 will-change-transform"
        style={{ transform: 'translate(-50%, -50%)', perspective: '1200px', transformStyle: 'preserve-3d' }}
      >
        {/* Saturn Body */}
        <div className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-br from-[#2a2a2a] via-[#0a0a0a] to-[#000000] shadow-[inset_-30px_-30px_60px_rgba(255,255,255,0.05),_0_0_80px_rgba(255,255,255,0.1)] z-10 flex items-center justify-center">
            <div className="absolute w-full h-full rounded-full border border-white/10 bg-white/[0.02]"></div>
        </div>

        {/* Saturn Rings System */}
        <div className="absolute z-0 w-[700px] h-[700px] border-[2px] border-white/20 rounded-full animate-spin-slow shadow-[0_0_50px_rgba(255,255,255,0.1)]" style={{ transform: 'rotateX(75deg) rotateY(-20deg) rotateZ(0deg)' }}></div>
        <div className="absolute z-0 w-[740px] h-[740px] border-[4px] border-white/10 rounded-full animate-spin-slow" style={{ transform: 'rotateX(75deg) rotateY(-20deg) rotateZ(0deg)', animationDuration: '40s' }}></div>
        <div className="absolute z-0 w-[780px] h-[780px] border border-white/5 rounded-full animate-spin-slow" style={{ transform: 'rotateX(75deg) rotateY(-20deg) rotateZ(0deg)', animationDirection: 'reverse', animationDuration: '25s' }}></div>
        <div className="absolute z-0 w-[950px] h-[950px] border border-white/[0.03] rounded-full" style={{ transform: 'rotateX(75deg) rotateY(-20deg) rotateZ(0deg)', borderStyle: 'dashed' }}></div>
        
        {/* Glow / Nebula effect behind Saturn */}
        <div className="absolute z-0 w-[800px] h-[400px] bg-foreground/5 blur-[120px] rounded-full transform rotate-[-20deg]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div ref={textRef} className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="w-12 h-12 mb-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center shadow-lg">
             <div className="w-4 h-4 bg-foreground rounded-full"></div>
          </div>
          <h2 className="text-6xl md:text-8xl font-sans font-medium tracking-tight mb-8 text-gradient">
            Construído para o <br /> que vem a seguir.
          </h2>
          <p className="text-xl text-foreground/60 font-light mb-12 max-w-2xl">
            Junte-se à rede orbital. Escale sua inteligência, automatize seus fluxos de trabalho e expanda seu universo digital hoje.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 relative z-20">
          <a 
            href="https://wa.me/5541991091473"
            target="_blank" 
            rel="noopener noreferrer"
            className="px-10 py-5 rounded-full bg-foreground text-background font-medium hover:scale-105 transition-transform flex items-center gap-2"
          >
            Falar no WhatsApp
          </a>
          <a 
            href="https://www.instagram.com/lunaris.sites"
            target="_blank" 
            rel="noopener noreferrer"
            className="px-10 py-5 rounded-full border border-white/20 text-foreground hover:bg-white/5 transition-colors flex items-center gap-2"
          >
            Nosso Instagram
          </a>
        </div>
        </div>
      </div>
    </section>
  );
};
