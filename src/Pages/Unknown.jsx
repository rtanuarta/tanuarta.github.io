import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Page from '../Components/Page';

const Unknown = () => {
  const { pathname } = useLocation();
  return (
    <Page
      title="Page not found"
      heading="404"
      intro={<>There's no page at <code>{pathname}</code>. <Link to="/">Go to the home page</Link>.</>}
    />
  );
};

export default Unknown;
