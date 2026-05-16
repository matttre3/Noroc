import type { Category, Location } from "@/types/trip";

const img = (id: string, query: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80&${query}`;

export const categories: Category[] = [
  "MUST DO",
  "CASTLES",
  "VIEWPOINTS",
  "FOOD",
  "COFFEE",
  "RELAX",
  "NIGHTLIFE",
  "HIDDEN GEM",
  "PHOTO SPOT",
  "PARKING",
  "SCENIC",
  "CITY",
  "CULTURE"
];

const directions = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

export const locations: Location[] = [
  {
    id: "bucharest",
    name: "Bucharest",
    city: "Bucharest",
    day: 4,
    category: ["CITY", "CULTURE", "NIGHTLIFE"],
    coordinates: { lat: 44.4268, lng: 26.1025 },
    description:
      "Romania's capital is a high-contrast launchpad: Belle Epoque corners, monumental avenues, smoky old-town bars, and leafy parks all within quick hops.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 35, currency: "EUR" },
    estimatedVisitTime: "Half day to 1 day",
    tips: [
      "Use rideshare for cross-city hops; traffic can be spiky.",
      "Start central, then fan out to parks or Therme depending on weather.",
      "Old Town is best for a short evening wander, not a full day."
    ],
    nearby: ["calea-victoriei", "romanian-athenaeum", "lipscani", "palace-parliament"],
    googleMapsUrl: directions(44.4268, 26.1025),
    images: [
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3"),
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3")
    ],
    bestTime: "Late afternoon into evening",
    parkingInfo: "Central paid parking exists, but walking plus rideshare is usually smoother.",
    routeNote: "Best used as the trip start and utility base.",
    scenicValue: 6
  },
  {
    id: "calea-victoriei",
    name: "Calea Victoriei",
    city: "Bucharest",
    day: 5,
    category: ["CITY", "CULTURE", "PHOTO SPOT", "FOOD"],
    coordinates: { lat: 44.4397, lng: 26.0963 },
    description:
      "A walkable ribbon of cafes, palaces, museums, and architectural drama. Perfect for a first taste of Bucharest without over-planning.",
    mustDo: true,
    fameLevel: 8,
    wonderLevel: 8,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 18, currency: "EUR" },
    estimatedVisitTime: "1.5-3 hours",
    tips: [
      "Walk north to south for the best city reveal.",
      "Duck into side streets for quieter cafes.",
      "Weekend pedestrian hours make it feel festival-like."
    ],
    nearby: ["romanian-athenaeum", "origo-coffee", "cismigiu", "lipscani"],
    googleMapsUrl: directions(44.4397, 26.0963),
    images: [
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3"),
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3")
    ],
    bestTime: "Golden hour or weekend afternoon",
    parkingInfo: "Use underground or street paid parking nearby; spots rotate quickly.",
    routeNote: "Easy first stop before Old Town.",
    scenicValue: 8
  },
  {
    id: "romanian-athenaeum",
    name: "Romanian Athenaeum",
    city: "Bucharest",
    day: 5,
    category: ["CULTURE", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 44.441, lng: 26.0977 },
    description:
      "A jewel-box concert hall with a domed exterior that makes Bucharest feel suddenly grand and cinematic.",
    mustDo: true,
    fameLevel: 8,
    wonderLevel: 9,
    touristyLevel: 5,
    estimatedCost: { min: 0, max: 12, currency: "EUR" },
    estimatedVisitTime: "30-60 min",
    tips: [
      "Check the program if you want a memorable evening concert.",
      "The front garden is a clean photo angle.",
      "Pair it with Calea Victoriei rather than making a separate drive."
    ],
    nearby: ["calea-victoriei", "origo-coffee", "cismigiu", "lipscani"],
    googleMapsUrl: directions(44.441, 26.0977),
    website: "https://www.fge.org.ro/",
    images: [
      img("photo-1529156069898-49953e39b3ac", "ixlib=rb-4.0.3"),
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning for calm photos; evening for concerts",
    parkingInfo: "Paid street parking nearby; avoid peak evening arrival by car.",
    routeNote: "A compact highlight on the central walk.",
    scenicValue: 8
  },
  {
    id: "lipscani",
    name: "Lipscani Old Town",
    city: "Bucharest",
    day: 4,
    category: ["NIGHTLIFE", "CITY", "FOOD", "PHOTO SPOT"],
    coordinates: { lat: 44.4318, lng: 26.1001 },
    description:
      "A dense old-town maze of terraces, courtyards, old merchant lanes, and late-night energy. Best consumed in short, lively doses.",
    mustDo: false,
    fameLevel: 9,
    wonderLevel: 6,
    touristyLevel: 9,
    estimatedCost: { min: 8, max: 35, currency: "EUR" },
    estimatedVisitTime: "1-3 hours",
    tips: [
      "Choose one good dinner stop instead of wandering hungry.",
      "Keep valuables close in the densest nightlife streets.",
      "Early evening is more charming than midnight if you want photos."
    ],
    nearby: ["caru-cu-bere", "palace-parliament", "calea-victoriei", "romanian-athenaeum"],
    googleMapsUrl: directions(44.4318, 26.1001),
    images: [
      img("photo-1519501025264-65ba15a82390", "ixlib=rb-4.0.3"),
      img("photo-1519501025264-65ba15a82390", "ixlib=rb-4.0.3")
    ],
    bestTime: "Early evening",
    parkingInfo: "Do not fight Old Town parking; use a central garage or rideshare.",
    routeNote: "Evening add-on after the architectural core.",
    scenicValue: 6
  },
  {
    id: "palace-parliament",
    name: "Palace of Parliament",
    city: "Bucharest",
    day: 5,
    category: ["CULTURE", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 44.4275, lng: 26.0875 },
    description:
      "Colossal, controversial, and impossible to ignore. The scale is the point: it recalibrates your sense of Bucharest instantly.",
    mustDo: true,
    fameLevel: 10,
    wonderLevel: 8,
    touristyLevel: 8,
    estimatedCost: { min: 0, max: 16, currency: "EUR" },
    estimatedVisitTime: "45 min outside, 1.5-2 hours with tour",
    tips: [
      "Book tours ahead if you want inside access.",
      "Bring ID for official tours.",
      "The exterior is enough if the day is already packed."
    ],
    nearby: ["lipscani", "cismigiu", "calea-victoriei", "caru-cu-bere"],
    googleMapsUrl: directions(44.4275, 26.0875),
    website: "https://cic.cdep.ro/",
    images: [
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3"),
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning for tours, sunset for exterior scale",
    parkingInfo: "Paid parking areas exist around Izvor and Constitution Square.",
    routeNote: "A landmark punctuation mark before dinner.",
    scenicValue: 7
  },
  {
    id: "therme-bucuresti",
    name: "Therme București",
    city: "Balotești",
    day: 6,
    category: ["RELAX", "MUST DO"],
    coordinates: { lat: 44.6039, lng: 26.0787 },
    description:
      "A giant tropical spa complex near the airport: warm pools, palm trees, saunas, and a perfect weather-proof reset before mountain roads.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 8,
    touristyLevel: 8,
    estimatedCost: { min: 18, max: 45, currency: "EUR" },
    estimatedVisitTime: "3-5 hours",
    tips: [
      "Go early or late to avoid peak family rush.",
      "Pack swimwear and flip-flops in an easy-access bag.",
      "This is the best rainy-day swap in the whole route."
    ],
    nearby: ["bucharest", "herastrau", "origo-coffee", "calea-victoriei"],
    googleMapsUrl: directions(44.6039, 26.0787),
    website: "https://therme.ro/",
    images: [
      img("photo-1540555700478-4be289fbecef", "ixlib=rb-4.0.3"),
      img("photo-1507525428034-b723cf961d3e", "ixlib=rb-4.0.3")
    ],
    bestTime: "Rainy day, late evening, or pre-mountain reset",
    parkingInfo: "Large on-site parking; arrival flow is straightforward.",
    routeNote: "Easy stop north of Bucharest before heading to the Prahova Valley.",
    scenicValue: 5
  },
  {
    id: "herastrau",
    name: "Herăstrău Park",
    city: "Bucharest",
    day: 6,
    category: ["RELAX", "FOOD", "PHOTO SPOT"],
    coordinates: { lat: 44.47, lng: 26.0822 },
    description:
      "A big lake park for decompression, terrace lunches, and an easy breath of green after downtown traffic.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 6,
    touristyLevel: 5,
    estimatedCost: { min: 0, max: 22, currency: "EUR" },
    estimatedVisitTime: "1-2 hours",
    tips: [
      "Use it when the city feels too loud.",
      "Lake-edge terraces are good for a lazy lunch.",
      "Works well before or after Therme."
    ],
    nearby: ["therme-bucuresti", "calea-victoriei", "origo-coffee", "romanian-athenaeum"],
    googleMapsUrl: directions(44.47, 26.0822),
    images: [
      img("photo-1441974231531-c6227db76b6e", "ixlib=rb-4.0.3"),
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3")
    ],
    bestTime: "Late morning or sunset",
    parkingInfo: "Paid parking around the park; weekends are busier.",
    routeNote: "A soft city buffer before the drive north.",
    scenicValue: 6
  },
  {
    id: "origo-coffee",
    name: "Origo Coffee",
    city: "Bucharest",
    day: 5,
    category: ["COFFEE", "FOOD", "HIDDEN GEM"],
    coordinates: { lat: 44.4334, lng: 26.0945 },
    description:
      "A respected specialty coffee stop with a serious-but-friendly vibe. Ideal for plotting the next move without losing momentum.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 6,
    touristyLevel: 4,
    estimatedCost: { min: 3, max: 12, currency: "EUR" },
    estimatedVisitTime: "25-45 min",
    tips: [
      "Great morning anchor before Calea Victoriei.",
      "Small interior; do not rely on long laptop time.",
      "Grab beans if you want a useful souvenir."
    ],
    nearby: ["calea-victoriei", "romanian-athenaeum", "lipscani", "cismigiu"],
    googleMapsUrl: directions(44.4334, 26.0945),
    website: "https://origocoffee.ro/",
    images: [
      img("photo-1495474472287-4d71bcdd2085", "ixlib=rb-4.0.3"),
      img("photo-1509042239860-f550ce710b93", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning",
    parkingInfo: "Street parking nearby is limited; better on foot from the center.",
    routeNote: "Caffeine checkpoint before the day opens up.",
    scenicValue: 4
  },
  {
    id: "cismigiu",
    name: "Cișmigiu Gardens",
    city: "Bucharest",
    day: 5,
    category: ["RELAX", "PHOTO SPOT", "HIDDEN GEM"],
    coordinates: { lat: 44.4368, lng: 26.0901 },
    description:
      "A romantic, slightly old-world garden near the center. Good for a quiet reset between big-city landmarks.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 6,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 6, currency: "EUR" },
    estimatedVisitTime: "30-75 min",
    tips: [
      "Use it as a shade break in summer.",
      "Great with a takeaway coffee.",
      "The lake paths are the calmest part."
    ],
    nearby: ["palace-parliament", "calea-victoriei", "romanian-athenaeum", "origo-coffee"],
    googleMapsUrl: directions(44.4368, 26.0901),
    images: [
      img("photo-1507525428034-b723cf961d3e", "ixlib=rb-4.0.3"),
      img("photo-1470770841072-f978cf4d019e", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning shade or late afternoon",
    parkingInfo: "Use central paid parking and walk in.",
    routeNote: "A low-friction pause near the central route.",
    scenicValue: 5
  },
  {
    id: "caru-cu-bere",
    name: "Caru' cu Bere",
    city: "Bucharest",
    day: 5,
    category: ["FOOD", "CULTURE", "NIGHTLIFE"],
    coordinates: { lat: 44.4317, lng: 26.0989 },
    description:
      "Historic beer hall energy, carved interiors, classic Romanian dishes, and a sense that the building itself is part of dinner.",
    mustDo: false,
    fameLevel: 9,
    wonderLevel: 7,
    touristyLevel: 9,
    estimatedCost: { min: 14, max: 35, currency: "EUR" },
    estimatedVisitTime: "1-2 hours",
    tips: [
      "Reserve if you want the full interior experience.",
      "Best as a lively first-night meal.",
      "Touristy, yes, but still memorable."
    ],
    nearby: ["lipscani", "palace-parliament", "calea-victoriei", "romanian-athenaeum"],
    googleMapsUrl: directions(44.4317, 26.0989),
    website: "https://www.carucubere.ro/",
    images: [
      img("photo-1517248135467-4c7edcad34c4", "ixlib=rb-4.0.3"),
      img("photo-1555396273-367ea4eb4db5", "ixlib=rb-4.0.3")
    ],
    bestTime: "Dinner",
    parkingInfo: "Old Town parking is annoying; walk or rideshare.",
    routeNote: "Food stop after the central landmarks.",
    scenicValue: 5
  },
  {
    id: "sinaia",
    name: "Sinaia",
    city: "Sinaia",
    day: 4,
    category: ["SCENIC", "RELAX", "CITY"],
    coordinates: { lat: 45.35, lng: 25.55 },
    description:
      "A mountain resort town with royal architecture, forested slopes, and an easy pause between Bucharest and Brașov.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 25, currency: "EUR" },
    estimatedVisitTime: "1-3 hours",
    tips: [
      "Expect Prahova Valley traffic on weekends.",
      "Pair it tightly with Peleș Castle.",
      "Use paid lots near major attractions instead of hunting side streets."
    ],
    nearby: ["peles-castle", "cantacuzino-castle", "brasov", "poiana-brasov"],
    googleMapsUrl: directions(45.35, 25.55),
    images: [
      img("photo-1501785888041-af3ef285b470", "ixlib=rb-4.0.3"),
      img("photo-1464822759023-fed622ff2c3b", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning or late afternoon outside peak traffic",
    parkingInfo: "Paid parking lots near Peleș and central Sinaia.",
    routeNote: "Natural midpoint on the Bucharest-to-Brașov drive.",
    scenicValue: 8
  },
  {
    id: "peles-castle",
    name: "Peleș Castle",
    city: "Sinaia",
    day: 4,
    category: ["CASTLES", "MUST DO", "PHOTO SPOT", "CULTURE"],
    coordinates: { lat: 45.3601, lng: 25.5426 },
    description:
      "The fairytale crown jewel: alpine forest, ornate royal interiors, and one of the most photogenic castle approaches in Europe.",
    mustDo: true,
    fameLevel: 10,
    wonderLevel: 10,
    touristyLevel: 8,
    estimatedCost: { min: 10, max: 30, currency: "EUR" },
    estimatedVisitTime: "1.5-3 hours",
    tips: [
      "Arrive early for calmer photos and shorter queues.",
      "Check tour hours; closures and schedules can shift.",
      "Do not skip the exterior walk even if you skip the interior."
    ],
    nearby: ["sinaia", "cantacuzino-castle", "brasov", "poiana-brasov"],
    googleMapsUrl: directions(45.3601, 25.5426),
    website: "https://peles.ro/",
    images: [
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3"),
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3")
    ],
    bestTime: "Opening time or late afternoon exterior",
    parkingInfo: "Use paid castle parking below the complex, then walk uphill.",
    routeNote: "The flagship stop between Bucharest and Brașov.",
    scenicValue: 10
  },
  {
    id: "cantacuzino-castle",
    name: "Cantacuzino Castle",
    city: "Bușteni",
    day: 4,
    category: ["CASTLES", "VIEWPOINTS", "PHOTO SPOT", "FOOD"],
    coordinates: { lat: 45.4134, lng: 25.5372 },
    description:
      "Terraces, mountain views, and elegant castle grounds overlooking Bușteni. It works as a scenic lunch or coffee detour.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 8,
    touristyLevel: 7,
    estimatedCost: { min: 8, max: 28, currency: "EUR" },
    estimatedVisitTime: "1-2 hours",
    tips: [
      "Great when the Bucegi Mountains are visible.",
      "Use it as a lighter alternative if Peleș is too crowded.",
      "The terrace view is the main reward."
    ],
    nearby: ["peles-castle", "sinaia", "brasov", "poiana-brasov"],
    googleMapsUrl: directions(45.4134, 25.5372),
    website: "https://www.cantacuzinocastle.com/",
    images: [
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3"),
      img("photo-1469474968028-56623f02e42e", "ixlib=rb-4.0.3")
    ],
    bestTime: "Clear midday or golden hour",
    parkingInfo: "On-site paid parking, easier than central Bușteni.",
    routeNote: "Scenic add-on between Sinaia and Brașov.",
    scenicValue: 9
  },
  {
    id: "brasov",
    name: "Brașov",
    city: "Brașov",
    day: 1,
    category: ["CITY", "SCENIC", "FOOD", "CULTURE", "MUST DO"],
    coordinates: { lat: 45.6427, lng: 25.5887 },
    description:
      "The roadtrip's cozy mountain hub: pastel squares, forested hills, Saxon streets, and fast access to castles and villages.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 9,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 35, currency: "EUR" },
    estimatedVisitTime: "Half day to 1 day",
    tips: [
      "Stay central if you want to walk everywhere at night.",
      "Use Brașov as the base for Bran, Râșnov, Fundata, and Șirnea.",
      "The city rewards wandering more than checklisting."
    ],
    nearby: ["piata-sfatului", "tampa", "la-ceaun", "croitoria-cafea", "belvedere-brasov"],
    googleMapsUrl: directions(45.6427, 25.5887),
    images: [
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3"),
      img("photo-1470770841072-f978cf4d019e", "ixlib=rb-4.0.3")
    ],
    bestTime: "Evening arrival and morning wander",
    parkingInfo: "Central parking fills quickly; use paid lots just outside the old core.",
    routeNote: "Main mountain base.",
    scenicValue: 9
  },
  {
    id: "piata-sfatului",
    name: "Piața Sfatului",
    city: "Brașov",
    day: 1,
    category: ["CITY", "PHOTO SPOT", "FOOD", "MUST DO"],
    coordinates: { lat: 45.6426, lng: 25.5897 },
    description:
      "Brașov's postcard square, framed by pastel facades and the Black Church. It is the easiest place to feel the city immediately.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 8,
    touristyLevel: 8,
    estimatedCost: { min: 0, max: 20, currency: "EUR" },
    estimatedVisitTime: "45 min-2 hours",
    tips: [
      "Go early for photos before terrace crowds.",
      "Use it as the walking anchor for the old town.",
      "Look up: the hillside Brașov sign frames the square."
    ],
    nearby: ["tampa", "la-ceaun", "croitoria-cafea", "belvedere-brasov"],
    googleMapsUrl: directions(45.6426, 25.5897),
    images: [
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3"),
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning or blue hour",
    parkingInfo: "Use paid lots outside the pedestrian core.",
    routeNote: "Start/end point for Brașov wandering.",
    scenicValue: 8
  },
  {
    id: "tampa",
    name: "Tâmpa",
    city: "Brașov",
    day: 2,
    category: ["VIEWPOINTS", "PHOTO SPOT", "SCENIC", "MUST DO"],
    coordinates: { lat: 45.6355, lng: 25.5914 },
    description:
      "The big green wall above Brașov. Whether by cable car or hike, the viewpoint makes the whole medieval city click into place.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 10,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 8, currency: "EUR" },
    estimatedVisitTime: "1.5-3 hours",
    tips: [
      "Check cable car operations before counting on it.",
      "Bring water if hiking; it is short but real.",
      "Sunset is beautiful, but descend before it feels too dark."
    ],
    nearby: ["piata-sfatului", "belvedere-brasov", "la-ceaun", "croitoria-cafea"],
    googleMapsUrl: directions(45.6355, 25.5914),
    images: [
      img("photo-1501785888041-af3ef285b470", "ixlib=rb-4.0.3"),
      img("photo-1464822759023-fed622ff2c3b", "ixlib=rb-4.0.3")
    ],
    bestTime: "Clear morning or late afternoon",
    parkingInfo: "Walk from central Brașov; parking by trailheads is limited.",
    routeNote: "Best viewpoint before driving to villages/castles.",
    scenicValue: 10
  },
  {
    id: "belvedere-brasov",
    name: "Belvedere Brașov",
    city: "Brașov",
    day: 2,
    category: ["VIEWPOINTS", "PHOTO SPOT", "SCENIC", "HIDDEN GEM"],
    coordinates: { lat: 45.6556, lng: 25.5862 },
    description:
      "A quick roadside panorama above Brașov, ideal when you want the view without a full hike.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 8,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "15-35 min",
    tips: [
      "Best as a sunset micro-detour.",
      "Wind can be sharp even in mild weather.",
      "Do not block the road when stopping for photos."
    ],
    nearby: ["piata-sfatului", "tampa", "croitoria-cafea", "la-ceaun"],
    googleMapsUrl: directions(45.6556, 25.5862),
    images: [
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3"),
      img("photo-1469474968028-56623f02e42e", "ixlib=rb-4.0.3")
    ],
    bestTime: "Sunset",
    parkingInfo: "Small pull-off style parking; keep the stop short.",
    routeNote: "Fast viewpoint if the day still has energy.",
    scenicValue: 9
  },
  {
    id: "la-ceaun",
    name: "La Ceaun",
    city: "Brașov",
    day: 2,
    category: ["FOOD", "CULTURE"],
    coordinates: { lat: 45.6423, lng: 25.5892 },
    description:
      "A reliable central Brașov food stop for Romanian comfort dishes when the route has burned through snack reserves.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 6,
    touristyLevel: 7,
    estimatedCost: { min: 10, max: 25, currency: "EUR" },
    estimatedVisitTime: "1-1.5 hours",
    tips: [
      "Reserve or go slightly off-peak.",
      "Good after Tâmpa or before an evening old-town walk.",
      "Share plates if you want to sample more."
    ],
    nearby: ["piata-sfatului", "tampa", "croitoria-cafea", "belvedere-brasov"],
    googleMapsUrl: directions(45.6423, 25.5892),
    website: "https://laceaun.com/",
    images: [
      img("photo-1555396273-367ea4eb4db5", "ixlib=rb-4.0.3"),
      img("photo-1546069901-ba9599a7e63c", "ixlib=rb-4.0.3")
    ],
    bestTime: "Lunch or early dinner",
    parkingInfo: "Central pedestrian area; park outside and walk.",
    routeNote: "Comfort-food checkpoint in Brașov.",
    scenicValue: 4
  },
  {
    id: "croitoria-cafea",
    name: "Croitoria de Cafea",
    city: "Brașov",
    day: 2,
    category: ["COFFEE", "HIDDEN GEM", "FOOD"],
    coordinates: { lat: 45.6479, lng: 25.5966 },
    description:
      "A specialty coffee hideout with local texture, good for a slow morning before the castle loop.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 6,
    touristyLevel: 3,
    estimatedCost: { min: 3, max: 12, currency: "EUR" },
    estimatedVisitTime: "25-50 min",
    tips: [
      "Best before leaving Brașov for Bran/Râșnov.",
      "Small, calm, and more local-feeling than square terraces.",
      "Pair with a short old-town walk."
    ],
    nearby: ["piata-sfatului", "tampa", "la-ceaun", "belvedere-brasov"],
    googleMapsUrl: directions(45.6479, 25.5966),
    images: [
      img("photo-1495474472287-4d71bcdd2085", "ixlib=rb-4.0.3"),
      img("photo-1514432324607-a09d9b4aefdd", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning",
    parkingInfo: "Street parking nearby varies; walk if staying central.",
    routeNote: "Coffee before the castle loop.",
    scenicValue: 4
  },
  {
    id: "rasnov-fortress",
    name: "Râșnov Fortress",
    city: "Râșnov",
    day: 3,
    category: ["CASTLES", "VIEWPOINTS", "PHOTO SPOT", "SCENIC"],
    coordinates: { lat: 45.5906, lng: 25.4687 },
    description:
      "A hilltop fortress above the valley. Even when restoration limits access, the setting and views still make it a smart route stop.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 8,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 8, currency: "EUR" },
    estimatedVisitTime: "45 min-1.5 hours",
    tips: [
      "Check current access before planning around an interior visit.",
      "Works well between Brașov and Bran.",
      "The viewpoint value is high even if time is short."
    ],
    nearby: ["bran-castle", "brasov", "belvedere-brasov", "bran-parking"],
    googleMapsUrl: directions(45.5906, 25.4687),
    images: [
      img("photo-1469474968028-56623f02e42e", "ixlib=rb-4.0.3"),
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3")
    ],
    bestTime: "Clear afternoon",
    parkingInfo: "Use signed parking below; access can involve walking or shuttle depending on operations.",
    routeNote: "Natural stop before Bran Castle.",
    scenicValue: 8
  },
  {
    id: "bran-castle",
    name: "Bran Castle",
    city: "Bran",
    day: 3,
    category: ["CASTLES", "MUST DO", "PHOTO SPOT", "CULTURE"],
    coordinates: { lat: 45.5152, lng: 25.3672 },
    description:
      "Romania's most famous castle stop: dramatic exterior, tight interior paths, Dracula mythology, and a high-energy village scene below.",
    mustDo: true,
    fameLevel: 10,
    wonderLevel: 9,
    touristyLevel: 10,
    estimatedCost: { min: 14, max: 28, currency: "EUR" },
    estimatedVisitTime: "1.5-3 hours",
    tips: [
      "Buy tickets ahead in peak season.",
      "Arrive early or late to soften the crowd hit.",
      "The best exterior photos are often from just outside the main flow."
    ],
    nearby: ["bran-parking", "fundata", "sirnea", "rasnov-fortress"],
    googleMapsUrl: directions(45.5152, 25.3672),
    website: "https://bran-castle.com/",
    images: [
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3"),
      img("photo-1464822759023-fed622ff2c3b", "ixlib=rb-4.0.3")
    ],
    bestTime: "Opening time, or late afternoon for exterior light",
    parkingInfo: "Use paid lots in Bran village; expect congestion around the castle.",
    routeNote: "The famous anchor of the Brașov castle loop.",
    scenicValue: 9
  },
  {
    id: "bran-parking",
    name: "Bran Castle Parking",
    city: "Bran",
    day: 3,
    category: ["PARKING"],
    coordinates: { lat: 45.5166, lng: 25.3685 },
    description:
      "Practical paid parking near the castle approach. Save this instead of improvising in peak traffic.",
    mustDo: false,
    fameLevel: 4,
    wonderLevel: 2,
    touristyLevel: 8,
    estimatedCost: { min: 2, max: 8, currency: "EUR" },
    estimatedVisitTime: "As needed",
    tips: [
      "Have card and cash as backup.",
      "Arrive early for easier access.",
      "Walk the final stretch rather than chasing a perfect spot."
    ],
    nearby: ["bran-castle", "fundata", "sirnea", "rasnov-fortress"],
    googleMapsUrl: directions(45.5166, 25.3685),
    images: [
      img("photo-1483728642387-6c3bdd6c93e5", "ixlib=rb-4.0.3"),
      img("photo-1483728642387-6c3bdd6c93e5", "ixlib=rb-4.0.3")
    ],
    bestTime: "Before castle opening",
    parkingInfo: "This is the parking stop.",
    routeNote: "Practical stop for Bran.",
    scenicValue: 2
  },
  {
    id: "fundata",
    name: "Fundata",
    city: "Fundata",
    day: 3,
    category: ["SCENIC", "VIEWPOINTS", "HIDDEN GEM", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 45.453, lng: 25.3006 },
    description:
      "Romania in wide-screen mode: rolling highland meadows, mountain ridges, quiet guesthouses, and roads that beg for slow driving.",
    mustDo: true,
    fameLevel: 7,
    wonderLevel: 10,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 20, currency: "EUR" },
    estimatedVisitTime: "1.5-4 hours",
    tips: [
      "Save daylight for this drive; the scenery is the activity.",
      "Stop only where it is safe and respectful.",
      "Bring layers; mountain weather changes quickly."
    ],
    nearby: ["sirnea", "bran-castle", "moieciu-scenic-road", "bran-parking"],
    googleMapsUrl: directions(45.453, 25.3006),
    images: [
      img("photo-1464822759023-fed622ff2c3b", "ixlib=rb-4.0.3"),
      img("photo-1501785888041-af3ef285b470", "ixlib=rb-4.0.3")
    ],
    bestTime: "Golden hour or clear morning",
    parkingInfo: "Roadside pull-offs are informal; never block village lanes.",
    routeNote: "Scenic crown of the Bran highlands.",
    scenicValue: 10
  },
  {
    id: "sirnea",
    name: "Șirnea",
    city: "Șirnea",
    day: 3,
    category: ["SCENIC", "HIDDEN GEM", "VIEWPOINTS", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 45.4818, lng: 25.258 },
    description:
      "A peaceful mountain village with big-sky views and a slower rhythm. It feels less like a stop and more like a deep exhale.",
    mustDo: true,
    fameLevel: 6,
    wonderLevel: 10,
    touristyLevel: 3,
    estimatedCost: { min: 0, max: 18, currency: "EUR" },
    estimatedVisitTime: "1-3 hours",
    tips: [
      "Best enjoyed without rushing.",
      "Respect private land and village life.",
      "Cloud breaks can create spectacular photo windows."
    ],
    nearby: ["fundata", "moieciu-scenic-road", "bran-castle", "bran-parking"],
    googleMapsUrl: directions(45.4818, 25.258),
    images: [
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3"),
      img("photo-1470770841072-f978cf4d019e", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning mist or sunset",
    parkingInfo: "Tiny village lanes; use obvious pull-offs and keep access open.",
    routeNote: "Quiet scenic counterpoint to Bran.",
    scenicValue: 10
  },
  {
    id: "moieciu-scenic-road",
    name: "Moieciu Scenic Road",
    city: "Moieciu",
    day: 3,
    category: ["SCENIC", "PHOTO SPOT", "HIDDEN GEM"],
    coordinates: { lat: 45.4925, lng: 25.324 },
    description:
      "A curving mountain-road connector through villages, meadows, and big Bucegi/Piatra Craiului views.",
    mustDo: false,
    fameLevel: 5,
    wonderLevel: 9,
    touristyLevel: 3,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "30-90 min",
    tips: [
      "Drive slowly and let the route be the point.",
      "Avoid stopping on blind curves.",
      "Use it as a scenic reset after Bran crowds."
    ],
    nearby: ["fundata", "sirnea", "bran-castle", "bran-parking"],
    googleMapsUrl: directions(45.4925, 25.324),
    images: [
      img("photo-1469474968028-56623f02e42e", "ixlib=rb-4.0.3"),
      img("photo-1483728642387-6c3bdd6c93e5", "ixlib=rb-4.0.3")
    ],
    bestTime: "Clear afternoon or golden hour",
    parkingInfo: "Only use safe pull-offs; village roads are narrow.",
    routeNote: "Route-aware scenic detour between Bran and Fundata.",
    scenicValue: 9
  },
  {
    id: "poiana-brasov",
    name: "Poiana Brașov",
    city: "Brașov",
    day: 2,
    category: ["RELAX", "SCENIC", "FOOD"],
    coordinates: { lat: 45.5954, lng: 25.5522 },
    description:
      "A mountain resort pocket above Brașov with forest roads, terraces, and a more relaxed alpine feel.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 7,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 30, currency: "EUR" },
    estimatedVisitTime: "1-2.5 hours",
    tips: [
      "Good if you want forest air without leaving the Brașov orbit.",
      "Restaurant options are easier here than on rural scenic roads.",
      "In winter, traffic and ski crowds change the rhythm."
    ],
    nearby: ["brasov", "belvedere-brasov", "tampa", "rasnov-fortress"],
    googleMapsUrl: directions(45.5954, 25.5522),
    images: [
      img("photo-1501785888041-af3ef285b470", "ixlib=rb-4.0.3"),
      img("photo-1441974231531-c6227db76b6e", "ixlib=rb-4.0.3")
    ],
    bestTime: "Lunch detour or late afternoon",
    parkingInfo: "Resort lots are available but busier during ski season.",
    routeNote: "Optional alpine detour from Brașov.",
    scenicValue: 7
  },
  {
    id: "otopeni-airport",
    name: "Henri Coandă Airport",
    city: "Otopeni",
    day: 1,
    category: ["PARKING", "CITY"],
    coordinates: { lat: 44.5711, lng: 26.085 },
    description:
      "The trip gateway: land, pick up the car, and aim straight for the mountains instead of entering Bucharest traffic.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 2,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 20, currency: "EUR" },
    estimatedVisitTime: "45-90 min for airport flow and car pickup/return",
    tips: [
      "Keep license, card, and booking details easy to reach.",
      "Photograph the rental car before leaving the lot.",
      "On 8 June, leave Bucharest around 17:00-17:15 for the 20:25 flight."
    ],
    nearby: ["therme-bucuresti", "bucharest", "herastrau", "piata-unirii"],
    googleMapsUrl: directions(44.5711, 26.085),
    website: "https://www.bucharestairports.ro/en",
    images: [
      img("photo-1436491865332-7a61a109cc05", "ixlib=rb-4.0.3"),
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3")
    ],
    bestTime: "Arrival on 2 June and return on 8 June",
    parkingInfo: "Rental car pickup and return are airport-based; check the exact company desk.",
    routeNote: "Trip start/end point from the PPTX itinerary.",
    scenicValue: 1
  },
  {
    id: "ploiesti-route-stop",
    name: "Ploiești Route Checkpoint",
    city: "Ploiești",
    day: 1,
    category: ["PARKING", "FOOD"],
    coordinates: { lat: 44.9367, lng: 26.0129 },
    description:
      "A practical waypoint on the Otopeni-to-Brașov drive. Not a destination, but useful for fuel, snacks, and route awareness.",
    mustDo: false,
    fameLevel: 4,
    wonderLevel: 2,
    touristyLevel: 2,
    estimatedCost: { min: 0, max: 15, currency: "EUR" },
    estimatedVisitTime: "10-25 min if needed",
    tips: [
      "Use it only if the group needs fuel, coffee, or a reset.",
      "After Ploiești, the road starts feeling more like the mountain transfer.",
      "Do not spend real sightseeing energy here on arrival day."
    ],
    nearby: ["sinaia", "predeal", "otopeni-airport", "peles-castle"],
    googleMapsUrl: directions(44.9367, 26.0129),
    images: [
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3"),
      img("photo-1483728642387-6c3bdd6c93e5", "ixlib=rb-4.0.3")
    ],
    bestTime: "Arrival transfer only if needed",
    parkingInfo: "Use gas station parking rather than hunting central spots.",
    routeNote: "Practical checkpoint from the PPTX route: Otopeni → Ploiești → Sinaia → Predeal → Brașov.",
    scenicValue: 2
  },
  {
    id: "predeal",
    name: "Predeal",
    city: "Predeal",
    day: 1,
    category: ["SCENIC", "COFFEE", "PARKING"],
    coordinates: { lat: 45.5053, lng: 25.5781 },
    description:
      "A mountain-town checkpoint before Brașov. Good for a short stretch, coffee, and the first proper Transylvania feeling.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 5,
    touristyLevel: 5,
    estimatedCost: { min: 0, max: 12, currency: "EUR" },
    estimatedVisitTime: "15-45 min",
    tips: [
      "Use it as a quick road break, not a main stop.",
      "Weather can change quickly over the pass.",
      "If arrival day is running late, continue straight to Brașov."
    ],
    nearby: ["brasov", "sinaia", "peles-castle", "poiana-brasov"],
    googleMapsUrl: directions(45.5053, 25.5781),
    images: [
      img("photo-1464822759023-fed622ff2c3b", "ixlib=rb-4.0.3"),
      img("photo-1501785888041-af3ef285b470", "ixlib=rb-4.0.3")
    ],
    bestTime: "Arrival day road break",
    parkingInfo: "Use obvious cafe or roadside parking only for short stops.",
    routeNote: "Last mountain checkpoint before Brașov.",
    scenicValue: 6
  },
  {
    id: "strada-sforii",
    name: "Strada Sforii",
    city: "Brașov",
    day: 1,
    category: ["PHOTO SPOT", "HIDDEN GEM", "CITY"],
    coordinates: { lat: 45.6419, lng: 25.5882 },
    description:
      "One of Brașov's narrowest and most playful old-town lanes. It is quick, photogenic, and perfect for a light arrival walk.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 6,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "10-20 min",
    tips: [
      "Pair it with Piața Sfatului and the Black Church exterior.",
      "It is more fun as a tiny discovery than as a destination.",
      "Early morning or late evening is calmer."
    ],
    nearby: ["piata-sfatului", "black-church", "catherine-gate", "tampa"],
    googleMapsUrl: directions(45.6419, 25.5882),
    images: [
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3"),
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3")
    ],
    bestTime: "Arrival evening or slow morning",
    parkingInfo: "Pedestrian old town; park outside the center and walk.",
    routeNote: "PPTX arrival walk stop.",
    scenicValue: 5
  },
  {
    id: "black-church",
    name: "Black Church",
    city: "Brașov",
    day: 1,
    category: ["CULTURE", "PHOTO SPOT", "CITY", "MUST DO"],
    coordinates: { lat: 45.6408, lng: 25.5887 },
    description:
      "Brașov's Gothic anchor beside the main square. Even from outside, it gives the old town its scale and gravity.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 8,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 6, currency: "EUR" },
    estimatedVisitTime: "20-60 min",
    tips: [
      "The PPTX suggests seeing it from outside on arrival day.",
      "If open and the group has energy, the interior is a compact add-on.",
      "Best paired with Piața Sfatului and Strada Sforii."
    ],
    nearby: ["piata-sfatului", "strada-sforii", "catherine-gate", "tampa"],
    googleMapsUrl: directions(45.6408, 25.5887),
    images: [
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3"),
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning or arrival evening exterior",
    parkingInfo: "No need to drive into the core; old town is walkable.",
    routeNote: "Arrival and Brașov slow-day landmark from the PPTX.",
    scenicValue: 7
  },
  {
    id: "catherine-gate",
    name: "Catherine's Gate",
    city: "Brașov",
    day: 2,
    category: ["CULTURE", "PHOTO SPOT", "CITY"],
    coordinates: { lat: 45.6403, lng: 25.5854 },
    description:
      "A compact medieval gate and easy old-town detail stop on the Brașov slow day.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 6,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "10-25 min",
    tips: [
      "Use it as part of a walking loop with the old walls.",
      "Good low-effort photo stop.",
      "Do not over-plan it; let it be a quick texture stop."
    ],
    nearby: ["brasov-walls", "black-church", "strada-sforii", "piata-sfatului"],
    googleMapsUrl: directions(45.6403, 25.5854),
    images: [
      img("photo-1518005020951-eccb494ad742", "ixlib=rb-4.0.3"),
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning walking loop",
    parkingInfo: "Walk from the old center.",
    routeNote: "Brașov slow-day walking stop from the PPTX.",
    scenicValue: 5
  },
  {
    id: "brasov-walls",
    name: "Brașov Old Walls",
    city: "Brașov",
    day: 2,
    category: ["CULTURE", "VIEWPOINTS", "PHOTO SPOT"],
    coordinates: { lat: 45.6414, lng: 25.5853 },
    description:
      "Old fortification fragments and hillside edges that make Brașov feel layered, not just postcard-pretty.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 7,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "25-60 min",
    tips: [
      "Fold this into the Catherine's Gate and old-town loop.",
      "Great if the group wants photos without a full Tâmpa hike yet.",
      "Wear comfortable shoes; small climbs add up."
    ],
    nearby: ["catherine-gate", "black-church", "strada-sforii", "tampa"],
    googleMapsUrl: directions(45.6414, 25.5853),
    images: [
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3"),
      img("photo-1469474968028-56623f02e42e", "ixlib=rb-4.0.3")
    ],
    bestTime: "Late morning or golden hour",
    parkingInfo: "Walk from central Brașov.",
    routeNote: "Brașov slow-day walls/mura stop from the PPTX.",
    scenicValue: 7
  },
  {
    id: "piata-unirii",
    name: "Piața Unirii",
    city: "Bucharest",
    day: 5,
    category: ["CITY", "PHOTO SPOT", "CULTURE"],
    coordinates: { lat: 44.4276, lng: 26.1039 },
    description:
      "A huge central square and boulevard node that frames Bucharest's monumental side between Parliament and the old center.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 5,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "15-40 min",
    tips: [
      "Use it as a connector, not a long stop.",
      "Works naturally after Parliament.",
      "Traffic is intense, so crossing and photos need patience."
    ],
    nearby: ["palace-parliament", "lipscani", "carturesti-carusel", "caru-cu-bere"],
    googleMapsUrl: directions(44.4276, 26.1039),
    images: [
      img("photo-1519501025264-65ba15a82390", "ixlib=rb-4.0.3"),
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3")
    ],
    bestTime: "After Parliament, before old town",
    parkingInfo: "Do not use a car for this central loop if avoidable.",
    routeNote: "Bucharest monumental-day connector from the PPTX.",
    scenicValue: 4
  },
  {
    id: "carturesti-carusel",
    name: "Cărturești Carusel",
    city: "Bucharest",
    day: 5,
    category: ["CULTURE", "PHOTO SPOT", "HIDDEN GEM", "COFFEE"],
    coordinates: { lat: 44.4318, lng: 26.1015 },
    description:
      "A bright, theatrical bookstore in the old center. Easy to slot between Calea Victoriei, Lipscani, and dinner.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 20, currency: "EUR" },
    estimatedVisitTime: "25-50 min",
    tips: [
      "It is photogenic, but be considerate inside.",
      "Good rain or heat escape in the central walk.",
      "Pair it with Old Town rather than making a separate transfer."
    ],
    nearby: ["lipscani", "caru-cu-bere", "piata-unirii", "calea-victoriei"],
    googleMapsUrl: directions(44.4318, 26.1015),
    website: "https://carturesti.ro/librarii/carturesti-carusel-2",
    images: [
      img("photo-1529156069898-49953e39b3ac", "ixlib=rb-4.0.3"),
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3")
    ],
    bestTime: "Late afternoon or rainy break",
    parkingInfo: "Old Town is best on foot.",
    routeNote: "Bucharest day stop from the PPTX.",
    scenicValue: 5
  },
  {
    id: "village-museum",
    name: "Village Museum",
    city: "Bucharest",
    day: 6,
    category: ["CULTURE", "RELAX", "PHOTO SPOT"],
    coordinates: { lat: 44.4738, lng: 26.0767 },
    description:
      "An open-air museum beside Herăstrău Park, showing traditional houses and village architecture from across Romania.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 6,
    estimatedCost: { min: 4, max: 10, currency: "EUR" },
    estimatedVisitTime: "1.5-2.5 hours",
    tips: [
      "Best on the relaxed Bucharest day.",
      "Pair it with Herăstrău and Arcul de Triumf.",
      "Good cultural stop without the heaviness of another monument."
    ],
    nearby: ["herastrau", "arcul-triumf", "therme-bucuresti", "calea-victoriei"],
    googleMapsUrl: directions(44.4738, 26.0767),
    website: "https://muzeul-satului.ro/",
    images: [
      img("photo-1441974231531-c6227db76b6e", "ixlib=rb-4.0.3"),
      img("photo-1500534314209-a25ddb2bd429", "ixlib=rb-4.0.3")
    ],
    bestTime: "Morning or early afternoon",
    parkingInfo: "Use rideshare or park around Herăstrău if driving is unavoidable.",
    routeNote: "Relaxed Bucharest day stop from the PPTX.",
    scenicValue: 6
  },
  {
    id: "arcul-triumf",
    name: "Arcul de Triumf",
    city: "Bucharest",
    day: 6,
    category: ["CULTURE", "PHOTO SPOT", "CITY"],
    coordinates: { lat: 44.4674, lng: 26.0783 },
    description:
      "Bucharest's triumphal arch, close to Herăstrău and the Village Museum. Quick, iconic, and easy to fold into the north-city loop.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 5,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "10-25 min",
    tips: [
      "Treat it as a quick photo stop.",
      "Combine it with Herăstrău, not downtown.",
      "Traffic circles make casual stopping awkward; use nearby walking paths."
    ],
    nearby: ["village-museum", "herastrau", "therme-bucuresti", "calea-victoriei"],
    googleMapsUrl: directions(44.4674, 26.0783),
    images: [
      img("photo-1487958449943-2429e8be8625", "ixlib=rb-4.0.3"),
      img("photo-1519501025264-65ba15a82390", "ixlib=rb-4.0.3")
    ],
    bestTime: "Before or after Herăstrău",
    parkingInfo: "Better by taxi/rideshare or as part of the park walk.",
    routeNote: "Relaxed Bucharest day stop from the PPTX.",
    scenicValue: 4
  }
];

export const locationById = new Map(locations.map((location) => [location.id, location]));
