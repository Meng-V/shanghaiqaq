// Static product data for the dedicated /products/testing-equipment page.
// Each product belongs to a primary subcategory and may have additional filter tags.

export type TestingFilter =
  | "all"
  | "strength"
  | "stiffness"
  | "surface"
  | "physical"
  | "sample"

export const testingFilters: { id: TestingFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "strength", label: "Strength & Compression" },
  { id: "stiffness", label: "Stiffness & Crease" },
  { id: "surface", label: "Surface, Absorption & Printability" },
  { id: "physical", label: "Physical Property Testing" },
  { id: "sample", label: "Sample Preparation & Accessories" },
]

export type TestingSubcategory = {
  id: Exclude<TestingFilter, "all">
  title: string
  description: string
}

export const testingSubcategories: TestingSubcategory[] = [
  {
    id: "strength",
    title: "Strength & Compression Testing",
    description:
      "Instruments for measuring bursting strength, tensile performance, compression strength, stacking strength, and folding endurance.",
  },
  {
    id: "stiffness",
    title: "Stiffness & Crease Testing",
    description:
      "Instruments for measuring paperboard stiffness, crease stiffness, bending force, and resilience.",
  },
  {
    id: "surface",
    title: "Surface, Absorption & Printability Testing",
    description:
      "Instruments for measuring surface absorption, ink adhesion, print durability, color, whiteness, and smoothness.",
  },
  {
    id: "physical",
    title: "Basic Physical Property Testing",
    description:
      "Instruments for measuring moisture, thickness, grammage, and other physical properties of paper, board, films, and sheet materials.",
  },
]

export type TestingProduct = {
  id: string
  name: string
  subcategory: Exclude<TestingFilter, "all" | "sample">
  tags: TestingFilter[]
  application: string
  suitableFor?: string
  testFunctions?: string[]
  standards: string[]
  keySpecs: string[]
  modelExamples?: string[]
  optionalAccessories?: string[]
  image: string
}

export const testingProducts: TestingProduct[] = [
  // Strength & Compression
  {
    id: "bursting-strength",
    name: "Fully Automatic Corrugated Cardboard Bursting Strength Tester",
    subcategory: "strength",
    tags: ["strength"],
    application:
      "Tests bursting strength of paper, paperboard, corrugated cardboard, and cartons.",
    suitableFor:
      "Paperboard manufacturers, carton producers, carton users, and research institutions.",
    standards: ["QB/T 1057-2004", "GB/T 6545-1998", "GB/T 1539-2007"],
    keySpecs: [
      "Measurement range: 200–5600 kPa",
      "Accuracy: ≤ ±0.5%",
      "Resolution: 0.01 kPa",
      "5.2-inch LCD display",
      "Integrated thermal printer",
      "Unit conversion: kg/cm², kPa, lbf/in²",
      "Dimensions: 400 × 400 × 500 mm",
      "Weight: 50 kg",
    ],
    image: "/images/instrument-bursting.jpg",
  },
  {
    id: "compression-stacking",
    name: "Corrugated Box Compression and Stacking Strength Tester",
    subcategory: "strength",
    tags: ["strength"],
    application:
      "Tests compression strength and stacking strength of corrugated boxes and complete transport packages.",
    testFunctions: [
      "Compression strength test",
      "Stacking strength test",
      "Constant value strength test",
      "Compression displacement strength test",
    ],
    standards: ["GB/T 4857.4", "GB/T 4857.3", "QB/T 1048", "ISO 2872", "ISO 2874"],
    keySpecs: [
      "Test speed: 5–300 mm/min, steplessly adjustable",
      "Compression test speed: 10 ± 3 mm/min",
      "Stacking test speed: 5 ± 1 mm/min",
      "Resolution: 0.01 N",
      "7-inch touchscreen with curve analysis",
      "Integrated thermal printer",
      "Unit interchange: N / lbf / kgf",
    ],
    modelExamples: [
      "QNQ-200-1500",
      "QNQ-200-1200",
      "QNQ-200-1000",
      "QNQ-200-800",
      "QNQ-200-600",
    ],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "vertical-tensile",
    name: "Tensile Tester for Paper and Board — Vertical Tensile",
    subcategory: "strength",
    tags: ["strength"],
    application:
      "Measures tensile strength, elongation, breaking length, tensile energy absorption, tensile index, and related properties.",
    suitableFor:
      "Tissue paper, cultural/printing paper, packaging paperboard, specialty papers.",
    standards: ["GB/T 453", "GB/T 12914", "ISO 1924.2"],
    keySpecs: [
      "Accuracy class: Grade 1",
      "Force ranges: 6–30 N · 6–300 N · 10–500 N · 50–2000 N",
      "Force error: ±1%",
      "Elongation range: 0–130 mm",
      "Grip spacing: 1–400 mm",
      "7-inch touchscreen",
      "Built-in thermal printer",
    ],
    optionalAccessories: ["PC connectivity software", "Wet tensile fixture"],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "horizontal-tensile",
    name: "Tensile Tester for Paper and Board — Horizontal Tensile",
    subcategory: "strength",
    tags: ["strength"],
    application:
      "Measures tensile strength, elongation, breaking length, tensile energy absorption, and tensile index.",
    standards: ["GB/T 453", "GB/T 12914", "ISO 1924.2"],
    keySpecs: [
      "Force resolution: 1/100,000",
      "Sampling rate: 400 Hz",
      "Force accuracy: ±0.1%",
      "Pneumatic auto-grip",
      "Sample width: 1–25 mm",
      "Grip spacing: 1–250 mm",
      "Test speed: 1–500 mm/min",
      "7-inch touchscreen with integrated printer",
    ],
    optionalAccessories: ["Wet tensile kit", "Extended grip set"],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "folding-endurance",
    name: "Paper & Board Folding Endurance Tester",
    subcategory: "strength",
    tags: ["strength"],
    application:
      "Measures folding resistance of paper, board, fiber materials, metal foils, plastic films, and composite materials.",
    standards: [
      "GB/T 457",
      "QB 2679.5",
      "ISO 5626",
      "QB 1049",
      "TAPPI T 511",
      "ASTM D2176",
      "BS ISO 5626",
    ],
    keySpecs: [
      "Measurement range: 0–99,999 folds",
      "Folding angle: 135° ±1°, adjustable 15°–180°",
      "Folding speed: 175 ±5 folds/min, adjustable 2–200 folds/min",
      "Tension settings: 4.91 N / 9.82 N / 14.73 N",
      "5-inch bilingual touchscreen",
      "Auto-stop on sample breakage",
      "Integrated thermal printer",
    ],
    image: "/images/instrument-tensile.jpg",
  },

  // Stiffness & Crease
  {
    id: "pn-cstf-crease-stiffness",
    name: "PN-CSTF Crease Stiffness Tester",
    subcategory: "stiffness",
    tags: ["stiffness"],
    application:
      "Measures 15° stiffness and 90° crease stiffness for packaging paperboard.",
    suitableFor:
      "Evaluating folding performance for high-speed automatic packaging lines, where poor stiffness or creasing causes weak adhesion or package jamming.",
    standards: ["GB/T 23144", "ISO 5628", "BS6965-1"],
    keySpecs: [
      "Two test modes: 15° stiffness and 90° crease stiffness",
      "One-click testing",
      "5-inch color touchscreen",
      "WIFI, RS232 standard, USB optional",
      "Capacity: ≤10000 mN",
      "Resolution: 0.1 mN",
      "Dimensions: 250 × 170 × 210 mm",
      "Net weight: ~8 kg",
    ],
    optionalAccessories: [
      "PN-QMS quality management system (data query, reporting, big-data analysis, dashboard display)",
    ],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "static-bending-stiffness",
    name: "Static Bending Stiffness Tester",
    subcategory: "stiffness",
    tags: ["stiffness"],
    application:
      "Measures bending stiffness of paper, paperboard, films, plastics, wires, metal foils, and composite materials.",
    standards: ["GB/T 22364", "GB/T 2679.3", "ISO 2493", "ISO 5628", "QB/T 1051"],
    keySpecs: [
      "Measurement range: 0–2000 g / 0–20000 mN",
      "Adjustable bending angle: 1°–95°",
      "Angular speed: 0.5–5°/sec",
      "Sensor accuracy: ±0.1%",
      "Resolution: 0.01 mN",
      "7-inch touchscreen",
      "Built-in thermal printer",
      "Dimensions: 320 × 320 × 300 mm · 28 kg",
    ],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "qnq-223a-stiffness-cutter",
    name: "QNQ-223A Stiffness Sample Cutter",
    subcategory: "stiffness",
    tags: ["stiffness", "sample"],
    application: "Sample cutter for stiffness and crease stiffness testing.",
    standards: ["Companion to GB/T 23144 / ISO 5628 testing"],
    keySpecs: [
      "Stiffness sample size: 80 × 38 mm",
      "Crease stiffness sample size: 38 × 36 mm",
      "Long-edge parallelism: ≤0.015 mm",
      "Sample thickness: 0.1–1.8 mm",
      "Weight: 13 kg",
    ],
    image: "/images/consumables.jpg",
  },

  // Surface, Absorption & Printability
  {
    id: "cobb-water-absorption",
    name: "Water Absorption Tester for Paper and Board — Cobb Method",
    subcategory: "surface",
    tags: ["surface"],
    application:
      "Measures water absorption properties and water resistance of paper and paperboard surfaces.",
    standards: ["GB/T 1540", "ISO 535", "QB/T 1668"],
    keySpecs: [
      "Test area: 100 cm² ±0.2 cm²",
      "Sample area: 122.718 ±0.2 cm²",
      "Liquid height: 10 mm",
      "Water volume: 100 ml ±5 ml",
      "304 stainless steel cup",
      "Roller weight: 10 kg ±0.5 kg",
      "Dimensions: 396 × 315 × 300 mm · ~28 kg",
    ],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "qnq-212-cobb-sampler",
    name: "QNQ-212 Cobb Water Absorption Sampler",
    subcategory: "surface",
    tags: ["surface", "sample"],
    application: "Sample cutter for Cobb water absorption testing.",
    standards: ["Companion to GB/T 1540 / ISO 535"],
    keySpecs: [
      "Sampling diameter: Ø125 mm",
      "Sampling thickness: 0.1–1.5 mm (customizable up to 3 mm)",
      "Sampling size tolerance: ±0.2 mm",
      "Dimensions: 250 × 280 × 450 mm · ~20 kg",
    ],
    image: "/images/consumables.jpg",
  },
  {
    id: "ink-adhesion",
    name: "Liquid Ink Adhesion Fastness Tester",
    subcategory: "surface",
    tags: ["surface"],
    application:
      "Evaluates abrasion resistance, ink rub fastness, coating abrasion resistance, and durability of printed materials.",
    standards: ["GB/T 7706", "ASTM D5264", "TAPPI-UM486", "JIS 5071-1"],
    keySpecs: [
      "Rub speed: 21, 43, 85, 106 r/min adjustable",
      "Test range: 1–9999 cycles",
      "Rub load: GB 20N · ASTM 1810g / 4 lb",
      "Sample size: minimum 230 × 50 mm",
      "Rub stroke: 60 mm",
      "Dimensions: 318 × 276 × 530 mm · 25 kg",
    ],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "color-tester",
    name: "Paper and Board Color Tester",
    subcategory: "surface",
    tags: ["surface"],
    application:
      "Measures whiteness, yellowness, color, color difference, opacity, transparency, light scattering, light absorption, and ink absorbency.",
    standards: [
      "ISO 2469",
      "ISO 2470",
      "ISO 2471",
      "ISO 9416",
      "GB/T 7973",
      "GB/T 7974",
      "GB/T 1543",
      "GB/T 10339",
      "GB/T 12911",
      "GB/T 5950",
      "GB/T 8424.2",
    ],
    keySpecs: [
      "Integrating sphere diameter: 150 mm",
      "Aperture diameter: 25 mm",
      "Simulates D65 illuminant",
      "Sample test surface: ≥ Φ30 mm",
      "Thermal printer",
      "Dimensions: 260 × 370 × 430 mm · ~20 kg",
    ],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "smoothness",
    name: "Fully Automatic Smoothness Tester",
    subcategory: "surface",
    tags: ["surface"],
    application:
      "Measures smoothness of paper and paperboard based on Bekk-type smoothness testing principle.",
    standards: ["GB/T 456", "JJG62", "ISO 5627"],
    keySpecs: [
      "Measurement range: 1–99999 s",
      "Pressure: 100 ±2 kPa",
      "Test area: 10 ±0.05 cm²",
      "Stepper motor with high-precision force sensor",
      "Oil-free vacuum pump",
      "Large color touchscreen with thermal printer",
      "RS232 interface",
      "Dimensions: 370 × 330 × 390 mm · ≤29 kg",
    ],
    image: "/images/instrument-tensile.jpg",
  },

  // Basic Physical Property Testing
  {
    id: "halogen-moisture",
    name: "Halogen Moisture Tester",
    subcategory: "physical",
    tags: ["physical"],
    application:
      "Rapid moisture detection using halogen heating and thermogravimetric measurement.",
    standards: ["GB/T 25203", "ASTM T569"],
    keySpecs: [
      "Max weighing capacity: 110 g",
      "Readability: 1 mg",
      "Pan size: Φ90 mm",
      "Temperature range: 40–199°C",
      "Moisture range: 0.00%–100.00%",
      "Moisture readability: 0.01%",
      "Data storage: 15 sets",
      "Dimensions: 490 × 360 × 350 mm · 7.5 kg",
    ],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "thickness",
    name: "Thickness Tester for Plastics and Paper",
    subcategory: "physical",
    tags: ["physical"],
    application:
      "Measures thickness of paper, paperboard, hygiene paper, non-woven fabrics, corrugated board, films, mica sheets, and laminated materials.",
    standards: [
      "GB/T 6672",
      "GB/T 451.3",
      "QB/T 1055",
      "ISO 534",
      "GB/T 6547",
      "GB/T 24328.2",
    ],
    keySpecs: [
      "Measuring range: 0–4 mm",
      "Resolution: 0.001 mm or 0.01 mm (model-dependent)",
      "Accuracy: ±0.05%",
      "Contact pressure varies by material type",
      "Suitable for hygiene paper, packaging paper, coated paper, non-wovens, and films",
    ],
    image: "/images/instrument-tensile.jpg",
  },
  {
    id: "grammage",
    name: "Grammage Tester",
    subcategory: "physical",
    tags: ["physical"],
    application:
      "Measures basis weight / grammage of paper, paperboard, non-woven fabrics, films, textiles, and sheet materials.",
    standards: [
      "GB/T 451.2",
      "ISO 536",
      "QB/T 1671",
      "GB/T 460",
      "GB/T 1540",
      "GB/T 426",
    ],
    keySpecs: [
      "Sampling area: 100 cm²",
      "Area tolerance: ±0.35 cm²",
      "Cutting accuracy: ±0.1 mm",
      "Precision grammage sampler with high-precision balance",
      "Balance accuracy options: 0.01 g · 0.001 g · 0.0001 g",
    ],
    image: "/images/instrument-tensile.jpg",
  },
]
