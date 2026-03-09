/**
 * Thumbnail mapping utility
 * Maps resource slugs to their thumbnail image paths
 */

const thumbnailMap: Record<string, string> = {
  // HVAC-related blog posts
  "when-comfort-becomes-survival":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "the-coil-failure-epidemic":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "warranty-reality-what-coverage-actually-means":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "why-your-coil-is-under-constant-attack":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "the-science-that-stops-corrosion-cold":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "how-coilshield-works":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "who-needs-coilshield-most":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "prevention-beats-replacement":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "understanding-galvanic-corrosion":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "iccp-vs-sacrificial-anode":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "coastal-hvac-protection":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "pool-and-spa-facility-protection":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "agricultural-hvac-protection":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "new-construction-and-vocs":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "hvac-corrosion-in-humid-climates":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "extending-hvac-equipment-life":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "the-real-cost-of-coil-failure":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
  "industrial-hvac-protection":
    "/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg",
};

export function getThumbnailForSlug(slug: string): string | undefined {
  return thumbnailMap[slug];
}

export function getAllThumbnails(): Record<string, string> {
  return thumbnailMap;
}
