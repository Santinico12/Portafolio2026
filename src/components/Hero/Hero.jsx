import { useEffect, useRef, useState } from 'react';
import { personalInfo, codeLines } from '../../data/portfolioData';

export default function Hero() {
  const canvasRef = useRef(null);
  const terminalRef = useRef(null);
  const [typedHTML, setTypedHTML] = useState('');
  const [showCursor, setShowCursor] = useState(false);

  // Hero network canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let W, H, nodes = [];
    const NODE_COUNT = 34;
    const LINK_DIST = 150;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resizeCanvas() {
      const parent = canvas.parentElement;
      if (!parent) return;
      W = canvas.width = parent.offsetWidth;
      H = canvas.height = parent.offsetHeight;
    }

    function initNodes() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    }

    function drawNetwork() {
      ctx.clearRect(0, 0, W, H);
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            ctx.strokeStyle = `rgba(193,80,46,${(1 - dist / LINK_DIST) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.fillStyle = 'rgba(226,146,74,.55)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!prefersReduced) {
        animationFrameId = requestAnimationFrame(drawNetwork);
      }
    }

    resizeCanvas();
    initNodes();
    drawNetwork();

    window.addEventListener('resize', resizeCanvas, { passive: true });
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Terminal typewriter animation
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function buildLineHTML(line, num) {
      let html = `<span class="ln">${String(num).padStart(2, '0')}</span>`;
      if (line.c) {
        html += `<span class="tk-comment">${line.c}</span>`;
        return html;
      }
      if (line.k) html += `<span class="tk-key">${line.k}</span>`;
      if (line.n) html += `<span>${line.n}</span>`;
      if (line.p) html += `<span class="tk-punc">${line.p}</span>`;
      if (line.s) html += `<span class="tk-str">${line.s}</span>`;
      if (line.p2) html += `<span class="tk-punc">${line.p2}</span>`;
      return html;
    }

    let isMounted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();

        if (prefersReduced) {
          const full = codeLines.map((l, i) => `<div>${buildLineHTML(l, i + 1)}</div>`).join('');
          setTypedHTML(full);
          setShowCursor(true);
          return;
        }

        async function typeTerminal() {
          let currentLines = [];
          for (let i = 0; i < codeLines.length; i++) {
            if (!isMounted) return;
            const lineHtml = buildLineHTML(codeLines[i], i + 1);
            currentLines.push(`<div>${lineHtml}</div>`);
            setTypedHTML(currentLines.join(''));
            await new Promise((r) => setTimeout(r, 220));
          }
          if (isMounted) setShowCursor(true);
        }

        typeTerminal();
      }
    });

    if (terminalRef.current) {
      observer.observe(terminalRef.current);
    }

    return () => {
      isMounted = false;
      observer.disconnect();
    };
  }, []);

  return (
    <section className="hero" id="inicio">
      <canvas ref={canvasRef} id="hero-canvas" aria-hidden="true" />
      <div className="container">
        <div className="hero-copy reveal" id="heroCopy">
          <div className="hero-profile-header">
            {personalInfo.image && (
              <div className="hero-avatar-wrapper">
                <img
                  src={personalInfo.image}
                  alt={personalInfo.name}
                  className="hero-avatar"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    if (e.target.nextElementSibling) {
                      e.target.nextElementSibling.style.display = 'flex';
                    }
                  }}
                />
                <div className="hero-avatar-fallback">
                  <span>{personalInfo.firstName ? personalInfo.firstName.charAt(0) : 'S'}</span>
                </div>
                <span className="avatar-status-dot" title="Disponible para trabajar"></span>
              </div>
            )}
            <div>
              <div className="hero-kicker">
                <span className="bar"></span>INGENIERÍA DE SISTEMAS · DESARROLLO DE SOFTWARE
              </div>
              <h1>
                Hola, soy <span className="name">{personalInfo.firstName}</span>
              </h1>
            </div>
          </div>
          <p className="hero-desc">{personalInfo.description}</p>

          <div className="hero-actions">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contacto" className="btn btn-outline">
              Contáctame
            </a>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.77 10.78.57.1.78-.25.78-.55v-1.94c-3.16.68-3.83-1.52-3.83-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.16a10.9 10.9 0 0 1 5.74 0c2.18-1.47 3.14-1.16 3.14-1.16.63 1.57.23 2.73.12 3.02.73.79 1.16 1.8 1.16 3.04 0 4.35-2.65 5.31-5.18 5.59.41.35.77 1.04.77 2.11v3.13c0 .3.21.66.79.55 4.5-1.51 7.76-5.76 7.76-10.78C23.02 5.24 18.27.5 12 .5Z" />
              </svg>
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
              </svg>
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M3 6h18v12H3z" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="terminal reveal" id="heroTerminal" ref={terminalRef} style={{ transitionDelay: '.15s' }}>
          <div className="terminal-bar">
            <span className="terminal-dot"></span>
            <span className="terminal-dot"></span>
            <span className="terminal-dot"></span>
            <span className="terminal-title">perfil.ts</span>
          </div>
          <div className="terminal-body" id="typewriter">
            <div dangerouslySetInnerHTML={{ __html: typedHTML }} />
            {showCursor && <span id="typewriter-cursor"></span>}
          </div>
        </div>
      </div>
    </section>
  );
}
