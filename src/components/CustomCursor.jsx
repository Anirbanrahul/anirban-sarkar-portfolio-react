import { useState, useEffect, useRef } from 'react';
import './CustomCursor.css';

const CustomCursor = ({ variant = 'base' }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const primaryRef = useRef(null);
  const followerRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const follower = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    let rafId;

    const animate = () => {
      follower.current.x += (mouse.current.x - follower.current.x) * 0.16;
      follower.current.y += (mouse.current.y - follower.current.y) * 0.16;

      if (primaryRef.current) {
        primaryRef.current.style.left = `${mouse.current.x}px`;
        primaryRef.current.style.top = `${mouse.current.y}px`;
      }
      if (followerRef.current) {
        followerRef.current.style.left = `${follower.current.x}px`;
        followerRef.current.style.top = `${follower.current.y}px`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      setIsVisible(true);
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('skill-tag') ||
        target.classList.contains('contact-card') ||
        target.classList.contains('social-link') ||
        target.classList.contains('nav-link') ||
        target.classList.contains('mobile-toggle')
      ) {
        setIsHovering(true);
      }
    };

    const onMouseOut = () => setIsHovering(false);
    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  const stateClasses = `${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''} ${isVisible ? 'visible' : ''}`;

  return (
    <div className={`cursor-wrap cursor-variant-${variant}`} aria-hidden="true">
      <div ref={primaryRef} className={`cursor-primary ${stateClasses}`} />
      <div ref={followerRef} className={`cursor-follower ${stateClasses}`} />
    </div>
  );
};

export default CustomCursor;
