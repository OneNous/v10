type ImageProps = {
  src?: string | { src?: string };
  alt?: string;
  [key: string]: unknown;
};

function toAttrString(value: unknown): string {
  if (value === true) return "";
  if (value === false || value == null) return "";
  return String(value);
}

function renderAttrs(props: Record<string, unknown>): string {
  return Object.entries(props)
    .filter(([key]) => key !== "src" && key !== "alt")
    .map(([key, value]) => {
      const rendered = toAttrString(value);
      return rendered === "" ? "" : ` ${key}="${rendered}"`;
    })
    .join("");
}

export async function Image(props: ImageProps = {}): Promise<string> {
  const srcValue =
    typeof props.src === "string" ? props.src : (props.src?.src ?? "");
  const alt = props.alt ?? "";
  return `<img src="${srcValue}" alt="${alt}"${renderAttrs(props)} />`;
}

export async function Picture(): Promise<string> {
  return "<picture></picture>";
}
