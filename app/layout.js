import "./globals.css";

export const metadata = {
  title: "Critical Rounds — ICU Clinical Reasoning",
  description: "A deterministic critical-care simulation and conference platform.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
