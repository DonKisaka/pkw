import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "pkw.finance",
  description: "PKW Corporate Solutions - Accounting Consultant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
