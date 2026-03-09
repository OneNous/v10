import { getImage } from "@utils/getImage";
import type { StickyCard } from "@/types";

export const iccpStickyCards: StickyCard[] = [
  {
    number: "01",
    title: "Real-Time Monitoring",
    description:
      "Advanced monitoring system tracks protection status and performance metrics in real-time.",
    imageUrl: "/assets/images/icons/67aded55f11b86414d1dca7a_Enablement.svg",
    mobileImageUrl:
      "/assets/images/icons/67aded54bb601eb19c12c714_EnablementMob.svg",
    riveUrl:
      "/assets/images/graphics/67eabdfb3bb7821ba4c09216_home___stack___dashboards_final.riv",
    reversed: false,
  },
  {
    number: "02",
    title: "Professional Installation",
    description:
      "Certified technicians handle complete installation, configuration, and system calibration for optimal performance.<br/>",
    imageUrl: "/assets/images/icons/67ad0ce120f0484afb8eabd1_Onboarding.svg",
    mobileImageUrl:
      "/assets/images/icons/67ad0cdf7477dad16ad97f59_OnboardingMob.svg",
    riveUrl:
      "/assets/images/graphics/67eabdfc4740322102620c37_home___stack___userinterface.riv",
    reversed: true,
    reversedClasses: "w-variant-0f6abc13-ca37-bab0-64f8-c6a15f5afa6d",
  },
  {
    number: "03",
    title: "Ongoing Support",
    description:
      "Comprehensive warranty coverage with 24/7 technical support and proactive monitoring to ensure continuous protection.<br/>",
    imageUrl: getImage("graphics/Training (1).webp").src,
    mobileImageUrl: getImage(
      "graphics/67da991d7b9634ad572cb8d3_TrainingMob.webp",
    ).src,
    riveUrl:
      "/assets/images/graphics/67eabe04a9adbc4bb69179e2_home___bento___performance.riv",
    reversed: false,
  },
];
