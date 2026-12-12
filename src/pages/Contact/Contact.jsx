import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { MdMail, MdCall, MdOpenInNew, MdSend } from 'react-icons/md';
import './Contact.css';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const RECEIVING_EMAIL = 'angadh5034@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm({ name, email, subject, message }) {
  if (!name) return 'Please enter your name.';
  if (!email) return 'Please enter your email address.';
  if (!EMAIL_PATTERN.test(email)) return 'Please enter a valid email address.';
  if (!subject) return 'Please enter a subject.';
  if (!message) return 'Please enter a message.';
  return null;
}

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status) {
      setStatus(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;

    const trimmedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    const validationError = validateForm(trimmedData);
    if (validationError) {
      setStatus({ type: 'error', message: validationError });
      onShowToast?.(validationError);
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      const configError = 'Email service is not configured. Please check environment settings.';
      setStatus({ type: 'error', message: configError });
      onShowToast?.(configError);
      return;
    }

    setIsSending(true);
    setStatus(null);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: trimmedData.name,
          email: trimmedData.email,
          subject: trimmedData.subject,
          message: trimmedData.message,
          user_name: trimmedData.name,
          user_email: trimmedData.email,
          reply_to: trimmedData.email,
          to_email: RECEIVING_EMAIL,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setStatus({ type: 'success', message: 'Message sent successfully!' });
      onShowToast?.('Message sent successfully!');
      setFormData(INITIAL_FORM_DATA);
    } catch (error) {
      const errorDetail =
        typeof error?.text === 'string' && error.text.trim()
          ? error.text.trim()
          : error instanceof Error && error.message
            ? error.message
            : '';
      const errorMessage = errorDetail
        ? `Failed to send message: ${errorDetail}`
        : 'Failed to send message. Please try again later.';

      setStatus({ type: 'error', message: errorMessage });
      onShowToast?.(errorMessage);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="portfolio-section contact-section-card">
      <div className="row contact-grid">
        {/* Left Contact Info */}
        <div className="col-12 col-lg-5 d-flex flex-column justify-content-between contact-info-col">
          <div className="d-flex flex-column contact-intro">
            <span className="text-label-md section-eyebrow">Get In Touch</span>
            <h2 className="text-headline-lg contact-heading m-0">Contact Me</h2>
            <p className="text-body-md contact-description m-0">
              Open to Java Full Stack Developer and Java Backend Developer
              opportunities. Send a message or connect via GitHub and LinkedIn.
            </p>
          </div>

          <div className="d-flex flex-column contact-details">
            <div className="d-flex align-items-center contact-detail-row">
              <span className="contact-icon-box flex-shrink-0">
                <MdMail size={20} aria-hidden="true" />
              </span>
              <div className="d-flex flex-column">
                <span className="text-label-md contact-detail-label">
                  Email (Placeholder)
                </span>
                <span className="text-body-md contact-detail-value">
                  angadh5034@gmail.com
                </span>
              </div>
            </div>

            <div className="d-flex align-items-center contact-detail-row">
              <span className="contact-icon-box flex-shrink-0">
                <MdCall size={20} aria-hidden="true" />
              </span>
              <div className="d-flex flex-column">
                <span className="text-label-md contact-detail-label">
                  Phone
                </span>
                <span className="text-body-md contact-detail-value tabular-nums">
                  +91 8830934498
                </span>
              </div>
            </div>

            <div className="d-flex flex-wrap align-items-center contact-links-row">
              <a
                href="https://github.com/angadh5034"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn text-label-md"
              >
                <span>github.com/angadh5034</span>
                <MdOpenInNew size={16} aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/angadh-dhole-7a141620b/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn text-label-md"
              >
                <span>LinkedIn Profile</span>
                <MdOpenInNew size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="col-12 col-lg-7">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="row contact-form-grid"
          >
            <div className="col-12 col-sm-6">
              <label className="d-flex flex-column contact-field-label">
                <span className="text-label-md contact-label-text">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="contact-input text-body-md w-100"
                />
              </label>
            </div>

            <div className="col-12 col-sm-6">
              <label className="d-flex flex-column contact-field-label">
                <span className="text-label-md contact-label-text">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  inputMode="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="contact-input text-body-md w-100"
                />
              </label>
            </div>

            <div className="col-12">
              <label className="d-flex flex-column contact-field-label">
                <span className="text-label-md contact-label-text">Subject</span>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g., Java Full Stack Developer Opportunity"
                  className="contact-input text-body-md w-100"
                />
              </label>
            </div>

            <div className="col-12">
              <label className="d-flex flex-column contact-field-label">
                <span className="text-label-md contact-label-text">Message</span>
                <textarea
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="contact-input text-body-md w-100"
                />
              </label>
            </div>

            <div className="col-12 d-flex flex-wrap align-items-center justify-content-between gap-3 pt-1">
              <button
                type="submit"
                disabled={isSending}
                className="btn-portfolio-primary"
              >
                <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                <MdSend size={18} aria-hidden="true" />
              </button>

              {status && (
                <span
                  id="form-status"
                  role="status"
                  aria-live="polite"
                  className={`text-label-md ${
                    status.type === 'error'
                      ? 'contact-status-error'
                      : 'contact-status-success'
                  }`}
                >
                  {status.message}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
