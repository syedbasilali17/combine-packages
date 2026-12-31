import { PackagingProduct, IndustrySector, PlantCapability, QualityTest, Testimonial } from '../types';

export const COMPANY_INFO = {
  name: 'Combine Packages',
  legalName: 'Combine Packages (Pvt) Limited',
  tagline: 'Innovative Packaging Solutions for a Changing World',
  description: 'Combine Packages is a premier flexible packaging manufacturing corporation delivering high-barrier multi-layer laminates, rotogravure printing, customized pouches, and sustainable mono-material solutions to global FMCG, pharmaceutical, and industrial leaders.',
  established: 2004,
  headquarters: 'Lahore Industrial Estate, Punjab, Pakistan',
  plantAddress: 'Plot 48-52, Phase II, Sundar Industrial Estate, Lahore, Pakistan',
  karachiOffice: 'Suite 402, Executive Heights, Clifton Block 4, Karachi, Pakistan',
  phone: '+92 42 3589 7700',
  plantPhone: '+92 42 3589 7701-05',
  email: 'info@combinepackages.com',
  salesEmail: 'rfq@combinepackages.com',
  exportEmail: 'exports@combinepackages.com',
  workingHours: 'Monday - Saturday: 8:30 AM - 5:30 PM (PST)',
  plantOperations: '24/7 Continuous Manufacturing Operations',
  annualCapacity: '45,000+ Metric Tons',
  exportCountries: '14+ Countries Worldwide',
  totalWorkforce: '650+ Packaging Specialists & Engineers',
  certifications: ['ISO 9001:2015', 'BRCGS Packaging Issue 6', 'FSSC 22000', 'HACCP', 'ISO 14001:2015', 'Halal Food Packaging Standard']
};

export const PACKAGING_PRODUCTS: PackagingProduct[] = [
  {
    id: 'rotogravure-printed-films',
    name: 'Rotogravure High-Definition Printed Films',
    category: 'printed-films',
    categoryLabel: 'Printed Packaging',
    subtitle: 'Ultra-vibrant up to 10-color reverse and surface printed rewind reels',
    shortDescription: 'Engineered for high-speed automated Form-Fill-Seal (FFS) packaging lines with microscopic dot reproduction, tight register precision, and exceptional gloss or matte finishes.',
    fullDescription: 'Our rotogravure printed film solutions deliver state-of-the-art visual shelf appeal combined with consistent machinability. Utilizing European electronic engraving technology and real-time defect detection camera systems, we guarantee color consistency across millions of impressions. Ideal for confectionery, snacks, biscuits, and powdered beverages running on horizontal and vertical packaging machinery up to 600 packs/minute.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    structure: 'BOPP (18-20µ) / Matte BOPP / Met-BOPP (15-18µ)',
    barrierLevel: 'Medium',
    thicknessRange: '30 µm - 75 µm',
    printOptions: 'Up to 10 Colors Rotogravure with Registered Matt/Gloss Varnish',
    keyFeatures: [
      'High-speed FFS line compatibility (>450 packs/min)',
      'Sub-0.10mm color registration accuracy',
      'Electronic cylinder engraving for photo-realistic gradients',
      'Selective register matt/gloss lacquer effects',
      'Low Coefficient of Friction (COF) for smooth feeding',
      'Food-grade low migration inks compliant with FDA & EU standards'
    ],
    recommendedIndustries: ['Snacks & Confectionery', 'Bakery & Biscuits', 'Beverages & Tea', 'Dairy'],
    applications: [
      'Potato chips & extruded snacks wrapping',
      'Single & multi-pack biscuit flow-wraps',
      'Instant noodle pillow bags',
      'Candy and chocolate flow wraps'
    ],
    technicalSpecs: {
      wvtr: '< 4.5 g/m²/24h (38°C, 90% RH)',
      otr: '< 850 cc/m²/24h (23°C, 0% RH)',
      sealStrength: '> 14 N/15mm (130°C, 2 bar, 0.5s)',
      temperatureRange: '-10°C to 120°C',
      finishOptions: ['High Gloss', 'Silk Touch Matt', 'Registered Spot Matt', 'Metallic Sheen', 'Soft-touch'],
      certificationCompliance: ['BRCGS Packaging Materials', 'FDA 21 CFR 177.1520', 'EU 10/2011 Food Contact']
    },
    layers: [
      { layerNumber: 1, material: 'Reverse Printed BOPP / PET (12-20µ)', purpose: 'Print carrier, puncture resistance & external gloss', color: '#1e3a8a' },
      { layerNumber: 2, material: 'Solventless Polyurethane Adhesive (1.5-2.0 gsm)', purpose: 'Optically clear bond with zero solvent residue', color: '#60a5fa' },
      { layerNumber: 3, material: 'Met-BOPP / Cast PP (18-25µ)', purpose: 'Moisture barrier, light reflection & heat seal layer', color: '#94a3b8' }
    ]
  },
  {
    id: 'high-barrier-foil-laminates',
    name: 'Triplex & Quadruplex High-Barrier Foil Laminates',
    category: 'barrier-laminates',
    categoryLabel: 'High-Barrier Laminates',
    subtitle: 'Hermetic barrier protection with pure Aluminum foil core for extended shelf life',
    shortDescription: 'Multi-layer composite laminates offering absolute zero light transmission and near-zero oxygen and moisture permeability for ultra-sensitive products.',
    fullDescription: 'Designed for products requiring maximum protection against oxidation, moisture degradation, and UV light. Combining biaxially oriented films, high-purity soft-tempered aluminum foil, and specially formulated polyethylene sealant layers, this material provides up to 24 months of shelf life for milk powders, pharmaceuticals, premium coffee, and agrochemicals.',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80',
    structure: 'PET (12µ) / Adhesive / ALU (7-9µ) / Adhesive / LLDPE (50-80µ)',
    barrierLevel: 'Ultra High Barrier',
    thicknessRange: '70 µm - 180 µm',
    printOptions: 'Up to 10 Colors with Metallic & Opaque Contrast',
    keyFeatures: [
      'Near-zero WVTR and OTR barrier metrics',
      'Total light and UV blockage preventing rancidity',
      'Hermetic seal integrity through nitrogen flush & vacuum packaging',
      'High burst pressure resistance during transportation and drop impact',
      'Pinhole-free certified aluminum lamination',
      'Hot tack sealant for rapid vertical pouch forming'
    ],
    recommendedIndustries: ['Dairy & Milk Powder', 'Pharmaceuticals', 'Coffee & Tea', 'Agrochemicals'],
    applications: [
      'Infant formula & full cream milk powder sachets',
      'Vacuum-sealed whole bean and ground coffee bags',
      'Pharmaceutical ORS and antibiotic powder sachets',
      'Crop protection pesticide formulations & veterinary feeds'
    ],
    technicalSpecs: {
      wvtr: '< 0.05 g/m²/24h (38°C, 90% RH)',
      otr: '< 0.05 cc/m²/24h (23°C, 0% RH)',
      sealStrength: '> 35 N/15mm (160°C, 3 bar, 1.0s)',
      temperatureRange: '-25°C to 135°C (Retort grade available)',
      finishOptions: ['High Gloss Mirror Foil', 'Subdued Satin Finish', 'Kraft Paper Lamination'],
      certificationCompliance: ['FSSC 22000', 'ISO 9001:2015', 'US Pharmacopeia Class VI Compliant']
    },
    layers: [
      { layerNumber: 1, material: 'Polyester Film (PET 12µ)', purpose: 'Mechanical strength, dimensional stability & reverse printing', color: '#1e40af' },
      { layerNumber: 2, material: 'Solventless Laminating Adhesive', purpose: 'Permanent bonding and chemical resistance', color: '#93c5fd' },
      { layerNumber: 3, material: 'Aluminum Foil (ALU 7-9µ)', purpose: 'Total oxygen, moisture, aroma and light barrier', color: '#cbd5e1' },
      { layerNumber: 4, material: 'Specialty Tie-Layer & LLDPE Sealant (50-80µ)', purpose: 'Low temp hermetic sealing and drop impact absorption', color: '#3b82f6' }
    ]
  },
  {
    id: 'standup-spouted-pouches',
    name: 'Stand-Up Doyen & Spouted Barrier Pouches',
    category: 'pouches',
    categoryLabel: 'Pre-Formed Pouches',
    subtitle: 'Self-standing retail presentation with resealable zippers and ergonomic spouts',
    shortDescription: 'Custom pre-formed pouches engineered for retail shelf prominence, consumer convenience, and leak-proof containment for liquids, powders, and solids.',
    fullDescription: 'Our pre-formed pouch conversion division manufactures premium stand-up pouches (Doypack), side-gusseted bags, flat-bottom box pouches, and corner/top-spouted pouches. Equipped with automated ultrasonic zipper insertion, tamper-evident tear notches, euro-slots, and ergonomic spouts from 8mm to 22mm diameter.',
    image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=1200&q=80',
    structure: 'PET / NYLON (BOPA) / EVOH / PE or PET / ALU / PE',
    barrierLevel: 'High Barrier',
    thicknessRange: '90 µm - 200 µm',
    printOptions: 'Full bleed 10-Color Rotogravure with 360-degree graphics',
    keyFeatures: [
      'Stable upright bottom gusset for optimal retail shelf visibility',
      'Ultrasonically welded press-to-close or slider zippers',
      'Precision welded leak-proof HDPE spouts for liquid dispensing',
      'High drop-impact and flex-crack resistance (BOPA reinforced)',
      'Laser scoring for effortless, straight-line tear opening',
      'Available in transparent barrier windows or opaque metallized'
    ],
    recommendedIndustries: ['Beverages & Juices', 'Personal Care & Shampoos', 'Liquid Detergents', 'Pet Food', 'Condiments & Sauces'],
    applications: [
      'Liquid detergent and fabric softener refill packs',
      'Mayonnaise, tomato ketchup, and edible oil spouted pouches',
      'Shampoo, body wash, and lotion consumer packs',
      'Premium pet food kibbles with heavy-duty resealable zipper'
    ],
    technicalSpecs: {
      wvtr: '< 0.5 g/m²/24h (38°C, 90% RH)',
      otr: '< 1.2 cc/m²/24h (23°C, 0% RH)',
      sealStrength: '> 40 N/15mm (Pouch seam burst test > 120 kPa)',
      temperatureRange: '-20°C to 105°C (Hot-fill suitable)',
      finishOptions: ['Full Gloss', 'Dual Matt/Gloss Contrast', 'Velvet Soft-Touch', 'Clear Window'],
      certificationCompliance: ['BRCGS Issue 6 Grade AA', 'ISO 22000', 'UN Certified for Transport']
    },
    layers: [
      { layerNumber: 1, material: 'Outer PET or Matte BOPP (12µ)', purpose: 'Print protection and structural stiffness', color: '#1e3a8a' },
      { layerNumber: 2, material: 'Biaxially Oriented Polyamide - BOPA Nylon (15µ)', purpose: 'Puncture proofing and flex-crack durability', color: '#38bdf8' },
      { layerNumber: 3, material: 'Met-PET or EVOH Co-ex Film (15-20µ)', purpose: 'Aroma containment and gas barrier', color: '#94a3b8' },
      { layerNumber: 4, material: 'Co-extruded LLDPE Sealant (70-120µ)', purpose: 'Leak-proof welding & liquid chemical resistance', color: '#2563eb' }
    ]
  },
  {
    id: 'sachets-and-stick-packs',
    name: 'Single-Serve Sachets & Multi-Lane Stick Packs',
    category: 'sachets',
    categoryLabel: 'Sachets & Stick Packs',
    subtitle: 'High-speed multi-lane packaging web for unit-dose foods, cosmetics, and pharmaceuticals',
    shortDescription: 'Engineered web reels with precise width slit tolerances and rapid seal initiation for multi-track packaging machines operating up to 1,200 sachets/min.',
    fullDescription: 'Single-serve packaging requires flawless web tracking, zero edge curling, and rapid hot tack sealing under high line speeds. Combine Packages supplies high-yield laminate reels tested for multi-lane stick pack and 4-side seal sachet machines for products ranging from instant coffee to pharmaceutical syrups and shampoo samples.',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80',
    structure: 'Paper / PE / ALU / PE or PET / Met-PET / PE',
    barrierLevel: 'High Barrier',
    thicknessRange: '45 µm - 90 µm',
    printOptions: 'High Definition Rotogravure with micro-text readability',
    keyFeatures: [
      'Optimized for 8 to 16 lane high-speed packing machinery',
      'Controlled Coefficient of Friction prevents web jamming',
      'Direct easy-tear laser score or directional tear polymers',
      'Static-free surface treatment prevents powder cling during filling',
      'Micro-slit precision width tolerance ± 0.5 mm',
      'Paper-look natural finish or brilliant mirror finish'
    ],
    recommendedIndustries: ['Pharmaceuticals', 'Personal Care Samples', 'Instant Coffee & Sugar', 'Nutraceuticals'],
    applications: [
      '3-in-1 Instant coffee and drink mix stick packs',
      'Shampoo, conditioner, and skincare single-use sample sachets',
      'Electrolyte rehydration powders and vitamin stick packs',
      'Hotel amenities and condiment portion packs'
    ],
    technicalSpecs: {
      wvtr: '< 0.1 g/m²/24h',
      otr: '< 0.2 cc/m²/24h',
      sealStrength: '> 22 N/15mm (Seal initiation from 95°C)',
      temperatureRange: '-10°C to 110°C',
      finishOptions: ['Glazed Kraft Paper', 'Metallic Gloss', 'Matte Lacquered'],
      certificationCompliance: ['FSSC 22000', 'ISO 9001:2015', 'FDA Title 21']
    },
    layers: [
      { layerNumber: 1, material: 'Bleached Kraft Paper / PET (35-40 gsm)', purpose: 'Tactile feel & premium high-definition print ground', color: '#475569' },
      { layerNumber: 2, material: 'Extruded Polyethylene / Adhesive', purpose: 'Inter-layer tie and pinhole prevention', color: '#93c5fd' },
      { layerNumber: 3, material: 'Aluminum Foil Barrier (7µ)', purpose: 'Absolute barrier against light and ambient humidity', color: '#cbd5e1' },
      { layerNumber: 4, material: 'Low-SIT (Seal Initiation Temp) Polymer', purpose: 'Rapid airtight seal under split-second heat dwell', color: '#2563eb' }
    ]
  },
  {
    id: 'sustainable-mono-material-packaging',
    name: 'Eco-Forward Mono-Material & Recyclable Solutions',
    category: 'sustainable',
    categoryLabel: 'Sustainable Packaging',
    subtitle: 'Fully recyclable All-PE and All-PP structures ready for circular recycling streams',
    shortDescription: 'Next-generation recycle-ready mono-polymer laminates engineered with high-barrier vacuum coatings that replace unrecyclable multi-material composites.',
    fullDescription: 'To meet urgent global sustainability directives and Extended Producer Responsibility (EPR) mandates, Combine Packages has developed Recycle-Ready Mono-Material flexible packaging. By combining MDO-PE (Machine Direction Oriented PE) or BO-PP with specialized barrier coatings and low-density sealant webs, these structures achieve Code 4 (LDPE) or Code 5 (PP) recyclability without sacrificing barrier properties.',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    structure: 'MDO-PE (Barrier Coated) / Solventless Adhesive / High-Purity LDPE',
    barrierLevel: 'High Barrier',
    thicknessRange: '50 µm - 140 µm',
    printOptions: 'Water-based or low-solvent HD Rotogravure and Flexo',
    keyFeatures: [
      '100% Mono-Polymer structure compatible with existing PE/PP recycling streams',
      'Replaces conventional PET/ALU/PE triple-layer structures',
      'Advanced AlOx or SiOx clear barrier coating provides oxygen & moisture resistance',
      'Lightweighting (downgauged) reducing virgin plastic usage by up to 28%',
      'Available with up to 30% certified Post-Consumer Recycled (PCR) content',
      'Compliant with Ellen MacArthur Foundation circular economy guidelines'
    ],
    recommendedIndustries: ['Sustainable FMCG Brands', 'Dry Foods & Cereals', 'Home Care', 'Confectionery'],
    applications: [
      'Recyclable cereal and pasta pillow pouches',
      'Recycle-ready stand-up pouches for nuts and dried fruits',
      'Sustainable dishwashing tablets and powder packaging',
      'Eco-friendly pet food bags'
    ],
    technicalSpecs: {
      wvtr: '< 1.0 g/m²/24h (38°C, 90% RH)',
      otr: '< 1.5 cc/m²/24h (23°C, 0% RH)',
      sealStrength: '> 25 N/15mm (Wide operating seal window)',
      temperatureRange: '-20°C to 95°C',
      finishOptions: ['Natural Clear', 'Matte Recycle Look', 'High Gloss Pure White'],
      certificationCompliance: ['CEFLEX Recyclability Guidelines', 'APR Design for Recyclability', 'ISO 14001:2015']
    },
    layers: [
      { layerNumber: 1, material: 'MDO-PE Film with AlOx High-Barrier Coating (20-25µ)', purpose: 'Print carrier, heat resistance & clear oxygen barrier', color: '#059669' },
      { layerNumber: 2, material: 'Recyclable Solventless Polyurethane Adhesive', purpose: 'Mono-stream compliant adhesive bond', color: '#34d399' },
      { layerNumber: 3, material: 'Specialized High-Toughness LDPE Sealant (50-80µ)', purpose: 'Hermetic seal and drop impact strength', color: '#10b981' }
    ]
  },
  {
    id: 'heavy-duty-industrial-ffs-films',
    name: 'Heavy-Duty Industrial FFS & Laminated Rolls',
    category: 'industrial',
    categoryLabel: 'Industrial Packaging',
    subtitle: 'Rugged tubular and flat FFS films engineered for 10kg to 50kg bulk packaging',
    shortDescription: 'Tear-resistant, high-impact multi-layer co-extruded films designed for automated Form-Fill-Seal packing of petrochemicals, fertilizers, chemicals, and building materials.',
    fullDescription: 'Engineered to withstand rigorous shipping, outdoor UV exposure, and rough logistic handling. Our heavy-duty industrial films feature heavy gauge co-extruded polyethylene with anti-skid embossing, micro-perforation de-aeration systems, and UV stabilization for up to 12 months outdoor storage.',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    structure: '3-Layer / 5-Layer Heavy Duty Co-ex PE (with UV Masterbatch & Metallocene)',
    barrierLevel: 'Medium',
    thicknessRange: '100 µm - 220 µm',
    printOptions: 'High-durability flexo printing up to 6 colors with UV resistant inks',
    keyFeatures: [
      'Gusseted tubular reels for automated high-capacity FFS lines',
      'Diamond or ribbed anti-skid surface for pallet stability up to 3 tiers',
      'Advanced labyrinth micro-perforation for dust-free air venting',
      'UV stabilization protecting contents from sunlight degradation',
      'Exceptional dart drop impact strength (> 750 grams)',
      'High hot-tack sealing through dusty filling environments'
    ],
    recommendedIndustries: ['Fertilizers & Agriculture', 'Petrochemical Polymers', 'Cement & Minerals', 'Chemicals'],
    applications: [
      '25kg - 50kg Plastic polymer resin pellets FFS bags',
      'Granular fertilizer and pesticide chemical packaging',
      'Tile adhesives, grouts, and cementitious mixes',
      'Bulk animal feed and poultry supplements'
    ],
    technicalSpecs: {
      wvtr: '< 2.0 g/m²/24h',
      otr: 'Standard Industrial Barrier',
      sealStrength: '> 55 N/15mm (Cold & hot seal drop tested)',
      temperatureRange: '-30°C to 80°C',
      finishOptions: ['Embossed Anti-Slip', 'Gloss Clear', 'Co-ex Opaque White/Black'],
      certificationCompliance: ['ISO 9001:2015', 'UN Dangerous Goods Packing Standard (selected grades)']
    },
    layers: [
      { layerNumber: 1, material: 'UV-Stabilized Anti-Slip Outer PE Skin', purpose: 'Pallet grip, friction & outdoor weather resistance', color: '#1e293b' },
      { layerNumber: 2, material: 'Metallocene Reinforced Core Layer', purpose: 'High dart drop and puncture prevention', color: '#475569' },
      { layerNumber: 3, material: 'Contaminant-Tolerant Sealant Inner Layer', purpose: 'Airtight seal even when coated with product dust', color: '#0284c7' }
    ]
  },
  {
    id: 'thermoforming-vacuum-films',
    name: 'Multi-Layer Barrier Thermoforming & Top Web Films',
    category: 'flexible-packaging',
    categoryLabel: 'Flexible Packaging',
    subtitle: 'Deep-draw forming and high-barrier non-forming top webs for meat, cheese & medical devices',
    shortDescription: 'Co-extruded 7-layer and 9-layer PA/EVOH/PE structures offering superior puncture resistance, deep drawability, and modified atmosphere packaging (MAP) compatibility.',
    fullDescription: 'Engineered for vacuum packaging and gas flush (MAP) packaging of perishable foods and sterilized medical devices. These films ensure extended freshness, prevent bone puncture, and provide optical clarity that highlights product quality on refrigerated retail shelves.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    structure: 'PA / Tie / EVOH / Tie / PE (7 to 9 Co-ex Layers)',
    barrierLevel: 'Ultra High Barrier',
    thicknessRange: '60 µm - 250 µm',
    printOptions: 'High Definition Top Web Surface/Reverse Printing',
    keyFeatures: [
      'Uniform wall thickness distribution during deep-draw thermoforming',
      'Exceptional optical clarity and anti-fog internal coating',
      'EVOH core providing ultra-low oxygen transmission for MAP',
      'Peelable or lock-seal options for consumer convenience',
      'Superior puncture resistance against sharp bone fragments',
      'Suitable for pasteurization and freezing down to -40°C'
    ],
    recommendedIndustries: ['Fresh & Processed Meat', 'Cheese & Dairy', 'Seafood', 'Sterilized Medical Devices'],
    applications: [
      'Vacuum packed fresh beef, poultry, and sausages',
      'Portioned cheddar and mozzarella cheese blocks',
      'Smoked salmon and frozen seafood fillets',
      'Surgical disposable instruments and catheter trays'
    ],
    technicalSpecs: {
      wvtr: '< 1.5 g/m²/24h',
      otr: '< 0.8 cc/m²/24h',
      sealStrength: '> 30 N/15mm (Hermetic peelable/lock seal)',
      temperatureRange: '-40°C to 100°C',
      finishOptions: ['Crystal Ultra-Clear', 'Anti-Fog Treated', 'Tinted Gold/Black'],
      certificationCompliance: ['BRCGS Packaging Materials', 'FDA 21 CFR', 'ISO 13485 Compatible']
    },
    layers: [
      { layerNumber: 1, material: 'Polyamide (Nylon) Outer Surface', purpose: 'Formability, scratch resistance & thermal stability', color: '#0369a1' },
      { layerNumber: 2, material: 'EVOH Ultra-Barrier Core Layer', purpose: 'Oxygen blockade maintaining MAP gas mixture', color: '#38bdf8' },
      { layerNumber: 3, material: 'Modified Polyethylene Easy-Peel or Lock Seal', purpose: 'Clean peeling or permanent weld to bottom tray', color: '#0284c7' }
    ]
  },
  {
    id: 'shrink-sleeves-and-labels',
    name: 'High-Shrink PVC & PETG Full Body Sleeves',
    category: 'printed-films',
    categoryLabel: 'Printed Packaging',
    subtitle: '360-degree dynamic branding with contour-conforming shrink technology',
    shortDescription: 'Premium printed shrink sleeves delivering maximum branding real estate on complex shaped glass, plastic, and metal bottles and containers.',
    fullDescription: 'Providing complete 360-degree coverage for beverage bottles, cosmetics, and household chemicals. Combine Packages prints on high-shrink PETG and PVC substrates up to 75% TD shrinkage, incorporating tamper-evident perforated necks, metallic cold foil, and UV light barrier coatings.',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=1200&q=80',
    structure: 'PETG / PVC Shrink Film (40-50µ)',
    barrierLevel: 'Standard',
    thicknessRange: '35 µm - 50 µm',
    printOptions: '10-Color Rotogravure with Reverse Print & Opacifying White',
    keyFeatures: [
      'High transverse shrink ratio (up to 78%) conforming to curves',
      'Tamper-evident T-perforations and vertical tear lines',
      'UV blocking ink formulations to protect light-sensitive liquids',
      'Static-free seaming with high solvent seam integrity',
      'Matte, gloss, and metallic accent combinations',
      'Supplied in pre-cut single sleeves or continuous automated reels'
    ],
    recommendedIndustries: ['Beverages & Carbonated Soft Drinks', 'Dairy & Flavored Milk', 'Personal Care', 'Home Care'],
    applications: [
      'Yogurt drink and energy beverage bottles',
      'Household cleaner trigger spray containers',
      'Nutritional sports supplements jars',
      'Cosmetic aerosol cans and pump bottles'
    ],
    technicalSpecs: {
      wvtr: 'Standard Sleeve Grade',
      otr: 'Standard Sleeve Grade',
      sealStrength: 'Solvent welded seam > 18 N/15mm',
      temperatureRange: 'Shrink activation from 70°C to 140°C',
      finishOptions: ['High Gloss', 'Matte Velvet', 'Cast & Cure Holographic'],
      certificationCompliance: ['ISO 9001:2015', 'FDA Indirect Food Contact']
    },
    layers: [
      { layerNumber: 1, material: 'PETG High-Shrink Substrate (45µ)', purpose: 'Transverse orientation shrinking up to 78% uniformly', color: '#1e3a8a' },
      { layerNumber: 2, material: 'Reverse Printed Gravure Inks (10 Colors)', purpose: 'Scratch-proof internal vibrant branding', color: '#3b82f6' },
      { layerNumber: 3, material: 'Light Barrier Protective White Backing Layer', purpose: 'Full opacity and light barrier on clear containers', color: '#94a3b8' }
    ]
  }
];

export const INDUSTRIES_SERVED: IndustrySector[] = [
  {
    id: 'food-and-beverage',
    name: 'Food & Beverage',
    tagline: 'Preserving freshness, aroma, and taste across millions of pantries worldwide.',
    description: 'We engineer food-grade flexible packaging solutions compliant with the strictest international hygiene standards (BRCGS Grade AA, FSSC 22000). Our multi-layer barrier laminates prevent oxidation, moisture absorption, and microbial contamination for snacks, dairy, frozen foods, and dry groceries.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Utensils',
    challenges: [
      'Preventing fat oxidation & staling in oil-fried snacks',
      'Moisture migration causing sogginess in biscuits and crackers',
      'Flavor and aroma loss in ground coffee and specialty spices',
      'Maintaining seal integrity in high-speed vertical packing lines'
    ],
    solutions: [
      'High-barrier metallized BOPP/PET triplex structures',
      'Modified Atmosphere Packaging (MAP) high-EVOH barrier films',
      'Low Seal Initiation Temperature (SIT) polymers for 400+ bpm packing speeds',
      'Certified FDA & EU low-migration ink systems'
    ],
    recommendedStructures: [
      { application: 'Potato Chips & Snacks', structure: 'BOPP 20µ / Met-BOPP 18µ', benefit: 'Crispness retention & oil barrier' },
      { application: 'Milk Powder & Baby Food', structure: 'PET 12µ / ALU 7µ / PE 70µ', benefit: 'Zero OTR & WVTR for 24-month shelf life' },
      { application: 'Coffee & Tea', structure: 'Matte PET / Met-PET / PE (with Degassing Valve)', benefit: 'Aroma lock and degassing pressure management' }
    ],
    keyStats: [
      { label: 'Annual Food Film Output', value: '25,000+ MT' },
      { label: 'Shelf Life Extension', value: 'Up to 300%' },
      { label: 'Hygiene Rating', value: 'BRCGS AA' }
    ]
  },
  {
    id: 'pharmaceutical-and-healthcare',
    name: 'Pharmaceutical & Healthcare',
    tagline: 'Ultra-pure, hermetic barrier packaging protecting life-saving medications.',
    description: 'Manufactured in our positive-pressure cleanroom converting facility. Our pharmaceutical foil laminates, strip packaging, and sachet reels meet stringent pharmacopeial standards and offer foolproof protection against moisture vapor, light exposure, and oxygen degradation.',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Pill',
    challenges: [
      'Ultra-hygienic zero-bioburden manufacturing environment',
      'Zero pinhole tolerance in aluminum barrier foil laminates',
      'Consistent peelability and child-resistant yet senior-friendly features',
      'Strict batch traceability and zero solvent retention'
    ],
    solutions: [
      'Cleanroom converted multi-layer foil laminates',
      'Gas Chromatography certified zero-residual solvent validation (< 5 mg/m²)',
      'High puncture-resistant medical grade paper/foil/PE structures',
      'Gamma, ETO, and autoclave sterilization compatible formulations'
    ],
    recommendedStructures: [
      { application: 'ORS & Effervescent Sachets', structure: 'Paper 40g / PE 15g / ALU 7µ / PE 25g', benefit: 'Moisture barrier protecting hygroscopic powders' },
      { application: 'Sterile Swabs & Medical Devices', structure: 'Medical Kraft Paper / Peelable PE', benefit: 'Clean peel without fiber tear during surgery' },
      { application: 'Diagnostic Strip Foil', structure: 'PET 12µ / ALU 9µ / EAA / LLDPE 50µ', benefit: 'Pinhole-free hermetic desiccant compatibility' }
    ],
    keyStats: [
      { label: 'Cleanroom Standard', value: 'Class 100K' },
      { label: 'Pinhole Verification', value: '100% Optic Scan' },
      { label: 'Compliance', value: 'US Pharmacopeia' }
    ]
  },
  {
    id: 'personal-care-and-cosmetics',
    name: 'Personal Care & Cosmetics',
    tagline: 'High-aesthetic tactile packaging with superior chemical resistance.',
    description: 'Personal care products contain surfactants, essential oils, and fragrances that can delaminate standard packaging. We formulate chemically inert barrier films and deliver luxurious visual finishes like spot-matte, velvet touch, and holographic effects.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Sparkles',
    challenges: [
      'Aggressive active ingredients attacking ink and adhesive bonds',
      'Sachet bursting and leaking during transit',
      'Demanding cosmetic brand aesthetics requiring photographic reproduction',
      'Consumer demand for eco-friendly refill pouches'
    ],
    solutions: [
      'Specialized co-polymer sealant films resistant to surfactant stress cracking',
      'High-impact BOPA (Nylon) laminated stand-up pouches with dispensing spouts',
      '10-color HD rotogravure printing with registered matte varnish',
      'Mono-material recyclable PE refill pouches saving 75% plastic vs rigid bottles'
    ],
    recommendedStructures: [
      { application: 'Shampoo & Conditioner Sachets', structure: 'PET 12µ / Met-PET 12µ / Co-ex PE 50µ', benefit: 'Aggressive surfactant resistance & metallic sheen' },
      { application: 'Liquid Soap Refill Pouches', structure: 'PET 12µ / BOPA 15µ / LLDPE 90µ (with Spout)', benefit: 'Drop-impact durability & leak-proof spout weld' },
      { application: 'Sheet Face Masks', structure: 'Matte PET 12µ / ALU 7µ / LLDPE 60µ', benefit: 'Preserves essence liquid formulation without evaporation' }
    ],
    keyStats: [
      { label: 'Spouted Pouch Capacity', value: '35M+ Pouches/Yr' },
      { label: 'Surfactant Resistance', value: 'ISO Chemical Grade' },
      { label: 'Refill Plastic Reduction', value: '-75% vs Bottles' }
    ]
  },
  {
    id: 'home-care-and-detergents',
    name: 'Home Care & Detergents',
    tagline: 'Heavy-duty puncture-resistant solutions for concentrated household chemicals.',
    description: 'We deliver ultra-tough flexible packaging for powdered laundry detergents, liquid pods, floor cleaners, and dishwashing tablets. Designed for maximum drop test survival, chemical containment, and vibrant brand presence on retail shelves.',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Home',
    challenges: [
      'Strong alkaline detergent powders degrading laminate bonds',
      'Moisture vapor clumping dry detergent powders',
      'Weight capacity handling from 500g up to 10kg bags with ergonomic handles',
      'Sharp corners of compressed detergent tablets puncturing films'
    ],
    solutions: [
      'Engineered Metallocene LLDPE sealant blends for high seal strength (> 45 N)',
      'Multi-layer co-extrusion with optical brighteners and chemical barrier tie-layers',
      'Integrated punch-handles, side gussets, and heavy-duty press zippers',
      'Anti-static additive packages preventing powder cling during high-speed filling'
    ],
    recommendedStructures: [
      { application: 'Washing Powder Bags (1kg - 5kg)', structure: 'BOPP 20µ / Co-ex White PE 60-110µ', benefit: 'High tensile strength & drop survivability' },
      { application: 'Dishwasher Pods Pouch', structure: 'PET 12µ / Met-PET 12µ / PE 80µ (with Child-Resistant Zipper)', benefit: 'Moisture lock prevents PVA pod dissolution' },
      { application: 'Bleach & Liquid Cleaner Refills', structure: 'BOPA Nylon 15µ / LLDPE 120µ', benefit: 'Corrosion proofing and environmental stress crack resistance' }
    ],
    keyStats: [
      { label: 'Drop Test Standard', value: '2.5m Free Fall' },
      { label: 'Burst Pressure', value: '> 150 kPa' },
      { label: 'Packaging Speed', value: '180 Bags/Min' }
    ]
  },
  {
    id: 'agriculture-and-chemicals',
    name: 'Agriculture & Crop Science',
    tagline: 'Hazard-safe packaging for agrochemicals, seeds, pesticides, and fertilizers.',
    description: 'Agricultural packaging demands the highest level of structural integrity to prevent hazardous leakage, protect high-value hybrid seeds from moisture loss, and withstand prolonged outdoor solar exposure in tropical climates.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Wheat',
    challenges: [
      'Solvent-based liquid EC pesticides reacting with polymer seals',
      'UV solar degradation causing film embrittlement during outdoor storage',
      'Moisture protection for hybrid crop seeds to maintain germination rates',
      'Anti-counterfeiting requirements to protect farmers from fake inputs'
    ],
    solutions: [
      'Fluorinated or EVOH co-extruded barrier layers resisting aromatic solvents',
      'UV Masterbatch stabilization ensuring 12-month outdoor durability',
      'Triplex aluminum foil seed pouches with germination preservation guarantee',
      'Holographic micro-embossing and security QR codes integrated in print'
    ],
    recommendedStructures: [
      { application: 'Liquid Pesticide Sachets & Pouches', structure: 'PET 12µ / ALU 9µ / Specialty Copolymer 70µ', benefit: 'Chemical barrier preventing active ingredient permeation' },
      { application: 'Certified Seed Pouches', structure: 'Paper / ALU / PE or PET / ALU / PE', benefit: 'Guarantees 95%+ seed germination rate across 2 planting seasons' },
      { application: 'Bulk Granular Fertilizer FFS', structure: '5-Layer Heavy Duty Co-ex PE (140-180µ)', benefit: 'Dust-free de-aeration & 3-tier pallet stacking rigidity' }
    ],
    keyStats: [
      { label: 'Outdoor UV Resistance', value: '12 Months+' },
      { label: 'Chemical Barrier Index', value: 'Grade 1' },
      { label: 'Seed Germination Retain', value: '98.5%' }
    ]
  },
  {
    id: 'industrial-and-petrochemicals',
    name: 'Industrial & Petrochemicals',
    tagline: 'Heavy-gauge continuous FFS films and bulk packaging solutions.',
    description: 'Providing automated high-speed Form-Fill-Seal (FFS) tubular films and heavy-duty sacks for petrochemical resin manufacturers, masterbatch producers, mineral extractors, and construction material suppliers.',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Factory',
    challenges: [
      'Severe logistics handling and trans-continental container shipping stresses',
      'Pallet slippage during forklift transport and warehousing',
      'Air entrapment during automated high-speed powder bagging',
      'High temperature filling of petrochemical resins directly from extrusion'
    ],
    solutions: [
      'Heavy-duty tubular gusseted FFS reels with metallocene core polymers',
      'Specialized diamond-embossed anti-skid surface patterns',
      'Patented micro-venting labyrinth channels that exhaust air without leaking dust',
      'High Vicat softening point polymers supporting hot resin bagging at 85°C'
    ],
    recommendedStructures: [
      { application: 'Polymer Resin Pellets (25kg)', structure: '3-Layer Co-ex Heavy Duty PE (120-150µ)', benefit: 'High tensile yield and zero stretch under static load' },
      { application: 'Construction Mortar & Tile Grout', structure: 'Co-ex PE with Micro-Perforation (140µ)', benefit: 'Immediate air escape during vertical fall packing' },
      { application: 'Grease & Lubricant Pouches', structure: 'PET 12µ / BOPA 15µ / Heavy LLDPE 100µ', benefit: 'Total hydrocarbon oil containment without softening' }
    ],
    keyStats: [
      { label: 'Tensile Strength', value: '> 35 MPa' },
      { label: 'Pallet Friction Angle', value: '38° Stability' },
      { label: 'Automated Line Speed', value: '2,000 Bags/Hour' }
    ]
  }
];

export const PLANT_CAPABILITIES: PlantCapability[] = [
  {
    id: 'rotogravure-printing',
    title: 'High-Precision Rotogravure Printing',
    subtitle: 'European electronic line shaft presses operating up to 400 meters/minute',
    description: 'Our high-speed 9-color and 10-color Rotogravure printing presses feature advanced automatic viscosity controllers, register error compensation systems, and 100% online defect video inspection. We achieve flawless tonal gradients and color accuracy across millions of meters.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    metrics: '400 m/min | Up to 10 Colors | Sub-0.10mm Register',
    equipment: ['10-Color Electronic Line Shaft (ELS) Press', '9-Color High-Speed Rotogravure Press', 'Automatic Viscosity Control System', 'BST 100% Video Print Inspection'],
    standards: ['DIN EN ISO 12647-5 Printing Standard', 'FDA / EU Food Contact Inks', 'Zero Toluene / MEK Free Formulations']
  },
  {
    id: 'solventless-lamination',
    title: 'Solventless & Solvent-Based Lamination',
    subtitle: 'Duplex and Triplex high-speed bonding with zero solvent retention',
    description: 'State-of-the-art lamination units capable of bonding diverse substrates including BOPP, PET, Aluminum Foil, BOPA Nylon, Paper, and Polyethylene. Our solventless technology delivers crystal optical clarity, immediate curing cycles, and guarantees zero VOC odor in food packaging.',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80',
    metrics: '450 m/min | Duplex & Triplex in Single Pass | Zero VOC Odor',
    equipment: ['High-Speed Solventless Laminators (1350mm width)', 'Multi-Purpose Combi Laminator', 'Corona Surface Treater (up to 56 dynes/cm)', 'Automatic Tension Control Zones'],
    standards: ['ISO 9001:2015 Bond Strength Standards', 'Residual Solvent Testing < 2 mg/m²', 'Interlayer Peel Adhesion > 3.5 N/15mm']
  },
  {
    id: 'film-extrusion',
    title: 'Multi-Layer Blown Film Extrusion',
    subtitle: '3-Layer and 5-Layer co-extrusion with internal bubble cooling',
    description: 'Equipped with gravimetric dosing systems and automatic profile gauge control, our extrusion lines manufacture specialized polyethylene films with custom barrier, seal initiation, and mechanical properties using virgin Metallocene and high-performance polymers.',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    metrics: '3 & 5 Layer Co-Ex | 1800mm Layflat Width | ± 2% Gauge Precision',
    equipment: ['5-Layer Barrier Blown Film Line with IBC', '3-Layer Heavy-Duty Industrial Extruder', 'Continuous Thickness Radiometric Sensor', 'Oscillating Haul-off Unit'],
    standards: ['Dart Impact ASTM D1709 Compliant', 'COF ASTM D1894 Calibrated', '100% Virgin Food-Grade Polymers']
  },
  {
    id: 'slitting-and-rewinding',
    title: 'High-Precision Slitting & Converting',
    subtitle: 'Laser-guided slitting delivering perfectly wound reels for high-speed FFS',
    description: 'Equipped with dual differential rewind shafts, automated knife positioning, and edge oscillation, our slitter rewinders ensure burr-free edges, uniform roll tension, and consistent reel geometry essential for trouble-free performance on customer filling lines.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    metrics: '600 m/min | Width Range 40mm - 1400mm | ± 0.25mm Slit Accuracy',
    equipment: ['High-Speed Dual Differential Slitters', 'Laser Core Positioning Systems', 'Automatic Tension Taper Control', 'Static Eliminator Bars'],
    standards: ['ASTM D882 Tensile Consistency', 'Zero Telescoping Guarantee', 'Clean Splice Ultrasonic Detection']
  },
  {
    id: 'pouch-making',
    title: 'Pre-Formed Pouch Conversion Division',
    subtitle: 'Automated high-capacity conversion of Stand-up, Spouted, and Zipper Pouches',
    description: 'Our dedicated pouch converting facility houses high-speed automated pouch making machines capable of producing 3-side seal, center seal, side-gusseted, stand-up doypack, and spout-welded formats with ultrasonic sealing and laser scoring technology.',
    image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=1200&q=80',
    metrics: '120 Million Pouches / Year | 8 Conversion Lines | Spout 8mm - 22mm',
    equipment: ['High-Speed Stand-Up Zipper Pouch Machines', 'Automatic Corner & Center Spout Welder', 'Laser Scoring & Easy-Tear Station', 'Rotary Die Punching & Handle Units'],
    standards: ['100% Pouch Leak Pressure Testing', 'Tensile Seal Strength ASTM F88', 'ISO 22000 Food Hygiene Protocols']
  },
  {
    id: 'cylinder-prepress',
    title: 'In-House Pre-Press & Cylinder Engraving',
    subtitle: 'End-to-end color management and high-resolution electronic engraving',
    description: 'Our complete digital pre-press suite features GMG color-proof profiling, direct laser cylinder engraving, and chrome plating baths. This vertical integration reduces cylinder turnaround time from weeks to days while ensuring unmatched graphic fidelity.',
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
    metrics: '5,000 Cylinders / Year | 5080 DPI Laser Resolution | Complete In-House',
    equipment: ['Direct Laser Electronic Engraving Lines', 'Automated Copper & Chrome Plating Tanks', 'GMG Color Management & Digital Proofer', '3D Stylus Micro-Cell Profiler'],
    standards: ['G7 Master Facility Certification', 'Delta E < 1.5 Color Tolerance', 'Strict Chemical Effluent Treatment (ETP)']
  }
];

export const QUALITY_TESTS: QualityTest[] = [
  {
    id: 'gas-chromatography',
    name: 'Gas Chromatography (GC) Residual Solvent Testing',
    standard: 'ASTM F1884 / EN 13628-1',
    description: 'Measures volatile organic solvent residues in printed and laminated films down to parts per billion, ensuring total compliance with food and pharmaceutical safety standards.',
    equipment: 'Shimadzu Headspace GC-2010 Plus with Flame Ionization Detector',
    significance: 'Guarantees that packaging has zero residual odor or toxic chemical migration into food and medical contents.'
  },
  {
    id: 'barrier-wvtr-otr',
    name: 'Water Vapor (WVTR) & Oxygen (OTR) Permeability Testing',
    standard: 'ASTM F1249 / ASTM D3985',
    description: 'Precision coulometric and infrared sensor measurement of moisture and oxygen permeation rates through barrier films under regulated temperature and relative humidity.',
    equipment: 'MOCON Permatran-W & Ox-Tran Automated Diffusion Analyzers',
    significance: 'Validates exact shelf-life calculations and protects dry powders from clumping and fats from rancidity.'
  },
  {
    id: 'universal-tensile',
    name: 'Tensile Strength, Elongation & Bond Adhesion',
    standard: 'ASTM D882 / ASTM F904',
    description: 'Quantifies inter-layer lamination peel force, film tensile modulus, and ultimate elongation before mechanical failure.',
    equipment: 'Instron 3345 Dual Column Universal Testing Machine (UTM)',
    significance: 'Prevents delamination during pouch conversion, filling drops, and rough logistics transport.'
  },
  {
    id: 'heat-seal-integrity',
    name: 'Hot Tack & Seal Strength Characterization',
    standard: 'ASTM F1921 / ASTM F88',
    description: 'Evaluates the seal strength immediately upon jaw separation (Hot Tack) and after cooling across a broad temperature matrix (100°C to 200°C).',
    equipment: 'RDM Precision Heat Seal & Hot Tack Testing Rig',
    significance: 'Ensures packaging lines run at peak filling speeds without pouch seam ruptures or micro-leaks.'
  },
  {
    id: 'coefficient-of-friction',
    name: 'Dynamic & Static Coefficient of Friction (COF)',
    standard: 'ASTM D1894',
    description: 'Measures film-to-film and film-to-metal slip properties at ambient and elevated temperatures.',
    equipment: 'Digital Variable-Speed COF Testing Bed',
    significance: 'Prevents web jamming or slippage across high-speed packaging machine forming collars.'
  },
  {
    id: 'burst-and-leak-test',
    name: 'Pouch Restrained & Unrestrained Burst Pressure Testing',
    standard: 'ASTM F1140 / ASTM F2054',
    description: 'Inflates pre-formed pouches and sealed bags with pressurized air until burst or held under specified hydrostatic pressure.',
    equipment: 'Lippke 4500 Automatic Package Leak & Burst Tester',
    significance: 'Guarantees hermetic sealing capable of surviving air freight depressurization and 2.5m warehouse drop impacts.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Combine Packages has been our core flexible packaging partner for over 8 years. Their high-barrier foil laminates have reduced our product spoilage to virtually zero, while their 10-color rotogravure printing consistently delivers flawless shelf presence across regional supermarket chains.',
    author: 'Tariq Mehmood',
    title: 'Head of Procurement & Supply Chain',
    company: 'National Foods & Beverage Corp',
    industry: 'Food & FMCG',
    location: 'Lahore, Pakistan',
    rating: 5
  },
  {
    id: '2',
    quote: 'In pharmaceutical packaging, precision and zero bioburden are non-negotiable. Combine Packages’ cleanroom operations and strict Gas Chromatography solvent validation give our QA team complete peace of mind. Their technical service team is the most responsive in the industry.',
    author: 'Dr. Shahbaz Alam',
    title: 'Director of Quality Assurance',
    company: 'Apex Healthcare & Pharmaceuticals',
    industry: 'Pharmaceuticals',
    location: 'Karachi, Pakistan',
    rating: 5
  },
  {
    id: '3',
    quote: 'Transitioning our entire liquid detergent refill portfolio to Combine Packages’ recyclable mono-PE spouted pouches allowed us to achieve our 2025 sustainability targets 18 months ahead of schedule. Outstanding engineering support throughout the trial phase.',
    author: 'Zainab Qureshi',
    title: 'Global Sustainable Packaging Lead',
    company: 'CleanCare Home & Personal Products',
    industry: 'Personal & Home Care',
    location: 'Dubai & Regional Hub',
    rating: 5
  }
];

export const CORPORATE_MILESTONES = [
  {
    year: '2004',
    title: 'Founding & Initial Operations',
    description: 'Combine Packages was incorporated with a state-of-the-art 6-color flexographic printing press and custom bag converting lines.'
  },
  {
    year: '2009',
    title: 'Rotogravure & Lamination Expansion',
    description: 'Commissioned European 8-color Rotogravure printing press and imported solventless lamination technology to enter high-barrier food packaging.'
  },
  {
    year: '2014',
    title: 'Sundar Industrial Estate Mega-Plant',
    description: 'Inaugurated a purpose-built 150,000 sq. ft. manufacturing facility in Sundar Industrial Estate with 5-layer co-extrusion blown film capabilities.'
  },
  {
    year: '2018',
    title: 'BRCGS Grade AA & Cleanroom Certification',
    description: 'Achieved BRCGS Global Standard for Packaging Materials (Issue 6) and inaugurated a certified positive-pressure pharmaceutical conversion bay.'
  },
  {
    year: '2022',
    title: 'In-House Pre-Press & 10-Color ELS Line',
    description: 'Installed direct laser cylinder engraving and a 10-color Electronic Line Shaft press, bringing full vertical integration in-house.'
  },
  {
    year: 'Present',
    title: 'Sustainable Mono-Material Innovation',
    description: 'Pioneering recycle-ready MDO-PE and all-PP barrier laminates with an annual capacity exceeding 45,000 metric tons across 14 export markets.'
  }
];

export const SUSTAINABILITY_PILLARS = [
  {
    title: 'Mono-Material Design',
    stat: '100% Recyclable',
    description: 'Engineering innovative All-PE and All-PP barrier laminates that seamlessly integrate into circular recycling streams, replacing multi-material composites.',
    icon: 'Recycle'
  },
  {
    title: 'Downgauging & Lightweighting',
    stat: '28% Plastic Reduction',
    description: 'Utilizing advanced metallocene and nano-layer co-extrusion technology to reduce film thickness while preserving mechanical and barrier strength.',
    icon: 'Feather'
  },
  {
    title: 'Post-Consumer Recycled (PCR)',
    stat: 'Up to 30% PCR Content',
    description: 'Integrating certified food-grade and non-food grade PCR resins into middle-layer co-extrusions to significantly lower carbon footprints.',
    icon: 'Leaf'
  },
  {
    title: 'Solvent Recovery & Zero VOC',
    stat: '98.5% Solvent Recaptured',
    description: 'Operating closed-loop solvent recovery distillation systems and transitioning key print lines to water-based and solventless adhesives.',
    icon: 'ShieldCheck'
  }
];
