/**
 * Sacrificial Anode Bento Cards
 * Product benefits displayed in bento grid layout
 */

import { getImage } from "@utils/getImage";
import type { BentoCard } from "../types";

export const sacrificialAnodeBentoCards: BentoCard[] = [
  {
    row: 1,
    col: "33",
    title: "No Power Required",
    description:
      "Passive protection system works automatically. Magnesium anode clamps directly to the suction line. When the system operates, condensation forms on both the anode and the coil. The condensate acts as an electrolyte, completing the galvanic circuit.",
    riveUrl:
      "/assets/images/graphics/67eabe04512ce29a391f1c8f_home___bento___launch.riv",
    imageUrl: "/assets/images/icons/67ac7c3f85e907f8edb90b8b_LaunchBento.svg",
  },
  {
    row: 1,
    col: "66",
    title: "<strong>Self-Regulating Protection</strong>",
    description:
      "Protection activates automatically when the coil is wet—which is exactly when corrosion occurs. Dry coil = no electrolyte = no corrosion = protection not needed. Wet coil = electrolyte present = corrosion possible = protection active. The system is inherently self-regulating.",
    riveUrl: "/assets/images/graphics/home___bento___business_plan (1).riv",
    imageUrl: "/assets/images/icons/67ac7bd0f7cbce9d93123833_BP mobile.svg",
    wrapperClass: "is-bigger",
  },
  {
    row: 2,
    col: "66",
    title: "<strong>Prevents Galvanic Corrosion</strong>",
    description:
      "Magnesium's high driving voltage (-1.6V) forces protective current through the system. The coil becomes cathodic (protected); the anode becomes anodic (sacrificial). Corrosion attacks the replaceable anode instead of your irreplaceable coil. No power required. No maintenance except eventual anode replacement.",
    riveUrl:
      "/assets/images/graphics/67eabe04a9adbc4bb69179e2_home___bento___performance.riv",
    imageUrl:
      "/assets/images/icons/67ac7f33c64c18598e9358be_Performance Mobile.svg",
    wrapperClass: "is-bigger",
  },
  {
    row: 2,
    col: "33",
    title: "<strong>Affordable Protection</strong>",
    description:
      "Cost-effective solution that prevents expensive coil replacements. Save $850-$2,400 in out-of-pocket costs even with warranty coverage. Avoid 1-3 weeks without AC during the hottest part of the year. The math is simple: prevention beats replacement.",
    riveUrl:
      "/assets/images/graphics/67eba32013c4292f5dbd55b0_home___bento___cost (2).riv",
    imageUrl: "/assets/images/icons/67ac802e9b2b1323a3ce791e_Metric.svg",
  },
  {
    row: 3,
    col: "33",
    title: "<strong>10+ Year Protection</strong>",
    description:
      "Long-lasting sacrificial anode provides continuous protection for over a decade. The same technology that's protected ships for 200 years. No maintenance except eventual anode replacement. Protection scales with need.",
    riveUrl:
      "/assets/images/graphics/67eabe044ccd47ce4732cded_home___bento___chat (2).riv",
    imageUrl: getImage("graphics/67ad2c16477bce360a1f5e32_ChatMob.webp").src,
  },
  {
    row: 3,
    col: "66",
    title: "<strong>Universal Compatibility</strong>",
    description:
      "Works with all coil types and HVAC systems from residential to commercial applications. Compatible with aluminum, copper, and mixed-metal coils. No system modifications required. Straightforward installation for any qualified HVAC technician.",
    riveUrl:
      "/assets/images/graphics/67eabe04b8befb8a3707dc96_home___bento___flexibility.riv",
    imageUrl:
      "/assets/images/icons/67ac8744fcbaf9f6c913621a_FlexibilityMob.svg",
    wrapperClass: "is-bigger",
  },
];
