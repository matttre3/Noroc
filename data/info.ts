import type { InfoSection } from "@/types/trip";

export const infoSections: InfoSection[] = [
  {
    title: "Trip Snapshot",
    accent: "bg-yellow",
    items: [
      {
        label: "Dates",
        value: "2-8 June · 7 days"
      },
      {
        label: "Core Route",
        value: "Otopeni → Brașov → Bran/Fundata → Sinaia/Peleș → Bucharest → Otopeni"
      },
      {
        label: "Nights",
        value: "Brașov 2-5 June · Bucharest 5-8 June"
      },
      {
        label: "Car Strategy",
        value: "Car is key in Transylvania; return it around 5-6 June because Bucharest is easier by foot, metro, or taxi"
      }
    ]
  },
  {
    title: "Hotel Links",
    accent: "bg-blue",
    items: [
      {
        label: "Booking.com",
        value: "Fast fallback for last-minute stays",
        href: "https://www.booking.com/"
      },
      {
        label: "Google Hotels",
        value: "Best for map-based price scanning",
        href: "https://www.google.com/travel/hotels"
      },
      {
        label: "Brașov Base Tip",
        value: "Stay central if you want dinner and old town walks without driving"
      }
    ]
  },
  {
    title: "Flight Links",
    accent: "bg-pink",
    items: [
      {
        label: "Outbound Draft",
        value: "2 June · 07:30 from Bergamo · destination Bucharest Otopeni"
      },
      {
        label: "Return Draft",
        value: "8 June · 20:25 from Bucharest Otopeni · leave city around 17:00-17:15"
      },
      {
        label: "Bucharest OTP",
        value: "Henri Coandă International Airport",
        href: "https://www.bucharestairports.ro/en"
      },
      {
        label: "FlightRadar24",
        value: "Live arrival/departure sanity check",
        href: "https://www.flightradar24.com/"
      }
    ]
  },
  {
    title: "Emergency",
    accent: "bg-orange",
    items: [
      { label: "Emergency Number", value: "112" },
      { label: "Police", value: "112" },
      { label: "Ambulance", value: "112" },
      { label: "Mountain Rescue", value: "Salvamont: 0-SALVAMONT / 0725 826 668" }
    ]
  },
  {
    title: "Road & Parking",
    accent: "bg-lime",
    items: [
      {
        label: "Rovinietă",
        value: "Romanian road vignette is required for national roads",
        href: "https://www.roviniete.ro/en/"
      },
      {
        label: "Parking",
        value: "Look for paid public lots around old towns and castles; keep cash/card backup"
      },
      {
        label: "Fuel",
        value: "OMV, Petrom, Rompetrol, MOL are common and reliable"
      },
      {
        label: "Driving Note",
        value: "Prahova Valley and Bran approaches can slow down heavily on weekends"
      }
    ]
  },
  {
    title: "Therme București",
    accent: "bg-yellow",
    items: [
      {
        label: "Official Site",
        value: "Tickets, zones, opening hours",
        href: "https://therme.ro/"
      },
      {
        label: "Packing",
        value: "Swimwear, flip-flops, waterproof phone pouch, easy change of clothes"
      },
      {
        label: "When To Go",
        value: "Rainy day, late evening, or before leaving Bucharest"
      }
    ]
  },
  {
    title: "Romanian Phrases",
    accent: "bg-mint",
    items: [
      { label: "Hello", value: "Bună" },
      { label: "Thank you", value: "Mulțumesc" },
      { label: "Cheers", value: "Noroc" },
      { label: "Please", value: "Vă rog" },
      { label: "Where is parking?", value: "Unde este parcarea?" }
    ]
  },
  {
    title: "Weather & Apps",
    accent: "bg-blue",
    items: [
      {
        label: "Meteoblue",
        value: "Good mountain weather detail",
        href: "https://www.meteoblue.com/"
      },
      {
        label: "Google Maps",
        value: "Save offline areas before mountain days",
        href: "https://maps.google.com/"
      },
      {
        label: "Waze",
        value: "Useful for Romanian traffic and police reports",
        href: "https://www.waze.com/"
      },
      {
        label: "Bolt / Uber",
        value: "Useful in Bucharest and sometimes Brașov"
      }
    ]
  },
  {
    title: "Travel Checklist",
    accent: "bg-pink",
    items: [
      { label: "Car", value: "Vignette, charger, sunglasses, water, downloaded maps" },
      { label: "Mountain", value: "Layers, shoes with grip, rain shell, snacks" },
      { label: "Castles", value: "Check opening hours and book headline tickets ahead" },
      { label: "Daily Reset", value: "Pick one must-do and one flexible delight per day" }
    ]
  }
];
