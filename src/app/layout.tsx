import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OSA Optimization Initiative — Dashboard",
  description:
    "Project dashboard for the OSA Optimization Initiative. Track stages, updates, and documentation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-foreground">
        {children}
      </body>
    </html>
  );
}
