export const COMPANY_INFO = {
  companyName: 'Nutrien Minerals Limited',
  brandName: 'Nutrien Refinery',
  tagline: 'Precious Metals Refining · Assaying · International Bullion Trade',
  addressLine1: 'Akright City, Bwebajja, Entebbe Road',
  addressLine2: 'Kampala, Uganda',
  fullAddress: 'Akright City, Bwebajja, Entebbe Road, Kampala, Uganda',
  website: 'www.nutrienrefinery.com',
  email: 'info@nutrienrefinery.com',
  adminEmails: ['info@nutrienrefinery.com', 'macvellarofficial@gmail.com'],
  phone: '+256 705 657 294',
  whatsappDigits: '256705657294',
  registrationNumber: '80034175038612',
  dealerLicence: 'MDL20260675',
  coordinates: { lat: 0.1656, lng: 32.5489 },
};

export const OFFICIAL_ASSETS = {
  logoDark: '/assets/aistudio/app_icon_b93fccc4.png',
  logoDarkAlt: '/assets/aistudio/nutrien_logo-1_7b9a5db0.png',
  logoLight: '/assets/aistudio/nutrien_logo-2__1__fe29641c.png',
  heroVideo: '/assets/aistudio/nutrien_gold_refinery_hero_f00ffdf6.mp4',
  labXrfVideo: '/assets/aistudio/Gold_delivery_in_qatar_from_afrimex_mineral_dealers_purity_test_bef63afb.mp4',
  heroPoster: '/assets/aistudio/nutrien_gold_refinery_hero-Cover_5d1f57e3.jpg',
  headOffice: '/assets/aistudio/nutrien_gold_refinery_office_35227bdb.jpeg',
  popFourBars: '/assets/aistudio/nutrien_POP_4gold_bars_b89cdfa8.jpeg',
  moltenPour: '/assets/aistudio/vlcsnap-2025-11-23-01h41m59s141_2c878973.png',
  xrfHandheld: '/assets/aistudio/WhatsApp_Image_2026-04-19_at_4.45.48_PM__2__86e96a54.jpeg',
  smeltingFurnace: '/assets/aistudio/WhatsApp_Image_2026-04-19_at_4.45.48_PM__3__3ac176e6.jpeg',
  goldGranules: '/assets/aistudio/WhatsApp_Image_2026-04-19_at_4.45.46_PM_10e27f00.jpeg',
  vaultCaseBars: '/assets/aistudio/WhatsApp_Image_2026-04-19_at_4.45.46_PM__1__6d8ad38a.jpeg',
  handDoreBars: '/assets/aistudio/WhatsApp_Image_2026-04-19_at_4.45.47_PM__1__2a2d6557.jpeg',
  blackCoverNuggets: '/assets/aistudio/BLACK_COVER_632795cf.png',
  alluvialDust: '/assets/aistudio/602_68179133.png',
  dustInspection: '/assets/aistudio/vlcsnap-2025-11-23-01h45m06s886_91ea20be.png',
  granuleTrayA: '/assets/aistudio/vlcsnap-2025-11-23-01h47m26s400_25ea0d4f.png',
  granuleTrayB: '/assets/aistudio/vlcsnap-2025-11-23-01h47m43s296_5854280b.png',
  stampedKiloBarsA: '/assets/aistudio/WhatsApp_Image_2025-08-28_at_13.34.37_1372dbec_a4bdd80c.jpg',
  stampedKiloBarsB: '/assets/aistudio/WhatsApp_Image_2025-08-28_at_13.34.37_aa88c5ce_207bd788.jpg',
  gemstonesRough: '/assets/minerals/gemstones_rough.jpg',
  gemstonesZambia: '/assets/minerals/gemstones_zambia.jpg',
  gemstonesFaceted: '/assets/minerals/gemstones_faceted.jpg',
  coltanSpecimen: '/assets/minerals/coltan_specimen.jpg',
  coltanOre: '/assets/minerals/coltan_ore.jpg',
  coltanMine: '/assets/minerals/coltan_mine.jpg',
  copperCathodes: '/assets/minerals/copper_cathodes.png',
  copperCrystals: '/assets/minerals/copper_crystals.jpg',
};

export interface RefineryStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export const LIVE_STATISTICS: RefineryStat[] = [
  { id: 'experience', value: 12, suffix: '+', label: 'Years of Experience', context: 'East African metals leadership' },
  { id: 'processed', value: 18400, suffix: ' kg', label: 'Gold Processed', context: 'Smelted & refined since inception' },
  { id: 'countries', value: 24, suffix: '+', label: 'Countries Served', context: 'UAE, Europe, Asia & Africa' },
  { id: 'suppliers', value: 145, suffix: '+', label: 'Verified Suppliers', context: 'KYC-vetted mining & trade partners' },
  { id: 'partners', value: 38, suffix: '+', label: 'Investment Partners', context: 'Active DTA commercial counterparties' },
];

export interface RefineryService {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
}

export const REFINERY_SERVICES: RefineryService[] = [
  {
    id: 'gold-assaying',
    number: '01',
    title: 'Gold Assaying',
    summary: 'Precision fire assay (cupellation) and multi-point XRF spectroscopy delivering reproducible purity determination to 0.01% fineness.',
    deliverables: ['ISO-aligned fire assay', 'Dual-operator witness sampling', 'Signed Assay Certificate'],
    image: OFFICIAL_ASSETS.xrfHandheld,
  },
  {
    id: 'gold-refining',
    number: '02',
    title: 'Gold Refining',
    summary: 'Electrolytic and chemical refining converting raw alluvial dust and doré bullion into 999.9‰ investment-grade fine gold.',
    deliverables: ['999.9‰ fine gold output', 'Silver & PGM separation', 'Full mass-balance reconciliation'],
    image: OFFICIAL_ASSETS.moltenPour,
  },
  {
    id: 'gold-smelting',
    number: '03',
    title: 'Gold Smelting',
    summary: 'High-frequency induction furnace melting homogenizing alluvial dust, scrap, and mineral concentrates into solid cast doré bars.',
    deliverables: ['Induction crucible melting', 'Slag recovery & homogenization', 'Tamper-evident bar casting'],
    image: OFFICIAL_ASSETS.smeltingFurnace,
  },
  {
    id: 'purity-testing',
    number: '04',
    title: 'Purity Testing',
    summary: 'Non-destructive Thermo Scientific Niton XL2 XRF screening, ultrasonic thickness verification, and hydrostatic density checks.',
    deliverables: ['Instant non-destructive readout', 'Tungsten & alloy screening', 'Live client witness monitor'],
    image: OFFICIAL_ASSETS.goldGranules,
  },
  {
    id: 'laboratory-analysis',
    number: '05',
    title: 'Laboratory Analysis',
    summary: 'Dedicated metallurgical lab analyzing elemental composition (Au, Ag, Cu, Pt, Pd) across every incoming and outgoing lot.',
    deliverables: ['Full elemental breakdown', 'Pin-sample & shot homogenization', 'Archived reference samples'],
    image: OFFICIAL_ASSETS.granuleTrayA,
  },
  {
    id: 'bullion-manufacturing',
    number: '06',
    title: 'Bullion Manufacturing',
    summary: 'Precision casting and minting of serialized 1 kg, 500 g, and custom institutional gold bars with verifiable serial markings.',
    deliverables: ['Serialized kilo & 500g bars', 'Stamped fineness & hallmark', 'Custom institutional minting'],
    image: OFFICIAL_ASSETS.stampedKiloBarsA,
  },
  {
    id: 'export-documentation',
    number: '07',
    title: 'Export Documentation',
    summary: 'End-to-end Ugandan Ministry of Energy & Mineral Development, customs, URA, and ICGLR origin compliance documentation.',
    deliverables: ['Export permit coordination', 'Certificate of Origin & Airway Bill', 'Customs & royalty clearance'],
    image: OFFICIAL_ASSETS.popFourBars,
  },
  {
    id: 'secure-vault-storage',
    number: '08',
    title: 'Secure Vault Storage',
    summary: '24/7 access-controlled, insured custodial vaulting at our Bwebajja facility for unrefined doré and finished fine bullion.',
    deliverables: ['Segregated client allocation', 'Dual-custody vault protocols', 'Biometric & CCTV audit logs'],
    image: OFFICIAL_ASSETS.vaultCaseBars,
  },
  {
    id: 'gold-trading',
    number: '09',
    title: 'Gold Trading',
    summary: 'Transparent physical gold buying and institutional bullion settlement indexed directly to live LBMA spot market benchmarks.',
    deliverables: ['Spot LBMA benchmark pricing', 'Bank-wire commercial settlement', 'Direct miner & dealer desk'],
    image: OFFICIAL_ASSETS.handDoreBars,
  },
  {
    id: 'logistics',
    number: '10',
    title: 'Logistics',
    summary: 'Armored ground escort from Kampala to Entebbe International Airport and insured international air-freight to Dubai, Zurich, and London.',
    deliverables: ['Entebbe Airport customs escort', 'Armored transit & insurance', 'Door-to-vault global delivery'],
    image: OFFICIAL_ASSETS.headOffice,
  },
];

export const LABORATORY_METHODS = [
  {
    id: 'fire-assay',
    code: 'ISO-11426',
    title: 'Fire Assay (Cupellation)',
    accuracy: '±0.01% Fineness',
    turnaround: '3–5 Hours',
    description: 'The international gold standard gravimetric method using lead collection and high-temperature cupellation to determine exact pure gold mass.',
    image: OFFICIAL_ASSETS.smeltingFurnace,
  },
  {
    id: 'xrf-analysis',
    code: 'ASTM-E1508',
    title: 'XRF Analysis',
    accuracy: '±0.05% Surface/Bulk',
    turnaround: '15–30 Minutes',
    description: 'Non-destructive X-ray fluorescence testing via Thermo Scientific Niton analyzers detecting gold karat and secondary elements instantly.',
    image: OFFICIAL_ASSETS.xrfHandheld,
  },
  {
    id: 'chemical-analysis',
    code: 'ICP-OES',
    title: 'Chemical Analysis',
    accuracy: 'ppm Trace Precision',
    turnaround: '4–6 Hours',
    description: 'Wet chemistry acid digestion and spectroscopic profiling quantifying trace silver, copper, platinum group metals, and base impurities.',
    image: OFFICIAL_ASSETS.goldGranules,
  },
  {
    id: 'melting',
    code: 'IND-1150C',
    title: 'Induction Melting',
    accuracy: 'Full Homogenization',
    turnaround: '45–90 Minutes',
    description: 'Controlled 1,150°C crucible fusion eliminating surface moisture, organic slag, and compositional variance prior to sampling.',
    image: OFFICIAL_ASSETS.moltenPour,
  },
  {
    id: 'sampling',
    code: 'PIN-SHOT',
    title: 'Vacuum Pin & Shot Sampling',
    accuracy: 'Duplicate Witness',
    turnaround: '30 Minutes',
    description: 'Representative molten pin and water-quenched shot sampling divided into client, refinery, and umpire sealed envelopes.',
    image: OFFICIAL_ASSETS.granuleTrayB,
  },
  {
    id: 'certification',
    code: 'NTR-CERT',
    title: 'Official Certification',
    accuracy: 'QR & Serial Verified',
    turnaround: 'Same Day',
    description: 'Issuance of signed Nutrien Refinery Assay Reports stamped with Dealer Licence MDL20260675 for customs, banking, and export.',
    image: OFFICIAL_ASSETS.popFourBars,
  },
];

export interface TransactionStage {
  step: number;
  title: string;
  phase: string;
  summary: string;
  controls: string;
}

export const TRANSACTION_STAGES: TransactionStage[] = [
  { step: 1, title: 'Initial Engagement', phase: 'Onboarding', summary: 'Commercial scope, consignment volume, and compliance eligibility review with Nutrien desk.', controls: 'Sanctions & origin pre-screen' },
  { step: 2, title: 'Account Selection', phase: 'Onboarding', summary: 'Selection of Silver, Gold, or Platinum Dedicated Transaction Account or Spot Refining mandate.', controls: 'Mandate & fee schedule disclosure' },
  { step: 3, title: 'Agreement', phase: 'Contracting', summary: 'Execution of Master Refining, Assay, and Bullion Purchase Commercial Agreement.', controls: 'Legal & signatory verification' },
  { step: 4, title: 'Account Activation', phase: 'Compliance', summary: 'Final KYC/AML clearance and issuance of dedicated client portal and vault account ID.', controls: 'KYC/AML sign-off' },
  { step: 5, title: 'Funding', phase: 'Settlement', summary: 'Commercial escrow or structured transaction capital allocation per signed agreement terms.', controls: 'Bank wire verification' },
  { step: 6, title: 'Gold Procurement', phase: 'Sourcing', summary: 'Traceable sourcing from vetted East African mines and licensed mineral dealers.', controls: 'Chain-of-custody manifest' },
  { step: 7, title: 'Smelting', phase: 'Operations', summary: 'Receipt, weighing, induction furnace smelting, and homogenization into numbered doré bars.', controls: 'Dual-camera weighbridge & pour' },
  { step: 8, title: 'Refining', phase: 'Operations', summary: 'Electrolytic and chemical purification removing impurities to achieve 999.9‰ bullion grade.', controls: 'Mass-balance reconciliation' },
  { step: 9, title: 'Laboratory Assay', phase: 'Laboratory', summary: 'XRF verification and ISO-aligned fire assay cupellation with sealed witness pin samples.', controls: 'Assay certificate issuance' },
  { step: 10, title: 'Export Documentation', phase: 'Regulatory', summary: 'Ugandan statutory royalty clearance, DGSM permits, Certificate of Origin, and customs sealing.', controls: 'Licence MDL20260675 seal' },
  { step: 11, title: 'Shipment', phase: 'Logistics', summary: 'Armored escort to Entebbe International Airport and insured international air cargo dispatch.', controls: 'Brinks/G4S-grade transit cover' },
  { step: 12, title: 'Delivery', phase: 'Logistics', summary: 'Secure handover at designated destination refinery, bonded airport vault, or buyer depository.', controls: 'Counterparty receipt confirmation' },
  { step: 13, title: 'Transaction Close-Out', phase: 'Settlement', summary: 'Final assay reconciliation, commercial settlement release, and archival of compliance dossier.', controls: 'Complete audit archive' },
];

export interface DtaTier {
  id: 'Silver' | 'Gold' | 'Platinum';
  name: string;
  subtitle: string;
  openingFee: string;
  tradingVolume: string;
  turnaround: string;
  benefits: {
    priorityRefining: string;
    dedicatedSlots: string;
    vaultStorage: string;
    exportHandling: string;
    fastProcessing: string;
  };
  highlights: string[];
}

export const DTA_TIERS: DtaTier[] = [
  {
    id: 'Silver',
    name: 'Silver Account',
    subtitle: 'For Emerging Exporters & Regional Dealers',
    openingFee: 'Issued upon KYC & Compliance Approval',
    tradingVolume: 'Structured Entry Band (Scheduled per Mandate)',
    turnaround: '48-Hour Standard Settlement',
    benefits: {
      priorityRefining: 'Standard Queue Priority',
      dedicatedSlots: 'Monthly Scheduled Furnace Window',
      vaultStorage: 'Up to 14 Days Insured Vaulting Included',
      exportHandling: 'Full Ugandan Export & Customs Coordination',
      fastProcessing: 'Same-Day XRF Screening & 24h Fire Assay',
    },
    highlights: [
      'Dedicated Transaction Reference Ledger',
      'Full Chain-of-Custody & ICGLR Documentation',
      'Client Portal Live Stage Tracking (1–13)',
      'Direct Compliance Desk Support via info@nutrienrefinery.com',
    ],
  },
  {
    id: 'Gold',
    name: 'Gold Account',
    subtitle: 'For Institutional Buyers & Commercial Mines',
    openingFee: 'Issued upon KYC & Compliance Approval',
    tradingVolume: 'Mid-Tier Commercial Band (Multi-Lot)',
    turnaround: '24-Hour Priority Settlement',
    benefits: {
      priorityRefining: 'Priority Electrolytic Refining Line',
      dedicatedSlots: 'Bi-Weekly Dedicated Production Slots',
      vaultStorage: 'Up to 30 Days Segregated Vaulting Included',
      exportHandling: 'Priority Entebbe Airport Armored Dispatch',
      fastProcessing: 'Express 4-Hour Fire Assay & XRF Protocol',
    },
    highlights: [
      'Priority Refining & Dedicated Smelting Windows',
      'Segregated Insured Vault Allocation in Bwebajja',
      'Umpire Sample Retention & Dual-Witness Protocol',
      'Assigned Senior Trade & Logistics Coordinator',
    ],
  },
  {
    id: 'Platinum',
    name: 'Platinum Account',
    subtitle: 'For Sovereign, Bullion Bank & Global Offtakers',
    openingFee: 'Issued upon KYC & Compliance Approval',
    tradingVolume: 'Institutional / Sovereign Bespoke Volume',
    turnaround: 'Same-Day Express Settlement',
    benefits: {
      priorityRefining: 'First-Priority Dedicated Refining Line',
      dedicatedSlots: 'On-Demand Weekly & Custom Production Slots',
      vaultStorage: 'Continuous Segregated Vaulting Custody',
      exportHandling: 'End-to-End Insured International Door-to-Vault',
      fastProcessing: 'Immediate Lab Priority & Dedicated Assayer',
    },
    highlights: [
      'Custom Offtake & Bullion Minting Specifications',
      'Private Viewing & Witness Room at Akright City HQ',
      'Direct Executive Compliance & Export Liaison',
      'Bespoke Contractual Delivery & Settlement Schedules',
    ],
  },
];

export const WHY_INVESTORS_CHOOSE = [
  { title: 'Licensed Precious Metals Dealer', detail: 'Operating under Ugandan Precious Metals Dealer Licence MDL20260675 and Registration 80034175038612.' },
  { title: 'Transparent Documentation', detail: 'Every lot receives serialized weighbridge logs, XRF readouts, fire assay reports, and statutory export manifests.' },
  { title: 'International Logistics', detail: 'Insured armored transport from Bwebajja to Entebbe International Airport and global bullion hubs.' },
  { title: 'Secure Vault Storage', detail: 'Dual-control high-security bullion vaults with biometric access control and 24/7 audit surveillance.' },
  { title: 'Professional Laboratory', detail: 'In-house Thermo Scientific Niton XRF spectroscopy paired with ISO-aligned gravimetric fire assay.' },
  { title: 'Experienced Management', detail: 'Led by metallurgical engineers, compliance officers, and international bullion trade specialists.' },
  { title: 'Reliable Supplier Network', detail: 'Long-term verified sourcing partnerships across Uganda and the Great Lakes mineral corridor.' },
  { title: 'Export Support', detail: 'Complete coordination of customs clearance, origin certification, and international delivery.' },
];

export const TRUST_PILLARS = [
  { label: 'Government Registration', value: 'Reg. No. 80034175038612 (Uganda)' },
  { label: 'Dealer Licence', value: 'Licence No. MDL20260675' },
  { label: 'Secure Transactions', value: 'Escrow & Signed Commercial Mandates' },
  { label: 'AML Compliance', value: 'OECD & Ugandan FIA Standards' },
  { label: 'KYC Procedures', value: 'Mandatory Beneficial Ownership Vetting' },
  { label: 'Chain of Custody', value: 'Mine-to-Vault Traceability Logs' },
  { label: 'International Documentation', value: 'Export Permits, Assay & Origin Certs' },
];

export interface NewsArticle {
  id: string;
  category: 'Gold Market News' | 'LBMA Updates' | 'Uganda Mining News' | 'Investment Education' | 'Gold Price Analysis' | 'Responsible Sourcing';
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
  image: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'uganda-value-addition-2026',
    category: 'Uganda Mining News',
    title: 'How Domestic Refining in Kampala Strengthens Uganda’s Mineral Value Chain',
    date: 'April 2026',
    readTime: '4 min read',
    excerpt: 'In-country smelting and fire assaying reduce shipment weight loss, enhance royalty transparency, and connect East African producers directly to global bullion desks.',
    body: [
      'Uganda’s mining sector has undergone a structural shift toward domestic value addition and verifiable mineral traceability. Refining doré gold within licensed Kampala facilities ensures that impurities are separated locally and export consignments leave Entebbe with exact certified fineness.',
      'At Nutrien Refinery (Nutrien Minerals Limited, Reg. 80034175038612), every incoming alluvial or doré parcel undergoes documented weigh-in, induction homogenization, XRF screening, and fire assay confirmation before customs sealing.',
      'This rigorous workflow protects mining cooperatives, international offtakers, and statutory authorities alike through immutable mass-balance accounting.'
    ],
    image: OFFICIAL_ASSETS.popFourBars,
  },
  {
    id: 'lbma-responsible-guidance',
    category: 'LBMA Updates',
    title: 'Aligning East African Chain-of-Custody Controls with LBMA & OECD Five-Step Guidance',
    date: 'March 2026',
    readTime: '5 min read',
    excerpt: 'Why beneficial ownership verification, mine-site origin documentation, and conflict-free screening are indispensable for cross-border bullion settlement.',
    body: [
      'International bullion clearinghouses increasingly require continuous provenance records from extraction point to final 999.9‰ bar casting. Compliance is no longer an administrative afterthought—it is the foundation of liquidity.',
      'Nutrien Refinery implements full Know Your Customer (KYC) and Anti-Money Laundering (AML) onboarding before activating any Dedicated Transaction Account or scheduling export logistics.',
      'Every partner submission is reviewed against sanctions lists, corporate registries, and mineral origin declarations under Dealer Licence MDL20260675.'
    ],
    image: OFFICIAL_ASSETS.headOffice,
  },
  {
    id: 'fire-assay-vs-xrf',
    category: 'Investment Education',
    title: 'XRF Spectroscopy vs. Fire Assay: Why Institutional Refiners Require Both',
    date: 'March 2026',
    readTime: '4 min read',
    excerpt: 'Understanding surface-level X-ray fluorescence screening versus destructive gravimetric cupellation when settling multi-kilogram gold lots.',
    body: [
      'Handheld and benchtop XRF analyzers—such as the Thermo Scientific Niton XL2 units operated at Nutrien Refinery—deliver rapid elemental readings within minutes without altering the bar.',
      'However, X-rays penetrate only microns beneath a bar’s surface. Because cast doré bars can exhibit minor cooling segregation or surface enrichment, international settlement always requires induction melting followed by vacuum pin sampling and Fire Assay cupellation.',
      'Combining XRF pre-screening with gravimetric fire assay ensures both immediate operational clarity and unimpeachable final weight settlement.'
    ],
    image: OFFICIAL_ASSETS.xrfHandheld,
  },
  {
    id: 'central-bank-bullion-demand',
    category: 'Gold Price Analysis',
    title: 'Global Reserve Diversification & Physical Gold Liquidity Dynamics',
    date: 'February 2026',
    readTime: '3 min read',
    excerpt: 'Sustained sovereign reserve accumulation and currency hedging continue to reinforce demand for physical fine bullion across Middle Eastern and European hubs.',
    body: [
      'Across major trading centers in London, Zurich, and Dubai, institutional appetite for physical, unencumbered bullion remains elevated relative to paper claims.',
      'For counterparties sourcing from Africa, transparent pricing indexed directly to spot benchmarks—paired with verifiable assay tolerances and insured air logistics—is critical to managing basis risk.'
    ],
    image: OFFICIAL_ASSETS.blackCoverNuggets,
  },
  {
    id: 'responsible-artisanal-sourcing',
    category: 'Responsible Sourcing',
    title: 'Mercury-Free Smelting & Traceable Onboarding for Artisanal Mining Partners',
    date: 'January 2026',
    readTime: '4 min read',
    excerpt: 'Supporting licensed regional producers with closed-loop fume extraction, transparent moisture-free melt yields, and formal banking access.',
    body: [
      'Responsible mineral sourcing starts at the refinery gate. Modern induction smelting with controlled fume scrubbers eliminates hazardous open-air burning while giving artisanal cooperatives exact recovery metrics.',
      'By issuing itemized assay reports and official invoices for every smelting slot, Nutrien Refinery helps regional suppliers build verifiable financial histories.'
    ],
    image: OFFICIAL_ASSETS.smeltingFurnace,
  },
  {
    id: 'qatar-dubai-corridor',
    category: 'Gold Market News',
    title: 'East Africa to MENA Gold Corridors: Customs Sealing & Air Transit Standards',
    date: 'January 2026',
    readTime: '3 min read',
    excerpt: 'How harmonized export documentation and airport vault handovers streamline bullion deliveries from Entebbe to Gulf refining and trading centers.',
    body: [
      'Direct flight connectivity between Entebbe International Airport and Gulf aviation hubs enables rapid, same-day insured transit for properly documented precious metals consignments.',
      'Pre-clearance of DGSM export permits, customs seals, and tamper-evident transport cases minimizes ground dwell time and preserves uninterrupted chain of custody.'
    ],
    image: OFFICIAL_ASSETS.vaultCaseBars,
  },
];

export interface GalleryItem {
  id: string;
  category: 'Operations' | 'Laboratory' | 'Bullion' | 'Head Office';
  type: 'image' | 'video';
  src: string;
  poster?: string;
  title: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'vid-hero',
    category: 'Operations',
    type: 'video',
    src: OFFICIAL_ASSETS.heroVideo,
    poster: OFFICIAL_ASSETS.heroPoster,
    title: 'Nutrien Refinery Facility & Smelting Operations',
    caption: 'Live refinery floor overview showing cast doré bars, induction furnace hardware, and operations personnel.',
  },
  {
    id: 'vid-xrf',
    category: 'Laboratory',
    type: 'video',
    src: OFFICIAL_ASSETS.labXrfVideo,
    title: 'Thermo Scientific Niton XL2 XRF Purity Verification',
    caption: 'Real-time laboratory spectrometer scan confirming 23.04 Karat (96.00% Au / 3.29% Ag) test lot.',
  },
  {
    id: 'img-pour',
    category: 'Operations',
    type: 'image',
    src: OFFICIAL_ASSETS.moltenPour,
    title: 'Molten Gold Crucible Pour',
    caption: 'High-temperature crucible pouring homogenized molten gold into preheated cast ingot molds.',
  },
  {
    id: 'img-furnace',
    category: 'Operations',
    type: 'image',
    src: OFFICIAL_ASSETS.smeltingFurnace,
    title: 'Induction Smelting Furnace & Crucibles',
    caption: 'Industrial smelting unit with graphite crucibles and heated bar molds during active melt cycle.',
  },
  {
    id: 'img-xrf',
    category: 'Laboratory',
    type: 'image',
    src: OFFICIAL_ASSETS.xrfHandheld,
    title: 'Multi-Point Handheld XRF Assay',
    caption: 'Laboratory specialist performing live XRF purity verification across multiple cast doré bars.',
  },
  {
    id: 'img-pop',
    category: 'Bullion',
    type: 'image',
    src: OFFICIAL_ASSETS.popFourBars,
    title: 'Verified Nutrien Refinery Doré Consignment',
    caption: 'Four freshly cast gold doré bars verified with Nutrien Refinery Kampala facility credentials.',
  },
  {
    id: 'img-office',
    category: 'Head Office',
    type: 'image',
    src: OFFICIAL_ASSETS.headOffice,
    title: 'Nutrien Minerals Limited Head Office Reception',
    caption: 'Executive reception suite at Akright City, Bwebajja, Entebbe Road, Kampala, Uganda.',
  },
  {
    id: 'img-5bars',
    category: 'Bullion',
    type: 'image',
    src: OFFICIAL_ASSETS.heroPoster,
    title: 'Five-Bar Refined Doré Lot',
    caption: 'Lot manifest documentation alongside five cast gold bars prepared for export assay.',
  },
  {
    id: 'img-vault',
    category: 'Operations',
    type: 'image',
    src: OFFICIAL_ASSETS.vaultCaseBars,
    title: 'Vault & Armored Transport Packaging',
    caption: 'Padded steel security case prepared for insured custody and Entebbe export dispatch.',
  },
  {
    id: 'img-granules',
    category: 'Laboratory',
    type: 'image',
    src: OFFICIAL_ASSETS.goldGranules,
    title: 'Refined Gold Shots & Granules',
    caption: 'Clean water-quenched gold shots prepared for precision weighing and fire assay sampling.',
  },
  {
    id: 'img-nuggets',
    category: 'Bullion',
    type: 'image',
    src: OFFICIAL_ASSETS.blackCoverNuggets,
    title: 'Smelted Gold Buttons & Nuggets',
    caption: 'Assorted raw smelted gold buttons ready for induction consolidation.',
  },
  {
    id: 'img-alluvial',
    category: 'Bullion',
    type: 'image',
    src: OFFICIAL_ASSETS.alluvialDust,
    title: 'Alluvial Gold Granules Inspection',
    caption: 'Incoming raw alluvial gold undergoing initial visual and moisture inspection.',
  },
  {
    id: 'img-tray1',
    category: 'Laboratory',
    type: 'image',
    src: OFFICIAL_ASSETS.granuleTrayA,
    title: 'Refined Grain Batch Inspection',
    caption: 'Homogenized refined gold grain batch queued for assay and bar casting.',
  },
  {
    id: 'img-tray2',
    category: 'Laboratory',
    type: 'image',
    src: OFFICIAL_ASSETS.granuleTrayB,
    title: 'Fine Gold Shot Sampling',
    caption: 'Manual verification of uniform gold shot distribution prior to bar production.',
  },
  {
    id: 'img-handbars',
    category: 'Bullion',
    type: 'image',
    src: OFFICIAL_ASSETS.handDoreBars,
    title: 'Raw Cast Doré Ingots',
    caption: 'Freshly poured doré ingots ready for laboratory fineness certification.',
  },
  {
    id: 'img-dust',
    category: 'Bullion',
    type: 'image',
    src: OFFICIAL_ASSETS.dustInspection,
    title: 'Alluvial Gold Dust Screening',
    caption: 'Careful manual screening of fine alluvial gold dust prior to smelting.',
  },
  {
    id: 'img-kilo1',
    category: 'Bullion',
    type: 'image',
    src: OFFICIAL_ASSETS.stampedKiloBarsA,
    title: 'Stamped 1 Kilo 995.0 Bullion Bar',
    caption: 'Serialized 1 Kilo stamped gold bullion alongside cast doré bar.',
  },
  {
    id: 'img-kilo2',
    category: 'Bullion',
    type: 'image',
    src: OFFICIAL_ASSETS.stampedKiloBarsB,
    title: 'Dual 1 Kilo Bullion & Assay Lot',
    caption: 'Paired serialized 1 Kilo gold bars verified for international bullion trade.',
  },
];

export interface BookingServiceOption {
  id: string;
  category: 'assay' | 'smelting' | 'combined';
  name: string;
  duration: string;
  baseFeeUsd: number;
  perKgFeeUsd: number;
  handlingFeeUsd: number;
  description: string;
}

export const BOOKING_SERVICES: BookingServiceOption[] = [
  {
    id: 'xrf-purity',
    category: 'assay',
    name: 'XRF Purity Analysis & Screening',
    duration: '45 mins',
    baseFeeUsd: 120,
    perKgFeeUsd: 15,
    handlingFeeUsd: 30,
    description: 'Non-destructive Thermo Scientific Niton XL2 multi-point elemental scan with printed purity readout.',
  },
  {
    id: 'fire-assay',
    category: 'assay',
    name: 'ISO Fire Assay Certification',
    duration: '4 hours',
    baseFeeUsd: 260,
    perKgFeeUsd: 25,
    handlingFeeUsd: 45,
    description: 'Gravimetric cupellation fire assay with duplicate witness sampling and signed Assay Certificate.',
  },
  {
    id: 'induction-smelting',
    category: 'smelting',
    name: 'Induction Gold Smelting & Bar Casting',
    duration: '90 mins',
    baseFeeUsd: 350,
    perKgFeeUsd: 45,
    handlingFeeUsd: 60,
    description: 'High-temperature crucible melting, slag separation, homogenization, and doré bar casting.',
  },
  {
    id: 'combined-smelt-assay',
    category: 'combined',
    name: 'Combined Smelting, Fire Assay & Certification',
    duration: '5 hours',
    baseFeeUsd: 540,
    perKgFeeUsd: 60,
    handlingFeeUsd: 75,
    description: 'Full end-to-end induction smelting, vacuum pin sampling, fire assay cupellation, and official certificate.',
  },
];

export const FACILITY_TIME_SLOTS: Array<'09:00' | '11:00' | '14:00' | '16:00'> = [
  '09:00',
  '11:00',
  '14:00',
  '16:00',
];

export interface PartnerTestimonial {
  id: string;
  corridor: string;
  flag: string;
  organization: string;
  monogram: string;
  representative: string;
  role: string;
  rating: number;
  quote: string;
  outcomeMetric: string;
  photo: string;
  videoPreviewSrc: string;
  videoTitle: string;
}

export const PARTNER_TESTIMONIALS: PartnerTestimonial[] = [
  {
    id: 'corridor-uae',
    corridor: 'Kampala – Dubai Corridor',
    flag: '🇦🇪',
    organization: 'Gulf Bullion Trading Partner',
    monogram: 'GB',
    representative: 'Tariq Al-Mansoori',
    role: 'Managing Director · Precious Metals Offtake',
    rating: 5,
    quote: 'Nutrien Refinery delivers transparent mass-balance documentation from initial induction smelting in Bwebajja through Entebbe customs sealing and Dubai delivery.',
    outcomeMetric: '99.94% Assay Consistency · 48h Settlement',
    photo: OFFICIAL_ASSETS.popFourBars,
    videoPreviewSrc: OFFICIAL_ASSETS.labXrfVideo,
    videoTitle: 'XRF Purity Verification & Consignment Dispatch',
  },
  {
    id: 'corridor-ch',
    corridor: 'East Africa – Zurich Corridor',
    flag: '🇨🇭',
    organization: 'Alpine Institutional Custody Desk',
    monogram: 'AC',
    representative: 'Lukas Meier',
    role: 'Head of Compliance & Responsible Sourcing',
    rating: 5,
    quote: 'Their beneficial ownership screening, witness pin-sampling, and ISO-aligned fire assay certificates meet the strict traceability benchmarks our European vault counterparties require.',
    outcomeMetric: '100% OECD Five-Step Compliance Audit',
    photo: OFFICIAL_ASSETS.xrfHandheld,
    videoPreviewSrc: OFFICIAL_ASSETS.heroVideo,
    videoTitle: 'Nutrien Kampala Refinery Operations Floor',
  },
  {
    id: 'corridor-ug',
    corridor: 'Great Lakes Producer Network',
    flag: '🇺🇬',
    organization: 'Victoria Basin Mining Cooperative',
    monogram: 'VB',
    representative: 'Grace Namukasa',
    role: 'Operations Chair · Licensed Producer',
    rating: 5,
    quote: 'Booking a morning smelting slot online and walking out with an official invoice and witnessed Niton XRF readout eliminated middlemen delays for our mining partners.',
    outcomeMetric: 'Same-Day Smelting & Fair Spot Settlement',
    photo: OFFICIAL_ASSETS.smeltingFurnace,
    videoPreviewSrc: OFFICIAL_ASSETS.heroVideo,
    videoTitle: 'Induction Furnace Homogenization & Pour',
  },
];

export const LAB_TELEMETRY_SPECS = [
  { label: 'Spectrometer Unit', value: 'Thermo Scientific Niton XL2', unit: 'Au-Ag-Pt-Pd' },
  { label: 'Fire Assay Furnace', value: '1,150 °C', unit: 'ISO-11426 Cupellation' },
  { label: 'Analytical Repeatability', value: '±0.01 %', unit: 'Fineness Variance' },
  { label: 'Witness Sampling', value: '3-Way Sealed', unit: 'Client · Lab · Umpire' },
];

export type TrustCrestId =
  | 'bou'
  | 'memd'
  | 'ursb'
  | 'iso'
  | 'lbma'
  | 'oecd'
  | 'icglr'
  | 'dmcc'
  | 'zurich'
  | 'mines'
  | 'logistics'
  | 'thermo';

export interface TrustEcosystemItem {
  id: TrustCrestId;
  name: string;
  shortTitle: string;
  category: string;
  roleLine: string;
  credentialCode: string;
  logoSrc: string;
  logoSurface: 'light' | 'teal' | 'navy' | 'photo';
  summary: string;
  targetRoute: 'about' | 'laboratory' | 'services' | 'investment-programs' | 'gold-trading';
  actionLabel: string;
}

export const TRUST_ECOSYSTEM_ITEMS: TrustEcosystemItem[] = [
  {
    id: 'memd',
    name: 'Ministry of Energy & Mineral Development',
    shortTitle: 'MEMD Uganda',
    category: 'Statutory Authority',
    roleLine: 'Precious Metals Licence · MDL20260675',
    credentialCode: 'MDL20260675',
    logoSrc: '/assets/trust/memd.png',
    logoSurface: 'light',
    summary: 'Nutrien Minerals Limited operates under Precious Metals Dealer Licence MDL20260675, governing legal mineral acquisition, smelting, assay certification, and licensed bullion exports.',
    targetRoute: 'about',
    actionLabel: 'Verify Statutory Licence',
  },
  {
    id: 'bou',
    name: 'Bank of Uganda',
    shortTitle: 'Bank of Uganda',
    category: 'Central Bank Alignment',
    roleLine: 'Monetary & AML Governance Framework',
    credentialCode: 'FX · AML',
    logoSrc: '/assets/trust/bou.webp',
    logoSurface: 'light',
    summary: 'Cross-border bullion settlements, foreign exchange remittances, and commercial treasury flows adhere strictly to Bank of Uganda financial transparency and anti-money laundering reporting directives.',
    targetRoute: 'gold-trading',
    actionLabel: 'Explore Bullion Settlement',
  },
  {
    id: 'ursb',
    name: 'Uganda Registration Services Bureau',
    shortTitle: 'URSB Registry',
    category: 'Corporate Registry',
    roleLine: 'Incorporated Entity · Reg. 80034175038612',
    credentialCode: '80034175038612',
    logoSrc: '/assets/trust/ursb.jpg',
    logoSurface: 'light',
    summary: 'Fully incorporated Ugandan corporate entity registered under Company Registration Number 80034175038612 with publicly auditable directors and statutory filings.',
    targetRoute: 'about',
    actionLabel: 'View Corporate Credentials',
  },
  {
    id: 'iso',
    name: 'International Organization for Standardization',
    shortTitle: 'ISO 9001 & 17025',
    category: 'Metallurgical Standard',
    roleLine: 'Quality & Cupellation Fire Assay Protocols',
    credentialCode: 'ISO-11426',
    logoSrc: '/assets/trust/iso.svg',
    logoSurface: 'light',
    summary: 'Refining mass-balance documentation and laboratory fire assay cupellation follow ISO 11426 and ISO/IEC 17025 calibration, repeatability, and laboratory witness protocols.',
    targetRoute: 'laboratory',
    actionLabel: 'Inspect Assay Laboratory',
  },
  {
    id: 'lbma',
    name: 'LBMA Responsible Gold Guidance',
    shortTitle: 'LBMA Framework',
    category: 'Bullion Benchmark',
    roleLine: 'Spot Reference & Sourcing Alignment',
    credentialCode: '999.9‰ Au',
    logoSrc: '/assets/trust/lbma.svg',
    logoSurface: 'teal',
    summary: 'Pricing benchmarks, doré reconciliation, and supply-chain KYC due diligence are benchmarked to London Bullion Market Association (LBMA) Responsible Gold Guidance standards.',
    targetRoute: 'gold-trading',
    actionLabel: 'Open Live Market Desk',
  },
  {
    id: 'oecd',
    name: 'OECD Mineral Supply Chain Guidance',
    shortTitle: 'OECD Five-Step',
    category: 'Due Diligence',
    roleLine: 'Conflict-Free Origin & Traceability',
    credentialCode: '5-Step Audit',
    logoSrc: '/assets/trust/oecd.svg',
    logoSurface: 'light',
    summary: 'Every lot entering Bwebajja completes 5-step OECD supply-chain risk screening, beneficial ownership verification, and documented mine-to-vault chain of custody.',
    targetRoute: 'about',
    actionLabel: 'Read Compliance Charter',
  },
  {
    id: 'icglr',
    name: 'ICGLR Regional Certification',
    shortTitle: 'ICGLR Origin',
    category: 'Regional Traceability',
    roleLine: 'Great Lakes Mineral Origin Verification',
    credentialCode: 'Origin Sealed',
    logoSrc: '/assets/trust/icglr.png',
    logoSurface: 'light',
    summary: 'Supports International Conference on the Great Lakes Region mineral tracking and tamper-evident export lot documentation for cross-border East African consignments.',
    targetRoute: 'services',
    actionLabel: 'Explore Export Logistics',
  },
  {
    id: 'dmcc',
    name: 'DMCC Dubai Bullion Corridor',
    shortTitle: 'DMCC Dubai Desk',
    category: 'Global Trade Corridor',
    roleLine: 'MENA Clearing & Refined Bar Offtake',
    credentialCode: 'DXB Corridor',
    logoSrc: '/assets/trust/dmcc.jpg',
    logoSurface: 'navy',
    summary: 'Direct Entebbe-to-Dubai insured airfreight corridor connecting Kampala doré refining with DMCC-zone bullion wholesalers, clearing houses, and institutional buyers.',
    targetRoute: 'investment-programs',
    actionLabel: 'Review DTA Corridors',
  },
  {
    id: 'zurich',
    name: 'Swiss & European Good-Delivery Benchmark',
    shortTitle: 'Valcambi & Zurich Desk',
    category: 'Swiss Refining Benchmark',
    roleLine: '999.9‰ Fine Gold Spec & Clearing Corridors',
    credentialCode: 'ZRH Clearing',
    logoSrc: '/assets/trust/valcambi.svg',
    logoSurface: 'light',
    summary: 'Finished bullion purity tolerances, assay umpiring, and institutional settlement workflows align with European and Swiss Good-Delivery refinery specifications.',
    targetRoute: 'investment-programs',
    actionLabel: 'Open DTA Account',
  },
  {
    id: 'mines',
    name: 'East African & Great Lakes Mine Sites',
    shortTitle: 'Regional Mine Sites',
    category: 'Upstream Producers',
    roleLine: 'Karamoja · Mubende · Buhweju · Busia',
    credentialCode: '145+ Suppliers',
    logoSrc: '/assets/aistudio/BLACK_COVER_632795cf.png',
    logoSurface: 'photo',
    summary: 'Direct commercial smelting and transparent spot purchasing for licensed small-scale, artisanal cooperatives, and industrial mining concessions across Uganda and East Africa.',
    targetRoute: 'services',
    actionLabel: 'View Refining Services',
  },
  {
    id: 'logistics',
    name: "Brink's Global Bullion & Armored Transit",
    shortTitle: "Brink's Vault Transit",
    category: 'Security & Custody',
    roleLine: 'Insured Bonded Vault & Entebbe Export',
    credentialCode: 'All-Risk Insured',
    logoSrc: '/assets/trust/brinks.svg',
    logoSurface: 'light',
    summary: 'Coordinated armored courier transfers from Akright City to Entebbe International Airport customs sealing with Lloyd’s-aligned all-risk bullion transit insurance.',
    targetRoute: 'services',
    actionLabel: 'Review Vault Logistics',
  },
  {
    id: 'thermo',
    name: 'Thermo Fisher Scientific (Niton XL2 Lab)',
    shortTitle: 'Thermo Scientific XRF',
    category: 'Analytical Hardware',
    roleLine: 'Non-Destructive Multi-Element Spectroscopy',
    credentialCode: 'Niton XL2',
    logoSrc: '/assets/trust/thermo.svg',
    logoSurface: 'light',
    summary: 'Calibrated Thermo Scientific Niton XL2 XRF spectroscopy provides rapid screening for Gold (Au), Silver (Ag), Platinum (Pt), and Palladium (Pd) prior to crucible homogenization.',
    targetRoute: 'laboratory',
    actionLabel: 'Enter Lab Console',
  },
];


