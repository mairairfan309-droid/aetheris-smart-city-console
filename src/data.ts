import {
  UrbanAlert,
  SmartService,
  BlogPost,
  FaqItem,
  TeamMember,
  PricingPlan,
  SystemAnalystLog,
  MetricCard
} from './types';

export const SYSTEM_METRICS: Record<string, MetricCard> = {
  population: {
    label: 'Urban Population Active',
    value: '4,281,490',
    change: '+3.4%',
    isPositive: true,
    sparkline: [42, 43, 41, 44, 46, 45, 48],
    unit: 'individuals'
  },
  energyEfficiency: {
    label: 'Sovereign Energy Efficiency',
    value: '94.2%',
    change: '+1.8%',
    isPositive: true,
    sparkline: [88, 89, 91, 92, 93, 92, 94.2],
    unit: 'grid performance'
  },
  trafficCongestion: {
    label: 'Average Congestion Index',
    value: '14.5%',
    change: '-5.2%',
    isPositive: true,
    sparkline: [22, 20, 18, 16, 15, 14, 14.5],
    unit: 'delay factor'
  },
  airQualityIdx: {
    label: 'Air Quality Indicator (AQI)',
    value: '22',
    change: '-12%',
    isPositive: true,
    sparkline: [35, 32, 28, 25, 24, 23, 22],
    unit: 'pm2.5 score'
  },
  aiUptime: {
    label: 'Aetheris Central Compute Uptime',
    value: '99.9998%',
    change: '+0.0001%',
    isPositive: true,
    sparkline: [99, 100, 100, 99.99, 100, 100, 99.9998],
    unit: 'quantum network status'
  },
  emergencyResponse: {
    label: 'Emergency Response Latency',
    value: '2.1 min',
    change: '-45s',
    isPositive: true,
    sparkline: [3.2, 2.9, 2.8, 2.5, 2.3, 2.2, 2.1],
    unit: 'dispatch to site'
  }
};

export const INITIAL_ALERTS: UrbanAlert[] = [
  {
    id: 'alt-001',
    title: 'Kinetic Airflow Divergent',
    category: 'ATMOSPHERE',
    severity: 'warning',
    region: 'Sovereign Dome West',
    timestamp: '2 mins ago',
    message: 'Sudden temperature rise of 2.1°C detected. Deploying solar reflection curtains at District 7.',
    status: 'active',
    respondersDispatched: true
  },
  {
    id: 'alt-002',
    title: 'Autonomous Freight Gridlock',
    category: 'MOBILITY',
    severity: 'critical',
    region: 'Hyperloop Station 4',
    timestamp: '5 mins ago',
    message: 'Collision avoidance trigger activated on Pod 88B. Re-routing line 14 freight traffic to bypass Sector 9.',
    status: 'active',
    respondersDispatched: true
  },
  {
    id: 'alt-003',
    title: 'Minor Power Spike Subdued',
    category: 'ENERGY',
    severity: 'info',
    region: 'Fusion Core Alpha',
    timestamp: '15 mins ago',
    message: 'Superconductor load temporarily crossed thermal thresholds. AI micro-coolers adjusted to operational states.',
    status: 'mitigated',
    respondersDispatched: false
  },
  {
    id: 'alt-004',
    title: 'Rainwater Storage Diverted',
    category: 'ENVIRONMENT',
    severity: 'alert',
    region: 'Ecological Reservoir Sector 3',
    timestamp: '32 mins ago',
    message: 'Heavy intake detected from Sector 3 forest buffers. Gate valve automated adjustments activated to filter runoffs.',
    status: 'resolved',
    respondersDispatched: false
  }
];

export const SMART_SERVICES: SmartService[] = [
  {
    id: 'srv-001',
    title: 'Cognitive AI Surveillance Node',
    description: 'Autonomous high-fidelity computer vision nodes scanning public parks, hubs, and airports.',
    longDescription: 'Utilizing next-generation edge-processing tensor cores combined with adaptive visual scanners. It detects behavioral shifts, unattended baggage, thermal and biological variations, and dispatches responders autonomously with 98.7% spatial precision.',
    category: 'security',
    status: 'operational',
    efficiencyValue: 99.4,
    iconName: 'ShieldAlert'
  },
  {
    id: 'srv-002',
    title: 'Dynamic Traffic Light Autonomy',
    description: 'Neural models controlling urban streetlights and lanes dynamically based on vehicular speed.',
    longDescription: 'Bypasses static interval timers entirely. Re-programs intersection timers in millisecond loops, prioritizes public transport and autonomous freight pods, resulting in zero idling bottlenecks.',
    category: 'mobility',
    status: 'optimized',
    efficiencyValue: 97.8,
    iconName: 'Activity'
  },
  {
    id: 'srv-003',
    title: 'Solar Fusion Grid Coordinator',
    description: 'Micro-scans building solar collectors and hydrogen generators for optimal local grids.',
    longDescription: 'Directs peak-produced energy from residential glass solar curtains towards manufacturing cores and storage cells. Features self-healing fault-tolerant nodes.',
    category: 'energy',
    status: 'operational',
    efficiencyValue: 98.9,
    iconName: 'Zap'
  },
  {
    id: 'srv-004',
    title: 'Autonomous Emergency Fire Sentry',
    description: 'Unmanned high-altitude drone units dispatched within 12 seconds of thermal signatures.',
    longDescription: 'Compact multi-propeller sentries stationed across city skyscrapers. Equipped with pressurized chemical fire suppression modules and heat-activated radar, solving high-altitude incidents in record times.',
    category: 'security',
    status: 'operational',
    efficiencyValue: 99.8,
    iconName: 'Flame'
  },
  {
    id: 'srv-005',
    title: 'Water Recovery Matrix Scanner',
    description: 'Autonomous underground sensor net managing recycled and clean drinking reservoirs.',
    longDescription: 'Analyzes heavy metals, biological threats, and trace components in pure real-time. Automatically isolates damaged conduits while preserving system pressure across secondary sectors.',
    category: 'civic',
    status: 'operational',
    efficiencyValue: 96.1,
    iconName: 'Droplet'
  },
  {
    id: 'srv-006',
    title: 'Intelligent Kinetic Streetlights',
    description: 'Smart ambient illumination paths which glow dynamically as citizen sensors draw close.',
    longDescription: 'Reduces passive city illumination by 80%. Streetlamps dim to 5% power when roads are empty, gradually waking up in a warm wave ahead of approaching vehicles or foot traffic.',
    category: 'energy',
    status: 'optimized',
    efficiencyValue: 99.1,
    iconName: 'Lightbulb'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-001',
    title: 'The Rise of AI-Powered Cities: Core Pillars of Modern Coexistence',
    summary: 'A look into how neural engines, fusion nodes, and autonomous sensors interact invisibly behind urban concrete to build a safe sanctuary.',
    content: `## A City That Listens, Thinks, and Protects

Modern urban habitats are no longer static blocks of steel, glass, and concrete. Today, we stand in **Aetheris Smart City**, where every lamppost serves as an edge compute node, every skyscraper acts as a solar kinetic battery, and the core operating system coordinates services seamlessly.

### How Neural Co-processors Form Sovereign Decisions
Traditionally, urban departments worked in silos. Traffic did not understand power, and environment agencies knew nothing of public hospital admissions. Under the *Aetheris Neural Overlord Layer*, these systems communicate dynamically inside microseconds:
* **The Fusion Node Matrix**: Directs surplus solar power into hyper-cooled computer arrays.
* **Responsive Mobility Pools**: Aligns light-rail transit arrival times with real-time biometric terminal crowds.
* **Atmospheric Scrubbers**: Operates wind tunnels dynamically to blow industrial residue away from green parks.

The result is not just a digital playground, but a **living organism** engineered to ensure sustainable, majestic human coexistence.`,
    category: 'AI & Sovereignty',
    date: 'May 18, 2026',
    author: 'Dr. Evelyn Vane',
    authorRole: 'Chief of Artificial Cognition',
    readTime: '4 mins',
    imageSeed: 'futuristic-city-top'
  },
  {
    id: 'blog-002',
    title: 'How Smart Traffic Systems Reduce Urban Congestion to Historic Lows',
    summary: 'Inside the millisecond decision arrays that eliminated traffic gridlocks and vehicle idling from Aetheris sectors.',
    content: `## The Death of the Red Light Interstitial

Static timers on traffic lights are remnants of the early industrial age. Aetheris has retired this archaism entirely in favor of **Dynamic Mobility Vectoring (DMV)**. 

### Millisecond Loop Intersections
Every intersection monitor reads:
1. Approaching autonomous vehicle vector velocities.
2. High-speed emergency paths requiring direct lane clearing.
3. Pedestrian heat maps assembling on modern plaza boardwalks.

By using high-frequency edge-camera networks and ultra-low latency optical cables, the central grid continuously schedules fluid streams of vehicles. Congestion has fallen to an astonishing **14.5% limit**, proving that cities do not need wider roads—they need smarter networks.`,
    category: 'Transportation',
    date: 'May 12, 2026',
    author: 'Commander Kenji Saito',
    authorRole: 'Sovereign Mobility Director',
    readTime: '3 mins',
    imageSeed: 'futuristic-traffic'
  },
  {
    id: 'blog-003',
    title: 'The Future of Sustainable Urban Living: Decarbonizing with Quantum Core Grids',
    summary: 'How Aetheris integrates modern solar curtains, modular green rooftops, and micro-grid energy balancing to hit true carbon-zero states.',
    content: `## Restoring Human Equilibrium with the Sky

A green city should not require citizens to sacrifice comfort. In **Aetheris**, we have realized a carbon-negative framework through invisible structural engineering:

### Glass Solar Curtains
Every window panel across the downtown skyline houses a micro-layer of transparent photovoltaic crystals. These panels filter ultraviolet radiation to keep towers naturally cool while generating 32% of total high-density energy needs.

### Bio-remediating Rooftops
Rooftops are not idle space; they are interactive bio-conduits. Compact hydroponic gardens filter rainfall, cool the urban heat island effect, and cultivate community crops. The smart urban infrastructure monitors soil moisture dynamically, utilizing graywater recycled directly from corporate utility hubs.`,
    category: 'Sustainability',
    date: 'April 28, 2026',
    author: 'Aria Sterling',
    authorRole: 'Ecological Balance Lead',
    readTime: '5 mins',
    imageSeed: 'eco-skyscraper'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How does Aetheris protect citizen privacy while using global AI surveillance?',
    answer: 'Aetheris operates on advanced zero-knowledge proof cryptography. Biometric feeds are completely tokenized at the local camera edge. The central nervous system processes movement flows, security incidents, and traffic nodes as anonymous hashes without looking inside individual citizens identity datasets.',
    category: 'security'
  },
  {
    id: 'faq-2',
    question: 'Where does the primary power output of Aetheris originate?',
    answer: 'Our smart grid is powered by three main sources: 40% transparent window solar collectors, 35% state-of-the-art localized Helium-3 Fusion Core Alpha, and 25% deep geothermal kinetic loops lying 4 kilometers below the city bedrock.',
    category: 'sustainability'
  },
  {
    id: 'faq-3',
    question: 'Can external nations or actors compromise the smart mainframe?',
    answer: 'The system runs on the Aetheris Sovereign Quantum Ledger. Security protocols utilize post-quantum cryptography with real-time neural anomaly detection. If an unauthorized attempt is identified, the target grid sector isolates itself physically in nanoseconds to secure critical operations.',
    category: 'ai'
  },
  {
    id: 'faq-4',
    question: 'How do autonomous emergency response sentries function?',
    answer: 'High-altitude chemical drones and automated medical buggies are stationed across municipal nodes. When thermal maps, gunshot acoustic trackers, or medical alert bracelets trigger an incident, dispatch software clears airspace and coordinates optimal drone vectors instantly.',
    category: 'sovereignty'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Dr. Evelyn Vane',
    role: 'Central AI Mainframe Architect',
    division: 'AI & Cognition Core',
    bio: 'Pioneered the Aetheris multi-tenant neural optimizer. Holds 14 patents in optical neural processing arrays and large urban coordinate predictive modeling.',
    efficiencyRating: '99.98%',
    avatarSeed: 'eve',
    status: 'online'
  },
  {
    id: 'tm-2',
    name: 'Kenji Saito',
    role: 'Mobility Grid Coordinator',
    division: 'Intelligent Transportation',
    bio: 'Former autonomous transport developer for global tech initiatives. Redefined hyperloop vectoring and automated high-altitude drone flow lanes.',
    efficiencyRating: '98.7%',
    avatarSeed: 'kenji',
    status: 'on-mission'
  },
  {
    id: 'tm-3',
    name: 'Aria Sterling',
    role: 'Lead Ecologist & Carbon Auditor',
    division: 'Sovereign Ecology Division',
    bio: 'Architected the glass photovoltaic glass standard and regional river self-cleaning bioreactors. Deeply dedicated to absolute urban zero-emission benchmarks.',
    efficiencyRating: '99.5%',
    avatarSeed: 'aria',
    status: 'online'
  },
  {
    id: 'tm-4',
    name: 'Colonel Marcus Thorne',
    role: 'Director of Civil Protection & Safety',
    division: 'Emergency Coordination Node',
    bio: 'Over 20 years managing global disaster relief networks. Optimized civilian tracking models and implemented regional automated response sentinels.',
    efficiencyRating: '99.99%',
    avatarSeed: 'marcus',
    status: 'standby'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'prc-1',
    name: 'Municipal Core',
    price: '$7,200',
    billing: 'per month',
    description: 'Perfect for small administrative regions, masterplanned residential suburbs, or smart technology test beds.',
    features: [
      'Up to 1,000 active Edge Camera Nodes',
      'Quantum-encrypted Traffic Vectoring',
      'Atmospheric AQI Carbon Tracker',
      'AI Dispatch Sentry Integrations',
      'Local Data Storage (30-day History)',
      '2.4-Minute Support SLA Grid'
    ],
    isPopular: false,
    nodeLimit: '1,000 Nodes',
    encryption: '256-bit AES Elliptic'
  },
  {
    id: 'prc-2',
    name: 'Metropolitan Sovereign',
    price: '$18,500',
    billing: 'per month',
    description: 'Comprehensive software package for major global metropolises, industrial capitals, and large-scale central systems.',
    features: [
      'Unlimited Edge IoT & Sensory Nodes',
      'Full-Scale Neural DMV Intersections',
      'Fusion Core Grid Dynamic Coordination',
      'Autonomous Drone Rescue Dispatches',
      'Real-time Threat Thermal Analytics',
      'Sovereign Quantum Ledger Backing',
      'AI Analyst Real-time Agent queries',
      '0.5-Second Response SLA Hub'
    ],
    isPopular: true,
    nodeLimit: 'Unlimited Nodes',
    encryption: 'Post-Quantum Kyber-1024'
  },
  {
    id: 'prc-3',
    name: 'Giga-Node Sovereign',
    price: 'Custom SLA',
    billing: 'tailored quotas',
    description: 'Designed for sovereign networks, state governments, space habitations, or mega-regions requiring bespoke Mainframes.',
    features: [
      'Self-contained Satellite Mainframe link',
      'Custom Multi-tenant Regional Neural Co-processors',
      'Exclusive Helium-3 Grid Optimization Models',
      'Absolute Military-Grade Incident Overlord Control',
      'Dedicated Quantum Cryptographers Team 24/7',
      'Hardware-level Sandbox Failstop Backups'
    ],
    isPopular: false,
    nodeLimit: 'Sovereign Scope',
    encryption: 'BESPOKE Quantum Key Distribution'
  }
];

export const INITIAL_LOGS: SystemAnalystLog[] = [
  {
    id: 'log-001',
    timestamp: '21:35:10',
    category: 'AI_AGENT',
    message: 'Analyzing district thermal maps. Core processor cooling units optimized with nitrogen pulse.',
    severity: 'low'
  },
  {
    id: 'log-002',
    timestamp: '21:35:15',
    category: 'CYBER_SEC',
    message: 'Encrypted packet collision detected at hyperloop gate node 43c. Verification key granted.',
    severity: 'low'
  },
  {
    id: 'log-003',
    timestamp: '21:35:28',
    category: 'ENVIRONMENT',
    message: 'CO2 concentration at downtown Core Sector 3 reached 220 ppm. Purifier units scaled to 45% load.',
    severity: 'medium'
  },
  {
    id: 'log-004',
    timestamp: '21:35:44',
    category: 'MOBILITY',
    message: 'Autonomous drone flight lane 9 re-scheduled to clear trajectory path of medical rescue rotor VR-8.',
    severity: 'high'
  },
  {
    id: 'log-005',
    timestamp: '21:36:01',
    category: 'SENSORS',
    message: 'Sensory net calibrated across Sector 2. Smart lighting efficiency verified at 99.1% status.',
    severity: 'low'
  }
];
