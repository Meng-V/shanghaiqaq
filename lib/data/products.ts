// Static product catalogue data for Q & Q.
// Edit names, descriptions, and example product names here — pages read from these arrays.

export type ProductCategory = {
  id: string
  slug: string
  name: string
  shortName: string
  description: string
  examples: string[]
  image: string
  href?: string
  featured?: boolean
}

export const productCategories: ProductCategory[] = [
  {
    id: "testing-equipment",
    slug: "testing-equipment",
    name: "Testing Equipment",
    shortName: "Testing Equipment",
    description:
      "Paper, board, corrugated cardboard, printing, packaging, and laboratory testing instruments for quality-control applications.",
    examples: [
      "Bursting Strength Tester",
      "Compression & Stacking Strength Tester",
      "Vertical & Horizontal Tensile Testers",
      "Cobb Water Absorption Tester",
      "Crease Stiffness Tester",
      "Smoothness, Color, Grammage, Thickness Testers",
    ],
    image: "/images/instrument-tensile.jpg",
    href: "/products/testing-equipment",
    featured: true,
  },
  {
    id: "ai-visual-inspection",
    slug: "ai-visual-inspection",
    name: "AI Visual Inspection Systems",
    shortName: "AI Visual Inspection",
    description:
      "Production-line visual inspection systems for defect detection, quality monitoring, and inspection process improvement.",
    examples: [
      "Corrugated Board Sheet Counter",
      "Printing Plate Verification System",
      "Pouch Seal Inspection System",
      "Caps Inspection System",
    ],
    image: "/images/ai-inspection.jpg",
  },
  {
    id: "consumables",
    slug: "consumables",
    name: "Consumables",
    shortName: "Consumables",
    description:
      "Consumables and supporting materials for packaging, printing, die making, and converting workflows.",
    examples: [
      "Creasing Matrix (PVC, Resin, Pressboard, PET)",
      "Reversbent / Off-Centre / Corrugate Matrix",
      "Ejection Rubber (Sprint, Open Cell, Sponge)",
      "Patch Tape & Steel Shim Patch Tape",
    ],
    image: "/images/consumables.jpg",
  },
  {
    id: "pe-coated-paper",
    slug: "pe-coated-paper",
    name: "PE-Coated Paper",
    shortName: "PE-Coated Paper",
    description:
      "PE-coated paper and kraft paper materials for packaging and industrial use.",
    examples: [
      "White Kraft Paper",
      "Brown Kraft Paper",
      "Laminated Kraft Paper",
      "Boutique Kraft Paper with Aluminium Film",
      "Cup Base Paper",
      "Food Grade PE-Coated White Kraft Paper",
    ],
    image: "/images/pe-coated-paper.jpg",
  },
  {
    id: "die-making-materials",
    slug: "die-making-materials",
    name: "Die Making Materials",
    shortName: "Die Making Materials",
    description:
      "Materials and supplies for die making, cutting, creasing, and packaging converting applications.",
    examples: [
      "Rotary Die",
      "Die Making Materials",
      "Cutting / Creasing Support Materials",
    ],
    image: "/images/die-making.jpg",
  },
]

export type ComparisonRow = {
  productLine: string
  typicalUsers: string
  application: string
  exampleProducts: string
}

export const productComparison: ComparisonRow[] = [
  {
    productLine: "Testing Equipment",
    typicalUsers: "Laboratories, QC teams, packaging manufacturers",
    application: "Paper, board, carton, printability, physical property testing",
    exampleProducts: "Bursting tester, compression tester, Cobb tester, tensile tester",
  },
  {
    productLine: "AI Visual Inspection",
    typicalUsers: "Production lines, printing/packaging factories",
    application: "Defect detection and quality monitoring",
    exampleProducts: "Board counter, plate verification, pouch seal inspection",
  },
  {
    productLine: "Consumables",
    typicalUsers: "Die makers, converters, packaging producers",
    application: "Creasing, ejection, patching, sample preparation",
    exampleProducts: "Creasing matrix, rubber, patch tape",
  },
  {
    productLine: "PE-Coated Paper",
    typicalUsers: "Packaging producers, paper converters",
    application: "Food packaging and paper-based packaging",
    exampleProducts: "Kraft paper, cup base paper, PE-coated paper",
  },
  {
    productLine: "Die Making Materials",
    typicalUsers: "Die makers, packaging converters",
    application: "Cutting, creasing, rotary die production",
    exampleProducts: "Rotary die, die-making materials",
  },
]
