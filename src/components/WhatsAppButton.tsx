'use client';

import { useState, useEffect } from 'react';

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = '5542998618040';
  const message = 'Olá, vim através do site. Gostaria de saber mais sobre seus produtos.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-700 transform ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
      }`}
    >
      {/* Anel pulsante */}
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></div>
      
      {/* Botão principal */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full flex items-center justify-center text-2xl md:text-3xl text-white shadow-2xl hover:shadow-[#25D366]/50 transition-all duration-300 hover:scale-110 hover:rotate-6"
        aria-label="Fale conosco no WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </div>
  );
}