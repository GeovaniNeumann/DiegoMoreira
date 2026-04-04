'use client';

import { useState, useEffect, useCallback } from 'react';

interface Slide {
  id: number;
  image: string;
  title: string;
  description: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: 'https://i.ibb.co/F4NgSVPz/adobe-photoshop-pdf.jpg',
    title: 'Perfumes Importados',
    description: 'Fragrâncias exclusivas e sofisticadas das melhores marcas internacionais.'
  },
  {
    id: 2,
    image: 'https://i.ibb.co/Z1WFsh6h/produto-de-beleza-monocromatico-para-cuidados-com-pele.jpg',
    title: 'Produtos Boticário',
    description: 'Cosméticos e produtos de beleza da marca brasileira mais querida.'
  },
  {
    id: 3,
    image: 'https://i.ibb.co/xt31FGQ2/frutos-secos-e-nozes-em-saco-de-madeira-com-garrafa-de-vinho.jpg',
    title: 'Cestas Personalizadas',
    description: 'Presentes únicos e personalizados para todas as ocasiões especiais.'
  },
  {
    id: 4,
    image: 'https://i.ibb.co/Fb6vSQns/vista-superior-conceito-de-chocolate-com-espaco-de-copia.jpg',
    title: 'Chocolates Finos',
    description: 'Deliciosos chocolates premium para os paladares mais exigentes.'
  }
];

export default function Products() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [isHovered, nextSlide]);

  return (
    <section className="products" id="products">
      <div className="container">
        <h2 className="text-center">Nossos Produtos</h2>
        
        <div 
          className="carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="carousel-inner" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {slides.map((slide) => (
              <div key={slide.id} className="carousel-item">
                <img src={slide.image} alt={slide.title} className="carousel-image" loading="lazy" />
                <div className="carousel-caption">
                  <h3>{slide.title}</h3>
                  <p>{slide.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="carousel-controls">
            <button className="carousel-control prev" onClick={prevSlide} aria-label="Slide anterior">
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="carousel-control next" onClick={nextSlide} aria-label="Próximo slide">
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
          
          <div className="carousel-indicators">
            {slides.map((_, index) => (
              <span
                key={index}
                className={`carousel-indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
} 