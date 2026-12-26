export const COMBOS = [
  {
    id: 'double',
    tab: 'Double',
    bgText: 'DOUBLE',
    wall: '#C8232C',
    weight: 1036,
    price: 499,
    title: 'The Double',
    desc: 'Two smashed patties, melted cheddar, a boat of fries and a cold craft cola.',
    img: 'images/burger-hero.png',
  },
  {
    id: 'wheel',
    tab: 'Wheel',
    bgText: 'WHEEL',
    wall: '#1E6B43',
    weight: 1240,
    price: 579,
    title: 'The Wheel',
    desc: 'Wood-fired pepperoni wheel, crispy garlic fries and double cheese dip.',
    img: 'images/pizza-wheel.png',
  },
  {
    id: 'crunch',
    tab: 'Crunch',
    bgText: 'CRUNCH',
    wall: '#E5A000',
    weight: 1180,
    price: 549,
    title: 'The Crunch',
    desc: 'Buttermilk chicken bucket, crispy wings, salted fries and an iced cola.',
    img: 'images/combo-crunch.png',
  },
  {
    id: 'lot',
    tab: 'Lot',
    bgText: 'THE LOT',
    wall: '#1D4E9E',
    weight: 1620,
    price: 749,
    title: 'The Lot',
    desc: 'Double cheeseburger, golden fries, onion rings and craft cola — everything at once.',
    img: 'images/combo-lot.png',
  },
];

export const BURGER_LAYERS = [
  { name: 'Toasted heel', weight: 52, joke: 'Toasted in butter. Holds the whole operation together.' },
  { name: 'Flame-grilled lamb', weight: 112, joke: 'Lacy charred edges, juicy middle.' },
  { name: 'Melted cheddar', weight: 20, joke: 'Melted directly onto the sear.' },
  { name: 'More lamb', weight: 112, joke: 'Because one was never enough.' },
  { name: 'More cheddar', weight: 20, joke: 'At this point, it is structural glue.' },
  { name: 'Pickles', weight: 14, joke: 'The crunch you hear across the table.' },
  { name: 'White onion', weight: 18, joke: 'Crisp, sweet, sharp bite.' },
  { name: 'Tomato', weight: 46, joke: 'Thick cut, lightly salted.' },
  { name: 'Ketchup', weight: 14, joke: 'Classic red tang.' },
  { name: 'Lettuce and mayo', weight: 24, joke: 'Fresh crunch and creamy glaze.' },
  { name: 'Sesame crown', weight: 54, joke: 'Soft, shiny, just seeded enough.' },
];

export const MENU_SPREADS = [
  {
    tab: 'Combos',
    pageNum: 1,
    leftBg: '#8CB6E8',
    leftTitle: 'Combos',
    leftImg: 'images/combo-lot.png',
    tagline: 'Big boxes made for serious hunger.',
    items: [
      { id: 'mc-double', name: 'The Double Combo', weight: 1036, price: 499, desc: 'Two patties, a boat of fries and a cold can.', img: 'images/burger-hero.png' },
      { id: 'mc-wheel', name: 'The Wheel Combo', weight: 1240, price: 579, desc: 'Pepperoni wheel, garlic fries and dip.', img: 'images/pizza-wheel.png' },
      { id: 'mc-crunch', name: 'The Crunch Bucket', weight: 1180, price: 549, desc: 'Fried chicken bucket, fries and iced cola.', img: 'images/combo-crunch.png' },
      { id: 'mc-lot', name: 'The Lot Feast', weight: 1620, price: 749, desc: 'Burger, fries, onion rings and craft cola.', img: 'images/combo-lot.png' },
    ],
  },
  {
    tab: 'Burgers',
    pageNum: 2,
    leftBg: '#EF9A83',
    leftTitle: 'Burgers',
    leftImg: 'images/burger-hero.png',
    tagline: 'Grilled over flame, stacked by hand.',
    items: [
      { id: 'm-double', name: 'Uniq Double', weight: 486, price: 349, desc: 'Two lamb patties, cheddar twice, tomato, onion, pickles.', img: 'images/burger-hero.png' },
      { id: 'm-single', name: 'Uniq Single', weight: 342, price: 269, desc: 'One thick lamb patty, pink onions, shiny brioche.', img: 'images/burger-hero.png' },
      { id: 'm-crunch', name: 'Uniq Crunch', weight: 338, price: 279, desc: 'Crispy chicken, purple slaw, chilli and pickles.', img: 'images/combo-crunch.png' },
      { id: 'm-garden', name: 'Uniq Garden', weight: 264, price: 199, desc: 'Cheddar, tomato, onion, pickles, a lot of lettuce.', img: 'images/burger-hero.png' },
    ],
  },
  {
    tab: 'Pizzas',
    pageNum: 3,
    leftBg: '#7CC49A',
    leftTitle: 'Pizzas',
    leftImg: 'images/pizza-wheel.png',
    tagline: 'Stretched to order, blistered in stone.',
    items: [
      { id: 'mp-hot', name: 'Hot Wheel', weight: 780, price: 599, desc: 'Chicken pepperoni edge to edge, mozzarella, basil.', img: 'images/pizza-wheel.png' },
      { id: 'mp-white', name: 'White Out', weight: 720, price: 549, desc: 'Four-cheese white pie, roasted garlic, basil.', img: 'images/pizza-wheel.png' },
      { id: 'mp-burnt', name: 'Burnt Edge', weight: 810, price: 629, desc: 'Charred sourdough crust, smoky BBQ chicken.', img: 'images/pizza-wheel.png' },
      { id: 'mp-classic', name: 'Classic Margherita', weight: 690, price: 469, desc: 'San Marzano tomato, fresh mozzarella, olive oil.', img: 'images/pizza-wheel.png' },
    ],
  },
  {
    tab: 'Chicken & fries',
    pageNum: 4,
    leftBg: '#F4CE6A',
    leftTitle: 'Chicken\n& fries',
    leftImg: 'images/combo-crunch.png',
    tagline: 'Double-fried until the crunch echoes.',
    items: [
      { id: 'mf-bucket', name: 'Crunch Bucket', weight: 640, price: 399, desc: '8 pieces of buttermilk fried chicken.', img: 'images/combo-crunch.png' },
      { id: 'mf-fries', name: 'Retro Striped Fries', weight: 240, price: 149, desc: 'Skin-on golden fries with sea salt.', img: 'images/fries.png' },
      { id: 'mf-wings', name: '6pc Crispy Wings', weight: 320, price: 269, desc: 'Tossed in smoky honey-chili glaze.', img: 'images/combo-crunch.png' },
      { id: 'mf-rings', name: 'Beer-Battered Rings', weight: 210, price: 169, desc: 'Thick onion rings with smoky ranch.', img: 'images/combo-lot.png' },
    ],
  },
  {
    tab: 'Cold & sweet',
    pageNum: 5,
    leftBg: '#F2B8C6',
    leftTitle: 'Cold &\nsweet',
    leftImg: 'images/combo-lot.png',
    tagline: 'Ice-cold cans and thick malted shakes.',
    items: [
      { id: 'md-cola', name: 'Uniq Craft Cola', weight: 330, price: 89, desc: 'Served ice cold with a slice of lime.', img: 'images/combo-lot.png' },
      { id: 'md-shake', name: 'Salted Caramel Shake', weight: 380, price: 199, desc: 'Thick vanilla bean ice cream & caramel.', img: 'images/combo-crunch.png' },
      { id: 'md-yuzu', name: 'Yuzu Mint Cooler', weight: 330, price: 129, desc: 'Sparkling citrus with crushed mint.', img: 'images/combo-lot.png' },
      { id: 'md-brownie', name: 'Warm Fudge Sundae', weight: 220, price: 179, desc: 'Dark chocolate fudge over vanilla.', img: 'images/fries.png' },
    ],
  },
];

export const RANGE_DATA = {
  burgers: {
    wall: '#C8232C',
    items: [
      { name: 'The Double Smash', weight: 520, price: 349, img: 'images/burger-hero.jpg', featured: true },
      { name: 'Bacon Crown', weight: 560, price: 399, img: 'screenshots/06-burger.jpg' },
      { name: 'Nashville Crunch', weight: 480, price: 359, img: 'images/combo-crunch.jpg' },
      { name: 'Classic Cheeseburger', weight: 380, price: 279, img: 'screenshots/08-range-burgers.jpg' },
      { name: 'The Lot Burger', weight: 650, price: 449, img: 'images/combo-lot.jpg' },
    ],
  },
  fries: {
    wall: '#E5A000',
    items: [
      { name: 'Retro Striped Fries', weight: 240, price: 149, img: 'images/fries.png', featured: true },
      { name: 'Loaded Cheese Boat', weight: 360, price: 229, img: 'screenshots/09-range-fries.jpg' },
      { name: 'Truffle Parm Fries', weight: 260, price: 199, img: 'images/fries.png' },
      { name: 'Cajun Crinkle Cut', weight: 250, price: 169, img: 'images/combo-crunch.jpg' },
      { name: 'Garlic Herb Fries', weight: 240, price: 179, img: 'screenshots/09-range-fries.jpg' },
    ],
  },
  combos: {
    wall: '#1E6B43',
    items: [
      { name: 'The Lot Feast', weight: 1620, price: 749, img: 'images/combo-lot.jpg', featured: true },
      { name: 'Crunch Bucket Combo', weight: 1180, price: 549, img: 'images/combo-crunch.jpg' },
      { name: 'Double Combo', weight: 1036, price: 499, img: 'images/burger-hero.jpg' },
      { name: 'Pizza & Cola Deal', weight: 1110, price: 599, img: 'images/pizza-wheel.png' },
      { name: 'Range Box', weight: 1290, price: 649, img: 'screenshots/10-range-combos.jpg' },
    ],
  },
};

export const SCALE_FOODS = [
  { id: 'burger', name: 'Uniq Double', weight: 486, price: 349, img: 'images/burger-hero.png' },
  { id: 'slice', name: 'Slice', weight: 210, price: 99, img: 'images/pizza-wheel.png' },
  { id: 'fries', name: 'Fries', weight: 220, price: 129, img: 'images/fries.png' },
  { id: 'bucket', name: 'Chicken Bucket', weight: 640, price: 399, img: 'images/combo-crunch.png' },
  { id: 'wings', name: 'Wings', weight: 310, price: 259, img: 'images/combo-crunch.png' },
  { id: 'nuggets', name: 'Nuggets', weight: 260, price: 229, img: 'images/combo-crunch.png' },
  { id: 'cola', name: 'Uniq Cola', weight: 330, price: 69, img: 'images/combo-lot.png' },
  { id: 'dips', name: 'Dips', weight: 120, price: 79, img: 'images/combo-lot.png' },
  { id: 'rings', name: 'Onion Rings', weight: 190, price: 149, img: 'images/combo-lot.png' },
];

export const OFFERS = [
  {
    headline: 'DOUBLE DATE',
    sub: 'Two Double Smash Burgers + Two Fries + Two Craft Colas',
    price: '₹849',
    bg: '#C8232C',
    img: 'images/burger-hero.png',
    item: { name: 'Double Date Offer', weight: 1980, price: 849 },
  },
  {
    headline: 'CRUNCH TIME',
    sub: 'Fried Chicken Bucket + Large Fries + Iced Cola',
    price: '₹499',
    bg: '#E5A000',
    img: 'images/combo-crunch.png',
    item: { name: 'Crunch Time Offer', weight: 1180, price: 499 },
  },
  {
    headline: 'THE LOT NIGHT',
    sub: 'Burger + Fries + Onion Rings + Cola Feast',
    price: '₹699',
    bg: '#1D4E9E',
    img: 'images/combo-lot.png',
    item: { name: 'The Lot Night Offer', weight: 1620, price: 699 },
  },
];

export const BLOCK_SCENES = [
  {
    headline: 'TOO BIG FOR ONE HAND.',
    sub: 'Double smash patties stacked 11 layers high.',
    img: 'images/burger-hero.png',
    item: { name: 'The Double Smash', weight: 520, price: 349 },
  },
  {
    headline: 'CRUNCH HEARD NEXT DOOR.',
    sub: 'Buttermilk fried chicken with golden crinkle fries.',
    img: 'images/combo-crunch.png',
    item: { name: 'The Crunch Combo', weight: 1180, price: 549 },
  },
  {
    headline: 'EVERYTHING ON ONE TRAY.',
    sub: 'Burger, rings, fries, and cold cola.',
    img: 'images/combo-lot.png',
    item: { name: 'The Lot Feast', weight: 1620, price: 749 },
  },
  {
    headline: 'HOT OUT OF THE FRYER.',
    sub: 'Retro striped carton packed with crispy fries.',
    img: 'images/fries.jpg',
    item: { name: 'Retro Striped Fries', weight: 240, price: 149 },
  },
];
