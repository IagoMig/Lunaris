import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Features: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=400%', // Aumentado para 400vh para acomodar a entrada da gravidade
          pin: true,
          scrub: 1,
        }
      });

      // Configuração inicial
      gsap.set([text2Ref.current, text3Ref.current], { opacity: 0, scale: 0.5, filter: 'blur(10px)' });
      
      // Text 1 starts in a "singularity" (deep space gravity well)
      gsap.set(text1Ref.current, { 
        opacity: 0, 
        scale: 0.05, 
        y: -300,
        rotateZ: -15, 
        filter: 'blur(40px)' 
      });

      // Animação 1 -> Entrada por atração gravitacional
      tl.to(text1Ref.current, { 
        scale: 1, 
        y: 0,
        rotateZ: 0, 
        opacity: 1, 
        filter: 'blur(0px)', 
        duration: 1.5,
        ease: 'power3.out' // Dá a sensação de desaceleração após ser puxado
      })
      // Animação 1 -> Sai
      .to(text1Ref.current, { scale: 2, opacity: 0, filter: 'blur(10px)', duration: 1 })
      
      // Animação 2 -> Entra
      .to(text2Ref.current, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1 }, "-=0.5")
      // Animação 2 -> Sai
      .to(text2Ref.current, { scale: 2, opacity: 0, filter: 'blur(10px)', duration: 1 })
      
      // Animação 3 -> Entra
      .to(text3Ref.current, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1 }, "-=0.5")
      // Animação 3 -> Sai (opcional, sai para dar espaço para a próxima seção)
      .to(text3Ref.current, { scale: 2, opacity: 0, filter: 'blur(10px)', duration: 1 });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  const renderText = (ref: React.RefObject<HTMLDivElement | null>, number: string, title: string, desc: string, visual: React.ReactNode) => (
    <div ref={ref} className="absolute inset-0 flex flex-col items-center justify-center text-center will-change-transform px-6">
      
      {/* Visual background element that scales with the text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10 opacity-30">
        {visual}
      </div>

      <div className="font-mono text-xs text-foreground/50 mb-8 border-b border-white/10 pb-4 inline-block tracking-[0.2em] relative z-10">
        {number} / RECURSO
      </div>
      <h3 className="text-5xl md:text-7xl lg:text-8xl font-sans font-medium text-gradient mb-8 leading-[1.1] tracking-tight max-w-5xl relative z-10">
        {title}
      </h3>
      <p className="text-lg md:text-2xl text-foreground/60 font-light leading-relaxed max-w-3xl relative z-10">
        {desc}
      </p>
    </div>
  );

  return (
    <div id="section-features" ref={containerRef} className="relative h-screen w-full overflow-hidden bg-transparent">
      {/* Constellation subtle background */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none"></div>

      {renderText(text1Ref, "01", "Tudo se move em sincronia.", "A rede orbital garante que todos os componentes fiquem sincronizados em tempo real. Sem atrasos, sem atritos, apenas fluxo cinético puro.", 
        <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px]">
          <div className="absolute inset-0 border border-white/20 rounded-full border-dashed animate-spin-slow"></div>
          <div className="absolute inset-10 border border-white/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '20s' }}></div>
          <div className="absolute inset-20 border border-blue-500/20 rounded-full border-dashed animate-spin-slow" style={{ animationDuration: '40s' }}></div>
        </div>
      )}
      
      {renderText(text2Ref, "02", "Camadas de proteção absoluta.", "Segurança não é um adendo, é a fundação. Seus dados orbitam em campos criptografados de última geração.",
        <div className="relative w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[500px] md:h-[500px] flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full opacity-50 animate-pulse" style={{ animationDuration: '4s' }}>
            <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
            <polygon points="50,15 85,32 85,68 50,85 15,68 15,32" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
            <polygon points="50,25 75,38 75,62 50,75 25,62 25,38" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          </svg>
        </div>
      )}
      
      {renderText(text3Ref, "03", "Escala além dos limites.", "Nossa infraestrutura expande automaticamente conforme sua necessidade. Do primeiro usuário ao milésimo, a performance continua estelar.",
        <div className="relative w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] md:w-[800px] md:h-[800px] flex items-center justify-center perspective-1000">
          <div className="w-[1200px] h-[1200px] opacity-40" style={{ transform: 'rotateX(60deg) translateY(-200px)', backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          {/* Radial mask for the grid */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0D0E11_70%)]"></div>
        </div>
      )}
    </div>
  );
};
