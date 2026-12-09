// CHA property names matched to City of Cambridge GIS building address points, Dec 9, 2026.
// Source: https://gis.cambridgema.gov/arcgis/rest/services/AddressDashboard/MapServer/0
// addressPointId preserves the city record; building suffix limitations are explicit.
export type Property = {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  source: string;
  photo: string;
  photoSource: string;
  addressPointId: number;
  locationNote: string;
  directoryAddress?: string;
};
export const properties: Property[] = [
  {
    id: "2392",
    photo: "/CHAdashboard/properties/2392.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2020/06/Jackson_Gardens.jpg",
    name: "Jackson Gardens",
    address: "259 Harvard Street, Cambridge, MA",
    lat: 42.36846850456745,
    lng: -71.10188960849759,
    source: "https://cambridge-housing.org/locations/jackson-gardens/",
    addressPointId: 31890,
    locationNote:
      "City of Cambridge building address point; not an individual apartment.",
  },
  {
    id: "2490",
    photo: "/CHAdashboard/properties/2490.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2020/06/Putnam_Gardens_.jpg",
    name: "Putnam Gardens",
    address: "64 Magee Street, Cambridge, MA",
    lat: 42.3657634249845,
    lng: -71.11190361230304,
    source: "https://cambridge-housing.org/locations/putnam-gardens/",
    addressPointId: 23886,
    locationNote:
      "City of Cambridge building address point; not an individual apartment.",
  },
  {
    id: "2443",
    photo: "/CHAdashboard/properties/2443.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2020/06/Lincoln_Way.jpg",
    name: "Lincoln Way",
    address: "44 Lincoln Way, Cambridge, MA",
    lat: 42.388171349564374,
    lng: -71.12871790700525,
    source: "https://cambridge-housing.org/locations/lincoln-way/",
    directoryAddress: "44A Lincoln Way, Cambridge, MA",
    addressPointId: 23507,
    locationNote:
      "CHA lists a building suffix; the city maps the base building address only.",
  },
  {
    id: "2501",
    photo: "/CHAdashboard/properties/2501.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2020/05/Screen-Shot-2023-02-27-at-10.46.16-AM.png",
    name: "Woodrow Wilson Court",
    address: "9 Woodrow Wilson Ct, Cambridge, MA",
    lat: 42.361112902547944,
    lng: -71.10922656057896,
    source: "https://cambridge-housing.org/locations/woodrow-wilson-court/",
    addressPointId: 23717,
    locationNote:
      "City of Cambridge building address point; not an individual apartment.",
  },
  {
    id: "2495",
    photo: "/CHAdashboard/properties/2495.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2024/04/Family-Housing-Program-2024.pdf#page=15",
    name: "Roosevelt Towers Low Rise",
    address: "14 Roosevelt Towers, Cambridge, MA",
    lat: 42.37391250123614,
    lng: -71.09221444238015,
    source:
      "https://cambridge-housing.org/locations/roosevelt-towers-low-rise/",
    addressPointId: 24239,
    locationNote:
      "City of Cambridge building address point; not an individual apartment.",
  },
  {
    id: "2445",
    photo: "/CHAdashboard/properties/2445.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2020/06/Newtowne_Court.jpg",
    name: "Newtowne Court",
    address: "131 Washington St, Cambridge, MA",
    lat: 42.36466351476768,
    lng: -71.09456691316285,
    source: "https://cambridge-housing.org/locations/newtowne-court/",
    addressPointId: 26388,
    locationNote:
      "City of Cambridge building address point; not an individual apartment.",
  },
  {
    id: "2428",
    photo: "/CHAdashboard/properties/2428.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2020/05/Screen-Shot-2023-02-27-at-10.44.10-AM.png",
    name: "Millers River Apartments",
    address: "15 Lambert St., Cambridge, MA",
    lat: 42.37273278635462,
    lng: -71.08688835254934,
    source: "https://cambridge-housing.org/locations/millers-river-apartments/",
    addressPointId: 23456,
    locationNote:
      "City of Cambridge building address point; not an individual apartment.",
  },
  {
    id: "2418",
    photo: "/CHAdashboard/properties/2418.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2020/05/Screen-Shot-2023-07-17-at-4.26.41-PM.png",
    name: "Frank J. Manning Apartments",
    address: "237 Franklin Street, Cambridge, MA",
    lat: 42.36408250531569,
    lng: -71.10419709436356,
    source:
      "https://cambridge-housing.org/locations/frank-j-manning-apartments/",
    addressPointId: 13502,
    locationNote:
      "City of Cambridge building address point; not an individual apartment.",
  },
  {
    id: "2416",
    photo: "/CHAdashboard/properties/2416.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2020/05/Screen-Shot-2023-02-27-at-10.43.36-AM.png",
    name: "Daniel F. Burns Apartments",
    address: "30 Churchill Avenue, Cambridge, MA",
    lat: 42.40037333179536,
    lng: -71.13227867064614,
    source:
      "https://cambridge-housing.org/locations/daniel-f-burns-apartments/",
    addressPointId: 23205,
    locationNote:
      "City of Cambridge building address point; not an individual apartment.",
  },
  {
    id: "2436",
    photo: "/CHAdashboard/properties/2436.jpg",
    photoSource:
      "https://cambridge-housing.org/wp-content/uploads/2024/02/IMG_0539.jpg",
    name: "Jefferson Park State",
    address: "266 Rindge Ave, Cambridge, MA",
    lat: 42.39352026873684,
    lng: -71.13492562268983,
    source: "https://cambridge-housing.org/locations/jefferson-park/",
    directoryAddress: "266 B Rindge Avenue, Cambridge, MA",
    addressPointId: 26234,
    locationNote:
      "CHA lists a building suffix; the city maps the base building address only.",
  },
];
