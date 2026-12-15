export const restaurant = {
  name: "Malab Somali Restaurant",
  shortName: "Malab",
  tagline: "Somali cooking for West Ealing.",
  street: "157 Uxbridge Road",
  area: "West Ealing",
  city: "London",
  postcode: "W13 9AU",
  country: "United Kingdom",
  phoneDisplay: "020 8922 3277",
  phoneTel: "+442089223277",
  lat: 51.511221,
  lng: -0.316454,
  priceRange: "£10–20",
  cuisine: "Somali",
  google: {
    rating: 4.8,
    count: 124,
    label: "Google reviews",
  },
  uberEats: {
    rating: 4.7,
    count: 38,
    href: "https://www.ubereats.com/gb/store/malab-restaurant-157-uxbridge-road/4QyqPalEX02f6lzG9ur_Mw",
  },
  deliveroo: {
    rating: 4.9,
    count: 15,
    href: "https://deliveroo.co.uk/menu/london/ealing/malab-restaurant-157-uxbridge",
  },
  tiktok: "https://www.tiktok.com/@malab_uk",
  fsa: "https://ratings.food.gov.uk/business/1939977",
  maps: "https://www.google.com/maps/search/?api=1&query=Malab+Somali+Restaurant+157+Uxbridge+Road+West+Ealing+W13+9AU",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Malab+Somali+Restaurant+157+Uxbridge+Road+London+W13+9AU",
  hours: {
    opens: "08:00",
    closes: "23:00",
    label: "8:00am – 11:00pm",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  menuAsOf: "15 December 2026",
} as const;

export const mapEmbed = `https://www.openstreetmap.org/export/embed.html?bbox=-0.3280%2C51.5076%2C-0.3048%2C51.5148&layer=mapnik&marker=${restaurant.lat}%2C${restaurant.lng}`;

export function absoluteUrl(site: URL | undefined, path: string): string | undefined {
  if (!site) return undefined;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  const withBase = base && (clean === base || clean.startsWith(`${base}/`)) ? clean : `${base}${clean}`;
  return new URL(withBase, site).href;
}
