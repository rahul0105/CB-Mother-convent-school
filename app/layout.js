import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-devanagari";
import "./globals.css";

export const metadata = {
  title: "CB Mother Convent School, Ghazipur | Nursery to Class 8",
  description:
    "CB Mother Convent School, Ghazipur (UP): Nursery to Class 8. Admissions open for session 2027-28.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
