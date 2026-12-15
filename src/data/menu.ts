export type MenuItem = {
  name: string;
  description: string;
  price: number;
  popular?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  blurb?: string;
  drinks?: boolean;
  items: MenuItem[];
};

const mains =
  "Every main is served with a choice of rice, pasta, soor, chapati, or mixed vegetables.";

/**
 * Dish names, descriptions and prices are Malab’s Deliveroo menu,
 * read on 15 December 2026. Drink copy is Deliveroo’s own wording.
 * "Chocolate" is spelled "Chocadte" on that listing; the typo is corrected here.
 */
export const menu: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    items: [
      {
        name: "Chicken pineapple salad",
        description: "A refreshing salad combining tender chicken, sweet pineapple, and fresh vegetables.",
        price: 9.5,
      },
      {
        name: "Greek salad",
        description: "A fresh salad featuring crisp vegetables, olives, and tangy cheese.",
        price: 5.99,
      },
      {
        name: "Sambus",
        description: "Meat or fish, three to a portion.",
        price: 5.99,
      },
      {
        name: "Chicken wings",
        description: "Sweet and sour.",
        price: 6.99,
      },
    ],
  },
  {
    id: "chicken",
    name: "Chicken",
    blurb: mains,
    items: [
      {
        name: "Chicken parmesan",
        description: "Breaded chicken breast with Italian herbs and marinara sauce. With cheese or without cheese.",
        price: 15,
      },
      {
        name: "Chicken steak",
        description: "Flat, tender chicken breast marinated with a blend of spices.",
        price: 15,
      },
      {
        name: "Chicken pancake",
        description: "Homemade pancake filled with marinated chicken and melted cheese.",
        price: 15,
      },
      {
        name: "Sweet and sour chicken",
        description: "Tender chicken cubes in a tangy sweet and sour sauce with pineapple, mango chutney, and ginger.",
        price: 15,
      },
    ],
  },
  {
    id: "meat",
    name: "Meat",
    blurb: mains,
    items: [
      {
        name: "Lamb Hanid (lamb shank)",
        description: "Traditional slow-steamed lamb shank cooked with tomatoes and herbs.",
        price: 19,
        popular: true,
      },
      {
        name: "Beef steak",
        description: "Pan-fried marinated beef steak with onions and mixed peppers.",
        price: 17,
      },
      {
        name: "Beef suqaar",
        description: "Cubes of beef sautéed with onions and mixed peppers.",
        price: 17,
        popular: true,
      },
      {
        name: "Caloolay",
        description: "Cooked with onions and mixed peppers.",
        price: 15,
      },
    ],
  },
  {
    id: "fish",
    name: "Fish",
    blurb: mains,
    items: [
      {
        name: "Salmon",
        description: "Listed without a further description.",
        price: 18,
      },
      {
        name: "Pan-fried sea bass",
        description: "Listed without a further description.",
        price: 18,
      },
    ],
  },
  {
    id: "platters",
    name: "Family platters",
    blurb:
      "Deliveroo prints these as served with rice, pasta or “federation”. That last word is copied as listed and may be an entry error. Confirm when you order.",
    items: [
      {
        name: "Platter for 2",
        description:
          "Served with rice, pasta or federation. Includes 1 lamb hanid. Choice of chicken, beef steak, or beef suqaar.",
        price: 34,
      },
      {
        name: "Platter for 3",
        description:
          "Served with rice, pasta or federation. Includes 1 lamb hanid. Choice of any 2 dishes: chicken, beef steak, or beef suqaar.",
        price: 50,
      },
      {
        name: "Platter for 4",
        description:
          "Served with rice, pasta or federation. Includes 2 lamb hanid. Choice of any 2 dishes: chicken, beef steak, or beef suqaar.",
        price: 68,
      },
    ],
  },
  {
    id: "sides",
    name: "Sides",
    items: [
      {
        name: "Rice",
        description: "A staple grain dish that is light, fluffy, and versatile.",
        price: 6,
        popular: true,
      },
      {
        name: "Pasta",
        description: "A versatile dish made from cooked pasta and flavorful sauces or ingredients.",
        price: 6,
      },
      {
        name: "Soor (corn maize)",
        description: "Served with creamy spinach sauce.",
        price: 5,
      },
      {
        name: "Chapati, one piece",
        description: "A soft and simple flatbread traditionally served with a variety of dishes.",
        price: 2.5,
      },
      {
        name: "Chips",
        description: "Crispy sliced potatoes seasoned and fried for a savory snack.",
        price: 3.99,
      },
      {
        name: "Mash potato",
        description: "Smooth and buttery mashed potatoes seasoned for a comforting side dish.",
        price: 3.99,
      },
      {
        name: "Mixed vegetables",
        description: "A wholesome blend of cooked vegetables offering color, texture, and nutrition.",
        price: 3.99,
      },
    ],
  },
  {
    id: "extras",
    name: "Extras",
    items: [
      {
        name: "Lasagna",
        description: "Layers of pasta baked with savory sauce, cheese, and flavorful fillings.",
        price: 12,
      },
      {
        name: "Mac and cheese",
        description: "Comforting pasta coated in a rich and creamy cheese sauce.",
        price: 7,
      },
    ],
  },
  {
    id: "kids",
    name: "Kids",
    blurb: "Each children’s dish is listed as served with fries and a drink.",
    items: [
      { name: "Chicken burger", description: "Served with fries and a drink.", price: 7 },
      { name: "Chicken nuggets", description: "Served with fries and a drink.", price: 7 },
      { name: "Macaroni cheese", description: "Served with fries and a drink.", price: 7 },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      {
        name: "Milk cake",
        description: "A traditional sweet dessert made from milk and flavored with cardamom.",
        price: 5.99,
      },
      {
        name: "Timiir cake",
        description: "A moist date-based cake with natural sweetness and rich flavor.",
        price: 5.99,
        popular: true,
      },
      {
        name: "Tiramisu",
        description: "A classic Italian dessert layered with coffee-soaked biscuits and cream.",
        price: 5.99,
        popular: true,
      },
      {
        name: "Lotus cheesecake",
        description: "A creamy cheesecake infused with the distinctive flavor of lotus biscuits.",
        price: 5.99,
      },
    ],
  },
  {
    id: "hot",
    name: "Hot drinks",
    drinks: true,
    items: [
      {
        name: "Shaah Somali",
        description: "A traditional Somali tea brewed with aromatic spices and milk.",
        price: 1.99,
      },
      {
        name: "Malab special tea",
        description: "A signature tea blend offering a rich, aromatic, and comforting taste.",
        price: 1.99,
      },
      {
        name: "Herbal tea",
        description: "A soothing caffeine-free beverage made from herbs, flowers, or spices.",
        price: 2.99,
      },
      {
        name: "Cappuccino",
        description: "A rich coffee beverage topped with a thick layer of frothy milk foam.",
        price: 2.99,
      },
      {
        name: "Caffe latte",
        description: "A smooth espresso-based coffee drink blended with steamed milk.",
        price: 2.99,
      },
      {
        name: "Chai latte",
        description: "A spiced tea drink combined with steamed milk for a warm, aromatic flavor.",
        price: 2.99,
      },
      {
        name: "Hot chocolate",
        description: "A warm chocolate drink made with cocoa and creamy milk.",
        price: 2.99,
      },
    ],
  },
  {
    id: "shakes",
    name: "Milkshakes",
    drinks: true,
    items: [
      {
        name: "Mango milkshake",
        description: "A tropical fruit with juicy flesh and a naturally sweet flavor.",
        price: 5.99,
      },
      {
        name: "Strawberry milkshake",
        description: "A sweet and juicy berry flavor loved for its fresh fruity taste.",
        price: 5.99,
      },
      {
        name: "Vanilla milkshake",
        description: "A smooth and creamy flavor featuring the sweet essence of vanilla beans.",
        price: 5.99,
      },
      {
        name: "Chocolate milkshake",
        description: "A rich cocoa-based treat with a smooth and indulgent flavor.",
        price: 5.99,
      },
    ],
  },
  {
    id: "smoothies",
    name: "Smoothies",
    drinks: true,
    items: [
      {
        name: "Blueberry smoothie",
        description: "A small, juicy berry with a sweet flavor and subtle tartness.",
        price: 6,
      },
      {
        name: "Strawberry smoothie",
        description: "A sweet and juicy berry flavor loved for its fresh fruity taste.",
        price: 6,
      },
      {
        name: "Passionfruit smoothie",
        description: "A tropical fruit with a fragrant aroma and a sweet-tart taste.",
        price: 6,
      },
      {
        name: "Avocado smoothie",
        description: "A creamy green fruit known for its rich texture and healthy fats.",
        price: 6,
      },
    ],
  },
  {
    id: "mojitos",
    name: "Mojitos",
    drinks: true,
    blurb:
      "Listed on Deliveroo as mojitos. The menu does not say whether they contain alcohol. Ask the restaurant before you order.",
    items: [
      {
        name: "Classic",
        description: "A timeless flavor profile offering familiar and well-balanced taste.",
        price: 5,
      },
      {
        name: "Passion fruit",
        description: "A tropical fruit with a fragrant aroma and a sweet-tart taste.",
        price: 5,
      },
      {
        name: "Strawberry",
        description: "A sweet and juicy berry flavor loved for its fresh fruity taste.",
        price: 5,
      },
      {
        name: "Mango",
        description: "A tropical fruit with juicy flesh and a naturally sweet flavor.",
        price: 5,
      },
      {
        name: "Blue",
        description: "A vibrant berry flavor with a sweet and slightly tangy taste.",
        price: 5,
      },
      {
        name: "Watermelon",
        description: "A juicy fruit with crisp texture and naturally refreshing sweetness.",
        price: 5,
      },
      {
        name: "Pineapple",
        description: "A tropical fruit with juicy golden flesh and a sweet tangy taste.",
        price: 5,
      },
    ],
  },
  {
    id: "juices",
    name: "Juices",
    drinks: true,
    items: [
      { name: "Orange", description: "A juicy citrus fruit with a sweet and refreshing flavor.", price: 5 },
      { name: "Lime", description: "A citrus fruit known for its sharp, tangy flavor and refreshing aroma.", price: 4 },
      { name: "Pineapple", description: "A tropical fruit with juicy golden flesh and a sweet tangy taste.", price: 4 },
      { name: "Apple", description: "A sweet and crunchy fruit with a juicy texture and mild flavor.", price: 4 },
      { name: "Mango", description: "A tropical fruit with juicy flesh and a naturally sweet flavor.", price: 4 },
      { name: "Guava", description: "A tropical fruit with sweet pink flesh and a fragrant aroma.", price: 4 },
    ],
  },
  {
    id: "fresh",
    name: "Fresh juices",
    drinks: true,
    blurb:
      "Deliveroo lists both “Orange (fresh)” and “Orange” in this category, at the same price. Both are shown as printed.",
    items: [
      {
        name: "Orange (fresh)",
        description: "Freshly squeezed orange juice bursting with natural sweetness and citrus flavor.",
        price: 4.99,
      },
      {
        name: "Lime",
        description: "A citrus fruit known for its sharp, tangy flavor and refreshing aroma.",
        price: 4.99,
      },
      { name: "Orange", description: "A juicy citrus fruit with a sweet and refreshing flavor.", price: 4.99 },
      { name: "Apple", description: "A sweet and crunchy fruit with a juicy texture and mild flavor.", price: 4.99 },
      { name: "Mango", description: "A tropical fruit with juicy flesh and a naturally sweet flavor.", price: 4.99 },
      { name: "Guava", description: "A tropical fruit with sweet pink flesh and a fragrant aroma.", price: 4.99 },
    ],
  },
  {
    id: "soft",
    name: "Soft drinks",
    drinks: true,
    items: [
      { name: "Coca-Cola", description: "A world-famous cola soft drink with a sweet caramel flavor and fizz.", price: 2 },
      { name: "Diet Coke", description: "A sugar-free cola beverage delivering classic cola taste with fewer calories.", price: 2 },
      { name: "Zero Coke", description: "A zero-sugar cola beverage delivering full cola flavor without calories.", price: 2 },
      { name: "Fanta", description: "A fruity orange-flavored carbonated soft drink with a bright taste.", price: 2 },
      { name: "7UP", description: "A crisp lemon-lime flavored soft drink with a light and refreshing taste.", price: 2 },
      { name: "Mirinda", description: "A citrus-flavored carbonated soft drink with a bold and refreshing taste.", price: 2.2 },
      { name: "Shani", description: "A berry-flavored soft drink known for its sweet and fruity taste.", price: 2.2 },
      { name: "Water", description: "Pure drinking water offering clean and refreshing hydration.", price: 2 },
      { name: "Sparkle water", description: "Refreshing carbonated water with lively bubbles and a clean finish.", price: 2 },
    ],
  },
];

export const filters = [
  { id: "all", label: "All" },
  { id: "popular", label: "Popular" },
  { id: "starters", label: "Starters" },
  { id: "chicken", label: "Chicken" },
  { id: "meat", label: "Meat" },
  { id: "fish", label: "Fish" },
  { id: "platters", label: "Platters" },
  { id: "sides", label: "Sides" },
  { id: "extras", label: "Extras" },
  { id: "kids", label: "Kids" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
] as const;

export const glossary = [
  {
    term: "Malab",
    note: "The Somali word for honey. It is the restaurant’s name, not a dish.",
  },
  {
    term: "Hanid",
    note: "Also written haneed. Slow-cooked meat. Here it is a lamb shank.",
  },
  {
    term: "Suqaar",
    note: "Pronounced soo-kaar. Small cubes of meat cooked with onion and pepper.",
  },
  {
    term: "Sambus",
    note: "A fried triangular pastry. Malab serves three to a portion, meat or fish.",
  },
  {
    term: "Shaah",
    note: "Somali tea, brewed with spices and milk.",
  },
  {
    term: "Soor",
    note: "Cornmeal. Listed with a creamy spinach sauce.",
  },
  {
    term: "Timiir",
    note: "Dates. Timiir cake is the date cake.",
  },
  {
    term: "Caloolay",
    note: "A Somali name often used for a liver dish. Malab’s listing only says onions and mixed peppers.",
  },
  {
    term: "Chapati",
    note: "A soft flatbread, sold here by the piece.",
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function findDish(
  categoryId: string,
  name: string,
): MenuItem & { category: string; categoryId: string } {
  const category = menu.find((entry) => entry.id === categoryId);
  const item = category?.items.find((entry) => entry.name === name);
  if (!category || !item) {
    throw new Error(`Missing menu item: ${categoryId} / ${name}`);
  }
  return { ...item, category: category.name, categoryId: category.id };
}

export function menuCount(): number {
  return menu.reduce((total, category) => total + category.items.length, 0);
}
