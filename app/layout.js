import "./globals.css";
import { config } from "../lib/config";

export const metadata = { title: config.namaUmkm, description: config.tagline };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
