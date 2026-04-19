import { Categories } from "./types";

export const categories: Categories = {
  refrigerator: {
    label: "Refrigerator",
    icon: "🧊",
    brands: [
      "Samsung",
      "LG",
      "Whirlpool",
      "Haier",
      "Godrej",
      "Voltas Beko",
      "Bosch",
      "Panasonic",
    ],
  },
  washing_machine: {
    label: "Washing Machine",
    icon: "👕",
    brands: [
      "Samsung",
      "LG",
      "IFB",
      "Bosch",
      "Whirlpool",
      "Godrej",
      "Haier",
    ],
  },
  air_conditioner: {
    label: "Air Conditioner",
    icon: "❄️",
    brands: [
      "Daikin",
      "Voltas",
      "Blue Star",
      "Carrier",
      "LG",
      "Samsung",
      "Hitachi",
      "Lloyd",
    ],
  },
  television: {
    label: "Television",
    icon: "📺",
    brands: [
      "Samsung",
      "LG",
      "Sony",
      "Xiaomi",
      "TCL",
      "OnePlus",
      "Vu",
    ],
  },
  smartphone: {
    label: "Smartphone",
    icon: "📱",
    brands: [
      "Samsung",
      "Apple",
      "OnePlus",
      "Xiaomi",
      "Vivo",
      "Oppo",
      "Realme",
      "Motorola",
      "Nothing",
      "POCO",
    ],
  },
  laptop_tablet: {
    label: "Laptop / Tablet",
    icon: "💻",
    brands: [
      "HP",
      "Dell",
      "Lenovo",
      "ASUS",
      "Apple",
      "Acer",
      "MSI",
      "Samsung",
    ],
  },
  water_purifier: {
    label: "Water Purifier",
    icon: "💧",
    brands: [
      "Kent",
      "Aquaguard",
      "Pureit",
      "Livpure",
      "AO Smith",
      "Havells",
    ],
  },
  microwave_oven: {
    label: "Microwave / Oven",
    icon: "🍳",
    brands: ["Samsung", "LG", "IFB", "Panasonic", "Bajaj", "Whirlpool"],
  },
  mixer_grinder: {
    label: "Mixer / Grinder / Kitchen",
    icon: "🍹",
    brands: [
      "Preethi",
      "Bajaj",
      "Butterfly",
      "Philips",
      "Sujata",
      "Prestige",
      "Bosch",
      "Wonderchef",
    ],
  },
  geyser: {
    label: "Geyser / Water Heater",
    icon: "🚿",
    brands: [
      "Bajaj",
      "Havells",
      "AO Smith",
      "Racold",
      "V-Guard",
      "Crompton",
    ],
  },
  inverter_ups: {
    label: "Inverter / UPS",
    icon: "🔋",
    brands: [
      "Luminous",
      "Microtek",
      "V-Guard",
      "Exide",
      "Amaron",
      "APC",
    ],
  },
  fan_cooler: {
    label: "Fan / Air Cooler",
    icon: "🌀",
    brands: [
      "Havells",
      "Crompton",
      "Orient",
      "Bajaj",
      "Usha",
      "Atomberg",
      "Symphony",
    ],
  },
  wearables_audio: {
    label: "Wearables / Audio",
    icon: "🎧",
    brands: [
      "Apple",
      "Samsung",
      "boAt",
      "Noise",
      "Fire-Boltt",
      "Amazfit",
      "JBL",
      "Sony",
    ],
  },
  printer_router: {
    label: "Printer / Router",
    icon: "🖨️",
    brands: [
      "HP",
      "Canon",
      "Epson",
      "Brother",
      "TP-Link",
      "Netgear",
    ],
  },
  furniture: {
    label: "Furniture",
    icon: "🪑",
    brands: [
      "Godrej Interio",
      "Nilkamal",
      "Ikea",
      "Wakefit",
      "Pepperfry",
      "Urban Ladder",
    ],
  },
  other: {
    label: "Other",
    icon: "📦",
    brands: [],
  },
};

// Flat list of all brands for OCR matching
export const allBrands: string[] = Array.from(
  new Set(Object.values(categories).flatMap((c) => c.brands))
).sort();

// Warranty period presets in months
export const warrantyPeriodPresets = [
  { label: "6 months", months: 6 },
  { label: "1 year", months: 12 },
  { label: "2 years", months: 24 },
  { label: "3 years", months: 36 },
  { label: "5 years", months: 60 },
  { label: "10 years", months: 120 },
];
