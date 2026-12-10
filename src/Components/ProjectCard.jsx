import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ProjectCard.module.scss';

// A small drawn board for projects without a screenshot. The faded X is the next to go.
const BOARD = ['X', 'O', '', '', 'X', 'O', 'x', '', 'O'];

const BoardArt = () => (
  <div className={styles.boardArt}>
    {BOARD.map((mark, i) => (
      <span
        key={i}
        className={`${styles.cell} ${mark === 'x' ? styles.fading : ''} ${mark === 'O' ? styles.o : ''}`}
      >
        {mark.toUpperCase()}
      </span>
    ))}
  </div>
);

// A rising price line for the stock growth project.
const ChartArt = () => (
  <svg className={styles.chartArt} viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true">
    <path
      className={styles.chartArea}
      d="M0 150 L30 140 L55 146 L80 128 L105 132 L130 110 L150 118 L175 92 L200 98 L225 70 L250 76 L275 40 L300 22 L300 160 L0 160 Z"
    />
    <path
      className={styles.chartLine}
      d="M0 150 L30 140 L55 146 L80 128 L105 132 L130 110 L150 118 L175 92 L200 98 L225 70 L250 76 L275 40 L300 22"
    />
  </svg>
);

// A browser window with a simple page in it, for the website builder.
const SiteArt = () => (
  <div className={styles.siteArt}>
    <div className={styles.siteBar}>
      <span /><span /><span />
      <div className={styles.siteAddress} />
    </div>
    <div className={styles.sitePage}>
      <div className={styles.siteHero} />
      <div className={styles.siteLine} />
      <div className={`${styles.siteLine} ${styles.short}`} />
      <div className={styles.siteTiles}>
        <div /><div /><div />
      </div>
    </div>
  </div>
);

const ART = { board: BoardArt, chart: ChartArt, site: SiteArt };

const ProjectCard = ({ project }) => {
  const { name, description, href, external, image, hoverImage, art } = project;
  const Art = ART[art];

  const content = (
    <>
      <div className={styles.media}>
        {image ? (
          <>
            <img src={image} alt="" className={styles.image} />
            {hoverImage && <img src={hoverImage} alt="" className={styles.hoverImage} />}
          </>
        ) : (
          Art && <Art />
        )}
      </div>
      <div className={styles.text}>
        <span className={styles.name}>{name}</span>
        <span className={styles.description}>{description}</span>
      </div>
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </>
  );

  if (!href) {
    return <div className={styles.card}>{content}</div>;
  }

  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={styles.card}>
      {content}
    </a>
  ) : (
    <Link to={href} className={styles.card}>
      {content}
    </Link>
  );
};

export const ProjectGrid = ({ projects }) => (
  <ul className={styles.grid}>
    {projects.map((project) => (
      <li key={project.name}>
        <ProjectCard project={project} />
      </li>
    ))}
  </ul>
);

export default ProjectCard;
