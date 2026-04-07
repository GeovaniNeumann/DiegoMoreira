'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ProductCarousel from '@/components/ProductCarousel';
import Highlights from '@/components/Highlights';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  useEffect(() => {
    // Lógica para mostrar o modal de newsletter após 10 segundos
    const timer = setTimeout(() => {
      const hasSeenModal = localStorage.getItem('diegomoreira_modal_seen');
      const leads = JSON.parse(localStorage.getItem('diegomoreira_leads') || '[]');

      if (!hasSeenModal && leads.length === 0) {
        window.dispatchEvent(new CustomEvent('openNewsletterModal'));
        localStorage.setItem('diegomoreira_modal_seen', 'true');
      }
    }, 10000);

    // Adicionar classe de animação ao scroll (opcional)
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />

        <section id="products" className="py-16 md:py-24">
          <div className="container-custom">
            <h2 className="text-center">
              Nossos Produtos
            </h2>
            <ProductCarousel />
          </div>
        </section>

        <Highlights />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}