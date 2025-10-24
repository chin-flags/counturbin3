import type { Metadata } from "next";
import { Slackey } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const slackey = Slackey({ weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Counturbin3 - Spin to Win!",
  description: "Get ready for a wild and exciting web3 adventure with Counturbin3!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <html lang="en" className={slackey.className}>
      <body className="relative flex min-h-screen items-center justify-center sm:bg-gradient-to-br from-blue-900 to-teal-800">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
