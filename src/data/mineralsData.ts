import type { PageRoute } from '../context/AppContext.tsx';
import { OFFICIAL_ASSETS } from './refineryData.ts';

export type MineralRouteId =
  | 'mineral-gold'
  | 'mineral-gemstones'
  | 'mineral-coltan'
  | 'mineral-copper-cathode';

export interface MineralSpecRow {
  parameter: string;
  specification: string;
  standardOrMethod: string;
}

export interface MineralExternalBacklink {
  organization: string;
  domainLabel: string;
  url: string;
  context: string;
}

export interface MineralInternalLink {
  route: PageRoute;
  label: string;
  description: string;
}

export interface MineralFaqItem {
  question: string;
  answer: string;
}

export interface MineralDivisionProfile {
  route: MineralRouteId;
  number: string;
  name: string;
  shortName: string;
  chemicalOrGrade: string;
  corridorRegion: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  heroImage: string;
  heroAlt: string;
  galleryImages: Array<{ src: string; alt: string; caption: string }>;
  summaryHeadline: string;
  executiveOverview: string;
  sustainabilitySectionTitle: string;
  sustainabilityNarrative: string;
  quoteServiceName: string;
  specs: MineralSpecRow[];
  processStages: Array<{ step: string; title: string; detail: string }>;
  internalLinks: MineralInternalLink[];
  externalLinks: MineralExternalBacklink[];
  faqs: MineralFaqItem[];
}

export const MINERAL_HUB_SEO = {
  title: 'Mineral Divisions – Gold, Gemstones, Coltan & Copper | Nutrien',
  description:
    'Explore Nutrien Refinery mineral divisions: African gold refining, ethical gemstone grading, traceable coltan Ta2O5 processing, and 99.99% LME Grade A copper cathodes.',
};

export const MINERAL_HUB_CORE_STATEMENT =
  'Nutrien Refinery specializes in Gold, Coltan, Copper Cathode and Gemstone processing, focusing on the rich mineral resources found in Africa. With expert techniques and sustainable practices, we ensure the highest quality minerals and gemstones are extracted, assayed, and processed for global markets. Our state-of-the-art technology and skilled team guarantee precision, creating value and ensuring ethical compliance in every transaction.';

export const MINERAL_DIVISIONS: MineralDivisionProfile[] = [
  {
    route: 'mineral-gold',
    number: '01',
    name: 'Gold Refining & Bullion Production',
    shortName: 'Gold',
    chemicalOrGrade: 'Au (79) · 995.0‰ – 999.9‰ Fine Gold',
    corridorRegion: 'Uganda · East & Central Africa · Global Bullion',
    seoTitle: 'African Gold Refining & Assaying | Nutrien Refinery Uganda',
    seoDescription:
      'Licensed Uganda gold refining, fire assay cupellation, XRF testing, and 999.9 fine bullion production for global markets under Licence MDL20260675.',
    seoKeywords:
      'Gold Refining Uganda, Gold Assaying Kampala, Doré Bullion Smelting, Fire Assay ISO 11426, Licensed Gold Exporter Uganda',
    heroImage: OFFICIAL_ASSETS.moltenPour,
    heroAlt: 'Molten gold crucible pouring inside Nutrien Refinery induction foundry in Kampala',
    galleryImages: [
      {
        src: OFFICIAL_ASSETS.popFourBars,
        alt: 'Cast gold doré bars inspected at Nutrien Refinery Kampala',
        caption: 'Cast doré ingots tagged with batch QR custody records.',
      },
      {
        src: OFFICIAL_ASSETS.xrfHandheld,
        alt: 'Thermo Scientific Niton XL2 XRF gold purity spectrum screen',
        caption: 'Non-destructive Niton XRF multi-element confirmation.',
      },
      {
        src: OFFICIAL_ASSETS.stampedKiloBarsA,
        alt: 'Serialized 999.9 fine gold kilobars prepared for export',
        caption: 'Investment-grade 1 kg fine gold bullion inventory.',
      },
    ],
    summaryHeadline: 'Precision Induction Smelting, ISO Fire Assay & 999.9‰ Bullion Refining',
    executiveOverview:
      'From alluvial gold dust and primary reef nuggets to doré ingots, Nutrien Refinery executes witnessed induction homogenization, Niton XL2 XRF elemental screening, and ISO 11426 cupellation fire assay at our Akright City, Bwebajja facility before electrolytic refining into high-purity bullion bars.',
    sustainabilitySectionTitle: 'Conflict-Free Gold Stewardship & OECD Chain-of-Custody',
    sustainabilityNarrative:
      'Operating under Precious Metals Dealer Licence MDL20260675 and Company Registration 80034175038612, every incoming consignment undergoes five-step OECD due diligence, mercury-free gravimetric processing verification, and insured bonded airfreight logistics from Entebbe International Airport to Dubai, Zurich, and global clearing desks.',
    quoteServiceName: 'Gold Refining & Assaying (999.9‰)',
    specs: [
      { parameter: 'Refined Bullion Purity', specification: '995.0‰ – 999.9‰ (24K Fine Au)', standardOrMethod: 'Electrolytic & Aqua Regia Refining' },
      { parameter: 'Primary Fineness Assay', specification: '±0.01 % Repeatability', standardOrMethod: 'ISO 11426 Cupellation Fire Assay' },
      { parameter: 'Spectroscopic Screening', specification: 'Au, Ag, Pt, Pd, Cu, Ni Profile', standardOrMethod: 'Thermo Scientific Niton XL2 XRF' },
      { parameter: 'Induction Smelting Furnace', specification: '1,150 °C Homogenized Pour', standardOrMethod: 'High-Frequency Induction Crucible' },
      { parameter: 'Standard Bar Formats', specification: '100 g · 500 g · 1 kg · Doré', standardOrMethod: 'Serialized Hallmark & Sealed Cert' },
      { parameter: 'Regulatory Compliance', specification: 'Licence MDL20260675', standardOrMethod: 'MEMD Uganda · OECD · LBMA Guidance' },
    ],
    processStages: [
      { step: '01', title: 'KYC Intake & Dual Weighing', detail: 'Exporter identity verification, mineral origin declaration, and calibrated weigh-in under client witness.' },
      { step: '02', title: 'Induction Melt & Pin Sampling', detail: 'Full homogenization in an induction crucible with vacuum pin samples cast for twin laboratory analysis.' },
      { step: '03', title: 'Fire Assay & Fineness Sign-Off', detail: 'Parallel cupellation fire assaying producing reproducible fineness certificates for settlement.' },
      { step: '04', title: 'Refining & Bonded Export', detail: 'Chemical/electrolytic upgrading to 999.9‰ fine bars, customs sealing, and insured armored export.' },
    ],
    internalLinks: [
      { route: 'laboratory', label: 'Explore Gold Assay Laboratory', description: 'Fire assay cupellation & XRF testing console.' },
      { route: 'book-slot', label: 'Book Smelting & Assay Slot', description: 'Reserve a Kampala EAT slot with printed invoice.' },
      { route: 'gold-trading', label: 'Live Gold Spot & Calculator', description: 'Benchmark live XAU spot prices across 6 currencies.' },
      { route: 'investment-programs', label: 'Dedicated Transaction Accounts', description: 'Silver, Gold & Platinum bullion clearing tiers.' },
    ],
    externalLinks: [
      {
        organization: 'Ministry of Energy & Mineral Development (MEMD)',
        domainLabel: 'memd.go.ug',
        url: 'https://memd.go.ug/',
        context: 'Ugandan statutory mineral licensing authority overseeing Dealer Licence MDL20260675.',
      },
      {
        organization: 'LBMA Responsible Gold Guidance',
        domainLabel: 'lbma.org.uk',
        url: 'https://www.lbma.org.uk/responsible-sourcing/responsible-gold-guidance',
        context: 'Global bullion benchmark for good-delivery assay tolerances and AML sourcing due diligence.',
      },
      {
        organization: 'OECD Due Diligence Guidance',
        domainLabel: 'oecd.org',
        url: 'https://www.oecd.org/corporate/mne/mining.htm',
        context: 'Five-step framework governing conflict-free mineral supply chain traceability.',
      },
      {
        organization: 'Bank of Uganda',
        domainLabel: 'bou.or.ug',
        url: 'https://www.bou.or.ug/',
        context: 'National central bank governing foreign exchange remittances and AML reporting compliance.',
      },
    ],
    faqs: [
      {
        question: 'What purity grades does Nutrien Refinery accept and output for gold?',
        answer:
          'We process alluvial dust, raw gold nuggets, jewellery scrap, and mine doré ranging from 70% to 98% fineness, refining outputs up to 995.0‰ and 999.9‰ (four-nines) serialized bullion bars.',
      },
      {
        question: 'How long does smelting and fire assay certification take in Kampala?',
        answer:
          'Walk-in and booked slot clients complete induction homogenization and preliminary XRF screening within 60–90 minutes, while full ISO-aligned fire assay cupellation certificates issue within 4 to 5 hours.',
      },
      {
        question: 'Can international buyers witness smelting and sampling in person or via live stream?',
        answer:
          'Yes. Every DTA partner and commercial seller may witness weighing, induction melting, and three-way pin sampling on site at Akright City, Bwebajja or via authorized representative verification.',
      },
      {
        question: 'What licences authorize Nutrien Minerals Limited to export refined gold?',
        answer:
          'Nutrien Minerals Limited operates under Company Registration Number 80034175038612 and Precious Metals Dealer Licence MDL20260675, completing MEMD clearance, customs sealing, and armored airfreight documentation.',
      },
      {
        question: 'Are transactions covered by formal assay certificates and export insurance?',
        answer:
          'Every refined lot is accompanied by dual-signed Assay Certificates, Chain-of-Custody sheets, commercial packing lists, and all-risk armored transit coverage from our vault to Entebbe International Airport.',
      },
    ],
  },
  {
    route: 'mineral-gemstones',
    number: '02',
    name: 'Gemstones Extraction, Grading & Export',
    shortName: 'Gemstones',
    chemicalOrGrade: 'Corundum · Beryl · Tourmaline · Garnet Parcels',
    corridorRegion: 'East & Central Africa · Antwerp · Bangkok · Jaipur',
    seoTitle: 'Ethical African Gemstones Processing & Export | Nutrien',
    seoDescription:
      'Precision extraction, gemological grading, parcel sorting, and ethical export of African rubies, sapphires, emeralds, and tourmalines at Nutrien Refinery.',
    seoKeywords:
      'African Gemstones Export, Ethical Emerald Ruby Sapphire Sourcing, Gemological Grading Uganda, Rough Gem Parcels Traceability',
    heroImage: OFFICIAL_ASSETS.gemstonesRough,
    heroAlt: 'Vivid translucent rough green emerald crystals from ethical gemstone extraction operations',
    galleryImages: [
      {
        src: OFFICIAL_ASSETS.gemstonesZambia,
        alt: 'African hexagonal beryl emerald crystal specimen on quartz matrix',
        caption: 'Natural rough emerald crystal inspected prior to sorting.',
      },
      {
        src: OFFICIAL_ASSETS.gemstonesFaceted,
        alt: 'Precision faceted blue sapphire, crimson ruby, and green emerald gemstones',
        caption: 'Cut-and-polished sapphire, ruby, and emerald parcels.',
      },
      {
        src: OFFICIAL_ASSETS.gemstonesRough,
        alt: 'Sorted green gem crystal rough parcel ready for valuation',
        caption: 'Calibrated rough crystal parcels graded by clarity and yield.',
      },
    ],
    summaryHeadline: 'Ethical African Gemstone Extraction, Precision Sorting & Global Market Valuation',
    executiveOverview:
      'Nutrien Refinery extends its metallurgical discipline to Africa’s extraordinary colored gemstone endowments—partnering with licensed mining concessions to recover, ultrasonically clean, optically inspect, and grade rough and cut emeralds, rubies, sapphires, paraiba-grade tourmalines, tsavorite garnets, and aquamarines.',
    sustainabilitySectionTitle: 'Ethical Artisanal Integration & Sustainable Gem Extraction',
    sustainabilityNarrative:
      'Guided by sustainable extraction methods that protect surrounding ecosystems and mining communities, our skilled gemologists apply refractive index verification, spectroscope analysis, and carat calibration to ensure precision value discovery and verified ethical provenance in every gemstone transaction.',
    quoteServiceName: 'Gemstones Grading & Export Lot Evaluation',
    specs: [
      { parameter: 'Core Gem Varieties', specification: 'Emerald · Ruby · Sapphire · Garnet · Tourmaline', standardOrMethod: 'East & Southern African Concessions' },
      { parameter: 'Optical & Gemological Screening', specification: 'Refractive Index, Dichroism & UV Check', standardOrMethod: '10x–45x Trinocular Gem Microscopy' },
      { parameter: 'Treatment Disclosure', specification: 'Unheated / Natural Origin Verification', standardOrMethod: 'FTIR & Raman Spectroscopic Reference' },
      { parameter: 'Weight Precision Scale', specification: '0.001 ct Digital Carat Calibration', standardOrMethod: 'Micro-Analytical Balance (Carat/Gram)' },
      { parameter: 'Parcel Sorting Classification', specification: 'Facet Grade · Cabochon · Specimen', standardOrMethod: '4C Color, Clarity, Cut Potential & Carat' },
      { parameter: 'Traceability & Export Paperwork', specification: 'Origin Sealed · MEMD Export Clearance', standardOrMethod: 'CIBJO Nomenclature · Kimberley/ICGLR Alignment' },
    ],
    processStages: [
      { step: '01', title: 'Ethical Concession Sourcing', detail: 'Direct parcel intake from licensed African producers adhering to fair labor and low-impact alluvial/hard-rock recovery.' },
      { step: '02', title: 'Cleaning & Matrix Separation', detail: 'Controlled ultrasonic cleaning and non-destructive trimming to reveal crystal geometry without fracturing cleavage planes.' },
      { step: '03', title: 'Optical Grading & Valuation', detail: 'Clarity mapping, color zoning inspection, specific gravity verification, and treatment screening by trained gemologists.' },
      { step: '04', title: 'Sealed Export & Lapidary Supply', detail: 'Tamper-evident numbered parcels dispatched with full customs, tax clearance, and international buyer dossiers.' },
    ],
    internalLinks: [
      { route: 'minerals', label: 'Back to All Mineral Divisions', description: 'Explore Gold, Gemstones, Coltan & Copper overview.' },
      { route: 'laboratory', label: 'Analytical Testing Capabilities', description: 'Review non-destructive screening standards.' },
      { route: 'contact', label: 'Contact Gemstone Offtake Desk', description: 'Arrange private parcel inspections in Kampala.' },
      { route: 'book-slot', label: 'Schedule Lot Inspection Slot', description: 'Reserve secure consultation and weighing time.' },
    ],
    externalLinks: [
      {
        organization: 'Gemological Institute of America (GIA)',
        domainLabel: 'gia.edu',
        url: 'https://www.gia.edu/',
        context: 'Global benchmark for colored stone identification, origin research, and treatment disclosure.',
      },
      {
        organization: 'CIBJO — World Jewellery Confederation',
        domainLabel: 'cibjo.org',
        url: 'https://www.cibjo.org/',
        context: 'International Coloured Stone Blue Book nomenclature and ethical trading standards.',
      },
      {
        organization: 'Ministry of Energy & Mineral Development (MEMD)',
        domainLabel: 'memd.go.ug',
        url: 'https://memd.go.ug/',
        context: 'Statutory regulator overseeing licensed gemstone recovery and export royalties in Uganda.',
      },
      {
        organization: 'OECD Due Diligence Guidance',
        domainLabel: 'oecd.org',
        url: 'https://www.oecd.org/corporate/mne/mining.htm',
        context: 'Responsible mineral sourcing and human-rights due diligence benchmarks.',
      },
    ],
    faqs: [
      {
        question: 'Which African gemstones does Nutrien Refinery source, grade, and process?',
        answer:
          'We focus primarily on East and Central African emerald, ruby, blue and fancy sapphire, tsavorite and spessartite garnet, tourmaline, aquamarine, and specimen-grade mineral crystals.',
      },
      {
        question: 'How does Nutrien ensure ethical practices in every gemstone transaction?',
        answer:
          'We work exclusively with registered mining cooperatives and licensed concession holders, document mine-gate origin records, prohibit undisclosed synthetic blending, and execute transparent carat-weight settlements.',
      },
      {
        question: 'Do you supply rough uncut parcels or finished faceted gemstones?',
        answer:
          'Both. Commercial lapidaries in Jaipur, Bangkok, and Antwerp acquire calibrated rough emerald/corundum parcels, while bespoke jewellery partners purchase sorted facet-grade lots with verified origin records.',
      },
      {
        question: 'How are gemstones checked for treatments or synthetic imitations?',
        answer:
          'Stones undergo calibrated 10x–45x darkfield microscopic inclusion mapping, refractive index and specific gravity testing, and third-party gemological certification upon buyer request.',
      },
      {
        question: 'How can international gemstone buyers inspect inventory or initiate an inquiry?',
        answer:
          'Request a parcel manifest via the Quote form or contact our Kampala trade desk at info@nutrienrefinery.com to arrange a verified KYC viewing or insured courier inspection.',
      },
    ],
  },
  {
    route: 'mineral-coltan',
    number: '03',
    name: 'Coltan (Tantalum–Niobium Ore) Processing',
    shortName: 'Coltan',
    chemicalOrGrade: '(Fe,Mn)(Nb,Ta)₂O₆ · 25%–55% Ta₂O₅ Concentrate',
    corridorRegion: 'Great Lakes Region · Aerospace, Semiconductor & Capacitor Markets',
    seoTitle: 'Traceable Coltan (Ta2O5) Assay & Export | Nutrien Refinery',
    seoDescription:
      'ICGLR & RMI conflict-free Coltan (columbite-tantalite) concentration, XRF Ta2O5/Nb2O5 assaying, low-radiation screening, and global critical mineral export.',
    seoKeywords:
      'Coltan Processing Uganda, Tantalite Ta2O5 Concentrate Export, Conflict-Free 3TG Compliance, ICGLR Certified Coltan, Columbite Tantalite Assay',
    heroImage: OFFICIAL_ASSETS.coltanSpecimen,
    heroAlt: 'Metallic black columbite-tantalite coltan ore crystal specimen rich in tantalum and niobium',
    galleryImages: [
      {
        src: OFFICIAL_ASSETS.coltanSpecimen,
        alt: 'High-density tantalite-columbite mineral crystal specimen',
        caption: 'Natural orthorhombic columbite-tantalite crystal lattice.',
      },
      {
        src: OFFICIAL_ASSETS.coltanOre,
        alt: 'Raw coltan mineral ore vein matrix prior to concentration',
        caption: 'Primary pegmatite coltan ore evaluated for Ta₂O₅ grade.',
      },
      {
        src: OFFICIAL_ASSETS.coltanMine,
        alt: 'Great Lakes artisanal and licensed coltan mining zone documented for traceability',
        caption: 'Regional upstream production requiring full ICGLR bag-and-tag verification.',
      },
    ],
    summaryHeadline: 'Strategic 3T Critical Mineral Beneficiation, Ta₂O₅ Assay & Conflict-Free Bag-and-Tag Export',
    executiveOverview:
      'Coltan (columbite-tantalite) yields tantalum and niobium—essential critical metals powering aerospace superalloys, surgical implants, EV electronics, and high-capacitance semiconductors. Nutrien Refinery delivers gravity concentration, magnetic/electrostatic impurity separation, XRF/ICP Ta₂O₅ assaying, and zero-exception ICGLR/RMI compliance documentation.',
    sustainabilitySectionTitle: 'Strict 3T Conflict-Free Compliance, Radiation Screening & Traceability',
    sustainabilityNarrative:
      'Unlike opaque brokerage channels, every Coltan concentrate batch handled by Nutrien undergoes digital bag-and-tag chain-of-custody verification, NORM radiological threshold screening (`U + Th < 0.1%` export compliance), moisture determination, and sealed steel drum export exclusively to vetted industrial smelters.',
    quoteServiceName: 'Coltan (Ta2O5) Concentrate Assay & Export',
    specs: [
      { parameter: 'Tantalum Pentoxide (Ta₂O₅)', specification: '25.0% – 55.0%+ Commercial Concentrate', standardOrMethod: 'XRF & Fusion ICP-OES Determination' },
      { parameter: 'Niobium Pentoxide (Nb₂O₅)', specification: '20.0% – 45.0% Co-Analyzed', standardOrMethod: 'Multi-Element Spectroscopic Profiling' },
      { parameter: 'Radiological Safety Limit', specification: 'U₃O₈ + ThO₂ < 0.10% (Class 7 Exempt)', standardOrMethod: 'Calibrated Gamma & Alpha Spectrometer' },
      { parameter: 'Moisture & Impurity Ceilings', specification: 'H₂O < 1.0% · SnO₂ / TiO₂ Characterized', standardOrMethod: 'Kiln Drying & Magnetic Separation' },
      { parameter: 'Packaging & Sealing', specification: 'UN-Certified 250 kg / 500 kg Steel Drums', standardOrMethod: 'Tamper-Evident ICGLR Numerated Seals' },
      { parameter: 'Compliance Governance', specification: 'RMI RMAP · OECD · ICGLR Certified Origin', standardOrMethod: 'Zero-Conflict Due Diligence Audit' },
    ],
    processStages: [
      { step: '01', title: 'Origin Bag-and-Tag Verification', detail: 'Auditing concession permits, transport logs, and ICGLR regional mineral certification tags prior to offloading.' },
      { step: '02', title: 'Gravity & Magnetic Upgrading', detail: 'Shaking-table gravimetric concentration and high-intensity magnetic separation removing silica, tin, and iron gangue.' },
      { step: '03', title: 'Assay & Radiological Clearance', detail: 'Composite sampling for exact Ta₂O₅ / Nb₂O₅ percentages alongside mandatory uranium/thorium radiation certificates.' },
      { step: '04', title: 'Sealed Containerized Export', detail: 'Drum packing with independent umpire sample retention and bonded export transport to global capacitor smelters.' },
    ],
    internalLinks: [
      { route: 'laboratory', label: 'Review Analytical Assay Console', description: 'Inspect multi-element XRF & umpire protocols.' },
      { route: 'about', label: 'Compliance & Licensing Credentials', description: 'Review Reg. 80034175038612 & statutory framework.' },
      { route: 'services', label: 'Bonded Vault & Export Logistics', description: 'Entebbe export customs and insured transport.' },
      { route: 'mineral-copper-cathode', label: 'Explore Copper Cathode Division', description: 'Inspect 99.99% Grade A LME copper production.' },
    ],
    externalLinks: [
      {
        organization: 'Responsible Minerals Initiative (RMI)',
        domainLabel: 'responsiblemineralsinitiative.org',
        url: 'https://www.responsiblemineralsinitiative.org/',
        context: 'Global RMAP compliance framework auditing conflict-free 3T tantalum smelters.',
      },
      {
        organization: 'ICGLR Regional Certification Mechanism',
        domainLabel: 'icglr.org',
        url: 'https://icglr.org/',
        context: 'Great Lakes statutory bag-and-tag mineral origin and export certification system.',
      },
      {
        organization: 'OECD Due Diligence Guidance (3TG)',
        domainLabel: 'oecd.org',
        url: 'https://www.oecd.org/corporate/mne/mining.htm',
        context: 'Five-step risk-based supply chain due diligence for tantalum and tin.',
      },
      {
        organization: 'Ministry of Energy & Mineral Development (MEMD)',
        domainLabel: 'memd.go.ug',
        url: 'https://memd.go.ug/',
        context: 'Ugandan statutory licensing and export permit clearance authority.',
      },
    ],
    faqs: [
      {
        question: 'How does Nutrien Refinery guarantee conflict-free Coltan traceability?',
        answer:
          'We enforce strict KYC/AML onboarding, verify licensed mine concessions, trace chain-of-custody tags under ICGLR and OECD Five-Step Guidance, and export solely to compliant downstream processors.',
      },
      {
        question: 'What Ta2O5 purity threshold is typical for commercial export parcels?',
        answer:
          'Industrial buyers typically contract concentrates between 28% and 45%+ Ta2O5. Our gravimetric and magnetic upgrading circuits concentrate raw ore to maximize payability while characterizing Nb2O5 content.',
      },
      {
        question: 'Why is radiation screening critical for Coltan shipments?',
        answer:
          'Tantalite ores naturally contain trace uranium and thorium; international maritime and air carriers legally require Class 7 exemption certificates confirming U+Th levels sit safely below transport thresholds.',
      },
      {
        question: 'Can buyers book pre-shipment composite sampling and independent lab verification?',
        answer:
          'Yes. Three-way composite splits (buyer, seller, and umpire laboratory such as Alfred H Knight or SGS protocols) are sealed at our Kampala facility prior to port dispatch.',
      },
      {
        question: 'What is the minimum commercial lot weight for Coltan processing or brokerage?',
        answer:
          'Analytical testing covers parcels from 50 kg upward, while containerized or bonded commercial export lots are typically structured from 1 to 20 metric tonnes per bill of lading.',
      },
    ],
  },
  {
    route: 'mineral-copper-cathode',
    number: '04',
    name: 'Copper Cathode (LME Grade A · 99.99%)',
    shortName: 'Copper Cathode',
    chemicalOrGrade: 'Cu ≥ 99.9935% · ASTM B115 / BS EN 1978 Grade A',
    corridorRegion: 'Kilembe Belt · Central-East African Copperbelt · Mombasa / Dar Es Salaam Ports',
    seoTitle: '99.99% LME Grade A Copper Cathodes Africa | Nutrien Refinery',
    seoDescription:
      '99.99% LME Grade A electrolytic copper cathodes from East & Central Africa, verified by OES assay and ASTM B115 / BS EN 1978 export standards.',
    seoKeywords:
      'Copper Cathode Africa, 99.99% Electrolytic Copper Plates, LME Grade A Copper Export, SX-EW Refining Uganda, Industrial Copper Supply',
    heroImage: OFFICIAL_ASSETS.copperCathodes,
    heroAlt: 'Strapped bundles of 99.99% pure Grade A electrolytic copper cathode sheets prepared for export',
    galleryImages: [
      {
        src: OFFICIAL_ASSETS.copperCathodes,
        alt: 'Export yard of strapped 99.99% electrolytic copper cathode bundles',
        caption: 'Strapped 2.5 MT–3 MT export bundles ready for containerized port dispatch.',
      },
      {
        src: OFFICIAL_ASSETS.copperCrystals,
        alt: 'High-purity dendritic electrolytic refined copper crystal structure',
        caption: 'Crystalline electrolytic copper purity grown via controlled tankhouse current.',
      },
    ],
    summaryHeadline: 'Electrolytic SX-EW Copper Refining Delivering 99.99%+ Conductive Grade A Cathodes',
    executiveOverview:
      'Supporting Africa’s clean-energy electrification and global electrical infrastructure, Nutrien Refinery’s Copper Cathode division partners with regional mines and hydrometallurgical tankhouses—applying leaching, solvent extraction, electrowinning (SX-EW), optical emission spectroscopy (OES), and export bundling to supply 99.9935%+ LME Grade A electrolytic copper cathodes.',
    sustainabilitySectionTitle: 'Clean Hydrometallurgy & African Energy Transition Infrastructure',
    sustainabilityNarrative:
      'Closed-loop SX-EW hydrometallurgical circuits minimize smelter sulfur emissions while recycling electrolyte solutions continuously. Every cathode bundle is chemically verified against strict ASTM B115 / BS EN 1978 impurity ceilings (Pb, Fe, S, Se, Bi, As) before sealed multimodal dispatch through East African seaports.',
    quoteServiceName: 'Copper Cathode (LME Grade A 99.99%) Supply',
    specs: [
      { parameter: 'Copper (Cu) Purity', specification: '≥ 99.9935% (Electrolytic Grade A)', standardOrMethod: 'LME Grade A / ASTM B115 / BS EN 1978' },
      { parameter: 'Total Impurity Ceiling', specification: '≤ 65 ppm Aggregate Trace Impurities', standardOrMethod: 'Spark OES & ICP-MS Chemical Assay' },
      { parameter: 'Oxygen & Sulfur Caps', specification: 'S ≤ 15 ppm · Pb ≤ 5 ppm · Bi ≤ 1 ppm', standardOrMethod: 'Certified Tankhouse Lot Manifest' },
      { parameter: 'Cathode Sheet Dimensions', specification: 'Approx. 914 × 914 × 12 mm Plates', standardOrMethod: 'Smooth Dense Surface Morphology' },
      { parameter: 'Export Bundle Weight', specification: '2,400 – 2,800 kg Strapped Bundles', standardOrMethod: 'Steel-Strapped · 20 MT per 20ft FCL' },
      { parameter: 'Delivery Corridors', specification: 'FOB Mombasa / Dar · CIF Asian & EU Ports', standardOrMethod: 'SGS / Alex Stewart Pre-Shipment Survey' },
    ],
    processStages: [
      { step: '01', title: 'Concentrate & Oxide Leaching', detail: 'Controlled acid leaching of copper oxide and sulfide feedstocks into pregnant leach solution.' },
      { step: '02', title: 'Solvent Extraction & Electrowinning', detail: 'Ion-selective purification followed by tankhouse electroplating onto titanium/stainless starter blanks.' },
      { step: '03', title: 'OES Impurity Assay & Grading', detail: 'Multi-point optical emission spectroscopy verifying Cu ≥ 99.9935% and sub-ppm impurity limits.' },
      { step: '04', title: 'Strapping, Weighing & Port Export', detail: 'Palletized steel strapping, weight certification, independent inspection, and maritime container dispatch.' },
    ],
    internalLinks: [
      { route: 'minerals', label: 'Compare All 4 Mineral Divisions', description: 'Explore Gold, Gemstones, Coltan & Copper.' },
      { route: 'investment-programs', label: 'Institutional Offtake Accounts', description: 'Review DTA commercial contract tiers.' },
      { route: 'contact', label: 'Request Commercial Supply Offer', description: 'Connect with our Kampala industrial desk.' },
      { route: 'mineral-coltan', label: 'Explore Coltan (3T) Division', description: 'View critical tantalum-niobium mineral supply.' },
    ],
    externalLinks: [
      {
        organization: 'London Metal Exchange (LME Copper)',
        domainLabel: 'lme.com',
        url: 'https://www.lme.com/Metals/Non-ferrous/LME-Copper',
        context: 'Global benchmark pricing and Grade A chemical purity contract specifications.',
      },
      {
        organization: 'International Copper Association (ICA)',
        domainLabel: 'internationalcopper.org',
        url: 'https://internationalcopper.org/',
        context: 'Global technical authority for responsible copper production and electrical conductivity.',
      },
      {
        organization: 'OECD Responsible Supply Chains',
        domainLabel: 'oecd.org',
        url: 'https://www.oecd.org/corporate/mne/mining.htm',
        context: 'International ESG, environmental, and traceability framework for base metal sourcing.',
      },
      {
        organization: 'Ministry of Energy & Mineral Development (MEMD)',
        domainLabel: 'memd.go.ug',
        url: 'https://memd.go.ug/',
        context: 'National mineral value-addition oversight in Uganda.',
      },
    ],
    faqs: [
      {
        question: 'What chemical grade do Nutrien Copper Cathode lots meet?',
        answer:
          'Commercial lots target LME Grade A / ASTM B115 electrolytic copper specifications with ≥ 99.9935% copper content and strict trace caps across sulfur, lead, bismuth, selenium, and iron.',
      },
      {
        question: 'How are copper cathode bundles packaged for maritime export?',
        answer:
          'Plates are stacked into uniform 2.4–2.8 metric tonne bundles bound with heavy corrosion-resistant steel strapping, serialized by heat/lot number, and loaded into 20ft FCL containers (approx. 20–25 MT each).',
      },
      {
        question: 'Do shipments support third-party inspection before dispatch?',
        answer:
          'Yes. Every export consignment can undergo pre-shipment weighing, visual morphology check, and composite chemical assay by recognized agencies such as SGS, Intertek, or Alfred H Knight.',
      },
      {
        question: 'What delivery terms (Incoterms) are offered to industrial cable and rod manufacturers?',
        answer:
          'Spot and annual offtake agreements support Ex-Works warehouse release, FOB Mombasa / Dar es Salaam, or CIF major Asian, Middle Eastern, and European discharge ports against verified banking instruments.',
      },
      {
        question: 'How does pricing link to global benchmarks?',
        answer:
          'Cathode pricing references the official London Metal Exchange (LME) Grade A Copper Cash Settlement benchmark adjusted transparently by agreed regional logistics and offtake differentials.',
      },
    ],
  },
];

export function getMineralDivisionByRoute(route: PageRoute): MineralDivisionProfile | undefined {
  return MINERAL_DIVISIONS.find((m) => m.route === route);
}
