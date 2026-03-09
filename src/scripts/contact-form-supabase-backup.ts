/**
 * Contact form dual-write to Supabase
 * Fires on form submit (capture phase) before HubSpot handler
 */

const FORM_ID = "wf-form-Contact-Form";

export function initContactFormSupabaseBackup(): void {
  const form = document.getElementById(FORM_ID) as HTMLFormElement | null;
  if (!form) return;

  form.addEventListener(
    "submit",
    () => {
      if (form.action && form.action.startsWith("http")) return;
      const fd = new FormData(form);
      const firstName = (fd.get("contact[first_name]") as string)?.trim() || "";
      const lastName = (fd.get("contact[last_name]") as string)?.trim() || "";
      const email = (fd.get("contact[email]") as string)?.trim() || "";
      const phone = (fd.get("contact[phone]") as string)?.trim() || "";
      const message = (fd.get("contact[body]") as string)?.trim() || "";

      if (email && message) {
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            phone: phone || undefined,
            message,
          }),
        }).catch(() => {});
      }
    },
    true,
  );
}
