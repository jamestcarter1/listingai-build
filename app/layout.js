import "./globals.css";

export const metadata = {
  title: "ListingAI",
  description: "Write better listings in minutes, not hours.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
