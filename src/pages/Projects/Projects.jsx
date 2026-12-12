import { MdOpenInNew } from 'react-icons/md';
import './Projects.css';
const PROJECTS = [

  {
    title: 'Fabrication Management System - Freelance Project ',
    image:
      '/images/Fabimage.png',
    alt: 'Fabrication Management System metal parts',
    highlights: [
      'Fabrication business portfolio website.',
      'Admin image upload and management.',
      'Product categories, dimensions and descriptions.',
    ],
    tags: ['React', 'Spring Boot', 'MySQL'],
    githubUrl: 'https://github.com/angadh5034',
  },

  {
    title: 'ElectroHub- Freelance Project',
    image:
      '/images/Electrohub.png',
    alt: 'ElectroHub electronics and hardware components',
    highlights: [
      'Electronics and home appliances business website.',
      'Admin dashboard and inventory management.',
    ],
    tags: ['React', 'Spring Boot', 'MySQL'],
    githubUrl: 'https://github.com/angadh5034',
  },
  {
    title: 'Employee Management System',
    image:
      '/images/EMSDash.png',
    alt: 'Employee Management System dashboard',
    highlights: [
      'Employee management and role-based authentication.',
      'Admin and employee dashboards.',
      'Leave management.',
    ],
    tags: ['React', 'Spring Boot', 'MySQL'],
    githubUrl: 'https://github.com/angadh5034',
  },
  {
    title: 'Sweet Home – Room Rental Platform',
    image:
      '/images/SweetHome.png',
    alt: 'Sweet Home Room Rental Platform interior',
    highlights: [
      'Room listing and rental management.',
      'Owner and renter functionality.',
      'Favourite rooms and booking requests.',
    ],
    tags: ['React', 'Spring Boot', 'MySQL'],
    githubUrl: 'https://github.com/angadh5034',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="portfolio-section d-flex flex-column projects-section">
      <div className="d-flex flex-column projects-header">
        <span className="text-label-md section-eyebrow">Portfolio</span>
        <h2 className="text-headline-lg projects-heading m-0">My Projects</h2>
        <h5 >All project designs, images, and details are displayed with the client's permission and are shared solely for portfolio purposes</h5>
      </div>

      <div className="row row-cols-1 row-cols-md-2 projects-grid">
        {PROJECTS.map((project) => (
          <div key={project.title} className="col">
            <article className="project-card h-100 d-flex flex-column justify-content-between">
              <div className="d-flex flex-column project-card-body">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="project-image w-100"
                  loading="lazy"
                />
                <header className="d-flex flex-column gap-1">
                  <h3 className="text-title-lg project-title m-0">{project.title}</h3>
                </header>
                <ul className="project-bullets d-flex flex-column text-body-md m-0">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <footer className="project-card-footer d-flex flex-wrap align-items-center justify-content-between">
                <div className="d-flex flex-wrap project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag text-label-md">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github-link text-label-lg"
                >
                  <span>GitHub</span>
                  <MdOpenInNew size={16} aria-hidden="true" />
                </a>
              </footer>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
