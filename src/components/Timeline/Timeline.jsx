import { timeline } from '../../data/portfolioData';

export default function Timeline() {
  return (
    <section className="section-pad" id="trayectoria">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Recorrido</div>
          <h2>Mi trayectoria</h2>
          <p>
            Educación, experiencia profesional y proyectos que marcaron mi camino como ingeniero.
          </p>
        </div>

        <div className="timeline" id="timeline">
          {timeline.map((t, i) => (
            <div key={i} className="tl-item reveal" style={{ '--i': i }}>
              <span className="tl-dot"></span>
              <span className="tl-year">{t.year}</span>
              <div className="tl-card">
                <h3>{t.title}</h3>
                <div className="tl-org">{t.org}</div>
                <p>{t.desc}</p>
                <div className="tl-stack">
                  {t.stack.map((s) => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
