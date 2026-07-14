import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AuraWood | Premium Fine Handcrafted Furniture",
  description: "Experience the ultimate expression of luxury comfort and design. Shop our premium, handcrafted collection of solid oak, walnut, and Italian velvet furniture.",
  openGraph: {
    title: "AuraWood | Handcrafted Luxury Furniture",
    description: "Experience the ultimate expression of luxury comfort and design. Handcrafted furniture for living rooms, offices, bedrooms and dining rooms.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
