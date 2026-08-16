import type { Metadata } from "next";
import { Audiowide, Orbitron } from "next/font/google";
import "./globals.css";

const audiowide = Audiowide({
  variable: "--font-audiowide",
  weight: "400",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Catch Rob!",
  description: "Test your reaction and catch Rob!",
  icons: {
    icon: "/rob_favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${audiowide.variable} ${orbitron.variable} h-full antialiased`}
    >
      <body className="h-screen flex flex-col">{children}</body>
    </html>
  );
}
