import { render, h } from "preact";

export default async () => {
  render(h(Extension), document.body);
};

function Extension() {
  const { data, i18n } = shopify;
  const productId = data?.selected?.[0]?.id ?? "";

  return h(
    "s-admin-block",
    { heading: i18n.translate("title"), collapsedSummary: "CoilShield" },
    h(
      "s-stack",
      { direction: "block" },
      h(
        "s-text",
        null,
        "CoilShield HVAC coil protection. Product: ",
        productId ? "loaded" : "—"
      ),
      h("s-paragraph", null, "Add this block on product pages to show CoilShield info.")
    )
  );
}
