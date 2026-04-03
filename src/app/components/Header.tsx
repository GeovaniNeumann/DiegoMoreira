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
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={isScrolled ? 'scrolled' : ''}>
      <div className="container">
        <nav className="navbar">
          <span className="logo" onClick={() => scrollToSection('home')}>
            Diego Moreira
          </span>
          
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><span className="nav-link" onClick={() => scrollToSection('home')}>Início</span></li>
            <li><span className="nav-link" onClick={() => scrollToSection('about')}>Sobre</span></li>
            <li><span className="nav-link" onClick={() => scrollToSection('products')}>Produtos</span></li>
            <li><span className="nav-link" onClick={() => scrollToSection('testimonials')}>Depoimentos</span></li>
            <li><span className="nav-link" onClick={() => scrollToSection('contact')}>Contato</span></li>
          </ul>
          
          <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
        </nav>
      </div>
    </header>
  );
}