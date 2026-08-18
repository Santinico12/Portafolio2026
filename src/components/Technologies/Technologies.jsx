import { languages, databases, tools, skillLevels, softSkills } from '../../data/portfolioData';
import {
  GitBranch,
  Puzzle,
  Users,
  Binary,
  GraduationCap,
  MessageSquare,
} from 'lucide-react';

const iconMap = {
  'git-branch': GitBranch,
  puzzle: Puzzle,
  users: Users,
  binary: Binary,
  'graduation-cap': GraduationCap,
  'message-square': MessageSquare,
};

const levelClass = {
  Avanzado: 'level-avanzado',
  Intermedio: 'level-intermedio',
  Familiar: 'level-familiar',
};

export default function Technologies() {
  return (
    <section className="section-pad alt-bg" id="tecnologias">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Stack técnico</div>
          <h2>Tecnologías &amp; Skills</h2>
          <p>
            Lenguajes, bases de datos y herramientas con las que trabajo día a día, junto con las habilidades que sostienen mi forma de construir software.
          </p>
        </div>

        <div className="tech-columns">
          <div>
            <div className="tech-block reveal">
              <h4>// Lenguajes</h4>
              <div className="chip-grid" id="chipLang">
                {languages.map((item) => (
                  <div key={item.name} className="chip">
                    {item.icon ? <i className={item.icon} /> : <span className="ci-fallback" />}
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tech-block reveal">
              <h4>// Bases de datos</h4>
              <div className="chip-grid" id="chipDB">
                {databases.map((item) => (
                  <div key={item.name} className="chip">
                    {item.icon ? <i className={item.icon} /> : <span className="ci-fallback" />}
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tech-block reveal">
              <h4>// Herramientas &amp; Cloud</h4>
              <div className="chip-grid" id="chipTools">
                {tools.map((item) => (
                  <div key={item.name} className="chip">
                    {item.icon ? <i className={item.icon} /> : <span className="ci-fallback" />}
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="tech-block reveal" style={{ marginTop: 0 }}>
              <h4>// Nivel de dominio</h4>
              <div className="skills-panel" id="skillsPanel">
                {skillLevels.map((s) => (
                  <div key={s.name} className="skill-row reveal">
                    <div className="skill-top">
                      <span>{s.name}</span>
                      <span className={`level-tag ${levelClass[s.level]}`}>{s.level}</span>
                    </div>
                    <div className="skill-bar">
                      <span style={{ width: `${s.pct}%` }}></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="tech-block reveal">
              <h4>// Habilidades profesionales</h4>
              <div className="softskills-grid" id="softSkills">
                {softSkills.map((s) => {
                  const Icon = iconMap[s.icon] || GitBranch;
                  return (
                    <div key={s.name} className="softskill">
                      <Icon />
                      <span>{s.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
