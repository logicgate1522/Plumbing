import { DM_Sans, Inter, Manrope, Montserrat, Poppins, Roboto } from "next/font/google";

// Only the default is preloaded. Browsers download the others only when a page uses them.
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], preload: false });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], preload: false });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], preload: false });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], preload: false });
const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"], preload: false });

export const fontVariables = [manrope, poppins, inter, dmSans, montserrat, roboto]
  .map((font) => font.variable)
  .join(" ");
