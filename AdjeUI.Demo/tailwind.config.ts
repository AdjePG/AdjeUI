import type { Config } from "tailwindcss";
import path from "path";
import adjeUi from "../AdjeUI.LibraryCore/tailwind-preset";

// Absolute paths with forward slashes so the globs work the same on
// Windows and on Unix.
const p = (rel: string) => path.join(__dirname, rel).replace(/\\/g, "/");

export default {
  presets: [adjeUi],
  content: [p("./**/*.{ts,tsx,html}"), p("../AdjeUI.LibraryCore/src/**/*.{ts,tsx}")],
  plugins: [],
} satisfies Config;
