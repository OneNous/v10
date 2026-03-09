// @ts-nocheck - Test configuration file, type checking handled by vitest
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { transform as astroTransform } from "@astrojs/compiler";
import { transform as esbuildTransform } from "esbuild";

export default defineConfig(() => {
  const projectRoot = fileURLToPath(new URL(".", import.meta.url));
  const srcRoot = resolve(projectRoot, "src");
  const astroAssetsMock = resolve(srcRoot, "test", "astroAssetsMock.ts");

  return {
    plugins: [
      {
        name: "css-mock",
        enforce: "pre",
        load(id: string) {
          if (id.endsWith(".css")) {
            return "export default {};";
          }
        },
      },
      {
        name: "astro-test-compiler",
        enforce: "pre",
        async transform(code: string, id: string) {
          if (!id.endsWith(".astro")) return;
          try {
            const result = await astroTransform(code, {
              filename: id,
              sourcemap: "inline",
            });
            let compiled = result.code;
            const metadataStub =
              "const $$createMetadata = () => ({ modules: [], hydratedComponents: [], clientOnlyComponents: [], hydrationDirectives: new Set([]), hoisted: [] });\n";
            compiled = compiled.replace(
              /createMetadata as \$\$createMetadata\s*,?/g,
              "",
            );
            if (compiled.includes("$$createMetadata")) {
              const withStub = compiled.replace(
                /from "astro\/runtime\/server\/index\.js";\r?\n/,
                `from "astro/runtime/server/index.js";\n\n${metadataStub}\n`,
              );
              compiled = withStub.includes("$$createMetadata")
                ? `${metadataStub}\n${withStub}`
                : withStub;
            }
            compiled = compiled.replace(
              /export const \$\$metadata = \$\$createMetadata\([^;]*\);/g,
              "export const $$metadata = { modules: [], hydratedComponents: [], clientOnlyComponents: [], hydrationDirectives: new Set([]), hoisted: [] };",
            );
            const transpiled = await esbuildTransform(compiled, {
              loader: "ts",
              format: "esm",
              target: "es2020",
              sourcemap: "inline",
              sourcefile: id,
            });
            return {
              code: transpiled.code,
              map: transpiled.map || result.map || undefined,
            };
          } catch (error) {
            // Ensure error is properly serializable
            let errorMessage: string;
            if (error instanceof Error) {
              errorMessage = `${error.name}: ${error.message}`;
              if (error.stack) {
                errorMessage += `\n${error.stack}`;
              }
              if (error.cause) {
                errorMessage += `\nCause: ${error.cause}`;
              }
            } else {
              try {
                errorMessage = JSON.stringify(error, null, 2);
              } catch {
                errorMessage = String(error);
              }
            }
            const transformedError = new Error(
              `Failed to transform Astro file ${id}: ${errorMessage}`,
            );
            transformedError.stack =
              error instanceof Error ? error.stack : undefined;
            throw transformedError;
          }
        },
      },
    ],
    resolve: {
      alias: {
        "astro:assets": astroAssetsMock,
        "@": srcRoot,
        "@components": resolve(srcRoot, "components"),
        "@utils": resolve(srcRoot, "utils"),
        "@data": resolve(srcRoot, "data"),
        "@types": resolve(srcRoot, "types"),
        "@styles": resolve(srcRoot, "styles"),
        "@config": resolve(srcRoot, "config"),
        "@constants": resolve(srcRoot, "constants"),
        "@templates": resolve(srcRoot, "templates"),
      },
    },
    test: {
      environment: "jsdom",
      include: ["src/**/*.test.ts"],
      setupFiles: ["src/test/setup.ts"],
      coverage: {
        reporter: ["text", "lcov", "html"],
        include: [
          "src/utils/**/*.ts",
          "src/scripts/**/*.ts",
          "src/data/**/*.ts",
          "src/components/**/*.astro",
        ],
        exclude: ["src/utils/logger.ts", "src/**/*.test.ts", "src/test/**/*"],
        thresholds: {
          // Set baseline thresholds - can be increased as coverage improves
          statements: 30,
          branches: 20,
          functions: 25,
          lines: 30,
        },
      },
    },
  };
});
