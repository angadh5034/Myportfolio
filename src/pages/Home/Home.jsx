import { MdArrowDownward, MdDownload } from 'react-icons/md';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Home.css';

export default function Home({ onResumeDownload }) {
  return (
    <section id="home" className="portfolio-section home-section">
      <div className="row align-items-center home-grid">
        <div className="col-12 col-lg-7">
          <div className="d-flex flex-column home-content">
            <div className="hero-badge d-inline-flex align-items-center align-self-start gap-2">
              <span className="hero-badge-dot flex-shrink-0" aria-hidden="true" />
              <span className="hero-badge-text text-label-md">
                Full Stack Developer | Java Backend Developer
              </span>
            </div>

            <h1 className="text-display-lg hero-title m-0">
              Hello, I&apos;m Angadh Dhole.
            </h1>

            <p className="text-body-lg hero-subtitle m-0">
              <span className="d-block fw-bold mb-2">
                I Believe in Results, Not Empty Promises!
              </span>
              I build responsive web applications and backend systems using Java,
              Spring Boot, React.js and MySQL.
            </p>

            <div className="d-flex flex-wrap align-items-center hero-actions">
              <a href="#projects" className="btn-portfolio-primary">
                <span>View My Projects</span>
                <MdArrowDownward size={18} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onResumeDownload}
                className="btn-portfolio-secondary"
              >
                <MdDownload size={18} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            <div className="d-flex align-items-center hero-socials">
              <a
                href="https://github.com/angadh5034"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hero-social-pill"
              >
                <FaGithub size={16} className="flex-shrink-0" aria-hidden="true" />
                <span className="text-label-md">GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/angadh-dhole-7a141620b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="hero-social-pill"
              >
                <FaLinkedin size={16} className="flex-shrink-0" aria-hidden="true" />
                <span className="text-label-md">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5 d-flex justify-content-center justify-content-lg-end">
          <div className="hero-profile-card w-100">
            <div className="hero-profile-card-footer d-flex align-items-center justify-content-between gap-2">
              <div className="d-flex flex-column">
                <span className="text-title-md hero-profile-name">Angadh Dhole</span>
                <span className="text-body-sm hero-profile-meta">
                  B.Tech CSE · Nagpur University
                </span>
              </div>
              <span className="hero-stack-pill text-label-md">
                Java · React · MySQL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
