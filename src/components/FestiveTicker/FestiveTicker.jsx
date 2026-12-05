import React from 'react';
import { Link } from 'react-router-dom';

import './FestiveTicker.css';

const TICKER_ITEMS = [
  'Christmas & New Year at Prosperity',
  'Festive dishes · 25 Dec · 31 Dec · 7 Jan',
  'Christmas Eve supper · 24 December',
  'Kolyada with Synevyr · 26 December',
  'Twickenham TW1 3LP · 07853 514567',
];

const Track = () => (
  <span className="festive-ticker__track">
    {TICKER_ITEMS.map((item) => (
      <span key={item} className="festive-ticker__item">
        <em>✦</em>
        {item}
      </span>
    ))}
  </span>
);

const FestiveTicker = () => (
  <div className="festive-ticker">
    <Link to="/festive" className="festive-ticker__link" aria-label="Open festive menus">
      <span className="festive-ticker__shift">
        <Track />
        <Track />
      </span>
    </Link>
  </div>
);

export default FestiveTicker;
