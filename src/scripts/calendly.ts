/**
 * Calendly Integration
 * Loads Calendly widget for meeting booking
 */

export function initCalendly(
  container: Document | HTMLElement = document,
): void {
  const form = container.querySelector("[data-form='calendly']");
  if (!form) return;

  // Check if Calendly script is already loaded
  if (document.querySelector('script[src*="calendly.com"]')) {
    // Hide loader if it exists
    const loader = form
      .closest(".demo_wrap")
      ?.querySelector(".callendly__loader");
    if (loader) {
      (loader as HTMLElement).style.display = "none";
    }
    return;
  }

  // Find the calendly_form container
  const calendlyForm = form.querySelector(".calendly_form");
  if (!calendlyForm) return;

  // Insert Calendly widget HTML
  calendlyForm.insertAdjacentHTML(
    "beforeend",
    `
    <div 
        class="calendly-inline-widget" 
        data-url="https://calendly.com/boris-raichman/coilshield-demo?background_color=A1B5BF&text_color=000000&primary_color=000000" 
        style="width:100%;height:50vh;max-height:50vh;"
    ></div>
  `,
  );

  // Load Calendly script
  const script = document.createElement("script");
  script.src = "https://assets.calendly.com/assets/external/widget.js";
  script.async = true;

  // Hide loader when script loads
  script.onload = () => {
    const loader = form
      .closest(".demo_wrap")
      ?.querySelector(".callendly__loader");
    if (loader) {
      (loader as HTMLElement).style.display = "none";
    }
  };

  document.body.appendChild(script);
}
