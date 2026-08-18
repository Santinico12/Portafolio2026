import { useState } from 'react';
import { personalInfo } from '../../data/portfolioData';

export default function Contact() {
  const [noteText, setNoteText] = useState(
    '* Al hacer clic en "Enviar mensaje", se abrirá tu aplicación de correo predeterminada con los datos del formulario.'
  );
  const [noteColor, setNoteColor] = useState('rgba(246,241,230,.4)');

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.elements['cf-name']?.value || '';
    const senderEmail = e.target.elements['cf-email']?.value || '';
    const message = e.target.elements['cf-msg']?.value || '';

    const subject = encodeURIComponent(`Contacto Portafolio - ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo de contacto: ${senderEmail}\n\nMensaje:\n${message}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setNoteText(`¡Gracias! Se está abriendo tu cliente de correo para enviar el mensaje a ${personalInfo.email}.`);
    setNoteColor('var(--amber)');
  };

  return (
    <section className="section-pad" id="contacto">
      <div className="container">
        <div className="contact-section reveal">
          <div className="container">
            <div className="eyebrow">Hablemos</div>
            <h2>¿Trabajamos juntos?</h2>
            <div className="contact-grid">
              <div>
                <p className="contact-intro">
                  Estoy abierto a nuevas oportunidades, colaboraciones y proyectos interesantes. Escríbeme y conversemos.
                </p>
                <div className="contact-methods">
                  <a className="contact-method" href={`mailto:${personalInfo.email}`}>
                    <span className="icon-box">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M3 6h18v12H3z" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                    </span>
                    <span>
                      <b>Email</b>
                      <span>{personalInfo.email}</span>
                    </span>
                  </a>

                  <a className="contact-method" href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                    <span className="icon-box">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.77 10.78.57.1.78-.25.78-.55v-1.94c-3.16.68-3.83-1.52-3.83-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.16a10.9 10.9 0 0 1 5.74 0c2.18-1.47 3.14-1.16 3.14-1.16.63 1.57.23 2.73.12 3.02.73.79 1.16 1.8 1.16 3.04 0 4.35-2.65 5.31-5.18 5.59.41.35.77 1.04.77 2.11v3.13c0 .3.21.66.79.55 4.5-1.51 7.76-5.76 7.76-10.78C23.02 5.24 18.27.5 12 .5Z" />
                      </svg>
                    </span>
                    <span>
                      <b>GitHub</b>
                      <span>{personalInfo.github.replace('https://', '')}</span>
                    </span>
                  </a>

                  <a className="contact-method" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                    <span className="icon-box">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
                      </svg>
                    </span>
                    <span>
                      <b>LinkedIn</b>
                      <span>{personalInfo.linkedin.replace('https://', '')}</span>
                    </span>
                  </a>
                </div>
              </div>

              <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label htmlFor="cf-name">Nombre</label>
                  <input id="cf-name" type="text" placeholder="Tu nombre" required />
                </div>
                <div className="form-row">
                  <label htmlFor="cf-email">Correo</label>
                  <input id="cf-email" type="email" placeholder="tu@email.com" required />
                </div>
                <div className="form-row">
                  <label htmlFor="cf-msg">Mensaje</label>
                  <textarea id="cf-msg" rows="4" placeholder="Cuéntame sobre tu proyecto..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Enviar mensaje
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                  </svg>
                </button>
                <span className="form-note" id="formNote" style={{ color: noteColor }}>
                  {noteText}
                </span>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
