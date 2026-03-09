import fs from "fs";
import path from "path";
import { products } from "../../src/data/products";

const pagesDir = path.join(process.cwd(), "src", "pages");
const resourcesDir = path.join(process.cwd(), "src", "content", "resources");

function isDraftResource(filePath: string): boolean {
  const content = fs.readFileSync(filePath, "utf8");
  if (!content.startsWith("---")) return false;
  const end = content.indexOf("---", 3);
  if (end === -1) return false;
  const frontmatter = content.slice(3, end);
  return frontmatter.split("\n").some((line) => line.trim() === "draft: true");
}

function getResourceRoutes(): string[] {
  if (!fs.existsSync(resourcesDir)) return [];
  const routes: string[] = [];

  const walk = (dir: string, slugBase = "") => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath, path.posix.join(slugBase, entry.name));
        continue;
      }

      if (!entry.name.match(/\.(md|mdx)$/)) continue;
      if (isDraftResource(fullPath)) continue;

      const slug = entry.name.replace(/\.(md|mdx)$/, "");
      const fullSlug = slugBase ? `${slugBase}/${slug}` : slug;
      routes.push(`/resources/${fullSlug}`);
    }
  };

  walk(resourcesDir);
  return routes;
}

function getShopRoutes(): string[] {
  return products.map(
    (product) => `/shop/${product.shopifyHandle || product.id}`,
  );
}

function walkPages(dir: string, baseRoute = ""): string[] {
  const routes: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const newBase = path.posix.join(baseRoute, entry.name);
      routes.push(...walkPages(fullPath, newBase));
      continue;
    }

    if (entry.name === "404.astro") continue;
    if (entry.name === "rss.xml.ts") {
      routes.push("/rss.xml");
      continue;
    }

    if (!entry.name.endsWith(".astro")) continue;

    const fileName = entry.name.replace(".astro", "");
    if (fileName.startsWith("[")) {
      if (baseRoute === "resources" && fileName === "[...slug]") {
        routes.push(...getResourceRoutes());
      }
      if (baseRoute === "shop" && fileName === "[handle]") {
        routes.push(...getShopRoutes());
      }
      continue;
    }

    const route =
      fileName === "index"
        ? `/${baseRoute}`
        : `/${path.posix.join(baseRoute, fileName)}`;
    routes.push(route.replace(/\/$/, "") || "/");
  }

  return routes;
}

export function getAllRoutes(): string[] {
  const routes = walkPages(pagesDir);
  const uniqueRoutes = Array.from(new Set(routes));
  return uniqueRoutes.sort();
}
