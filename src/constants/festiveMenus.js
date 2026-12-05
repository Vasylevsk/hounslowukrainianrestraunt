import { ORGANIZATION } from './seo';

export const FESTIVE_PHONE = {
  label: '07853 514567',
  href: `tel:${ORGANIZATION.telephoneAlt}`,
};

export const FESTIVE_ROUTES = {
  en: {
    hub: '/festive',
    preorder: '/festive/pre-order',
    christmasEve: '/festive/christmas-eve',
    kolyada: '/festive/kolyada',
  },
  uk: {
    hub: '/ua',
    preorder: '/ua/zamovlennya',
    christmasEve: '/ua/svyatvechir',
    kolyada: '/ua/kolyada',
  },
};

export const FESTIVE_SECTION_IDS = {
  hub: 'festive-top',
  preorder: 'festive-dishes',
  christmasEve: 'festive-eve',
  kolyada: 'festive-kolyada',
};

export function festivePageFromPath(pathname) {
  const path = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  const map = {
    [FESTIVE_ROUTES.en.hub]: 'hub',
    [FESTIVE_ROUTES.en.preorder]: 'preorder',
    [FESTIVE_ROUTES.en.christmasEve]: 'christmasEve',
    [FESTIVE_ROUTES.en.kolyada]: 'kolyada',
    [FESTIVE_ROUTES.uk.hub]: 'hub',
    [FESTIVE_ROUTES.uk.preorder]: 'preorder',
    [FESTIVE_ROUTES.uk.christmasEve]: 'christmasEve',
    [FESTIVE_ROUTES.uk.kolyada]: 'kolyada',
  };
  return map[path] || 'hub';
}

export function isFestiveUaPath(pathname) {
  return pathname === '/ua' || pathname.startsWith('/ua/');
}

export function isFestiveEnPath(pathname) {
  return pathname === '/festive' || pathname.startsWith('/festive/');
}

export function isFestivePath(pathname) {
  return isFestiveUaPath(pathname) || isFestiveEnPath(pathname);
}

const PREORDER_COLD = {
  en: [
    { name: 'Olivier', detail: '1 kg', price: '£18' },
    { name: 'Shuba with red caviar', detail: '1 kg', price: '£20' },
    { name: 'Melania salad', detail: 'Smoked chicken, prunes, cheese, egg', price: '£26' },
    {
      name: 'Teshchyn yazyk salad',
      detail: 'Beef tongue, peas, pickled cucumber, pickled pepper, red onion. Horseradish mayonnaise',
      price: '£28',
    },
    { name: 'Marinated tongue', detail: '', price: '£35' },
    { name: 'Liver cake', detail: '12 portions', price: '£28' },
    { name: 'Stuffed fish', detail: '1 kg', price: '£45' },
    { name: 'Cheese roll with chicken', detail: '1 kg', price: '£22' },
    { name: 'Chicken roll with apricot', detail: '1 kg', price: '£25' },
    { name: 'Spicy baked ham', detail: 'Carrot and garlic, 1 kg', price: '£20' },
    { name: 'Italian baked pork loin roll', detail: '1 kg', price: '£22' },
    { name: 'Homemade baked sausage', detail: '1 kg', price: '£20' },
    { name: 'Baked bread loaf', detail: '1 kg', price: '£18' },
    { name: 'Blood sausage', detail: '1 kg', price: '£22' },
    { name: 'Kholodets', detail: '0.5 kg', price: '£8.50' },
    { name: 'Korean-style carrots', detail: '1 kg', price: '£8.50' },
    { name: 'Beetroot with horseradish', detail: '1 kg', price: '£12' },
  ],
  uk: [
    { name: 'Олівʼє', detail: '1 кг', price: '£18' },
    { name: 'Шуба з ікрою червоною', detail: '1 кг', price: '£20' },
    { name: 'Салат Меланія', detail: 'Курка копчена, чорнослив, сир, яйце', price: '£26' },
    {
      name: 'Салат Тещин язик',
      detail: 'Язик яловичий, зелений горошок, маринований огірок, маринований перець, синя цибуля. Майонез з хроном',
      price: '£28',
    },
    { name: 'Язик маринований', detail: '', price: '£35' },
    { name: 'Печінковий торт', detail: '12 порцій', price: '£28' },
    { name: 'Риба фарширована', detail: '1 кг', price: '£45' },
    { name: 'Рулет сирний з куркою', detail: '1 кг', price: '£22' },
    { name: 'Рулет з курки з абрикосом', detail: '1 кг', price: '£25' },
    { name: 'Шинка печена пікантна', detail: 'Морква і часник, 1 кг', price: '£20' },
    { name: 'Рулет з полядвиці печений італійський', detail: '1 кг', price: '£22' },
    { name: 'Ковбаса домашня печена', detail: '1 кг', price: '£20' },
    { name: 'Хлібець печений', detail: '1 кг', price: '£18' },
    { name: 'Кровʼяна ковбаса', detail: '1 кг', price: '£22' },
    { name: 'Холодець', detail: '0.5 кг', price: '£8.50' },
    { name: 'Морква по-корейськи', detail: '1 кг', price: '£8.50' },
    { name: 'Буряк з хроном', detail: '1 кг', price: '£12' },
  ],
};

const PREORDER_HOT = {
  en: [
    { name: 'Rabbit in sour cream', detail: '', price: '£40' },
    { name: 'Duck with apples and orange', detail: '', price: '£45' },
    { name: 'BBQ ribs with braised cabbage', detail: '1 kg', price: '£32' },
    { name: 'Tongue with vegetables', detail: '1 kg', price: '£28' },
    { name: 'Chicken rolls in bacon', detail: '1 kg', price: '£26' },
    { name: 'Pork rolls with mushrooms and cheese', detail: '1 kg', price: '£26' },
    { name: 'Holubtsi', detail: '1 kg', price: '£21' },
  ],
  uk: [
    { name: 'Кролик у сметані', detail: '', price: '£40' },
    { name: 'Качка з яблуками та апельсином', detail: '', price: '£45' },
    { name: 'Ребра BBQ з тушкованою капустою', detail: '1 кг', price: '£32' },
    { name: 'Язик з овочами', detail: '1 кг', price: '£28' },
    { name: 'Курячі рулети в беконі', detail: '1 кг', price: '£26' },
    { name: 'Свинячі рулети з грибами та сиром', detail: '1 кг', price: '£26' },
    { name: 'Голубці', detail: '1 кг', price: '£21' },
  ],
};

const CHRISTMAS_EVE_DISHES = {
  en: [
    { name: 'Kutia', detail: '0.5 l' },
    { name: 'Vinaigrette', detail: '0.4 l' },
    { name: 'Herring', detail: '1/2' },
    { name: 'Mushroom broth or borscht with mushroom vushka', detail: '' },
    { name: 'Varenyky with potato and cabbage', detail: '0.5 kg' },
    { name: 'Braised cabbage with beans', detail: '0.4 l' },
    { name: 'Mushroom gravy', detail: '0.2 l' },
    { name: 'Pickled assortment', detail: '0.5 kg' },
    { name: 'Fried fish with vegetables', detail: '6 pieces' },
    { name: 'Potato and buckwheat holubtsi', detail: '6 pcs' },
    { name: 'Pampushky', detail: '4 pcs' },
    { name: 'Uzvar', detail: '1 l' },
  ],
  uk: [
    { name: 'Кутя', detail: '0,5 л' },
    { name: 'Вінегрет', detail: '0,4 л' },
    { name: 'Оселедець', detail: '1/2' },
    { name: 'Грибна юшка або борщ з вушками з грибів', detail: '' },
    { name: 'Вареники з картоплі та з капусти', detail: '0,5 кг' },
    { name: 'Капуста тушена з квасолею', detail: '0,4 л' },
    { name: 'Грибна підлива', detail: '0,2 л' },
    { name: 'Мариноване асорті', detail: '0,5 кг' },
    { name: 'Риба смажена з овочами', detail: '6 шматків' },
    { name: 'Голубці з картоплі та гречки', detail: '6 шт.' },
    { name: 'Пампушки', detail: '4 шт.' },
    { name: 'Узвар', detail: '1 л' },
  ],
};

export const FESTIVE_COPY = {
  en: {
    nav: [
      { id: 'preorder', label: 'Dishes' },
      { id: 'christmasEve', label: 'Christmas Eve' },
      { id: 'kolyada', label: 'Kolyada' },
    ],
    call: 'Call',
    look: 'View',
    menu: 'Menu',
    phoneCta: 'Call',
    back: 'Back',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    navScreen: 'Festive menus',
    contact: {
      kicker: 'Visit us',
      title: 'Find us',
      site: 'Main website',
    },
    hero: {
      kicker: 'Prosperity · Twickenham',
      title: 'Christmas & New Year',
      titleLines: ['Christmas', '& New Year'],
      lead: 'Festive dishes, Christmas Eve on the 24th, Kolyada on the 26th.',
    },
    invites: [
      {
        id: 'preorder',
        date: '25 · 31 Dec · 7 Jan',
        title: 'Festive dishes',
        text: 'Salads, rolls, aspic and hot dishes. Collect from the restaurant.',
        price: 'From £8.50',
      },
      {
        id: 'christmasEve',
        date: '24 December',
        title: 'Christmas Eve',
        text: 'Twelve lenten dishes for two. Takeaway or dinner in the restaurant.',
        price: '£70 / £80',
      },
      {
        id: 'kolyada',
        date: '26 December',
        title: 'Kolyada',
        text: 'Carols with Synevyr in Stodola hall.',
        price: 'From £70',
      },
    ],
    dishes: {
      title: 'Festive dishes',
      date: '25 December · 31 December · 7 January',
      lead: 'Call us with the date and the dishes. Collect from the restaurant.',
      coldTitle: 'Cold',
      hotTitle: 'Hot',
      cold: PREORDER_COLD.en,
      hot: PREORDER_HOT.en,
    },
    eve: {
      title: 'Christmas Eve',
      date: '24 December',
      lead: 'Twelve lenten dishes for two.',
      takeaway: { label: 'Takeaway for two', price: '£70' },
      restaurant: { label: 'In the restaurant', price: '£80' },
      dishes: CHRISTMAS_EVE_DISHES.en,
    },
    kolyada: {
      title: 'Kolyada',
      date: '26 December 2026',
      lead: 'Live carols with Synevyr in Stodola hall.',
      facts: [
        { label: 'Date', value: '26 December 2026' },
        { label: 'Hall', value: 'Stodola' },
        { label: 'Music', value: 'Synevyr' },
        { label: 'From', value: '£70' },
      ],
      tickets: 'Book',
    },
    place: '59 York Street, Twickenham TW1 3LP',
    hours: 'Tue–Fri 12:00–21:00 · Sat–Sun 12:00–22:00 · Monday closed',
    hoursLines: ['Tue–Fri 12:00–21:00', 'Sat–Sun 12:00–22:00', 'Monday closed'],
  },
  uk: {
    nav: [
      { id: 'preorder', label: 'Страви' },
      { id: 'christmasEve', label: 'Святвечір' },
      { id: 'kolyada', label: 'Коляда' },
    ],
    call: 'Замовити',
    look: 'Подивитися',
    menu: 'Меню',
    phoneCta: 'Подзвонити',
    back: 'На головну',
    openMenu: 'Відкрити меню',
    closeMenu: 'Закрити меню',
    navScreen: 'Святкові меню',
    contact: {
      kicker: 'Контакт',
      title: 'Як нас знайти',
      site: 'Основний сайт',
    },
    hero: {
      kicker: 'Prosperity · Twickenham',
      title: 'Різдво і Новий рік',
      titleLines: ['Різдво', 'і Новий рік'],
      lead: 'Святкові страви на стіл, вечеря 24 грудня і коляда 26 грудня.',
    },
    invites: [
      {
        id: 'preorder',
        date: '25 · 31 грудня · 7 січня',
        title: 'Святкові страви',
        text: 'Салати, рулети, холодець і гарячі страви. Забрати в ресторані.',
        price: 'Від £8.50',
      },
      {
        id: 'christmasEve',
        date: '24 грудня',
        title: 'Святвечір',
        text: '12 пісних страв на двох. На виніс або вечеря в залі.',
        price: '£70 / £80',
      },
      {
        id: 'kolyada',
        date: '26 грудня',
        title: 'Коляда',
        text: 'Гурт Synevyr у залі Stodola.',
        price: 'Від £70',
      },
    ],
    dishes: {
      title: 'Святкові страви',
      date: '25 грудня · 31 грудня · 7 січня',
      lead: 'Зателефонуйте, назвіть дату і страви. Забрати можна в ресторані.',
      coldTitle: 'Холодні',
      hotTitle: 'Гарячі',
      cold: PREORDER_COLD.uk,
      hot: PREORDER_HOT.uk,
    },
    eve: {
      title: 'Святвечір',
      date: '24 грудня',
      lead: '12 пісних страв на двох.',
      takeaway: { label: 'На виніс для двох', price: '£70' },
      restaurant: { label: 'У ресторані', price: '£80' },
      dishes: CHRISTMAS_EVE_DISHES.uk,
    },
    kolyada: {
      title: 'Коляда',
      date: '26 грудня 2026',
      lead: 'Жива музика гурту Synevyr у залі Stodola.',
      facts: [
        { label: 'Дата', value: '26 грудня 2026' },
        { label: 'Зал', value: 'Stodola' },
        { label: 'Музика', value: 'Synevyr' },
        { label: 'Від', value: '£70' },
      ],
      tickets: 'Квитки',
    },
    place: '59 York Street, Twickenham TW1 3LP',
    hours: 'Вт–Пт 12:00–21:00 · Сб–Нд 12:00–22:00 · Пн вихідний',
    hoursLines: ['Вт–Пт 12:00–21:00', 'Сб–Нд 12:00–22:00', 'Пн вихідний'],
  },
};
