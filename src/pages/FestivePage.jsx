import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronDown, FiGlobe, FiInstagram, FiMapPin, FiPhone } from 'react-icons/fi';

import festiveDishes from '../assets/event/festive-event-dishes.jpg';
import festiveEve from '../assets/event/festive-event-eve.jpg';
import festiveHero from '../assets/event/festive-hero-christmas.jpg';
import festiveKolyada from '../assets/event/festive-event-kolyada.jpg';
import {
  FESTIVE_COPY,
  FESTIVE_PHONE,
  FESTIVE_ROUTES,
  FESTIVE_SECTION_IDS,
  festivePageFromPath,
} from '../constants/festiveMenus';
import { SOCIAL_LINKS } from '../constants/social';
import './FestivePage.css';

const MAP_APP_URL = 'https://maps.app.goo.gl/6cZKRmVvRjkUgx5v7';
const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1988.4!2d-0.3256238!3d51.448228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760c61a66424ef%3A0xa73496e77faaa7d0!2sProsperity%20Ukrainian%20Cafe%20%26%20Restaurant!5e0!3m2!1suk!2suk!4v1!5m2!1suk!2suk';
const MAIN_SITE_URL = 'https://prosperityua.uk';

const EVENT_IMAGES = {
  preorder: festiveDishes,
  christmasEve: festiveEve,
  kolyada: festiveKolyada,
};

const EVENT_COPY_KEY = {
  preorder: 'dishes',
  christmasEve: 'eve',
  kolyada: 'kolyada',
};

const BAUBLES = [0, 1, 2, 3, 4, 5, 6, 7];
const SNOW = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  kind: i % 11 === 0 ? 'star' : i % 7 === 0 ? 'flake' : 'dot',
  left: `${(i * 19 + 4) % 96}%`,
  delay: `${-((i * 1.31) % 16).toFixed(2)}s`,
  duration: `${8 + (i % 10)}s`,
  size: i % 9 === 0 ? 10 : i % 4 === 0 ? 6 : 2 + (i % 3),
  sway: 10 + (i % 22),
}));
const SPARKS = [
  { top: '16%', left: '10%' },
  { top: '22%', left: '86%' },
  { top: '38%', left: '6%' },
  { top: '42%', left: '92%' },
  { top: '58%', left: '14%' },
  { top: '62%', left: '82%' },
];

const Hang = () => (
  <div className="festive-hang" aria-hidden>
    {BAUBLES.map((i) => (
      <span key={i} className={i % 2 === 0 ? 'is-gold' : 'is-red'} />
    ))}
  </div>
);

const Corners = () => (
  <div className="festive-corners" aria-hidden>
    <span className="is-tl" />
    <span className="is-tr" />
    <span className="is-bl" />
    <span className="is-br" />
  </div>
);

const Snow = ({ className }) => (
  <div className={className ? `festive-snow ${className}` : 'festive-snow'} aria-hidden>
    {SNOW.map((flake) => (
      <i
        key={flake.id}
        className={`is-${flake.kind}`}
        style={{
          left: flake.left,
          width: flake.size,
          height: flake.size,
          animationDelay: flake.delay,
          animationDuration: flake.duration,
          '--sway': `${flake.sway}px`,
        }}
      />
    ))}
  </div>
);

const Sparks = () => (
  <div className="festive-sparks" aria-hidden>
    {SPARKS.map((spark) => (
      <em key={`${spark.top}-${spark.left}`} style={{ top: spark.top, left: spark.left }} />
    ))}
  </div>
);

const StarRule = () => (
  <div className="festive-rule" aria-hidden>
    <span />
    <em>✦</em>
    <span />
  </div>
);

const EventActions = ({ copy, hubTo }) => (
  <div className="festive-actions">
    <a className="custom__button festive-call" href={FESTIVE_PHONE.href}>
      <FiPhone aria-hidden />
      {copy.phoneCta}
    </a>
    <Link className="festive-actions__back" to={hubTo}>
      {copy.back}
    </Link>
  </div>
);

const FestiveDish = ({ name, price, detail }) => (
  <li className="festive-item">
    <div>
      <span>{name}</span>
      {detail ? <em>{detail}</em> : null}
    </div>
    <strong>{price}</strong>
  </li>
);

const ScrollButton = ({ label, targetId }) => {
  const onClick = (event) => {
    event.preventDefault();
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <a className="custom__button festive-call" href={`#${targetId}`} onClick={onClick}>
      {label}
      <FiChevronDown aria-hidden />
    </a>
  );
};

const ContactBlock = ({ copy, locale }) => (
  <section className="ua-contact" id="kontakt">
    <p className="festive-kicker">{copy.contact.kicker}</p>
    <h2 className="ua-contact__title">{copy.contact.title}</h2>
    <div className="ua-contact__map">
      <iframe
        title="Prosperity, 59 York Street, Twickenham"
        src={MAP_EMBED_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
    <div className="ua-contact__links">
      <a href={FESTIVE_PHONE.href}>
        <FiPhone aria-hidden />
        {FESTIVE_PHONE.label}
      </a>
      <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
        <FiInstagram aria-hidden />
        @prosperity_restaurant
      </a>
      {locale === 'uk' ? (
        <a href={MAIN_SITE_URL}>
          <FiGlobe aria-hidden />
          {copy.contact.site}
        </a>
      ) : (
        <Link to="/">
          <FiGlobe aria-hidden />
          {copy.contact.site}
        </Link>
      )}
    </div>
    <p className="ua-contact__meta">
      <a href={MAP_APP_URL} target="_blank" rel="noopener noreferrer">
        {copy.place}
      </a>
      <span>{copy.hours}</span>
    </p>
  </section>
);

const DishesBlock = ({ copy, hubTo }) => (
  <section className="festive-card festive-block" id={FESTIVE_SECTION_IDS.preorder}>
    <Corners />
    <div className="festive-menus">
      <div>
        <h3>{copy.dishes.coldTitle}</h3>
        <ul className="festive-list">
          {copy.dishes.cold.map((item) => (
            <FestiveDish key={item.name} name={item.name} price={item.price} detail={item.detail} />
          ))}
        </ul>
      </div>
      <div>
        <h3>{copy.dishes.hotTitle}</h3>
        <ul className="festive-list">
          {copy.dishes.hot.map((item) => (
            <FestiveDish key={item.name} name={item.name} price={item.price} detail={item.detail} />
          ))}
        </ul>
      </div>
    </div>
    <EventActions copy={copy} hubTo={hubTo} />
  </section>
);

const EveBlock = ({ copy, hubTo }) => (
  <section className="festive-card festive-block" id={FESTIVE_SECTION_IDS.christmasEve}>
    <Corners />
    <div className="festive-prices">
      <div>
        <p>{copy.eve.takeaway.label}</p>
        <strong>{copy.eve.takeaway.price}</strong>
      </div>
      <div>
        <p>{copy.eve.restaurant.label}</p>
        <strong>{copy.eve.restaurant.price}</strong>
      </div>
    </div>
    <ol className="festive-dishes">
      {copy.eve.dishes.map((item) => (
        <li key={item.name}>
          <span>{item.name}</span>
          {item.detail ? <em>{item.detail}</em> : null}
        </li>
      ))}
    </ol>
    <EventActions copy={copy} hubTo={hubTo} />
  </section>
);

const KolyadaBlock = ({ copy, hubTo }) => (
  <section className="festive-card festive-block" id={FESTIVE_SECTION_IDS.kolyada}>
    <Corners />
    <dl className="festive-facts">
      {copy.kolyada.facts.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
    <EventActions copy={copy} hubTo={hubTo} />
  </section>
);

const FestivePage = ({ locale }) => {
  const { pathname } = useLocation();
  const page = festivePageFromPath(pathname);
  const copy = FESTIVE_COPY[locale];
  const routes = FESTIVE_ROUTES[locale];
  const isHub = page === 'hub';
  const eventCopy = isHub ? copy.hero : copy[EVENT_COPY_KEY[page]];

  return (
    <div
      className={`festive-page festive-page--isolated app__bg${isHub ? ' festive-page--hub' : ' festive-page--event'}`}
      lang={locale === 'uk' ? 'uk' : 'en'}
      id={FESTIVE_SECTION_IDS.hub}
    >
      <header className="festive-stage">
        <img className="festive-stage__img" src={isHub ? festiveHero : EVENT_IMAGES[page]} alt="" />
        <div className="festive-stage__overlay" />
        <Hang />
        <Snow />
        <Sparks />
        <div className="festive-stage__content">
          <p className="festive-kicker festive-kicker--light">{isHub ? copy.hero.kicker : eventCopy.date}</p>
          <h1 className={`headtext__cormorant festive-hero__title${eventCopy.titleLines ? ' festive-hero__title--stack' : ''}`}>
            {eventCopy.titleLines
              ? eventCopy.titleLines.map((line) => <span key={line}>{line}</span>)
              : eventCopy.title}
          </h1>
          <StarRule />
          {isHub ? <p className="festive-lead festive-lead--light">{copy.hero.lead}</p> : null}
          {isHub ? (
            <ScrollButton label={copy.look} targetId="festive-events" />
          ) : (
            <ScrollButton label={copy.menu} targetId="festive-menu" />
          )}
        </div>
      </header>

      {isHub ? (
        <div className="festive-page__inner section__padding" id="festive-events">
          <div className="festive-invites">
            {copy.invites.map((item) => (
              <Link key={item.id} to={routes[item.id]} className="festive-invite">
                <span className="festive-invite__media">
                  <img src={EVENT_IMAGES[item.id]} alt="" />
                </span>
                <span className="festive-invite__body">
                  <p className="festive-kicker">{item.date}</p>
                  <h2>{item.title}</h2>
                  <em>{copy.look}</em>
                </span>
              </Link>
            ))}
          </div>
          <ContactBlock copy={copy} locale={locale} />
        </div>
      ) : (
        <div className="festive-page__inner section__padding" id="festive-menu">
          {page === 'preorder' ? <DishesBlock copy={copy} hubTo={routes.hub} /> : null}
          {page === 'christmasEve' ? <EveBlock copy={copy} hubTo={routes.hub} /> : null}
          {page === 'kolyada' ? <KolyadaBlock copy={copy} hubTo={routes.hub} /> : null}
        </div>
      )}
    </div>
  );
};

export const EnglishFestivePage = () => <FestivePage locale="en" />;
export const UkrainianFestivePage = () => <FestivePage locale="uk" />;

export const FestiveNavbar = ({ locale }) => {
  const { pathname } = useLocation();
  const copy = FESTIVE_COPY[locale];
  const routes = FESTIVE_ROUTES[locale];
  const current = festivePageFromPath(pathname);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`ua-nav${open ? ' is-open' : ''}`}>
      <div className="ua-nav__bar">
        <Link to={routes.hub} className="ua-nav__brand" onClick={() => setOpen(false)}>
          PROSPERITY
        </Link>
        <ul className="ua-nav__links">
          {copy.nav.map((item) => (
            <li key={item.id}>
              <Link to={routes[item.id]} className={current === item.id ? 'is-active' : undefined}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <a className="ua-nav__call" href={FESTIVE_PHONE.href}>
          {FESTIVE_PHONE.label}
        </a>
        <button
          type="button"
          className="ua-nav__toggle"
          aria-expanded={open}
          aria-controls="ua-menu"
          aria-label={open ? copy.closeMenu : copy.openMenu}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="ua-nav__screen" id="ua-menu" aria-hidden={!open}>
        <Snow className="festive-snow--menu" />
        <nav className="ua-nav__screen-nav" aria-label={copy.navScreen}>
          <p className="ua-nav__screen-kicker">{copy.navScreen}</p>
          {copy.nav.map((item) => (
            <Link
              key={item.id}
              to={routes[item.id]}
              className={current === item.id ? 'is-active' : undefined}
              tabIndex={open ? undefined : -1}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ua-nav__screen-meta">
          <a href={FESTIVE_PHONE.href} tabIndex={open ? undefined : -1}>
            <FiPhone aria-hidden />
            {FESTIVE_PHONE.label}
          </a>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? undefined : -1}
          >
            <FiInstagram aria-hidden />
            @prosperity_restaurant
          </a>
          <a
            href={MAP_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? undefined : -1}
          >
            <FiMapPin aria-hidden />
            {copy.place}
          </a>
          <p>
            {copy.hoursLines.map((line, index) => (
              <React.Fragment key={line}>
                {index ? <br /> : null}
                {line}
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </header>
  );
};

export const FestiveFooter = ({ locale }) => {
  const copy = FESTIVE_COPY[locale];
  return (
    <footer className="ua-foot">
      <a href={FESTIVE_PHONE.href}>{FESTIVE_PHONE.label}</a>
      <span> · </span>
      <a href={MAP_APP_URL} target="_blank" rel="noopener noreferrer">
        {copy.place}
      </a>
      <p>{copy.hours}</p>
    </footer>
  );
};

export const UaNavbar = () => <FestiveNavbar locale="uk" />;
export const UaFooter = () => <FestiveFooter locale="uk" />;

export default FestivePage;
