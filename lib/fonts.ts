import { Inter, Spectral } from "next/font/google";

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const spectral = Spectral({
  subsets: ["latin"],
  weight: ["200", "400", "500", "600", "700"],
  variable: "--font-spectral",
});
