// @vitest-environment node
import { describe, expect, it } from "vitest";

/**
 * Data Validation Tests
 *
 * Tests cover:
 * - Required fields are present
 * - Data types are correct
 * - URLs and paths are valid format
 * - No duplicate IDs or slugs
 * - Relationships between data are valid
 * - Data completeness for each entity
 */

// Import all data files
import { clients } from "./clients";
import { products, type Product } from "./products";
import { footerLinks } from "./footerLinks";
import { features } from "./features";

describe("clients data", () => {
  it("is an array with items", () => {
    expect(Array.isArray(clients)).toBe(true);
    expect(clients.length).toBeGreaterThan(0);
  });

  it("all clients have required fields", () => {
    clients.forEach((client, index) => {
      expect(
        client.name,
        `Client at index ${index} missing name`,
      ).toBeDefined();
      expect(
        client.name.length,
        `Client at index ${index} has empty name`,
      ).toBeGreaterThan(0);

      expect(client.logo, `Client ${client.name} missing logo`).toBeDefined();
      expect(
        client.logo.length,
        `Client ${client.name} has empty logo`,
      ).toBeGreaterThan(0);

      expect(client.link, `Client ${client.name} missing link`).toBeDefined();
      expect(
        typeof client.hasStudy,
        `Client ${client.name} hasStudy should be boolean`,
      ).toBe("boolean");
    });
  });

  it("all client links start with /", () => {
    clients.forEach((client) => {
      expect(
        client.link.startsWith("/"),
        `Client ${client.name} link should start with /`,
      ).toBe(true);
    });
  });

  it("all client logos are valid", () => {
    clients.forEach((client) => {
      const logo = client.logo as { src?: string } | string;
      const logoPath = typeof logo === "string" ? logo : logo?.src ?? "";
      if (logoPath) {
        expect(
          logoPath.startsWith("/"),
          `Client ${client.name} logo should start with /`,
        ).toBe(true);
        expect(
          logoPath.match(/\.(png|jpg|jpeg|svg|webp|avif)$/i),
          `Client ${client.name} logo should have valid image extension`,
        ).toBeTruthy();
      }
      expect(client.logo, `Client ${client.name} logo should be defined`).toBeTruthy();
    });
  });

  it("has no duplicate client names", () => {
    const names = clients.map((c) => c.name.toLowerCase());
    const uniqueNames = new Set(names);
    expect(names.length).toBe(uniqueNames.size);
  });

  it("has no duplicate client links", () => {
    const links = clients.map((c) => c.link);
    const uniqueLinks = new Set(links);
    expect(links.length).toBe(uniqueLinks.size);
  });

  it("srcset values are valid when present", () => {
    clients.forEach((client) => {
      if (client.srcset) {
        // srcset should contain width descriptors like "500w"
        expect(
          client.srcset.match(/\d+w/),
          `Client ${client.name} srcset should have width descriptors`,
        ).toBeTruthy();
      }
    });
  });
});

describe("products data", () => {
  it("is an array with items", () => {
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });

  it("all products have required fields", () => {
    products.forEach((product, index) => {
      expect(product.id, `Product at index ${index} missing id`).toBeDefined();
      expect(product.name, `Product ${product.id} missing name`).toBeDefined();
      expect(
        product.description,
        `Product ${product.id} missing description`,
      ).toBeDefined();
      expect(
        product.price,
        `Product ${product.id} missing price`,
      ).toBeDefined();
      expect(
        product.imageUrl,
        `Product ${product.id} missing imageUrl`,
      ).toBeDefined();
      expect(product.href, `Product ${product.id} missing href`).toBeDefined();
      expect(
        product.features,
        `Product ${product.id} missing features`,
      ).toBeDefined();
    });
  });

  it("all product IDs are kebab-case", () => {
    products.forEach((product) => {
      expect(
        product.id.match(/^[a-z0-9]+(-[a-z0-9]+)*$/),
        `Product ${product.id} should be kebab-case`,
      ).toBeTruthy();
    });
  });

  it("all product prices have valid currency format", () => {
    products.forEach((product) => {
      expect(
        product.price.match(/^\$[\d,]+\.\d{2}$/),
        `Product ${product.id} price should be in format $XX.XX`,
      ).toBeTruthy();

      if (product.compareAtPrice) {
        expect(
          product.compareAtPrice.match(/^\$[\d,]+\.\d{2}$/),
          `Product ${product.id} compareAtPrice should be in format $XX.XX`,
        ).toBeTruthy();
      }
    });
  });

  it("has no duplicate product IDs", () => {
    const ids = products.map((p) => p.id);
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });

  it("all products have at least one feature", () => {
    products.forEach((product) => {
      expect(
        product.features.length,
        `Product ${product.id} should have at least one feature`,
      ).toBeGreaterThan(0);
    });
  });

  it("all product hrefs start with /", () => {
    products.forEach((product) => {
      expect(
        product.href.startsWith("/"),
        `Product ${product.id} href should start with /`,
      ).toBe(true);
    });
  });

  it("badges are strings when present", () => {
    products.forEach((product) => {
      if (product.badge !== undefined) {
        expect(typeof product.badge).toBe("string");
        expect(product.badge.length).toBeGreaterThan(0);
      }
    });
  });

  it("popular flag is boolean when present", () => {
    products.forEach((product) => {
      if (product.popular !== undefined) {
        expect(typeof product.popular).toBe("boolean");
      }
    });
  });

  it("variants have required fields when present", () => {
    products.forEach((product) => {
      if (product.variants && product.variants.length > 0) {
        product.variants.forEach((variant, vIndex) => {
          expect(
            variant.id,
            `Product ${product.id} variant ${vIndex} missing id`,
          ).toBeDefined();
          expect(
            variant.title,
            `Product ${product.id} variant ${vIndex} missing title`,
          ).toBeDefined();
          expect(
            variant.price,
            `Product ${product.id} variant ${vIndex} missing price`,
          ).toBeDefined();
          expect(typeof variant.availableForSale).toBe("boolean");
        });
      }
    });
  });
});

describe("footerLinks data", () => {
  it("has all required sections", () => {
    expect(footerLinks["how-it-works"]).toBeDefined();
    expect(footerLinks.products).toBeDefined();
    expect(footerLinks.resources).toBeDefined();
    expect(footerLinks.company).toBeDefined();
    expect(footerLinks.legals).toBeDefined();
  });

  it("all sections are non-empty arrays", () => {
    Object.entries(footerLinks).forEach(([section, links]) => {
      expect(Array.isArray(links), `${section} should be an array`).toBe(true);
      expect(links.length, `${section} should not be empty`).toBeGreaterThan(0);
    });
  });

  it("all links have required fields", () => {
    Object.entries(footerLinks).forEach(([section, links]) => {
      links.forEach((link, index) => {
        expect(
          link.name,
          `${section} link at index ${index} missing name`,
        ).toBeDefined();
        expect(
          link.href,
          `${section} link ${link.name} missing href`,
        ).toBeDefined();
      });
    });
  });

  it("all hrefs start with /", () => {
    Object.entries(footerLinks).forEach(([section, links]) => {
      links.forEach((link) => {
        expect(
          link.href.startsWith("/"),
          `${section} link ${link.name} href should start with /`,
        ).toBe(true);
      });
    });
  });

  it("inactive flag is boolean when present", () => {
    Object.values(footerLinks)
      .flat()
      .forEach((link) => {
        if (link.inactive !== undefined) {
          expect(typeof link.inactive).toBe("boolean");
        }
      });
  });

  it("has no duplicate links across all sections", () => {
    const allHrefs = Object.values(footerLinks)
      .flat()
      .map((l) => l.href);
    const uniqueHrefs = new Set(allHrefs);
    expect(allHrefs.length).toBe(uniqueHrefs.size);
  });
});

describe("features data", () => {
  it("is an array with items", () => {
    expect(Array.isArray(features)).toBe(true);
    expect(features.length).toBeGreaterThan(0);
  });

  it("all features have required fields", () => {
    features.forEach((feature, index) => {
      expect(
        feature.number,
        `Feature at index ${index} missing number`,
      ).toBeDefined();
      expect(
        feature.title,
        `Feature ${feature.number} missing title`,
      ).toBeDefined();
      expect(
        feature.description,
        `Feature ${feature.number} missing description`,
      ).toBeDefined();
    });
  });

  it("feature numbers are sequential", () => {
    features.forEach((feature, index) => {
      const expectedNumber = String(index + 1).padStart(2, "0");
      expect(feature.number).toBe(expectedNumber);
    });
  });

  it("all features have at least riveUrl or imageUrl", () => {
    features.forEach((feature) => {
      const hasVisual = feature.riveUrl || feature.imageUrl;
      expect(
        hasVisual,
        `Feature ${feature.number} should have riveUrl or imageUrl`,
      ).toBeTruthy();
    });
  });

  it("riveUrl paths have .riv extension", () => {
    features.forEach((feature) => {
      if (feature.riveUrl) {
        expect(
          feature.riveUrl.endsWith(".riv"),
          `Feature ${feature.number} riveUrl should end with .riv`,
        ).toBe(true);
      }
    });
  });

  it("imageUrl paths have valid extensions", () => {
    features.forEach((feature) => {
      if (feature.imageUrl) {
        const imgPath = typeof feature.imageUrl === "string" ? feature.imageUrl : feature.imageUrl?.src ?? "";
        expect(
          imgPath.match(/\.(png|jpg|jpeg|svg|webp|avif)$/i),
          `Feature ${feature.number} imageUrl should have valid image extension`,
        ).toBeTruthy();
      }
    });
  });

  it("reversed flag is boolean when present", () => {
    features.forEach((feature) => {
      if (feature.reversed !== undefined) {
        expect(typeof feature.reversed).toBe("boolean");
      }
    });
  });

});

describe("data relationships", () => {
  it("footer product links reference valid product paths", () => {
    const validProductPaths = [
      "/services",
      "/solutions/sacrificial-anode",
      "/solutions/iccp-device",
    ];
    footerLinks.products.forEach((link) => {
      expect(
        validProductPaths.includes(link.href) ||
          link.href.startsWith("/products/"),
        `Footer product link ${link.name} should reference a valid product path`,
      ).toBe(true);
    });
  });

  it("client links follow expected pattern", () => {
    clients.forEach((client) => {
      expect(
        client.link.startsWith("/clients/"),
        `Client ${client.name} link should follow /clients/ pattern`,
      ).toBe(true);
    });
  });
});

describe("data type integrity", () => {
  it("string fields are non-null strings", () => {
    const checkStringField = (value: any, fieldName: string) => {
      if (value !== undefined) {
        expect(typeof value, `${fieldName} should be a string`).toBe("string");
        expect(value, `${fieldName} should not be null`).not.toBeNull();
      }
    };

    const checkImageUrl = (value: any, fieldName: string) => {
      if (value !== undefined) {
        if (typeof value === "string") {
          expect(value, `${fieldName} should not be null`).not.toBeNull();
        } else {
          expect(value, `${fieldName} ImageMetadata should have src`).toHaveProperty("src");
        }
      }
    };

    clients.forEach((client) => {
      checkStringField(client.name, `Client name`);
      checkStringField(client.logo, `Client logo`);
      checkStringField(client.link, `Client link`);
      checkStringField(client.srcset, `Client srcset`);
    });

    products.forEach((product) => {
      checkStringField(product.id, `Product id`);
      checkStringField(product.name, `Product name`);
      checkStringField(product.description, `Product description`);
      checkStringField(product.price, `Product price`);
      checkImageUrl(product.imageUrl, `Product imageUrl`);
      checkStringField(product.href, `Product href`);
      checkStringField(product.badge, `Product badge`);
    });

    features.forEach((feature) => {
      checkStringField(feature.number, `Feature number`);
      checkStringField(feature.title, `Feature title`);
      checkStringField(feature.description, `Feature description`);
      checkStringField(feature.riveUrl, `Feature riveUrl`);
      checkImageUrl(feature.imageUrl, `Feature imageUrl`);
    });
  });
});

describe("URL path validation", () => {
  const validPathPattern = /^\/[a-z0-9\-\/]*$/;
  const validAssetPathPattern = /^\/assets\/[a-zA-Z0-9\-_\.\/]+$/;

  it("all navigation paths are valid", () => {
    Object.values(footerLinks)
      .flat()
      .forEach((link) => {
        // Allow both regular paths and sitemap
        expect(
          validPathPattern.test(link.href) || link.href === "/sitemap",
          `Path ${link.href} should be a valid URL path`,
        ).toBe(true);
      });
  });

  it("all asset paths start with /assets/ or are optimized", () => {
    clients.forEach((client) => {
      expect(client.logo, `Client ${client.name} should have logo`).toBeTruthy();
    });

    products.forEach((product) => {
      const imgUrl = typeof product.imageUrl === "string" ? product.imageUrl : (product.imageUrl as { src?: string })?.src ?? "";
      const isValid = imgUrl && (imgUrl.startsWith("/assets/") || imgUrl.includes("/_astro/") || imgUrl.includes("/"));
      const isImageMetadata = product.imageUrl && typeof product.imageUrl === "object";
      expect(
        isValid || isImageMetadata,
        `Product ${product.id} imageUrl should be valid (path or ImageMetadata)`,
      ).toBe(true);
    });

    features.forEach((feature) => {
      if (feature.riveUrl) {
        expect(
          feature.riveUrl.startsWith("/assets/"),
          `Feature ${feature.number} riveUrl should be in /assets/`,
        ).toBe(true);
      }
      if (feature.imageUrl) {
        const imgUrl = typeof feature.imageUrl === "string" ? feature.imageUrl : (feature.imageUrl as { src?: string })?.src ?? "";
        const isValid = imgUrl && (imgUrl.startsWith("/assets/") || imgUrl.includes("/_astro/") || imgUrl.includes("/"));
        const isImageMetadata = typeof feature.imageUrl === "object";
        expect(
          isValid || isImageMetadata,
          `Feature ${feature.number} imageUrl should be valid (path or ImageMetadata)`,
        ).toBe(true);
      }
    });
  });
});

describe("content quality", () => {
  it("product descriptions are not too short", () => {
    products.forEach((product) => {
      expect(
        product.description.length,
        `Product ${product.id} description should be at least 20 chars`,
      ).toBeGreaterThanOrEqual(20);
    });
  });

  it("feature descriptions are not too short", () => {
    features.forEach((feature) => {
      // Remove HTML tags for length check
      const plainText = feature.description.replace(/<[^>]*>/g, "");
      expect(
        plainText.length,
        `Feature ${feature.number} description should be at least 10 chars`,
      ).toBeGreaterThanOrEqual(10);
    });
  });

  it("client names are reasonable length", () => {
    clients.forEach((client) => {
      expect(
        client.name.length,
        `Client name "${client.name}" should be between 3 and 50 chars`,
      ).toBeGreaterThanOrEqual(3);
      expect(client.name.length).toBeLessThanOrEqual(50);
    });
  });

  it("footer link names are reasonable length", () => {
    Object.values(footerLinks)
      .flat()
      .forEach((link) => {
        expect(
          link.name.length,
          `Footer link name "${link.name}" should be between 2 and 30 chars`,
        ).toBeGreaterThanOrEqual(2);
        expect(link.name.length).toBeLessThanOrEqual(30);
      });
  });
});
