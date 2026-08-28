import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const interfaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: true,
        },
      });

      // Move title away
      tl.to(titleRef.current, {
        y: -100,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 2,
      }, 0);

      // Interface appears
      tl.fromTo(
        interfaceRef.current,
        { y: 200, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 2 },
        1
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-hero" ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <div ref={titleRef} className="flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-foreground animate-pulse"></span>
            <span className="text-xs font-mono text-foreground/80 tracking-widest">LUNARIS / SISTEMA 01</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-sans font-medium tracking-tight leading-[1.1] mb-6 text-gradient max-w-4xl">
            Construa o que <br /> vem a seguir.
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 max-w-2xl font-light mb-10">
            Um sistema digital de próxima geração desenhado para acelerar seu fluxo de trabalho, orquestrar serviços distribuídos e expandir seu ecossistema.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href="https://wa.me/5541991091473" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-foreground text-background font-medium hover:scale-105 transition-transform flex items-center gap-2"
            >
              Falar no WhatsApp
            </a>
            <a 
              href="https://www.instagram.com/lunaris.sites" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-white/20 text-foreground hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              Nosso Instagram
            </a>
          </div>
        </div>

        {/* Transforming Interface elements that appear on scroll */}
        <div ref={interfaceRef} className="absolute top-[85%] md:top-[80%] w-full max-w-5xl opacity-0 pointer-events-none px-4 md:px-0">
          <div className="glass-panel rounded-2xl p-4 md:p-6 border border-white/10 flex flex-col gap-4 overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="text-xs font-mono text-foreground/50 ml-4">system_monitor.tsx</span>
            </div>
            <div className="font-mono text-xs md:text-sm text-foreground/70 overflow-x-auto whitespace-pre pb-2">
              <span className="text-purple-400">const</span> <span className="text-blue-400">system</span> = <span className="text-purple-400">await</span> lunaris.<span className="text-yellow-200">initialize</span>()<br/><br/>
              system.<span className="text-yellow-200">execute</span>({'{'}<br/>
              &nbsp;&nbsp;mode: <span className="text-green-300">"hyper_scale"</span>,<br/>
              &nbsp;&nbsp;target: <span className="text-green-300">"global_distribution"</span><br/>
              {'}'})
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
