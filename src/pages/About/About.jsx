import './About.css';

export default function About() {
  return (
    <section id="about" className="portfolio-section about-card d-flex flex-column">
      <span className="text-label-md section-eyebrow">About Me</span>
      <h2 className="text-headline-lg about-heading m-0">
        Focused on practical full-stack engineering
      </h2>
      <p className="text-body-lg about-description m-0">
        I am a Computer Science graduate passionate about Java backend and full-stack
        development. I enjoy building practical web applications and solving
        real-world problems using modern technologies.
      </p>
    </section>
  );
}
