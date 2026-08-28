import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const baseCompanies = [
  { name: 'EG Mídia Digital', role: 'Plataforma de Alta Performance', desc: 'Arquitetura e desenvolvimento de uma plataforma de gestão de mídia digital focada em tempo real. Implementação de nós distribuídos para garantir latência zero na entrega de ativos.', tags: ['Web App', 'Escala Global'] },
  { name: 'Bull Prime', role: 'E-commerce Premium', desc: 'Reestruturação completa da experiência de compra. Desenvolvemos uma interface imersiva e integrada com sistemas de logística avançada, com performance máxima.', tags: ['E-commerce', 'UI/UX'] },
  { name: 'Turma do Tio Pipoca', role: 'Hub Interativo', desc: 'Criação de um ambiente digital seguro e altamente dinâmico, com servidores otimizados para streaming de vídeo e conteúdo educacional de rápido carregamento.', tags: ['Interativo', 'Plataforma'] },
  { name: 'MH Vidraçaria', role: 'Sistema Web 3D', desc: 'Automatização do fluxo de trabalho através de uma plataforma web capaz de renderizar orçamentos em tempo real, conectando fornecedores e clientes finais com extrema precisão.', tags: ['Sistema Web', 'Automação'] },
  { name: 'JCEM Oficina', role: 'ERP Customizado', desc: 'Digitalização total do chão de oficina. Um painel de controle que rastreia inventário e comunicação com o cliente, orquestrado pela nossa infraestrutura.', tags: ['ERP', 'Gestão'] },
  { name: 'Líder Estética', role: 'Booking Experience', desc: 'Uma interface de agendamento ultra-rápida, sincronizada com o calendário físico da empresa, proporcionando uma experiência de luxo desde o primeiro clique.', tags: ['Agendamento', 'Design'] },
  { name: 'Grupo Vórtex', role: 'Inteligência de Dados', desc: 'Processamento massivo de dados em nuvem. Nossa infraestrutura permitiu ao Grupo Vórtex analisar gigabytes de informações de mercado em milissegundos.', tags: ['Big Data', 'Cloud'] },
  { name: 'Nova Era', role: 'Portal Corporativo', desc: 'Unificação da comunicação corporativa. Um sistema resiliente desenhado para nunca sair do ar, servindo milhares de acessos simultâneos com estabilidade absoluta.', tags: ['Corporativo', 'Alta Disponibilidade'] },
  { name: 'Quantum Logística', role: 'Supply Chain', desc: 'Sistemas preditivos e rastreamento de frota.', tags: ['Logística', 'Infra'] },
  { name: 'Aurora Health', role: 'Telemedicina', desc: 'Consultas em tempo real com latência zero.', tags: ['Saúde', 'WebRTC'] },
  { name: 'Nexus Finance', role: 'Fintech Hub', desc: 'Processamento de milhões de transações diárias.', tags: ['Fintech', 'Segurança'] },
  { name: 'Stellar Labs', role: 'Biotecnologia', desc: 'Simulações complexas de dados em tempo real.', tags: ['Pesquisa', 'Big Data'] },
  { name: 'Omni Media', role: 'Streaming Network', desc: 'Plataforma de vídeo com escala sob demanda.', tags: ['Streaming', 'Scale'] },
  { name: 'Vertex Games', role: 'Multiplayer Engine', desc: 'Sincronização global sem lag.', tags: ['Games', 'Cloud'] },
  { name: 'Cygnus Aero', role: 'Dashboard Aviônico', desc: 'Telemetria em tempo real.', tags: ['Aviação', 'IoT'] },
  { name: 'Pulsar Energy', role: 'Smart Grid', desc: 'Controle descentralizado mundial.', tags: ['Energia', 'Automação'] },
  { name: 'Zenith Retail', role: 'PDV Global', desc: 'Frente de caixa sincronizado.', tags: ['Varejo', 'ERP'] },
  { name: 'Hyperion', role: 'Processamento de Dados', desc: 'Nós otimizados para inferência rápida.', tags: ['Dados', 'Cloud'] },
  { name: 'Atlas Bank', role: 'Core Bancário', desc: 'Ledger distribuído inviolável.', tags: ['Financeiro', 'Core'] },
  { name: 'Orion Motors', role: 'Veículos Conectados', desc: 'Rede de dados para carros autônomos.', tags: ['Automotivo', 'Rede'] },
  { name: 'Lyra Sound', role: 'Áudio Espacial', desc: 'Plataforma de música hi-res.', tags: ['Áudio', 'Web'] },
  { name: 'Draco Sec', role: 'Cybersecurity', desc: 'Monitoramento contínuo de intrusões.', tags: ['Segurança', 'NOC'] },
  { name: 'Vela Shipping', role: 'Logística Marítima', desc: 'Gestão portuária integrada.', tags: ['Marítimo', 'Dados'] },
  { name: 'Crux Education', role: 'E-learning', desc: 'Salas de aula virtuais distribuídas.', tags: ['Educação', 'Plataforma'] },
];

// Project Detail View (Full Page)
const ProjectDetailView = ({ project, onBack }: { project: typeof baseCompanies[0], onBack: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0); 
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    );
  }, []);

  const handleClose = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.4,
      ease: 'power3.in',
      onComplete: onBack
    });
  };

  return (
    <div ref={containerRef} className="fixed inset-0 z-[200] bg-[#050505] overflow-hidden text-white">
      {/* Deep Space Infinity Background (Optimized ZERO-LAG Radial Gradient) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120vw] h-[800px] max-w-[1200px] bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_60%)] mix-blend-screen pointer-events-none"></div>
      
      {/* Navbar */}
      <div className="sticky top-0 z-50 px-4 py-4 md:px-8 border-b border-white/5 bg-[#050505]/90 backdrop-blur-md flex items-center justify-between">
        <button 
          onClick={handleClose}
          className="group flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 text-xs md:text-sm font-mono tracking-widest text-white/70 hover:text-white"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
          VOLTAR PARA GALÁXIA
        </button>
        <div className="hidden md:flex items-center gap-2 opacity-50">
           <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
           <span className="font-mono text-xs uppercase tracking-widest">Sinal Estabelecido</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-6 py-12 md:py-16 relative z-10 flex flex-col justify-center min-h-[calc(100vh-80px)]">
         
         {/* Metadata */}
         <div className="mb-6 inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 w-fit">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.5)]"></span>
            <span className="text-[10px] md:text-xs font-mono text-foreground/80 tracking-widest uppercase">{project.role}</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans font-light tracking-tighter mb-6 text-white leading-tight break-words">
            {project.name}
          </h1>

          {/* Clean Tags Pills */}
          <div className="flex flex-wrap gap-3 mb-10">
            {project.tags.map((tag, i) => (
               <span key={i} className="px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.02] text-xs font-mono text-white/50 tracking-wider">
                  {tag}
               </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-2xl md:text-3xl text-white/70 font-light leading-relaxed max-w-4xl mb-16">
            {project.desc}
          </p>

          <div className="w-full max-w-3xl h-px bg-gradient-to-r from-white/10 to-transparent mb-12"></div>

          {/* Clean Infrastructure Metrics */}
          <div className="flex flex-col sm:flex-row gap-12 md:gap-24 w-full">
            <div className="flex flex-col gap-2">
                <span className="text-4xl font-light text-blue-400">99.99%</span>
                <span className="text-[10px] md:text-xs font-mono text-white/30 uppercase tracking-widest">Uptime da Estrutura</span>
            </div>
            
            <div className="flex flex-col gap-2">
                <span className="text-4xl font-light text-emerald-400">&lt; 10ms</span>
                <span className="text-[10px] md:text-xs font-mono text-white/30 uppercase tracking-widest">Latência Global</span>
            </div>
          </div>
      </div>
    </div>
  );
};

export const Partners: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const constellationRef = useRef<HTMLDivElement>(null);
  const hyperspaceGlowRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  
  const [selectedPartner, setSelectedPartner] = useState<typeof baseCompanies[0] | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const getCoords = (index: number, total: number) => {
    const goldenRatio = 1.61803398875;
    const angleRad = index * goldenRatio * Math.PI * 2;
    const r = 5 + (index / total) * 43; 
    return {
      x: 50 + r * Math.cos(angleRad),
      y: 50 + r * Math.sin(angleRad)
    };
  };

  const stars = baseCompanies.map((company, i) => {
    const coords = getCoords(i, baseCompanies.length);
    return { ...company, ...coords, index: i };
  });

  // Pre-computed background starfield (80 nodes cached, never re-rendered)
  const bgStars = useMemo(() => 
    Array.from({ length: 80 }, (_, i) => ({
      x: ((Math.sin(i * 13.54) + 1) / 2) * 100,
      y: ((Math.cos(i * 45.12) + 1) / 2) * 100,
      size: ((Math.sin(i * 99.9) + 1) / 2) * 2 + 0.5,
      opacity: ((Math.cos(i * 21.3) + 1) / 2) * 0.4 + 0.1,
    })),
  []);

  // Body scroll lock and Lenis scroll lock
  useEffect(() => {
    if (selectedPartner || isTransitioning) {
      document.body.style.overflow = 'hidden';
      if ((window as any).lenis) (window as any).lenis.stop();
    } else {
      document.body.style.overflow = '';
      if ((window as any).lenis) (window as any).lenis.start();
    }
    return () => { 
      document.body.style.overflow = ''; 
      if ((window as any).lenis) (window as any).lenis.start();
    };
  }, [selectedPartner, isTransitioning]);

  const handleStarClick = (company: typeof baseCompanies[0], x: number, y: number) => {
    if (isTransitioning || selectedPartner) return;
    setIsTransitioning(true);

    // Phase 1: BRUTAL zoom into the clicked star (you SEE the rush)
    gsap.to(constellationRef.current, {
      scale: 12, 
      opacity: 0,
      transformOrigin: `${x}% ${y}%`,
      duration: 1.8,
      ease: 'power3.in', // Starts slow, ACCELERATES hard at the end
      force3D: true, 
    });

    // Phase 2: Backdrop covers the rest of the site (delayed so zoom is fully visible first)
    gsap.to(backdropRef.current, {
      opacity: 1,
      duration: 0.5,
      delay: 1.0,
      ease: 'power2.in',
    });

    // Phase 3: Wormhole stars appear AFTER the zoom has eaten the screen
    gsap.to(hyperspaceGlowRef.current, {
      opacity: 1,
      duration: 0.6,
      delay: 1.4,
      ease: 'power1.inOut',
    });

    // Phase 4: Land on the project page
    gsap.delayedCall(3.0, () => {
      setSelectedPartner(company);
      setIsTransitioning(false);
    });
  };

  const handleBackToGalaxy = () => {
    setIsTransitioning(true);
    setSelectedPartner(null);

    // Fade out wormhole and backdrop together
    gsap.to(hyperspaceGlowRef.current, { opacity: 0, duration: 0.6 });
    gsap.to(backdropRef.current, { opacity: 0, duration: 0.8, delay: 0.3 });

    gsap.to(constellationRef.current, {
      scale: 1,
      opacity: 1,
      duration: 1.0,
      ease: 'power3.out', 
      force3D: true,
      onComplete: () => {
        setIsTransitioning(false);
      }
    });
  };

  // Pre-compute wormhole particles
  const wormholeParticles = useMemo(() =>
    Array.from({ length: 60 }, (_, i) => {
      const angle = (i / 60) * 360;
      const rad = (angle * Math.PI) / 180;
      const dist = 300 + ((Math.sin(i * 7.7) + 1) / 2) * 500; // 300–800px travel distance
      return {
        wx: `${Math.cos(rad) * dist}px`,
        wy: `${Math.sin(rad) * dist}px`,
        size: ((Math.sin(i * 13.3) + 1) / 2) * 3 + 1, // 1–4px
        delay: ((Math.sin(i * 3.7) + 1) / 2) * 1.5, // 0–1.5s staggered
        duration: 0.8 + ((Math.cos(i * 9.1) + 1) / 2) * 1.2, // 0.8–2s
      };
    }),
  []);

  return (
    <section ref={containerRef} className="h-screen min-h-[700px] w-full relative z-20 overflow-hidden flex flex-col items-center justify-center bg-[#050505]">
      
      {/* Deep Space Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] max-w-[1000px] max-h-[1000px] bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,transparent_70%)] rounded-full pointer-events-none mix-blend-screen"></div>

      {/* Header Overlay */}
      <div className="absolute top-12 md:top-20 z-40 w-full px-6 flex flex-col items-center pointer-events-none">
        <div className="inline-flex items-center gap-3 mb-4 md:mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.5)]"></span>
          <span className="text-[10px] md:text-xs font-mono text-foreground/80 tracking-widest uppercase">Setor de Exploração</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-sans font-light text-gradient tracking-tight text-center">
          Nossos parceiros de viagem
        </h2>
      </div>

      {/* The Massive Constellation Space */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[200vw] h-[200vw] md:w-[150vw] md:h-[150vw] max-w-[2000px] max-h-[2000px]">
          <div ref={constellationRef} className="absolute inset-0 w-full h-full" style={{ willChange: 'transform, opacity' }}>
            
            {/* Parallax Deep Space Starfield */}
            <div className="absolute inset-0 pointer-events-none z-0">
              {bgStars.map((s, i) => (
                <div 
                  key={i} 
                  className="absolute rounded-full bg-blue-100" 
                  style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.size}px`, height: `${s.size}px`, opacity: s.opacity }} 
                />
              ))}
            </div>

            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30 z-10">
              {stars.map((current, i) => {
                const next1 = stars[(i + 1) % stars.length];
                const next2 = stars[(i + 2) % stars.length];
                const next3 = stars[(i + 5) % stars.length];
                return (
                  <g key={`edge-${i}`}>
                    {i < 10 && <line x1="50%" y1="50%" x2={`${current.x}%`} y2={`${current.y}%`} stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />}
                    <line x1={`${current.x}%`} y1={`${current.y}%`} x2={`${next1.x}%`} y2={`${next1.y}%`} stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                    <line x1={`${current.x}%`} y1={`${current.y}%`} x2={`${next2.x}%`} y2={`${next2.y}%`} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                    {i % 3 === 0 && <line x1={`${current.x}%`} y1={`${current.y}%`} x2={`${next3.x}%`} y2={`${next3.y}%`} stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" strokeDasharray="2 6" />}
                  </g>
                );
              })}
            </svg>

            {/* Central Node */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-20">
              <div className="w-5 h-5 md:w-8 md:h-8 rounded-full bg-white shadow-[0_0_50px_rgba(255,255,255,0.9)] relative flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-blue-200/40 animate-ping"></div>
              </div>
            </div>

            {/* Interactive Stars */}
            {stars.map((star, i) => {
              const configs = [
                { bg: 'bg-white', shadow: 'shadow-[0_0_20px_rgba(255,255,255,0.8)]' },
                { bg: 'bg-blue-50', shadow: 'shadow-[0_0_25px_rgba(239,246,255,0.9)]' },
                { bg: 'bg-white', shadow: 'shadow-[0_0_15px_rgba(255,255,255,0.6)]' },
                { bg: 'bg-blue-100', shadow: 'shadow-[0_0_20px_rgba(219,234,254,0.7)]' },
              ];
              const config = configs[i % configs.length];
              const sizeMod = i % 4;
              
              let sizeClass = 'w-1.5 h-1.5';
              let depthScale = 'scale-100';
              if (sizeMod === 0) {
                sizeClass = 'w-2 h-2 md:w-3 md:h-3';
                depthScale = 'scale-125';
              } else if (sizeMod === 1) {
                sizeClass = 'w-1.5 h-1.5 md:w-2 md:h-2';
                depthScale = 'scale-110';
              } else if (sizeMod === 2) {
                sizeClass = 'w-1 h-1 md:w-1.5 md:h-1.5';
                depthScale = 'scale-90 opacity-70';
              }

              return (
                <div key={i} className={`absolute z-30 transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer ${depthScale}`} style={{ left: `${star.x}%`, top: `${star.y}%` }} onClick={() => handleStarClick(star, star.x, star.y)}>
                  <div className="absolute inset-[-30px] rounded-full"></div>
                  <div className={`${sizeClass} rounded-full ${config.bg} ${config.shadow} group-hover:scale-[3] group-hover:bg-white transition-all duration-300`}></div>
                  {/* Star Name Label (appears on hover) */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[9px] md:text-[10px] font-mono text-white/80 tracking-wider backdrop-blur-sm">{star.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FULL SCREEN IMMERSIVE BACKDROP */}
      <div ref={backdropRef} className="fixed inset-0 z-[140] bg-[#020202] opacity-0 pointer-events-none"></div>

      {/* WORMHOLE ANIMATION LAYER */}
      <div ref={hyperspaceGlowRef} className="fixed inset-0 z-[150] opacity-0 pointer-events-none overflow-hidden">
        {/* Pitch black base */}
        <div className="absolute inset-0 bg-[#020202]"></div>

        {/* Star particles flying outward from center */}
        <div className="absolute inset-0">
          {wormholeParticles.map((p, i) => (
            <div
              key={`wh-${i}`}
              className="absolute left-1/2 top-1/2 rounded-full bg-white"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--wx': p.wx,
                '--wy': p.wy,
                animation: `wormhole-star ${p.duration}s ease-in ${p.delay}s infinite`,
              } as React.CSSProperties}
            ></div>
          ))}
        </div>
      </div>

      {/* INSTRUCTIONAL HINT */}
      <div className="absolute bottom-8 md:bottom-14 z-40 w-full flex flex-col items-center pointer-events-none">
        <div className="flex flex-col items-center gap-2 animate-pulse" style={{ animationDuration: '3s' }}>
          <span className="text-[10px] md:text-xs font-mono text-white/40 tracking-widest uppercase">Clique em uma estrela para explorar</span>
          <svg className="w-4 h-4 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* FULL PAGE PROJECT VIEW */}
      {selectedPartner && (
        <ProjectDetailView project={selectedPartner} onBack={handleBackToGalaxy} />
      )}
    </section>
  );
};
