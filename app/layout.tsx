import type { Metadata } from "next";
import { Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KIKX EV | Ride The Future",
  description:
    "KIKX EV is a premium electric scooter built for the future. Experience cinematic performance, smart connectivity, and bold design.",
  metadataBase: new URL("https://kikx.ev"),
  openGraph: {
    title: "KIKX EV | Ride The Future",
    description:
      "Premium EV scooter with cinematic performance, smart features, and futuristic design.",
    url: "https://kikx.ev",
    siteName: "KIKX EV",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KIKX EV | Ride The Future",
    description:
      "Premium EV scooter with cinematic performance, smart features, and futuristic design.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${orbitron.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
