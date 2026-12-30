import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
});
const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Fasika Tesfaye | Mobile App Developer",
  description:
    "Third-year Software Engineering student at Bahir Dar University. I build mobile apps with React Native and Convex.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
