/**
 * Form utilities
 * Form validation and submission handlers
 */

import { logger } from "./logger";

// 37 - Reset HubSpot
export function resetHubSpot(
  container: Document | HTMLElement = document,
): void {
  let blockedDomains: string[] = [];
  fetch("https://hubspotonwebflow.com/assets/js/blockedDomains.json")
    .then((response) => response.json())
    .then((data) => {
      blockedDomains = data;
    })
    .catch((error) => logger.error("Error loading blocked domains:", error));

  const updateFormData = (formData: FormData) => {
    for (const [name, _value] of formData.entries()) {
      switch (name) {
        case "hutk": {
          const cookies = document.cookie.split(";");
          const cookieMap: Record<string, string> = {};

          cookies.forEach((cookie) => {
            const [cookieName, cookieValue] = cookie.trim().split("=");
            cookieMap[cookieName] = cookieValue;
          });

          const hubspotCookie = cookieMap["hubspotutk"];
          if (hubspotCookie) {
            formData.set(name, hubspotCookie);
          }
          break;
        }
        case "pageUri":
          formData.set(name, window.location.href);
          break;
        case "pageName":
          formData.set(name, document.title);
          break;
        case "pageId":
          formData.set(name, window.location.pathname);
          break;
      }
    }
    return formData;
  };

  const webflowHubSpotForms =
    container.querySelectorAll<HTMLFormElement>("[data-hs-form]");
  if (webflowHubSpotForms.length > 0) {
    webflowHubSpotForms.forEach(async (form) => {
      const actionUrl = new URL(form.action);
      const pathParts = actionUrl.pathname.split("/");
      const id = pathParts[pathParts.length - 1];
      let blockList = false;

      try {
        const response = await fetch(
          `https://hubspotonwebflow.com/api/forms/blockList?id=${id}`,
        );
        const data = await response.json();
        blockList = data;
      } catch (error) {
        logger.error("Error fetching block list:", error);
      }

      let isBlocked = false;
      const submitButton = form.querySelector<
        HTMLButtonElement | HTMLInputElement
      >('input[type="submit"], button[type="submit"]');

      if (blockList && (blockList as any).enabled) {
        let additionalBlockedDomains: string[] = [];
        if (
          (blockList as any).additionalBlockedDomains &&
          Array.isArray((blockList as any).additionalBlockedDomains) &&
          (blockList as any).additionalBlockedDomains.length > 0
        ) {
          additionalBlockedDomains = (blockList as any)
            .additionalBlockedDomains;
          blockedDomains.push(...additionalBlockedDomains);
        }

        const emailInputs = form.querySelectorAll<HTMLInputElement>(
          'input[type="email"]',
        );
        emailInputs.forEach((input) => {
          input.addEventListener("input", () => {
            const email = input.value;
            const emailDomain = email.split("@")[1];

            const warningMessage = document.createElement("p");
            warningMessage.style.cssText =
              "color: red; margin-top: 1rem; margin-bottom: 1rem; font-size: 1rem; display: none;";
            const existingWarningMessage =
              input.parentNode?.querySelector(".warning-message");

            if (blockedDomains.includes(emailDomain)) {
              isBlocked = true;
              void isBlocked; // Set but not currently checked
              if (submitButton) {
                submitButton.disabled = true;
                submitButton.style.cursor = "not-allowed";
                submitButton.style.backgroundColor = "grey";
              }
              warningMessage.className = "warning-message";
              warningMessage.textContent =
                "This email domain is blocked. Please enter a different email.";
              warningMessage.style.display = "block";
              if (existingWarningMessage) {
                existingWarningMessage.remove();
              }
              input.parentNode?.appendChild(warningMessage);
            } else {
              isBlocked = false;
              void isBlocked; // Set but not currently checked
              if (submitButton) {
                submitButton.disabled = false;
                submitButton.style.cursor = "";
                submitButton.style.backgroundColor = "";
              }
              if (existingWarningMessage) {
                existingWarningMessage.remove();
              }
            }
          });
        });
      }

      const checkboxes = form.querySelectorAll<HTMLInputElement>(
        'input[type="checkbox"][required]',
      );
      const checkboxMap: Record<string, HTMLInputElement[]> = {};
      checkboxes.forEach((checkbox) => {
        const name = checkbox.name;
        if (!checkboxMap[name]) {
          checkboxMap[name] = [];
        }
        checkboxMap[name].push(checkbox);
      });

      let isCheckboxValidationFailed = false;
      Object.values(checkboxMap).forEach((checkboxGroup) => {
        if (checkboxGroup.length > 1) {
          const errorMessage = document.createElement("div");
          errorMessage.textContent = "At least one checkbox must be checked.";
          errorMessage.style.cssText =
            "color: red; display: none; margin-top: 1rem; margin-bottom: 1rem; font-size: 1rem;";

          checkboxGroup.forEach((checkbox) => {
            checkbox.required = false;
            checkbox.addEventListener("change", () => {
              if (checkbox.checked) {
                errorMessage.style.display = "none";
                isCheckboxValidationFailed = false;
              }
            });
          });

          form.appendChild(errorMessage);

          form.addEventListener("submit", (event) => {
            const isChecked = checkboxGroup.some(
              (checkbox) => checkbox.checked,
            );
            if (!isChecked) {
              event.preventDefault();
              errorMessage.style.display = "block";
              isCheckboxValidationFailed = true;
            } else {
              errorMessage.style.display = "none";
              isCheckboxValidationFailed = false;
            }
          });
        }
      });

      form.addEventListener("submit", async (event) => {
        if (isCheckboxValidationFailed) {
          return;
        }

        event.preventDefault();
        let formData = new FormData(form);
        formData = updateFormData(formData);

        try {
          const response = await fetch(form.action, {
            method: form.method,
            body: formData,
          });
          const data = await response.json();

          if ("redirectUri" in data) {
            window.location.href = data.redirectUri;
          }

          if ("inlineMessage" in data) {
            const message = document.createElement("div");
            message.textContent = data.inlineMessage;
            message.style.cssText =
              "color: green; margin-top: 1rem; margin-bottom: 1rem; font-size: 1rem;";
            form.appendChild(message);
          }
        } catch (error) {
          logger.error("Error submitting form:", error);
          // Show user-friendly error message
          const errorMsg = document.createElement("div");
          errorMsg.textContent = "Failed to submit form. Please try again.";
          errorMsg.style.cssText =
            "color: red; margin-top: 1rem; padding: 1rem;";
          form.appendChild(errorMsg);

          // Auto-remove after 5 seconds
          setTimeout(() => errorMsg.remove(), 5000);
        }
      });
    });
  }
}

// 45 - Preventer
export function preventer(_container: Document | HTMLElement = document): void {
  setTimeout(() => {
    const honeypotField =
      document.querySelector<HTMLInputElement>(".company_info");
    const submitButton = document.querySelector<
      HTMLButtonElement | HTMLInputElement
    >('form button[type="submit"]');

    if (honeypotField && submitButton) {
      honeypotField.addEventListener("input", function () {
        if (honeypotField.value.trim() !== "") {
          submitButton.disabled = true;
          submitButton.style.opacity = "0.5";
        } else {
          submitButton.disabled = false;
          submitButton.style.opacity = "1";
        }
      });
    }
  }, 2000);
}
