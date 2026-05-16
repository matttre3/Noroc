import type { DayRoute } from "@/types/trip";

export const dayRoutes: DayRoute[] = [
  {
    day: 1,
    title: "2 Giu · Da Otopeni a Brașov",
    route: "Otopeni → Ploiești → Sinaia → Predeal → Brașov",
    color: "#CE1126",
    summary:
      "Giorno di arrivo: ritiro auto a Otopeni e salita diretta verso la Transilvania, senza entrare nel traffico di Bucarest.",
    eta: "Volo 07:30 da Bergamo · check-in entro sera",
    driveTime: "2,5-3,5 ore in auto dopo il ritiro",
    distanceKm: 170,
    stopIds: [
      "otopeni-airport",
      "ploiesti-route-stop",
      "predeal",
      "brasov",
      "piata-sfatului",
      "strada-sforii",
      "black-church",
      "la-ceaun"
    ],
    notes: [
      "Obiettivo: arrivare in Transilvania senza entrare a Bucarest.",
      "Percorso consigliato: Otopeni, Ploiești, Sinaia, Predeal, Brașov.",
      "Scegliere un hotel a Brașov con parcheggio; il centro storico si vive a piedi."
    ]
  },
  {
    day: 2,
    title: "3 Giu · Brașov lenta",
    route: "Piața Sfatului → Black Church → Strada Sforii → Tâmpa",
    color: "#002B7F",
    summary:
      "Giornata quasi senza auto: dettagli del centro storico al mattino e panorama da Tâmpa più tardi.",
    eta: "Giornata lenta in città",
    driveTime: "0-20 min in auto",
    distanceKm: 7,
    stopIds: [
      "croitoria-cafea",
      "piata-sfatului",
      "black-church",
      "strada-sforii",
      "catherine-gate",
      "brasov-walls",
      "tampa",
      "la-ceaun"
    ],
    notes: [
      "Fare quasi tutto senza auto.",
      "Tâmpa è l'highlight dipendente dal meteo.",
      "Cena centrale così nessuno deve guidare dopo la passeggiata."
    ]
  },
  {
    day: 3,
    title: "4 Giu · Castelli e villaggi",
    route: "Brașov → Bran → Moieciu → Fundata / Șirnea → Râșnov → Brașov",
    color: "#FCD116",
    summary:
      "La giornata più roadtrip: Bran presto, pranzo tra Bran e Moieciu, poi villaggi di montagna e Râșnov opzionale.",
    eta: "6-8 ore con soste",
    driveTime: "2-3 ore in auto",
    distanceKm: 115,
    stopIds: [
      "bran-parking",
      "bran-castle",
      "moieciu-scenic-road",
      "fundata",
      "sirnea",
      "rasnov-fortress",
      "brasov"
    ],
    notes: [
      "Partire presto da Brașov e arrivare a Bran prima dell'onda di gente.",
      "Usare il pranzo tra Bran e Moieciu come pausa naturale.",
      "Fundata e Șirnea sono il tratto scenico più forte se il meteo regge."
    ]
  },
  {
    day: 4,
    title: "5 Giu · Da Peleș a Bucarest",
    route: "Brașov → Sinaia → Castello di Peleș → Bucarest → Lipscani",
    color: "#FCD116",
    summary:
      "Trasferimento scenico: partenza da Brașov, visita a Peleș/Sinaia e arrivo a Bucarest per la sera in centro.",
    eta: "5-7 ore con visita",
    driveTime: "3-4,5 ore in auto",
    distanceKm: 190,
    stopIds: ["brasov", "sinaia", "peles-castle", "bucharest", "lipscani"],
    notes: [
      "Peleș è la tappa prioritaria del trasferimento.",
      "Caffè o pranzo a Sinaia tengono la giornata umana.",
      "Scelta furba: riconsegnare l'auto tra 5 e 6 giugno; Bucarest è più facile a piedi, metro o taxi."
    ]
  },
  {
    day: 5,
    title: "6 Giu · Il meglio di Bucarest",
    route: "Parliament → CEC → Stavropoleos → Cărturești → Calea Victoriei",
    color: "#CE1126",
    summary:
      "Il loop urbano più forte: scala monumentale, facciate Belle Epoque, dettagli del centro storico, librerie, passaggi coperti e cena.",
    eta: "Giornata piena in città",
    driveTime: "Auto sconsigliata",
    distanceKm: 9,
    stopIds: [
      "palace-parliament",
      "piata-unirii",
      "cec-palace",
      "stavropoleos-monastery",
      "carturesti-carusel",
      "macca-vilacrosse-passage",
      "calea-victoriei",
      "romanian-athenaeum",
      "caru-cu-bere",
      "manucs-inn"
    ],
    notes: [
      "Tenere questa come giornata monumentale e centrale, ma camminabile.",
      "CEC, Stavropoleos, Cărturești e Macca-Vilacrosse sono il cluster ad alto rendimento.",
      "Prenotare il Parlamento solo se volete l'interno; da fuori la scala si capisce già."
    ]
  },
  {
    day: 6,
    title: "7 Giu · Parchi, Village Museum, Therme",
    route: "Village Museum → Herăstrău → Arcul de Triumf → Therme → final dinner",
    color: "#002B7F",
    summary:
      "Bucarest più lenta: parchi e museo all'aperto prima, poi reset opzionale a Therme e cena finale.",
    eta: "Giornata rilassata",
    driveTime: "30-60 min in taxi/rideshare se fate Therme",
    distanceKm: 38,
    stopIds: [
      "village-museum",
      "herastrau",
      "arcul-triumf",
      "therme-bucuresti",
      "lipscani"
    ],
    notes: [
      "Bucarest funziona meglio lenta: una giornata monumentale e una rilassata.",
      "Therme è la migliore opzione anti-meteo.",
      "Cena centrale per l'ultima sera."
    ]
  },
  {
    day: 7,
    title: "8 Giu · Ultimo giro e volo",
    route: "Calea Victoriei → Athenaeum / Old Town → Otopeni",
    color: "#CE1126",
    summary:
      "Ultimo giorno utile, ma con margine aeroporto: colazione lenta, ultima passeggiata, pranzo e poi Otopeni.",
    eta: "Volo di ritorno 20:25",
    driveTime: "45-75 min verso Otopeni secondo traffico",
    distanceKm: 24,
    stopIds: ["calea-victoriei", "romanian-athenaeum", "lipscani", "otopeni-airport"],
    notes: [
      "Mattina: colazione lenta, Calea Victoriei, ultimi acquisti.",
      "Pranzo: centro storico o zona Athenaeum.",
      "Partire per Otopeni verso 17:00-17:15; arrivo target in aeroporto intorno alle 18:00."
    ]
  }
];
