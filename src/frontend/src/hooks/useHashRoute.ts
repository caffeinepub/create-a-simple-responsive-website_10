import { useEffect, useState } from 'react';

export type Route = 'landing' | 'checkout';

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => {
    const hash = window.location.hash.slice(1);
    return hash === 'checkout' ? 'checkout' : 'landing';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      setRoute(hash === 'checkout' ? 'checkout' : 'landing');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (newRoute: Route) => {
    if (newRoute === 'landing') {
      window.location.hash = '';
    } else {
      window.location.hash = newRoute;
    }
  };

  return { route, navigate };
}
