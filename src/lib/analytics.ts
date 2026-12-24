// Google Analytics 4 utilities for VLab

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}

/**
 * Initialize Google Analytics if measurement ID is provided
 */
export const initializeAnalytics = (): void => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  if (!measurementId || typeof window === "undefined") {
    return;
  }

  // Load GA script
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  // Initialize GA
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
    respect_dnt: true,
  });
};

/**
 * Check if Google Analytics is loaded and enabled
 */
const isAnalyticsEnabled = (): boolean => {
  return !!(
    import.meta.env.VITE_GA_MEASUREMENT_ID &&
    typeof window !== "undefined" &&
    window.gtag
  );
};

/**
 * Track page views (automatically called by React Router)
 */
export const trackPageView = (path: string, title?: string): void => {
  if (!isAnalyticsEnabled()) return;

  window.gtag("config", import.meta.env.VITE_GA_MEASUREMENT_ID, {
    page_path: path,
    page_title: title || document.title,
  });
};
