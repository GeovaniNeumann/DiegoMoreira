'use client';

import { useState, useEffect, useCallback } from 'react';

const products = [
  {
    id: 1,
    title: 'Perfumes Importados',
    description: 'Fragrâncias exclusivas e sofisticadas das melhores marcas internacionais.',
    image: 'https://i.ibb.co/F4NgSVPz/adobe-photoshop-pdf.jpg',
    badge: '✨ Exclusividade',
    icon: 'fa-perfume'
  },
  {
    id: 2,
    title: 'Produtos Boticário',
    description: 'Cosméticos e produtos de beleza da marca brasileira mais querida.',
    image: 'https://i.ibb.co/Z1WFsh6h/produto-de-beleza-monocromatico-para-cuidados-com-pele.jpg',
    badge: '🇧🇷 Marca Nacional',
    icon: 'fa-spa'
  },
  {
    id: 3,
    title: 'Cestas Personalizadas',
    description: 'Presentes únicos e personalizados para todas as ocasiões especiais.',
    image: 'https://i.ibb.co/xt31FGQ2/frutos-secos-e-nozes-em-saco-de-madeira-com-garrafa-de-vinho.jpg',
    badge: '🎁 Presenteie com Amor',
    icon: 'fa-gift'
  },
  {
    id: 4,
    title: 'Chocolates Finos',
    description: 'Deliciosos chocolates premium para os paladares mais exigentes.',
    image: 'https://i.ibb.co/Fb6vSQns/vista-superior-conceito-de-chocolate-com-espaco-de-copia.jpg',
    badge: '🍫 Puro Prazer',
    icon: 'fa-candy-cane'
  }
];

export default function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % products.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning]);

  // Autoplay a cada 3 segundos
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <div className="relative group">
      {/* Container principal */}
      <div
        className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/30"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {/* Slide atual */}
        <div className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px]">
          <img
            src={products[currentIndex].image}
            alt={products[currentIndex].title}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isTransitioning ? 'scale-110' : 'scale-100'
            }`}
          />
          
          {/* Overlay gradiente */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          
          {/* Badge do produto */}
          <div className="absolute top-4 right-4 z-10">
            <div className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-[#d4af37] text-xs md:text-sm font-semibold uppercase tracking-wider">
              <i className={`fas ${products[currentIndex].icon || 'fa-star'} mr-2`}></i>
              {products[currentIndex].badge}
            </div>
          </div>

          {/* Conteúdo do slide */}
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-10">
            <div className="max-w-2xl">
              <div className="text-[#d4af37] text-3xl md:text-4xl mb-3 opacity-80">
                <i className={`fas ${products[currentIndex].icon || 'fa-crown'}`}></i>
              </div>
              
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 text-white">
                {products[currentIndex].title}
              </h3>
              
              <p className="text-sm md:text-base lg:text-lg text-gray-200 max-w-xl leading-relaxed">
                {products[currentIndex].description}
              </p>
              
              <button 
                onClick={() => window.open('https://wa.me/5542998618040?text=Olá! Gostaria de saber mais sobre os produtos que vi no site.', '_blank')}
                className="mt-4 md:mt-6 px-4 py-2 md:px-6 md:py-2.5 rounded-full bg-[#d4af37] text-black text-sm md:text-base font-semibold hover:bg-[#b8941f] transition-all duration-300 transform hover:scale-105"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                Comprar pelo WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* SETA ESQUERDA - sem efeito amarelo */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-3 md:left-5 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/30 hover:scale-110 z-20 opacity-0 group-hover:opacity-100"
          aria-label="Slide anterior"
        >
          <i className="fas fa-chevron-left text-sm md:text-base"></i>
        </button>
        
        {/* SETA DIREITA - sem efeito amarelo */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-3 md:right-5 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/30 hover:scale-110 z-20 opacity-0 group-hover:opacity-100"
          aria-label="Próximo slide"
        >
          <i className="fas fa-chevron-right text-sm md:text-base"></i>
        </button>

        {/* Indicador de autoplay */}
        {isAutoPlaying && (
          <div className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white flex items-center gap-2">
            <i className="fas fa-play text-[#d4af37] text-xs"></i>
            <span>Auto play</span>
          </div>
        )}
      </div>

      {/* Indicadores de slide (dots) */}
      <div className="flex justify-center gap-3 mt-8">
        {products.map((product, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setIsAutoPlaying(false);
              setTimeout(() => setIsAutoPlaying(true), 5000);
            }}
            className={`transition-all duration-300 ${
              index === currentIndex 
                ? 'w-10 md:w-12 bg-[#d4af37]' 
                : 'w-2.5 h-2.5 bg-gray-500 hover:bg-gray-400'
            } h-2.5 rounded-full`}
          >
            <span className="sr-only">Slide {index + 1}</span>
          </button>
        ))}
      </div>

      {/* Miniaturas dos produtos */}
      <div className="hidden md:flex justify-center gap-3 mt-6">
        {products.map((product, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setIsAutoPlaying(false);
              setTimeout(() => setIsAutoPlaying(true), 5000);
            }}
            className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
              index === currentIndex 
                ? 'border-[#d4af37] scale-110 shadow-lg shadow-[#d4af37]/30' 
                : 'border-white/20 hover:border-white/50'
            }`}
          >
            <img 
              src={product.image} 
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
              index === currentIndex ? 'opacity-0' : 'opacity-100'
            }`}></div>
          </button>
        ))}
      </div>
    </div>
  );
}