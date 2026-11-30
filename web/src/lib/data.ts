// ONE FLAME - Master Product, Specifications & Ecosystem Data

export interface BurnerModel {
  id: string;
  name: string;
  modelCode: string;
  capacityRange: string;
  minCapacityKcal: number;
  maxCapacityKcal: number;
  fuelConsumptionMinKgHr: number;
  fuelConsumptionMaxKgHr: number;
  fuelType: string;
  pelletSize: string;
  electricalSupply: string;
  feedingSystem: string;
  controlSystem: string;
  idealFor: string[];
  features: string[];
  description: string;
  priceEstimate?: string;
  image: string;
  badge?: string;
}

export interface PelletSpec {
  property: string;
  specification: string;
  description: string;
  commercialBenefit: string;
}

export interface RawMaterial {
  name: string;
  nameHindi: string;
  category: 'Agro Waste' | 'Wood Residue' | 'Crop Residue';
  description: string;
  calorificContribution: string;
  availability: string;
  iconName: string;
}

export interface ApplicationIndustry {
  id: string;
  title: string;
  titleHindi: string;
  suitableBurner: string;
  typicalSavings: string;
  description: string;
  benefits: string[];
  icon: string;
}

// Company Master Details
export const COMPANY_DETAILS = {
  name: "ONE FLAME",
  brandName: "One Flame",
  parentCompany: "Deo Enterprises",
  parentCompanyLegal: "Deo Enterprises (Parent Company)",
  parentLogo: "/images/deo-enterprise-logo.png",
  directorName: "Brijbhushan Singh",
  directorTitle: "Founder & Managing Director",
  directorImage: "/images/director-image.png",
  tagline: "Clean Biomass Fuel & High-Efficiency Pellet Burners",
  taglineHindi: "स्वच्छ बायोमास ईंधन एवं आधुनिक ऑटोमैटिक बर्नर क्रांति",
  // 1. One Flame Brand Operating Office
  operatingOffice: {
    brand: "One Flame Bio Energy Solutions",
    role: "Brand Operations, Commercial Consulting & Experience Center",
    address: "Ground Floor, V.K. Tower, Mohaddipur, Gorakhpur, Uttar Pradesh – 273008",
    landmark: "Ground Floor, V.K. Tower, Mohaddipur",
    city: "Gorakhpur",
    state: "Uttar Pradesh",
    pincode: "273008",
  },
  // 2. Manufacturing & Pellet Production Plant (Deo Enterprises)
  manufacturingPlant: {
    company: "Deo Enterprises",
    role: "Central Biomass Pellet Manufacturing & Heavy Engineering Plant",
    address: "Kushmahi, Near Cement Factory, Rudrapur, Uttar Pradesh",
    landmark: "Near Cement Factory, Kushmahi, Rudrapur",
    city: "Rudrapur",
    state: "Uttar Pradesh",
    logo: "/images/deo-enterprise-logo.png",
  },
  // Default legacy accessors
  address: "Ground Floor, V.K. Tower, Mohaddipur, Gorakhpur, Uttar Pradesh – 273008",
  plantAddress: "Kushmahi, Near Cement Factory, Rudrapur, Uttar Pradesh",
  officeAddress: "Ground Floor, V.K. Tower, Mohaddipur, Gorakhpur, Uttar Pradesh – 273008",
  city: "Gorakhpur",
  state: "Uttar Pradesh",
  pincode: "273008",
  phone: "+91 7052529336",
  phoneRaw: "7052529336",
  whatsapp: "+917052529336",
  email: "tinkuniit@gmail.com",
  workingHours: "Monday - Saturday: 9:00 AM - 7:00 PM",
  established: "2024",
  gstin: "Available on Official Quotation & Invoice",
};

// Burner Models from Brochure
export const BURNER_MODELS: BurnerModel[] = [
  {
    id: "brv30-1",
    name: "Industrial Pellet Burner BRV30-1",
    modelCode: "BRV30-1 Kcal",
    capacityRange: "20,000 – 1,00,000 Kcal/hr",
    minCapacityKcal: 20000,
    maxCapacityKcal: 100000,
    fuelConsumptionMinKgHr: 5,
    fuelConsumptionMaxKgHr: 25,
    fuelType: "Biomass Pellets / Wood Pellets",
    pelletSize: "6 mm – 10 mm",
    electricalSupply: "220V Single Phase / 415V Three Phase",
    feedingSystem: "Micro-stepper Automatic Auger Screw Feeder",
    controlSystem: "Intelligent Microprocessor Panel with Temp Sensor",
    idealFor: [
      "Namkeen Factories (Single Bhatti)",
      "Sweet Manufacturing (Halwai Units)",
      "Medium Bakeries & Ovens",
      "Hotel & Restaurant Kitchens",
      "Medium Catering Units"
    ],
    features: [
      "Precision Temperature Sensor for steady cooking heat",
      "Continuous auto fuel feeding (no manual coal throwing)",
      "Zero coal smoke inside kitchen - clean indoor air",
      "Instant flame ignition and quick heat ramp-up",
      "Robust stainless-steel combustion inner nozzle"
    ],
    description: "Compact high-efficiency commercial biomass burner engineered for commercial kitchens, namkeen manufacturing, and sweet making units replacing expensive LPG cylinders and polluting coal.",
    priceEstimate: "Contact for Quotation",
    image: "/images/burner-brv30.jpg",
    badge: "Popular Commercial Choice"
  },
  {
    id: "brv50-1",
    name: "High-Heat Pellet Burner BRV50-1",
    modelCode: "BRV50-1 Kcal",
    capacityRange: "30,000 – 1,00,000 Kcal/hr",
    minCapacityKcal: 30000,
    maxCapacityKcal: 100000,
    fuelConsumptionMinKgHr: 7,
    fuelConsumptionMaxKgHr: 25,
    fuelType: "Biomass Pellets / Agri-Residue Pellets",
    pelletSize: "6 mm – 10 mm",
    electricalSupply: "220V / 415V 50Hz",
    feedingSystem: "Heavy-Duty Dual-Gear Screw Feeder with Hopper",
    controlSystem: "Advanced Digital Controller with Thermal Cut-off",
    idealFor: [
      "Namkeen & Snack Manufacturing Lines",
      "Large Bakery Rotational Ovens",
      "Large Institutional Canteens",
      "Drying & Food Dehydration Chambers",
      "Hotels & Multi-Kitchen Banquets"
    ],
    features: [
      "Heavy duty thermal insulation chamber",
      "Dual fan forced secondary air combustion system",
      "Minimal ash residue (approx. 1% with high-grade pellets)",
      "Automatic over-temperature thermal safety trip",
      "Continuous 18-hour industrial operation capable"
    ],
    description: "Built for continuous commercial processing with high thermal efficiency, reduced electrical load, and enhanced flame retention for uniform heating.",
    priceEstimate: "Contact for Quotation",
    image: "/images/burner-brv50-1.jpg",
    badge: "Industrial Workhorse"
  },
  {
    id: "brv50-2",
    name: "Heavy Industrial Pellet Burner BRV50-2",
    modelCode: "BRV50-2 Kcal",
    capacityRange: "50,000 – 2,00,000 Kcal/hr",
    minCapacityKcal: 50000,
    maxCapacityKcal: 200000,
    fuelConsumptionMinKgHr: 10,
    fuelConsumptionMaxKgHr: 50,
    fuelType: "High-Density Biomass & Wood Pellets",
    pelletSize: "6 mm – 10 mm",
    electricalSupply: "415V Three Phase Industrial Power",
    feedingSystem: "Heavy Industrial Variable Frequency Drive (VFD) Auger",
    controlSystem: "PLC-ready Intelligent Digital Thermostat & Modulation",
    idealFor: [
      "Large Industrial Namkeen & Chips Plants",
      "Commercial Boilers & Steam Generators",
      "Large Marriage Gardens & Bulk Event Caterers",
      "Food Processing & Milk Evaporators",
      "Industrial Powder Coating & Paint Baking Ovens"
    ],
    features: [
      "Up to 2,00,000 Kcal/hour maximum heat output",
      "Supports 10 kg to 50 kg/hr modulated pellet consumption",
      "Industrial refractory brick lined combustion sleeve",
      "Multi-stage flame modulation (Low/Med/High)",
      "Over 60% fuel cost savings compared to Commercial LPG and Diesel"
    ],
    description: "Our flagship high-capacity heavy industrial biomass burner designed for large steam boilers, massive food processing plants, and continuous high-heat manufacturing lines.",
    priceEstimate: "Contact for Quotation",
    image: "/images/burner-brv50-2.jpg",
    badge: "Maximum Output (2 Lakh Kcal)"
  }
];

// Biomass Pellets Fuel Specifications
export const PELLET_SPECS: PelletSpec[] = [
  {
    property: "Gross Calorific Value (GCV)",
    specification: "2,800 – 4,000 kcal/kg",
    description: "High energy density matching or exceeding commercial steam coal with clean combustion.",
    commercialBenefit: "Gives intense uniform flame required for frying, boiling, and baking."
  },
  {
    property: "Moisture Content",
    specification: "Below 14% (Optimum 8-10%)",
    description: "Precision dried organic biomass compressed under extreme pressure.",
    commercialBenefit: "Instant ignition without smoke, hiss, or flame quenching."
  },
  {
    property: "Pellet Diameter",
    specification: "6 mm – 10 mm cylindrical",
    description: "Standardized dimensions perfectly compatible with BRV series auto-feeders.",
    commercialBenefit: "Zero jamming in the automated screw feed pipe."
  },
  {
    property: "Ash Content",
    specification: "Brochure spec: Below 14% (Tested claimed: ~1%)",
    description: "Brochure shows below 14%; One Flame field trials show ~1 kg ash from 100 kg fuel.",
    commercialBenefit: "Minimal burner cleaning frequency; ash can be recycled as organic potassium fertilizer."
  },
  {
    property: "Raw Material Base",
    specification: "100% Organic Agri-Waste & Residue",
    description: "Parali, rice husk, sawdust, peanut shells, bagasse, tree trimmings.",
    commercialBenefit: "Carbon-neutral renewable fuel immune to international crude oil / coal price swings."
  }
];

// Raw Materials Breakdown
export const RAW_MATERIALS: RawMaterial[] = [
  {
    name: "Straw / Parali",
    nameHindi: "पराली एवं फसल अवशेष",
    category: "Agro Waste",
    description: "Prevents crop stubble burning in UP & North India while creating clean energy.",
    calorificContribution: "3,200 – 3,500 kcal/kg",
    availability: "Abundant post-harvest season",
    iconName: "Wheat"
  },
  {
    name: "Rice Husk",
    nameHindi: "चावल की भूसी (धान छिलका)",
    category: "Agro Waste",
    description: "Dry, low moisture milling byproduct giving consistent burn properties.",
    calorificContribution: "3,000 – 3,400 kcal/kg",
    availability: "Year-round from local rice mills",
    iconName: "Sprout"
  },
  {
    name: "Peanut Shells",
    nameHindi: "मूंगफली के छिलके",
    category: "Agro Waste",
    description: "High oil trace content providing rapid heat release and high calorific value.",
    calorificContribution: "4,000 – 4,200 kcal/kg",
    availability: "Seasonal oil expeller source",
    iconName: "Nut"
  },
  {
    name: "Sawdust & Wood Shavings",
    nameHindi: "लकड़ी का बुरादा / छिलन",
    category: "Wood Residue",
    description: "Very low ash, high lignin natural binding agent for hard pellets.",
    calorificContribution: "3,800 – 4,300 kcal/kg",
    availability: "Local sawmills & carpentry units",
    iconName: "Trees"
  },
  {
    name: "Sugarcane Bagasse",
    nameHindi: "गन्ने की खोई",
    category: "Agro Waste",
    description: "Fibrous sugar mill residue with excellent compression properties.",
    calorificContribution: "3,200 – 3,600 kcal/kg",
    availability: "Sugar belt of Gorakhpur & Eastern UP",
    iconName: "Clover"
  },
  {
    name: "Tree Branches & Wood Waste",
    nameHindi: "पेड़ों की टहनियाँ एवं वेस्ट वुड",
    category: "Wood Residue",
    description: "Chipped and shredded dry biomass from agro-forestry pruning.",
    calorificContribution: "3,500 – 4,000 kcal/kg",
    availability: "Local rural collection points",
    iconName: "Axe"
  }
];

// Target Industries
export const TARGET_APPLICATIONS: ApplicationIndustry[] = [
  {
    id: "namkeen",
    title: "Namkeen & Farsan Manufacturing",
    titleHindi: "नमकीन एवं स्नैक्स निर्माण इकाइयाँ",
    suitableBurner: "BRV30-1 & BRV50-1",
    typicalSavings: "40% to 55% Cost Reduction vs LPG",
    description: "Continuous frying requires rock-steady oil temperature. One Flame burners maintain exact oil temp without soot falling into food oil.",
    benefits: [
      "No food contamination from coal dust",
      "Stable oil frying temperature",
      "Eliminates dependency on commercial LPG cylinders",
      "Huge operational cost savings"
    ],
    icon: "UtensilsCrossed"
  },
  {
    id: "catering",
    title: "Wedding Caterers & Banquet Halls",
    titleHindi: "शादी-समारोह कैटरर्स एवं बैंक्वेट हॉल्स",
    suitableBurner: "BRV30-1 & BRV50-2",
    typicalSavings: "Save ₹15,000–₹35,000 per major wedding event",
    description: "High-volume tandoor, kadhai, and buffet cooking without the smoke and heat exhaustion of raw coal bhattis.",
    benefits: [
      "Smoke-free event cooking environment",
      "Rapid turnaround for large volume batches",
      "Easy pellet transport in clean bags",
      "Zero black soot on utensils"
    ],
    icon: "Sparkles"
  },
  {
    id: "bakeries",
    title: "Bakeries & Industrial Ovens",
    titleHindi: "बेकरी एवं रोटेशनल ओवन",
    suitableBurner: "BRV50-1 & BRV50-2",
    typicalSavings: "Replaces costly diesel burners with 50% fuel economy",
    description: "Consistent thermal output for bread, biscuit, and rusk baking chambers with automated temperature modulation.",
    benefits: [
      "Clean combustion chamber without diesel stench",
      "Automated PID temperature control integration",
      "Lower maintenance than diesel injection nozzles",
      "Green carbon credits compliance"
    ],
    icon: "Cake"
  },
  {
    id: "sweets",
    title: "Sweet Manufacturing & Halwai Units",
    titleHindi: "मिठाई निर्माता एवं हलवाई कारखाने",
    suitableBurner: "BRV30-1 Kcal",
    typicalSavings: "Save up to 45% compared to commercial gas",
    description: "For continuous milk boiling, khoya reduction, chashni preparation, and large syrup vats.",
    benefits: [
      "Precise simmer and high flame adjustments",
      "Clean hygienic work environment",
      "Zero cylinder black-marketing risk",
      "Continuous run without interruption"
    ],
    icon: "Flame"
  },
  {
    id: "food-processing",
    title: "Food Processing & Boilers",
    titleHindi: "फूड प्रोसेसिंग एवं स्टीम बॉयलर्स",
    suitableBurner: "BRV50-2 Kcal (2 Lakh Kcal)",
    typicalSavings: "Save 30–45% vs Steam Coal / Diesel",
    description: "Replaces dirty coal in small to medium industrial steam generators and pasteurization plants.",
    benefits: [
      "Fully automated fuel feeding replaces manual boiler-men",
      "Complies with UP Pollution Control Board clean fuel norms",
      "Consistent calorific value delivery",
      "Bulk delivery network directly to your factory"
    ],
    icon: "Factory"
  },
  {
    id: "domestic",
    title: "Domestic & Community Kitchens",
    titleHindi: "घरेलू एवं आश्रम/हॉस्टल भोजनालय",
    suitableBurner: "Compact Domestic Models",
    typicalSavings: "Affordable cooking fuel with doorstep reordering",
    description: "Empowers households and institutions with safe, smokeless pellet cooking stoves backed by app-based fuel delivery.",
    benefits: [
      "Safe indoor air quality",
      "Compact easy-to-use stove design",
      "Repeat fuel bags available via mobile app",
      "Local service and repair assurance"
    ],
    icon: "Home"
  }
];

// Fuel Packaging Packages
export const FUEL_PACKAGES = [
  { id: "pkg-10kg", weightKg: 10, name: "10 KG Trial Bag", priceInr: 160, perKg: "₹16.00/kg", bestFor: "Domestic & Sample Trial" },
  { id: "pkg-25kg", weightKg: 25, name: "25 KG Standard Bag", priceInr: 375, perKg: "₹15.00/kg", bestFor: "Restaurants & Small Halwai" },
  { id: "pkg-50kg", weightKg: 50, name: "50 KG Commercial Sack", priceInr: 700, perKg: "₹14.00/kg", bestFor: "Catering & Namkeen Bhatti" },
  { id: "pkg-1ton", weightKg: 1000, name: "1 Ton Industrial Bulk", priceInr: 11500, perKg: "₹11.50/kg", bestFor: "Factories & Large Processing Units" }
];

// The Complete 10-Step Customer Journey
export const CUSTOMER_JOURNEY_STEPS = [
  { step: 1, title: "Discover & Consult", desc: "Discover One Flame online or through local Gorakhpur showroom with expert fuel capacity audit." },
  { step: 2, title: "Choose Burner Model", desc: "Select BRV30-1, BRV50-1, or BRV50-2 based on your kitchen or factory Kcal requirement." },
  { step: 3, title: "Stove Delivery & Setup", desc: "Doorstep machine delivery with on-site technician installation and operator training." },
  { step: 4, title: "Initial Fuel Package", desc: "Comes with complimentary initial pellet fuel bags to start production immediately." },
  { step: 5, title: "Mobile App Registration", desc: "Customer registers their burner serial number in the One Flame App for active warranty." },
  { step: 6, title: "1-Click Fuel Reorder", desc: "When fuel runs low, simply tap 'Reorder Fuel' on the mobile app or call our support." },
  { step: 7, title: "Fast Local Delivery", desc: "Dispatched from nearby city warehouse or authorized dealer directly to your kitchen." },
  { step: 8, title: "Live Order Tracking", desc: "Track fuel delivery status, dispatch updates, and driver contact directly in the app." },
  { step: 9, title: "On-Demand Service", desc: "Raise service complaints or request preventive maintenance with technician tracking." },
  { step: 10, title: "Lifelong Recurring Supply", desc: "Enjoy uninterrupted recurring fuel subscriptions and sustainable savings year after year." }
];
