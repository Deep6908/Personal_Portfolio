import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./milestone.css";

const manrope = localFont({
  src: "../../public/fonts/manrope-variable.ttf",
  variable: "--font-manrope",
  weight: "400 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deeptangshu Paul | Software Engineer",
  description: "Deeptangshu Paul — backend systems, data automation, and applied AI. Currently at IndusInd Bank; previously at MAQ Software.",
  icons: {
    icon: { url: "/favicon.png?v=2", type: "image/png", sizes: "32x32" },
    shortcut: "/favicon.png?v=2",
    apple: { url: "/apple-icon.png?v=2", type: "image/png", sizes: "180x180" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="bg-background text-text font-sans antialiased min-h-screen relative">
        {children}
      </body>
    </html>
  );
}
