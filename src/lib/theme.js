/** Theme choices shared by the demo toolbar and the root layout. Preset colours also live in globals.css. */
export const colorPresets = [
  { id: "blue", label: "Blue", hex: "#1765bd" },
  { id: "navy", label: "Navy", hex: "#1e3a6e" },
  { id: "teal", label: "Teal", hex: "#0b7470" },
  { id: "orange", label: "Orange", hex: "#b4500a" },
  { id: "red", label: "Red", hex: "#b8282f" },
  { id: "green", label: "Green", hex: "#1c7a44" },
  { id: "charcoal", label: "Charcoal", hex: "#353d48" },
];

export const fontChoices = [
  { id: "manrope", label: "Manrope" },
  { id: "poppins", label: "Poppins" },
  { id: "inter", label: "Inter" },
  { id: "dm-sans", label: "DM Sans" },
  { id: "montserrat", label: "Montserrat" },
  { id: "roboto", label: "Roboto" },
];

export const STORAGE_KEY = "plumbing-demo-theme";

const channel = (value) => {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (rgb) => "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

export function contrastWithWhite(hex) {
  const [r, g, b] = toRgb(hex).map(channel);
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

/**
 * Darkens a custom colour until white text on it, and the colour as text on
 * light backgrounds, both stay readable.
 */
export function readableColor(hex) {
  let rgb = toRgb(hex);
  while (contrastWithWhite(toHex(rgb)) < 5) rgb = rgb.map((v) => v * 0.94);
  return toHex(rgb);
}

/** Runs before first paint so a saved demo theme never flashes the default. */
export const themeScript = `try{var t=JSON.parse(localStorage.getItem("${STORAGE_KEY}")),d=document.documentElement;if(t){if(t.font)d.dataset.font=t.font;if(t.color)d.dataset.color=t.color;if(t.color==="custom"&&t.custom)d.style.setProperty("--primary",t.custom)}}catch(e){}`;
