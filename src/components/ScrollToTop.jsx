import { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-8 right-8 z-50 w-11 h-11 flex items-center justify-center rounded-full transition-opacity duration-300"
      style={{ background: '#06b6d4', color: '#0a0a0f' }}
      onMouseEnter={e => (e.currentTarget.style.background = '#22d3ee')}
      onMouseLeave={e => (e.currentTarget.style.background = '#06b6d4')}
    >
      <FaArrowUp />
    </button>
  );
}
