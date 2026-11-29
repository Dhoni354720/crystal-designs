import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

const ROUTE_TITLES: Record<string, string> = {
  '/': `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
  '/services': `Services & Materials | ${SITE_CONFIG.brandName}`,
  '/projects': `Selected Projects | ${SITE_CONFIG.brandName}`,
  '/estimate': `Cost & BOQ Estimator | ${SITE_CONFIG.brandName}`,
  '/warranty': `Warranty & Aftercare | ${SITE_CONFIG.brandName}`,
  '/contact': `Contact & Studio | ${SITE_CONFIG.brandName}`,
  '/privacy': `Privacy Policy | ${SITE_CONFIG.brandName}`,
  '/terms': `Terms & Warranty Policy | ${SITE_CONFIG.brandName}`,
};

export const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = ROUTE_TITLES[pathname] ?? `${SITE_CONFIG.brandName} — Interior Architecture`;
  }, [pathname]);

  return null;
};
