import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchHome, getErrorMessage } from '../api/portfolioApi';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { HomeSkeleton } from '../components/common/Skeleton';
import HeroSection from '../components/public/HeroSection';
import AboutSection from '../components/public/AboutSection';
import EducationSection from '../components/public/EducationSection';
import ExperienceSection from '../components/public/ExperienceSection';
import ProjectsSection from '../components/public/ProjectsSection';
import ContactSection from '../components/public/ContactSection';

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

  // Start at the top when arriving without a hash (e.g. back from /projects/:slug)
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll smoothly to hash after data renders (e.g. arriving from /projects/:slug)
  useEffect(() => {
    if (data && hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [data, hash]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-bg text-content">
      <Navbar />
      {error ? (
        <div className="mx-auto max-w-md px-6 py-32 text-center">
          <p className="text-[#B8C0CC]">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-6 inline-flex h-11 items-center border border-white/40 px-6 text-sm font-medium text-white transition-colors hover:border-[#38B6FF] hover:text-[#38B6FF]"
          >
            Try again
          </button>
        </div>
      ) : !data ? (
        <HomeSkeleton />
      ) : (
        <main>
          <HeroSection profile={data.profile} />
          <AboutSection profile={data.profile} skills={data.skills} />
          <EducationSection certificates={data.certificates} />
          <ExperienceSection />
          <ProjectsSection projects={data.projects} />
          <ContactSection profile={data.profile} />
        </main>
      )}
      <Footer />
    </div>
  );
}
