import React, { useEffect, useRef, useState } from 'react';
import useMediaQuery from '../hooks/useMediaQuery';
import styles from './Cursor.module.scss';

const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, label';

// A ring that follows the mouse and shrinks to a dot over links and buttons.
// It moves through a ref, so the rest of the app doesn't re-render on every mouse move.
const Cursor = () => {
  const hasMouse = useMediaQuery('(hover: hover) and (pointer: fine)');
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!hasMouse) return undefined;

    const onMove = (e) => {
      if (ref.current) {
        ref.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);
    };
    const onOver = (e) => setActive(Boolean(e.target.closest?.(INTERACTIVE)));
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [hasMouse]);

  if (!hasMouse) return null;

  return (
    <div ref={ref} className={styles.position} aria-hidden="true">
      <div
        className={[
          styles.ring,
          visible ? styles.visible : '',
          active ? styles.active : '',
        ].join(' ')}
      />
    </div>
  );
};

export default Cursor;
