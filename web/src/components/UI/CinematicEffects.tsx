import React, { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const CinematicEffects: React.FC = () => {
  const flareRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);

  // Pre-compute dust positions once (no Math.random on every render)
  const dustParticles = useMemo(() => 
    Array.from({ length: 30 }, (_, i) => ({
      size: ((Math.sin(i * 7.3) + 1) / 2) * 3 + 1,
      top: ((Math.sin(i * 13.7) + 1) / 2) * 100,
      left: ((Math.cos(i * 23.1) + 1) / 2) * 100,
      opacity: ((Math.cos(i * 5.9) + 1) / 2) * 0.4 + 0.1,
    })),
  []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(flareRef.current, {
        x: '80vw',
        y: '80vh',
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        }
      });

      gsap.to(dustRef.current, {
        y: '-50vh',
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0,
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      
      {/* 1. Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_150%)] mix-blend-multiply"></div>
      
      {/* 2. Film Grain (lightweight CSS-only) */}
      <div 
        className="absolute w-[200%] h-[200%] -top-[50%] -left-[50%] opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          animation: 'grain 8s steps(10) infinite' 
        }}
      ></div>

      {/* 3. Lens Flare (ZERO-BLUR radial gradient instead of 150px blur) */}
      <div ref={flareRef} className="absolute top-[-10%] left-[-10%] opacity-40 mix-blend-screen pointer-events-none">
        <div className="w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(59,130,246,0.3)_0%,transparent_70%)]"></div>
        <div className="absolute top-[250px] left-[250px] w-[300px] h-[6px] bg-white/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 -rotate-45"></div>
      </div>

      {/* 4. Space Dust (NO per-particle blur filters) */}
      <div ref={dustRef} className="absolute w-[100vw] h-[200vh] top-0 left-0">
        {dustParticles.map((p, i) => (
          <div 
            key={i} 
            className="absolute rounded-full bg-white/25"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              top: `${p.top}%`,
              left: `${p.left}%`,
              opacity: p.opacity,
            }}
          ></div>
        ))}
      </div>
      
    </div>
  );
};
