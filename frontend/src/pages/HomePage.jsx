import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchHome, getErrorMessage } from '../api/portfolioApi';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { HomeSkeleton } from '../components/common/Skeleton';
import HeroSection from '../components/public/HeroSection';
import AboutSection from '../components/public/AboutSection';
import SkillsSection from '../components/public/SkillsSection';
import ProjectsSection from '../components/public/ProjectsSection';
import CertificatesSection from '../components/public/CertificatesSection';
import ContactSection from '../components/public/ContactSection';
import Button from '../components/ui/Button';

export default function HomePage() {
  const { hash } = useLocation();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setError(null);
    setData(null);
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchHome(controller.signal)
      .then(setData)
      .catch((err) => {
        if (err.code !== 'ERR_CANCELED') setError(getErrorMessage(err, 'Could not load the portfolio.'));
      });
    return () => controller.abort();
  }, [attempt]);

  // Scroll smoothly to hash after data renders (e.g. arriving from /projects/:slug)
  useEffect(() => {
    if (data && hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [data, hash]);

  return (
    <div className="min-h-screen bg-bg text-content">
      <Navbar />
      {error ? (
        <div className="mx-auto max-w-md px-6 py-32 text-center">
          <p className="text-muted">{error}</p>
          <Button className="mt-6" variant="secondary" onClick={retry}>
            Try again
          </Button>
        </div>
      ) : !data ? (
        <HomeSkeleton />
      ) : (
        <main>
          <HeroSection profile={data.profile} />
          <AboutSection profile={data.profile} />
          <SkillsSection skills={data.skills} />
          <ProjectsSection projects={data.projects} />
          <CertificatesSection certificates={data.certificates} />
          <ContactSection profile={data.profile} />
        </main>
      )}
      <Footer name={data?.profile.fullName || 'Shaban Sayed'} />
    </div>
  );
}
