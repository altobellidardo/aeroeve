import { AIRLINE_NAMES, getRouteBaseline, hashSeed } from "./flight-catalog";

export interface FlightOffer {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stops: number;
  layoverAirport?: string;
  basePriceUsd: number;
  checkedBagFeeUsd: number;
  totalWithBagUsd: number;
  cabin: "ECONOMY" | "PREMIUM_ECONOMY";
  provider: "aviasales-live" | "demo-radar";
  seatsLeft: number;
  bookingUrl?: string;
}

export interface PricePoint {
  date: string;
  priceUsd: number;
}

export interface FlightSearchResult {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  provider: "aviasales-live" | "demo-radar";
  offers: FlightOffer[];
  bestPriceUsd: number;
  averagePriceUsd: number;
  lowestHistoricalUsd: number;
  savingsPercentVsAvg: number;
  dealVerdict: "steal" | "good" | "typical" | "high";
  recommendation: "buy_now" | "watch_closely" | "wait";
  priceHistory: PricePoint[];
}

interface TravelpayoutsItem {
  origin?: string;
  destination?: string;
  airline?: string;
  flight_number?: string | number;
  price?: number;
  value?: number;
  transfers?: number;
  number_of_changes?: number;
  departure_at?: string;
  depart_date?: string;
  return_at?: string;
  return_date?: string;
  duration?: number;
  duration_to?: number;
  link?: string;
}

function buildPriceHistory(
  baseUsd: number,
  currentBestUsd: number,
  seed: number,
  simulateDrop?: boolean,
): PricePoint[] {
  const points: PricePoint[] = [];
  const now = new Date();
  for (let daysAgo = 13; daysAgo >= 1; daysAgo -= 1) {
    const d = new Date(now.getTime() - daysAgo * 86_400_000);
    const wave = Math.sin((daysAgo + (seed % 7)) * 0.65) * 0.09;
    const drift = ((hashSeed(`${seed}-${daysAgo}`) % 11) - 5) * 0.012;
    const multiplier = 1 + wave + drift + (simulateDrop ? 0.08 : 0);
    points.push({ date: d.toISOString().slice(0, 10), priceUsd: Math.round(baseUsd * multiplier) });
  }
  points.push({ date: now.toISOString().slice(0, 10), priceUsd: currentBestUsd });
  return points;
}

function evaluateDeal(bestPriceUsd: number, averagePriceUsd: number) {
  const savingsPercentVsAvg = Math.round(((averagePriceUsd - bestPriceUsd) / averagePriceUsd) * 100);
  if (savingsPercentVsAvg >= 15) {
    return { savingsPercentVsAvg, dealVerdict: "steal" as const, recommendation: "buy_now" as const };
  }
  if (savingsPercentVsAvg >= 6) {
    return { savingsPercentVsAvg, dealVerdict: "good" as const, recommendation: "buy_now" as const };
  }
  if (savingsPercentVsAvg >= -5) {
    return {
      savingsPercentVsAvg,
      dealVerdict: "typical" as const,
      recommendation: "watch_closely" as const,
    };
  }
  return { savingsPercentVsAvg, dealVerdict: "high" as const, recommendation: "wait" as const };
}

function addMinutesToTime(hhmm: string, minutes: number): string {
  const [hStr, mStr] = hhmm.split(":");
  const end = ((Number(hStr) || 9) * 60 + (Number(mStr) || 0) + minutes) % 1440;
  return `${String(Math.floor(end / 60)).padStart(2, "0")}:${String(end % 60).padStart(2, "0")}`;
}

async function fetchTravelpayouts(params: {
  token: string;
  origin: string;
  destination: string;
  departureAt: string;
  returnAt?: string;
  directOnly: boolean;
}): Promise<TravelpayoutsItem[]> {
  const query = new URLSearchParams({
    origin: params.origin,
    destination: params.destination,
    departure_at: params.departureAt,
    currency: "usd",
    sorting: "price",
    limit: "10",
    direct: params.directOnly ? "true" : "false",
    one_way: params.returnAt ? "false" : "true",
    market: "en",
  });
  if (params.returnAt) query.set("return_at", params.returnAt);

  const res = await fetch(
    `https://api.travelpayouts.com/aviasales/v3/prices_for_dates?${query.toString()}`,
    { headers: { "X-Access-Token": params.token, Accept: "application/json" } },
  );
  if (!res.ok) return [];
  const json = (await res.json()) as { success?: boolean; data?: TravelpayoutsItem[] };
  return json.success && Array.isArray(json.data) ? json.data : [];
}

async function tryTravelpayoutsSearch(params: {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  maxStops?: number;
  includeCheckedBag?: boolean;
}): Promise<{ offers: FlightOffer[]; realDatePoints: PricePoint[] } | null> {
  const token = process.env.TRAVELPAYOUTS_API_TOKEN?.trim();
  if (!token) return null;

  try {
    const directOnly = params.maxStops === 0;
    let items = await fetchTravelpayouts({
      token,
      origin: params.origin,
      destination: params.destination,
      departureAt: params.departureDate,
      returnAt: params.returnDate,
      directOnly,
    });

    if (items.length === 0 && params.departureDate.length >= 7) {
      items = await fetchTravelpayouts({
        token,
        origin: params.origin,
        destination: params.destination,
        departureAt: params.departureDate.slice(0, 7),
        returnAt: params.returnDate?.slice(0, 7),
        directOnly,
      });
    }
    if (items.length === 0) return null;

    const filtered =
      params.maxStops !== undefined
        ? items.filter((item) => (item.transfers ?? item.number_of_changes ?? 0) <= params.maxStops!)
        : items;
    const pool = filtered.length > 0 ? filtered : items;

    const offers: FlightOffer[] = pool.slice(0, 4).map((item, idx) => {
      const code = (item.airline ?? "XX").toUpperCase();
      const basePriceUsd = Math.round(Number(item.price ?? item.value ?? 0));
      const stops = item.transfers ?? item.number_of_changes ?? 0;
      const isLowCost = code === "FO" || code === "FR" || code === "VY" || code === "JA";
      const checkedBagFeeUsd = params.includeCheckedBag ? (isLowCost ? 75 : 50) : 0;
      const rawDep = item.departure_at ?? item.depart_date ?? params.departureDate;
      const depTime = rawDep.length >= 16 ? rawDep.slice(11, 16) : "10:30";
      const durationMinutes = item.duration_to ?? item.duration ?? 480;
      const rawRet = item.return_at ?? item.return_date ?? params.returnDate;

      return {
        id: `tp-${code.toLowerCase()}-${idx}-${basePriceUsd}`,
        airline: AIRLINE_NAMES[code] ?? code,
        flightNumber: item.flight_number ? `${code}${item.flight_number}` : `${code}${200 + idx}`,
        origin: (item.origin ?? params.origin).toUpperCase(),
        destination: (item.destination ?? params.destination).toUpperCase(),
        departureDate: rawDep.slice(0, 10),
        returnDate: rawRet ? rawRet.slice(0, 10) : undefined,
        departureTime: depTime,
        arrivalTime: addMinutesToTime(depTime, durationMinutes),
        durationMinutes,
        stops,
        basePriceUsd,
        checkedBagFeeUsd,
        totalWithBagUsd: basePriceUsd + checkedBagFeeUsd,
        cabin: "ECONOMY",
        provider: "aviasales-live",
        seatsLeft: 4,
        bookingUrl: item.link ? `https://www.aviasales.com${item.link}` : undefined,
      };
    });

    const realDatePoints = pool
      .map((item) => {
        const rawDep = item.departure_at ?? item.depart_date;
        const price = Math.round(Number(item.price ?? item.value ?? 0));
        if (!rawDep || !price) return null;
        return { date: rawDep.slice(0, 10), priceUsd: price + (params.includeCheckedBag ? 50 : 0) };
      })
      .filter((p): p is PricePoint => p !== null)
      .sort((a, b) => a.date.localeCompare(b.date));

    return { offers, realDatePoints };
  } catch {
    return null;
  }
}

export async function searchFlights(params: {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  maxStops?: number;
  includeCheckedBag?: boolean;
  simulateDropPercent?: number;
}): Promise<FlightSearchResult> {
  const origin = params.origin.trim().toUpperCase();
  const destination = params.destination.trim().toUpperCase();
  const baseline = getRouteBaseline(origin, destination);
  const seed = hashSeed(`${origin}-${destination}-${params.departureDate}`);

  const liveResult =
    params.simulateDropPercent && params.simulateDropPercent > 0
      ? null
      : await tryTravelpayoutsSearch({ ...params, origin, destination });

  let offers: FlightOffer[];
  let provider: "aviasales-live" | "demo-radar" = "demo-radar";

  if (liveResult && liveResult.offers.length > 0) {
    offers = liveResult.offers;
    provider = "aviasales-live";
  } else {
    const dropFactor = params.simulateDropPercent
      ? Math.max(0.55, 1 - params.simulateDropPercent / 100)
      : 1;
    const roundTripFactor = params.returnDate ? 1 : 0.62;
    const candidates = baseline.airlines.filter((a) => (params.maxStops === 0 ? a.direct : true));
    const list = candidates.length > 0 ? candidates : [baseline.airlines[0]];

    offers = list.map((airline, idx) => {
      const stopDiscount = airline.direct ? 1.06 : 0.87;
      const jitter = 0.92 + ((hashSeed(`${seed}-${idx}`) % 18) / 100);
      const basePriceUsd = Math.round(
        baseline.baseUsd * roundTripFactor * stopDiscount * jitter * dropFactor,
      );
      const isLowCost =
        airline.name === "LEVEL" || airline.name === "Flybondi" || airline.name === "Norse Atlantic";
      const checkedBagFeeUsd = isLowCost ? 85 : airline.direct ? 45 : 55;
      const depHour = 7 + ((seed + idx * 5) % 15);
      const depMin = ((seed + idx * 15) % 4) * 15;
      const depTime = `${String(depHour).padStart(2, "0")}:${String(depMin).padStart(2, "0")}`;

      return {
        id: `flt-${origin.toLowerCase()}-${destination.toLowerCase()}-${idx + 1}`,
        airline: airline.name,
        flightNumber: `${airline.code}${100 + ((seed + idx * 73) % 880)}`,
        origin,
        destination,
        departureDate: params.departureDate,
        returnDate: params.returnDate,
        departureTime: depTime,
        arrivalTime: addMinutesToTime(depTime, airline.durationMin),
        durationMinutes: airline.durationMin,
        stops: airline.direct ? 0 : 1,
        layoverAirport: airline.hub,
        basePriceUsd,
        checkedBagFeeUsd,
        totalWithBagUsd: params.includeCheckedBag ? basePriceUsd + checkedBagFeeUsd : basePriceUsd,
        cabin: "ECONOMY",
        provider: "demo-radar",
        seatsLeft: 2 + ((seed + idx) % 6),
      };
    });
  }

  offers.sort((a, b) => a.totalWithBagUsd - b.totalWithBagUsd);
  const bestPriceUsd = offers[0].totalWithBagUsd;
  const baselineTarget = Math.round(
    baseline.baseUsd * (params.returnDate ? 1 : 0.62) + (params.includeCheckedBag ? 50 : 0),
  );
  const priceHistory =
    liveResult && liveResult.realDatePoints.length >= 4
      ? liveResult.realDatePoints
      : buildPriceHistory(
          provider === "aviasales-live" ? Math.round(bestPriceUsd * 1.08) : baselineTarget,
          bestPriceUsd,
          seed,
          Boolean(params.simulateDropPercent && params.simulateDropPercent > 0),
        );
  const averagePriceUsd = Math.round(
    priceHistory.reduce((acc, p) => acc + p.priceUsd, 0) / priceHistory.length,
  );
  const lowestHistoricalUsd = Math.min(...priceHistory.map((p) => p.priceUsd));

  return {
    origin,
    destination,
    departureDate: params.departureDate,
    returnDate: params.returnDate,
    provider,
    offers,
    bestPriceUsd,
    averagePriceUsd,
    lowestHistoricalUsd,
    ...evaluateDeal(bestPriceUsd, averagePriceUsd),
    priceHistory,
  };
}
