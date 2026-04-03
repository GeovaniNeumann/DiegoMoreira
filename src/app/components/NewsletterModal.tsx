'use client';

import { useEffect } from 'react';

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info';
  email: string;
}

export default function NewsletterModal({ isOpen, onClose, title, message, type, email }: NewsletterModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const getIcon = () => {
    switch (type) {
      case 'error':
        return <i className="fas fa-exclamation-circle" style={{ color: '#e74c3c' }}></i>;
      case 'info':
        return <i className="fas fa-info-circle" style={{ color: '#3498db' }}></i>;
      default:
        return <i className="fas fa-check-circle" style={{ color: '#d4af37' }}></i>;
    }
  };

  const handleWhatsApp = () => {
    const userEmail = email || 'Não informado';
    const messageText = `📧 NOVO CADASTRO NO SITE 📧\n\nE-mail: ${userEmail}\nData: ${new Date().toLocaleString('pt-BR')}\n\nCliente quer receber novidades e promoções!`;
    const whatsappUrl = `https://wa.me/5542998618040?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="newsletter-modal active" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>&times;</button>
        <div className="modal-icon">
          {getIcon()}
        </div>
        <h3 className="modal-title">{title}</h3>
        <p className="modal-message" dangerouslySetInnerHTML={{ __html: message }}></p>
        <div className="modal-buttons">
          <button className="modal-btn modal-btn-primary" onClick={handleWhatsApp}>
            <i className="fab fa-whatsapp"></i> Falar com Diego
          </button>
          <button className="modal-btn modal-btn-secondary" onClick={onClose}>
            Continuar Navegando
          </button>
        </div>
      </div>
    </div>
  );
}