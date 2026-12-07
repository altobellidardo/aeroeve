export const ES_DICT = {
  nav: {
    routes: "Rutas",
    howItWorks: "Cómo funciona",
    planner: "Planificador",
    startPlanning: "Empezar",
    newTrip: "Nuevo viaje",
    simulateDrop: "Simular -22%",
  },
  home: {
    eyebrow: "Radar de Vuelos y Planificador IA",
    heroLine1: "DETECTA VUELOS BARATOS.",
    heroLine2: "PLANIFICA TU VIAJE.",
    heroDesc:
      "Vigila tus rutas, suma el costo real de equipaje, te avisa por email cuando baja el vuelo y arma un itinerario día por día dentro de tu presupuesto.",
    formHeaderLeft: "NUEVA MISIÓN DE VIAJE // DESTINO, FECHAS O PRESUPUESTO",
    formHeaderRight: "GRATIS",
    formPlaceholder: "Ej: 6 días en Madrid desde EZE en mayo con $1,600 y vigila el vuelo…",
    takeOff: "DESPEGAR",
    routesEyebrow: "01 // TABLERO DE SALIDAS Y OFERTAS",
    routesTitle: "RUTAS LISTAS PARA EXPLORAR",
    routesSubtitle:
      "Haz clic en cualquier ruta para ver tarifas en vivo, revisar su tendencia de 14 días y activar alertas por email.",
    analyzeCta: "EXPLORAR ESTA RUTA",
    archEyebrow: "02 // CÓMO FUNCIONA",
    archTitle: "PENSADO PARA VIAJES REALES",
    footerEyebrow: "LISTO PARA DESPEGAR",
    footerTitle: "ACTIVA TU RADAR DE VUELOS HOY",
    footerCta: "PLANIFICAR VIAJE",
    quickLaunches: [
      {
        code: "EZE → MAD",
        label: "6 días en Madrid · $1,600",
        prompt:
          "Planifica 6 días en Madrid saliendo desde Buenos Aires (EZE) del 2027-05-14 al 2027-05-20 con presupuesto total de $1,600 USD. Busca vuelos con valija incluida, revisa si es buen precio y audita el presupuesto.",
      },
      {
        code: "MAD → NRT",
        label: "Vigilar Tokio < $850",
        prompt:
          "Crea una alerta en el radar de precios para volar de MAD a NRT del 2027-10-10 al 2027-10-22 con objetivo de $850 USD y pregúntame mi email para recibir la alerta por Resend.",
      },
      {
        code: "DEMO -22%",
        label: "Simular bajada + email",
        prompt:
          "Simula una bajada de precio del 22% en una ruta EZE -> MAD (2027-05-14 al 2027-05-20). Si se dispara la alerta, arma un itinerario de 5 días y pídeme aprobación para fijar el vuelo y exportar el calendario .ics.",
      },
      {
        code: "EZE → GIG",
        label: "Río 4 días · directos",
        prompt:
          "Quiero una escapada de 4 días a Río de Janeiro (GIG) saliendo desde EZE el 2027-04-08 al 2027-04-12. Solo vuelos directos, sin valija despachada y presupuesto máximo de $650 USD.",
      },
    ],
    featuredRoutes: [
      {
        index: "01 // EUROPA",
        origin: "EZE",
        destination: "MAD",
        city: "Buenos Aires → Madrid",
        dates: "14–20 MAY",
        price: "$628",
        avg: "$795",
        badge: "-21% GANGA",
        badgeTone: "deal" as const,
        detail: "Directo · valija incluida · radar 14d",
        prompt:
          "Busca vuelos de EZE a MAD del 2027-05-14 al 2027-05-20 con valija incluida, dime si es ganga y arma un itinerario de 6 días.",
      },
      {
        index: "02 // ASIA",
        origin: "MAD",
        destination: "NRT",
        city: "Madrid → Tokio",
        dates: "10–22 OCT",
        price: "$835",
        avg: "$940",
        badge: "-11% BUEN PRECIO",
        badgeTone: "sky" as const,
        detail: "1 escala · alertas por email listas",
        prompt:
          "Busca vuelos de MAD a NRT del 2027-10-10 al 2027-10-22 y crea una alerta de precio por debajo de $850 USD.",
      },
      {
        index: "03 // ESCAPADA",
        origin: "EZE",
        destination: "GIG",
        city: "Buenos Aires → Río",
        dates: "08–12 ABR",
        price: "$248",
        avg: "$285",
        badge: "-13% DIRECTO",
        badgeTone: "deal" as const,
        detail: "Solo directos · 3h 05m · presupuesto bajo",
        prompt:
          "Busca vuelos directos de EZE a GIG del 2027-04-08 al 2027-04-12 y audita un presupuesto total de $650 USD.",
      },
    ],
    pillars: [
      {
        index: "01 // RADAR",
        title: "DETECTOR DE BAJADAS REALES",
        description:
          "Compara el costo real (tarifa base + valija despachada) contra el promedio de 14 días para saber si conviene comprar hoy o esperar.",
      },
      {
        index: "02 // ITINERARIO",
        title: "PLANES CAMINABLES",
        description:
          "Agrupa cada día por barrios, con comida local, tips de transporte y plan B por lluvia para no perder horas cruzando la ciudad.",
      },
      {
        index: "03 // PRESUPUESTO",
        title: "CUENTAS CLARAS",
        description:
          "Suma vuelo, alojamiento, comida, transporte, actividades y un colchón del 10% para nunca pasarte de tu límite.",
      },
      {
        index: "04 // ALERTAS Y EXPORTACIÓN",
        title: "ALERTAS EMAIL Y CALENDARIO .ICS",
        description:
          "Te avisa por correo apenas baja un vuelo vigilado y te deja confirmar el viaje para descargar tu calendario .ics listo para importar.",
      },
    ],
  },
  chat: {
    badge: "Planificador de Viajes",
    emptyTitle: "¿A dónde volamos?",
    emptySubtitle:
      "Busca tarifas reales con valija, activa alertas por Resend y arma tu itinerario auditado.",
    placeholder: "Pide un viaje, ruta de vuelo o alerta de precio (ej. EZE → MAD en mayo)…",
    coPilotTab: "Co-Pilot",
    workbenchTab: "Tablero de Vuelo",
    requestFailed: "Error en la solicitud",
    simulateDropPrompt:
      "Simula una bajada de precio del 22% en mis vuelos vigilados y dime si conviene fijar el vuelo ahora.",
    starters: [
      {
        index: "01 // EZE → MAD",
        title: "6 días en Madrid con presupuesto",
        subtitle: "Vuelos con valija + itinerario + auditoría de $1,600",
        prompt:
          "Planifica 6 días en Madrid saliendo desde Buenos Aires (EZE) del 2027-05-14 al 2027-05-20 con presupuesto total de $1,600 USD. Busca vuelos con valija incluida, revisa si es buen precio y audita el presupuesto.",
      },
      {
        index: "02 // MAD → NRT",
        title: "Vigilar vuelos a Tokio (NRT)",
        subtitle: "Radar con alerta por Resend debajo de $850",
        prompt:
          "Crea una alerta en el radar de precios para volar de MAD a NRT del 2027-10-10 al 2027-10-22 con objetivo de $850 USD y dime si conviene comprar hoy o esperar.",
      },
      {
        index: "03 // DEMO -22%",
        title: "Simular bajada de precio (-22%)",
        subtitle: "Dispara alerta, arma itinerario y pide aprobación .ics",
        prompt:
          "Simula una bajada de precio del 22% en una ruta EZE -> MAD (2027-05-14 al 2027-05-20). Si se dispara la alerta, arma un itinerario de 5 días y pídeme aprobación para fijar el vuelo y exportar el calendario .ics.",
      },
      {
        index: "04 // EZE → GIG",
        title: "Escapada a Río (solo directos)",
        subtitle: "4 días desde EZE, sin valija, tope $650",
        prompt:
          "Quiero una escapada de 4 días a Río de Janeiro (GIG) saliendo desde EZE el 2027-04-08 al 2027-04-12. Solo vuelos directos, sin valija despachada y presupuesto máximo de $650 USD.",
      },
    ],
  },
  workbench: {
    eyebrow: "Tablero de Control de Vuelo",
    defaultTitle: "Radar de Rutas y Dossier",
    scan: "Buscar",
    tabs: {
      radar: "Radar",
      itinerary: "Itinerario",
      budget: "Presupuesto",
      pass: "Pase",
    },
    bestFares: "Mejores Tarifas",
    noSearchYet:
      "Usa el escáner de arriba o pídele a AeroEve en el co-pilot buscar vuelos reales en Aviasales.",
    radarTitle: "Radar de Precios y Alertas Resend",
    noWatchesYet:
      "Todavía no hay rutas vigiladas. Pídele a AeroEve monitorear un vuelo o guarda tu email abajo.",
    emailPlaceholder: "tu@email.com para alertas Resend",
    saveEmail: "Guardar email",
    sentViaResend: "Enviado por Resend a",
    alertsTo: "Alertas →",
    book: "Reservar",
    nonstop: "DIRECTO",
    stop: "ESCALA",
    dossierTitle: "Dossier del Subagente",
    downloadMd: "Bajar .md",
    noItineraryTitle: "Sin Itinerario Aún",
    noItineraryDesc:
      "Pídele a AeroEve planificar tu viaje y el subagente especialista itinerary_architect armará aquí el plan día por día.",
    generateItinerary: "Generar itinerario",
    auditedBudget: "Presupuesto Auditado",
    noBudgetTitle: "Presupuesto Sin Auditar",
    noBudgetDesc:
      "AeroEve verifica vuelo, alojamiento, comida, transporte y un colchón del 10% con cálculo exacto.",
    runBudgetAudit: "Auditar presupuesto",
    budgetRows: {
      flights: "Vuelos + Valija",
      lodging: "Alojamiento",
      nights: "noches",
      food: "Comida y Transporte",
      activities: "Actividades",
      buffer: "Colchón 10%",
    },
    confirmedPass: "Boarding Pass Confirmado",
    origin: "Origen",
    destination: "Destino",
    airline: "Aerolínea",
    flightFare: "Tarifa Vuelo",
    departure: "Salida",
    returnLabel: "Regreso",
    oneWay: "Solo ida",
    downloadIcs: "Descargar Calendario (.ics)",
    downloadItinerary: "Descargar Itinerario (.md)",
    noPassTitle: "Sin Pase Confirmado",
    noPassDesc:
      "Cuando elijas un vuelo, pídele a AeroEve fijarlo. Pausará pidiendo tu aprobación humana (HITL) y generará aquí tu archivo .ics.",
  },
} as const;
