import React from 'react';
import Page from '../Components/Page';
import { ProjectGrid } from '../Components/ProjectCard';
import projects from '../data/projects';

const Projects = () => (
  <Page title="Projects" intro="Things I've built.">
    <ProjectGrid projects={projects} />
  </Page>
);

export default Projects;
