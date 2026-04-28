// =====================================================
// Q & Q SITE DATA
// Single source of truth for navigation, categories,
// subcategories, and product details.
// Edit product names, descriptions, and standards here.
// =====================================================

export type Product = {
  slug: string
  name: string
  shortDescription?: string
  application?: string
  materials?: string[]
  standards?: string[]
  specs?: string[]
  features?: string[]
  image?: string
}

// A subcategory either lists multiple products ("list")
// or IS itself the product detail page ("product").
export type Subcategory = {
  slug: string
  name: string
  description: string
  layout: "list" | "product"
  image?: string
  products: Product[]
}

export type Category = {
  slug: string
  name: string
  navLabel: string
  shortDescription: string
  longDescription: string
  image: string
  examples: string[]
  subcategories: Subcategory[]
}

// ---------- Reusable image placeholder helper ----------
const ph = (label: string, w = 800, h = 600) =>
  `/placeholder.svg?height=${h}&width=${w}&query=${encodeURIComponent(label)}`

// =====================================================
// 1. CONSUMABLES
// =====================================================
const consumables: Category = {
  slug: "consumables",
  name: "Consumables",
  navLabel: "Consumables",
  shortDescription:
    "Die-cutting consumables — creasing matrix, ejection rubber, and patching materials for paperboard and corrugated converting.",
  longDescription:
    "Q & Q supplies a complete range of die-cutting consumables for packaging, paperboard, and corrugated converting lines. Our consumables include creasing matrix in PVC, resin, pressboard, PET, and specialty configurations; ejection rubber in sprint, open-cell, and sponge varieties; and patching materials for makeready and die-board adjustment.",
  image: "/images/category-consumables.jpg",
  examples: ["PVC Creasing Matrix", "Sprint Ejection Rubber", "Steel Shim Patch Tape", "Resin Matrix"],
  subcategories: [
    {
      slug: "creasing-matrix",
      name: "Creasing Matrix",
      description:
        "Precision channel matrix strips that produce clean, accurate creases on folding cartons and corrugated boxes. Available in multiple base materials and channel profiles to match board grade and die configuration.",
      layout: "list",
      image: "/images/creasing-matrix.jpg",
      products: [
        {
          slug: "pvc",
          name: "PVC Creasing Matrix",
          shortDescription:
            "Standard high-precision PVC matrix for folding cartons and lightweight corrugated.",
          application: "Folding carton creasing on flatbed die-cutters",
          materials: ["Folding carton", "Solid bleached board", "Light corrugated"],
          features: ["High channel precision", "Long press life", "Self-adhesive backing", "Multiple channel widths"],
          image: ph("PVC creasing matrix strips"),
        },
        {
          slug: "resin",
          name: "Resin Creasing Matrix",
          shortDescription:
            "Durable resin-based matrix for high-volume runs and demanding crease conditions.",
          application: "High-volume folding carton and corrugated converting",
          materials: ["Folding carton", "Microflute corrugated"],
          features: ["High wear resistance", "Stable channel geometry", "Suitable for long runs"],
          image: ph("Resin creasing matrix"),
        },
        {
          slug: "pressboard",
          name: "Pressboard Creasing Matrix",
          shortDescription:
            "Economical pressboard matrix for general folding-carton creasing applications.",
          application: "General-purpose folding-carton creasing",
          materials: ["Folding carton"],
          features: ["Cost-effective", "Easy to install", "Stable for medium runs"],
          image: ph("Pressboard creasing matrix"),
        },
        {
          slug: "pet",
          name: "PET Creasing Matrix",
          shortDescription:
            "PET-based matrix offering enhanced dimensional stability and clean creasing on coated boards.",
          application: "Coated board creasing, premium folding cartons",
          materials: ["Coated board", "Premium folding carton"],
          features: ["Excellent dimensional stability", "Clean crease lines", "Suitable for fine cartons"],
          image: ph("PET creasing matrix"),
        },
        {
          slug: "reversbent",
          name: "Reversbent Creasing Matrix",
          shortDescription:
            "Specialty matrix for reverse-bend creasing applications where the crease must fold against the board grain.",
          application: "Reverse-fold cartons, complex carton geometry",
          materials: ["Folding carton", "Coated board"],
          features: ["Reverse-fold geometry", "Reduces cracking on reverse creases"],
          image: ph("Reverse-bend creasing matrix"),
        },
        {
          slug: "off-centre",
          name: "Off-Centre Creasing Matrix",
          shortDescription:
            "Off-centre channel matrix for asymmetric creases and special carton constructions.",
          application: "Asymmetric crease lines, specialty carton designs",
          materials: ["Folding carton"],
          features: ["Asymmetric channel geometry", "Custom channel placement"],
          image: ph("Off-centre creasing matrix"),
        },
        {
          slug: "corrugate",
          name: "Corrugate Creasing Matrix",
          shortDescription:
            "Heavy-duty matrix designed for E, B, C, and BC flute corrugated board.",
          application: "Corrugated box creasing on flatbed and rotary dies",
          materials: ["E flute", "B flute", "C flute", "BC double-wall"],
          features: ["Heavy-duty channel", "Wide channel range", "Suitable for double-wall board"],
          image: ph("Corrugated creasing matrix"),
        },
      ],
    },
    {
      slug: "ejection-rubber",
      name: "Ejection Rubber",
      description:
        "Ejection rubber for die boards — used to cleanly eject blanks and waste pieces from steel rule dies on flatbed and rotary die-cutters.",
      layout: "list",
      image: "/images/ejection-rubber.jpg",
      products: [
        {
          slug: "sprint-rubber",
          name: "Sprint Rubber",
          shortDescription:
            "High-rebound sprint rubber for fast, clean ejection on high-speed die-cutters.",
          application: "High-speed flatbed die-cutting",
          features: ["High rebound", "Stable hardness", "Long service life"],
          image: ph("Sprint ejection rubber"),
        },
        {
          slug: "open-cell-rubber",
          name: "Open Cell Rubber",
          shortDescription:
            "Open-cell ejection rubber offering soft compression and reliable ejection on lightweight stock.",
          application: "Lightweight folding cartons and labels",
          features: ["Soft compression", "Reduced marking on stock", "Good rebound"],
          image: ph("Open cell ejection rubber"),
        },
        {
          slug: "sponge-rubber",
          name: "Sponge Rubber",
          shortDescription:
            "Closed-cell sponge rubber for general-purpose ejection on a wide range of die boards.",
          application: "General purpose flatbed and rotary die-cutting",
          features: ["Closed-cell structure", "Versatile hardness range", "Easy to cut and shape"],
          image: ph("Sponge ejection rubber"),
        },
      ],
    },
    {
      slug: "patching-materials",
      name: "Patching Materials",
      description:
        "Make-ready and patching materials for fine-tuning die-board pressure and crease quality.",
      layout: "list",
      image: "/images/patch-tape.jpg",
      products: [
        {
          slug: "patch-tape",
          name: "Patch Tape",
          shortDescription:
            "Self-adhesive patch tape for die-board makeready and crease pressure adjustment.",
          application: "Die-board makeready, pressure adjustment",
          features: ["Multiple thicknesses", "Strong adhesive", "Easy to position"],
          image: ph("Patch tape rolls"),
        },
        {
          slug: "steel-shim-patch-tape",
          name: "Steel Shim Patch Tape",
          shortDescription:
            "Precision steel shim with adhesive backing for high-accuracy die-board patching.",
          application: "Precision die-board pressure adjustment",
          features: ["Steel shim base", "Adhesive backing", "Precise thickness control"],
          image: ph("Steel shim patch tape"),
        },
      ],
    },
  ],
}

// =====================================================
// 2. AI VISUAL INSPECTION SYSTEMS
// (Each subcategory IS a single product page)
// =====================================================
const aiInspection: Category = {
  slug: "ai-visual-inspection-systems",
  name: "AI Visual Inspection Systems",
  navLabel: "AI Visual Inspection",
  shortDescription:
    "AI-powered visual inspection for packaging, printing, and converting lines — counting, verification, seal inspection, and cap inspection.",
  longDescription:
    "Q & Q supplies AI-driven machine vision systems for the packaging and printing industries. Our solutions cover board sheet counting, printing plate verification, pouch seal inspection, and cap inspection — bringing automated quality control directly to your production line.",
  image: "/images/ai-inspection.jpg",
  examples: [
    "Corrugated Board Sheet Counter",
    "Printing Plate Verification System",
    "Pouch Seal Inspection System",
    "Caps Inspection System",
  ],
  subcategories: [
    {
      slug: "corrugated-board-sheet-counter",
      name: "Corrugated Board Sheet Counter",
      description:
        "AI-vision sheet counter for corrugated board stacks — fast, accurate, and non-contact.",
      layout: "product",
      image: "/images/ai-inspection.jpg",
      products: [
        {
          slug: "corrugated-board-sheet-counter",
          name: "Corrugated Board Sheet Counter",
          shortDescription:
            "Non-contact AI vision sheet counting system for corrugated board stacks.",
          application: "End-of-line counting and shipment verification at corrugated plants",
          materials: ["E flute", "B flute", "C flute", "BC double-wall", "Microflute"],
          specs: [
            "Counting speed: up to 50,000 sheets / minute (configuration dependent)",
            "Counting accuracy: ±1 sheet on standard corrugated stacks",
            "Stack height: configurable up to 2,000 mm",
            "Interface: Ethernet, MES integration optional",
          ],
          features: [
            "Non-contact AI vision counting",
            "Robust to dust and varying light",
            "Operator touchscreen interface",
            "Audit logging and report export",
            "Retrofittable to existing lines",
          ],
        },
      ],
    },
    {
      slug: "printing-plate-verification-system",
      name: "Printing Plate Verification System",
      description:
        "AI verification system for flexo and offset printing plates — confirms the right plate is mounted before the run starts.",
      layout: "product",
      image: ph("Printing plate verification AI system"),
      products: [
        {
          slug: "printing-plate-verification-system",
          name: "Printing Plate Verification System",
          shortDescription:
            "AI vision system that confirms printing plate identity and orientation before press start.",
          application: "Plate verification at flexo and offset press setup",
          standards: ["ISO 12647 (visual reference)"],
          specs: [
            "Verification time: under 5 seconds per plate",
            "Resolution: configurable, suitable for fine line work",
            "Storage: secure plate library with version control",
          ],
          features: [
            "Reduces makeready errors",
            "Prevents wrong-plate runs",
            "Audit trail for print quality compliance",
            "Configurable tolerance thresholds",
          ],
        },
      ],
    },
    {
      slug: "pouch-seal-inspection-system",
      name: "Pouch Seal Inspection System",
      description:
        "AI vision system for inspecting pouch seal integrity on flexible packaging lines.",
      layout: "product",
      image: ph("Pouch seal AI inspection"),
      products: [
        {
          slug: "pouch-seal-inspection-system",
          name: "Pouch Seal Inspection System",
          shortDescription:
            "Inline AI vision inspection of pouch seal integrity for flexible packaging.",
          application: "Inline seal inspection on flexible-packaging lines",
          materials: ["Laminated film pouches", "Mono-material pouches", "Stand-up pouches"],
          specs: [
            "Inspection rate: up to 300 pouches / minute",
            "Defect detection: contamination, wrinkle, partial seal, missed seal",
            "Reject signal: configurable digital output",
          ],
          features: [
            "Real-time defect classification",
            "Reject actuator integration",
            "Defect image archive",
            "Configurable inspection regions",
          ],
        },
      ],
    },
    {
      slug: "caps-inspection-system",
      name: "Caps Inspection System",
      description:
        "AI vision inspection for bottle caps and closures — checks orientation, surface, and printing defects.",
      layout: "product",
      image: ph("Caps AI inspection system"),
      products: [
        {
          slug: "caps-inspection-system",
          name: "Caps Inspection System",
          shortDescription:
            "AI vision system for high-speed inspection of caps and closures.",
          application: "Inline cap inspection on bottling and capping lines",
          specs: [
            "Inspection rate: up to 1,000 caps / minute",
            "Defect detection: orientation, scratch, ink defect, deformation",
            "Reject mechanism: integrated air-jet or arm",
          ],
          features: [
            "Multi-camera 360° inspection",
            "Self-learning defect library",
            "Quick-change recipes for cap variants",
            "Detailed yield reporting",
          ],
        },
      ],
    },
  ],
}

// =====================================================
// 3. TESTING EQUIPMENT
// (Subcategories are product LIST pages)
// =====================================================
const basicPerformance: Subcategory = {
  slug: "basic-performance-testing-instruments",
  name: "Basic Performance Testing Instruments",
  description:
    "Fundamental property testing for paper and board: moisture, thickness, grammage, color, and smoothness.",
  layout: "list",
  image: "/images/instrument-tensile.jpg",
  products: [
    {
      slug: "halogen-moisture-tester",
      name: "Halogen Moisture Tester",
      application: "Moisture content determination on paper, board, and pulp samples.",
      materials: ["Paper", "Paperboard", "Pulp"],
      standards: ["GB/T 462", "ISO 287"],
      features: [
        "Halogen heating element",
        "Drying range up to 200°C",
        "0.001 g balance resolution",
        "Auto-stop on weight stability",
        "USB / RS-232 data export",
      ],
    },
    {
      slug: "thickness-tester-plastics-paper",
      name: "Thickness Tester for Plastics and Paper",
      application: "Thickness measurement of paper, board, and plastic films.",
      materials: ["Paper", "Paperboard", "Plastic film"],
      standards: ["GB/T 451.3", "ISO 534", "TAPPI T411"],
      features: [
        "Range: 0–2 mm (configurable)",
        "Resolution: 0.001 mm",
        "Pneumatic measuring head",
        "Multi-point average mode",
      ],
    },
    {
      slug: "grammage-tester",
      name: "Grammage Tester",
      application: "Basis weight (grammage) measurement of paper and board.",
      materials: ["Paper", "Paperboard"],
      standards: ["GB/T 451.2", "ISO 536", "TAPPI T410"],
      features: ["Sample area cutter", "High-precision balance", "Direct g/m² readout"],
    },
    {
      slug: "paper-board-color-tester",
      name: "Paper and Board Color Tester",
      application: "Color and whiteness measurement on paper and board surfaces.",
      materials: ["Paper", "Paperboard", "Coated board"],
      standards: ["ISO 2470", "GB/T 7974", "TAPPI T452"],
      features: [
        "D65 / C light source",
        "L* a* b* readout",
        "ISO brightness mode",
        "Whiteness CIE / Ganz options",
      ],
    },
    {
      slug: "fully-automatic-smoothness-tester",
      name: "Fully Automatic Smoothness Tester",
      application: "Bekk / Bendtsen smoothness measurement on paper and board.",
      materials: ["Paper", "Paperboard", "Coated paper"],
      standards: ["ISO 5627", "TAPPI T479", "GB/T 456"],
      features: [
        "Automatic clamp and timing",
        "Touchscreen interface",
        "Sample auto-detection",
        "Direct seconds / Bekk readout",
      ],
    },
  ],
}

const strengthPerformance: Subcategory = {
  slug: "strength-performance-testing-instruments",
  name: "Strength Performance Testing Instruments",
  description:
    "Mechanical strength testing — burst, compression, tensile, bending stiffness, and folding endurance.",
  layout: "list",
  image: "/images/instrument-bursting.jpg",
  products: [
    {
      slug: "fully-automatic-corrugated-cardboard-bursting-strength-tester",
      name: "Fully Automatic Corrugated Cardboard Bursting Strength Tester",
      application: "Bursting strength of corrugated board and heavy paperboard.",
      materials: ["Corrugated board", "Heavy paperboard", "Liner"],
      standards: ["GB/T 6545", "ISO 2759", "TAPPI T810"],
      features: [
        "Automatic clamping and pressurizing",
        "Range up to 5,500 kPa",
        "Touchscreen interface",
        "Auto data archive and report",
      ],
    },
    {
      slug: "corrugated-box-compression-stacking-strength-tester",
      name: "Corrugated Box Compression and Stacking Strength Tester",
      application: "Box compression test (BCT) and stacking strength on finished boxes.",
      materials: ["Corrugated boxes"],
      standards: ["GB/T 4857.4", "ISO 12048", "ASTM D642"],
      features: [
        "Capacity up to 10,000 N (configurable)",
        "Servo-driven crosshead",
        "BCT and stacking test modes",
        "Force-displacement data export",
      ],
    },
    {
      slug: "tensile-tester-vertical",
      name: "Tensile Tester for Paper and Board — Vertical Tensile",
      application: "Tensile strength and elongation of paper and board, vertical configuration.",
      materials: ["Paper", "Paperboard"],
      standards: ["GB/T 12914", "ISO 1924", "TAPPI T494"],
      features: [
        "Servo-controlled load frame",
        "Pneumatic grips",
        "Configurable test speed",
        "Tensile, elongation, TEA reporting",
      ],
    },
    {
      slug: "tensile-tester-horizontal",
      name: "Tensile Tester for Paper and Board — Horizontal Tensile",
      application: "Tensile testing in horizontal configuration for sheet and roll samples.",
      materials: ["Paper", "Paperboard"],
      standards: ["GB/T 12914", "ISO 1924"],
      features: [
        "Horizontal load frame",
        "Pneumatic grips",
        "Long stroke for elongation testing",
        "Software with batch test mode",
      ],
    },
    {
      slug: "static-bending-stiffness-tester",
      name: "Static Bending Stiffness Tester",
      application: "Static bending stiffness on paper and board (Taber / 4-point methods).",
      materials: ["Paperboard", "Folding carton board", "Corrugated board"],
      standards: ["TAPPI T489", "ISO 2493"],
      features: [
        "Adjustable bending angle",
        "High-resolution torque sensor",
        "Multi-mode test (Taber / 4-point)",
        "Data export with PDF report",
      ],
    },
    {
      slug: "paper-board-folding-endurance-tester",
      name: "Paper & Board Folding Endurance Tester",
      application: "Folding endurance (MIT / Schopper) of paper and board.",
      materials: ["Paper", "Paperboard"],
      standards: ["ISO 5626", "TAPPI T511", "GB/T 457"],
      features: [
        "Multi-station configuration",
        "Auto-stop on sample break",
        "Configurable load and angle",
        "Cycle count display",
      ],
    },
    {
      slug: "pn-cstf-crease-stiffness-tester",
      name: "PN-CSTF Crease Stiffness Tester",
      application: "Crease stiffness measurement for folding-carton creasing quality control.",
      materials: ["Folding carton board"],
      standards: ["Internal QC reference"],
      features: [
        "Direct crease bending force readout",
        "Adjustable bending angle",
        "Multi-sample batch mode",
        "Data export to PC",
      ],
    },
  ],
}

const packagingMaterial: Subcategory = {
  slug: "packaging-material-testing-instruments",
  name: "Packaging Material Testing Instruments",
  description:
    "Specialized tests for packaging materials including water absorption (Cobb), compression, stiffness, and folding endurance.",
  layout: "list",
  image: "/images/instrument-bursting.jpg",
  products: [
    {
      slug: "water-absorption-tester-cobb",
      name: "Water Absorption Tester for Paper and Board — Cobb Method",
      application: "Cobb water absorption testing of sized paper and board.",
      materials: ["Paper", "Paperboard", "Sized paper"],
      standards: ["ISO 535", "TAPPI T441", "GB/T 1540"],
      features: [
        "Standard Cobb test configuration",
        "Selectable contact times",
        "Stainless test rings",
        "Compatible with QNQ-212 sampler",
      ],
    },
    {
      slug: "qnq-212-cobb-water-absorption-sampler",
      name: "QNQ-212 Cobb Water Absorption Sampler",
      application: "Companion sampler for Cobb water absorption tests — fast, repeatable sample handling.",
      standards: ["ISO 535", "TAPPI T441"],
      features: [
        "Quick sample loading",
        "Consistent contact area",
        "Stainless steel construction",
        "Standardized test geometry",
      ],
    },
    {
      slug: "corrugated-box-compression-stacking-strength-tester",
      name: "Corrugated Box Compression and Stacking Strength Tester",
      application: "Box compression and stacking strength on finished corrugated boxes.",
      materials: ["Corrugated boxes"],
      standards: ["GB/T 4857.4", "ISO 12048", "ASTM D642"],
      features: ["Servo-driven crosshead", "BCT + stacking test modes", "PC software with reporting"],
    },
    {
      slug: "static-bending-stiffness-tester",
      name: "Static Bending Stiffness Tester",
      application: "Static bending stiffness for packaging board grades.",
      standards: ["TAPPI T489", "ISO 2493"],
      features: ["Multi-mode test", "Torque sensor", "PDF report export"],
    },
    {
      slug: "paper-board-folding-endurance-tester",
      name: "Paper & Board Folding Endurance Tester",
      application: "Folding endurance for packaging paper and board grades.",
      standards: ["ISO 5626", "TAPPI T511"],
      features: ["Multi-station", "Auto-stop", "Cycle count display"],
    },
  ],
}

const printability: Subcategory = {
  slug: "printability-testing-instruments",
  name: "Printability Testing Instruments",
  description:
    "Print-related quality tests — ink adhesion, color, and smoothness for printed paper and board.",
  layout: "list",
  image: "/images/instrument-tensile.jpg",
  products: [
    {
      slug: "liquid-ink-adhesion-fastness-tester",
      name: "Liquid Ink Adhesion Fastness Tester",
      application: "Ink adhesion and rub-fastness testing on printed paper and board.",
      materials: ["Printed paper", "Printed board", "Coated stock"],
      standards: ["TAPPI T830", "ASTM D5264"],
      features: [
        "Configurable rub speed and load",
        "Multi-cycle programs",
        "Wet / dry rub modes",
        "Direct sample fixture",
      ],
    },
    {
      slug: "paper-board-color-tester",
      name: "Paper and Board Color Tester",
      application: "Color and whiteness QC for printed and unprinted paper.",
      standards: ["ISO 2470", "GB/T 7974"],
      features: ["L* a* b*", "ISO brightness", "D65 / C light source"],
    },
    {
      slug: "fully-automatic-smoothness-tester",
      name: "Fully Automatic Smoothness Tester",
      application: "Bekk / Bendtsen smoothness for printability evaluation.",
      standards: ["ISO 5627", "TAPPI T479"],
      features: ["Auto clamp", "Touchscreen", "Auto sample detection"],
    },
  ],
}

const testingEquipment: Category = {
  slug: "testing-equipment",
  name: "Testing Equipment",
  navLabel: "Testing Equipment",
  shortDescription:
    "Laboratory instruments for paper, paperboard, corrugated, and packaging quality control — basic, strength, packaging, and printability testing.",
  longDescription:
    "Q & Q supplies a complete portfolio of testing instruments for the paper and packaging industries. Our equipment is designed for compliance with GB/T, ISO, TAPPI, and ASTM standards, and covers basic property testing, strength testing, packaging-material testing, and printability evaluation.",
  image: "/images/hero-lab.jpg",
  examples: [
    "Bursting Strength Tester",
    "Box Compression Tester",
    "Tensile Tester",
    "Folding Endurance Tester",
    "Cobb Water Absorption Tester",
  ],
  subcategories: [basicPerformance, strengthPerformance, packagingMaterial, printability],
}

// =====================================================
// 4. PE-COATED PAPER
// (Each subcategory IS a single product page)
// =====================================================
const peCoatedPaper: Category = {
  slug: "pe-coated-paper",
  name: "PE-Coated Paper",
  navLabel: "PE-Coated Paper",
  shortDescription:
    "PE-coated kraft paper grades for food contact, premium packaging, cup base, and laminating applications.",
  longDescription:
    "Q & Q supplies PE-coated paper grades for the food, premium packaging, and laminating industries — covering white kraft, brown kraft, laminated kraft, boutique kraft with aluminium film, cup base paper, and food-grade PE-coated white kraft paper.",
  image: "/images/pe-coated-paper.jpg",
  examples: [
    "White Kraft Paper",
    "Brown Kraft Paper",
    "Laminated Kraft Paper",
    "Cup Base Paper",
    "Food Grade PE-Coated White Kraft",
  ],
  subcategories: [
    {
      slug: "white-kraft-paper",
      name: "White Kraft Paper",
      description: "PE-coated white kraft paper for premium packaging and food-contact applications.",
      layout: "product",
      image: "/images/pe-coated-paper.jpg",
      products: [
        {
          slug: "white-kraft-paper",
          name: "White Kraft Paper",
          shortDescription:
            "PE-coated white kraft paper offering bright white surface and reliable barrier performance.",
          application: "Premium retail bags, food packaging, and brand-printed kraft pouches",
          standards: ["FDA-grade PE option", "GB 4806 (food contact, configurable)"],
          specs: [
            "Grammage: 60–250 g/m² (configurable)",
            "PE coating weight: 10–30 g/m²",
            "Width: configurable per order",
          ],
          features: [
            "Bright white surface for printing",
            "Single or double PE coating",
            "Optional food-grade compliance",
            "Roll or sheet format",
          ],
        },
      ],
    },
    {
      slug: "brown-kraft-paper",
      name: "Brown Kraft Paper",
      description: "PE-coated brown kraft paper for industrial packaging, retail bags, and lamination.",
      layout: "product",
      image: ph("Brown PE-coated kraft paper rolls"),
      products: [
        {
          slug: "brown-kraft-paper",
          name: "Brown Kraft Paper",
          shortDescription:
            "Strong PE-coated brown kraft for industrial and retail packaging.",
          application: "Industrial packaging, kraft bags, lamination",
          specs: [
            "Grammage: 60–300 g/m²",
            "PE coating: 10–30 g/m²",
            "High wet strength variant available",
          ],
          features: ["Strong tear resistance", "Good printability", "Single or double PE coating"],
        },
      ],
    },
    {
      slug: "laminated-kraft-paper",
      name: "Laminated Kraft Paper",
      description: "Laminated kraft paper for moisture-resistant packaging and reinforcement.",
      layout: "product",
      image: ph("Laminated kraft paper sample"),
      products: [
        {
          slug: "laminated-kraft-paper",
          name: "Laminated Kraft Paper",
          shortDescription:
            "Multi-layer laminated kraft for moisture-resistant and heavy-duty packaging.",
          application: "Heavy-duty packaging, moisture barrier, reinforcement",
          features: ["Multi-layer construction", "Optional reinforcement scrim", "Configurable barrier"],
        },
      ],
    },
    {
      slug: "boutique-kraft-paper-with-aluminium-film",
      name: "Boutique Kraft Paper with Aluminium Film",
      description:
        "Boutique kraft with aluminium film lamination for premium retail and gift packaging.",
      layout: "product",
      image: ph("Aluminium film boutique kraft paper"),
      products: [
        {
          slug: "boutique-kraft-paper-with-aluminium-film",
          name: "Boutique Kraft Paper with Aluminium Film",
          shortDescription:
            "Premium kraft paper with aluminium film lamination for high-end retail packaging.",
          application: "Premium retail bags, gift packaging, brand pouches",
          features: ["Metallic aluminium surface", "Premium feel", "Excellent barrier"],
        },
      ],
    },
    {
      slug: "cup-base-paper",
      name: "Cup Base Paper",
      description: "Food-grade PE-coated cup base paper for hot and cold drink cups.",
      layout: "product",
      image: ph("Cup base paper rolls"),
      products: [
        {
          slug: "cup-base-paper",
          name: "Cup Base Paper",
          shortDescription:
            "PE-coated cup base paper for hot and cold beverage paper cups.",
          application: "Hot / cold paper cups, food cups",
          standards: ["FDA-grade PE option", "GB 4806"],
          specs: ["Grammage: 170–350 g/m²", "PE coating: 12–25 g/m²", "Single / double-sided coating"],
          features: ["Food-grade PE", "Cup-forming optimized", "Stable runnability on cup machines"],
        },
      ],
    },
    {
      slug: "food-grade-pe-coated-white-kraft-paper",
      name: "Food Grade PE-Coated White Kraft Paper",
      description:
        "Food-grade PE-coated white kraft for direct food contact applications.",
      layout: "product",
      image: ph("Food grade PE coated white kraft"),
      products: [
        {
          slug: "food-grade-pe-coated-white-kraft-paper",
          name: "Food Grade PE-Coated White Kraft Paper",
          shortDescription:
            "Bright white food-grade PE-coated kraft for direct food contact packaging.",
          application: "Bakery wraps, food trays, food-grade pouches and bags",
          standards: ["FDA-grade PE", "GB 4806", "EU 10/2011 (configurable)"],
          specs: [
            "Grammage: 50–200 g/m²",
            "PE coating: 10–25 g/m²",
            "Single or double-sided",
          ],
          features: ["Food-contact compliance", "Bright printable surface", "Heat-sealable PE coating"],
        },
      ],
    },
  ],
}

// =====================================================
// 5. DIE MAKING MATERIALS
// =====================================================
const dieMaking: Category = {
  slug: "die-making-materials",
  name: "Die Making Materials",
  navLabel: "Die Making",
  shortDescription:
    "Rotary dies and die-making consumables for label, packaging, and converting applications.",
  longDescription:
    "Q & Q supplies rotary dies and a complete range of die-making materials for label, folding-carton, and packaging die-cutting operations.",
  image: "/images/die-making.jpg",
  examples: ["Rotary Dies", "Steel Cutting Rules", "Creasing Rules", "Die Boards"],
  subcategories: [
    {
      slug: "rotary-die",
      name: "Rotary Die",
      description:
        "Custom-engineered rotary dies for label and flexible-packaging cylinder die-cutters.",
      layout: "list",
      image: "/images/rotary-die.jpg",
      products: [
        {
          slug: "solid-rotary-die",
          name: "Solid Rotary Die",
          shortDescription:
            "Solid machined rotary die for high-volume label and packaging runs.",
          application: "High-volume label and flexible packaging cylinder die-cutting",
          features: ["Machined from solid steel", "Long service life", "Custom layout per repeat"],
        },
        {
          slug: "flexible-rotary-die",
          name: "Flexible Rotary Die",
          shortDescription:
            "Flexible (thin) rotary die for fast changeovers and varied label work.",
          application: "Short-run label work, multi-job presses",
          features: ["Fast changeover", "Lower tooling cost", "Wide design freedom"],
        },
      ],
    },
    {
      slug: "materials",
      name: "Die Making Materials",
      description:
        "Die-making consumables — cutting rules, creasing rules, perforating rules, and die board substrates.",
      layout: "list",
      image: "/images/die-making.jpg",
      products: [
        {
          slug: "steel-cutting-rule",
          name: "Steel Cutting Rule",
          shortDescription: "Hardened steel cutting rule for steel-rule die boards.",
          application: "Steel-rule die-cutting for folding cartons and corrugated",
          features: ["Multiple bevel options", "Heights 23.4–23.8 mm standard", "Hardened edge"],
        },
        {
          slug: "creasing-rule",
          name: "Creasing Rule",
          shortDescription: "Creasing rule for clean folding-carton crease lines.",
          application: "Folding carton creasing on steel-rule dies",
          features: ["Precise height tolerance", "Multiple tip widths", "Compatible with PVC matrix"],
        },
        {
          slug: "perforating-rule",
          name: "Perforating Rule",
          shortDescription: "Perforating rule for tear-strip and serrated edge creation.",
          application: "Tear strips, ticketing, easy-open packaging",
          features: ["Multiple tooth configurations", "Custom tooth pitch on request"],
        },
        {
          slug: "die-board",
          name: "Die Board",
          shortDescription: "Laser-cut die board substrate for steel-rule die assembly.",
          application: "Die-cutter base for steel-rule dies",
          features: ["High-density plywood", "Laser-cut to artwork", "Stable under press load"],
        },
      ],
    },
  ],
}

// =====================================================
// EXPORTS
// =====================================================
export const categories: Category[] = [
  consumables,
  aiInspection,
  testingEquipment,
  peCoatedPaper,
  dieMaking,
]

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getSubcategory(
  categorySlug: string,
  subSlug: string,
): { category: Category; sub: Subcategory } | undefined {
  const category = getCategory(categorySlug)
  if (!category) return undefined
  const sub = category.subcategories.find((s) => s.slug === subSlug)
  if (!sub) return undefined
  return { category, sub }
}

// ---------- Top-level navigation ----------
export type NavItem = {
  label: string
  href: string
  description?: string
  children?: NavItem[]
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  ...categories.map<NavItem>((c) => ({
    label: c.navLabel,
    href: `/${c.slug}`,
    description: c.shortDescription,
    children: [
      { label: "Overview", href: `/${c.slug}`, description: c.shortDescription },
      ...c.subcategories.map((s) => ({
        label: s.name,
        href: `/${c.slug}/${s.slug}`,
        description: s.description,
      })),
    ],
  })),
  { label: "Contact", href: "/contact" },
]

// ---------- Product interest options for inquiry forms ----------
export const productInterestOptions: string[] = [
  ...categories.map((c) => c.name),
  "Other",
]

// ---------- Company info ----------
export const company = {
  name: "Shanghai Q & Q Business Consulting Co. Ltd.",
  short: "Q & Q",
  email: "marketing@qandqpack.com",
  linkedin: "https://www.linkedin.com/company/108703059",
  address: {
    street: "No.98, Qiubai Road",
    district: "Songjiang",
    city: "Shanghai",
    country: "China",
  },
}
