'use client';

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <div className="footer-logo">Diego Moreira</div>
            <p>Elegância e sofisticação em cada detalhe. Seu revendedor de confiança para produtos de beleza e presentes especiais.</p>
            <div className="social-links">
              <a href="https://www.instagram.com/diegomoreirah/" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://wa.me/5542998618040?text=Olá, vim através do site. Gostaria de saber mais sobre seus produtos." className="social-link" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>
              <a href="https://www.facebook.com/diego.moreira.514757?locale=pt_BR" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Links Rápidos</h4>
            <ul>
              <li><span onClick={() => scrollToSection('home')} style={{cursor:'pointer'}}>Início</span></li>
              <li><span onClick={() => scrollToSection('about')} style={{cursor:'pointer'}}>Sobre</span></li>
              <li><span onClick={() => scrollToSection('products')} style={{cursor:'pointer'}}>Produtos</span></li>
              <li><span onClick={() => scrollToSection('testimonials')} style={{cursor:'pointer'}}>Depoimentos</span></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Produtos</h4>
            <ul>
              <li><span onClick={() => scrollToSection('products')} style={{cursor:'pointer'}}>Perfumes Importados</span></li>
              <li><span onClick={() => scrollToSection('products')} style={{cursor:'pointer'}}>Produtos Boticário</span></li>
              <li><span onClick={() => scrollToSection('products')} style={{cursor:'pointer'}}>Cestas Personalizadas</span></li>
              <li><span onClick={() => scrollToSection('products')} style={{cursor:'pointer'}}>Chocolates Finos</span></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Contato</h4>
            <ul>
              <li><i className="fas fa-phone"></i> (42) 99861-8040</li>
              <li><i className="fas fa-envelope"></i> contato@diegomoreira.com</li>
              <li><i className="fas fa-map-marker-alt"></i> Telêmaco Borba - PR, Brasil</li>
            </ul>
          </div>
        </div>
        
        <div className="copyright">
          <p>&copy; 2026 Diego Moreira. Todos os direitos reservados.</p>
          <p className="dev-credits">Desenvolvido por <a href="https://portifolio-geovani.vercel.app/" target="_blank" rel="noopener noreferrer" className="dev-link">Geovani Neumann</a>.</p>
        </div>
      </div>
    </footer>
  );
}