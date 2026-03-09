/**
 * Rive Animation Initialization
 * Initializes all Rive animations on the page using @rive-app/canvas
 * Respects prefers-reduced-motion for accessibility
 */

import { logger } from "../utils/logger";
import { prefersReducedMotion } from "../utils/reducedMotion";

// Store Rive class and Layout utilities once loaded
let Rive: any = null;
let Layout: any = null;
let Fit: any = null;
let Alignment: any = null;
let riveLoadPromise: Promise<any> | null = null;

// Lazy load Rive package
async function loadRive() {
  if (Rive && Layout && Fit && Alignment) {
    return { Rive, Layout, Fit, Alignment };
  }
  if (riveLoadPromise) return riveLoadPromise;

  riveLoadPromise = import("@rive-app/canvas")
    .then((module) => {
      Rive = module.Rive;
      Layout = module.Layout;
      Fit = module.Fit;
      Alignment = module.Alignment;

      // Log what we got to help debug
      logger.log("✅ Loaded Rive module:", {
        hasRive: !!Rive,
        hasLayout: !!Layout,
        hasFit: !!Fit,
        hasAlignment: !!Alignment,
        FitKeys: Fit ? Object.keys(Fit) : [],
        AlignmentKeys: Alignment ? Object.keys(Alignment) : [],
      });

      return { Rive, Layout, Fit, Alignment };
    })
    .catch((e) => {
      logger.warn(
        "@rive-app/canvas not available. Rive animations will be disabled. Run: npm install @rive-app/canvas",
        e,
      );
      return null;
    });

  return riveLoadPromise;
}

interface RiveElement extends HTMLElement {
  riveInstance?: any;
}

// Track all Rive instances for resize handling and cleanup
const riveInstances: any[] = [];

export async function initRiveAnimations(
  container: Document | HTMLElement = document,
) {
  // Skip Rive animations if user prefers reduced motion
  if (prefersReducedMotion()) {
    logger.log("⚠️ Skipping Rive animations (prefers-reduced-motion)");
    return;
  }

  // Load Rive package
  const riveModule = await loadRive();

  // Check if Rive is available
  if (!riveModule || !riveModule.Rive) {
    return;
  }

  // Select all elements with data-rive-url attribute
  // Also check for .rive__file class (reference HTML uses this)
  // Match all possible Rive element patterns
  const riveElements = container.querySelectorAll<HTMLElement>(
    '[data-rive-url], .rive__file, .rive__bento, [class*="rive"]',
  );

  // Filter to only elements that have data-rive-url
  const validRiveElements = Array.from(riveElements).filter((el) =>
    el.hasAttribute("data-rive-url"),
  );

  if (validRiveElements.length === 0) {
    logger.warn("No Rive elements found with data-rive-url attribute");
    return;
  }

  logger.log(
    `✅ Found ${validRiveElements.length} Rive elements to initialize`,
  );

  // Create an Intersection Observer for lazy loading
  // Optimized: Reduced rootMargin and threshold for better performance
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const element = entry.target as RiveElement;

        if (entry.isIntersecting) {
          // Initialize Rive if not already initialized
          if (!element.riveInstance && riveModule && riveModule.Rive) {
            initializeRiveElement(element, riveModule);
          }

          // Resume animation when visible (performance optimization)
          if (
            element.riveInstance &&
            typeof element.riveInstance.play === "function"
          ) {
            try {
              element.riveInstance.play();
            } catch (e) {
              // Ignore play errors
            }
          }
        } else {
          // Pause when leaving viewport (for performance)
          if (
            element.riveInstance &&
            typeof element.riveInstance.pause === "function"
          ) {
            try {
              element.riveInstance.pause();
            } catch (e) {
              // Ignore pause errors
            }
          }
        }
      });
    },
    {
      rootMargin: "100px", // Start loading before element is visible
      threshold: 0.01, // Reduced threshold for faster detection
    },
  );

  // Initialize Rive for each element
  validRiveElements.forEach((element) => {
    // Ensure canvas exists, create if not
    let canvas = element.querySelector("canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.style.height = "100%";
      canvas.style.width = "100%";
      canvas.style.display = "block";
      canvas.style.position = "absolute";
      canvas.style.inset = "0%";
      canvas.style.objectFit = "contain";
      element.appendChild(canvas);
      logger.log("✅ Created canvas for Rive element:", element);
    } else {
      // Ensure existing canvas has proper styles
      canvas.style.height = "100%";
      canvas.style.width = "100%";
      canvas.style.display = "block";
      canvas.style.position = "absolute";
      canvas.style.inset = "0%";
      canvas.style.objectFit = "contain";
    }

    // If autoplay is true, initialize immediately
    // Otherwise, use Intersection Observer
    const isAutoplay = element.dataset.riveAutoplay === "true";

    if (isAutoplay) {
      initializeRiveElement(element, riveModule);
    } else {
      observer.observe(element);
    }
  });
}

function initializeRiveElement(element: RiveElement, riveModule: any) {
  // Skip if already initialized
  if (element.riveInstance) {
    return;
  }

  const canvas = element.querySelector("canvas");
  if (!canvas) {
    logger.warn("Rive element missing canvas:", element);
    return;
  }

  const riveUrl = element.dataset.riveUrl;
  if (!riveUrl) {
    logger.warn("Rive element missing data-rive-url:", element);
    return;
  }

  if (!riveModule || !riveModule.Rive) {
    logger.warn("Rive class not available");
    return;
  }

  const RiveClass = riveModule.Rive;
  const LayoutClass = riveModule.Layout;
  const FitEnum = riveModule.Fit;
  const AlignmentEnum = riveModule.Alignment;

  try {
    // Get all data attributes
    const autoplay = element.dataset.riveAutoplay === "true";
    const stateMachine = element.dataset.riveStateMachine;
    const artboard = element.dataset.riveArtboard;
    const fitStr = (element.dataset.riveFit as string) || "contain";
    const alignmentStr = (element.dataset.riveAlignment as string) || "center";
    const isTouchScrollEnabled =
      element.dataset.riveIsTouchScrollEnabled === "true";
    const automaticallyHandleEvents =
      element.dataset.riveAutomaticallyHandleEvents === "true";

    // Map string values to Rive enum values
    // Match the exact pattern from Rive documentation: new Layout({ fit: Fit.Contain, alignment: Alignment.Center })
    const fitMap: Record<string, any> = {
      contain: FitEnum.Contain,
      cover: FitEnum.Cover,
      fill: FitEnum.Fill,
      fitWidth: FitEnum.FitWidth,
      fitHeight: FitEnum.FitHeight,
      none: FitEnum.None,
      scaleDown: FitEnum.ScaleDown,
    };

    const alignmentMap: Record<string, any> = {
      center: AlignmentEnum.Center,
      topLeft: AlignmentEnum.TopLeft,
      topCenter: AlignmentEnum.TopCenter,
      topRight: AlignmentEnum.TopRight,
      centerLeft: AlignmentEnum.CenterLeft,
      centerRight: AlignmentEnum.CenterRight,
      bottomLeft: AlignmentEnum.BottomLeft,
      bottomCenter: AlignmentEnum.BottomCenter,
      bottomRight: AlignmentEnum.BottomRight,
    };

    // Get enum values - use direct enum access (no optional chaining) as per Rive docs
    const fit = fitMap[fitStr] ?? FitEnum.Contain;
    const alignment = alignmentMap[alignmentStr] ?? AlignmentEnum.Center;

    logger.log("Initializing Rive animation:", {
      url: riveUrl,
      autoplay,
      stateMachine,
      artboard,
      fit: fitStr,
      alignment: alignmentStr,
      fitEnum: fit,
      alignmentEnum: alignment,
      isTouchScrollEnabled,
      automaticallyHandleEvents,
    });

    // Create Layout instance exactly as shown in Rive documentation
    // Pattern: new Layout({ fit: Fit.Contain, alignment: Alignment.Center })
    let layout: any = undefined;
    if (LayoutClass && FitEnum && AlignmentEnum) {
      try {
        // Create Layout instance matching Rive docs pattern
        layout = new LayoutClass({
          fit: fit,
          alignment: alignment,
        });

        logger.log("✅ Created Layout instance:", {
          fit,
          alignment,
          fitStr,
          alignmentStr,
        });
      } catch (layoutError) {
        logger.error("❌ Failed to create Layout:", layoutError, {
          fit,
          alignment,
          fitStr,
          alignmentStr,
        });
        // If Layout creation fails, omit it entirely (Rive will use defaults)
        layout = undefined;
      }
    } else {
      logger.warn(
        "⚠️ Layout/Fit/Alignment classes not available, Rive will use default layout",
      );
    }

    // Build Rive options
    // Always include layout if we successfully created one
    // If layout creation failed, omit it entirely (Rive will use internal defaults)
    const riveOptions: any = {
      src: riveUrl,
      canvas: canvas,
      autoplay: autoplay,
      stateMachines: stateMachine ? [stateMachine] : undefined,
      artboard: artboard || undefined,
      isTouchScrollEnabled: isTouchScrollEnabled,
      automaticallyHandleEvents: automaticallyHandleEvents,
      // Performance optimization: Use lower frame rate when not in viewport
      // Rive will automatically optimize rendering
    };

    // Only add layout if we successfully created a Layout instance
    // Don't pass undefined - either pass a valid Layout or omit the property
    if (layout) {
      riveOptions.layout = layout;
    }
    // If layout is undefined, don't add it - Rive will handle defaults internally

    // Add callbacks to riveOptions
    // CRITICAL: onLoad must call resizeDrawingSurfaceToCanvas() to prevent blurry canvas on high-DPI displays
    // We'll create the instance first, then set up the callback that references it
    const rive = new RiveClass({
      ...riveOptions,
      onLoad: () => {
        logger.log("✅ Rive animation loaded successfully:", riveUrl);
        // Ensure canvas is visible and properly sized
        if (canvas) {
          canvas.style.display = "block";
          canvas.style.width = "100%";
          canvas.style.height = "100%";
        }
        // CRITICAL: Prevent blurry canvas on high-DPI displays
        // Must be called in onLoad callback per Rive documentation
        try {
          rive.resizeDrawingSurfaceToCanvas();
          logger.log("✅ Called resizeDrawingSurfaceToCanvas for:", riveUrl);
        } catch (error) {
          logger.warn("⚠️ resizeDrawingSurfaceToCanvas failed:", error);
        }

        // CRITICAL: Set parent element opacity to 1 when Rive loads (fixes hero opacity: 0)
        if (element) {
          element.style.opacity = "1";
          element.style.transform =
            "translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)";
          // Hero: mark container so fallback is hidden and canvas is shown
          const heroContainer = element.closest(".rive__hero");
          if (heroContainer) {
            heroContainer.classList.add("rive-loaded");
            heroContainer.classList.remove("rive-fallback-visible");
          }
        }

        // Optimized: Use requestAnimationFrame for faster rendering check
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            // Double RAF ensures we check after Rive has rendered
            if (canvas && canvas.width > 0 && canvas.height > 0) {
              // Optimized: Check a smaller sample area (10x10 instead of 100x100)
              const context = canvas.getContext("2d", {
                willReadFrequently: false,
              });
              if (context) {
                try {
                  // Sample only a tiny area for performance
                  const sampleSize = Math.min(
                    10,
                    Math.min(canvas.width, canvas.height),
                  );
                  const imageData = context.getImageData(
                    0,
                    0,
                    sampleSize,
                    sampleSize,
                  );
                  // Check if any non-transparent pixels exist (optimized check)
                  let hasPixels = false;
                  for (let i = 0; i < imageData.data.length; i += 4) {
                    if (imageData.data[i + 3] > 0) {
                      // Alpha channel
                      hasPixels = true;
                      break;
                    }
                  }

                  if (hasPixels) {
                    // Rive is actually rendering - show it and hide SVG fallback
                    const riveWrapper = element.closest(".rive_wrapper");
                    if (riveWrapper) {
                      riveWrapper.classList.add("rive-working");
                    }

                    // Hide SVG fallback
                    const riveWrap = element.closest(".rive__visua-wrap");
                    if (riveWrap) {
                      const svgContainer = riveWrap.querySelector(
                        ".rive__inner.is-bento.hide-on-desktop",
                      );
                      if (svgContainer) {
                        (svgContainer as HTMLElement).style.display = "none";
                      }
                    }

                    // Hide sticky card SVG
                    const stickyCard = element.closest(".sticky-card");
                    if (stickyCard) {
                      const svgImage = stickyCard.querySelector(
                        ".image_test.hide-on-desktop",
                      );
                      if (svgImage) {
                        (svgImage as HTMLElement).style.display = "none";
                      }
                    }
                  }
                } catch (e) {
                  // Silently fail - assume Rive is working if no error
                  const riveWrapper = element.closest(".rive_wrapper");
                  if (riveWrapper) {
                    riveWrapper.classList.add("rive-working");
                  }
                }
              }
            }
          });
        });
      },
      onLoadError: (error: any) => {
        logger.error("❌ Rive animation failed to load:", riveUrl, error);

        // Hero: show fallback image when Rive fails
        const heroContainer = element.closest(".rive__hero");
        if (heroContainer) {
          heroContainer.classList.add("rive-fallback-visible");
          heroContainer.classList.remove("rive-loaded");
        }

        // Ensure SVG fallbacks are visible (they should already be visible by default CSS)
        const riveWrap = element.closest(".rive__visua-wrap");

        // Hide the Rive wrapper
        const riveWrapper = riveWrap?.querySelector(".rive_wrapper");
        if (riveWrapper) {
          (riveWrapper as HTMLElement).style.display = "none";
          riveWrapper.classList.remove("rive-working");
        }

        // For bento cards: Ensure SVG fallback is visible
        const svgContainer = riveWrap?.querySelector(
          ".rive__inner.is-bento.hide-on-desktop",
        );
        if (svgContainer) {
          (svgContainer as HTMLElement).style.display = "flex";
          (svgContainer as HTMLElement).style.visibility = "visible";
          (svgContainer as HTMLElement).style.opacity = "1";
          (svgContainer as HTMLElement).style.zIndex = "10";
          logger.log(
            "✅ Showing bento SVG fallback for failed Rive animation:",
            riveUrl,
          );
        }

        // For sticky cards: Ensure SVG fallback is visible
        const stickyCard = element.closest(".sticky-card");
        if (stickyCard) {
          const svgImage = stickyCard.querySelector(
            ".image_test.hide-on-desktop",
          );
          if (svgImage) {
            (svgImage as HTMLElement).style.display = "block";
            (svgImage as HTMLElement).style.visibility = "visible";
            (svgImage as HTMLElement).style.opacity = "1";
            (svgImage as HTMLElement).style.zIndex = "10";
            logger.log(
              "✅ Showing sticky card SVG fallback for failed Rive animation:",
              riveUrl,
            );
          }
        }
      },
    });

    // Store instance on element for later access
    element.riveInstance = rive;

    // Track instance for resize handling
    riveInstances.push(rive);

    logger.log("✅ Rive instance created for:", riveUrl);
  } catch (error) {
    logger.error("❌ Error initializing Rive animation:", error, element);
  }
}

// Handle window resize events to maintain proper canvas scaling
// Optimized: Use requestAnimationFrame + debounce for better performance
if (typeof window !== "undefined") {
  let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
  let resizeRAF: number | null = null;

  window.addEventListener("resize", () => {
    // Cancel pending RAF
    if (resizeRAF !== null) {
      cancelAnimationFrame(resizeRAF);
    }

    // Debounce resize events for performance
    if (resizeTimeout) {
      clearTimeout(resizeTimeout);
    }

    resizeTimeout = setTimeout(() => {
      // Use RAF to batch resize operations
      resizeRAF = requestAnimationFrame(() => {
        riveInstances.forEach((instance) => {
          if (
            instance &&
            typeof instance.resizeDrawingSurfaceToCanvas === "function"
          ) {
            try {
              instance.resizeDrawingSurfaceToCanvas();
            } catch (error) {
              // Silently fail - resize errors are non-critical
            }
          }
        });
        resizeRAF = null;
      });
    }, 200); // Increased debounce for better performance
  });
}

// Auto-initialize on DOMContentLoaded if this script is loaded directly
if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initRiveAnimations().catch((err) =>
        logger.error("Rive init error:", err),
      );
    });
  } else {
    // DOM already loaded
    initRiveAnimations().catch((err) => logger.error("Rive init error:", err));
  }
}
