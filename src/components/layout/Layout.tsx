import { Outlet, useLocation } from 'react-router';
import { useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import SmoothScroll from './SmoothScroll';
import CustomCursor from './CustomCursor';
import ScrollProgress from './ScrollProgress';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const initialPathnameRef = useRef(pathname);
  const hasNavigatedRef = useRef(false);

  // Scroll to top or hash on route change
  useEffect(() => {
    if (pathname !== initialPathnameRef.current) {
      hasNavigatedRef.current = true;
    }

    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!hasNavigatedRef.current) return;

    // Move focus to main heading for accessibility
    const heading = mainRef.current?.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <SmoothScroll />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" ref={mainRef}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
