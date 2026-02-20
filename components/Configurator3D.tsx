import React from 'react';
import { Rotate3D, MousePointerClick } from 'lucide-react';

const Configurator3D: React.FC = () => {
  return (
    <section className="py-24 bg-sp-obsidian relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <Rotate3D className="text-sp-accent animate-spin-slow" size={20} />
                    <span className="font-tech text-sp-accent text-xs tracking-[0.3em]">INTERACTIVE STUDIO</span>
                </div>
                <h2 className="font-display text-5xl md:text-7xl text-white">
                    3D <span className="text-transparent text-stroke-accent">VISUALIZER</span>
                </h2>
            </div>
            <div className="hidden md:flex items-center gap-4 text-gray-500 font-tech text-xs tracking-widest">
                <MousePointerClick size={16} />
                <span>DRAG TO ROTATE • SCROLL TO ZOOM</span>
            </div>
        </div>

        {/* 3D Viewport Container */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-sp-gray-dark rounded-sm overflow-hidden border border-white/10 group">
            
            {/* Loading/poster Placeholder behind iframe */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614200187524-dc4b392e431a?q=80&w=2500&auto=format&fit=crop')] bg-cover bg-center opacity-20 pointer-events-none"></div>
            
            {/* Sketchfab Embed - Porsche 911 GT3 (Example Model) */}
            <iframe 
                title="Porsche 911 GT3 RS" 
                className="relative z-10 w-full h-full"
                frameBorder="0" 
                allowFullScreen 
                // @ts-ignore
                mozallowfullscreen="true" 
                // @ts-ignore
                webkitallowfullscreen="true" 
                allow="autoplay; fullscreen; xr-spatial-tracking" 
                src="https://sketchfab.com/models/d091e32d88044719b08494f6c4495689/embed?autostart=1&ui_controls=0&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=0&ui_hint=0&transparent=1"
            ></iframe>

            {/* Overlay UI - Corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-sp-accent pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-sp-accent pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-sp-accent pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-sp-accent pointer-events-none"></div>
            
            {/* Overlay Grid */}
            <div className="absolute inset-0 bg-tech-grid opacity-10 pointer-events-none"></div>
            
             {/* Mobile Hint */}
             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:hidden bg-black/50 backdrop-blur px-4 py-2 rounded border border-white/10 pointer-events-none z-20">
                <span className="text-sp-accent text-[10px] font-tech tracking-widest">TOUCH TO INTERACT</span>
             </div>
        </div>

        <div className="mt-6 flex justify-between items-start border-t border-white/10 pt-4 opacity-60">
            <p className="font-tech text-[10px] text-sp-accent tracking-widest">MODEL: PORSCHE 911 GT3 RS</p>
            <p className="font-tech text-[10px] text-white tracking-widest">RENDERING: REALTIME WEBGL</p>
        </div>
      </div>
    </section>
  );
};

export default Configurator3D;