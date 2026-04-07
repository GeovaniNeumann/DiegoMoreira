'use client';

import { useEffect, useState } from 'react';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2025);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="relative bg-gradient-to-b from-black to-zinc-900 pt-16 pb-8 overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
        
        {/* Bolhas douradas decorativas */}
        <div className="absolute top-20 left-10 w-40 h-40 bg-[#d4af37]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-60 h-60 bg-[#d4af37]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Coluna 1 - Logo e Social */}
          <div className="space-y-4">
            <div className="relative inline-block">
              <div className="font-oswald text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#d4af37] to-[#e8c44a] bg-clip-text text-transparent uppercase">
                Diego Moreira
              </div>
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-[#d4af37] to-transparent"></div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Elegância e sofisticação em cada detalhe. Seu revendedor de confiança para produtos de beleza e presentes especiais.
            </p>
            
            <div className="flex gap-3 pt-2">
              <a 
                href="https://www.instagram.com/diegomoreirah/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm flex items-center justify-center border border-white/10 hover:border-[#d4af37] hover:bg-[#d4af37] transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram text-gray-400 group-hover:text-black transition-colors duration-300"></i>
              </a>
              <a 
                href="https://wa.me/5542998618040" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm flex items-center justify-center border border-white/10 hover:border-[#d4af37] hover:bg-[#d4af37] transition-all duration-300 hover:-translate-y-1"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp text-gray-400 group-hover:text-black transition-colors duration-300"></i>
              </a>
              <a 
                href="https://www.facebook.com/diego.moreira.514757" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm flex items-center justify-center border border-white/10 hover:border-[#d4af37] hover:bg-[#d4af37] transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f text-gray-400 group-hover:text-black transition-colors duration-300"></i>
              </a>
            </div>
          </div>
          
          {/* Coluna 2 - Links Rápidos */}
          <div>
            <h4 className="text-lg font-bold mb-5 relative inline-block">
              Links Rápidos
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#d4af37] rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {['Início', 'Sobre', 'Produtos', 'Depoimentos'].map((item, index) => (
                <li key={index}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="text-gray-400 hover:text-[#d4af37] transition-all duration-300 flex items-center gap-2 group"
                  >
                    <i className="fas fa-chevron-right text-[#d4af37] text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"></i>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Coluna 3 - Produtos */}
          <div>
            <h4 className="text-lg font-bold mb-5 relative inline-block">
              Produtos
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#d4af37] rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {['Perfumes Importados', 'Produtos Boticário', 'Cestas Personalizadas', 'Chocolates Finos'].map((item, index) => (
                <li key={index}>
                  <a 
                    href="#products" 
                    className="text-gray-400 hover:text-[#d4af37] transition-all duration-300 flex items-center gap-2 group"
                  >
                    <i className="fas fa-tag text-[#d4af37] text-xs opacity-0 group-hover:opacity-100 transition-all duration-300"></i>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Coluna 4 - Contato */}
          <div>
            <h4 className="text-lg font-bold mb-5 relative inline-block">
              Contato
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#d4af37] rounded-full"></span>
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 group">
                <i className="fas fa-phone text-[#d4af37] mt-1 group-hover:scale-110 transition-transform duration-300"></i>
                <span className="hover:text-[#d4af37] transition-colors duration-300">(42) 99861-8040</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 group">
                <i className="fas fa-envelope text-[#d4af37] mt-1 group-hover:scale-110 transition-transform duration-300"></i>
                <span className="hover:text-[#d4af37] transition-colors duration-300 break-all">contato@diegomoreira.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 group">
                <i className="fas fa-map-marker-alt text-[#d4af37] mt-1 group-hover:scale-110 transition-transform duration-300"></i>
                <span>Telêmaco Borba - PR, Brasil</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Linha divisória com efeito */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="px-4 bg-gradient-to-b from-black to-zinc-900">
              <i className="fas fa-crown text-[#d4af37]/30 text-sm"></i>
            </div>
          </div>
        </div>
        
        {/* Copyright e Créditos */}
<div className="text-center space-y-2">
  <p className="text-gray-400 text-sm">
    &copy; {currentYear} Diego Moreira. Todos os direitos reservados.
  </p>
  <p className="text-gray-400 text-sm">
    Desenvolvido por 
    <a 
      href="https://portifolio-geovani.vercel.app/" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="hover:text-[#a3a3a1] transition-all duration-300 hover:underline mx-1"
    >
      Geovani Neumann
    </a>
  </p>
</div>
      </div>
    </footer>
  );
}