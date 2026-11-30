import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/great-vibes/400.css";
import "@fontsource/tiro-devanagari-marathi/400.css";
import "@fontsource/yatra-one/400.css";
import "./globals.css";

export const metadata = {
  title: "योगेश ❤ पूजा | शुभ विवाह निमंत्रण",
  description: "हळदी · रविवार, १३ डिसेंबर २०२६ · शुभ विवाह · सोमवार, १४ डिसेंबर २०२६, सकाळी ११:२१ वा. · मु. खेड-दिगर, ता. शहादा",
  openGraph: {
    title: "योगेश ❤ पूजा | शुभ विवाह निमंत्रण",
    description: "सस्नेह निमंत्रण · १३ व १४ डिसेंबर २०२६ · खेड-दिगर",
    type: "website",
  },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="mr">
      <body className="locked">{children}</body>
    </html>
  );
}
