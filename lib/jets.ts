export interface FighterJet {
  id: string;
  name: string;
  country: string;
  flagEmoji: string;
  imagePath: string;
  maxSpeed: number; // in km/h
  role: string;
  generation: string;
  description: string;
  firstFlight: number;
  status: string;
}

export const fighterJets: FighterJet[] = [
  {
    id: "f22",
    name: "F-22 Raptor",
    country: "United States",
    flagEmoji: "🇺🇸",
    imagePath: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
    maxSpeed: 2410,
    role: "Air Superiority Fighter",
    generation: "5th Generation",
    description: "The F-22 Raptor is a single-seat, twin-engine, all-weather stealth tactical fighter aircraft developed for the United States Air Force. It is considered one of the most advanced fighter jets in the world with superior stealth, speed, and maneuverability.",
    firstFlight: 1997,
    status: "In Service"
  },
  {
    id: "su57",
    name: "Su-57 Felon",
    country: "Russia",
    flagEmoji: "🇷🇺",
    imagePath: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&h=600&fit=crop",
    maxSpeed: 2600,
    role: "Multirole Fighter",
    generation: "5th Generation",
    description: "The Sukhoi Su-57 is a stealth, single-seat, twin-engine multirole fifth-generation fighter aircraft designed for air superiority and attack operations. It is Russia's first operational stealth aircraft.",
    firstFlight: 2010,
    status: "In Service"
  },
  {
    id: "f35",
    name: "F-35 Lightning II",
    country: "United States",
    flagEmoji: "🇺🇸",
    imagePath: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
    maxSpeed: 1930,
    role: "Multirole Fighter",
    generation: "5th Generation",
    description: "The F-35 Lightning II is a family of single-seat, single-engine, all-weather stealth multirole combat aircraft designed for ground-attack and air-superiority missions. It comes in three variants: F-35A (conventional), F-35B (STOVL), and F-35C (carrier-based).",
    firstFlight: 2006,
    status: "In Service"
  },
  {
    id: "eurofighter",
    name: "Eurofighter Typhoon",
    country: "Multinational",
    flagEmoji: "🇪🇺",
    imagePath: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&h=600&fit=crop",
    maxSpeed: 2495,
    role: "Multirole Fighter",
    generation: "4.5th Generation",
    description: "The Eurofighter Typhoon is a twin-engine, canard-delta wing, multirole fighter aircraft. It was developed by a consortium of Airbus, BAE Systems, and Leonardo. The aircraft is in service with several European air forces.",
    firstFlight: 1994,
    status: "In Service"
  },
  {
    id: "rafale",
    name: "Dassault Rafale",
    country: "France",
    flagEmoji: "🇫🇷",
    imagePath: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&h=600&fit=crop",
    maxSpeed: 1912,
    role: "Multirole Fighter",
    generation: "4.5th Generation",
    description: "The Dassault Rafale is a French twin-engine, canard delta wing, multirole fighter aircraft designed and built by Dassault Aviation. It is capable of carrying out a wide range of short and long-range missions.",
    firstFlight: 1986,
    status: "In Service"
  },
  {
    id: "j20",
    name: "Chengdu J-20",
    country: "China",
    flagEmoji: "🇨🇳",
    imagePath: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&h=600&fit=crop",
    maxSpeed: 2100,
    role: "Air Superiority Fighter",
    generation: "5th Generation",
    description: "The Chengdu J-20, also known as Mighty Dragon, is a stealth, twinjet, all-weather, fifth-generation fighter aircraft developed by China's Chengdu Aerospace Corporation. It is China's first operational stealth aircraft.",
    firstFlight: 2011,
    status: "In Service"
  },
  {
    id: "gripen",
    name: "Saab Gripen E",
    country: "Sweden",
    flagEmoji: "🇸🇪",
    imagePath: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&h=600&fit=crop",
    maxSpeed: 2200,
    role: "Multirole Fighter",
    generation: "4.5th Generation",
    description: "The Saab JAS 39 Gripen is a light single-engine multirole fighter aircraft manufactured by the Swedish aerospace company Saab. The Gripen E is the latest variant with enhanced capabilities and modern avionics.",
    firstFlight: 1988,
    status: "In Service"
  },
  {
    id: "f15",
    name: "F-15 Eagle",
    country: "United States",
    flagEmoji: "🇺🇸",
    imagePath: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
    maxSpeed: 2655,
    role: "Air Superiority Fighter",
    generation: "4th Generation",
    description: "The McDonnell Douglas F-15 Eagle is an American twin-engine, all-weather tactical fighter aircraft designed by McDonnell Douglas. It is one of the most successful modern fighters with over 100 aerial combat victories and zero losses in air-to-air combat.",
    firstFlight: 1972,
    status: "In Service"
  }
];

// Country gradient colors mapping
export const countryGradients: Record<string, string> = {
  "United States": "from-blue-500/20 via-red-500/20 to-blue-500/20",
  "Russia": "from-red-500/20 via-blue-500/20 to-red-500/20",
  "Multinational": "from-blue-500/20 via-yellow-500/20 to-blue-500/20",
  "France": "from-blue-500/20 via-white/20 to-red-500/20",
  "China": "from-red-500/20 via-yellow-500/20 to-red-500/20",
  "Sweden": "from-blue-500/20 via-yellow-500/20 to-blue-500/20",
};

