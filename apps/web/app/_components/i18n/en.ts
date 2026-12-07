export const EN_DICT = {
  nav: {
    routes: "Routes",
    howItWorks: "How it works",
    planner: "Planner",
    startPlanning: "Start planning",
    newTrip: "New trip",
    simulateDrop: "Simulate -22%",
  },
  home: {
    eyebrow: "Flight Price Radar & Trip Planner",
    heroLine1: "CATCH REAL FLIGHT DROPS.",
    heroLine2: "PLAN THE WHOLE TRIP.",
    heroDesc:
      "Tracks flight routes, factors in real baggage fees, emails you when fares drop, and builds a day-by-day itinerary that fits your budget.",
    formHeaderLeft: "NEW TRIP BRIEF // DESTINATION, DATES, OR TARGET FARE",
    formHeaderRight: "FREE TO USE",
    formPlaceholder: "e.g. 6 days in Madrid from EZE in May for $1,600 and watch flight prices…",
    takeOff: "TAKE OFF",
    routesEyebrow: "01 // DEPARTURE & DEAL BOARD",
    routesTitle: "ROUTES READY TO INSPECT",
    routesSubtitle:
      "Click any route to explore live fares, check the 14-day price trend, and turn on email price alerts.",
    analyzeCta: "EXPLORE THIS ROUTE",
    archEyebrow: "02 // HOW IT WORKS",
    archTitle: "BUILT FOR REAL TRIPS",
    footerEyebrow: "READY FOR TAKEOFF",
    footerTitle: "LAUNCH YOUR FLIGHT RADAR NOW",
    footerCta: "START PLANNING",
    quickLaunches: [
      {
        code: "EZE → MAD",
        label: "6 days in Madrid · $1,600",
        prompt:
          "Plan a 6-day trip to Madrid departing from Buenos Aires (EZE) from 2027-05-14 to 2027-05-20 on a $1,600 USD total budget. Search flights with a checked bag included, check if the fare is a deal, and audit the full budget.",
      },
      {
        code: "MAD → NRT",
        label: "Watch Tokyo < $850",
        prompt:
          "Set up a flight price watch from MAD to NRT from 2027-10-10 to 2027-10-22 with a target price of $850 USD, and ask for my email so you can send Resend price-drop alerts.",
      },
      {
        code: "DEMO -22%",
        label: "Simulate drop + email",
        prompt:
          "Simulate a 22% flight price drop on EZE -> MAD (2027-05-14 to 2027-05-20). If the alert triggers, design a 5-day itinerary and ask for my approval to lock the flight and export the .ics calendar file.",
      },
      {
        code: "EZE → GIG",
        label: "Rio 4 days · nonstop",
        prompt:
          "Plan a 4-day getaway to Rio de Janeiro (GIG) from EZE on 2027-04-08 to 2027-04-12. Nonstop flights only, no checked bag, $650 USD max budget.",
      },
    ],
    featuredRoutes: [
      {
        index: "01 // EUROPE",
        origin: "EZE",
        destination: "MAD",
        city: "Buenos Aires → Madrid",
        dates: "MAY 14–20",
        price: "$628",
        avg: "$795",
        badge: "-21% STEAL",
        badgeTone: "deal" as const,
        detail: "Nonstop · checked bag included · 14d radar",
        prompt:
          "Search flights from EZE to MAD from 2027-05-14 to 2027-05-20 with a checked bag included, tell me if it's a steal, and build a 6-day itinerary.",
      },
      {
        index: "02 // ASIA",
        origin: "MAD",
        destination: "NRT",
        city: "Madrid → Tokyo",
        dates: "OCT 10–22",
        price: "$835",
        avg: "$940",
        badge: "-11% GOOD DEAL",
        badgeTone: "sky" as const,
        detail: "1 stop · email price alerts ready",
        prompt:
          "Search flights from MAD to NRT from 2027-10-10 to 2027-10-22 and create a price watch below $850 USD.",
      },
      {
        index: "03 // GETAWAY",
        origin: "EZE",
        destination: "GIG",
        city: "Buenos Aires → Rio",
        dates: "APR 08–12",
        price: "$248",
        avg: "$285",
        badge: "-13% NONSTOP",
        badgeTone: "deal" as const,
        detail: "Nonstop only · 3h 05m · tight budget",
        prompt:
          "Search nonstop flights from EZE to GIG from 2027-04-08 to 2027-04-12 and audit a $650 USD total budget.",
      },
    ],
    pillars: [
      {
        index: "01 // RADAR",
        title: "REAL PRICE-DROP DETECTOR",
        description:
          "Compares all-in fares (base ticket + checked baggage) against a 14-day baseline so you know whether to book now or wait.",
      },
      {
        index: "02 // ITINERARY",
        title: "WALKABLE DAY PLANS",
        description:
          "Groups every day by neighborhood with local dining, transit tips, and rainy-day backups so you never waste hours zigzagging.",
      },
      {
        index: "03 // BUDGET",
        title: "HONEST TRIP BUDGETS",
        description:
          "Totals flights, lodging, daily food & transit, activities, and a 10% safety buffer so your trip stays within budget.",
      },
      {
        index: "04 // ALERTS & EXPORT",
        title: "EMAIL ALERTS & .ICS PASS",
        description:
          "Emails you the moment a watched fare drops and lets you confirm your flight to download a ready-to-import calendar pass.",
      },
    ],
  },
  chat: {
    badge: "Flight Planner",
    emptyTitle: "Where are we flying?",
    emptySubtitle:
      "Search all-in fares, set Resend price alerts, and build a budget-checked itinerary.",
    placeholder: "Ask for a trip, flight route, or price watch (e.g. EZE → MAD in May)…",
    coPilotTab: "Co-Pilot",
    workbenchTab: "Flight Workbench",
    requestFailed: "Request failed",
    simulateDropPrompt:
      "Simulate a 22% price drop on my watched flights and tell me if I should lock the fare now.",
    starters: [
      {
        index: "01 // EZE → MAD",
        title: "6 days in Madrid on a budget",
        subtitle: "All-in flights + walkable itinerary + $1,600 audit",
        prompt:
          "Plan a 6-day trip to Madrid departing from Buenos Aires (EZE) from 2027-05-14 to 2027-05-20 on a $1,600 USD total budget. Search flights with a checked bag included, check if the fare is a deal, and audit the full budget.",
      },
      {
        index: "02 // MAD → NRT",
        title: "Watch Tokyo (NRT) flights",
        subtitle: "Price radar with Resend alert below $850",
        prompt:
          "Create a flight price watch from MAD to NRT from 2027-10-10 to 2027-10-22 with a target price of $850 USD and tell me whether to buy now or wait.",
      },
      {
        index: "03 // DEMO -22%",
        title: "Simulate a -22% price drop",
        subtitle: "Triggers alert, builds itinerary & asks .ics approval",
        prompt:
          "Simulate a 22% price drop on EZE -> MAD (2027-05-14 to 2027-05-20). If the alert triggers, design a 5-day itinerary and ask for my approval to lock the flight and export the .ics calendar file.",
      },
      {
        index: "04 // EZE → GIG",
        title: "4-day Rio getaway (nonstop)",
        subtitle: "From EZE, nonstop only, $650 max budget",
        prompt:
          "Plan a 4-day getaway to Rio de Janeiro (GIG) from EZE on 2027-04-08 to 2027-04-12. Nonstop flights only, no checked bag, and a $650 USD max budget.",
      },
    ],
  },
  workbench: {
    eyebrow: "Flight Control Workbench",
    defaultTitle: "Route Radar & Trip Dossier",
    scan: "Scan",
    tabs: {
      radar: "Radar",
      itinerary: "Itinerary",
      budget: "Budget",
      pass: "Pass",
    },
    bestFares: "Best Fares",
    noSearchYet:
      "Use the scanner above or ask AeroEve in the co-pilot to search live Aviasales fares.",
    radarTitle: "Price Radar & Resend Alerts",
    noWatchesYet:
      "No active watches yet. Ask AeroEve to monitor a route or set your email below.",
    emailPlaceholder: "your@email.com for Resend alerts",
    saveEmail: "Save email",
    sentViaResend: "Sent via Resend to",
    alertsTo: "Alerts →",
    book: "Book",
    nonstop: "NONSTOP",
    stop: "STOP",
    dossierTitle: "Subagent Trip Dossier",
    downloadMd: "Download .md",
    noItineraryTitle: "No Itinerary Yet",
    noItineraryDesc:
      "Ask AeroEve to plan your trip and the specialist itinerary_architect subagent will populate a walkable day-by-day dossier here.",
    generateItinerary: "Generate itinerary",
    auditedBudget: "Audited Budget",
    noBudgetTitle: "Budget Not Audited Yet",
    noBudgetDesc:
      "AeroEve verifies flight, lodging, food, transit, and a 10% buffer deterministically in code.",
    runBudgetAudit: "Run budget audit",
    budgetRows: {
      flights: "Flights + Bag",
      lodging: "Lodging",
      nights: "nights",
      food: "Food & Transit",
      activities: "Activities",
      buffer: "10% Safety Buffer",
    },
    confirmedPass: "Confirmed Boarding Pass",
    origin: "Origin",
    destination: "Destination",
    airline: "Airline",
    flightFare: "Flight Fare",
    departure: "Departure",
    returnLabel: "Return",
    oneWay: "One-way",
    downloadIcs: "Download Calendar (.ics)",
    downloadItinerary: "Download Itinerary (.md)",
    noPassTitle: "No Locked Pass Yet",
    noPassDesc:
      "Once you pick a flight, ask AeroEve to lock it. It will pause for your explicit human approval (HITL) and generate your downloadable .ics pass here.",
  },
} as const;
