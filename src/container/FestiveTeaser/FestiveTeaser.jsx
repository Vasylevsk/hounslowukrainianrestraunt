import React from 'react';
import { Link } from 'react-router-dom';

import festiveHero from '../../assets/event/festive-hero-christmas.jpg';
import { images } from '../../constants';
import './FestiveTeaser.css';

const FestiveTeaser = () => (
  <section
    className="app__festive-teaser app__bg app__wrapper section__padding"
    id="festive"
    aria-labelledby="festive-teaser-heading"
  >
    <div className="app__wrapper_info app__festive-teaser_copy">
      <p className="app__festive-teaser_eyebrow">Christmas & New Year</p>
      <h2 id="festive-teaser-heading" className="headtext__cormorant">
        Festive menu
      </h2>
      <img src={images.spoon} alt="" className="spoon__img" aria-hidden />
      <p className="p__opensans app__festive-teaser_text">
        Festive dishes for 25 December, 31 December and 7 January. Christmas Eve on the 24th. Kolyada on the 26th.
      </p>
      <Link to="/festive" className="custom__button app__festive-teaser_btn">
        View dates
      </Link>
    </div>
    <div className="app__wrapper_img app__festive-teaser_media">
      <img src={festiveHero} alt="Christmas at Prosperity" loading="lazy" decoding="async" />
    </div>
  </section>
);

export default FestiveTeaser;
