import type { InfoSection } from "@/types/trip";

export const infoSections: InfoSection[] = [
  {
    title: "Quadro viaggio",
    accent: "bg-yellow",
    items: [
      {
        label: "Date",
        value: "2-8 giugno · 7 giorni"
      },
      {
        label: "Percorso base",
        value: "Otopeni → Brașov → Bran/Fundata → Sinaia/Peleș → Bucarest → Otopeni"
      },
      {
        label: "Notti",
        value: "Brașov 2-5 giugno · Bucarest 5-8 giugno"
      },
      {
        label: "Strategia auto",
        value: "Auto fondamentale in Transilvania; riconsegna intorno al 5-6 giugno perché Bucarest è meglio a piedi, metro o taxi"
      }
    ]
  },
  {
    title: "Link hotel",
    accent: "bg-blue",
    items: [
      {
        label: "Booking.com",
        value: "Piano B rapido per hotel last minute",
        href: "https://www.booking.com/"
      },
      {
        label: "Google Hotels",
        value: "Comodo per confrontare prezzi direttamente sulla mappa",
        href: "https://www.google.com/travel/hotels"
      },
      {
        label: "Base Brașov",
        value: "Meglio stare centrali se volete cena e passeggiate senza guidare"
      }
    ]
  },
  {
    title: "Voli",
    accent: "bg-red",
    items: [
      {
        label: "Andata bozza",
        value: "2 giugno · 07:30 da Bergamo · destinazione Bucarest Otopeni"
      },
      {
        label: "Ritorno bozza",
        value: "8 giugno · 20:25 da Bucarest Otopeni · lasciare la città verso 17:00-17:15"
      },
      {
        label: "Bucarest OTP",
        value: "Aeroporto internazionale Henri Coandă",
        href: "https://www.bucharestairports.ro/en"
      },
      {
        label: "FlightRadar24",
        value: "Controllo live arrivi/partenze",
        href: "https://www.flightradar24.com/"
      }
    ]
  },
  {
    title: "Emergenze",
    accent: "bg-red",
    items: [
      { label: "Numero emergenze", value: "112" },
      { label: "Polizia", value: "112" },
      { label: "Ambulanza", value: "112" },
      { label: "Soccorso alpino", value: "Salvamont: 0-SALVAMONT / 0725 826 668" }
    ]
  },
  {
    title: "Strade e parcheggi",
    accent: "bg-yellow",
    items: [
      {
        label: "Rovinietă",
        value: "La vignetta stradale rumena è richiesta sulle strade nazionali",
        href: "https://www.roviniete.ro/en/"
      },
      {
        label: "Parcheggio",
        value: "Cercare parcheggi pubblici a pagamento vicino a centri storici e castelli; tenere contanti/carta come backup"
      },
      {
        label: "Carburante",
        value: "OMV, Petrom, Rompetrol e MOL sono comuni e affidabili"
      },
      {
        label: "Nota guida",
        value: "Valle di Prahova e accessi a Bran possono rallentare molto nel weekend"
      }
    ]
  },
  {
    title: "Therme București",
    accent: "bg-yellow",
    items: [
      {
        label: "Sito ufficiale",
        value: "Biglietti, zone, orari",
        href: "https://therme.ro/"
      },
      {
        label: "Da portare",
        value: "Costume, ciabatte, custodia waterproof, cambio comodo"
      },
      {
        label: "Quando andare",
        value: "Giornata piovosa, tarda sera o prima di lasciare Bucarest"
      }
    ]
  },
  {
    title: "Frasi romene",
    accent: "bg-blue",
    items: [
      { label: "Ciao", value: "Bună" },
      { label: "Grazie", value: "Mulțumesc" },
      { label: "Cin cin", value: "Noroc" },
      { label: "Per favore", value: "Vă rog" },
      { label: "Dov'è il parcheggio?", value: "Unde este parcarea?" }
    ]
  },
  {
    title: "Meteo e app",
    accent: "bg-blue",
    items: [
      {
        label: "Meteoblue",
        value: "Buon dettaglio meteo per la montagna",
        href: "https://www.meteoblue.com/"
      },
      {
        label: "Google Maps",
        value: "Salvare aree offline prima dei giorni in montagna",
        href: "https://maps.google.com/"
      },
      {
        label: "Waze",
        value: "Utile per traffico rumeno e segnalazioni",
        href: "https://www.waze.com/"
      },
      {
        label: "Bolt / Uber",
        value: "Utile a Bucarest e a volte anche a Brașov"
      }
    ]
  },
  {
    title: "Checklist viaggio",
    accent: "bg-red",
    items: [
      { label: "Auto", value: "Vignetta, caricatore, occhiali, acqua, mappe scaricate" },
      { label: "Montagna", value: "Strati, scarpe con grip, guscio pioggia, snack" },
      { label: "Castelli", value: "Controllare orari e prenotare i biglietti principali" },
      { label: "Reset giornaliero", value: "Scegliere un must-do e una gioia flessibile al giorno" }
    ]
  }
];
