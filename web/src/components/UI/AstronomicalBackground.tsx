import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const AstronomicalBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax effect for the background
    gsap.to(starsRef.current, {
      y: '-20%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      }
    });
  }, []);

  // Generate subtle stars
  const renderStars = () => {
    return Array.from({ length: 50 }).map((_, i) => {
      const top = Math.random() * 100 + '%';
      const left = Math.random() * 100 + '%';
      const size = Math.random() * 2 + 1 + 'px';
      const opacity = Math.random() * 0.5 + 0.1;
      const animationDuration = Math.random() * 5 + 5 + 's';

      return (
        <div
          key={i}
          className="absolute rounded-full bg-foreground"
          style={{
            top,
            left,
            width: size,
            height: size,
            opacity,
            animation: `pulse ${animationDuration} infinite alternate`,
          }}
        />
      );
    });
  };

  return (
    <div ref={containerRef} className="fixed inset-0 z-[-1] overflow-hidden bg-background pointer-events-none">
      {/* Nebula background */}
      <div className="absolute inset-[-10%] w-[120%] h-[120%] z-0 opacity-40">
        <img src="/nebula.jpg" alt="Nebula" className="w-full h-full object-cover mix-blend-screen" />
      </div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-background/80 via-background/95 to-background z-10" />
      
      {/* Stars Layer */}
      <div ref={starsRef} className="absolute inset-[-20%] w-[140%] h-[140%] opacity-30 z-20">
        {renderStars()}
      </div>
    </div>
  );
};
