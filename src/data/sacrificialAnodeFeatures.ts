/**
 * Sacrificial Anode Product Features
 * Timeline/feature cards for the Sacrificial Anode product page
 */

export interface ProductFeatureCard {
  icon: string;
  iconClass: string;
  title: string;
  description: string;
}

export const sacrificialAnodeFeatures: ProductFeatureCard[] = [
  {
    icon: "/assets/images/icons/67a5d9d222a983bab418478b_Eye.svg",
    iconClass: "is-3",
    title: "Passive Protection",
    description:
      "No power required. Magnesium anode clamps directly to the suction line. When the system operates, condensation forms on both the anode and the coil, completing the galvanic circuit.",
  },
  {
    icon: "/assets/images/icons/67a5d9d2185cd7d0186c06d5_PencilRuler.svg",
    iconClass: "is-4",
    title: "Easy Installation",
    description:
      "Simple installation on the suction line—accessible without disassembling the air handler. No system modifications, no refrigerant handling, no electrical work. Straightforward for any qualified HVAC technician.",
  },
  {
    icon: "/assets/images/icons/67a5d9d12f72d4e411ce6975_Briefcase.svg",
    iconClass: "is-5",
    title: "Cost Effective",
    description:
      "The real cost of coil failure isn't just dollars—it's days. Even with warranty coverage, you face $850-$2,400 out-of-pocket for labor and refrigerant, plus 1-3 weeks without AC during peak summer waiting for parts and scheduling. CoilShield prevents that misery before it starts.",
  },
  {
    icon: "/assets/images/icons/67923077051a92ade116d406_Operations.svg",
    iconClass: "is-1",
    title: "<strong>10+ Year Lifespan</strong>",
    description:
      "Long-lasting protection that extends coil life well beyond typical replacement cycles. The same technology that has protected ships for 200 years. No maintenance except eventual anode replacement.",
  },
  {
    icon: "/assets/images/icons/67a5d9d19d4cad7f8e3b9fa7_Microscope.svg",
    iconClass: "is-2",
    title: "<strong>Prevents All Corrosion Types</strong>",
    description:
      "Protection against galvanic, pitting, crevice, and stress corrosion that destroys HVAC coils. Magnesium has a high driving voltage (-1.6V) that forces protective current through the system.",
  },
  {
    icon: "/assets/images/icons/67a5d9d1d28949eddb49e626_PresentationChart.svg",
    iconClass: "is-3",
    title: "<strong>Universal Compatibility</strong>",
    description:
      "Works with all coil types including copper, aluminum, and mixed-metal evaporator and condenser coils. Compatible with all HVAC systems from residential to commercial applications.",
  },
  {
    icon: "/assets/images/icons/67a5d9d11e3c0f1d82f36b3c_RocketLaunch.svg",
    iconClass: "is-4",
    title: "<strong>Proven Technology</strong>",
    description:
      "The global cathodic protection market exceeds $5 billion annually. This is proven engineering that prevents corrosion on trillions of dollars of infrastructure worldwide.",
  },
  {
    icon: "/assets/images/icons/67a5d9d11f63970c030a4ea2_Speedometer.svg",
    iconClass: "is-5",
    title: "<strong>Self-Regulating Protection</strong>",
    description:
      "Protection activates automatically when the coil is wet—which is exactly when corrosion occurs. Dry coil = no electrolyte = no corrosion = protection not needed. Wet coil = protection active.",
  },
];
