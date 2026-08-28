import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#030303] pt-32 pb-16 min-h-[600px] flex flex-col items-center justify-center overflow-hidden z-0">
      
      {/* --- THE BLACK HOLE SINGULARITY BACKGROUND --- */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[55%] w-[120vw] max-w-[2000px] h-[600px] md:h-[800px] pointer-events-none flex items-center justify-center">
        {/* Accretion Disk Aura */}
        <div className="absolute inset-0 rounded-[50%] bg-[radial-gradient(ellipse,rgba(59,130,246,0.15)_0%,transparent_60%)] animate-pulse" style={{ animationDuration: '6s' }}></div>
        {/* Photon Sphere / Event Horizon Edge */}
        <div className="absolute w-[90%] h-[90%] rounded-[50%] border-[1px] md:border-[2px] border-t-blue-500/50 border-b-transparent border-l-transparent border-r-transparent shadow-[0_-20px_100px_rgba(59,130,246,0.3)]"></div>
        <div className="absolute w-[88%] h-[88%] rounded-[50%] border-t border-white/20 blur-[2px]"></div>
        {/* The Pitch Black Core */}
        <div className="absolute w-[95%] h-[95%] rounded-[50%] bg-[#010101] shadow-[inset_0_40px_100px_#000]"></div>
      </div>

      {/* --- CONTENT --- */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        
        {/* Radar Blip / Status */}
        <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
          <span className="text-xs font-mono text-white/70 tracking-widest uppercase">Ponto de Singularidade</span>
        </div>

        {/* Huge Typographic Logo */}
        <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-sans font-light tracking-tighter mb-4 text-white opacity-90" style={{ textShadow: '0 0 80px rgba(255,255,255,0.1)' }}>
          LUNARIS
        </h2>
        
        <p className="text-lg md:text-2xl text-white/50 font-light max-w-2xl mb-16 tracking-wide">
          Operando além do horizonte de eventos.
        </p>

        {/* Social Links (WhatsApp & Instagram) */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-32">
          
          <a 
            href="https://wa.me/5541991091473" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative px-8 py-4 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-all duration-300 flex items-center gap-4 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-x-[-100%] group-hover:translate-x-[100%]"></div>
            <svg className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
            <span className="font-mono text-xs text-white uppercase tracking-widest">Iniciar Transmissão</span>
          </a>

          <a 
            href="https://www.instagram.com/lunaris.sites" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative px-8 py-4 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-all duration-300 flex items-center gap-4 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-x-[-100%] group-hover:translate-x-[100%]"></div>
            <svg className="w-5 h-5 text-white/70 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
            </svg>
            <span className="font-mono text-xs text-white uppercase tracking-widest">Acessar Frequência</span>
          </a>

        </div>

        {/* Mini Copyright / Status */}
        <div className="w-full flex justify-between items-center pt-8 border-t border-white/5">
          <span className="text-[10px] md:text-xs font-mono text-white/30 uppercase tracking-widest">
            © 2026 LUNARIS
          </span>
          <span className="text-[10px] md:text-xs font-mono text-white/30 uppercase tracking-widest flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
            Sistemas Nominais
          </span>
        </div>

      </div>
    </footer>
  );
};
