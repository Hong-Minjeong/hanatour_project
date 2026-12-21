import { useEffect, useState } from 'react';

const getViewportType = () => {
  if (typeof window === 'undefined') return 'pc';
  if (window.matchMedia('(max-width: 767px)').matches) return 'mobile';
  if (window.matchMedia('(min-width: 768px) and (max-width: 1024px)').matches) return 'tablet';
  return 'pc';
};

/** Returns current responsive breakpoint ('pc' | 'tablet' | 'mobile'). */
export default function useViewportType() {
  const [viewportType, setViewportType] = useState(getViewportType);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const tabletQuery = window.matchMedia('(min-width: 768px) and (max-width: 1024px)');
    const handleChange = () => setViewportType(getViewportType());

    handleChange();
    mobileQuery.addEventListener('change', handleChange);
    tabletQuery.addEventListener('change', handleChange);

    return () => {
      mobileQuery.removeEventListener('change', handleChange);
      tabletQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return viewportType;
}
