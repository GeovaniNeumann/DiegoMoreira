export default function WhatsAppButton() {
  return (
    <a 
      href="https://wa.me/5542998618040?text=Olá, vim através do site. Gostaria de saber mais sobre seus produtos." 
      className="floating-whatsapp" 
      target="_blank" 
      rel="noopener noreferrer" 
      aria-label="Fale conosco no WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
    </a>
  );
}