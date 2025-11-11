// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: " TinyHomestay ",
  description: "Transform how you run your homestay",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Add a background color to the body */}
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}