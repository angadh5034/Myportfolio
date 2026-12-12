import { MdDns, MdWeb, MdStorage, MdBuild } from 'react-icons/md';
import './Skills.css';

const SKILL_GROUPS = [
  {
    title: 'Backend',
    Icon: MdDns,
    items: ['Core Java', 'Spring Boot', 'Spring Data JPA', 'REST APIs'],
  },
  {
    title: 'Frontend',
    Icon: MdWeb,
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap 5'],
  },
  {
    title: 'Database',
    Icon: MdStorage,
    items: ['MySQL', 'SQL'],
  },
  {
    title: 'Tools',
    Icon: MdBuild,
    items: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="portfolio-section d-flex flex-column skills-section">
      <div className="d-flex flex-column skills-header">
        <span className="text-label-md section-eyebrow">Capabilities</span>
        <h2 className="text-headline-lg skills-heading m-0">Technical Skills</h2>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 skills-grid">
        {SKILL_GROUPS.map((group) => {
          const IconComponent = group.Icon;
          return (
            <div key={group.title} className="col">
              <article className="skill-card h-100 d-flex flex-column">
                <div className="skill-card-header d-flex align-items-center">
                  <span className="skill-icon-box">
                    <IconComponent size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-title-lg skill-card-title m-0">{group.title}</h3>
                </div>

                <ul className="skill-badge-list d-flex flex-wrap list-unstyled m-0 p-0">
                  {group.items.map((skill) => (
                    <li key={skill} className="skill-badge text-label-md">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
