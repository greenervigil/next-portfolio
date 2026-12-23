import type { Metadata } from "next"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { state } from "@/context/state"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact | Daniel Greener-Vigil - Software Engineer",
  description:
    "Get in touch with Daniel Greener-Vigil about mentorship, technical leadership or a conversation. Engineering engagements run through GreenerVigil Development, by the month.",
  alternates: {
    canonical: "/contact",
  },
  authors: [{ name: "Daniel Greener-Vigil" }],
  creator: "Daniel Greener-Vigil",
  publisher: "Daniel Greener-Vigil",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/contact`,
    title: "Contact | Daniel Greener-Vigil - Software Engineer",
    description: "Get in touch with Daniel about mentorship, technical leadership or engineering engagements through GreenerVigil Development.",
    siteName: "Daniel Greener-Vigil Portfolio",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 547,
        alt: "Contact Daniel Greener-Vigil - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Daniel Greener-Vigil - Software Engineer",
    description: "Get in touch with Daniel about mentorship, technical leadership or engineering engagements.",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Daniel Greener-Vigil",
        jobTitle: "Software Engineer",
        email: "daniel_greenervigil@icloud.com",
        url: SITE_URL,
        sameAs: ["https://github.com/greenervigil", "https://www.linkedin.com/in/danieljvigil/"],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Software Development Services",
        description: "Full-stack web development, consulting, and mentorship services",
        serviceType: "Software Development",
        provider: {
          "@id": `${SITE_URL}/#person`,
        },
        areaServed: "Worldwide",
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${SITE_URL}/contact`,
        },
      },
      ...state.testimonials.map((testimonial, index) => ({
        "@type": "Review",
        "@id": `${SITE_URL}/#review${index + 1}`,
        itemReviewed: {
          "@id": `${SITE_URL}/#service`,
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: testimonial.name,
        },
        reviewBody: testimonial.quote,
      })),
    ],
  }

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <main className="min-h-screen bg-black">
        <Contact />
        <Testimonials />
      </main>
    </>
  )
}
