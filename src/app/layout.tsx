import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import ClientShell from "@/components/providers/ClientShell";
import "./globals.css";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});



export const metadata: Metadata = {
  metadataBase: new URL("https://matchwellfurniture.in"),

  title: {
    default: "Matchwell Furniture — Wooden Furniture, Built to Last",
    // default: "Furniture Manufacturer Across South India | MATCHWELL",
    template: "%s · Matchwell Furniture",
  },

  description:
    "With over 30 years of expertise in Kollam, Matchwell Furniture crafts wooden home and office furniture — wardrobes, kitchens, beds, and custom timber pieces.",
    // "A trusted furniture manufacturer in South India, creating furniture for homes and offices with practical designs and lasting quality. Explore MATCHWELL.",

  openGraph: {
    title: "Matchwell Furniture",
    // title:"Thoughtful Furniture for Everyday Living | MATCHWELL",
    description:
      "Cinematic craft. Thirty years of furniture for homes and offices across Kerala.",
      // "Bring comfort and function to every space with MATCHWELL furniture, made for homes, workplaces and commercial interiors across South India.",
    siteName: "MATCHWELL",
    locale: "en_IN",
    type: "website",
    url: "https://matchwellfurniture.in",
  },

  twitter: {
    card: "summary_large_image",
    title: "Matchwell Furniture",
    description:
      "Cinematic craft. Thirty years of furniture for homes and offices across Kerala.",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/brand/favicon.png",
    apple: "/apple-icon.png",
  },
};

// export const metadata: Metadata = {
//   title: {
//     default: "Matchwell Furniture — Wooden Furniture, Built to Last",
//     template: "%s · Matchwell Furniture",
//   },
//   description:
//     "With over 30 years of expertise in Kollam, Matchwell Furniture crafts wooden home and office furniture — wardrobes, kitchens, beds, and custom timber pieces.",
//   openGraph: {
//     title: "Matchwell Furniture",
//     description:
//       "Cinematic craft. Thirty years of furniture for homes and offices across Kerala.",
//     type: "website",
//   },
//   icons: {
//     icon: "/brand/favicon.png",
//     apple: "/apple-icon.png",
//   },
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <html lang="en" className={`${inter.variable} ${space.variable}`}>
    //   <body className="bg-black antialiased">
    //     <ClientShell>{children}</ClientShell>      </body>
    // </html>

<html lang="en" className={`${inter.variable} ${space.variable}`}>
  <head>
    <meta
      name="google-site-verification"
      content="toh-TV1ze3H7JTSKPywT0pWYybQGbVQwsXeVrMismqo"
    />

<meta
 name="msvalidate.01" 
content="898E2A8D1803756FD4355210A0D82F88" />

  </head>

  <body className="bg-black antialiased">

    <Script
      id="google-tag-manager"
      strategy="afterInteractive"



dangerouslySetInnerHTML={{
    __html: `
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-NL9H3Q7J');
    `,
  }}

/>

    <ClientShell>{children}</ClientShell>
  </body>
</html>

  );
}
