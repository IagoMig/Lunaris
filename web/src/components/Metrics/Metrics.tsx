import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Counter: React.FC<{ value: number; suffix?: string; isFloat?: boolean; duration?: number }> = ({ value, suffix = '', isFloat = false, duration = 2.5 }) => {
  const [count, setCount] = useState("0");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(obj, {
            val: value,
            duration: duration,
            ease: 'power3.out',
            onUpdate: () => {
              // Garante que o número não pule (ex: 99.9 ao invés de 99.90) usando toFixed(2)
              setCount(isFloat ? obj.val.toFixed(2) : Math.floor(obj.val).toString());
            }
          });
        },
        once: true
      });
    }, ref);

    return () => ctx.revert();
  }, [value, isFloat, duration]);

  return (
    <div ref={ref} className="text-5xl lg:text-6xl xl:text-7xl font-sans font-medium tracking-tighter text-gradient flex items-baseline">
      {count}
      <span className="text-3xl lg:text-4xl text-foreground/40 ml-1 tracking-normal font-light">{suffix}</span>
    </div>
  );
};

export const Metrics: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Animação de Entrada (Cards subindo)
      gsap.fromTo(itemsRef.current, {
        y: 60,
        opacity: 0,
        scale: 0.95,
        rotateX: -10,
      }, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 65%',
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-metrics" ref={containerRef} className="py-32 relative overflow-hidden perspective-1000 bg-transparent">
      
      {/* Efeito Visual de Fundo: Anéis Orbitais Grandes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-30">
         <div className="absolute w-[1200px] h-[1200px] border border-white/5 rounded-full animate-spin-slow"></div>
         <div className="absolute w-[800px] h-[800px] border border-white/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="mb-20 text-center">
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs font-mono text-foreground/80 tracking-widest uppercase">Telemetria de Sistema</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-medium text-gradient mb-6 tracking-tight">
            Desempenho em <br/>escala universal.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: 99.99, suffix: '%', isFloat: true, label: 'Confiabilidade', desc: 'Uptime garantido por arquitetura descentralizada.' },
            { value: 24, suffix: '/7', isFloat: false, label: 'Monitoramento', desc: 'Sistemas de verificação contínua operando sem parar.' },
            { value: 10, suffix: 'x', isFloat: false, label: 'Aceleração', desc: 'Multiplicador de eficiência em fluxos complexos.' },
            { value: 0, suffix: '', isFloat: false, label: 'Escala', desc: 'Infraestrutura flexível sem limites pré-alocados.', custom: true }
          ].map((metric, i) => (
            <div 
              key={i} 
              ref={el => { itemsRef.current[i] = el; }} 
              className="group relative p-8 rounded-3xl glass-panel-dark border border-white/5 hover:border-white/20 transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col justify-between min-h-[320px] bg-[#0a0a0a]/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full border border-white/10 bg-black/50 flex items-center justify-center mb-8 shadow-[0_0_15px_rgba(255,255,255,0.02)] group-hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] group-hover:border-white/30 transition-all duration-500">
                   <div className="w-1.5 h-1.5 bg-foreground rounded-full group-hover:scale-[2.5] transition-transform duration-500 ease-out"></div>
                </div>

                <div className="font-mono text-xs text-foreground/50 uppercase tracking-widest mb-3">{metric.label}</div>
                <div className="text-sm text-foreground/40 font-light leading-relaxed mb-6">
                  {metric.desc}
                </div>
              </div>

              <div className="relative z-10 mt-auto border-t border-white/5 pt-6 group-hover:border-white/10 transition-colors duration-500">
                {metric.custom ? (
                   <div className="text-6xl xl:text-7xl font-sans font-light tracking-tight text-gradient">∞</div>
                ) : (
                   <Counter value={metric.value} suffix={metric.suffix} isFloat={metric.isFloat} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
