'use client';

import { useState, useEffect } from 'react';

export default function Newsletter() {
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const whatsappNumber = '5542998618040';
  const whatsappMessage = 'Olá! Gostaria de receber novidades e promoções exclusivas.';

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

    const element = document.getElementById('newsletter-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleWhatsAppRedirect = () => {
    setIsLoading(true);
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
    setIsLoading(false);
  };

  return (
    <section id="newsletter-section" className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-black">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Partículas decorativas */}
        <div className="absolute top-10 left-10 w-2 h-2 bg-[#d4af37]/30 rounded-full animate-ping"></div>
        <div className="absolute bottom-20 right-20 w-3 h-3 bg-[#d4af37]/20 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-[#d4af37]/40 rounded-full animate-ping"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {/* Badge decorativa */}
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 backdrop-blur-sm">
            <span className="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">
              📱 Receba no WhatsApp
            </span>
          </div>

          {/* Título com efeito especial */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Receba Novidades e{' '}
            <span className="bg-gradient-to-r from-[#d4af37] to-[#e8c44a] bg-clip-text text-transparent">
              Promoções
            </span>
          </h2>

          {/* Descrição */}
          <p className="text-gray-400 mb-10 text-base md:text-lg max-w-xl mx-auto">
            Receba ofertas exclusivas e novidades diretamente no seu WhatsApp.
            <span className="block text-sm text-[#d4af37]/70 mt-2">
              ✨ Promoções especiais apenas para assinantes
            </span>
          </p>

          {/* Botão WhatsApp na cor amarela */}
          <div className="flex justify-center">
            <button 
              onClick={handleWhatsAppRedirect}
              className="btn btn-primary relative overflow-hidden group min-w-[280px] text-lg"
              disabled={isLoading}
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                {isLoading ? (
                  <>
                    <div className="loading w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                    Redirecionando...
                  </>
                ) : (
                  <>
                    <i className="fab fa-whatsapp text-2xl"></i>
                    Quero Receber Novidades
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#b8941f] to-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Selo de segurança */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <i className="fab fa-whatsapp text-[#d4af37] text-xs"></i>
              <span>Atendimento via WhatsApp</span>
            </div>
            <div className="w-1 h-1 bg-gray-600 rounded-full hidden sm:block"></div>
            <div className="flex items-center gap-1">
              <i className="fas fa-bell text-[#d4af37] text-xs"></i>
              <span>Receba promoções exclusivas</span>
            </div>
            <div className="w-1 h-1 bg-gray-600 rounded-full hidden sm:block"></div>
            <div className="flex items-center gap-1">
              <i className="fas fa-gift text-[#d4af37] text-xs"></i>
              <span>Ofertas para assinantes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}