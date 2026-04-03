'use client';

import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Highlights from './components/Highlights';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function Home() {
  useEffect(() => {
    // Mostrar modal automaticamente após 10 segundos
    const timer = setTimeout(() => {
      const hasSeenModal = localStorage.getItem('diegomoreira_modal_seen');
      const leads = JSON.parse(localStorage.getItem('diegomoreira_leads') || '[]');
      
      if (!hasSeenModal && leads.length === 0) {
        // Disparar evento para abrir modal do newsletter
        const event = new CustomEvent('openNewsletterModal', {
          detail: {
            title: 'Receba Ofertas Exclusivas!',
            message: 'Cadastre seu e-mail e seja o primeiro a saber sobre novidades e promoções especiais dos produtos Diego Moreira.',
            type: 'info'
          }
        });
        window.dispatchEvent(event);
        localStorage.setItem('diegomoreira_modal_seen', 'true');
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <About />
      <Products />
      <Highlights />
      <Testimonials />
      <Newsletter />
      <Footer />
      <WhatsAppButton />
    </>
  );
}