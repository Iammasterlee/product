import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Provider from "@/Components/Hoc/provider";
import { ResponsiveNav } from "@/Components/Home/Navbar/ResponsiveNav";
import Footer from "@/Components/Home/Footer";
import ScrollToTop from "@/Components/Helper/ScrollToTop";
const font=Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700","800", "900"],
  subsets:['latin']
})


export const metadata: Metadata = {
  title: "Product Landing Page",
  description: "Product Landing Page using Next.js, Tailwindcss v4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${font.className} antialiased`}
      >
        <Provider >
        <ResponsiveNav />

        {children}
        <Footer />
        <ScrollToTop />
        </Provider>
      </body>
    </html>
  );
}
