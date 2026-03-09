/**
 * How It Works Benefits
 * Replaces MVNO launchpad bento cards with CoilShield benefits
 */

import { getImage } from "@utils/getImage";
import type { BentoCard } from "../types";

export const howItWorksBenefits: BentoCard[] = [
  {
    row: 1,
    col: "33",
    title: "Passive Protection",
    description:
      "Sacrificial anode systems work automatically with no power required.",
    riveUrl:
      "/assets/images/graphics/67eabe04512ce29a391f1c8f_home___bento___launch.riv",
    imageUrl: "/assets/images/icons/67ac7c3f85e907f8edb90b8b_LaunchBento.svg",
  },
  {
    row: 1,
    col: "66",
    title: "<strong>Active Control</strong>",
    description:
      "ICCP systems provide precise, adjustable protection with real-time monitoring for critical applications.",
    riveUrl: "/assets/images/graphics/home___bento___business_plan (1).riv",
    imageUrl: "/assets/images/icons/67ac7bd0f7cbce9d93123833_BP mobile.svg",
    wrapperClass: "is-bigger",
  },
  {
    row: 2,
    col: "66",
    title: "<strong>Prevents All Corrosion Types</strong>",
    description:
      "Protection against galvanic, pitting, crevice, and stress corrosion that destroys HVAC coils.",
    riveUrl:
      "/assets/images/graphics/67eabe04a9adbc4bb69179e2_home___bento___performance.riv",
    imageUrl:
      "/assets/images/icons/67ac7f33c64c18598e9358be_Performance Mobile.svg",
    wrapperClass: "is-bigger",
  },
  {
    row: 2,
    col: "33",
    title: "<strong>10+ Year Lifespan</strong>",
    description:
      "Long-lasting protection that extends coil life well beyond typical replacement cycles.",
    riveUrl:
      "/assets/images/graphics/67eba32013c4292f5dbd55b0_home___bento___cost (2).riv",
    imageUrl: "/assets/images/icons/67ac802e9b2b1323a3ce791e_Metric.svg",
  },
  {
    row: 3,
    col: "33",
    title: "<strong>Beyond Warranty</strong>",
    description:
      "Protection that goes where warranties won't—especially in coastal, pool, and agricultural environments where manufacturers exclude coverage.",
    riveUrl:
      "/assets/images/graphics/67eabe044ccd47ce4732cded_home___bento___chat (2).riv",
    imageUrl: getImage("graphics/67ad2c16477bce360a1f5e32_ChatMob.webp").src,
  },
  {
    row: 3,
    col: "66",
    title: "<strong>Universal Compatibility</strong>",
    description:
      "Works with all coil types and HVAC systems, from residential to commercial installations.",
    riveUrl:
      "/assets/images/graphics/67eabe04b8befb8a3707dc96_home___bento___flexibility.riv",
    imageUrl:
      "/assets/images/icons/67ac8744fcbaf9f6c913621a_FlexibilityMob.svg",
    wrapperClass: "is-bigger",
  },
];
