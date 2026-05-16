import type { DayRoute } from "@/types/trip";

export const dayRoutes: DayRoute[] = [
  {
    day: 1,
    title: "2 Jun · Otopeni To Brașov",
    route: "Otopeni → Ploiești → Sinaia → Predeal → Brașov",
    color: "#ff4eb8",
    summary:
      "Arrival day: pick up the car at Otopeni and drive straight into Transylvania without entering Bucharest.",
    eta: "Flight 07:30 from Bergamo · check-in by evening",
    driveTime: "2.5-3.5 hours driving after pickup",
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
    heroImage:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3",
    notes: [
      "Goal: reach Transylvania without entering Bucharest traffic.",
      "Recommended route: Otopeni, Ploiești, Sinaia, Predeal, Brașov.",
      "Choose a Brașov hotel with parking; the old center is best on foot."
    ]
  },
  {
    day: 2,
    title: "3 Jun · Brașov Slow Day",
    route: "Piața Sfatului → Black Church → Strada Sforii → Tâmpa",
    color: "#1d6dff",
    summary:
      "A mostly car-free Brașov day: old town details in the morning and the Tâmpa panorama later.",
    eta: "Slow city day",
    driveTime: "0-20 min driving",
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
    heroImage:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3",
    notes: [
      "Do almost everything without the car.",
      "Tâmpa is the weather-dependent highlight.",
      "Keep dinner central so nobody has to drive after the walk."
    ]
  },
  {
    day: 3,
    title: "4 Jun · Castles And Villages",
    route: "Brașov → Bran → Moieciu → Fundata / Șirnea → Râșnov → Brașov",
    color: "#b8ff35",
    summary:
      "The most roadtrip-shaped day: Bran early, lunch around Bran/Moieciu, then mountain villages and optional Râșnov.",
    eta: "6-8 hours with stops",
    driveTime: "2-3 hours driving",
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
    heroImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3",
    notes: [
      "Leave Brașov early and hit Bran before the crowd wave.",
      "Use lunch around Bran or Moieciu as the natural pause.",
      "Fundata/Șirnea are the high-payoff scenic stretch if weather is good."
    ]
  },
  {
    day: 4,
    title: "5 Jun · Peleș To Bucharest",
    route: "Brașov → Sinaia → Peleș Castle → Bucharest → Lipscani",
    color: "#ffd83d",
    summary:
      "The scenic transfer: leave Brașov in the morning, visit Peleș in Sinaia, then continue to Bucharest for old town evening.",
    eta: "5-7 hours with visit",
    driveTime: "3-4.5 hours driving",
    distanceKm: 190,
    stopIds: ["brasov", "sinaia", "peles-castle", "bucharest", "lipscani"],
    heroImage:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3",
    notes: [
      "Peleș is the priority stop on the transfer.",
      "Coffee or lunch in Sinaia keeps the day civilized.",
      "Smart choice: return the car between 5 and 6 June; Bucharest is easier by foot, metro, or taxi."
    ]
  },
  {
    day: 5,
    title: "6 Jun · Monumental Bucharest",
    route: "Parliament → Unirii → Calea Victoriei → Athenaeum → Cărturești",
    color: "#ff7a1a",
    summary:
      "The capital's big urban day: monumental scale, central boulevards, architecture, bookstores, and cafe stops.",
    eta: "Full city day",
    driveTime: "No car recommended",
    distanceKm: 9,
    stopIds: [
      "palace-parliament",
      "piata-unirii",
      "calea-victoriei",
      "romanian-athenaeum",
      "carturesti-carusel",
      "caru-cu-bere"
    ],
    heroImage:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3",
    notes: [
      "Make this the monument-and-center day.",
      "Calea Victoriei works best as a slow walk, not a drive.",
      "Book Parliament if you want the interior; otherwise exterior scale is enough."
    ]
  },
  {
    day: 6,
    title: "7 Jun · Parks, Village Museum, Therme",
    route: "Village Museum → Herăstrău → Arcul de Triumf → Therme → final dinner",
    color: "#73ffd4",
    summary:
      "A slower Bucharest day: parks and open-air museum first, then optional Therme reset and final dinner.",
    eta: "Relaxed city day",
    driveTime: "30-60 min by taxi/rideshare if doing Therme",
    distanceKm: 38,
    stopIds: [
      "village-museum",
      "herastrau",
      "arcul-triumf",
      "therme-bucuresti",
      "lipscani"
    ],
    heroImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3",
    notes: [
      "Bucharest works better slow: one monumental day and one relaxed day.",
      "Therme is the best weather-proof option.",
      "Keep dinner central for the final night."
    ]
  },
  {
    day: 7,
    title: "8 Jun · Last Walk And Flight",
    route: "Calea Victoriei → Athenaeum / Old Town → Otopeni",
    color: "#ff4eb8",
    summary:
      "A usable final day, but protect airport margin: slow breakfast, last walk, lunch, then head to Otopeni.",
    eta: "Return flight 20:25",
    driveTime: "45-75 min to Otopeni depending on traffic",
    distanceKm: 24,
    stopIds: ["calea-victoriei", "romanian-athenaeum", "lipscani", "otopeni-airport"],
    heroImage:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.0.3",
    notes: [
      "Morning: slow breakfast, Calea Victoriei, last shopping.",
      "Lunch: old town or Athenaeum area.",
      "Leave for Otopeni around 17:00-17:15; target airport arrival around 18:00."
    ]
  }
];
