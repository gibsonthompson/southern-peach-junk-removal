import type { IconName } from "@/components/icons";

// "What we haul" grid. Each links to its sub-service page.
export type HaulItem = { label: string; icon: IconName; slug: string };

export const haulItems: HaulItem[] = [
  { label: "Furniture", icon: "sofa", slug: "furniture-removal" },
  { label: "Appliances", icon: "fridge", slug: "appliance-removal" },
  { label: "Mattresses", icon: "mattress", slug: "mattress-removal" },
  { label: "Estate Cleanouts", icon: "house", slug: "estate-cleanouts" },
  { label: "Eviction & Foreclosure", icon: "clipboard", slug: "eviction-foreclosure-cleanouts" },
  { label: "Garage Cleanouts", icon: "garage", slug: "garage-cleanouts" },
  { label: "Construction Debris", icon: "debris", slug: "construction-debris-removal" },
  { label: "Yard & Storm Debris", icon: "leaf", slug: "yard-storm-debris-removal" },
  { label: "Hot Tubs", icon: "tub", slug: "hot-tub-removal" },
  { label: "E-Waste", icon: "monitor", slug: "e-waste-removal" },
];
