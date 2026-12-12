import { useCallback, useEffect, useRef, useState } from 'react';
import { MdCheckCircle } from 'react-icons/md';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Skills from './pages/Skills/Skills';
import Projects from './pages/Projects/Projects';
import Education from './pages/Education/Education';
import Contact from './pages/Contact/Contact';

const RESUME_FILE_URL = '/ANGADH_J_RESUME%20(2).pdf';
const RESUME_FILE_NAME = 'ANGADH_J_RESUME (2).pdf';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleResumeDownload = useCallback(() => {
    const link = document.createElement('a');
    link.href = RESUME_FILE_URL;
    link.download = RESUME_FILE_NAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Downloading ${RESUME_FILE_NAME}`);
  }, [showToast]);

  return (
    <div className="portfolio-shell">
      <Navbar onResumeDownload={handleResumeDownload} />

      <main className="portfolio-container portfolio-main">
        <Home onResumeDownload={handleResumeDownload} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact onShowToast={showToast} />
      </main>

      <Footer />

      {toastMessage && (
        <div
          id="toast-banner"
          role="status"
          aria-live="polite"
          className="portfolio-toast"
        >
          <MdCheckCircle size={18} aria-hidden="true" />
          <span className="text-label-md">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
