import { useState, useMemo } from 'react';
import { projects } from '../../data/portfolioData';
import ProjectCard from './ProjectCard';

const filtersList = [
  { filter: 'todos', label: 'Todos' },
  { filter: 'web', label: 'Web' },
  { filter: 'mobile', label: 'Mobile' },
  { filter: 'ia', label: 'IA' },
  { filter: 'backend', label: 'Backend' },
  { filter: 'otros', label: 'Otros' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('todos');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'todos') return projects;
    return projects.filter((p) => p.cat === activeFilter);
  }, [activeFilter]);

  return (
    <section className="section-pad" id="proyectos">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Portafolio</div>
          <h2>Mis proyectos</h2>
          <p>
            Una selección de proyectos web, móviles y de software en los que he aplicado ingeniería, diseño y buenas prácticas de desarrollo.
          </p>
        </div>

        <div className="filters reveal" id="filters">
          {filtersList.map((f) => (
            <button
              key={f.filter}
              className={`filter-btn ${activeFilter === f.filter ? 'active' : ''}`}
              data-filter={f.filter}
              onClick={() => setActiveFilter(f.filter)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="project-grid reveal-stagger" id="projectGrid">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id || index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
