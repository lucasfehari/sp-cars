import React, { useEffect, useRef } from 'react';
import SpotlightCard from './ui/SpotlightCard';
import { Shield, Globe, Key, FileCheck } from 'lucide-react';

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;
    
    gsap.fromTo(".service-card",
      { y: 50, opacity: 0 },
      {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-[#050505] relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
            <h2 className="font-display text-5xl md:text-7xl text-white mb-4">
                BEYOND <span className="text-sp-accent">OWNERSHIP</span>
            </h2>
            <div className="w-24 h-1 bg-sp-accent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            
            {/* Card 1: Armoring (Large) */}
            <div className="service-card md:col-span-2 row-span-1">
                <SpotlightCard className="h-full bg-sp-gray-dark border border-white/5 p-8 group">
                    <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                        <Shield size={120} strokeWidth={1} />
                    </div>
                    <div className="relative z-10 h-full flex flex-col justify-end">
                        <h3 className="font-heavy text-3xl text-white mb-2">ARMORING DIVISION</h3>
                        <p className="text-gray-400 font-tech text-sm max-w-md">
                            Certificação balística Nível III-A com materiais de aramida de última geração. 
                            Preservação total da performance e dinâmica do veículo.
                        </p>
                        <button className="mt-6 w-fit text-sp-accent text-xs font-heavy tracking-widest border-b border-sp-accent pb-1">SAIBA MAIS</button>
                    </div>
                </SpotlightCard>
            </div>

            {/* Card 2: Import */}
            <div className="service-card md:col-span-1 row-span-1">
                <SpotlightCard className="h-full bg-sp-gray-dark border border-white/5 p-8 group">
                    <div className="absolute top-8 right-8 text-sp-accent">
                        <Globe size={32} />
                    </div>
                    <div className="h-full flex flex-col justify-end">
                        <h3 className="font-heavy text-2xl text-white mb-2">GLOBAL IMPORT</h3>
                        <p className="text-gray-400 font-tech text-xs">
                            Acesso direto aos mercados Europeu e Americano. Logística 'Door-to-Door' com desembaraço aduaneiro completo.
                        </p>
                    </div>
                </SpotlightCard>
            </div>

            {/* Card 3: Concierge */}
            <div className="service-card md:col-span-1 row-span-1">
                <SpotlightCard className="h-full bg-sp-gray-dark border border-white/5 p-8 group">
                    <div className="absolute top-8 right-8 text-sp-accent">
                        <Key size={32} />
                    </div>
                    <div className="h-full flex flex-col justify-end">
                        <h3 className="font-heavy text-2xl text-white mb-2">CONCIERGE</h3>
                        <p className="text-gray-400 font-tech text-xs">
                            Gestão de frota, manutenção preventiva e detail premium in-house.
                        </p>
                    </div>
                </SpotlightCard>
            </div>

            {/* Card 4: Documentation */}
            <div className="service-card md:col-span-2 row-span-1">
                <SpotlightCard className="h-full bg-sp-gray-dark border border-white/5 p-8 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-sp-gray-dark via-transparent to-transparent"></div>
                    
                    <div className="relative z-10 h-full flex flex-col justify-end">
                        <div className="flex items-center gap-4 mb-4">
                            <FileCheck className="text-sp-accent" size={24} />
                            <h3 className="font-heavy text-3xl text-white">LEGAL & FINANCE</h3>
                        </div>
                        <p className="text-gray-400 font-tech text-sm max-w-lg">
                            Estruturação financeira personalizada, leasing operacional e consultoria jurídica para ativos automotivos de alto valor.
                        </p>
                    </div>
                </SpotlightCard>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Services;