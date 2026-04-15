import { useEffect } from 'react';
import { useLocation } from 'wouter';

export default function Home() {
  const [, navigate] = useLocation();

  useEffect(() => {
    // Redirect to club login
    navigate('/club/login');
  }, [navigate]);

  return null;
}
