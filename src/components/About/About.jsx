import { aboutMe } from '../../data/portfolioData';

export default function About() {
  return (
    <section className="section-pad alt-bg" id="sobre-mi">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual reveal">
            <div className="about-grid-lines"></div>
            <div className="about-badges">
              {aboutMe.tags.map((tag, idx) => (
                <span key={tag} className={`about-badge b${idx + 1}`}>
                  <span className="dot"></span>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="about-text reveal" style={{ transitionDelay: '.1s' }}>
            <div className="eyebrow">Quién soy</div>
            <h2 style={{ fontSize: 'clamp(1.9rem,3.4vw,2.4rem)', marginBottom: '18px' }}>
              Sobre mí
            </h2>

            {aboutMe.paragraphs.map((p, idx) => (
              <p key={idx} className={idx === 0 ? 'lede' : ''}>
                {p}
              </p>
            ))}

            <div className="about-stats">
              {aboutMe.highlights.map((h) => (
                <div key={h.label} className="about-stat">
                  <b>{h.value}</b>
                  <span>{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
