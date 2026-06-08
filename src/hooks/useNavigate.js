import { useCallback } from 'react';

export function useNavigate() {
  const navigate = useCallback((page) => {
    window.location.hash = page;
    window.scrollTo(0, 0);
  }, []);

  return navigate;
}