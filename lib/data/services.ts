// Static services data for /services page.

export type Service = {
  id: string
  title: string
  description: string
  icon:
    | "search"
    | "flask"
    | "shield"
    | "scan"
    | "settings"
    | "fileText"
    | "wrench"
    | "handshake"
}

export const services: Service[] = [
  {
    id: "sourcing",
    title: "Product Sourcing & Supply",
    description:
      "We help customers source packaging, paper, testing, AI inspection, consumable, PE-coated paper, and die-making related products.",
    icon: "search",
  },
  {
    id: "selection",
    title: "Testing Equipment Selection",
    description:
      "We help customers identify suitable instruments based on material type, application, test method, required standards, sample size, and laboratory workflow.",
    icon: "flask",
  },
  {
    id: "standards",
    title: "Standards-Oriented Product Matching",
    description:
      "We support product matching around ISO, GB/T, TAPPI, ASTM, JIS, and related testing standards.",
    icon: "shield",
  },
  {
    id: "ai-inspection",
    title: "AI Visual Inspection Solution Support",
    description:
      "We support visual inspection solution planning for production-line defect detection, counting, seal inspection, printing plate verification, and packaging quality control.",
    icon: "scan",
  },
  {
    id: "configuration",
    title: "Custom Configuration & Accessories",
    description:
      "We help customers evaluate optional accessories, sample cutters, software, communication interfaces, test ranges, and customized fixtures.",
    icon: "settings",
  },
  {
    id: "documentation",
    title: "Technical Documentation & Datasheet Support",
    description:
      "We provide catalogue information, product specifications, standards references, and individual datasheets for procurement and technical review.",
    icon: "fileText",
  },
  {
    id: "installation",
    title: "Installation and Operation Guidance",
    description:
      "We support customers with basic operation guidance, test workflow discussion, software/data output questions, and instrument use cases.",
    icon: "wrench",
  },
  {
    id: "long-term",
    title: "Long-Term Supplier Support",
    description:
      "We support long-term communication for repeat orders, consumables, accessories, replacement parts, and product availability.",
    icon: "handshake",
  },
]

export const workflowSteps = [
  {
    step: "01",
    title: "Understand application",
    description:
      "We start with your material type, test method, target standards, throughput, and existing lab workflow.",
  },
  {
    step: "02",
    title: "Match product or solution",
    description:
      "We propose suitable instruments, inspection systems, or supply materials with relevant accessories and configurations.",
  },
  {
    step: "03",
    title: "Provide specifications and quotation support",
    description:
      "We share datasheets, standards references, and quotation details for procurement and technical review.",
  },
  {
    step: "04",
    title: "Support delivery, setup, and follow-up communication",
    description:
      "We coordinate delivery, basic setup guidance, and long-term communication for parts, consumables, and repeat supply.",
  },
]

export const typicalCustomers = [
  "Paper mills",
  "Carton and corrugated packaging manufacturers",
  "Printing and packaging companies",
  "Quality-control laboratories",
  "Research institutions",
  "Food and consumer packaging producers",
]
