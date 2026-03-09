# SVG and Image Inventory

Complete inventory of all SVGs and images referenced in the site code, with file locations and context.

---

## 1. Favicons & app icons

| Asset                   | Used in                                                       | Line        | Purpose          |
| ----------------------- | ------------------------------------------------------------- | ----------- | ---------------- |
| `/favicon.svg`          | `BaseLayout.astro`, `AuthLayout.astro`, `ContactLayout.astro` | 105, 38, 58 | Favicon          |
| `/favicon-32x32.png`    | `BaseLayout.astro`, `AuthLayout.astro`, `ContactLayout.astro` | 106, 39, 59 | Favicon 32×32    |
| `/favicon-16x16.png`    | `BaseLayout.astro`, `AuthLayout.astro`, `ContactLayout.astro` | 107, 40, 60 | Favicon 16×16    |
| `/apple-touch-icon.png` | `BaseLayout.astro`, `ContactLayout.astro`                     | 108, 61     | Apple touch icon |
| `/mstile-144x144.png`   | `BaseLayout.astro`, `ContactLayout.astro`                     | 121, 113    | MS Tile          |

---

## 2. Logos

| Asset                                                               | Used in                | Line | Purpose                      |
| ------------------------------------------------------------------- | ---------------------- | ---- | ---------------------------- |
| `/assets/images/logos/coilshield-logo.svg`                          | `Footer.astro`         | 263  | Footer logo                  |
| `/assets/images/logos/66e55b9f58de957ca8d85785_CoilShield_logo.svg` | `StructuredData.astro` | 24   | Schema.org Organization logo |

---

## 3. Icons (SVG)

### 3.1 Nav icons

| Asset                                               | Used in   | Line | Purpose               |
| --------------------------------------------------- | --------- | ---- | --------------------- |
| `icons/67add98983998f64684ef4bd_EmsNavVisual.svg`   | Nav.astro | 676  | EMS nav dropdown      |
| `icons/67ab6cee497486028c9d0b47_LaunchSvg.svg`      | Nav.astro | 1006 | Sacrificial anode nav |
| `icons/67ab6ce34b2f40af83d55aac_MNO_svg.svg`        | Nav.astro | 1027 | ICCP nav              |
| `icons/68652aa4616108274170277f_LowCost.svg`        | Nav.astro | 1082 | Resources nav         |
| `icons/67d2bb362adfdfcca45d64f4_ChosingPartner.svg` | Nav.astro | 1127 | Resources nav         |

### 3.2 Hero / Sacrificial anode icons

| Asset                                                  | Used in                                                                                              | Line               | Purpose            |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ------------------ | ------------------ |
| `icons/67a5d9d222a983bab418478b_Eye.svg`               | SacrificialAnodeHeroSection, sacrificialAnodeTimeline, sacrificialAnodeFeatures                      | 48, 15, 15         | Eye icon           |
| `icons/67a5d9d2185cd7d0186c06d5_PencilRuler.svg`       | SacrificialAnodeHeroSection, sacrificialAnodeTimeline, sacrificialAnodeFeatures                      | 73, 22, 22         | Pencil/Ruler       |
| `icons/67a5d9d12f72d4e411ce6975_Briefcase.svg`         | SacrificialAnodeHeroSection, WhyChooseEMSSection, sacrificialAnodeTimeline                           | 98, 27, 29         | Briefcase          |
| `icons/67923077051a92ade116d406_Operations.svg`        | SacrificialAnodeHeroSection, ProductCapabilitiesSection, sacrificialAnodeTimeline                    | 123, 46, 36        | Operations         |
| `icons/67a5d9d19d4cad7f8e3b9fa7_Microscope.svg`        | SacrificialAnodeHeroSection, sacrificialAnodeTimeline                                                | 148, 43            | Microscope         |
| `icons/67a5d9d1d28949eddb49e626_PresentationChart.svg` | SacrificialAnodeHeroSection, sacrificialAnodeTimeline                                                | 175, 49            | Presentation chart |
| `icons/67a5d9d11e3c0f1d82f36b3c_RocketLaunch.svg`      | SacrificialAnodeHeroSection, ContactHero, BookAMeetingHero, WhyChooseEMSSection                      | 202, 88, 83, 16    | Rocket launch      |
| `icons/67a5d9d11f63970c030a4ea2_Speedometer.svg`       | SacrificialAnodeHeroSection, WhyChooseEMSSection                                                     | 227, 10            | Speedometer        |
| `icons/67acff88bb0d4ee9f9a25b70_EMS.svg`               | MVNOHeroSection, SacrificialAnodeHeroSection, MVNOSolutionsSection, SacrificialAnodeSolutionsSection | 271, 446, 73, 73   | EMS icon           |
| `icons/67ad002803d4b12d6531b96c_Spotlight.svg`         | MVNOHeroSection, SacrificialAnodeHeroSection, MVNOSolutionsSection, SacrificialAnodeSolutionsSection | 326, 501, 129, 129 | Spotlight          |

### 3.3 Bento / Cathodic protection icons

| Asset                                                   | Used in                                                                          | Line           | Purpose              |
| ------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------- | -------------------- |
| `icons/67ac7c3f85e907f8edb90b8b_LaunchBento.svg`        | CathodicProtectionSection, bentoCards, sacrificialAnodeBento, howItWorksBenefits | 21, 12, 17, 17 | Launch bento         |
| `icons/67ac7bd0f7cbce9d93123833_BP mobile.svg`          | CathodicProtectionSection, bentoCards, iccpBentoCards                            | 30, 21, 21     | Business plan mobile |
| `icons/67ac7f33c64c18598e9358be_Performance Mobile.svg` | CathodicProtectionSection, bentoCards                                            | 42, 33         | Performance mobile   |
| `icons/67ac802e9b2b1323a3ce791e_Metric.svg`             | CathodicProtectionSection, bentoCards                                            | 53, 44         | Metric               |
| `icons/67ac8744fcbaf9f6c913621a_FlexibilityMob.svg`     | CathodicProtectionSection, bentoCards                                            | 74, 64         | Flexibility mobile   |
| `icons/67ad12d37a3ad8522e1364d4_Partnership.svg`        | iccpBentoCards, bentoCards                                                       | 12, 78         | Partnership          |
| `icons/67cec48ab3c31a70983c7997_PowerhouseMobile.svg`   | iccpBentoCards, bentoCards                                                       | 33, 99         | Powerhouse mobile    |

### 3.4 Sticky cards / slider icons

| Asset                                              | Used in                                                                                     | Line            | Purpose           |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------- | ----------------- |
| `icons/67aded55f11b86414d1dca7a_Enablement.svg`    | MNOStickyCardsSection, ICCPStickyCardsSection                                               | 9, 9            | Enablement        |
| `icons/67aded54bb601eb19c12c714_EnablementMob.svg` | MNOStickyCardsSection, ICCPStickyCardsSection                                               | 11, 11          | Enablement mobile |
| `icons/67ad0ce120f0484afb8eabd1_Onboarding.svg`    | MNOStickyCardsSection, ICCPStickyCardsSection                                               | 21, 21          | Onboarding        |
| `icons/67ad0cdf7477dad16ad97f59_OnboardingMob.svg` | MNOStickyCardsSection, ICCPStickyCardsSection                                               | 23, 23          | Onboarding mobile |
| `icons/6752eb5f691796371f775ca9_Coins.svg`         | products/ems.astro, MNOPrettySliderSection, ICCPPrettySliderSection, benefits, capabilities | 21, 7, 7, 12, 7 | Coins             |
| `icons/679230ec95d2ef235050f1ca_UserSwitch.svg`    | MNOPrettySliderSection, ICCPPrettySliderSection, EMS subpages                               | 19, 19          | User switch       |
| `icons/67923077a621bdd956c6f30a_System.svg`        | products/ems.astro, MNOPrettySliderSection, ICCPPrettySliderSection, EMS subpages           | 49, 33, 33      | System            |
| `icons/67923077e7daac26e6f8720f_UsersThree.svg`    | products/ems.astro, WhyChooseEMSSection, MNOPrettySliderSection                             | 42, 4, 44       | Users three       |

### 3.5 Contact / Book a Meeting icons

| Asset                                             | Used in                       | Line     | Purpose       |
| ------------------------------------------------- | ----------------------------- | -------- | ------------- |
| `icons/679223aed6a744ac090b2952_Strategy.svg`     | ContactHero, BookAMeetingHero | 52, 50   | Strategy      |
| `icons/679223aecfed872b2332a540_RocketLaunch.svg` | ContactHero, BookAMeetingHero | 88, 83   | Rocket launch |
| `icons/679223ae15b7e6e9e9580a94_AlignTop.svg`     | ContactHero, BookAMeetingHero | 124, 118 | Align top     |
| `icons/679223aeb7faee41cb732a9c_Operations.svg`   | ContactHero, BookAMeetingHero | 160, 153 | Operations    |
| `icons/6792200eb06b228234d386f2_ShootingStar.svg` | ContactHero, BookAMeetingHero | 196, 188 | Shooting star |
| `icons/679223afc2fb450b26ab2fd3_ShieldCheck.svg`  | ContactHero, BookAMeetingHero | 232, 223 | Shield check  |
| `icons/6792240d001997f9c8e9e366_Planet.svg`       | ContactHero, BookAMeetingHero | 268, 258 | Planet        |
| `icons/6792200df484e987dee41e17_Handshake.svg`    | ContactHero, BookAMeetingHero | 304, 293 | Handshake     |

### 3.6 Product / EMS icons

| Asset                                             | Used in                                            | Line       | Purpose       |
| ------------------------------------------------- | -------------------------------------------------- | ---------- | ------------- |
| `icons/6752eb8fa121f6a1309c0af2_Atom.svg`         | ProductCapabilitiesSection, benefits, capabilities | 6, 55, 51  | Atom          |
| `icons/67a503a64fd7c18fae1d9ad7_Integration.svg`  | ProductCapabilitiesSection                         | 20         | Integration   |
| `icons/67ad16545ec4aa018b8d06ab_Integrations.svg` | ProductCapabilitiesSection                         | 25         | Integrations  |
| `icons/6788f6f886d29d2f69bfdbb7_CRM2.svg`         | ProductCapabilitiesSection                         | 32         | CRM2          |
| `icons/67ad171a1cafe2da63e5e986_Control.svg`      | ProductCapabilitiesSection                         | 51         | Control       |
| `icons/6752eb8f589e8997cda73fcb_Casg.svg`         | products/ems.astro, benefits, capabilities         | 28, 40, 22 | Cash          |
| `icons/67923643d633590d315d72a7_Scheduler.svg`    | products/ems.astro                                 | 35         | Scheduler     |
| `icons/679230772f64dbfe3db065b2_CashRegister.svg` | WhyChooseEMSSection                                | 22         | Cash register |

### 3.7 Icon cards (ICCP / MNO)

| Asset                                              | Used in                                   | Line   | Purpose         |
| -------------------------------------------------- | ----------------------------------------- | ------ | --------------- |
| `icons/67922dabde1a07d94782774b_ChartLineDown.svg` | ICCPIconCardsSection, MNOIconCardsSection | 5, 5   | Chart line down |
| `icons/67922dabd126f61c3b2dcae3_UserPlus.svg`      | ICCPIconCardsSection, MNOIconCardsSection | 11, 10 | User plus       |
| `icons/67922dab9e79f0cb6d8615b9_UserSwitch.svg`    | ICCPIconCardsSection, MNOIconCardsSection | 17, 15 | User switch     |
| `icons/67922dabd17817ea21ecbb25_HandCoins.svg`     | ICCPIconCardsSection, MNOIconCardsSection | 23, 21 | Hand coins      |
| `icons/67922dabde1a07d94782771c_Lightning.svg`     | ICCPIconCardsSection, MNOIconCardsSection | 29, 27 | Lightning       |
| `icons/67922dabd435c4b86618242b_ShieldCheck.svg`   | ICCPIconCardsSection, MNOIconCardsSection | 35, 32 | Shield check    |

### 3.8 Product showcase / features icons

| Asset                                                | Used in                   | Line   | Purpose          |
| ---------------------------------------------------- | ------------------------- | ------ | ---------------- |
| `icons/67aca4a444bf0669fefb3933_InterfaceMob.svg`    | productShowcase, features | 45, 39 | Interface mobile |
| `icons/67acad12b063f59696357c79_DunningMob.svg`      | productShowcase, features | 56, 50 | Dunning mobile   |
| `icons/67aca1a49af23e65004d6a82_DashboardMobile.svg` | productShowcase, features | 32, 26 | Dashboard mobile |
| `icons/67ac8f1bd1aa59a77615b5c8_Cataloog.svg`        | benefits, capabilities    | 33, 44 | Catalog          |
| `icons/67ac8de1570ae710e8884f3c_ChargingSystem.svg`  | benefits, capabilities    | 48, 30 | Charging system  |
| `icons/67ac8f4bec87e498233d301c_Events.svg`          | benefits, capabilities    | 62, 58 | Events           |
| `icons/6752eb8f355c535a4270b03c_Stack.svg`           | benefits                  | 26     | Stack            |

### 3.9 EMS subpage icons (products/ems/\*.astro)

| Asset                                            | File                                                                                                                         |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `icons/67923077a621bdd956c6f30a_System.svg`      | third-party-integration, real-time-service-management-control, product-resource-management, maintenance, customer-management |
| `icons/6788f8f2b5c530fce4dfe354_System.svg`      | third-party-integration                                                                                                      |
| `icons/6752eb8f589e8997cda73fcb_Casg.svg`        | real-time-service-management-control                                                                                         |
| `icons/67923643d633590d315d72a7_Scheduler.svg`   | real-time-service-management-control                                                                                         |
| `icons/67923077e7daac26e6f8720f_UsersThree.svg`  | real-time-service-management-control                                                                                         |
| `icons/67a50671376907334fa4f70e_Database.svg`    | product-resource-management                                                                                                  |
| `icons/67a506201ff74726671bd47b_Facility.svg`    | product-resource-management                                                                                                  |
| `icons/67923077051a92ade116d406_Operations.svg`  | product-resource-management                                                                                                  |
| `icons/67923077775c5a58c79464d8_Stack.svg`       | product-resource-management                                                                                                  |
| `icons/679230ec95d2ef235050f1ca_UserSwitch.svg`  | maintenance, customer-management                                                                                             |
| `icons/67a504c8ad1ced94c077c942_Interaction.svg` | maintenance, customer-management                                                                                             |
| `icons/6792270cc2fb450b26af0f76_HandCoins.svg`   | maintenance, customer-management                                                                                             |

### 3.10 Utility / UI icons

| Asset                                           | Used in                     | Line | Purpose                                                     |
| ----------------------------------------------- | --------------------------- | ---- | ----------------------------------------------------------- |
| `icons/67658719be5d98bcca3c12ba_SearchIcon.svg` | BlogListingSection          | 504  | Search icon                                                 |
| `icons/67b36c59fe49ef166e90decf_05_eSim.svg`    | thumbnailMap.ts             | 9–43 | Blog thumbnails (all 19 HVAC articles)                      |
| `icons/default.svg`                             | pages/categories/blog.astro | 29   | Fallback when no thumbnail mapped                             |
| `icons/custom-checkbox-checkmark.svg`           | webflow-framework.css       | 2123 | Checkbox                                                    |
| `icons/67e12b42bc2a3f92a2613563_eye.svg`        | webflow-pages.css           | 1180 | Eye cursor/icon                                             |

---

## 4. Graphics (PNG, WEBP, AVIF, JPG)

| Asset                                                                      | Used in                                                      | Line           | Purpose                     |
| -------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------- | --------------------------- |
| `graphics/67ab354a46a20fc65c38ca9c_Hero CoilShield.png`                    | Hero.astro, products/ems.astro                               | 135, 62        | Hero CoilShield graphic     |
| `graphics/67ad2c16477bce360a1f5e32_ChatMob.webp`                           | CathodicProtectionSection, bentoCards, sacrificialAnodeBento | 63, 53, 59     | Chat mobile                 |
| `graphics/67a4ab048c572bff6127d60c_2024 MVNO.webp`                         | AwardsSection                                                | 92             | 2024 MVNO award             |
| `graphics/67a4ab20bd473222fe04b658_Cio.webp`                               | AwardsSection                                                | 149            | Cio award                   |
| `graphics/67a09cb38fd864365b3b3415_OSS Solutions.png`                      | AwardsSection                                                | 202            | OSS Solutions               |
| `graphics/67a09c9ec41b1303afbf1345_Best Private Telecom Services 2024.png` | AwardsSection                                                | 255            | Best Private Telecom        |
| `graphics/67a09c960e24b6cf1a7b3541_MVNE 2019.png`                          | AwardsSection                                                | 309            | MVNE 2019                   |
| `graphics/67a09c8e62ef9a16c0929ca1_MVNE 2018.png`                          | AwardsSection                                                | 362            | MVNE 2018                   |
| `graphics/67a09c858d68bfe3e2d1ab85_BEST PRACTICES 2017.png`                | AwardsSection                                                | 412            | Best Practices 2017         |
| `graphics/67a09c7ac2322aa9123770d7_MVNE 2016.png`                          | AwardsSection                                                | 465            | MVNE 2016                   |
| `graphics/Training (1).webp`                                               | MNOStickyCardsSection, ICCPStickyCardsSection                | 34             | Training                    |
| `graphics/67da991d7b9634ad572cb8d3_TrainingMob.webp`                       | MNOStickyCardsSection, ICCPStickyCardsSection                | 36             | Training mobile             |
| `graphics/67ad13e44dc61c9155f8f5f7_Event.webp`                             | ProductCapabilitiesSection                                   | 11             | Event                       |
| `graphics/67ad0a8ae60fef7782f58da8_CRM_visual.webp`                        | ProductCapabilitiesSection                                   | 38             | CRM visual                  |
| `graphics/67a0b448ff3b8b47a719fe30_ETCover.webp`                           | ContactLayout, about.astro                                   | 76, 98, 73, 87 | Contact/About cover         |
| `graphics/67a0b81d4f4da16399ecaade_ETCover.webp`                           | cookie-policy, terms-of-use, privacy-policy                  | 8              | Legal pages og:image        |
| `graphics/67b5a2cf02a891888ff4796e_AntennaDesk.avif`                       | MVNOHeroSection, SacrificialAnodeHeroSection                 | 567, 743       | Antenna desktop             |
| `graphics/67b5a37ebb4c7ab72c4fe05a_AntennaMob.avif`                        | MVNOHeroSection, SacrificialAnodeHeroSection                 | 576, 752       | Antenna mobile              |
| `graphics/67aca073f49d1689e4f5509f_SubsMob.webp`                           | productShowcase, features                                    | 17, 12         | Subscriptions mobile        |
| `graphics/67ac8e027344101ba0af66b0_Billing.png`                            | benefits, capabilities                                       | 19, 14         | Billing                     |
| `graphics/67ad075f4dc61c9155ee625b_Billing.webp`                           | MNOPrettySliderSection, ICCPPrettySliderSection              | 11             | Billing slider              |
| `graphics/67ad0a8ae60fef7782f58da8_CRM_visual.webp`                        | MNOPrettySliderSection, ICCPPrettySliderSection              | 24             | CRM visual slider           |
| `graphics/67adec3c1f0b6b8669dfd041_Nocode.avif`                            | MNOPrettySliderSection, ICCPPrettySliderSection              | 36             | No-code                     |
| `graphics/67ad09ad81af6329c7da2858_MultiTenant.webp`                       | MNOPrettySliderSection, ICCPPrettySliderSection              | 48             | Multi-tenant                |
| `graphics/67c5b40f045b1dbade85bd9f_MnoMobile.jpg`                          | MNOPrettyImageSection                                        | 20             | MNO mobile                  |
| `graphics/674de0b8b4baed004ab0518f_TestImage.webp`                         | about.astro (ProductPrettyImageSection)                      | 343            | Prevention section desktop  |
| `graphics/67815ed3efeffc0a91008b37_Image (1).webp`                         | about.astro (ProductPrettyImageSection)                      | 344            | Prevention section mobile   |
| `graphics/67b5f182a6a4202a7155e97a_EmsCut.avif`                            | about.astro                                                  | 325            | EMS cut hero                |
| `graphics/67e11c2565403177c4a3e05e_Ngare.webp`                             | case-studies (testimonial)                                   | 13             | Testimonial photo           |
| `graphics/67e1163d3d19f7265d4fde24_Paulo.webp`                             | case-studies (testimonial)                                   | 23             | Testimonial photo           |
| `graphics/67e1216d106d37d977561196_DarenGatt.webp`                         | case-studies (testimonial)                                   | 34             | Testimonial photo           |
| `graphics/67e120c2e5ccffa5ad695c14_Eric.webp`                              | case-studies (testimonial)                                   | 44             | Testimonial photo           |
| `graphics/67e11b39b648a9728ded24e9_Tele.png`                               | case-studies (case study), clients                           | 58, 14         | Houston Residential logo    |
| `graphics/6752d814fa6a47810cc73593_Vodaphone.png`                          | case-studies, clients                                        | 67, 68         | Healthcare Facility logo    |
| `graphics/6752d82a1ee6f65950137fe4_UnoMobile.png`                          | case-studies, clients                                        | 74, 86         | Manufacturing Facility logo |
| `graphics/67e1212ca4365330f663f8c0_Melita Study.png`                       | clients                                                      | 6              | Coastal Facility logo       |
| `graphics/6752d7db38482a35156c0fd4_Equitel.png`                            | clients                                                      | 20             | Houston Residential         |
| `graphics/6752d7e52ad7b45b19c8cb31_Carrefour.png`                          | clients                                                      | 26             | Commercial Portfolio        |
| `graphics/6752d7ec4783956b48bb26c3_UNDO.png`                               | clients                                                      | 32             | New Construction            |
| `graphics/6752dcc91b9e40ea2fe682a1_VooWhite.png`                           | clients                                                      | 38             | Hotel Chain                 |
| `graphics/6752d7f971d47e77229e13e4_Telenet.png`                            | clients                                                      | 44             | Multi-Unit Complex          |
| `graphics/6757fcf094067954377090eb_Orange-white.png`                       | clients                                                      | 50             | Restaurant Chain            |
| `graphics/6752d80720f8115ea3543b4d_Airtel.png`                             | clients                                                      | 56             | Indoor Pool Facility        |
| `graphics/6752d80e4783956b48bb3cc9_Neibo.png`                              | clients                                                      | 62             | School District             |
| `graphics/6752d81b86a183f92de1918b_Daily Telecom.png`                      | clients                                                      | 74             | Data Center                 |
| `graphics/6752d8226eba80a169b7ce36_Optima.png`                             | clients                                                      | 80             | HVAC Contractor             |
| `graphics/6752d82a1ee6f65950137fe4_UnoMobile.png`                          | clients                                                      | 86             | (UnoMobile)                 |
| `graphics/67ad3754c8025e1491019e53_RealMobile.svg`                         | products/ems/real-time-service-management-control.astro      | 98             | EMS RealMobile              |
| `graphics/6785ade9c95c333da5ebf217_Cursooor.png`                           | webflow-pages.css                                            | 1263           | Cursor cursor image         |

---

## 5. Product images

| Asset                                | Used in                                | Line | Purpose             |
| ------------------------------------ | -------------------------------------- | ---- | ------------------- |
| `products/evap-coil.png`             | products.ts (EVAP_COIL_IMAGES.default) | 16   | Default evap coil   |
| `products/evap-coil-minisplit.png`   | products.ts                            | 112  | Minisplit product   |
| `products/evap-coil-residential.png` | products.ts                            | 154  | Residential product |
| `products/evap-coil-commercial.png`  | products.ts                            | 196  | Commercial product  |
| `products/evap-coil-iccp.png`        | products.ts                            | 238  | ICCP product        |

---

## 6. Placeholders & fallbacks

| Asset                                            | Used in                     | Line          | Purpose                                                        |
| ------------------------------------------------ | --------------------------- | ------------- | -------------------------------------------------------------- |
| `placeholder.svg`                                | shopify.ts, shopify-app.ts  | 671, 755, 245 | Fallback when Shopify product/collection has no image          |
| `default.svg`                                    | pages/categories/blog.astro | 29            | Fallback for unmapped blog thumbnail — **file does not exist** |
| `placeholders/hvac-placeholder-product.svg`      | —                           | —             | On disk, **not referenced in src**                             |
| `placeholders/hvac-placeholder-in-use.svg`       | —                           | —             | On disk, **not referenced in src**                             |
| `placeholders/hvac-placeholder-detail.svg`       | —                           | —             | On disk, **not referenced in src**                             |
| `placeholders/hvac-placeholder-installation.svg` | —                           | —             | On disk, **not referenced in src**                             |

---

## 7. CSS background images

| Asset                                                           | Used in                        | Line       | Purpose              |
| --------------------------------------------------------------- | ------------------------------ | ---------- | -------------------- |
| `graphics/6762a102835ae317c26908df_Pattern__dark-modee.svg`     | custom.css, webflow-custom.css | 756, 74    | Dark mode pattern    |
| `graphics/6756f4832d2377e881b70d40_Pattern_Grey-Mode.svg`       | custom.css, webflow-custom.css | 764, 105   | Grey mode pattern    |
| `graphics/674dc445075041f0f888ecbe_CoilShield-dots.svg`         | webflow-framework.css          | 4599       | CoilShield dots      |
| `graphics/6756f48320df754eff018bca_Pattern_LightMode.svg`       | webflow-framework.css          | 5042, 5052 | Light mode pattern   |
| `graphics/674ede581e847fe6a18c8bad_CoilShield-dots-greyish.svg` | webflow-framework.css          | 5055       | CoilShield dots grey |
| `graphics/background-image.svg`                                 | webflow-framework.css          | 5517       | Background           |

---

## 8. Rive animations (.riv)

Rive Canvas vector animations. Loaded via `data-rive-url` and initialized by `src/scripts/rive-init.ts`.

### 8.1 Hero animations

| Asset                                                 | Used in                                     |
| ----------------------------------------------------- | ------------------------------------------- |
| `graphics/67fcd6723fc31467b9091cee_Home_hero-riv.riv` | Hero.astro                                  |
| `graphics/67c9d945e4880914fa5214ce_MNO_animation.riv` | MNOHeroSection.astro, ICCPHeroSection.astro |
| `graphics/67c5dd31800336515002eea6_MNOHero.riv`       | MNOHeroSection.astro, ICCPHeroSection.astro |

### 8.2 Home / bento animations

| Asset                                                              | Used in                                                                                                                                          |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `graphics/67eabe04512ce29a391f1c8f_home___bento___launch.riv`      | CathodicProtectionSection, bentoCards, sacrificialAnodeBento, howItWorksBenefits                                                                 |
| `graphics/home___bento___business_plan (1).riv`                    | CathodicProtectionSection, bentoCards, sacrificialAnodeBento, howItWorksBenefits, iccpBentoCards, Footer.astro                                   |
| `graphics/67eabe04a9adbc4bb69179e2_home___bento___performance.riv` | CathodicProtectionSection, bentoCards, sacrificialAnodeBento, howItWorksBenefits, productShowcase, MNOStickyCardsSection, ICCPStickyCardsSection |
| `graphics/67eba32013c4292f5dbd55b0_home___bento___cost (2).riv`    | CathodicProtectionSection, bentoCards, sacrificialAnodeBento, howItWorksBenefits                                                                 |
| `graphics/67eabe044ccd47ce4732cded_home___bento___chat (2).riv`    | CathodicProtectionSection, bentoCards, sacrificialAnodeBento, howItWorksBenefits                                                                 |
| `graphics/67eabe04b8befb8a3707dc96_home___bento___flexibility.riv` | CathodicProtectionSection, bentoCards, sacrificialAnodeBento, howItWorksBenefits                                                                 |

### 8.3 MNO / MVNO bento animations

| Asset                                                                    | Used in                    |
| ------------------------------------------------------------------------ | -------------------------- |
| `graphics/67eac1ba6a5ca8511c744bd1_mno___bento___flexible.riv`           | iccpBentoCards, bentoCards |
| `graphics/67eac1fc82f9c4c7fb467b7b_mvno___bento___circle_powerhouse.riv` | iccpBentoCards, bentoCards |

### 8.4 Slider / benefits animations

| Asset                                                            | Used in                      |
| ---------------------------------------------------------------- | ---------------------------- |
| `graphics/67eabdea5fc6f62a25a5bf00_home___slider___billing.riv`  | benefits.ts, capabilities.ts |
| `graphics/67eabde92e7cba31540a8e35_home___slider___charging.riv` | benefits.ts, capabilities.ts |
| `graphics/67eabdeaa347f433602c4709_home___slider___plans.riv`    | benefits.ts, capabilities.ts |
| `graphics/67eabdead08a42e296634422_home___slider___event.riv`    | benefits.ts, capabilities.ts |

### 8.5 Stack / product showcase / features animations

| Asset                                                                   | Used in                                                                        |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `graphics/67ed2478edc45f9d6824a0f1_home___stack___customers.riv`        | productShowcase.ts, features.ts                                                |
| `graphics/67eabdfb3bb7821ba4c09216_home___stack___dashboards_final.riv` | productShowcase.ts, features.ts, MNOStickyCardsSection, ICCPStickyCardsSection |
| `graphics/67eabdfc4740322102620c37_home___stack___userinterface.riv`    | productShowcase.ts, features.ts, MNOStickyCardsSection, ICCPStickyCardsSection |
| `graphics/67eabdfb5cec85cbd9a56fd5_home___stack___dunning (1).riv`      | features.ts                                                                    |

---

## Summary counts

| Type                         | Count                            |
| ---------------------------- | -------------------------------- |
| Favicons                     | 5                                |
| Logos                        | 2                                |
| Icons (SVG)                  | ~55 unique across 10 subsections |
| Graphics (PNG/WEBP/AVIF/JPG) | ~45 unique                       |
| Product images               | 5                                |
| Placeholders                 | 6 (2 in code, 4 on disk only)    |
| CSS backgrounds              | 6                                |
| Rive animations (.riv)       | 17 unique across 5 subsections   |
