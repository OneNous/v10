import { getImage } from "@utils/getImage";
import type { Feature } from "../types";

export const features: Feature[] = [
  {
    number: "01",
    title: "Powerful<br />Self-Service Tools",
    titleStyle: "",
    description:
      "Customer self-management for reduced support costs and increased satisfaction.<br />",
    riveUrl:
      "/assets/images/graphics/67ed2478edc45f9d6824a0f1_home___stack___customers.riv",
    imageUrl: getImage("graphics/67aca073f49d1689e4f5509f_SubsMob.webp").src,
    reversed: false,
  },
  {
    number: "02",
    title: "Customizable Dashboards",
    titleStyle: "width: 10ch",
    description: "Tailored information access for optimal efficiency.<br />",
    riveUrl:
      "/assets/images/graphics/67eabdfb3bb7821ba4c09216_home___stack___dashboards_final.riv",
    imageUrl:
      "/assets/images/icons/67aca1a49af23e65004d6a82_DashboardMobile.svg",
    reversed: true,
    reversedClasses:
      "normal-reversed normal-reversed-2 normal-reversed-3 normal-reversed-4 normal-reversed-5 normal-reversed-6",
  },
  {
    number: "03",
    title: "Intuitive User Interface",
    titleStyle: "width: 10ch",
    description:
      "Easy navigation and user-friendly workflows for faster business growth.<br />",
    riveUrl:
      "/assets/images/graphics/67eabdfc4740322102620c37_home___stack___userinterface.riv",
    imageUrl: "/assets/images/icons/67aca4a444bf0669fefb3933_InterfaceMob.svg",
    reversed: false,
  },
  {
    number: "04",
    title: "Automated Workflows",
    titleStyle: "width: 10ch",
    description:
      "Streamlined processes and elimination of manual tasks for strategic focus.<br />",
    riveUrl:
      "/assets/images/graphics/67eabdfb5cec85cbd9a56fd5_home___stack___dunning (1).riv",
    imageUrl: "/assets/images/icons/67acad12b063f59696357c79_DunningMob.svg",
    reversed: true,
    reversedClasses:
      "normal-reversed-9 normal-reversed-10 normal-reversed-11 normal-reversed-12 normal-reversed-13 normal-reversed-14",
  },
];
