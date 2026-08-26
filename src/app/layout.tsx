import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hafiz Farhan | Senior Shopify Developer",
  description: "Senior Shopify Developer specializing in Shopify Plus, Liquid, custom apps, checkout extensions, React, and Node.js ecommerce systems.",
  keywords: [
    "Shopify Developer",
    "Shopify Expert",
    "Shopify Plus Merchant",
    "Liquid Developer",
    "Shopify Theme Development",
    "eCommerce Web Developer",
    "Shopify Migration",
    "Store Speed Optimization",
    "Conversion Rate Optimization",
    "React Frontend Developer",
    "Custom Liquid",
    "DTC Brands Shopify Developer",
    "Hafiz Farhan"
  ],
  authors: [{ name: "Hafiz Farhan" }],
  creator: "Hafiz Farhan",
  metadataBase: new URL("https://hafizfarhanahmad.com"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hafizfarhanahmad.com",
    title: "Hafiz Farhan | Senior Shopify Developer",
    description: "Premium Shopify developer specializing in custom theme design, custom Liquid development, conversion rate optimization (CRO), speed optimization, and Shopify Plus solutions.",
    siteName: "Hafiz Farhan Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Hafiz Farhan - Senior Shopify Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hafiz Farhan | Senior Shopify Developer",
    description: "Build high-converting Shopify stores with customized theme sections, Liquid optimizations, and blazing fast performance.",
    images: ["/profile.jpg"],
    creator: "@HafizFarhanAhmad",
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
      className={`${outfit.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-charcoal font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Hafiz Farhan",
              "image": "https://hafizfarhanahmad.com/profile.jpg",
              "description": "Senior Shopify Web Developer specializing in custom theme design, Liquid development, speed optimization, and Shopify Plus solutions.",
              "url": "https://hafizfarhanahmad.com",
              "telephone": "+923454449994",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Lahore",
                "addressCountry": "PK"
              },
              "sameAs": [
                "https://github.com/Hfarhan007",
                "https://www.linkedin.com/in/hafiz-farhan-051b60303/"
              ]
            })
          }}
        />
        {children}
      </body>
    </html>
  );
}
