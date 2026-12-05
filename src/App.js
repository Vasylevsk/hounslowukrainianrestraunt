import React from 'react';
import { BrowserRouter as Router, Redirect, Route, Switch, useLocation } from 'react-router-dom';

import { Footer } from './container';
import { Navbar, ScrollToTop, SEO, CookieConsent, SetLunchPopup, MatchDayPopup, FestiveTicker } from './components';
import { SiteContentProvider } from './context/SiteContentContext';
import { isFestivePath, isFestiveUaPath } from './constants/festiveMenus';
import Home from './pages/Home';
import BookingPage from './pages/BookingPage';
import BookingStatusPage from './pages/BookingStatusPage';
import BanquetPage from './pages/BanquetPage';
import MenuPage from './pages/MenuPage';
import BreakfastPage from './pages/BreakfastPage';
import AdminPage from './pages/AdminPage';
import HumanitarianPage from './pages/HumanitarianPage';
import LegalPage from './pages/LegalPage';
import {
  EnglishFestivePage,
  UkrainianFestivePage,
  FestiveNavbar,
  FestiveFooter,
} from './pages/FestivePage';
import './App.css';

const PublicPopups = () => {
  const { pathname } = useLocation();
  const hidePopups = isFestivePath(pathname);
  return (
    <>
      {hidePopups ? null : <CookieConsent />}
      {hidePopups ? null : <MatchDayPopup />}
      {hidePopups ? null : <SetLunchPopup />}
    </>
  );
};

const AppLayout = () => {
  const { pathname } = useLocation();
  const festive = isFestivePath(pathname);
  const festiveLocale = isFestiveUaPath(pathname) ? 'uk' : 'en';
  const isFestiveHub =
    pathname === '/ua' || pathname === '/ua/' || pathname === '/festive' || pathname === '/festive/';
  const hideEnglishChrome = pathname === '/admin' || festive;

  return (
    <div>
      <SEO />
      {festive ? (
        <FestiveNavbar locale={festiveLocale} />
      ) : pathname === '/admin' ? null : pathname === '/' ? (
        <div className="site-top">
          <FestiveTicker />
          <Navbar />
        </div>
      ) : (
        <Navbar />
      )}
      <Switch>
        <Route exact path="/festive" component={EnglishFestivePage} />
        <Route exact path="/festive/pre-order" component={EnglishFestivePage} />
        <Route exact path="/festive/christmas-eve" component={EnglishFestivePage} />
        <Route exact path="/festive/kolyada" component={EnglishFestivePage} />
        <Route exact path="/ua" component={UkrainianFestivePage} />
        <Route exact path="/ua/zamovlennya" component={UkrainianFestivePage} />
        <Route exact path="/ua/svyatvechir" component={UkrainianFestivePage} />
        <Route exact path="/ua/kolyada" component={UkrainianFestivePage} />
        <Route exact path="/" component={Home} />
        <Route path="/booking/status/:id" component={BookingStatusPage} />
        <Route path="/booking" component={BookingPage} />
        <Route path="/banquet" component={BanquetPage} />
        <Route path="/menu" component={MenuPage} />
        <Route path="/drinks">
          <Redirect to="/menu#menu-bar" />
        </Route>
        <Route path="/breakfast" component={BreakfastPage} />
        <Route path="/humanitarian-aid" component={HumanitarianPage} />
        <Route path="/privacy-policy" component={LegalPage} />
        <Route path="/cookie-policy" component={LegalPage} />
        <Route path="/terms-of-use" component={LegalPage} />
        <Route path="/admin" component={AdminPage} />
      </Switch>
      {festive ? (isFestiveHub ? null : <FestiveFooter locale={festiveLocale} />) : hideEnglishChrome ? null : <Footer />}
    </div>
  );
};

const App = () => (
  <SiteContentProvider>
    <Router>
      <ScrollToTop />
      <PublicPopups />
      <AppLayout />
    </Router>
  </SiteContentProvider>
);

export default App;
