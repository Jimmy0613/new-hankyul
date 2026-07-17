import sanitizeHtml from "sanitize-html";

const allowedTags = ["p", "br", "h1", "h2", "h3", "blockquote", "hr", "strong", "b", "em", "i", "u", "span", "a", "img", "ul", "ol", "li"];

export function sanitizeColumnHtml(html = "") {
  return sanitizeHtml(html, {
    allowedTags,
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt"],
      p: ["class", "style", "data-bullet-kind", "data-bullet-marker-text", "data-bullet-marker-color", "data-bullet-marker-bold"],
      span: ["style"],
      h1: ["style"],
      h2: ["style"],
      h3: ["style"],
    },
    allowedClasses: { p: ["custom-bullet"] },
    allowedStyles: {
      "*": {
        color: [/^#[0-9a-f]{3,8}$/i, /^rgba?\([\d\s,.%]+\)$/i],
        "text-align": [/^(left|right|center|justify)$/],
        "--bullet-marker-color": [/^#[0-9a-f]{3,8}$/i],
        "--bullet-marker-font-weight": [/^(400|500|600|700|800)$/],
      },
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowProtocolRelative: false,
    disallowedTagsMode: "discard",
    transformTags: {
      a: (_tagName, attributes) => {
        const target = attributes.target === "_blank" ? "_blank" : undefined;
        return { tagName: "a", attribs: { ...attributes, ...(target ? { target, rel: "noopener noreferrer" } : {}), ...(!target ? { rel: "" } : {}) } };
      },
    },
  });
}

export function extractColumnText(html = "") {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();
}

export function safeBadgeColor(value: string | null | undefined, fallback: string) {
  return value && /^#[0-9a-f]{3,8}$/i.test(value) ? value : fallback;
}
