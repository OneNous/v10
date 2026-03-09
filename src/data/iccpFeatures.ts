/**
 * ICCP Product Features
 * Timeline/feature cards for the ICCP Device product page
 */

export interface ProductFeatureCard {
  icon: string;
  iconClass: string;
  title: string;
  description: string;
}

export const iccpFeatures: ProductFeatureCard[] = [
  {
    icon: "/assets/images/icons/67a5d9d222a983bab418478b_Eye.svg",
    iconClass: "is-3",
    title: "Active Protection",
    description:
      "Impressed current cathodic protection provides precise, adjustable protection. The controller monitors protection levels via reference electrode and regulates DC current to maintain optimal protection.",
  },
  {
    icon: "/assets/images/icons/67a5d9d2185cd7d0186c06d5_PencilRuler.svg",
    iconClass: "is-4",
    title: "Precise Control",
    description:
      "Adjustable current output allows fine-tuning protection levels for your specific environment and system size. Real-time monitoring ensures consistent protection.",
  },
  {
    icon: "/assets/images/icons/67a5d9d12f72d4e411ce6975_Briefcase.svg",
    iconClass: "is-5",
    title: "Commercial Grade",
    description:
      "Designed for larger commercial and industrial HVAC systems where passive protection may not be sufficient. Ideal for aggressive environments and critical applications.",
  },
  {
    icon: "/assets/images/icons/67923077051a92ade116d406_Operations.svg",
    iconClass: "is-1",
    title: "<strong>Extended Protection Range</strong>",
    description:
      "ICCP systems can protect larger surface areas and multiple coils from a single controller. Perfect for multi-unit installations and large commercial systems.",
  },
  {
    icon: "/assets/images/icons/67a5d9d19d4cad7f8e3b9fa7_Microscope.svg",
    iconClass: "is-2",
    title: "<strong>Real-Time Monitoring</strong>",
    description:
      "Built-in reference electrode continuously monitors protection levels. Controller automatically adjusts output to maintain optimal cathodic protection.",
  },
  {
    icon: "/assets/images/icons/67a5d9d1d28949eddb49e626_PresentationChart.svg",
    iconClass: "is-3",
    title: "<strong>Inert Titanium Anode</strong>",
    description:
      "Non-sacrificial titanium anode with mixed metal oxide coating provides long service life without degradation. Industrial-grade materials for demanding applications.",
  },
  {
    icon: "/assets/images/icons/67a5d9d11e3c0f1d82f36b3c_RocketLaunch.svg",
    iconClass: "is-4",
    title: "<strong>Professional Installation</strong>",
    description:
      "Our certified technicians handle complete installation and commissioning. System calibrated for your specific environment and protection requirements.",
  },
  {
    icon: "/assets/images/icons/67a5d9d11f63970c030a4ea2_Speedometer.svg",
    iconClass: "is-5",
    title: "<strong>200 Years of Proven Technology</strong>",
    description:
      "ICCP is the same technology protecting pipelines, ships, and critical infrastructure worldwide. Now available for your commercial HVAC investment.",
  },
];
