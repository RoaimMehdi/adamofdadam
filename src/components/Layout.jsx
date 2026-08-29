import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import StoryWindowModal from './StoryWindowModal';

export default function Layout() {
  const { pathname } = useLocation();
  const [isStoryWindowOpen, setIsStoryWindowOpen] = useState(false);

  // Scroll to top on route change
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  // Scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    // Slight delay so DOM is fully painted
    const timer = setTimeout(() => {
      document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-up'
      ).forEach((el) => observer.observe(el));
    }, 120);

    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [pathname]);

  return (
    <div className="grain-overlay min-h-screen flex flex-col" style={{ background: '#0b1a30' }}>
      <Navbar onOpenStoryWindow={() => setIsStoryWindowOpen(true)} />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <StoryWindowModal
        isOpen={isStoryWindowOpen}
        onClose={() => setIsStoryWindowOpen(false)}
      />
    </div>
  );
}

