'use client';

import { useEffect, useState } from 'react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('about-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-black">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#d4af37]/5 via-transparent to-transparent rounded-full"></div>
      </div>

      <div id="about-section" className="container-custom relative z-10">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {/* Coluna do Texto */}
          <div className="space-y-6">
            {/* Badge decorativa */}
            <div className="inline-block mb-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 backdrop-blur-sm">
              <span className="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">
                ✨ Sobre Mim
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Quem Sou
            </h2>

            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p className="animate-fadeInLeft">
                Empreendedor dedicado, revendedor oficial do <span className="text-[#d4af37] font-semibold">Boticário</span> e especialista em produtos de beleza e presentes especiais. Acredito que <span className="text-[#d4af37] font-semibold relative group">
                  Deus é Perfeito
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#d4af37] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </span> em todos os detalhes da vida, e busco refletir essa perfeição em cada produto que ofereço.
              </p>

              <p className="animate-fadeInLeft delay-100">
                Com anos de experiência no mercado, ofereço uma seleção cuidadosa de <span className="text-[#d4af37] font-semibold">perfumes importados</span>, produtos Boticário, <span className="text-[#d4af37] font-semibold">cestas personalizadas</span> e chocolates finos para atender às suas necessidades com qualidade e sofisticação.
              </p>

              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-[#d4af37]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#d4af37]/10 animate-fadeInLeft delay-200">
                <i className="fas fa-quote-left text-[#d4af37] text-2xl mb-3 block"></i>
                <p className="italic text-white/80 mb-0">
                  Meu compromisso é proporcionar uma experiência única, com produtos que encantam e surpreendem, sempre com atendimento personalizado e entrega ágil.
                </p>
              </div>
            </div>

            {/* Selos de qualidade */}
            <div className="flex flex-wrap gap-4 pt-4 animate-fadeInLeft delay-300">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <i className="fas fa-star text-[#d4af37] text-sm"></i>
                <span className="text-sm text-gray-300">Qualidade Garantida</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <i className="fas fa-truck-fast text-[#d4af37] text-sm"></i>
                <span className="text-sm text-gray-300">Entrega Rápida</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <i className="fas fa-headset text-[#d4af37] text-sm"></i>
                <span className="text-sm text-gray-300">Atendimento Personalizado</span>
              </div>
            </div>
          </div>

          {/* Coluna da Imagem - Efeito amarelo SEMPRE ativo, intensifica no hover */}
          <div className={`relative group animate-fadeInRight ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {/* Efeito de glow amarelo SEMPRE visível */}
            <div className="absolute -inset-4 bg-[#d4af37]/15 rounded-2xl blur-2xl transition-all duration-700 group-hover:bg-[#d4af37]/30 group-hover:scale-105"></div>
            
            {/* Círculo de luz amarelo SEMPRE visível */}
            <div className="absolute inset-0 bg-gradient-radial from-[#d4af37]/20 via-transparent to-transparent rounded-2xl transition-all duration-500 group-hover:from-[#d4af37]/40"></div>
            
            {/* Container da imagem */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/30 group-hover:shadow-[#d4af37]/30 transition-all duration-500">
              <img 
                src="https://i.ibb.co/pFvX00y/Sem-nome-1080-x-1080-px.png" 
                alt="Diego Moreira - Produtos de Qualidade" 
                className="w-full h-auto transform transition-all duration-700 group-hover:scale-105"
              />
              
              {/* Overlay gradiente na imagem */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Legenda que aparece no hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white font-semibold text-center">Produtos selecionados com excelência</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}