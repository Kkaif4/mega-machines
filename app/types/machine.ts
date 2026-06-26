export type OperatingDomain = 'LAND' | 'WATER' | 'UNDERWATER' | 'AIR' | 'SPACE' | 'STATIONARY';

export type MachineType = 
  | 'VEHICLE'      // Haul trucks, mega-trains, rovers
  | 'EQUIPMENT'    // Excavators, cranes, tunnel boring machines
  | 'VESSEL'       // Container ships, supertankers, submarines
  | 'AIRCRAFT'     // Antonov-class planes, heavy-lift rockets
  | 'SPACECRAFT'   // Space stations, deep-space probes
  | 'COMPONENT'    // Standalone mega-engines, massive thrusters, turbines
  | 'STRUCTURE'    // Oil rigs, rocket launchpads, deep-sea platforms
  ;

export type HumanScaleCategory = 
  | 'HOUSE_SIZED'         // e.g., Belaz 75710
  | 'BOEING_747_SCALE'    // e.g., Liebherr LR 13000 boom length
  | 'SKYSCRAPER_SCALE'    // e.g., Bagger 293 height
  | 'EIFFEL_TOWER_WEIGHT' // e.g., Massive structures/excavators exceeding 10k tons
  ;

export type SuperpowerPurpose = 
  | 'EARTH_MOVER'         // Excavation, digging, mining, drilling
  | 'HEAVY_LIFTER'        // Cranes, gantry systems, hoists
  | 'GLOBAL_TRANSPORTER'  // Cargo shipping, heavy logistics, rail
  | 'SPACE_EXPLORER'      // Rockets, lunar/mars heavy hardware
  | 'ENERGY_GENERATOR'    // Standalone power plants, massive engine components
  ;

export type PowerSourceType = 
  | 'DIESEL_HYDRAULIC' 
  | 'DIESEL_ELECTRIC' 
  | 'PURE_ELECTRIC_TETHERED' 
  | 'NUCLEAR' 
  | 'CHEMICAL_ROCKET_PROPULSION'
  ;

export type DeploymentStatus = 'ACTIVE_DUTY' | 'HISTORICAL_TITAN' | 'IN_DEVELOPMENT';

export interface Company {
  name: string;
  originCountry: string;
  foundedYear: number;
  historyHighlight: string;
}

export interface Pricing {
  inrCrore: { min: number; max: number; isEstimated: boolean };
  usdMillion: { min: number; max: number; isEstimated: boolean };
}

export interface MonsterMetric {
  label: string;          // e.g., "Daily Excavation Output", "Max Thrust", "Torque"
  value: number;          // Raw numeric value for bar charts/sorting
  unit: string;           // e.g., "m³", "kN", "RPM"
  displayValue: string;   // e.g., "240,000 m³"
  analogy: string;        // The non-tech, layperson-friendly comparison
}

export interface EngineComponentDetails {
  engineType: string;         // e.g., "Two-stroke turbocharged diesel"
  displacementLiters?: number;// e.g., 25480 
  horsepower: number;         // e.g., 109000
  fuelAppetitePerHour: string;// e.g., "6,000 liters/hr (Drains a standard gas station in 5 mins)"
  thermalOutput?: string;     // e.g., "Generates enough waste heat for a small town"
  rpmRange?: string;          // e.g., "102 RPM (Incredibly slow rotation, infinite torque)"
}

export interface MachineSchema {
  id: string;                 // Unique slug for URLs (e.g., "bagger-293", "wartsila-rt-flex96c")
  name: string;
  model: string;
  imageUrl: string;
  galleryUrls?: string[];
  isFeatured: boolean;
  
  // --- New Core Monster Filters ---
  domain: OperatingDomain;
  type: MachineType;
  scaleCategory: HumanScaleCategory;
  superpower: SuperpowerPurpose;
  powerSource: PowerSourceType;
  status: DeploymentStatus;
  
  // --- Manufacturing & Business Data ---
  company: Company;
  manufacturingPeriod: {
    startYear: number;
    endYear: number | 'Present';
  };
  pricing: Pricing;
  
  // --- Physical Characteristics & Analogies ---
  primaryMetrics: MonsterMetric[]; // Weight, Height, Length, Speed structured explicitly
  
  // --- Standalone Engine Component Details OR Vehicle Powertrain ---
  engineDetails: EngineComponentDetails;
  
  // --- Relational Linkage for Engines vs Vehicles ---
  // If this item is an ENGINE, what machine does it power?
  powersMachineId?: string;   // e.g., "emma-maersk-ship"
  // If this item is a VEHICLE, what engine drives it?
  poweredByEngineId?: string; // e.g., "wartsila-14rt-flex96c"

  // --- Crew & Operational Tech ---
  operatorDetails: {
    crewSize: number;
    cabinTech: string[];      // e.g., ["360° Avoidance Radar", "Air-Conditioned Bio-Filter Safehouse"]
  };
}

export type Machine = MachineSchema;

