import React from 'react';
import Marquee from 'react-fast-marquee';
import { useParallax } from 'react-scroll-parallax';
import { ProjectGrid } from '../Components/ProjectCard';
import projects from '../data/projects';
import useMediaQuery, { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import styles from './Home.module.scss';

const ROLES = ['Developer', 'Musician', 'Climber'];

const Home = () => {
  const reducedMotion = usePrefersReducedMotion();
  const narrow = useMediaQuery('(max-width: 600px)');
  // The names start slightly apart and slide out over the first screen of scrolling.
  // The offsets are tied to the scroll position, so they look the same on every load.
  const scroll = { startScroll: 0, endScroll: typeof window === 'undefined' ? 800 : window.innerHeight };
  const { ref: leftRef } = useParallax({ ...scroll, translateX: [narrow ? '-12' : '-25', '-100'] });
  const { ref: rightRef } = useParallax({ ...scroll, translateX: [narrow ? '6' : '15', '65'] });

  return (
    <div className={styles.main}>
      <section className={styles.hero}>
        <h1 className={styles.name}>
          <span ref={leftRef} className={styles.first}>Roan</span>
          <span className="visually-hidden"> </span>

          <Marquee
            className={styles.marquee}
            gradient={false}
            speed={60}
            play={!reducedMotion}
            aria-hidden="true"
          >
            {[...ROLES, ...ROLES].map((role, i) => (
              <span key={i} className={styles.role}>
                {role}
                <span className={styles.dot}>·</span>
              </span>
            ))}
          </Marquee>

          <span ref={rightRef} className={styles.last}>Tanuarta</span>
        </h1>
        <p className="visually-hidden">{ROLES.join(', ')}</p>
      </section>

      <section className={styles.projects} aria-labelledby="projects-heading">
        <h2 id="projects-heading" className={styles.projectsHeading}>Projects</h2>
        <ProjectGrid projects={projects} />
      </section>
    </div>
  );
};

export default Home;
