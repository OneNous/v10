import { getImage } from "@utils/getImage";
import type { Capability } from "../types";

export const capabilities: Capability[] = [
  {
    id: "billing",
    title: "Billing",
    icon: "/assets/images/icons/6752eb5f691796371f775ca9_Coins.svg",
    heading: "Real-Time Convergent Billing",
    description:
      "Instantaneous, accurate billing across all services and payment methods.",
    riveUrl:
      "/assets/images/graphics/67eabdea5fc6f62a25a5bf00_home___slider___billing.riv",
    riveAlignment: "bottomRight",
    imageUrl: getImage("graphics/67ac8e027344101ba0af66b0_Billing.png").src,
    iconWrap: "is-1",
  },
  {
    id: "charging",
    title: "Charging",
    icon: "/assets/images/icons/6752eb8f589e8997cda73fcb_Casg.svg",
    heading: "Online Charging System",
    description:
      "AI-powered insights that predict customer needs and drive personalized experiences.",
    riveUrl:
      "/assets/images/graphics/67eabde92e7cba31540a8e35_home___slider___charging.riv",
    riveAlignment: "center",
    imageUrl:
      "/assets/images/icons/67ac8de1570ae710e8884f3c_ChargingSystem.svg",
    iconWrap: "is-2",
    visualClass: "is-1",
  },
  {
    id: "catalog",
    title: "Catalog",
    icon: "/assets/images/icons/6752eb8f355c535a4270b03c_Stack.svg",
    heading: "Product Catalog",
    description:
      "Intuitive tools that empower customers to manage their accounts with ease, freeing up your team.",
    riveUrl:
      "/assets/images/graphics/67eabdeaa347f433602c4709_home___slider___plans.riv",
    riveAlignment: "center",
    imageUrl: "/assets/images/icons/67ac8f1bd1aa59a77615b5c8_Cataloog.svg",
    iconWrap: "is-3",
    visualClass: "is-1",
  },
  {
    id: "events",
    title: "Events",
    icon: "/assets/images/icons/6752eb8fa121f6a1309c0af2_Atom.svg",
    heading: "Event Management",
    description:
      "Build lasting, profitable relationships through personalized interactions, targeted campaigns, and data-driven insights.",
    riveUrl:
      "/assets/images/graphics/67eabdead08a42e296634422_home___slider___event.riv",
    riveAlignment: "center",
    imageUrl: "/assets/images/icons/67ac8f4bec87e498233d301c_Events.svg",
    iconWrap: "is-4",
    visualClass: "is-1",
  },
];
