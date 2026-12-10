import './App.scss';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ParallaxProvider } from 'react-scroll-parallax';
import Cursor from './Components/Cursor';
import Header from './Components/Header';
import Main from './main';
import { usePrefersReducedMotion } from './hooks/useMediaQuery';

function App() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  // Start each page at the top instead of keeping the previous page's scroll position.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <ParallaxProvider isDisabled={reducedMotion}>
        <Helmet defaultTitle="Roan Tanuarta" titleTemplate="%s | Roan Tanuarta">
          <script data-goatcounter="https://tanuarta.goatcounter.com/count"
            async src="//gc.zgo.at/count.js"></script>
        </Helmet>
        <Header />
        <main>
          <Main />
        </main>
        <Cursor />
      </ParallaxProvider>
    </MotionConfig>
  );
}

export default App;
