'use client';

import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Maria Silva',
    content: 'Comprei uma cesta personalizada para minha mãe e ela amou! A qualidade dos produtos é excelente e o atendimento foi impecável.',
    timeAsCustomer: 'Cliente há 2 anos',
    rating: 5,
    location: 'Telêmaco Borba, PR'
  },
  {
    id: 2,
    name: 'João Santos',
    content: 'Os perfumes importados são originais e com preços justos. Sempre recomendo o Diego para meus amigos!',
    timeAsCustomer: 'Cliente há 1 ano',
    rating: 5,
    location: 'Curitiba, PR'
  },
  {
    id: 3,
    name: 'Ana Costa',
    content: 'Atendimento personalizado e produtos de alta qualidade. Minha experiência com as cestas de chocolate foi maravilhosa!',
    timeAsCustomer: 'Cliente há 6 meses',
    rating: 5,
    location: 'Telêmaco Borba, PR'
  }
];

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

    // CORRETO: ID 'testimonials'
    const element = document.getElementById('testimonials');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Autoplay para mobile
  useEffect(() => {
    if (window.innerWidth < 768) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, []);

  return (
    // CORRETO: ID 'testimonials'
    <section id="testimonials" className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-black">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Padrão de aspas decorativas */}
        <div className="absolute top-20 left-10 text-[#d4af37]/5 text-9xl font-serif">"</div>
        <div className="absolute bottom-20 right-10 text-[#d4af37]/5 text-9xl font-serif transform rotate-180">"</div>
      </div>

      <div className="container-custom relative z-10">
        {/* Badge decorativa */}
        <div className="text-center mb-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 backdrop-blur-sm">
            <span className="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">
              💬 Depoimentos Reais
            </span>
          </div>
        </div>

        <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16">
          O Que Nossos Clientes Dizem
        </h2>

        {/* Versão Desktop - Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className={`group relative transition-all duration-700 transform ${
                isVisible 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative h-full p-6 lg:p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-500 hover:border-[#d4af37]/50 hover:shadow-2xl hover:shadow-[#d4af37]/20 hover:-translate-y-2">
                
                {/* Inicial do nome */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#b8941f]/20 flex items-center justify-center border-2 border-[#d4af37]/30 group-hover:border-[#d4af37] transition-all duration-300">
                      <span className="text-[#d4af37] text-xl font-bold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-black"></div>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#d4af37] transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs text-gray-400">
                      <i className="fas fa-map-marker-alt mr-1 text-[#d4af37] text-xs"></i>
                      {testimonial.location}
                    </p>
                  </div>
                </div>

                {/* Estrelas */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star text-[#d4af37] text-sm"></i>
                  ))}
                </div>

                {/* Conteúdo */}
                <div className="relative mb-6">
                  <i className="fas fa-quote-left text-3xl text-[#d4af37]/20 absolute -top-2 -left-2"></i>
                  <p className="text-gray-300 leading-relaxed pt-4 pl-3">
                    {testimonial.content}
                  </p>
                </div>

                {/* Info do cliente */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <p className="text-gray-500 text-sm">
                      <i className="far fa-clock mr-1"></i>
                      {testimonial.timeAsCustomer}
                    </p>
                    <i className="fas fa-check-circle text-[#d4af37] text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></i>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Versão Mobile - Carrossel */}
        <div className="md:hidden relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#b8941f]/20 flex items-center justify-center border-2 border-[#d4af37]/30">
                        <span className="text-[#d4af37] text-xl font-bold">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
                        <p className="text-xs text-gray-400">
                          <i className="fas fa-map-marker-alt mr-1 text-[#d4af37] text-xs"></i>
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="fas fa-star text-[#d4af37] text-sm"></i>
                      ))}
                    </div>
                    <div className="relative mb-6">
                      <i className="fas fa-quote-left text-3xl text-[#d4af37]/20 absolute -top-2 -left-2"></i>
                      <p className="text-gray-300 leading-relaxed pt-4 pl-3">{testimonial.content}</p>
                    </div>
                    <p className="text-gray-500 text-sm">
                      <i className="far fa-clock mr-1"></i>
                      {testimonial.timeAsCustomer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicadores mobile */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`transition-all duration-300 ${
                  index === activeIndex 
                    ? 'w-8 h-2 bg-[#d4af37]' 
                    : 'w-2 h-2 bg-gray-500'
                } rounded-full`}
              />
            ))}
          </div>
        </div>

        {/* Selo de confiança */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <i className="fas fa-star text-[#d4af37]"></i>
              <span className="text-sm text-gray-400">4.9 de 5 médio</span>
            </div>
            <div className="w-px h-4 bg-gray-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
              <i className="fas fa-users text-[#d4af37]"></i>
              <span className="text-sm text-gray-400">500+ clientes satisfeitos</span>
            </div>
            <div className="w-px h-4 bg-gray-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
              <i className="fas fa-calendar-check text-[#d4af37]"></i>
              <span className="text-sm text-gray-400">+3 anos de excelência</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}