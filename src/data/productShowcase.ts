/**
 * Product Showcase Features
 * CoilShield product showcase with value proposition messaging
 */

import { getImage } from "@utils/getImage";
import type { Feature } from "../types";

export const productShowcase: Feature[] = [
  {
    number: "01",
    title: "Sacrificial<br />Anode System",
    titleStyle: "",
    description:
      "Economical passive protection that prevents coil corrosion with no power required. Magnesium anode has an electrochemical potential of -1.6 volts, making it strongly 'anodic' compared to both aluminum and copper. The same technology that's protected ships for 200 years. Perfect for residential and light commercial applications.<br />",
    imageUrl: getImage("graphics/67aca073f49d1689e4f5509f_SubsMob.webp").src,
    reversed: false,
  },
  {
    number: "02",
    title: "ICCP Device",
    titleStyle: "width: 10ch",
    description:
      "Professional-grade active protection with adjustable current and real-time monitoring. For larger systems or more aggressive environments where precise control is essential. Inert titanium anode connects to the refrigerant system. Controller monitors protection levels via reference electrode. Ideal for critical commercial and industrial facilities.<br />",
    imageUrl:
      "/assets/images/icons/67aca1a49af23e65004d6a82_DashboardMobile.svg",
    reversed: true,
    reversedClasses:
      "normal-reversed normal-reversed-2 normal-reversed-3 normal-reversed-4 normal-reversed-5 normal-reversed-6",
  },
  {
    number: "03",
    title: "Easy Installation",
    titleStyle: "width: 10ch",
    description:
      "Simple installation on the suction line—the large copper pipe that carries cold refrigerant vapor from your evaporator coil back to the outdoor unit. Accessible without disassembling the air handler. No system modifications, no refrigerant handling, no electrical work (for sacrificial systems). Comprehensive guides included.<br />",
    imageUrl: "/assets/images/icons/67aca4a444bf0669fefb3933_InterfaceMob.svg",
    reversed: false,
  },
  {
    number: "04",
    title: "10+ Year Protection",
    titleStyle: "width: 10ch",
    description:
      "Long-lasting protection that extends coil life well beyond typical replacement cycles. Prevent $850-$2,400 in out-of-pocket costs even with warranty coverage. Avoid 1-3 weeks without AC during the hottest part of the year. The same technology protecting trillions of dollars of infrastructure worldwide.<br />",
    imageUrl: "/assets/images/icons/67acad12b063f59696357c79_DunningMob.svg",
    reversed: true,
    reversedClasses:
      "normal-reversed-9 normal-reversed-10 normal-reversed-11 normal-reversed-12 normal-reversed-13 normal-reversed-14",
  },
];
