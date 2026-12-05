import React from 'react';
import { Link } from 'react-router-dom';
import { BsArrowLeftShort, BsArrowRightShort, BsCalendarEvent, BsInstagram, BsTicketPerforated } from 'react-icons/bs';

import { SubHeading } from '../../components';
import { EVENT_HIGHLIGHTS, sortEventsByDate } from '../../constants/events';
import { SOCIAL_LINKS } from '../../constants/social';
import './Gallery.css';

const Gallery = () => {
  const scrollRef = React.useRef(null);
  const events = React.useMemo(() => sortEventsByDate(EVENT_HIGHLIGHTS), []);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (!current) return;

    if (direction === 'left') {
      current.scrollLeft -= 300;
    } else {
      current.scrollLeft += 300;
    }
  };

  return (
    <div className="app__gallery" id="events">
      <div className="app__gallery-content">
        <SubHeading title="Events" />
        <p className="p__opensans app__gallery-intro">
          Take a look at our recent celebrations, private parties, and live evenings at Prosperity.
        </p>
        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="custom__button app__gallery-cta app__gallery-cta--desktop"
        >
          See Events
        </a>
      </div>

      <div className="app__gallery-images">
        <div className="app__gallery-images_container" ref={scrollRef}>
          {events.map((event) => {
            const className = `app__gallery-images_card flex__center ${
              event.ended ? 'app__gallery-images_card--ended' : ''
            }`;
            const label = `${event.title}${event.badge ? ` - ${event.badge}` : ''}`;
            const inner = (
              <>
                <img src={event.image} alt={event.alt} />
                {event.badge ? (
                  <span
                    className={`app__gallery-event-badge ${
                      event.ended ? 'app__gallery-event-badge--ended' : 'app__gallery-event-badge--active'
                    }`}
                  >
                    {event.badge}
                  </span>
                ) : null}
                <span className="app__gallery-event-caption">
                  <span className="app__gallery-event-caption-title">{event.title}</span>
                  {event.subtitle ? (
                    <span className="app__gallery-event-caption-sub">{event.subtitle}</span>
                  ) : null}
                </span>
                {event.linkType === 'tickets' ? (
                  <BsTicketPerforated className="gallery__image-icon" aria-hidden />
                ) : event.linkType === 'internal' ? (
                  <BsCalendarEvent className="gallery__image-icon" aria-hidden />
                ) : (
                  <BsInstagram className="gallery__image-icon" aria-hidden />
                )}
              </>
            );

            if (event.linkType === 'internal') {
              return (
                <Link key={event.id} to={event.href} className={className} aria-label={label}>
                  {inner}
                </Link>
              );
            }

            return (
              <a
                key={event.id}
                href={event.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
                aria-label={label}
              >
                {inner}
              </a>
            );
          })}
        </div>
        <div className="app__gallery-images_arrows">
          <BsArrowLeftShort
            className="gallery__arrow-icon"
            onClick={() => scroll('left')}
            aria-label="Scroll events left"
          />
          <BsArrowRightShort
            className="gallery__arrow-icon"
            onClick={() => scroll('right')}
            aria-label="Scroll events right"
          />
        </div>
      </div>

      <div className="app__gallery-cta-wrap">
        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="custom__button lounge-promo__cta app__gallery-cta app__gallery-cta--mobile"
        >
          See Events
        </a>
      </div>
    </div>
  );
};

export default Gallery;
