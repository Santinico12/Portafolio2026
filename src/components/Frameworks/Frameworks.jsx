import { frameworks } from '../../data/portfolioData';

export default function Frameworks() {
  return (
    <section className="section-pad" id="frameworks">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Ecosistema</div>
          <h2>Frameworks &amp; Ecosistema</h2>
          <p>
            Frameworks y librerías con los que estoy familiarizado para construir productos de extremo a extremo.
          </p>
        </div>

        <div className="fw-orbit reveal-stagger" id="fwGrid">
          {frameworks.map((f, i) => (
            <div key={f.name} className="fw-card reveal" style={{ '--i': i }}>
              <i className={f.icon}></i>
              <span>{f.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
