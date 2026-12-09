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
  addressPointId: number;
  locationNote: string;
  directoryAddress?: string;
};
export const properties: Property[] = [
  {
    id: "2392",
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
