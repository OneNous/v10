/**
 * Script Loader Utility
 * Provides lazy loading and conditional loading for scripts
 */

import { logger } from "./logger";

interface ScriptLoadOptions {
  async?: boolean;
  defer?: boolean;
  crossorigin?: string;
  integrity?: string;
}

/**
 * Load a script dynamically
 */
export function loadScript(
  src: string,
  options: ScriptLoadOptions = {},
): Promise<void> {
  return new Promise((resolve, reject) => {
    // Check if script is already loaded
    const existingScript = document.querySelector(`script[src="${src}"]`);
    if (existingScript) {
      logger.log(`Script already loaded: ${src}`);
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = options.async ?? true;
    script.defer = options.defer ?? false;

    if (options.crossorigin) {
      script.crossOrigin = options.crossorigin;
    }

    if (options.integrity) {
      script.integrity = options.integrity;
    }

    script.onload = () => {
      logger.log(`Script loaded successfully: ${src}`);
      resolve();
    };

    script.onerror = () => {
      logger.error(`Failed to load script: ${src}`);
      reject(new Error(`Failed to load script: ${src}`));
    };

    document.head.appendChild(script);
  });
}

/**
 * Load multiple scripts in sequence
 */
export async function loadScripts(
  scripts: string[],
  options: ScriptLoadOptions = {},
): Promise<void> {
  for (const src of scripts) {
    await loadScript(src, options);
  }
}

/**
 * Load multiple scripts in parallel
 */
export async function loadScriptsParallel(
  scripts: string[],
  options: ScriptLoadOptions = {},
): Promise<void> {
  await Promise.all(scripts.map((src) => loadScript(src, options)));
}

/**
 * Check if a script is already loaded by checking for a global variable
 */
export function isScriptLoaded(globalVar: string): boolean {
  return typeof (window as any)[globalVar] !== "undefined";
}

/**
 * Wait for a script to be available (polling)
 */
export function waitForScript(
  globalVar: string,
  timeout: number = 10000,
  interval: number = 100,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const checkScript = () => {
      if (isScriptLoaded(globalVar)) {
        resolve();
        return;
      }

      if (Date.now() - startTime > timeout) {
        reject(new Error(`Timeout waiting for script: ${globalVar}`));
        return;
      }

      setTimeout(checkScript, interval);
    };

    checkScript();
  });
}
