/**
 * Shop segment configuration for tabbed layout
 * Maps internal category keys to user-facing labels and descriptions
 */

export interface SegmentConfig {
  id: string;
  label: string;
  description: string;
  /** Internal shopifyHandle used to match products */
  shopifyHandle: string;
}

export const SEGMENT_ORDER: SegmentConfig[] = [
  {
    id: "residential",
    label: "Residential",
    description:
      "Protect your home HVAC system with our passive sacrificial anode technology. No power required, easy to install, and engineered to extend coil life by 10+ years.",
    shopifyHandle: "residential-anode",
  },
  {
    id: "commercial",
    label: "Commercial",
    description:
      "Industrial-grade anodes designed for rooftop units and large commercial HVAC systems. Built to withstand demanding environments and prevent costly coil replacements.",
    shopifyHandle: "commercial-anode",
  },
  {
    id: "industrial",
    label: "Industrial",
    description:
      "Our flagship ICCP device provides active cathodic protection with real-time monitoring and adjustable current control for critical infrastructure and large-scale facilities.",
    shopifyHandle: "iccp-device",
  },
  {
    id: "ductless",
    label: "Ductless",
    description:
      "Purpose-built for ductless and minisplit systems. Compact design fits snugly against the coil to deliver consistent corrosion protection without impeding airflow.",
    shopifyHandle: "minisplit-anode",
  },
];
