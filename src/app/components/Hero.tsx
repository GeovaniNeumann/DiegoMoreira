'use client';

export default function Hero() {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <h1>Elegância e Sofisticação em Cada Detalhe</h1>
          <div className="hero-buttons">
            <button onClick={scrollToProducts} className="btn btn-primary">Ver Catálogo/Produtos</button>
            <a href="https://wa.me/5542998618040?text=Olá, vim através do site. Gostaria de saber mais sobre seus produtos." className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp"></i> Fale Conosco
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}