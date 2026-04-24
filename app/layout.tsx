import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { ThemeProvider } from "@/components/themes/themeprovider";

export const metadata: Metadata = {
  title: {
    default: "Trey Connect | Premium Smartphones & Electronics",
    template: "%s | Trey Connect",
  },
  description:
    "Shop the latest smartphones and electronics at Trey Connect. Best deals on Samsung, Apple, Tecno, Infinix and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.className} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}