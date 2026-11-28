import { useEffect, useState } from 'react';
import anchorLogo from '@/content/images/anchor_logo.webp';

export default function FloatingAnchorLogo() {
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let resetTimer: number | undefined;

    const handleScroll = () => {
      setIsScrolling(true);
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => setIsScrolling(false), 220);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(resetTimer);
    };
  }, []);

  return (
    <div
      className={`anchor-stage${isScrolling ? ' is-scrolling' : ''}`}
      role="img"
      aria-label="Anchor of Christ Ministries logo, featuring a golden anchor and boat"
    >
      <div className="anchor-water" aria-hidden="true">
        <span className="anchor-water-ring anchor-water-ring--back" />
        <span className="anchor-water-ring anchor-water-ring--front" />
        <span className="anchor-water-glint" />
      </div>
      <img className="anchor-logo" src={anchorLogo} alt="" draggable={false} />
    </div>
  );
}
