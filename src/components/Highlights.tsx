'use client';

import { useEffect, useState } from 'react';

const highlights = [
  {
    icon: 'fa-tags',
    title: 'Variedade de Marcas',
    description: 'Ampla seleção de produtos das melhores marcas do mercado.',
    gradient: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    icon: 'fa-shipping-fast',
    title: 'Entrega Rápida',
    description: 'Entregamos seus produtos com agilidade e segurança.',
    gradient: 'from-green-500/20 to-emerald-500/20'
  },
  {
    icon: 'fa-award',
    title: 'Qualidade Garantida',
    description: 'Produtos selecionados com rigoroso controle de qualidade.',
    gradient: 'from-yellow-500/20 to-orange-500/20'
  }
];

export default function Highlights() {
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

    const element = document.getElementById('highlights-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="highlights-section" className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-black">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Linhas decorativas */}
        <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent"></div>
        <div className="absolute bottom-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Badge decorativa */}
        <div className="text-center mb-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 backdrop-blur-sm">
            <span className="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">
              ✨ Diferenciais
            </span>
          </div>
        </div>

        <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16">
          Por Que Escolher Nossos Produtos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {highlights.map((item, index) => (
            <div 
              key={index} 
              className={`group relative transition-all duration-700 transform ${
                isVisible 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Card com efeito glassmorphism */}
              <div className="relative h-full p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-500 group-hover:border-[#d4af37]/50 group-hover:shadow-2xl group-hover:shadow-[#d4af37]/20 group-hover:-translate-y-2">
                
                {/* Gradiente de fundo no hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Ícone com animação */}
                <div className="relative z-10 text-center">
                  <div className="inline-block mb-6">
                    <div className="relative">
                      {/* Círculo decorativo atrás do ícone */}
                      <div className="absolute inset-0 bg-[#d4af37]/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                      <div className="relative w-20 h-20 mx-auto flex items-center justify-center bg-gradient-to-br from-[#d4af37]/10 to-[#b8941f]/10 rounded-full border border-[#d4af37]/30 group-hover:scale-110 transition-all duration-500">
                        <i className={`fas ${item.icon} text-4xl text-[#d4af37] group-hover:text-white transition-colors duration-300`}></i>
                      </div>
                    </div>
                  </div>

                  <h3 className="relative z-10 text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-[#d4af37] transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="relative z-10 text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Linha decorativa no hover */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#d4af37] to-[#e8c44a] transition-all duration-500 group-hover:w-12"></div>
                </div>
              </div>

              {/* Número indicador (opcional) */}
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#d4af37] text-black text-sm font-bold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                {index + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Selo de garantia adicional */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <i className="fas fa-shield-alt text-[#d4af37] text-xl"></i>
            <span className="text-sm text-gray-300">Mais de <span className="text-[#d4af37] font-bold">500+</span> clientes satisfeitos</span>
            <i className="fas fa-star text-[#d4af37] text-sm"></i>
            <i className="fas fa-star text-[#d4af37] text-sm"></i>
            <i className="fas fa-star text-[#d4af37] text-sm"></i>
            <i className="fas fa-star text-[#d4af37] text-sm"></i>
            <i className="fas fa-star text-[#d4af37] text-sm"></i>
          </div>
        </div>
      </div>
    </section>
  );
}