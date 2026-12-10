import React from 'react';
import { Helmet } from 'react-helmet';
import styles from './Page.module.scss';

// Shared frame for the inner pages: browser tab title, big heading, content.
const Page = ({ title, heading = title, intro, children }) => (
  <div className={styles.page}>
    <Helmet title={title} />
    <h1 className={styles.heading}>{heading}</h1>
    {intro && <p className={styles.intro}>{intro}</p>}
    {children}
  </div>
);

export default Page;
