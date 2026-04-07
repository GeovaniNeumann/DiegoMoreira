'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const whatsappUrl = 'https://wa.me/5542998618040?text=Olá, vim através do site. Gostaria de saber mais sobre seus produtos.';
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Anima o conteúdo ao carregar
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background sem parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.5) 100%), url('https://i.ibb.co/LdFH78zg/Design-sem-nome-26.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'scroll', // Removido o parallax (antes era 'fixed')
        }}
      >
        {/* Efeito de grão sutil */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.05\'/%3E%3C/svg%3E')] pointer-events-none"></div>
      </div>

      {/* Elementos decorativos flutuantes */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#d4af37]/5 via-transparent to-transparent rounded-full"></div>
      </div>

      {/* Conteúdo principal - Centralizado */}
      <div className="container-custom relative z-10">
        <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {/* Badge dourada */}
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 backdrop-blur-sm">
            <span className="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">
              ✨ Bem-vindo ao Mundo da Elegância
            </span>
          </div>

          {/* Título principal com efeito glow */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-[#d4af37] to-white bg-clip-text text-transparent animate-glowPulse">
              Elegância e Sofisticação
            </span>
            <br />
            <span className="text-white">em Cada Detalhe</span>
          </h1>

          {/* Descrição */}
          <p className="text-base md:text-lg text-gray-200 mb-10 max-w-xl mx-auto leading-relaxed">
            Seu revendedor de confiança: <span className="text-[#d4af37] font-semibold">Boticário</span>, 
            <span className="text-[#d4af37] font-semibold"> Perfumes Importados</span>, 
            <span className="text-[#d4af37] font-semibold"> Cestas</span> e 
            <span className="text-[#d4af37] font-semibold"> Chocolates Finos</span>.
          </p>

          {/* Botões de ação - Centralizados */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a 
              href="#products" 
              className="btn btn-primary group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <i className="fas fa-store"></i>
                Ver Catálogo / Produtos
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#e8c44a] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            
            <a 
              href={whatsappUrl} 
              className="btn btn-whatsapp group relative overflow-hidden"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <span className="relative z-10 flex items-center gap-2">
                <i className="fab fa-whatsapp text-xl"></i>
                Fale Conosco
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#128C7E] to-[#075E54] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}