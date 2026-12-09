export type City = {
  slug: string;
  name: string;
  state: string;
  country: "AU" | "BR";
  region: string;
  neighbors: string[];
};

export const CITIES: City[] = [
  // Australia — primary focus
  {
    slug: "sydney",
    name: "Sydney",
    state: "NSW",
    country: "AU",
    region: "New South Wales",
    neighbors: ["newcastle", "wollongong", "central-coast"],
  },
  {
    slug: "melbourne",
    name: "Melbourne",
    state: "VIC",
    country: "AU",
    region: "Victoria",
    neighbors: ["geelong", "ballarat", "bendigo"],
  },
  {
    slug: "brisbane",
    name: "Brisbane",
    state: "QLD",
    country: "AU",
    region: "Queensland",
    neighbors: ["gold-coast", "sunshine-coast", "ipswich"],
  },
  {
    slug: "perth",
    name: "Perth",
    state: "WA",
    country: "AU",
    region: "Western Australia",
    neighbors: ["fremantle", "mandurah", "joondalup"],
  },
  {
    slug: "adelaide",
    name: "Adelaide",
    state: "SA",
    country: "AU",
    region: "South Australia",
    neighbors: [],
  },
  {
    slug: "gold-coast",
    name: "Gold Coast",
    state: "QLD",
    country: "AU",
    region: "Queensland",
    neighbors: ["brisbane", "sunshine-coast"],
  },
  {
    slug: "newcastle",
    name: "Newcastle",
    state: "NSW",
    country: "AU",
    region: "New South Wales",
    neighbors: ["sydney", "central-coast"],
  },
  {
    slug: "central-coast",
    name: "Central Coast",
    state: "NSW",
    country: "AU",
    region: "New South Wales",
    neighbors: ["sydney", "newcastle"],
  },
  {
    slug: "wollongong",
    name: "Wollongong",
    state: "NSW",
    country: "AU",
    region: "New South Wales",
    neighbors: ["sydney"],
  },
  {
    slug: "geelong",
    name: "Geelong",
    state: "VIC",
    country: "AU",
    region: "Victoria",
    neighbors: ["melbourne", "ballarat"],
  },
];

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}

export function getNeighborCities(city: City): City[] {
  return city.neighbors
    .map((slug) => CITIES.find((c) => c.slug === slug))
    .filter((c): c is City => c !== undefined);
}
