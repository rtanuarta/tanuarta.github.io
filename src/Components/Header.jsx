import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Header.module.scss';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
];

const menuVariants = {
  closed: { opacity: 0, x: '100%', transition: { duration: 0.4, delay: 0.15 } },
  open: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

const linkVariants = {
  closed: { opacity: 0, y: 40, transition: { duration: 0.2 } },
  open: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.2 + i * 0.06, duration: 0.4 } }),
};

const Header = () => {
  const [menuShown, setMenuShown] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();
  const burgerRef = useRef(null);
  const firstLinkRef = useRef(null);
  const openedByKeyboard = useRef(false);

  // Close the menu whenever the page changes, including a click on the current page's link.
  useEffect(() => {
    setMenuShown(false);
  }, [pathname]);

  // While the menu is open: lock page scroll and close it with Escape.
  // Keyboard users also get focus moved into the menu, and back to the button when it closes.
  useEffect(() => {
    if (!menuShown) return undefined;
    const burger = burgerRef.current;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuShown(false);
    };
    window.addEventListener('keydown', onKey);
    const keyboard = openedByKeyboard.current;
    if (keyboard) firstLinkRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      if (keyboard) burger?.focus();
    };
  }, [menuShown]);

  // Hide the header while scrolling down, show it again when scrolling up or near the top.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      setHidden(y > lastY && y > 120);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={[
        styles.header,
        hidden && !menuShown ? styles.hidden : '',
        menuShown ? styles.open : '',
      ].join(' ')}
    >
      <div className={styles.bar}>
        <Link to="/" className={styles.logo}>tanuarta</Link>

        <button
          ref={burgerRef}
          type="button"
          className={styles.burger}
          aria-expanded={menuShown}
          aria-controls="site-menu"
          aria-label={menuShown ? 'Close menu' : 'Open menu'}
          onClick={(e) => {
            // A click from Enter or Space has no mouse clicks counted.
            openedByKeyboard.current = e.detail === 0;
            setMenuShown((shown) => !shown);
          }}
        >
          <span className={styles.line} />
          <span className={styles.line} />
          <span className={styles.line} />
        </button>
      </div>

      <AnimatePresence>
        {menuShown && (
          <motion.nav
            id="site-menu"
            aria-label="Main"
            className={styles.menu}
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <ul className={styles.menuList}>
              {LINKS.map(({ to, label }, i) => (
                <motion.li key={to} custom={i} variants={linkVariants}>
                  <NavLink
                    to={to}
                    end
                    ref={i === 0 ? firstLinkRef : undefined}
                    className={({ isActive }) =>
                      `${styles.menuLink} ${isActive ? styles.current : ''}`
                    }
                    onClick={() => setMenuShown(false)}
                  >
                    {label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
