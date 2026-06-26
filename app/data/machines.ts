import { Machine } from "@/app/types/machine";

export type { Machine } from "@/app/types/machine";

export const machines: Machine[] = [
  {
    id: "belaz-75710",
    poweredByEngineId: "mtu-dd-16v4000",
    name: "Belaz 75710",
    model: "75710",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "LAND",
    type: "VEHICLE",
    scaleCategory: "HOUSE_SIZED",
    superpower: "GLOBAL_TRANSPORTER",
    powerSource: "DIESEL_ELECTRIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "BelAZ",
      originCountry: "Belarus",
      foundedYear: 1948,
      historyHighlight:
        "Developed to meet the extreme demands of Siberian and high-altitude mining, featuring a unique dual-engine setup and all-wheel steering.",
    },
    manufacturingPeriod: {
      startYear: 2013,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 56.7, max: 70.8, isEstimated: true },
      usdMillion: { min: 7.5, max: 9.5, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Payload Capacity",
        value: 450,
        unit: "tonnes",
        displayValue: "450 tonnes",
        analogy: "Equivalent to carrying about 300 family cars simultaneously.",
      },
      {
        label: "Weight",
        value: 360,
        unit: "tonnes",
        displayValue: "360 tonnes",
        analogy: "Weighs more than two fully loaded Boeing 747 airplanes.",
      },
      {
        label: "Speed",
        value: 64,
        unit: "km/h",
        displayValue: "64 km/h",
        analogy: "As fast as a running greyhound, despite carrying a mountain.",
      },
      {
        label: "Length",
        value: 20.6,
        unit: "meters",
        displayValue: "20.6 m",
        analogy: "Longer than two double-decker buses parked end-to-end.",
      },
      {
        label: "Height",
        value: 8.2,
        unit: "meters",
        displayValue: "8.2 m",
        analogy: "As tall as a three-story apartment building.",
      },
    ],
    engineDetails: {
      engineType: "MTU DD 16V4000 V16 diesel (x2)",
      displacementLiters: 130,
      horsepower: 4600,
      fuelAppetitePerHour:
        "650 liters/hr (Consumes a bathtub full of fuel every 15 minutes)",
      thermalOutput:
        "Generates enough waste heat to warm a medium apartment block in winter",
      rpmRange: "1800 RPM",
    },
    operatorDetails: {
      crewSize: 2,
      cabinTech: [
        "360° Camera Monitoring",
        "High-Strength ROPS/FOPS Protective Structure",
        "Automated Fire Suppression System",
      ],
    },
  },
  {
    id: "caterpillar-6090-fs",
    poweredByEngineId: "cummins-qsk60",
    name: "Caterpillar 6090 FS",
    model: "6090 FS",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "LAND",
    type: "EQUIPMENT",
    scaleCategory: "HOUSE_SIZED",
    superpower: "EARTH_MOVER",
    powerSource: "DIESEL_HYDRAULIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "Caterpillar Inc.",
      originCountry: "USA",
      foundedYear: 1925,
      historyHighlight:
        "Built as the ultimate tool for high-production mining operations. The 6090 FS is the largest hydraulic excavator on earth, loading trucks in just a few passes.",
    },
    manufacturingPeriod: {
      startYear: 2012,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 166.0, max: 249.0, isEstimated: false },
      usdMillion: { min: 20.0, max: 30.0, isEstimated: false },
    },
    primaryMetrics: [
      {
        label: "Weight",
        value: 980,
        unit: "tonnes",
        displayValue: "980 tonnes",
        analogy: "Weighs as much as six fully grown blue whales.",
      },
      {
        label: "Bucket Capacity",
        value: 52,
        unit: "m³",
        displayValue: "52 m³",
        analogy: "Can scoop up an entire school bus in a single bite.",
      },
      {
        label: "Shovel Force",
        value: 2200,
        unit: "kN",
        displayValue: "2,200 kN",
        analogy: "Exerts enough force to easily rip through solid rock face.",
      },
      {
        label: "Height",
        value: 10.0,
        unit: "meters",
        displayValue: "10.0 m",
        analogy: "Reaches up to the roof of a four-story building.",
      },
    ],
    engineDetails: {
      engineType: "Cummins QSK60 V16 diesel (x2)",
      displacementLiters: 120,
      horsepower: 4500,
      fuelAppetitePerHour:
        "900 liters/hr (Empties a typical home heating oil tank in 1 hour)",
    },
    operatorDetails: {
      crewSize: 1,
      cabinTech: [
        "Pneumatic Active Cab Suspension",
        "HEPA Air Filtration System",
        "Integrated Payload Measurement System",
      ],
    },
  },
  {
    id: "liebherr-lr-13000",
    name: "Liebherr LR 13000",
    model: "LR 13000",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "LAND",
    type: "EQUIPMENT",
    scaleCategory: "BOEING_747_SCALE",
    superpower: "HEAVY_LIFTER",
    powerSource: "DIESEL_HYDRAULIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "Liebherr",
      originCountry: "Germany",
      foundedYear: 1949,
      historyHighlight:
        "Designed for massive industrial installations, particularly in power plant construction and refinery setups. It is the most powerful conventional crawler crane.",
    },
    manufacturingPeriod: {
      startYear: 2010,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 225.0, max: 250.0, isEstimated: true },
      usdMillion: { min: 27.0, max: 30.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Max Lifting Capacity",
        value: 3000,
        unit: "tonnes",
        displayValue: "3,000 tonnes",
        analogy: "Can lift the weight of 15 Statue of Liberties at once.",
      },
      {
        label: "Height",
        value: 245,
        unit: "meters",
        displayValue: "245 m",
        analogy: "Can place a payload near the top of the Eiffel Tower.",
      },
      {
        label: "Weight",
        value: 740,
        unit: "tonnes",
        displayValue: "740 tonnes",
        analogy: "Weighs equivalent to a fleet of 500 average passenger cars.",
      },
      {
        label: "Boom Length",
        value: 120,
        unit: "meters",
        displayValue: "120 m",
        analogy: "Longer than a professional soccer field.",
      },
      {
        label: "Counterweight",
        value: 1900,
        unit: "tonnes",
        displayValue: "1,900 tonnes",
        analogy: "Uses ballast equal to 1,000 heavy SUVs to prevent tipping.",
      },
    ],
    engineDetails: {
      engineType: "Liebherr V8 diesel",
      displacementLiters: 16.2,
      horsepower: 1360,
      fuelAppetitePerHour:
        "250 liters/hr (Fills a standard car tank every 12 minutes)",
    },
    operatorDetails: {
      crewSize: 2,
      cabinTech: [
        "Wind-Speed Telemetry Receiver",
        "Dual-redundant Load Moment Limiter",
        "Ergonomic Joystick Controls",
      ],
    },
  },
  {
    id: "bagger-293",
    name: "Bagger 293",
    model: "Bagger 293",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "LAND",
    type: "EQUIPMENT",
    scaleCategory: "SKYSCRAPER_SCALE",
    superpower: "EARTH_MOVER",
    powerSource: "PURE_ELECTRIC_TETHERED",
    status: "ACTIVE_DUTY",
    company: {
      name: "TAKRAF",
      originCountry: "Germany",
      foundedYear: 1948,
      historyHighlight:
        "Holds the Guinness World Record for the largest and heaviest land vehicle. It operates in open-cast lignite mines in Germany.",
    },
    manufacturingPeriod: {
      startYear: 1995,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 830, max: 830, isEstimated: true },
      usdMillion: { min: 100, max: 100, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Weight",
        value: 14200,
        unit: "tonnes",
        displayValue: "14,200 tonnes",
        analogy: "Weighs more than the entire Eiffel Tower.",
      },
      {
        label: "Height",
        value: 96,
        unit: "meters",
        displayValue: "96 m",
        analogy: "Stands taller than the Statue of Liberty.",
      },
      {
        label: "Length",
        value: 225,
        unit: "meters",
        displayValue: "225 m",
        analogy:
          "Stretches over the length of two professional football fields.",
      },
      {
        label: "Daily Excavation",
        value: 240000,
        unit: "m³",
        displayValue: "240,000 m³",
        analogy:
          "Can fill a football stadium to the top with soil in a single day.",
      },
      {
        label: "Wheel Diameter",
        value: 21.6,
        unit: "meters",
        displayValue: "21.6 m",
        analogy: "The digging wheel is as tall as a 7-story building.",
      },
    ],
    engineDetails: {
      engineType:
        "Multiple High-Voltage Electric Motors (External Grid powered)",
      horsepower: 22250,
      fuelAppetitePerHour:
        "Uses 16.5 Megawatts of electrical power (Powers a town of 20,000 residents)",
    },
    operatorDetails: {
      crewSize: 5,
      cabinTech: [
        "Grid Power Management Console",
        "Industrial Laser Profilers",
        "Vibration Analysis System",
      ],
    },
  },
  {
    id: "wartsila-rt-flex96c",
    name: "Wärtsilä RT-flex96C",
    model: "14-Cylinder RT-flex96C",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "STATIONARY",
    type: "COMPONENT",
    scaleCategory: "HOUSE_SIZED",
    superpower: "ENERGY_GENERATOR",
    powerSource: "DIESEL_HYDRAULIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "Wärtsilä",
      originCountry: "Finland",
      foundedYear: 1834,
      historyHighlight:
        "The largest and most powerful reciprocating diesel engine on Earth, designed to power the world's largest container vessels.",
    },
    manufacturingPeriod: {
      startYear: 2006,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 200, max: 200, isEstimated: true },
      usdMillion: { min: 25, max: 25, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Weight",
        value: 2300,
        unit: "tonnes",
        displayValue: "2,300 tonnes",
        analogy: "Weighs as much as 1,500 average family hatchbacks combined.",
      },
      {
        label: "Height",
        value: 13.5,
        unit: "meters",
        displayValue: "13.5 m",
        analogy: "As tall as a 4-story building.",
      },
      {
        label: "Length",
        value: 26.6,
        unit: "meters",
        displayValue: "26.6 m",
        analogy: "Longer than a professional tennis court.",
      },
      {
        label: "Power Output",
        value: 80080,
        unit: "kW",
        displayValue: "80,080 kW",
        analogy: "Produces enough raw power to run 80,000 households.",
      },
    ],
    engineDetails: {
      engineType: "2-stroke turbocharged common-rail diesel",
      displacementLiters: 25480,
      horsepower: 109000,
      fuelAppetitePerHour:
        "6,000 liters/hr (Drains a standard gas station fuel tank in under 5 minutes)",
      thermalOutput:
        "Generates enough waste heat to heat 10,000 homes in winter",
      rpmRange:
        "92 - 102 RPM (Runs incredibly slow to prevent wear, produces massive torque)",
    },
    operatorDetails: {
      crewSize: 1,
      cabinTech: [
        "Common-Rail Electronic Injection Monitor",
        "Thermal Bearing Sensor Array",
        "Scavenge Air Pressure Regulators",
      ],
    },
    powersMachineId: "emma-maersk",
  },
  {
    id: "emma-maersk",
    name: "Emma Mærsk",
    model: "PS-Class Container Vessel",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "WATER",
    type: "VESSEL",
    scaleCategory: "EIFFEL_TOWER_WEIGHT",
    superpower: "GLOBAL_TRANSPORTER",
    powerSource: "DIESEL_ELECTRIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "Maersk Line",
      originCountry: "Denmark",
      foundedYear: 1904,
      historyHighlight:
        "When launched in 2006, Emma Maersk was the largest container ship ever built, revolutionizing global logistics with its massive size and efficiency.",
    },
    manufacturingPeriod: {
      startYear: 2006,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 1200, max: 1200, isEstimated: false },
      usdMillion: { min: 145, max: 145, isEstimated: false },
    },
    primaryMetrics: [
      {
        label: "Weight",
        value: 170900,
        unit: "tonnes",
        displayValue: "170,900 tonnes",
        analogy: "Weighs more than 17 Eiffel Towers fully loaded.",
      },
      {
        label: "Height",
        value: 30,
        unit: "meters",
        displayValue: "30 m",
        analogy: "Draft and hull height equal to a 10-story skyscraper.",
      },
      {
        label: "Length",
        value: 397,
        unit: "meters",
        displayValue: "397 m",
        analogy: "Longer than four professional soccer fields end-to-end.",
      },
      {
        label: "Speed",
        value: 47,
        unit: "km/h",
        displayValue: "47 km/h (25.5 knots)",
        analogy:
          "Travels at 25.5 knots, incredibly fast for a vessel of this size.",
      },
      {
        label: "Capacity",
        value: 14770,
        unit: "TEU",
        displayValue: "14,770 TEU",
        analogy:
          "Can carry 14,770 shipping containers, holding millions of products.",
      },
    ],
    engineDetails: {
      engineType: "Wärtsilä 14RT-flex96C diesel engine",
      displacementLiters: 25480,
      horsepower: 109000,
      fuelAppetitePerHour:
        "6,000 liters/hr (Drains a standard gas station in 5 mins)",
    },
    operatorDetails: {
      crewSize: 13,
      cabinTech: [
        "Satellite Auto-Navigation System",
        "3D Radar Collision Avoidance",
        "Electronic Engine Management Suite",
      ],
    },
    poweredByEngineId: "wartsila-rt-flex96c",
  },
  {
    id: "nasa-crawler-transporter-2",
    poweredByEngineId: "alco-251c",
    name: "NASA Crawler-Transporter 2",
    model: "CT-2",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "LAND",
    type: "VEHICLE",
    scaleCategory: "SKYSCRAPER_SCALE",
    superpower: "GLOBAL_TRANSPORTER",
    powerSource: "DIESEL_ELECTRIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "Marion Power Shovel Co.",
      originCountry: "USA",
      foundedYear: 1965,
      historyHighlight:
        "Commissioned by NASA in the 1960s to move the Saturn V, later modified to Crawler-Transporter 2 (CT-2) to transport the massive Space Launch System (SLS) rocket.",
    },
    manufacturingPeriod: {
      startYear: 1965,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 1162.0, max: 1162.0, isEstimated: true },
      usdMillion: { min: 140.0, max: 140.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Weight",
        value: 3000,
        unit: "tonnes",
        displayValue: "3,000 tonnes",
        analogy: "Weighs as much as 3,000 family cars combined.",
      },
      {
        label: "Payload Capacity",
        value: 8200,
        unit: "tonnes",
        displayValue: "8,200 tonnes",
        analogy:
          "Can transport a fully loaded rocket launcher plus support structures.",
      },
      {
        label: "Top Speed",
        value: 1.6,
        unit: "km/h",
        displayValue: "1.6 km/h (loaded)",
        analogy:
          "Takes several hours to complete the 6.8-kilometer journey from VAB to launch pad.",
      },
      {
        label: "Dimensions",
        value: 40,
        unit: "meters",
        displayValue: "40m x 35m",
        analogy:
          "The flat platform is large enough to host a professional baseball infield.",
      },
    ],
    engineDetails: {
      engineType: "Alco 251C 16-cylinder diesel engines (x2)",
      displacementLiters: 115,
      horsepower: 5500,
      fuelAppetitePerHour: "1,135 liters/hr (Consumes 290 gallons per mile)",
    },
    operatorDetails: {
      crewSize: 30,
      cabinTech: [
        "Laser Docking Alignment System",
        "Dynamic Platform Leveling System",
        "Dual-Redundant Control Cabins",
      ],
    },
  },
  {
    id: "stratolaunch-roc",
    poweredByEngineId: "pratt-whitney-pw4056",
    name: "Stratolaunch Roc",
    model: "Model 351",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "AIR",
    type: "AIRCRAFT",
    scaleCategory: "BOEING_747_SCALE",
    superpower: "GLOBAL_TRANSPORTER",
    powerSource: "CHEMICAL_ROCKET_PROPULSION",
    status: "ACTIVE_DUTY",
    company: {
      name: "Scales Composites",
      originCountry: "USA",
      foundedYear: 1982,
      historyHighlight:
        "Founded by Paul Allen to develop a massive air-launch platform. Built using major components from two Boeing 747s.",
    },
    manufacturingPeriod: {
      startYear: 2011,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 3320.0, max: 3320.0, isEstimated: true },
      usdMillion: { min: 400.0, max: 400.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Wingspan",
        value: 117,
        unit: "meters",
        displayValue: "117 m",
        analogy:
          "Wider than the entire length of a professional FIFA soccer field.",
      },
      {
        label: "Weight",
        value: 226,
        unit: "tonnes",
        displayValue: "226 tonnes (empty)",
        analogy:
          "Empty weight is equivalent to about 150 average passenger cars.",
      },
      {
        label: "Max Takeoff Weight",
        value: 589,
        unit: "tonnes",
        displayValue: "589 tonnes",
        analogy:
          "Can lift off carrying a payload heavier than a fully loaded Boeing 747.",
      },
      {
        label: "Length",
        value: 73,
        unit: "meters",
        displayValue: "73 m",
        analogy: "Longer than a standard Olympic-size swimming pool.",
      },
    ],
    engineDetails: {
      engineType: "Pratt & Whitney PW4056 turbofans (x6)",
      horsepower: 18000,
      fuelAppetitePerHour:
        "8,500 liters/hr (Consumes standard jet A-1 at high altitude)",
    },
    operatorDetails: {
      crewSize: 3,
      cabinTech: [
        "Twin-Fuselage Split Control Tech",
        "Integrated Payload Launch Sequencer",
        "Advanced Avionics Suite",
      ],
    },
  },
  {
    id: "prelude-flng",
    name: "Prelude FLNG",
    model: "FLNG-1",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "WATER",
    type: "STRUCTURE",
    scaleCategory: "SKYSCRAPER_SCALE",
    superpower: "ENERGY_GENERATOR",
    powerSource: "DIESEL_ELECTRIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "Samsung Heavy Industries",
      originCountry: "South Korea",
      foundedYear: 1974,
      historyHighlight:
        "Built for Shell, the Prelude Floating Liquefied Natural Gas platform extracts, refines, and freezes natural gas over deep oceans.",
    },
    manufacturingPeriod: {
      startYear: 2012,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 103750.0, max: 103750.0, isEstimated: true },
      usdMillion: { min: 12500.0, max: 12500.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Length",
        value: 488,
        unit: "meters",
        displayValue: "488 m",
        analogy: "Longer than four professional soccer fields laid end-to-end.",
      },
      {
        label: "Displacement",
        value: 600000,
        unit: "tonnes",
        displayValue: "600,000 tonnes",
        analogy:
          "Displaces more water than six of the world's largest aircraft carriers combined.",
      },
      {
        label: "Width",
        value: 74,
        unit: "meters",
        displayValue: "74 m",
        analogy: "Wider than the wingspan of a Boeing 747-8.",
      },
      {
        label: "Storage Capacity",
        value: 430000,
        unit: "m³",
        displayValue: "430,000 m³",
        analogy:
          "Can hold liquid gas equivalent to 175 Olympic-sized swimming pools.",
      },
    ],
    engineDetails: {
      engineType: "Steam turbine driven generators (x3)",
      horsepower: 52000,
      fuelAppetitePerHour: "Self-powered by processed natural gas on board",
    },
    operatorDetails: {
      crewSize: 240,
      cabinTech: [
        "High-Security Process Control Rooms",
        "Blast-Deflector Bulkheads",
        "Helideck & Marine Radar Control",
      ],
    },
  },
  {
    id: "pioneering-spirit",
    name: "Pioneering Spirit",
    model: "Catamaran Lifting Vessel",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "WATER",
    type: "VESSEL",
    scaleCategory: "EIFFEL_TOWER_WEIGHT",
    superpower: "HEAVY_LIFTER",
    powerSource: "DIESEL_ELECTRIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "Allseas Group",
      originCountry: "Switzerland",
      foundedYear: 1985,
      historyHighlight:
        "Designed by Edward Heerema, it is the largest construction vessel in the world by gross tonnage, featuring a unique catamaran layout.",
    },
    manufacturingPeriod: {
      startYear: 2012,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 24900.0, max: 24900.0, isEstimated: true },
      usdMillion: { min: 3000.0, max: 3000.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Lifting Capacity",
        value: 48000,
        unit: "tonnes",
        displayValue: "48,000 tonnes",
        analogy:
          "Can lift the entire weight of the Titanic out of the water like a bath toy.",
      },
      {
        label: "Length",
        value: 382,
        unit: "meters",
        displayValue: "382 m",
        analogy: "Equal to the height of the Empire State Building.",
      },
      {
        label: "Width",
        value: 124,
        unit: "meters",
        displayValue: "124 m",
        analogy: "Wider than the length of a standard NFL football field.",
      },
      {
        label: "Gross Tonnage",
        value: 403342,
        unit: "GT",
        displayValue: "403,342 GT",
        analogy: "Largest ship by volume on Earth.",
      },
    ],
    engineDetails: {
      engineType: "MAN 16V32/44CR diesel-electric generators (x8)",
      horsepower: 128000,
      fuelAppetitePerHour: "2,500 liters/hr (Consumes heavy marine gas oil)",
    },
    operatorDetails: {
      crewSize: 570,
      cabinTech: [
        "Dynamic Positioning System (DP3)",
        "Single-Lift Platform Jacket Lifting System",
        "570-person accommodation capacity",
      ],
    },
  },
  {
    id: "bertha",
    name: "Bertha",
    model: "EPB Tunnel Boring Machine",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "UNDERWATER",
    type: "EQUIPMENT",
    scaleCategory: "HOUSE_SIZED",
    superpower: "EARTH_MOVER",
    powerSource: "PURE_ELECTRIC_TETHERED",
    status: "HISTORICAL_TITAN",
    company: {
      name: "Hitachi Zosen Corp.",
      originCountry: "Japan",
      foundedYear: 1881,
      historyHighlight:
        "Shipped in 41 pieces to Seattle to dig the SR 99 tunnel under the downtown area.",
    },
    manufacturingPeriod: {
      startYear: 2013,
      endYear: 2017,
    },
    pricing: {
      inrCrore: { min: 664.0, max: 664.0, isEstimated: true },
      usdMillion: { min: 80.0, max: 80.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Diameter",
        value: 17.5,
        unit: "meters",
        displayValue: "17.5 m",
        analogy:
          "Its circular cutting head is as wide as a five-story building.",
      },
      {
        label: "Weight",
        value: 6700,
        unit: "tonnes",
        displayValue: "6,700 tonnes",
        analogy: "Weighs as much as a standard guided missile destroyer.",
      },
      {
        label: "Length",
        value: 99,
        unit: "meters",
        displayValue: "99 m",
        analogy: "Almost as long as a standard soccer pitch.",
      },
      {
        label: "Cutting Speed",
        value: 0.003,
        unit: "km/h",
        displayValue: "3 meters/hr",
        analogy: "Cuts slowly but continuously through solid rock.",
      },
    ],
    engineDetails: {
      engineType: "Electric drive motors (x24)",
      horsepower: 25000,
      fuelAppetitePerHour:
        "No fuel - consumes 18.6 MW of grid electricity (Tethered)",
    },
    operatorDetails: {
      crewSize: 20,
      cabinTech: [
        "Underground Laser Alignment Guidance",
        "Earth Pressure Balance Soil Injection System",
        "Internal Steel Ring Assembly Robotics",
      ],
    },
  },
  {
    id: "overburden-conveyor-bridge-f60",
    name: "Overburden Conveyor Bridge F60",
    model: "F60",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "LAND",
    type: "STRUCTURE",
    scaleCategory: "EIFFEL_TOWER_WEIGHT",
    superpower: "EARTH_MOVER",
    powerSource: "PURE_ELECTRIC_TETHERED",
    status: "HISTORICAL_TITAN",
    company: {
      name: "TAKRAF",
      originCountry: "Germany",
      foundedYear: 1948,
      historyHighlight:
        "Called the 'Lying Eiffel Tower' because of its size, this massive structure was built to transport overburden in German brown coal mining.",
    },
    manufacturingPeriod: {
      startYear: 1991,
      endYear: 1992,
    },
    pricing: {
      inrCrore: { min: 1245.0, max: 1245.0, isEstimated: true },
      usdMillion: { min: 150.0, max: 150.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Length",
        value: 502,
        unit: "meters",
        displayValue: "502 m",
        analogy:
          "Taller than the Empire State Building if stood upright on its end.",
      },
      {
        label: "Weight",
        value: 13500,
        unit: "tonnes",
        displayValue: "13,500 tonnes",
        analogy: "Heavier than the steel framework of the Eiffel Tower.",
      },
      {
        label: "Height",
        value: 80,
        unit: "meters",
        displayValue: "80 m",
        analogy: "Stands as high as an 18-story skyscraper.",
      },
      {
        label: "Conveyor Speed",
        value: 36,
        unit: "km/h",
        displayValue: "10 m/s",
        analogy:
          "Moves thousands of tons of earth per minute at highway speed.",
      },
    ],
    engineDetails: {
      engineType: "Grid electric drive motors",
      horsepower: 36000,
      fuelAppetitePerHour:
        "No fuel - consumes 27 MW of high-voltage electrical power",
    },
    operatorDetails: {
      crewSize: 8,
      cabinTech: [
        "High-Voltage Distribution Interface",
        "Integrated Soil Conveyance Monitors",
        "Dual-End Control Cabs",
      ],
    },
  },
  {
    id: "large-hadron-collider",
    name: "Large Hadron Collider",
    model: "LHC",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "STATIONARY",
    type: "STRUCTURE",
    scaleCategory: "SKYSCRAPER_SCALE",
    superpower: "SPACE_EXPLORER",
    powerSource: "PURE_ELECTRIC_TETHERED",
    status: "ACTIVE_DUTY",
    company: {
      name: "CERN",
      originCountry: "Switzerland/France",
      foundedYear: 1954,
      historyHighlight:
        "Constructed inside a 27-kilometer tunnel originally built for the LEP collider, it is the largest particle accelerator in the world.",
    },
    manufacturingPeriod: {
      startYear: 1998,
      endYear: 2008,
    },
    pricing: {
      inrCrore: { min: 39375.0, max: 39375.0, isEstimated: true },
      usdMillion: { min: 4750.0, max: 4750.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Circumference",
        value: 27000,
        unit: "meters",
        displayValue: "27 km",
        analogy:
          "You could fit the entire island of Manhattan inside its ring.",
      },
      {
        label: "Depth Underground",
        value: 100,
        unit: "meters",
        displayValue: "100 m",
        analogy: "Buried equivalent to a 30-story building below the surface.",
      },
      {
        label: "Beam Energy",
        value: 6.8,
        unit: "TeV",
        displayValue: "6.8 TeV per beam",
        analogy: "Accelerates protons to 99.9999991% of the speed of light.",
      },
    ],
    engineDetails: {
      engineType: "Superconducting Dipole Magnets (x1232)",
      horsepower: 160000,
      fuelAppetitePerHour:
        "Uses 120 MW of grid electricity (equivalent to 100,000 homes)",
    },
    operatorDetails: {
      crewSize: 250,
      cabinTech: [
        "Cryogenic Liquid Helium Coolers (-271.3°C)",
        "Ultra-High Vacuum Tube Arrays",
        "Real-Time Particle Detection Sensors",
      ],
    },
  },
  {
    id: "fast-telescope",
    name: "FAST Telescope",
    model: "FAST-500",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "STATIONARY",
    type: "STRUCTURE",
    scaleCategory: "SKYSCRAPER_SCALE",
    superpower: "SPACE_EXPLORER",
    powerSource: "PURE_ELECTRIC_TETHERED",
    status: "ACTIVE_DUTY",
    company: {
      name: "National Astronomical Observatories",
      originCountry: "China",
      foundedYear: 2001,
      historyHighlight:
        "Built in a natural karst depression in Guizhou province, it took over five years to build and is the largest single-dish radio telescope.",
    },
    manufacturingPeriod: {
      startYear: 2011,
      endYear: 2016,
    },
    pricing: {
      inrCrore: { min: 1494.0, max: 1494.0, isEstimated: true },
      usdMillion: { min: 180.0, max: 180.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Aperture Diameter",
        value: 500,
        unit: "meters",
        displayValue: "500 m",
        analogy:
          "If filled to the brim with rice, it could feed all 8 billion people on Earth for a day.",
      },
      {
        label: "Reflector Area",
        value: 250000,
        unit: "m²",
        displayValue: "250,000 m²",
        analogy: "Equivalent to the size of 30 standard soccer fields.",
      },
      {
        label: "Active Panels",
        value: 4450,
        unit: "panels",
        displayValue: "4,450 panels",
        analogy:
          "Adjustable panels that focus dynamically on specific spots in deep space.",
      },
    ],
    engineDetails: {
      engineType: "Panel hydraulic actuator motors",
      horsepower: 4500,
      fuelAppetitePerHour:
        "No fuel - consumes 5 MW of clean energy to adjust telescope alignment",
    },
    operatorDetails: {
      crewSize: 45,
      cabinTech: [
        "High-Precision Laser Target Alignment",
        "Dynamic Electromagnetic Shielding",
        "Real-time Cosmic Wave Signal Processors",
      ],
    },
  },
  {
    id: "general-electric-ge9x",
    name: "General Electric GE9X",
    model: "GE9X",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: true,
    domain: "AIR",
    type: "COMPONENT",
    scaleCategory: "HOUSE_SIZED",
    superpower: "ENERGY_GENERATOR",
    powerSource: "CHEMICAL_ROCKET_PROPULSION",
    status: "ACTIVE_DUTY",
    company: {
      name: "General Electric Aviation",
      originCountry: "USA",
      foundedYear: 1917,
      historyHighlight:
        "Developed specifically for the Boeing 777X, holding the world record for the most powerful jet engine.",
    },
    manufacturingPeriod: {
      startYear: 2016,
      endYear: "Present",
    },
    pricing: {
      inrCrore: { min: 373.0, max: 373.0, isEstimated: true },
      usdMillion: { min: 45.0, max: 45.0, isEstimated: true },
    },
    primaryMetrics: [
      {
        label: "Thrust",
        value: 134300,
        unit: "lbf",
        displayValue: "134,300 lbf",
        analogy:
          "Produces more thrust than the Mercury-Redstone rocket that put the first American in space.",
      },
      {
        label: "Fan Diameter",
        value: 3.4,
        unit: "meters",
        displayValue: "3.4 m",
        analogy:
          "Wider than the entire cabin body of a Boeing 737 passenger airliner.",
      },
      {
        label: "Compressor Ratio",
        value: 60,
        unit: ":1",
        displayValue: "60:1",
        analogy:
          "Highest pressure ratio of any commercial engine in aviation history.",
      },
    ],
    engineDetails: {
      engineType: "High-bypass turbofan jet engine",
      horsepower: 134000,
      fuelAppetitePerHour:
        "8,000 liters/hr (Consumes aviation fuel at takeoff)",
    },
    operatorDetails: {
      crewSize: 2,
      cabinTech: [
        "FADEC Engine Management System",
        "3D-Printed Combustor Nozzle Array",
        "Carbon Fiber Fan Blade Assembly",
      ],
    },
  },

  {
    id: "mtu-dd-16v4000",
    name: "MTU 16V 4000 Engine",
    model: "16V 4000 C11",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: false,
    domain: "STATIONARY",
    type: "COMPONENT",
    scaleCategory: "HOUSE_SIZED",
    superpower: "ENERGY_GENERATOR",
    powerSource: "DIESEL_ELECTRIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "MTU Friedrichshafen",
      originCountry: "Germany",
      foundedYear: 1909,
      historyHighlight: "A legendary diesel engine manufacturer, now part of Rolls-Royce Power Systems."
    },
    manufacturingPeriod: {
      startYear: 1996,
      endYear: "Present"
    },
    pricing: {
      inrCrore: { min: 10.0, max: 12.5, isEstimated: true },
      usdMillion: { min: 1.2, max: 1.5, isEstimated: true }
    },
    primaryMetrics: [
      {
        label: "Horsepower",
        value: 2720,
        unit: "hp",
        displayValue: "2,720 hp",
        analogy: "Provides enough power to drive a mega 450-tonne haul truck up steep grades."
      },
      {
        label: "Weight",
        value: 8.5,
        unit: "tonnes",
        displayValue: "8.5 tonnes",
        analogy: "Weighs more than four large SUVs combined."
      },
      {
        label: "Displacement",
        value: 76.3,
        unit: "liters",
        displayValue: "76.3 L",
        analogy: "Nearly 40 times the engine displacement of a standard passenger car."
      }
    ],
    engineDetails: {
      engineType: "Four-stroke V16 diesel",
      displacementLiters: 76.3,
      horsepower: 2720,
      fuelAppetitePerHour: "550 liters/hr (At full load mining duty)"
    },
    powersMachineId: "belaz-75710",
    operatorDetails: {
      crewSize: 1,
      cabinTech: ["Electronic Engine Management", "Common Rail Fuel Injection"]
    }
  },
  {
    id: "cummins-qsk60",
    name: "Cummins QSK60 Engine",
    model: "QSK60",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: false,
    domain: "STATIONARY",
    type: "COMPONENT",
    scaleCategory: "HOUSE_SIZED",
    superpower: "ENERGY_GENERATOR",
    powerSource: "DIESEL_ELECTRIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "Cummins",
      originCountry: "USA",
      foundedYear: 1919,
      historyHighlight: "A global power leader designing and manufacturing a broad portfolio of engines."
    },
    manufacturingPeriod: {
      startYear: 1998,
      endYear: "Present"
    },
    pricing: {
      inrCrore: { min: 6.6, max: 9.1, isEstimated: true },
      usdMillion: { min: 0.8, max: 1.1, isEstimated: true }
    },
    primaryMetrics: [
      {
        label: "Horsepower",
        value: 3000,
        unit: "hp",
        displayValue: "3,000 hp",
        analogy: "Equal to the horsepower of ten heavy-duty pickup trucks combined."
      },
      {
        label: "Weight",
        value: 9.6,
        unit: "tonnes",
        displayValue: "9.6 tonnes",
        analogy: "Heavy enough to require a dedicated industrial crane for replacement."
      },
      {
        label: "Displacement",
        value: 60.2,
        unit: "liters",
        displayValue: "60.2 L",
        analogy: "Piston displacement is larger than 30 standard sedan engines."
      }
    ],
    engineDetails: {
      engineType: "Four-stroke V16 diesel",
      displacementLiters: 60.2,
      horsepower: 3000,
      fuelAppetitePerHour: "600 liters/hr (At peak excavation power)"
    },
    powersMachineId: "caterpillar-6090-fs",
    operatorDetails: {
      crewSize: 1,
      cabinTech: ["Quantum System Engine Controls", "Modular Common Rail System"]
    }
  },
  {
    id: "alco-251c",
    name: "ALCO 251C Engine",
    model: "251C 16-cylinder",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: false,
    domain: "STATIONARY",
    type: "COMPONENT",
    scaleCategory: "HOUSE_SIZED",
    superpower: "ENERGY_GENERATOR",
    powerSource: "DIESEL_ELECTRIC",
    status: "ACTIVE_DUTY",
    company: {
      name: "American Locomotive Company",
      originCountry: "USA",
      foundedYear: 1901,
      historyHighlight: "Famous locomotive builder whose engines still power NASA crawlers today."
    },
    manufacturingPeriod: {
      startYear: 1955,
      endYear: 1969
    },
    pricing: {
      inrCrore: { min: 4.1, max: 5.8, isEstimated: true },
      usdMillion: { min: 0.5, max: 0.7, isEstimated: true }
    },
    primaryMetrics: [
      {
        label: "Horsepower",
        value: 2750,
        unit: "hp",
        displayValue: "2,750 hp",
        analogy: "Equivalent to 1.5 standard freight locomotives."
      },
      {
        label: "Weight",
        value: 18.2,
        unit: "tonnes",
        displayValue: "18.2 tonnes",
        analogy: "As heavy as a fully loaded tour bus, made entirely of solid cast iron."
      },
      {
        label: "Displacement",
        value: 175.0,
        unit: "liters",
        displayValue: "175.0 L",
        analogy: "Over 80 times larger than the largest passenger truck engines."
      }
    ],
    engineDetails: {
      engineType: "V16 medium-speed diesel",
      displacementLiters: 175.0,
      horsepower: 2750,
      fuelAppetitePerHour: "500 liters/hr (Per engine during crawler transport)"
    },
    powersMachineId: "nasa-crawler-transporter-2",
    operatorDetails: {
      crewSize: 2,
      cabinTech: ["Pneumatic Control System", "Dual Turbochargers"]
    }
  },
  {
    id: "pratt-whitney-pw4056",
    name: "Pratt & Whitney PW4056",
    model: "PW4056",
    imageUrl: "",
    galleryUrls: [],
    isFeatured: false,
    domain: "AIR",
    type: "COMPONENT",
    scaleCategory: "HOUSE_SIZED",
    superpower: "ENERGY_GENERATOR",
    powerSource: "CHEMICAL_ROCKET_PROPULSION",
    status: "ACTIVE_DUTY",
    company: {
      name: "Pratt & Whitney",
      originCountry: "USA",
      foundedYear: 1925,
      historyHighlight: "One of the big three aero-engine manufacturers, powering commercial aviation."
    },
    manufacturingPeriod: {
      startYear: 1987,
      endYear: "Present"
    },
    pricing: {
      inrCrore: { min: 83.0, max: 100.0, isEstimated: true },
      usdMillion: { min: 10.0, max: 12.0, isEstimated: true }
    },
    primaryMetrics: [
      {
        label: "Thrust",
        value: 56750,
        unit: "lbf",
        displayValue: "56,750 lbf",
        analogy: "Produces enough thrust to propel Boeing 747s and Stratolaunch aircraft."
      },
      {
        label: "Weight",
        value: 4.2,
        unit: "tonnes",
        displayValue: "4.2 tonnes",
        analogy: "Roughly the weight of two full-sized cargo vans."
      },
      {
        label: "Fan Diameter",
        value: 2.4,
        unit: "meters",
        displayValue: "2.4 m",
        analogy: "Equal to the ceiling height of a standard modern home."
      }
    ],
    engineDetails: {
      engineType: "High-bypass turbofan jet engine",
      horsepower: 56000,
      fuelAppetitePerHour: "3,200 liters/hr (At cruise altitude)"
    },
    powersMachineId: "stratolaunch-roc",
    operatorDetails: {
      crewSize: 2,
      cabinTech: ["FADEC Engine Management", "Titanium Fan Blades"]
    }
  }
];
