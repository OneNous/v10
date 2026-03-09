import type { FooterLinks } from "../types";

export const footerLinks: FooterLinks = {
  "how-it-works": [
    { name: "Overview", href: "/products/ems" },
    { name: "Coil Failure Modes", href: "/products/ems/customer-management" },
    {
      name: "Protection Principles",
      href: "/products/ems/product-resource-management",
    },
    {
      name: "Installation Guide",
      href: "/products/ems/real-time-service-management-control",
    },
    { name: "Technical Specs", href: "/products/ems/third-party-integration" },
    { name: "Maintenance & Care", href: "/products/ems/maintenance" },
  ],
  products: [
    { name: "Sacrificial Anode", href: "/solutions/sacrificial-anode" },
    { name: "ICCP Device", href: "/solutions/iccp-device" },
    { name: "Shop", href: "/services" },
  ],
  resources: [
    { name: "Blog", href: "/categories/blog" },
    { name: "Reviews", href: "/case-studies" },
    { name: "FAQ", href: "/faq" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  legals: [
    { name: "Cookie policy", href: "/legal/cookie-policy" },
    { name: "Privacy policy", href: "/legal/privacy-policy" },
    { name: "Terms of use", href: "/legal/terms-of-use" },
    { name: "Sitemap", href: "/sitemap" },
  ],
};
