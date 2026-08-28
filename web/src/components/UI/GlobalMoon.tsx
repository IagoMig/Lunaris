import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const GlobalMoon: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Helper function to create section-based scroll triggers
      const createMoonTransition = (triggerId: string, vars: gsap.TweenVars, start = "top center", end = "bottom center") => {
        gsap.to(containerRef.current, {
          ...vars,
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: triggerId,
            start: start,
            end: end,
            scrub: 1,
          }
        });
      };

      // 1. Initial State (Hero) - Full background, moon on the left
      gsap.set(containerRef.current, { 
        xPercent: -50, 
        yPercent: -50, 
        x: '0vw',
        y: '0vh',
        scale: 1.1, 
        opacity: 1, 
      });
      
      // 2. Scroll to System - Pan left, scale up
      createMoonTransition('#section-system', {
        y: '-30vh',
        x: '-30vw',
        scale: 1.5,
        opacity: 0.5,
        rotate: -5,
      }, 'top bottom', 'top center');

      // 3. Scroll to Features - Move to dark space area
      createMoonTransition('#section-features', {
        y: '10vh',
        x: '30vw',
        scale: 1.8,
        opacity: 0.3,
        rotate: 5,
      }, 'top bottom', 'top center');

      // 4. Scroll to Metrics - Starfield focus
      createMoonTransition('#section-metrics', {
        y: '-30vh',
        x: '0vw',
        scale: 1.2,
        opacity: 0.5,
        rotate: 0,
      }, 'top bottom', 'top center');

      // 5. Scroll to CTA (Eclipse) - Center on moon, very dark
      createMoonTransition('#section-cta', {
        y: '0vh',
        x: '30vw',
        scale: 2,
        opacity: 0.15, 
        rotate: 15,
      }, 'top bottom', 'center center');

      // Gentle continuous floating
      gsap.to(containerRef.current, {
        y: '+=3vh',
        x: '+=2vw',
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0D0E11]" style={{ perspective: '1000px' }}>
      <div ref={containerRef} className="absolute top-1/2 left-1/2 w-[300vw] h-[300vh] flex items-center justify-center transform-gpu will-change-transform">
        <img 
          ref={moonRef}
          src="/hero-moon.jpg" 
          alt="Space Background" 
          className="w-full h-full object-cover origin-center" 
        />
      </div>
      {/* Overlay escuro para garantir contraste com o texto, agora mais suave */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D0E11]/10 to-[#0D0E11]/60 pointer-events-none"></div>
    </div>
  );
};
