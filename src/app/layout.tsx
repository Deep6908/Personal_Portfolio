import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Deeptangshu Paul | Software Engineer",
  description: "Portfolio of Deeptangshu Paul - CS @ NIT Durgapur, SWE Intern @ MAQ Software.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-background text-text font-sans antialiased min-h-screen relative overflow-x-hidden">
        <div className="fixed inset-0 z-[-1] bg-noise pointer-events-none opacity-50 mix-blend-overlay"></div>
        {children}
      </body>
    </html>
  );
}
