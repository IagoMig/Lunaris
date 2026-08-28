import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const System: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrada do código (Fade in / Sobe)
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
          end: 'center center',
          scrub: 1,
        },
      });

      entranceTl.from(codeRef.current, {
        y: 100,
        opacity: 0,
        filter: 'blur(10px)',
        scale: 0.95,
        duration: 1,
      });

      // 2. Travamento (Pin) e Push-back (Sumiço no fundo)
      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=100%', // Duração do efeito de ir para trás (100vh)
          pin: true,
          pinSpacing: false, // Fundamental: permite que a Features.tsx suba por cima sem empurrar o layout
          scrub: 1,
        }
      });

      pinTl.to(wrapperRef.current, {
        scale: 0.7,
        opacity: 0,
        y: -100,
        filter: 'blur(30px)',
        duration: 1,
        ease: 'power2.inOut'
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-system" ref={containerRef} className="min-h-screen py-24 lg:h-screen lg:py-0 flex items-center relative z-20 overflow-hidden">
      <div ref={wrapperRef} className="container mx-auto px-6 max-w-7xl will-change-transform w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <div className="flex flex-col gap-8 max-w-xl">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-sans font-medium leading-[1.1] text-gradient tracking-tight">
              Um único sistema.<br />Tudo conectado.
            </h2>
            <p className="text-xl text-foreground/60 font-light leading-relaxed">
              Lunaris integra de forma contínua serviços distribuídos, análises em tempo real e fluxos de trabalho dinâmicos, guiados puramente por código.
            </p>
          </div>

          {/* Right Pure Code Section */}
          <div 
            ref={codeRef}
            className="w-full relative flex items-center justify-start lg:justify-end min-w-0"
          >
            {/* Ambient glow behind the code */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>
            
            <pre className="font-mono text-xs md:text-sm lg:text-lg leading-[2] text-foreground/80 overflow-x-auto overflow-y-hidden w-full max-w-full relative z-10 p-6 md:p-8 rounded-xl bg-[#050505]/50 border border-white/5 backdrop-blur-3xl shadow-2xl">
              <code>
                <span className="text-purple-400">import</span> {'{'} Core, Orbit {'}'} <span className="text-purple-400">from</span> <span className="text-green-300">'@lunaris/system'</span>;
                <br/><br/>
                <span className="text-purple-400">const</span> system = <span className="text-blue-400">new</span> <span className="text-yellow-200">Core</span>({'{'}
                <br/>
                &nbsp;&nbsp;environment: <span className="text-green-300">'production'</span>,
                <br/>
                &nbsp;&nbsp;scale: <span className="text-orange-300">Infinity</span>,
                <br/>
                &nbsp;&nbsp;autoSync: <span className="text-orange-300">true</span>
                <br/>
                {'}'});
                <br/><br/>
                system.<span className="text-yellow-200">on</span>(<span className="text-green-300">'ready'</span>, () <span className="text-purple-400">=&gt;</span> {'{'}
                <br/>
                &nbsp;&nbsp;<span className="text-purple-400">const</span> orbit = system.<span className="text-yellow-200">deploy</span>({'{'}
                <br/>
                &nbsp;&nbsp;&nbsp;&nbsp;nodes: <span className="text-green-300">'global'</span>,
                <br/>
                &nbsp;&nbsp;&nbsp;&nbsp;encryption: <span className="text-green-300">'quantum'</span>
                <br/>
                &nbsp;&nbsp;{'}'});
                <br/><br/>
                &nbsp;&nbsp;orbit.<span className="text-yellow-200">start</span>();
                <br/>
                &nbsp;&nbsp;<span className="text-blue-400">console</span>.<span className="text-yellow-200">log</span>(<span className="text-green-300">'[Lunaris] Órbita ativada.'</span>);
                <br/>
                {'}'});
              </code>
            </pre>
          </div>
          
        </div>
      </div>
    </section>
  );
};
