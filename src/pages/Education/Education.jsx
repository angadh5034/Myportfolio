import { MdCalendarMonth } from 'react-icons/md';
import './Education.css';

const EDUCATION_ITEMS = [
  {
    degree: 'B.Tech – Computer Science Engineering',
    year: '2025',
    institution: 'Nagpur University',
  },
  {
    degree: 'Polytechnic Diploma – Computer Science Engineering',
    year: '2022',
    institution: 'Government College of Engineering, Arvi',
    score: 'Score: 78.74%',
  },
];

export default function Education() {
  return (
    <section id="education" className="portfolio-section">
      <div className="row align-items-start education-grid">
        {/* Education Column */}
        <div className="col-12 col-lg-6">
          <div className="d-flex flex-column education-col">
            <div className="d-flex flex-column education-header">
              <span className="text-label-md section-eyebrow">Academic Background</span>
              <h2 className="text-headline-lg education-heading m-0">Education</h2>
            </div>

            <div className="d-flex flex-column education-list">
              {EDUCATION_ITEMS.map((item) => (
                <article key={item.degree} className="education-card d-flex flex-column">
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <h3 className="text-title-md education-card-title m-0">
                      {item.degree}
                    </h3>
                    <span className="education-year-pill text-label-md tabular-nums">
                      {item.year}
                    </span>
                  </div>
                  <p className="text-body-md education-institution m-0">
                    {item.institution}
                  </p>
                  {item.score && (
                    <span className="text-label-md education-score align-self-start tabular-nums">
                      {item.score}
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Internship Column */}
        <div className="col-12 col-lg-6">
          <div className="d-flex flex-column education-col">
            <div className="d-flex flex-column education-header">
              <span className="text-label-md section-eyebrow">Practical Training</span>
              <h2 className="text-headline-lg education-heading m-0">Internship</h2>
            </div>

            <article className="internship-card d-flex flex-column">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                <h3 className="text-title-lg education-card-title m-0">
                  Web Development Intern
                </h3>
                <span className="internship-grade-pill text-label-md">Grade: A+</span>
              </div>
              <p className="text-title-md internship-company m-0">SkyHigh Technology</p>
              <div className="d-flex align-items-center gap-2 internship-dates">
                <MdCalendarMonth size={18} aria-hidden="true" />
                <span className="text-label-md tabular-nums">
                  22 January 2025 – 22 April 2025
                </span>
              </div>
            </article>
          </div>
          <div className="d-flex flex-column education-col">
            <div className="d-flex flex-column education-header">
              {/* <span className="text-label-md section-eyebrow">Practical Training</span> */}
              <h2 className="text-headline-lg education-heading m-0">Training</h2>
            </div>

            <article className="internship-card d-flex flex-column">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                <h3 className="text-title-lg education-card-title m-0">
                  Full Stack Development
                </h3>
                <span className="internship-grade-pill text-label-md">Grade: A+</span>
              </div>
              <p className="text-title-md internship-company m-0"> HefShine Softwares Pvt. Ltd.</p>
              <div className="d-flex align-items-center gap-2 internship-dates">
                <MdCalendarMonth size={18} aria-hidden="true" />
                <span className="text-label-md tabular-nums">
                  2025 – 2026
                </span>
              </div>
            </article>
          </div>
        </div>

      </div>
    </section>
  );
}
