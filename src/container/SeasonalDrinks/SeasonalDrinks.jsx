import React from 'react';
import { Link } from 'react-router-dom';

import beer from '../../assets/drinks/lvivske-rizdviane.jpg';
import mulled from '../../assets/drinks/mulled-wine.jpg';
import './SeasonalDrinks.css';

const ITEMS = [
  {
    name: 'Lvivske Rizdviane',
    detail: 'Limited Christmas beer',
    price: '£6',
    image: beer,
    alt: 'Bottle of Lvivske Rizdviane Christmas beer',
  },
  {
    name: 'Mulled wine',
    detail: 'Hot spiced wine',
    price: '£5',
    image: mulled,
    alt: 'Glass of mulled wine with orange and spices',
  },
];

const SeasonalDrinks = () => (
  <section
    className="app__seasonal app__bg section__padding"
    id="seasonal-drinks"
    aria-labelledby="seasonal-drinks-heading"
  >
    <p className="app__seasonal-eyebrow">New this Christmas</p>
    <h2 id="seasonal-drinks-heading" className="headtext__cormorant">
      Seasonal drinks
    </h2>
    <p className="app__seasonal-lead">
      A limited Lvivske Christmas brew and a glass of mulled wine from the bar.
    </p>

    <div className="app__seasonal-grid">
      {ITEMS.map((item) => (
        <Link key={item.name} to="/menu#menu-bar" className="app__seasonal-card">
          <span className="app__seasonal-card__media">
            <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
          </span>
          <span className="app__seasonal-card__body">
            <em>New</em>
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
            <strong>{item.price}</strong>
          </span>
        </Link>
      ))}
    </div>
  </section>
);

export default SeasonalDrinks;
