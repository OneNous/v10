/**
 * CoilShield Benefits Data - Corrosion Types
 * Shows the 4 main corrosion threats that CoilShield protects against
 */

import { getImage } from "@utils/getImage";
import type { Capability } from "../types";

export const benefits: Capability[] = [
  {
    id: "galvanic-corrosion",
    title: "Galvanic Corrosion",
    icon: "/assets/images/icons/6752eb5f691796371f775ca9_Coins.svg",
    heading: "Galvanic Corrosion",
    description:
      "When copper and aluminum meet with moisture, an electrochemical reaction rapidly destroys the aluminum at every joint. CoilShield's cathodic protection reverses this process.",
    riveUrl:
      "/assets/images/graphics/67eabdea5fc6f62a25a5bf00_home___slider___billing.riv",
    riveAlignment: "bottomRight",
    imageUrl: getImage("graphics/67ac8e027344101ba0af66b0_Billing.png").src,
    iconWrap: "is-1",
  },
  {
    id: "formicary-corrosion",
    title: "Formicary Corrosion",
    icon: "/assets/images/icons/6752eb8f355c535a4270b03c_Stack.svg",
    heading: "Formicary Corrosion",
    description:
      "Microscopic tunnels branch through copper like ant colonies. VOCs from new construction and spray foam create acidic vapors that attack coils. Our continuous protection stops it from starting.",
    riveUrl:
      "/assets/images/graphics/67eabde92e7cba31540a8e35_home___slider___charging.riv",
    riveAlignment: "center",
    imageUrl: "/assets/images/icons/67ac8f1bd1aa59a77615b5c8_Cataloog.svg",
    iconWrap: "is-2",
    visualClass: "is-1",
  },
  {
    id: "acidic-attack",
    title: "Acidic Attack",
    icon: "/assets/images/icons/6752eb8f589e8997cda73fcb_Casg.svg",
    heading: "Acidic Attack",
    description:
      "VOCs from cleaning products and building materials form acids that eat through metal. We neutralize the corrosion potential before damage occurs.",
    riveUrl:
      "/assets/images/graphics/67eabdeaa347f433602c4709_home___slider___plans.riv",
    riveAlignment: "center",
    imageUrl:
      "/assets/images/icons/67ac8de1570ae710e8884f3c_ChargingSystem.svg",
    iconWrap: "is-3",
    visualClass: "is-1",
  },
  {
    id: "environmental-stress",
    title: "Environmental Stress",
    icon: "/assets/images/icons/6752eb8fa121f6a1309c0af2_Atom.svg",
    heading: "Environmental Stress",
    description:
      "Humidity, temperature cycles, and wet/dry conditions accelerate corrosion. CoilShield provides constant protection regardless of climate or operating hours.",
    riveUrl:
      "/assets/images/graphics/67eabdead08a42e296634422_home___slider___event.riv",
    riveAlignment: "center",
    imageUrl: "/assets/images/icons/67ac8f4bec87e498233d301c_Events.svg",
    iconWrap: "is-4",
    visualClass: "is-1",
  },
];
