// AdjeUI's theme variables as Tailwind colours (`text-muted`, `bg-card`,
// `border-border`…), so every app writes the same tokens. Use it as a preset:
//   import adjeUi from "adje-shared-ui/tailwind-preset";
//   export default { presets: [adjeUi], content: [...] };
// `accent` is the app's own --accent-blue (its brand colour, or a zone's).

/** @type {Partial<import("tailwindcss").Config>} */
module.exports = {
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        border: "var(--border)",
        hover: "var(--hover)",
        secondary: "var(--secondary)",
        positive: "var(--positive)",
        negative: "var(--negative)",
        warning: "var(--warning)",
        muted: "var(--muted)",
        accent: "var(--accent-blue)",
      },
    },
  },
};
