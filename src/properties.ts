// Names, addresses and directory map coordinates from CHA's official housing directory.
// Retrieved December 9, 2026. Directory points represent sites, not individual units.
export type Property = {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  source: string;
};
export const properties: Property[] = [
  {
    id: "2392",
    name: "Jackson Gardens",
    address: "259 Harvard Street, Cambridge, MA",
    lat: 42.368588,
    lng: -71.102006,
    source: "https://cambridge-housing.org/locations/jackson-gardens/",
  },
  {
    id: "2490",
    name: "Putnam Gardens",
    address: "64 Magee Street, Cambridge, MA",
    lat: 42.36579,
    lng: -71.111988,
    source: "https://cambridge-housing.org/locations/putnam-gardens/",
  },
  {
    id: "2443",
    name: "Lincoln Way",
    address: "44A Lincoln Way, Cambridge, MA",
    lat: 42.387975,
    lng: -71.129128,
    source: "https://cambridge-housing.org/locations/lincoln-way/",
  },
  {
    id: "2501",
    name: "Woodrow Wilson Court",
    address: "9 Woodrow Wilson Ct, Cambridge, MA",
    lat: 42.361077,
    lng: -71.109224,
    source: "https://cambridge-housing.org/locations/woodrow-wilson-court/",
  },
  {
    id: "2495",
    name: "Roosevelt Towers Low Rise",
    address: "14 Roosevelt Towers, Cambridge, MA",
    lat: 42.373902,
    lng: -71.092232,
    source:
      "https://cambridge-housing.org/locations/roosevelt-towers-low-rise/",
  },
  {
    id: "2445",
    name: "Newtowne Court",
    address: "131 Washington St, Cambridge, MA",
    lat: 42.364763,
    lng: -71.09453,
    source: "https://cambridge-housing.org/locations/newtowne-court/",
  },
  {
    id: "2428",
    name: "Millers River Apartments",
    address: "15 Lambert St., Cambridge, MA",
    lat: 42.372735,
    lng: -71.08715,
    source: "https://cambridge-housing.org/locations/millers-river-apartments/",
  },
  {
    id: "2418",
    name: "Frank J. Manning Apartments",
    address: "237 Franklin Street, Cambridge, MA",
    lat: 42.364175,
    lng: -71.103693,
    source:
      "https://cambridge-housing.org/locations/frank-j-manning-apartments/",
  },
  {
    id: "2416",
    name: "Daniel F. Burns Apartments",
    address: "30 Churchill Avenue, Cambridge, MA",
    lat: 42.400587,
    lng: -71.131715,
    source:
      "https://cambridge-housing.org/locations/daniel-f-burns-apartments/",
  },
  {
    id: "2436",
    name: "Jefferson Park State",
    address: "266 B Rindge Avenue, Cambridge, MA",
    lat: 42.393095,
    lng: -71.136245,
    source: "https://cambridge-housing.org/locations/jefferson-park/",
  },
];
