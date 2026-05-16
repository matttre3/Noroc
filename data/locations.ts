import type { Category, Location } from "@/types/trip";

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

const makeLocation = (location: Omit<Location, "googleMapsUrl">): Location => ({
  ...location,
  googleMapsUrl: directions(location.coordinates.lat, location.coordinates.lng)
});

export const locations: Location[] = [
  makeLocation({
    id: "bucharest",
    name: "Bucarest",
    city: "Bucarest",
    day: 4,
    category: ["CITY", "CULTURE", "NIGHTLIFE"],
    coordinates: { lat: 44.4268, lng: 26.1025 },
    description:
      "Capitale piena di contrasti: boulevard monumentali, angoli Belle Epoque, parchi grandi e un centro storico comodo per una sera vivace.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 35, currency: "EUR" },
    estimatedVisitTime: "Mezza giornata / 1 giorno",
    tips: [
      "Per attraversare la città conviene Bolt/Uber: il traffico cambia velocemente.",
      "Tenere il centro come base e poi spostarsi verso parchi o Therme.",
      "Lipscani è perfetta a piccole dosi, soprattutto la sera."
    ],
    nearby: ["calea-victoriei", "romanian-athenaeum", "stavropoleos-monastery", "cec-palace"],
    bestTime: "Tardo pomeriggio e sera",
    parkingInfo: "Meglio parcheggi centrali o rideshare: girare in auto nel centro fa perdere tempo.",
    routeNote: "Base urbana del viaggio e punto pratico per gli ultimi giorni.",
    scenicValue: 6
  }),
  makeLocation({
    id: "calea-victoriei",
    name: "Calea Victoriei",
    city: "Bucarest",
    day: 5,
    category: ["CITY", "CULTURE", "PHOTO SPOT", "FOOD"],
    coordinates: { lat: 44.4397, lng: 26.0963 },
    description:
      "La passeggiata più elegante di Bucarest: palazzi, caffè, musei e scorci fotogenici senza bisogno di pianificare troppo.",
    mustDo: true,
    fameLevel: 8,
    wonderLevel: 8,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 18, currency: "EUR" },
    estimatedVisitTime: "1,5-3 ore",
    tips: [
      "Camminarla da nord a sud dà una bella progressione urbana.",
      "Le vie laterali sono buone per caffè più tranquilli.",
      "Nel weekend può diventare pedonale e molto viva."
    ],
    nearby: ["romanian-athenaeum", "cec-palace", "macca-vilacrosse-passage", "lipscani"],
    bestTime: "Golden hour o pomeriggio del weekend",
    parkingInfo: "Usare garage o parcheggi a pagamento vicini, non cercare il posto perfetto.",
    routeNote: "Asse centrale per collegare Athenaeum, CEC e centro storico.",
    scenicValue: 8
  }),
  makeLocation({
    id: "romanian-athenaeum",
    name: "Ateneo Romeno",
    city: "Bucarest",
    day: 5,
    category: ["CULTURE", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 44.441, lng: 26.0977 },
    description:
      "Sala da concerto iconica con cupola, colonne e un giardino frontale molto pulito per foto rapide.",
    mustDo: true,
    fameLevel: 8,
    wonderLevel: 9,
    touristyLevel: 5,
    estimatedCost: { min: 0, max: 12, currency: "EUR" },
    estimatedVisitTime: "30-60 min",
    tips: [
      "Controllare il programma se volete un concerto serale memorabile.",
      "La foto migliore è dal giardino davanti.",
      "Ha senso insieme a Calea Victoriei, non come spostamento separato."
    ],
    nearby: ["calea-victoriei", "origo-coffee", "cismigiu", "cec-palace"],
    website: "https://www.fge.org.ro/",
    bestTime: "Mattina per foto calme, sera per concerti",
    parkingInfo: "Parcheggi a pagamento in zona, ma meglio arrivare a piedi o taxi.",
    routeNote: "Highlight elegante nella passeggiata centrale.",
    scenicValue: 8
  }),
  makeLocation({
    id: "lipscani",
    name: "Lipscani / Centro storico",
    city: "Bucarest",
    day: 4,
    category: ["NIGHTLIFE", "CITY", "FOOD", "PHOTO SPOT"],
    coordinates: { lat: 44.4318, lng: 26.1001 },
    description:
      "Reticolo di strade, terrazze, cortili e locali. Molto turistico, ma perfetto per una prima sera senza complicarsi.",
    mustDo: false,
    fameLevel: 9,
    wonderLevel: 6,
    touristyLevel: 9,
    estimatedCost: { min: 8, max: 35, currency: "EUR" },
    estimatedVisitTime: "1-3 ore",
    tips: [
      "Scegliere un posto buono per cena invece di vagare affamati.",
      "Tenere d'occhio borse e telefoni nelle vie più dense.",
      "Prima serata è più piacevole di notte fonda."
    ],
    nearby: ["stavropoleos-monastery", "carturesti-carusel", "macca-vilacrosse-passage", "caru-cu-bere"],
    bestTime: "Sera presto",
    parkingInfo: "Non lottare con il parcheggio in centro storico: taxi o garage centrale.",
    routeNote: "Add-on serale dopo arrivo o monumenti.",
    scenicValue: 6
  }),
  makeLocation({
    id: "palace-parliament",
    name: "Palazzo del Parlamento",
    city: "Bucarest",
    day: 5,
    category: ["CULTURE", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 44.4275, lng: 26.0875 },
    description:
      "Enorme, controverso, impossibile da ignorare. Anche solo da fuori spiega la scala monumentale di Bucarest.",
    mustDo: true,
    fameLevel: 10,
    wonderLevel: 8,
    touristyLevel: 8,
    estimatedCost: { min: 0, max: 16, currency: "EUR" },
    estimatedVisitTime: "45 min fuori / 1,5-2 ore con tour",
    tips: [
      "Prenotare se volete entrare.",
      "Portare documento per i tour ufficiali.",
      "Se la giornata è piena, l'esterno basta."
    ],
    nearby: ["cec-palace", "cismigiu", "calea-victoriei", "stavropoleos-monastery"],
    website: "https://cic.cdep.ro/",
    bestTime: "Mattina per tour, tramonto per esterno",
    parkingInfo: "Parcheggi a pagamento intorno a Izvor e Piața Constituției.",
    routeNote: "Tappa monumentale prima del cluster CEC/Old Town.",
    scenicValue: 7
  }),
  makeLocation({
    id: "therme-bucuresti",
    name: "Therme București",
    city: "Balotești",
    day: 6,
    category: ["RELAX", "MUST DO"],
    coordinates: { lat: 44.6039, lng: 26.0787 },
    description:
      "Grande complesso termale vicino all'aeroporto: piscine calde, palme, saune e reset perfetto se piove o siete stanchi.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 8,
    touristyLevel: 8,
    estimatedCost: { min: 18, max: 45, currency: "EUR" },
    estimatedVisitTime: "3-5 ore",
    tips: [
      "Andare presto o tardi per evitare il picco famiglie.",
      "Costume e ciabatte in borsa facile da prendere.",
      "È lo swap migliore se il meteo rovina i piani."
    ],
    nearby: ["bucharest", "herastrau", "otopeni-airport", "calea-victoriei"],
    website: "https://therme.ro/",
    bestTime: "Pioggia, tarda sera o reset pre-partenza",
    parkingInfo: "Parcheggio grande in loco.",
    routeNote: "Pulsante reset vicino a Otopeni.",
    scenicValue: 5
  }),
  makeLocation({
    id: "herastrau",
    name: "Parco Herăstrău",
    city: "Bucarest",
    day: 6,
    category: ["RELAX", "FOOD", "PHOTO SPOT"],
    coordinates: { lat: 44.47, lng: 26.0822 },
    description:
      "Grande parco sul lago, buono per decomprimere dopo traffico e monumenti.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 6,
    touristyLevel: 5,
    estimatedCost: { min: 0, max: 22, currency: "EUR" },
    estimatedVisitTime: "1-2 ore",
    tips: [
      "Usarlo quando la città sembra troppo rumorosa.",
      "Le terrazze sul lago funzionano per pranzo lento.",
      "Sta bene prima o dopo Village Museum."
    ],
    nearby: ["village-museum", "arcul-triumf", "therme-bucuresti", "calea-victoriei"],
    bestTime: "Tarda mattina o tramonto",
    parkingInfo: "Parcheggi a pagamento intorno al parco, weekend più pieno.",
    routeNote: "Buffer verde nel giorno rilassato.",
    scenicValue: 6
  }),
  makeLocation({
    id: "origo-coffee",
    name: "Origo Coffee",
    city: "Bucarest",
    day: 5,
    category: ["COFFEE", "FOOD", "HIDDEN GEM"],
    coordinates: { lat: 44.4334, lng: 26.0945 },
    description:
      "Specialty coffee solido e centrale, perfetto per decidere la prossima mossa senza perdere ritmo.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 6,
    touristyLevel: 4,
    estimatedCost: { min: 3, max: 12, currency: "EUR" },
    estimatedVisitTime: "25-45 min",
    tips: [
      "Ottimo anchor mattutino prima di Calea Victoriei.",
      "Spazio piccolo: non contare su lunghe soste.",
      "Prendere chicchi se volete un souvenir utile."
    ],
    nearby: ["calea-victoriei", "romanian-athenaeum", "cismigiu", "lipscani"],
    website: "https://origocoffee.ro/",
    bestTime: "Mattina",
    parkingInfo: "Parcheggio scarso: meglio a piedi dal centro.",
    routeNote: "Checkpoint caffeina nel loop centrale.",
    scenicValue: 4
  }),
  makeLocation({
    id: "cismigiu",
    name: "Giardini Cișmigiu",
    city: "Bucarest",
    day: 5,
    category: ["RELAX", "PHOTO SPOT", "HIDDEN GEM"],
    coordinates: { lat: 44.4368, lng: 26.0901 },
    description:
      "Giardino storico romantico e centrale, utile come pausa all'ombra tra monumenti.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 6,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 6, currency: "EUR" },
    estimatedVisitTime: "30-75 min",
    tips: [
      "Buono con un caffè da asporto.",
      "Il lago è la parte più calma.",
      "Perfetto se il gruppo vuole rallentare."
    ],
    nearby: ["palace-parliament", "calea-victoriei", "romanian-athenaeum", "origo-coffee"],
    bestTime: "Mattina o tardo pomeriggio",
    parkingInfo: "Parcheggio centrale a pagamento e poi a piedi.",
    routeNote: "Pausa a bassa frizione nel centro.",
    scenicValue: 5
  }),
  makeLocation({
    id: "caru-cu-bere",
    name: "Caru' cu Bere",
    city: "Bucarest",
    day: 5,
    category: ["FOOD", "CULTURE", "NIGHTLIFE"],
    coordinates: { lat: 44.4317, lng: 26.0989 },
    description:
      "Birreria storica con interni scenografici e piatti romeni classici. Turistica, sì, ma memorabile.",
    mustDo: false,
    fameLevel: 9,
    wonderLevel: 7,
    touristyLevel: 9,
    estimatedCost: { min: 14, max: 35, currency: "EUR" },
    estimatedVisitTime: "1-2 ore",
    tips: [
      "Prenotare se volete cenare lì.",
      "Meglio come pasto vivace di prima sera.",
      "L'interno è parte dell'esperienza."
    ],
    nearby: ["lipscani", "stavropoleos-monastery", "carturesti-carusel", "macca-vilacrosse-passage"],
    website: "https://www.carucubere.ro/",
    bestTime: "Cena",
    parkingInfo: "Centro storico: meglio taxi o camminata.",
    routeNote: "Cena scenografica dopo il cluster centrale.",
    scenicValue: 5
  }),
  makeLocation({
    id: "sinaia",
    name: "Sinaia",
    city: "Sinaia",
    day: 4,
    category: ["SCENIC", "RELAX", "CITY"],
    coordinates: { lat: 45.35, lng: 25.55 },
    description:
      "Località montana elegante tra foreste, architettura reale e pausa naturale tra Brașov e Bucarest.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 25, currency: "EUR" },
    estimatedVisitTime: "1-3 ore",
    tips: [
      "Nel weekend la Valle di Prahova può bloccarsi.",
      "Abbinarla stretta a Peleș.",
      "Usare parcheggi a pagamento vicino alle attrazioni."
    ],
    nearby: ["peles-castle", "cantacuzino-castle", "brasov", "poiana-brasov"],
    bestTime: "Mattina o tardo pomeriggio",
    parkingInfo: "Parcheggi a pagamento vicino a Peleș e in centro.",
    routeNote: "Pausa naturale nel trasferimento verso Bucarest.",
    scenicValue: 8
  }),
  makeLocation({
    id: "peles-castle",
    name: "Castello di Peleș",
    city: "Sinaia",
    day: 4,
    category: ["CASTLES", "MUST DO", "PHOTO SPOT", "CULTURE"],
    coordinates: { lat: 45.3601, lng: 25.5426 },
    description:
      "Castello da fiaba nel bosco: esterno fortissimo, interni ricchi e una delle tappe più fotogeniche del viaggio.",
    mustDo: true,
    fameLevel: 10,
    wonderLevel: 10,
    touristyLevel: 8,
    estimatedCost: { min: 10, max: 30, currency: "EUR" },
    estimatedVisitTime: "1,5-3 ore",
    tips: [
      "Arrivare presto per foto e code più leggere.",
      "Controllare orari e chiusure.",
      "Non saltare la passeggiata esterna anche se non entrate."
    ],
    nearby: ["sinaia", "cantacuzino-castle", "brasov", "poiana-brasov"],
    website: "https://peles.ro/",
    bestTime: "Apertura o tardo pomeriggio per l'esterno",
    parkingInfo: "Parcheggio a pagamento sotto il complesso, poi salita a piedi.",
    routeNote: "Tappa regina del trasferimento Brașov-Bucarest.",
    scenicValue: 10
  }),
  makeLocation({
    id: "cantacuzino-castle",
    name: "Castello Cantacuzino",
    city: "Bușteni",
    day: 4,
    category: ["CASTLES", "VIEWPOINTS", "PHOTO SPOT", "FOOD"],
    coordinates: { lat: 45.4134, lng: 25.5372 },
    description:
      "Terrazze, vista sui Bucegi e atmosfera elegante. Funziona come deviazione pranzo/caffè se c'è tempo.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 8,
    touristyLevel: 7,
    estimatedCost: { min: 8, max: 28, currency: "EUR" },
    estimatedVisitTime: "1-2 ore",
    tips: [
      "Vale di più con cielo limpido.",
      "Alternativa più leggera se Peleș è ingestibile.",
      "La terrazza è il premio principale."
    ],
    nearby: ["peles-castle", "sinaia", "brasov", "poiana-brasov"],
    website: "https://www.cantacuzinocastle.com/",
    bestTime: "Mezzogiorno limpido o golden hour",
    parkingInfo: "Parcheggio in loco, più semplice del centro di Bușteni.",
    routeNote: "Extra scenico nella Valle di Prahova.",
    scenicValue: 9
  }),
  makeLocation({
    id: "brasov",
    name: "Brașov",
    city: "Brașov",
    day: 1,
    category: ["CITY", "SCENIC", "FOOD", "CULTURE", "MUST DO"],
    coordinates: { lat: 45.6427, lng: 25.5887 },
    description:
      "Base montana del viaggio: piazze colorate, colline boscose, strade sassoni e accesso facile a castelli e villaggi.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 9,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 35, currency: "EUR" },
    estimatedVisitTime: "Mezza giornata / 1 giorno",
    tips: [
      "Dormire centrale se volete uscire a piedi la sera.",
      "Usarla come base per Bran, Râșnov, Fundata e Șirnea.",
      "Premia il vagare più della checklist."
    ],
    nearby: ["piata-sfatului", "tampa", "la-ceaun", "croitoria-cafea", "belvedere-brasov"],
    bestTime: "Sera di arrivo e mattina lenta",
    parkingInfo: "Parcheggi centrali pieni: meglio aree a pagamento appena fuori dal nucleo storico.",
    routeNote: "Base principale in Transilvania.",
    scenicValue: 9
  }),
  makeLocation({
    id: "piata-sfatului",
    name: "Piața Sfatului",
    city: "Brașov",
    day: 1,
    category: ["CITY", "PHOTO SPOT", "FOOD", "MUST DO"],
    coordinates: { lat: 45.6426, lng: 25.5897 },
    description:
      "La piazza cartolina di Brașov, tra facciate colorate, Chiesa Nera e la scritta sulla collina.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 8,
    touristyLevel: 8,
    estimatedCost: { min: 0, max: 20, currency: "EUR" },
    estimatedVisitTime: "45 min-2 ore",
    tips: [
      "Andare presto per foto senza troppa gente.",
      "Usarla come ancora della passeggiata in centro.",
      "Guardare verso Tâmpa: inquadra tutta la scena."
    ],
    nearby: ["tampa", "la-ceaun", "croitoria-cafea", "belvedere-brasov"],
    bestTime: "Mattina o blue hour",
    parkingInfo: "Parcheggiare fuori dalla zona pedonale e camminare.",
    routeNote: "Punto di partenza/fine per Brașov.",
    scenicValue: 8
  }),
  makeLocation({
    id: "tampa",
    name: "Tâmpa",
    city: "Brașov",
    day: 2,
    category: ["VIEWPOINTS", "PHOTO SPOT", "SCENIC", "MUST DO"],
    coordinates: { lat: 45.6355, lng: 25.5914 },
    description:
      "La montagna sopra Brașov: a piedi o in cabinovia, il punto panoramico fa capire la città in un colpo.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 10,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 8, currency: "EUR" },
    estimatedVisitTime: "1,5-3 ore",
    tips: [
      "Controllare se la cabinovia è attiva.",
      "Portare acqua se salite a piedi.",
      "Tramonto bellissimo, ma scendere prima del buio vero."
    ],
    nearby: ["piata-sfatului", "belvedere-brasov", "la-ceaun", "croitoria-cafea"],
    bestTime: "Mattina limpida o tardo pomeriggio",
    parkingInfo: "Meglio partire a piedi dal centro.",
    routeNote: "Il belvedere più forte di Brașov.",
    scenicValue: 10
  }),
  makeLocation({
    id: "belvedere-brasov",
    name: "Belvedere Brașov",
    city: "Brașov",
    day: 2,
    category: ["VIEWPOINTS", "PHOTO SPOT", "SCENIC", "HIDDEN GEM"],
    coordinates: { lat: 45.6556, lng: 25.5862 },
    description:
      "Panorama rapido su Brașov senza fare un'escursione completa.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 8,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "15-35 min",
    tips: [
      "Ottimo micro-detour al tramonto.",
      "Può tirare vento anche con clima mite.",
      "Non bloccare la strada per fare foto."
    ],
    nearby: ["piata-sfatului", "tampa", "croitoria-cafea", "la-ceaun"],
    bestTime: "Tramonto",
    parkingInfo: "Piccoli slarghi: stop breve e rispettoso.",
    routeNote: "Vista rapida se resta energia.",
    scenicValue: 9
  }),
  makeLocation({
    id: "la-ceaun",
    name: "La Ceaun",
    city: "Brașov",
    day: 2,
    category: ["FOOD", "CULTURE"],
    coordinates: { lat: 45.6423, lng: 25.5892 },
    description:
      "Comfort food romeno in centro, molto comodo dopo Tâmpa o una passeggiata lunga.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 6,
    touristyLevel: 7,
    estimatedCost: { min: 10, max: 25, currency: "EUR" },
    estimatedVisitTime: "1-1,5 ore",
    tips: [
      "Prenotare o andare fuori picco.",
      "Buono per condividere piatti.",
      "Sta vicino alla maggior parte delle tappe del centro."
    ],
    nearby: ["piata-sfatului", "tampa", "croitoria-cafea", "belvedere-brasov"],
    website: "https://laceaun.com/",
    bestTime: "Pranzo o cena presto",
    parkingInfo: "Zona centrale: parcheggio fuori e camminata.",
    routeNote: "Checkpoint comfort food a Brașov.",
    scenicValue: 4
  }),
  makeLocation({
    id: "croitoria-cafea",
    name: "Croitoria de Cafea",
    city: "Brașov",
    day: 2,
    category: ["COFFEE", "HIDDEN GEM", "FOOD"],
    coordinates: { lat: 45.6479, lng: 25.5966 },
    description:
      "Specialty coffee con atmosfera locale, buono per una mattina lenta prima dei castelli.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 6,
    touristyLevel: 3,
    estimatedCost: { min: 3, max: 12, currency: "EUR" },
    estimatedVisitTime: "25-50 min",
    tips: [
      "Perfetto prima di partire per Bran/Râșnov.",
      "Più locale delle terrazze in piazza.",
      "Da abbinare a una passeggiata in centro."
    ],
    nearby: ["piata-sfatului", "tampa", "la-ceaun", "belvedere-brasov"],
    bestTime: "Mattina",
    parkingInfo: "Meglio a piedi se dormite centrali.",
    routeNote: "Caffè prima del loop castelli.",
    scenicValue: 4
  }),
  makeLocation({
    id: "rasnov-fortress",
    name: "Fortezza di Râșnov",
    city: "Râșnov",
    day: 3,
    category: ["CASTLES", "VIEWPOINTS", "PHOTO SPOT", "SCENIC"],
    coordinates: { lat: 45.5906, lng: 25.4687 },
    description:
      "Fortezza su collina con vista sulla valle. Anche se l'accesso cambia per restauri, il contesto vale lo stop.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 8,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 8, currency: "EUR" },
    estimatedVisitTime: "45 min-1,5 ore",
    tips: [
      "Verificare accessi prima di pianificare l'interno.",
      "Sta bene tra Brașov e Bran.",
      "Il valore panoramico resta alto anche se fate una visita breve."
    ],
    nearby: ["bran-castle", "brasov", "belvedere-brasov", "bran-parking"],
    bestTime: "Pomeriggio limpido",
    parkingInfo: "Parcheggio indicato sotto; possibile camminata o navetta secondo operatività.",
    routeNote: "Stop naturale prima o dopo Bran.",
    scenicValue: 8
  }),
  makeLocation({
    id: "bran-castle",
    name: "Castello di Bran",
    city: "Bran",
    day: 3,
    category: ["CASTLES", "MUST DO", "PHOTO SPOT", "CULTURE"],
    coordinates: { lat: 45.5152, lng: 25.3672 },
    description:
      "Il castello più famoso della Romania: esterno drammatico, interni stretti, mito di Dracula e villaggio pieno di energia.",
    mustDo: true,
    fameLevel: 10,
    wonderLevel: 9,
    touristyLevel: 10,
    estimatedCost: { min: 14, max: 28, currency: "EUR" },
    estimatedVisitTime: "1,5-3 ore",
    tips: [
      "Comprare i biglietti prima nei periodi pieni.",
      "Arrivare presto o tardi per alleggerire la folla.",
      "Le foto esterne migliori spesso sono fuori dal flusso principale."
    ],
    nearby: ["bran-parking", "fundata", "sirnea", "rasnov-fortress"],
    website: "https://bran-castle.com/",
    bestTime: "Apertura o tardo pomeriggio",
    parkingInfo: "Usare parcheggi a pagamento nel villaggio; aspettarsi traffico.",
    routeNote: "Ancora famosa del loop castelli.",
    scenicValue: 9
  }),
  makeLocation({
    id: "bran-parking",
    name: "Parcheggio Castello di Bran",
    city: "Bran",
    day: 3,
    category: ["PARKING"],
    coordinates: { lat: 45.5166, lng: 25.3685 },
    description:
      "Punto pratico per lasciare l'auto vicino al castello invece di improvvisare nel traffico.",
    mustDo: false,
    fameLevel: 4,
    wonderLevel: 2,
    touristyLevel: 8,
    estimatedCost: { min: 2, max: 8, currency: "EUR" },
    estimatedVisitTime: "Quanto serve",
    tips: [
      "Avere carta e contanti come backup.",
      "Arrivare presto per accesso più facile.",
      "Meglio camminare l'ultimo tratto che inseguire il posto perfetto."
    ],
    nearby: ["bran-castle", "fundata", "sirnea", "rasnov-fortress"],
    bestTime: "Prima dell'apertura del castello",
    parkingInfo: "Questo è lo stop parcheggio.",
    routeNote: "Stop pratico per Bran.",
    scenicValue: 2
  }),
  makeLocation({
    id: "fundata",
    name: "Fundata",
    city: "Fundata",
    day: 3,
    category: ["SCENIC", "VIEWPOINTS", "HIDDEN GEM", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 45.453, lng: 25.3006 },
    description:
      "Romania in formato widescreen: prati alti, crinali, pensioni tranquille e strade da guidare piano.",
    mustDo: true,
    fameLevel: 7,
    wonderLevel: 10,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 20, currency: "EUR" },
    estimatedVisitTime: "1,5-4 ore",
    tips: [
      "Tenere luce per questa zona: il paesaggio è l'attività.",
      "Fermarsi solo dove è sicuro e rispettoso.",
      "Portare uno strato: il meteo cambia in fretta."
    ],
    nearby: ["sirnea", "bran-castle", "moieciu-scenic-road", "bran-parking"],
    bestTime: "Golden hour o mattina limpida",
    parkingInfo: "Slarghi informali: non bloccare strade o accessi privati.",
    routeNote: "Il tratto scenico più forte sopra Bran.",
    scenicValue: 10
  }),
  makeLocation({
    id: "sirnea",
    name: "Șirnea",
    city: "Șirnea",
    day: 3,
    category: ["SCENIC", "HIDDEN GEM", "VIEWPOINTS", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 45.4818, lng: 25.258 },
    description:
      "Villaggio di montagna tranquillo, con viste ampie e ritmo lento. Più atmosfera che checklist.",
    mustDo: true,
    fameLevel: 6,
    wonderLevel: 10,
    touristyLevel: 3,
    estimatedCost: { min: 0, max: 18, currency: "EUR" },
    estimatedVisitTime: "1-3 ore",
    tips: [
      "Godersela senza correre.",
      "Rispettare terreni privati e vita del villaggio.",
      "Le aperture tra le nuvole possono fare foto spettacolari."
    ],
    nearby: ["fundata", "moieciu-scenic-road", "bran-castle", "bran-parking"],
    bestTime: "Nebbia del mattino o tramonto",
    parkingInfo: "Stradine piccole: usare slarghi evidenti e lasciare passaggio.",
    routeNote: "Contrappeso quieto alla folla di Bran.",
    scenicValue: 10
  }),
  makeLocation({
    id: "moieciu-scenic-road",
    name: "Strada scenica di Moieciu",
    city: "Moieciu",
    day: 3,
    category: ["SCENIC", "PHOTO SPOT", "HIDDEN GEM"],
    coordinates: { lat: 45.4925, lng: 25.324 },
    description:
      "Connettore tra villaggi e prati con viste su Bucegi/Piatra Craiului: la strada è parte del viaggio.",
    mustDo: false,
    fameLevel: 5,
    wonderLevel: 9,
    touristyLevel: 3,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "30-90 min",
    tips: [
      "Guidare piano e lasciare che il percorso faccia il suo.",
      "Non fermarsi in curva o su punti ciechi.",
      "Ottima decompressione dopo Bran."
    ],
    nearby: ["fundata", "sirnea", "bran-castle", "bran-parking"],
    bestTime: "Pomeriggio limpido o golden hour",
    parkingInfo: "Solo slarghi sicuri; strade di villaggio strette.",
    routeNote: "Deviazione scenica tra Bran e Fundata.",
    scenicValue: 9
  }),
  makeLocation({
    id: "poiana-brasov",
    name: "Poiana Brașov",
    city: "Brașov",
    day: 2,
    category: ["RELAX", "SCENIC", "FOOD"],
    coordinates: { lat: 45.5954, lng: 25.5522 },
    description:
      "Pocket alpino sopra Brașov con boschi, terrazze e aria più fresca.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 7,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 30, currency: "EUR" },
    estimatedVisitTime: "1-2,5 ore",
    tips: [
      "Buono se volete aria di montagna senza allontanarvi.",
      "Ristoranti più facili qui che sulle strade rurali.",
      "In inverno traffico e sci cambiano ritmo."
    ],
    nearby: ["brasov", "belvedere-brasov", "tampa", "rasnov-fortress"],
    bestTime: "Pranzo o tardo pomeriggio",
    parkingInfo: "Parcheggi del resort disponibili, più pieni in stagione sci.",
    routeNote: "Extra alpino vicino a Brașov.",
    scenicValue: 7
  }),
  makeLocation({
    id: "otopeni-airport",
    name: "Aeroporto Henri Coandă",
    city: "Otopeni",
    day: 1,
    category: ["PARKING", "CITY"],
    coordinates: { lat: 44.5711, lng: 26.085 },
    description:
      "Gateway del viaggio: atterraggio, ritiro auto e partenza verso le montagne senza entrare a Bucarest.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 2,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 20, currency: "EUR" },
    estimatedVisitTime: "45-90 min per aeroporto e auto",
    tips: [
      "Tenere patente, carta e prenotazioni a portata.",
      "Fotografare l'auto prima di uscire dal parcheggio.",
      "L'8 giugno partire da Bucarest verso 17:00-17:15 per il volo 20:25."
    ],
    nearby: ["therme-bucuresti", "bucharest", "herastrau", "piata-unirii"],
    website: "https://www.bucharestairports.ro/en",
    bestTime: "Arrivo 2 giugno e rientro 8 giugno",
    parkingInfo: "Ritiro e riconsegna auto in aeroporto; verificare banco compagnia.",
    routeNote: "Punto inizio/fine dal programma.",
    scenicValue: 1
  }),
  makeLocation({
    id: "ploiesti-route-stop",
    name: "Checkpoint Ploiești",
    city: "Ploiești",
    day: 1,
    category: ["PARKING", "FOOD"],
    coordinates: { lat: 44.9367, lng: 26.0129 },
    description:
      "Waypoint pratico verso Brașov: carburante, snack o pausa se serve. Non è una tappa turistica.",
    mustDo: false,
    fameLevel: 4,
    wonderLevel: 2,
    touristyLevel: 2,
    estimatedCost: { min: 0, max: 15, currency: "EUR" },
    estimatedVisitTime: "10-25 min se serve",
    tips: [
      "Usarlo solo per benzina, caffè o reset.",
      "Dopo Ploiești la strada comincia a sembrare più montana.",
      "Non spenderci energia turistica nel giorno di arrivo."
    ],
    nearby: ["sinaia", "predeal", "otopeni-airport", "peles-castle"],
    bestTime: "Solo trasferimento di arrivo",
    parkingInfo: "Meglio parcheggi di stazioni di servizio.",
    routeNote: "Checkpoint pratico Otopeni → Ploiești → Sinaia → Predeal → Brașov.",
    scenicValue: 2
  }),
  makeLocation({
    id: "predeal",
    name: "Predeal",
    city: "Predeal",
    day: 1,
    category: ["SCENIC", "COFFEE", "PARKING"],
    coordinates: { lat: 45.5053, lng: 25.5781 },
    description:
      "Pausa montana prima di Brașov: stretch, caffè e primo assaggio di Transilvania.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 5,
    touristyLevel: 5,
    estimatedCost: { min: 0, max: 12, currency: "EUR" },
    estimatedVisitTime: "15-45 min",
    tips: [
      "Usarlo come break, non come destinazione.",
      "Il meteo sul passo cambia in fretta.",
      "Se siete in ritardo, tirare dritto verso Brașov."
    ],
    nearby: ["brasov", "sinaia", "peles-castle", "poiana-brasov"],
    bestTime: "Pausa nel giorno di arrivo",
    parkingInfo: "Usare parcheggi di bar o aree evidenti per stop brevi.",
    routeNote: "Ultimo checkpoint montano prima di Brașov.",
    scenicValue: 6
  }),
  makeLocation({
    id: "strada-sforii",
    name: "Strada Sforii",
    city: "Brașov",
    day: 1,
    category: ["PHOTO SPOT", "HIDDEN GEM", "CITY"],
    coordinates: { lat: 45.6419, lng: 25.5882 },
    description:
      "Una delle vie più strette e giocose di Brașov: veloce, fotogenica, perfetta per un arrivo leggero.",
    mustDo: false,
    fameLevel: 7,
    wonderLevel: 6,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "10-20 min",
    tips: [
      "Abbinarla a Piața Sfatului e Chiesa Nera.",
      "È più bella come micro-scoperta che come destinazione.",
      "Mattina presto o sera sono più calme."
    ],
    nearby: ["piata-sfatului", "black-church", "catherine-gate", "tampa"],
    bestTime: "Sera di arrivo o mattina lenta",
    parkingInfo: "Centro pedonale: parcheggiare fuori e camminare.",
    routeNote: "Micro-tappa della passeggiata a Brașov.",
    scenicValue: 5
  }),
  makeLocation({
    id: "black-church",
    name: "Chiesa Nera",
    city: "Brașov",
    day: 1,
    category: ["CULTURE", "PHOTO SPOT", "CITY", "MUST DO"],
    coordinates: { lat: 45.6408, lng: 25.5887 },
    description:
      "Ancora gotica di Brașov accanto alla piazza principale. Anche da fuori dà scala e gravità al centro storico.",
    mustDo: true,
    fameLevel: 9,
    wonderLevel: 8,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 6, currency: "EUR" },
    estimatedVisitTime: "20-60 min",
    tips: [
      "Da vedere almeno dall'esterno nel giro centrale.",
      "Se aperta e avete energia, l'interno è un add-on compatto.",
      "Perfetta con Piața Sfatului e Strada Sforii."
    ],
    nearby: ["piata-sfatului", "strada-sforii", "catherine-gate", "tampa"],
    bestTime: "Mattina o sera di arrivo",
    parkingInfo: "Niente auto nel nucleo: il centro si gira a piedi.",
    routeNote: "Landmark principale della Brașov lenta.",
    scenicValue: 7
  }),
  makeLocation({
    id: "catherine-gate",
    name: "Porta di Caterina",
    city: "Brașov",
    day: 2,
    category: ["CULTURE", "PHOTO SPOT", "CITY"],
    coordinates: { lat: 45.6403, lng: 25.5854 },
    description:
      "Porta medievale compatta e scenografica, buona come dettaglio nel loop del centro.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 6,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "10-25 min",
    tips: [
      "Unirla alle mura vecchie.",
      "Buon punto foto a bassa fatica.",
      "Non sovrapianificarla: lasciarla essere una scoperta."
    ],
    nearby: ["brasov-walls", "black-church", "strada-sforii", "piata-sfatului"],
    bestTime: "Mattina nel loop a piedi",
    parkingInfo: "A piedi dal centro.",
    routeNote: "Dettaglio medievale nella giornata Brașov.",
    scenicValue: 5
  }),
  makeLocation({
    id: "brasov-walls",
    name: "Mura vecchie di Brașov",
    city: "Brașov",
    day: 2,
    category: ["CULTURE", "VIEWPOINTS", "PHOTO SPOT"],
    coordinates: { lat: 45.6414, lng: 25.5853 },
    description:
      "Resti di fortificazioni e salite leggere che rendono Brașov più stratificata della sola piazza cartolina.",
    mustDo: false,
    fameLevel: 6,
    wonderLevel: 7,
    touristyLevel: 4,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "25-60 min",
    tips: [
      "Da piegare nel giro con Porta di Caterina.",
      "Buona alternativa se non fate Tâmpa subito.",
      "Scarpe comode: le salite piccole si sentono."
    ],
    nearby: ["catherine-gate", "black-church", "strada-sforii", "tampa"],
    bestTime: "Tarda mattina o golden hour",
    parkingInfo: "A piedi dal centro di Brașov.",
    routeNote: "Mura e viste nella giornata lenta.",
    scenicValue: 7
  }),
  makeLocation({
    id: "piata-unirii",
    name: "Piața Unirii",
    city: "Bucarest",
    day: 5,
    category: ["CITY", "PHOTO SPOT", "CULTURE"],
    coordinates: { lat: 44.4276, lng: 26.1039 },
    description:
      "Grande nodo urbano tra Parlamento e centro storico. Utile come connessione più che come lunga sosta.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 5,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "15-40 min",
    tips: [
      "Usarla come passaggio, non come destinazione.",
      "Sta naturalmente dopo il Parlamento.",
      "Attraversamenti e foto richiedono attenzione al traffico."
    ],
    nearby: ["palace-parliament", "lipscani", "stavropoleos-monastery", "carturesti-carusel"],
    bestTime: "Dopo Parlamento, prima del centro storico",
    parkingInfo: "Auto sconsigliata per questo loop centrale.",
    routeNote: "Connettore della giornata monumentale.",
    scenicValue: 4
  }),
  makeLocation({
    id: "cec-palace",
    name: "CEC Palace",
    city: "Bucarest",
    day: 5,
    category: ["CULTURE", "PHOTO SPOT", "CITY", "MUST DO"],
    coordinates: { lat: 44.4325, lng: 26.0974 },
    description:
      "Facciata Belle Epoque e cupola in vetro: uno dei colpi d'occhio più forti su Calea Victoriei.",
    mustDo: true,
    fameLevel: 8,
    wonderLevel: 8,
    touristyLevel: 5,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "15-35 min esterno",
    tips: [
      "Pensarlo come stop esterno/foto.",
      "Perfetto con Stavropoleos e Museo di Storia.",
      "Meglio a piedi entrando verso Old Town."
    ],
    nearby: ["macca-vilacrosse-passage", "stavropoleos-monastery", "lipscani", "caru-cu-bere"],
    website: "https://www.bucharest.ro/locations/historical-sites-cec-palace-653",
    bestTime: "Tardo pomeriggio su Calea Victoriei",
    parkingInfo: "Stop centrale a piedi: non cercare parcheggio diretto.",
    routeNote: "Architettura ad alto impatto tra Parlamento e Old Town.",
    scenicValue: 7
  }),
  makeLocation({
    id: "macca-vilacrosse-passage",
    name: "Passaggio Macca-Vilacrosse",
    city: "Bucarest",
    day: 5,
    category: ["HIDDEN GEM", "PHOTO SPOT", "CITY", "MUST DO"],
    coordinates: { lat: 44.4333, lng: 26.0985 },
    description:
      "Galleria coperta con vetro giallo tra Calea Victoriei e Lipscani: piccola, teatrale e perfetta anche se piove.",
    mustDo: true,
    fameLevel: 7,
    wonderLevel: 8,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 14, currency: "EUR" },
    estimatedVisitTime: "15-40 min",
    tips: [
      "Deviazione breve, non lunga visita.",
      "In caso di pioggia è comodissima.",
      "Guardare in alto: il tetto è il punto."
    ],
    nearby: ["cec-palace", "stavropoleos-monastery", "carturesti-carusel", "lipscani"],
    website: "https://www.bucharest.ro/locations/historical-sites-macca-vilacrosse-passage-1401",
    bestTime: "Tardo pomeriggio, pioggia o pre-cena",
    parkingInfo: "Area centrale pedonale: arrivare da Calea Victoriei o Old Town.",
    routeNote: "Scorciatoia scenica tra Calea Victoriei e Lipscani.",
    scenicValue: 7
  }),
  makeLocation({
    id: "stavropoleos-monastery",
    name: "Monastero Stavropoleos",
    city: "Bucarest",
    day: 5,
    category: ["CULTURE", "HIDDEN GEM", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 44.4316, lng: 26.0982 },
    description:
      "Monastero piccolo e ricchissimo di dettagli nel cuore rumoroso del centro: cortile, pietra scolpita e silenzio improvviso.",
    mustDo: true,
    fameLevel: 8,
    wonderLevel: 9,
    touristyLevel: 5,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "20-45 min",
    tips: [
      "Entrare con rispetto: è un luogo religioso attivo.",
      "Cortile e dettagli scolpiti sono il colpo rapido.",
      "Abbinarlo a CEC, Cărturești e Caru' cu Bere."
    ],
    nearby: ["cec-palace", "carturesti-carusel", "caru-cu-bere", "lipscani"],
    website: "https://stavropoleos.ro/",
    bestTime: "Mattina calma o prima di cena",
    parkingInfo: "Stop a piedi nel centro storico.",
    routeNote: "Piccolo ma fortissimo culturalmente.",
    scenicValue: 8
  }),
  makeLocation({
    id: "carturesti-carusel",
    name: "Cărturești Carusel",
    city: "Bucarest",
    day: 5,
    category: ["CULTURE", "PHOTO SPOT", "HIDDEN GEM", "COFFEE", "MUST DO"],
    coordinates: { lat: 44.4318, lng: 26.1015 },
    description:
      "Libreria luminosa su più livelli dentro un edificio storico restaurato: foto, regali, caffè e pausa anti-caldo/pioggia.",
    mustDo: true,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 7,
    estimatedCost: { min: 0, max: 20, currency: "EUR" },
    estimatedVisitTime: "25-50 min",
    tips: [
      "Fotogenica, ma restare rispettosi dentro.",
      "Ottima pausa se piove o fa caldo.",
      "Sta nel loop Old Town, non serve spostamento separato."
    ],
    nearby: ["stavropoleos-monastery", "caru-cu-bere", "macca-vilacrosse-passage", "lipscani"],
    website: "https://carturesti.ro/librarii/carturesti-carusel-2",
    bestTime: "Tardo pomeriggio o pausa pioggia",
    parkingInfo: "Centro storico: meglio a piedi.",
    routeNote: "Tappa centrale facile e molto scenografica.",
    scenicValue: 5
  }),
  makeLocation({
    id: "manucs-inn",
    name: "Hanul lui Manuc",
    city: "Bucarest",
    day: 5,
    category: ["FOOD", "CULTURE", "HIDDEN GEM"],
    coordinates: { lat: 44.4307, lng: 26.1016 },
    description:
      "Storico cortile di locanda nel centro, utile come opzione cibo con atmosfera vicino a Old Town.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 7,
    estimatedCost: { min: 12, max: 35, currency: "EUR" },
    estimatedVisitTime: "45 min-1,5 ore",
    tips: [
      "Backup valido se Caru' cu Bere è pieno.",
      "Il cortile è il pezzo forte.",
      "Abbinarlo a Stavropoleos e Cărturești."
    ],
    nearby: ["carturesti-carusel", "stavropoleos-monastery", "lipscani", "caru-cu-bere"],
    website: "https://www.hanumanuc.ro/",
    bestTime: "Pranzo o cena presto",
    parkingInfo: "Zona pedonale centrale: taxi o camminata.",
    routeNote: "Opzione food atmosferica nel loop Old Town.",
    scenicValue: 5
  }),
  makeLocation({
    id: "village-museum",
    name: "Museo del Villaggio",
    city: "Bucarest",
    day: 6,
    category: ["CULTURE", "RELAX", "PHOTO SPOT", "MUST DO"],
    coordinates: { lat: 44.4738, lng: 26.0767 },
    description:
      "Museo all'aperto vicino a Herăstrău con case tradizionali e architetture rurali da tutta la Romania.",
    mustDo: true,
    fameLevel: 8,
    wonderLevel: 7,
    touristyLevel: 6,
    estimatedCost: { min: 4, max: 10, currency: "EUR" },
    estimatedVisitTime: "1,5-2,5 ore",
    tips: [
      "Perfetto nella giornata rilassata di Bucarest.",
      "Abbinarlo a Herăstrău e Arcul de Triumf.",
      "Cultura senza la pesantezza di un altro monumento."
    ],
    nearby: ["herastrau", "arcul-triumf", "therme-bucuresti", "calea-victoriei"],
    website: "https://muzeul-satului.ro/",
    bestTime: "Mattina o primo pomeriggio",
    parkingInfo: "Rideshare o parcheggi attorno a Herăstrău.",
    routeNote: "Tappa culturale più rilassata a Bucarest.",
    scenicValue: 6
  }),
  makeLocation({
    id: "arcul-triumf",
    name: "Arcul de Triumf",
    city: "Bucarest",
    day: 6,
    category: ["CULTURE", "PHOTO SPOT", "CITY"],
    coordinates: { lat: 44.4674, lng: 26.0783 },
    description:
      "Arco di trionfo di Bucarest, vicino a Herăstrău e Village Museum. Rapido, iconico, facile da infilare nel loop nord.",
    mustDo: false,
    fameLevel: 8,
    wonderLevel: 5,
    touristyLevel: 6,
    estimatedCost: { min: 0, max: 0, currency: "EUR" },
    estimatedVisitTime: "10-25 min",
    tips: [
      "Trattarlo come stop foto veloce.",
      "Abbinarlo a Herăstrău, non al centro.",
      "Il traffico intorno rende scomodo fermarsi a caso."
    ],
    nearby: ["village-museum", "herastrau", "therme-bucuresti", "calea-victoriei"],
    bestTime: "Prima o dopo Herăstrău",
    parkingInfo: "Meglio taxi/rideshare o passeggiata dal parco.",
    routeNote: "Foto rapida nel giorno rilassato.",
    scenicValue: 4
  })
];

export const locationById = new Map(locations.map((location) => [location.id, location]));
