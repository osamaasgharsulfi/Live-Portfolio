import React, {
  useCallback, useEffect, useMemo, useState, Suspense,
} from 'react';
import { Switch, Route, useLocation } from 'react-router-dom';

import FallbackSpinner from './components/FallbackSpinner';
import NavBarWithRouter from './components/NavBar';
import Home from './components/Home';
import CommandPalette from './components/CommandPalette';
import BackgroundFX from './components/ui/BackgroundFX';
import ScrollProgress from './components/ui/ScrollProgress';
import Footer from './components/ui/Footer';
import endpoints from './constants/endpoints';
import useFetch from './hooks/useFetch';

function MainApp() {
  const data = useFetch(endpoints.routes);
  const location = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  // Create the lazy components once per routes.json, not on every render —
  // otherwise each re-render would remount the current page.
  const routes = useMemo(() => (data?.sections || []).map((route) => ({
    ...route,
    Component: React.lazy(() => import('./components/' + route.component)),
  })), [data]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const waitingForRoutes = !data && location.pathname !== '/';

  return (
    <div className="MainApp">
      <BackgroundFX />
      <ScrollProgress />
      <NavBarWithRouter onOpenPalette={openPalette} />
      <CommandPalette open={paletteOpen} onOpen={openPalette} onClose={closePalette} />

      <main className="main">
        <Suspense fallback={<FallbackSpinner />}>
          {waitingForRoutes ? <FallbackSpinner /> : (
            <div className="page" key={location.pathname}>
              <Switch location={location}>
                <Route exact path="/" render={() => <Home onOpenPalette={openPalette} />} />
                {routes.map(({
                  Component, path, headerTitle, subtitle,
                }) => (
                  <Route
                    key={headerTitle}
                    path={path}
                    render={() => <Component header={headerTitle} subtitle={subtitle} />}
                  />
                ))}
                <Route render={() => <Home onOpenPalette={openPalette} />} />
              </Switch>
            </div>
          )}
        </Suspense>
      </main>

      <Footer onOpenPalette={openPalette} />
    </div>
  );
}

export default MainApp;
