import type { Client } from "../types";
import { getImage } from "@utils/getImage";

export const clients: Client[] = [
  {
    name: "Coastal Facility",
    logo: getImage("graphics/67e1212ca4365330f663f8c0_Melita Study.png"),
    link: "/clients/coastal-facility",
    hasStudy: false,
  },
  {
    name: "Agricultural Operation",
    logo: getImage("graphics/67e11b39b648a9728ded24e9_Tele.png"),
    link: "/clients/agricultural-operation",
    hasStudy: true,
  },
  {
    name: "Houston Residential",
    logo: getImage("graphics/6752d7db38482a35156c0fd4_Equitel.png"),
    link: "/clients/houston-residential",
    hasStudy: false,
  },
  {
    name: "Commercial Portfolio",
    logo: getImage("graphics/6752d7e52ad7b45b19c8cb31_Carrefour.png"),
    link: "/clients/commercial-portfolio",
    hasStudy: false,
  },
  {
    name: "New Construction",
    logo: getImage("graphics/6752d7ec4783956b48bb26c3_UNDO.png"),
    link: "/clients/new-construction",
    hasStudy: false,
  },
  {
    name: "Hotel Chain",
    logo: getImage("graphics/6752dcc91b9e40ea2fe682a1_VooWhite.png"),
    link: "/clients/hotel-chain",
    hasStudy: false,
  },
  {
    name: "Multi-Unit Complex",
    logo: getImage("graphics/6752d7f971d47e77229e13e4_Telenet.png"),
    link: "/clients/multi-unit-complex",
    hasStudy: false,
  },
  {
    name: "Restaurant Chain",
    logo: getImage("graphics/6757fcf094067954377090eb_Orange-white.png"),
    link: "/clients/restaurant-chain",
    hasStudy: false,
  },
  {
    name: "Indoor Pool Facility",
    logo: getImage("graphics/6752d80720f8115ea3543b4d_Airtel.png"),
    link: "/clients/indoor-pool-facility",
    hasStudy: false,
  },
  {
    name: "School District",
    logo: getImage("graphics/6752d80e4783956b48bb3cc9_Neibo.png"),
    link: "/clients/school-district",
    hasStudy: false,
  },
  {
    name: "Healthcare Facility",
    logo: getImage("graphics/6752d814fa6a47810cc73593_Vodaphone.png"),
    link: "/clients/healthcare-facility",
    hasStudy: true,
  },
  {
    name: "Data Center",
    logo: getImage("graphics/6752d81b86a183f92de1918b_Daily Telecom.png"),
    link: "/clients/data-center",
    hasStudy: false,
  },
  {
    name: "HVAC Contractor",
    logo: getImage("graphics/6752d8226eba80a169b7ce36_Optima.png"),
    link: "/clients/hvac-contractor",
    hasStudy: false,
  },
  {
    name: "Manufacturing Facility",
    logo: getImage("graphics/6752d82a1ee6f65950137fe4_UnoMobile.png"),
    link: "/clients/manufacturing-facility",
    hasStudy: false,
  },
];
