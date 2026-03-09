/**
 * Sacrificial Anode Timeline Cards Data
 * Cards for the horizontal scrolling timeline in Sacrificial Anode hero section
 */

export interface SacrificialAnodeTimelineCard {
  icon: string;
  iconClass: string;
  title: string;
  description: string;
}

export const sacrificialAnodeTimelineCards: SacrificialAnodeTimelineCard[] = [
  {
    icon: "/assets/images/icons/67a5d9d222a983bab418478b_Eye.svg",
    iconClass: "is-3",
    title: "Vision Alignment",
    description:
      "Your goals and vision take center stage, shaping the entire strategy.",
  },
  {
    icon: "/assets/images/icons/67a5d9d2185cd7d0186c06d5_PencilRuler.svg",
    iconClass: "is-4",
    title: "Technical Blueprint",
    description:
      "A custom solution is designed, encompassing network infrastructure and vital systems.",
  },
  {
    icon: "/assets/images/icons/67a5d9d12f72d4e411ce6975_Briefcase.svg",
    iconClass: "is-5",
    title: "Partnership & Compliance",
    description:
      "Contracts and legal complexities are handled with expertise, ensuring full compliance.",
  },
  {
    icon: "/assets/images/icons/67923077051a92ade116d406_Operations.svg",
    iconClass: "is-1",
    title: "<strong>Platform Setup</strong>",
    description:
      "Your MVNO platform is configured with your branding, products, and customer portal, ready to go.",
  },
  {
    icon: "/assets/images/icons/67a5d9d19d4cad7f8e3b9fa7_Microscope.svg",
    iconClass: "is-2",
    title: "<strong>Testing & Quality Assurance</strong>",
    description: "Rigorous testing guarantees a smooth and successful launch.",
  },
  {
    icon: "/assets/images/icons/67a5d9d1d28949eddb49e626_PresentationChart.svg",
    iconClass: "is-3",
    title: "<strong>Training & Knowledge Transfer</strong>",
    description:
      "Your team gains the knowledge and tools for confident MVNO management.",
  },
  {
    icon: "/assets/images/icons/67a5d9d11e3c0f1d82f36b3c_RocketLaunch.svg",
    iconClass: "is-4",
    title: "<strong>Launch & Market Entry</strong>",
    description:
      "A seamless go-live is orchestrated, with full support for a strong market entry.",
  },
  {
    icon: "/assets/images/icons/67a5d9d11f63970c030a4ea2_Speedometer.svg",
    iconClass: "is-5",
    title: "<strong>Ongoing Optimization:</strong>",
    description:
      "Continuous support and optimization help you achieve sustained growth and success.",
  },
];
