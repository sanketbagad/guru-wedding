import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/great-vibes/400.css";
import "@fontsource/tiro-devanagari-marathi/400.css";
import "@fontsource/yatra-one/400.css";
import "./globals.css";

export const metadata = {
  title: "Yogesh & Pooja | Wedding Invitation",
  description: "Haldi · 13 December 2026 · Wedding · 14 December 2026, 11:21 AM · Khed-Digar, Tal: Shahada, Maharashtra",
  openGraph: {
    title: "Yogesh & Pooja | Wedding Invitation",
    description: "You are cordially invited · 13 & 14 December 2026 · Khed-Digar",
    type: "website",
  },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="locked">{children}</body>
    </html>
  );
}
