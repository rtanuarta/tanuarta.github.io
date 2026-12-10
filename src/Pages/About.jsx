import React from 'react';
import { Link } from 'react-router-dom';
import Page from '../Components/Page';

const About = () => (
  <Page
    title="About"
    intro={<>Nothing here yet. In the meantime, <Link to="/projects">see my projects</Link>.</>}
  />
);

export default About;
