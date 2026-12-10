import React from 'react';
import { Link } from 'react-router-dom';
import Page from '../Components/Page';

const Blog = () => (
  <Page
    title="Blog"
    intro={<>No posts yet. In the meantime, <Link to="/projects">see my projects</Link>.</>}
  />
);

export default Blog;
