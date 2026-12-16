import type { Metadata } from "next";
import ContactSection from "@/sections/ContactSection";

// export const metadata: Metadata = {
//   title: "Contact",
//   description:
//     "Visit Matchwell Furniture in Kollam or our Kerala showrooms. Call, WhatsApp, or come to the workshop.",
// };



export const metadata: Metadata = {
  title: {
    absolute: "Contact a Furniture Company | MATCHWELL & MATCHORA",
  },
  description:
    "Contact a furniture company for everyday and premium collections. Reach MATCHWELL and MATCHORA for product enquiries, dealership and partnerships.",
  openGraph: {
    title: "Let's Talk Furniture: Enquiries & Partnerships",
    description:
      "Have a project or business opportunity in mind? Connect with MATCHWELL and MATCHORA about collections, product details, dealership and partnership enquiries.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact MATCHWELL & MATCHORA",
    description:
      "Talk to our team about furniture enquiries, dealership opportunities and business partnerships.",
  },
};


export default function ContactPage() {
  return (
    <main>
      <ContactSection />
    </main>  );
}
