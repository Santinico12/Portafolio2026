export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card reveal" style={{ '--i': index }}>
      <div className="project-media">
        {project.image && (
          <img
            src={project.image}
            alt={project.name}
            className="project-img"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        )}
        <div className="grid-overlay"></div>
        <div className="proj-mark">
          <span className={`status-dot ${project.status === 'wip' ? 'wip' : ''}`}></span>
          {project.status === 'wip' ? 'En desarrollo' : 'Activo'}
        </div>
      </div>
      <div className="project-body">
        <div className="project-top">
          <h3>{project.name}</h3>
          <span className="cat-pill">{project.catLabel}</span>
        </div>
        <p>{project.desc}</p>
        <div className="project-stack">
          {project.stack.map((s) => (
            <span key={s} className="tag">{s}</span>
          ))}
        </div>
        <div className="project-links">
          {project.github && project.github !== '#' && (
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.77 10.78.57.1.78-.25.78-.55v-1.94c-3.16.68-3.83-1.52-3.83-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.16a10.9 10.9 0 0 1 5.74 0c2.18-1.47 3.14-1.16 3.14-1.16.63 1.57.23 2.73.12 3.02.73.79 1.16 1.8 1.16 3.04 0 4.35-2.65 5.31-5.18 5.59.41.35.77 1.04.77 2.11v3.13c0 .3.21.66.79.55 4.5-1.51 7.76-5.76 7.76-10.78C23.02 5.24 18.27.5 12 .5Z" />
              </svg>
              Código
            </a>
          )}
          {project.demo && project.demo !== '#' && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Demo
            </a>
          )}
          {(!project.github || project.github === '#') && (!project.demo || project.demo === '#') && (
            <span style={{ fontSize: '12px', color: 'var(--warm-gray)' }}>Demostración interna</span>
          )}
        </div>
      </div>
    </article>
  );
}
