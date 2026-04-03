interface Highlight {
  icon: string;
  title: string;
  description: string;
}

export default function Highlights() {
  const highlights: Highlight[] = [
    {
      icon: 'fas fa-tags',
      title: 'Variedade de Marcas',
      description: 'Ampla seleção de produtos das melhores marcas do mercado.'
    },
    {
      icon: 'fas fa-shipping-fast',
      title: 'Entrega Rápida',
      description: 'Entregamos seus produtos com agilidade e segurança.'
    },
    {
      icon: 'fas fa-award',
      title: 'Qualidade Garantida',
      description: 'Produtos selecionados com rigoroso controle de qualidade.'
    }
  ];

  return (
    <section className="highlights" id="highlights">
      <div className="container">
        <h2 className="text-center">Por Que Escolher Nossos Produtos</h2>
        
        <div className="highlights-grid">
          {highlights.map((item, index) => (
            <div key={index} className="highlight-item">
              <div className="highlight-icon">
                <i className={item.icon}></i>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}