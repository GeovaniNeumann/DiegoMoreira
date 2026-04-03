'use client';

import { useState, useRef } from 'react';
import NewsletterModal from './NewsletterModal';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: 'success' | 'error' | 'info';
  }>({
    isOpen: false,
    title: '',
    message: '',
    type: 'info'
  });
  
  const emailInputRef = useRef<HTMLInputElement>(null);

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const showModal = (title: string, message: string, type: 'success' | 'error' | 'info') => {
    setModalConfig({
      isOpen: true,
      title,
      message,
      type
    });
  };

  const closeModal = () => {
    setModalConfig(prev => ({ ...prev, isOpen: false }));
  };

  const processLead = (email: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = Math.random() > 0.1;
        if (success) {
          resolve();
        } else {
          reject(new Error('Falha no processamento'));
        }
      }, 1500);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isValidEmail(email)) {
      showModal('E-mail Inválido', 'Por favor, insira um endereço de e-mail válido.', 'error');
      return;
    }
    
    // Verificar se email já existe no localStorage
    const existingLeads = JSON.parse(localStorage.getItem('diegomoreira_leads') || '[]');
    if (existingLeads.includes(email)) {
      showModal('E-mail Já Cadastrado', 'Este e-mail já está em nossa lista. Obrigado!', 'info');
      setEmail('');
      return;
    }
    
    setIsLoading(true);
    
    try {
      await processLead(email);
      
      // Adicionar ao localStorage
      existingLeads.push(email);
      localStorage.setItem('diegomoreira_leads', JSON.stringify(existingLeads));
      
      showModal(
        'Cadastro Realizado!',
        `O e-mail <strong>${email}</strong> foi cadastrado com sucesso! Em breve você receberá nossas melhores ofertas.`,
        'success'
      );
      
      setEmail('');
      
    } catch (error) {
      showModal('Erro no Cadastro', 'Houve um problema ao cadastrar seu e-mail. Tente novamente.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="newsletter" id="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <h2>Receba Novidades e Promoções</h2>
            <p>Cadastre-se para receber ofertas exclusivas e novidades sobre nossos produtos.</p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input 
                type="email" 
                className="newsletter-input" 
                placeholder="Seu melhor e-mail" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                ref={emailInputRef}
              />
              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? <div className="loading"></div> : 'Cadastrar'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <NewsletterModal 
        isOpen={modalConfig.isOpen}
        onClose={closeModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        email={email}
      />
    </>
  );
}