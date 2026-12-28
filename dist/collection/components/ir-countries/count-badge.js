import { h } from "@stencil/core";
/** How many items a section holds. Nothing while it is empty. Styled by `editor.css`. */
export const CountBadge = ({ count }) => count > 0 && (h("wa-badge", { class: "editor__count", variant: "neutral", appearance: "filled", pill: true }, count));
