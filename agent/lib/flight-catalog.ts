export interface RouteBaseline {
  baseUsd: number;
  airlines: { name: string; code: string; hub?: string; direct: boolean; durationMin: number }[];
}

export const AIRLINE_NAMES: Record<string, string> = {
  IB: "Iberia",
  AR: "Aerolineas Argentinas",
  UX: "Air Europa",
  LA: "LATAM",
  AV: "Avianca",
  G3: "GOL",
  FO: "Flybondi",
  AA: "American Airlines",
  UA: "United Airlines",
  DL: "Delta",
  CM: "Copa Airlines",
  AF: "Air France",
  KL: "KLM",
  BA: "British Airways",
  VS: "Virgin Atlantic",
  LH: "Lufthansa",
  LX: "SWISS",
  AZ: "ITA Airways",
  TP: "TAP Air Portugal",
  VY: "Vueling",
  V7: "Volotea",
  FR: "Ryanair",
  QR: "Qatar Airways",
  TK: "Turkish Airlines",
  EK: "Emirates",
  EY: "Etihad Airways",
  NH: "ANA",
  JL: "Japan Airlines",
  AM: "Aeromexico",
  AC: "Air Canada",
  AD: "Azul",
  JA: "JetSMART",
};

const ROUTE_BASELINES: Record<string, RouteBaseline> = {
  "EZE-MAD": {
    baseUsd: 780,
    airlines: [
      { name: "Iberia", code: "IB", direct: true, durationMin: 735 },
      { name: "Aerolineas Argentinas", code: "AR", direct: true, durationMin: 745 },
      { name: "Air Europa", code: "UX", direct: true, durationMin: 750 },
      { name: "LATAM", code: "LA", hub: "GRU", direct: false, durationMin: 910 },
      { name: "Avianca", code: "AV", hub: "BOG", direct: false, durationMin: 985 },
    ],
  },
  "EZE-BCN": {
    baseUsd: 810,
    airlines: [
      { name: "LEVEL", code: "IB", direct: true, durationMin: 775 },
      { name: "Iberia", code: "IB", hub: "MAD", direct: false, durationMin: 890 },
      { name: "LATAM", code: "LA", hub: "GRU", direct: false, durationMin: 935 },
    ],
  },
  "EZE-GIG": {
    baseUsd: 265,
    airlines: [
      { name: "Aerolineas Argentinas", code: "AR", direct: true, durationMin: 185 },
      { name: "GOL", code: "G3", direct: true, durationMin: 190 },
      { name: "Flybondi", code: "FO", direct: true, durationMin: 195 },
      { name: "LATAM", code: "LA", hub: "GRU", direct: false, durationMin: 315 },
    ],
  },
  "EZE-MIA": {
    baseUsd: 690,
    airlines: [
      { name: "American Airlines", code: "AA", direct: true, durationMin: 545 },
      { name: "Aerolineas Argentinas", code: "AR", direct: true, durationMin: 560 },
      { name: "Copa Airlines", code: "CM", hub: "PTY", direct: false, durationMin: 680 },
    ],
  },
  "MAD-NRT": {
    baseUsd: 890,
    airlines: [
      { name: "Iberia", code: "IB", direct: true, durationMin: 845 },
      { name: "Qatar Airways", code: "QR", hub: "DOH", direct: false, durationMin: 1080 },
      { name: "Turkish Airlines", code: "TK", hub: "IST", direct: false, durationMin: 1055 },
      { name: "Emirates", code: "EK", hub: "DXB", direct: false, durationMin: 1120 },
    ],
  },
  "EZE-NRT": {
    baseUsd: 1280,
    airlines: [
      { name: "ANA + United", code: "NH", hub: "IAH", direct: false, durationMin: 1460 },
      { name: "Qatar Airways", code: "QR", hub: "DOH", direct: false, durationMin: 1590 },
      { name: "Turkish Airlines", code: "TK", hub: "IST", direct: false, durationMin: 1540 },
    ],
  },
  "JFK-CDG": {
    baseUsd: 540,
    airlines: [
      { name: "Air France", code: "AF", direct: true, durationMin: 440 },
      { name: "Delta", code: "DL", direct: true, durationMin: 445 },
      { name: "French bee", code: "BF", direct: true, durationMin: 455 },
      { name: "TAP Air Portugal", code: "TP", hub: "LIS", direct: false, durationMin: 590 },
    ],
  },
  "JFK-LHR": {
    baseUsd: 495,
    airlines: [
      { name: "British Airways", code: "BA", direct: true, durationMin: 425 },
      { name: "Virgin Atlantic", code: "VS", direct: true, durationMin: 430 },
      { name: "Norse Atlantic", code: "N0", direct: true, durationMin: 440 },
      { name: "Icelandair", code: "FI", hub: "KEF", direct: false, durationMin: 585 },
    ],
  },
  "MEX-MAD": {
    baseUsd: 720,
    airlines: [
      { name: "Aeromexico", code: "AM", direct: true, durationMin: 640 },
      { name: "Iberia", code: "IB", direct: true, durationMin: 635 },
      { name: "Avianca", code: "AV", hub: "BOG", direct: false, durationMin: 865 },
    ],
  },
};

export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getRouteBaseline(origin: string, destination: string): RouteBaseline {
  const key = `${origin}-${destination}`;
  const reverse = `${destination}-${origin}`;
  if (ROUTE_BASELINES[key]) return ROUTE_BASELINES[key];
  if (ROUTE_BASELINES[reverse]) return ROUTE_BASELINES[reverse];

  const seed = hashSeed(key);
  return {
    baseUsd: 320 + (seed % 640),
    airlines: [
      { name: "SkyLine Direct", code: "SL", direct: true, durationMin: 260 + (seed % 340) },
      { name: "AeroConnect", code: "AC", hub: "PTY", direct: false, durationMin: 420 + (seed % 380) },
      { name: "GlobalJet", code: "GJ", hub: "MAD", direct: false, durationMin: 470 + (seed % 400) },
    ],
  };
}
