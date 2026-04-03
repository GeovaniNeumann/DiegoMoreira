interface Testimonial {
  name: string;
  time: string;
  text: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: 'Maria Silva',
      time: 'Cliente há 2 anos',
      text: 'Comprei uma cesta personalizada para minha mãe e ela amou! A qualidade dos produtos é excelente e o atendimento foi impecável.'
    },
    {
      name: 'João Santos',
      time: 'Cliente há 1 ano',
      text: 'Os perfumes importados são originais e com preços justos. Sempre recomendo o Diego para meus amigos!'
    },
    {
      name: 'Ana Costa',
      time: 'Cliente há 6 meses',
      text: 'Atendimento personalizado e produtos de alta qualidade. Minha experiência com as cestas de chocolate foi maravilhosa!'
    }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <h2 className="text-center">O Que Nossos Clientes Dizem</h2>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <p>{testimonial.text}</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}