import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop Component
 * 
 * This component automatically scrolls the page to the top whenever the route changes.
 * It uses React Router's useLocation hook to detect route changes and the native
 * window.scrollTo method for smooth scrolling.
 * 
 * Features:
 * - Smooth scrolling animation
 * - Works with all navigation methods (links, back/forward, programmatic)
 * - Cross-browser compatible
 * - Lightweight with no external dependencies
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top whenever the pathname changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth' // Provides smooth scrolling animation
    });
  }, [pathname]); // Dependency array ensures this runs on route changes

  // This component doesn't render anything visible
  return null;
};

export default ScrollToTop;