'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    
    // Delay para garantir que o menu fechou
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 70; // Altura do header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      } else {
        console.log(`Elemento com id "${sectionId}" não encontrado`);
      }
    }, 100);
  };

  const navItems = [
    { label: 'Início', id: 'home' },
    { label: 'Sobre', id: 'about' },
    { label: 'Produtos', id: 'products' },
    { label: 'Depoimentos', id: 'testimonials' },
    { label: 'Contato', id: 'contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-black/95 backdrop-blur-xl py-3 shadow-2xl border-b border-[#d4af37]/20' 
        : 'bg-black/80 backdrop-blur-md py-5 border-b border-white/10'
    }`}>
      <div className="container-custom">
        <nav className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="relative group cursor-pointer" 
            onClick={() => scrollToSection('home')}
          >
            <div className="absolute -inset-2 bg-[#d4af37]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <span className="relative block font-oswald text-2xl md:text-3xl font-black uppercase tracking-wider">
              <span className="bg-gradient-to-r from-[#d4af37] via-[#f5e6a3] to-[#d4af37] bg-clip-text text-transparent animate-gradient">
                Diego Moreira
              </span>
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#d4af37] to-transparent transition-all duration-500 group-hover:w-full"></span>
            <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at center, rgba(212,175,55,0.15) 0%, transparent 70%)'
              }}>
            </span>
          </div>
          
          {/* Menu Desktop */}
          <ul className="hidden md:flex gap-8 lg:gap-10">
            {navItems.map((item) => (
              <li key={item.id}>
                <span 
                  className="relative group cursor-pointer font-medium text-gray-300 hover:text-[#d4af37] transition-all duration-300 py-2 block"
                  onClick={() => scrollToSection(item.id)}
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#d4af37] to-[#e8c44a] transition-all duration-300 group-hover:w-full"></span>
                  <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(212,175,55,0.1) 0%, transparent 80%)'
                    }}>
                  </span>
                </span>
              </li>
            ))}
          </ul>
          
          {/* Hamburguer Mobile */}
          <div 
            className="md:hidden cursor-pointer group"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative w-8 h-6 flex flex-col justify-between">
              <span className={`absolute w-8 h-0.5 bg-white rounded-full transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 top-3' : 'top-0'
              } group-hover:bg-[#d4af37]`}></span>
              <span className={`absolute w-8 h-0.5 bg-white rounded-full transition-all duration-300 top-3 ${
                isMenuOpen ? 'opacity-0' : ''
              } group-hover:bg-[#d4af37]`}></span>
              <span className={`absolute w-8 h-0.5 bg-white rounded-full transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 top-3' : 'bottom-0'
              } group-hover:bg-[#d4af37]`}></span>
            </div>
          </div>
        </nav>
        
        {/* Menu Mobile */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
        }`}>
          <ul className="flex flex-col gap-3 pb-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <span 
                  className="block w-full text-left font-medium py-3 px-4 text-gray-300 hover:text-[#d4af37] hover:bg-white/5 rounded-lg transition-all duration-300 cursor-pointer"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </header>
  );
}