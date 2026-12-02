import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchHome } from '../api/portfolioApi';
import { FALLBACK_HOME_PORTFOLIO } from '../data/portfolioFallback';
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

  useEffect(() => {
    const controller = new AbortController();
    fetchHome(controller.signal)
      .then(setData)
      .catch((err) => {
        if (
          !controller.signal.aborted &&
          err?.code !== 'ERR_CANCELED' &&
          err?.name !== 'CanceledError'
        ) {
          setData(FALLBACK_HOME_PORTFOLIO);
        }
      });
    return () => controller.abort();
  }, []);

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
      {!data ? (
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
