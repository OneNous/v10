/**
 * Key Insights
 * Page-specific CoilShield insights (industry stats and value proposition)
 */

export interface KeyInsight {
  title: string;
  metric: string;
  description: string;
}

/** Default/generic insights (fallback) */
export const keyInsights: KeyInsight[] = [
  {
    title: "Corrosion Drives Failures",
    metric: "40%",
    description:
      "Corrosion is a leading cause of premature HVAC evaporator coil failure, driving unnecessary replacements across residential and commercial systems.",
  },
  {
    title: "Replacement Costs Add Up",
    metric: "$2.4K",
    description:
      "Out-of-pocket coil replacement costs can reach $2,400 even with warranty—plus 1–3 weeks without AC during peak cooling season.",
  },
  {
    title: "Proven Technology",
    metric: "200+",
    description:
      "Cathodic protection has protected ships and pipelines for over 200 years. CoilShield brings that same proven technology to your HVAC coils.",
  },
];

/** Sacrificial Anode page – passive, economical, easy install */
export const keyInsightsSacrificialAnode: KeyInsight[] = [
  {
    title: "No Power Required",
    metric: "0",
    description:
      "Passive protection. The magnesium anode and coil form a galvanic cell when condensation is present—the same principle that has protected ships for 200 years. No electrical connection, no ongoing power cost.",
  },
  {
    title: "Install in Under an Hour",
    metric: "1 hr",
    description:
      "Installation on the suction line without disassembling the air handler. No refrigerant handling, no system modifications. Straightforward for any qualified HVAC technician.",
  },
  {
    title: "Cost-Effective Protection",
    metric: "1 yr",
    description:
      "Economical one-year anode lifespan with simple replacement. Avoid $850–$2,400 in out-of-pocket coil replacement costs and 1–3 weeks without AC during peak season.",
  },
];

/** ICCP Device page – active, precise, commercial/industrial */
export const keyInsightsICCP: KeyInsight[] = [
  {
    title: "Precise Control",
    metric: "100%",
    description:
      "Adjustable current output lets you fine-tune protection for your environment and system size. Real-time monitoring via reference electrode ensures consistent protection.",
  },
  {
    title: "Multi-Coil Coverage",
    metric: "10+",
    description:
      "ICCP can protect larger surface areas and multiple coils from a single controller. Ideal for multi-unit installations and large commercial or industrial systems.",
  },
  {
    title: "Critical Applications",
    metric: "24/7",
    description:
      "Built for commercial and industrial HVAC where downtime isn’t an option. Continuous monitoring and automatic adjustment keep protection levels optimal around the clock.",
  },
];

/** How It Works (EMS) page – science, electrochemistry, education */
export const keyInsightsHowItWorks: KeyInsight[] = [
  {
    title: "Corrosion Drives Failures",
    metric: "40%",
    description:
      "Corrosion is a leading cause of premature HVAC evaporator coil failure. Galvanic, formicary, pitting, and stress corrosion all threaten coil life—cathodic protection addresses them at the source.",
  },
  {
    title: "Replacement Costs Add Up",
    metric: "$2.4K",
    description:
      "Out-of-pocket coil replacement can reach $2,400 even with warranty—plus 1–3 weeks without AC. Understanding the electrochemistry of protection helps you avoid that cost and downtime.",
  },
  {
    title: "Proven Electrochemistry",
    metric: "200+",
    description:
      "Cathodic protection relies on the same electrochemical principles established by Faraday. CoilShield applies this proven science specifically to HVAC coil corrosion prevention.",
  },
];

/** MVNO / solutions launchpad page */
export const keyInsightsMVNO: KeyInsight[] = [
  {
    title: "Simple, Seamless, Successful",
    metric: "3",
    description:
      "CoilShield brings proven cathodic protection to your HVAC journey—sacrificial anode for residential and light commercial, ICCP for critical and industrial applications.",
  },
  {
    title: "Prevention Beats Replacement",
    metric: "10+",
    description:
      "Extend coil life by 10+ years with technology that has protected infrastructure worldwide. Never spend two weeks without AC or write a four-figure check for labor and refrigerant.",
  },
  {
    title: "Engineered for Facility Managers",
    metric: "100%",
    description:
      "From installation guides to technical specs and maintenance care, CoilShield provides the expertise, technology, and support to protect your HVAC investment with confidence.",
  },
];
