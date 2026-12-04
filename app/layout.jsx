import "./globals.css";
import { Fustat } from "next/font/google";
import LenisProvider from "@/lib/lenis-provider";
import { Toaster } from "sonner";

const fustat = Fustat({
  subsets: ["latin"],
  variable: "--font-fustat",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport = {
  themeColor: "#6D1D3A",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title:
    "Online Admission 2027–2028 (Iqra, Genesis & Prism Wing Class I–III) | Mahmud International School, Rupahi",
  description:
    "Official online admission portal for Mahmud International School, Rupahi, Nagaon, Assam (Session 2027–2028). Apply online for Iqra Wing, Genesis Wing, and Prism Wing (Class I to Class III) — uniting Islamic values with modern English-medium education.",
  keywords: [
    "best school in rupahi",
    "school admission in rupahi",
    "english medium school in rupahi",
    "mahmud international school rupahi",
    "mis rupahi admission",
    "iqra wing admission rupahi",
    "genesis wing admission rupahi",
    "prism wing mahmud international school",
    "islamic and modern school nagaon assam",
    "rupahihat school admission 2027 2028",
    "nursery pre primary admission rupahi",
    "school bus transport rupahi juria",
  ],
  metadataBase: new URL("https://admission.misrupahi.com"),
  alternates: {
    canonical: "https://admission.misrupahi.com",
  },
  manifest: "/manifest.json",
  verification: {
    google: "google46adb45f47e61000",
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
    title:
      "Iqra Wing & Genesis Wing Admission 2027–2028 | Mahmud International School, Rupahi",
    description:
      "Online Admission Portal (Session 2027–2028) for Iqra Wing (Age 3–4) and Genesis Wing (Age 4–5) at Mahmud International School, Rupahi, Nagaon, Assam.",
    url: "https://admission.misrupahi.com",
    siteName: "Mahmud International School Admissions",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Iqra Wing & Genesis Wing Admission 2027–2028 | Mahmud International School, Rupahi",
    description:
      "Apply online for Iqra Wing & Genesis Wing (Session 2027–2028) at Mahmud International School, Rupahi, Assam — Islamic Tarbiyah & Modern Education.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["School", "EducationalOrganization", "LocalBusiness"],
      "@id": "https://admission.misrupahi.com/#school",
      name: "Mahmud International School",
      alternateName: [
        "MIS Rupahi",
        "Mahmud School Rupahi",
        "Mahmud International School Rupahihat",
      ],
      url: "https://admission.misrupahi.com",
      logo: "https://admission.misrupahi.com/images/logo.png",
      description:
        "Premier English-medium institution in Rupahi, Nagaon, Assam uniting Islamic values with modern education across Iqra Wing, Genesis Wing, Prism Wing (Class I–III), Quantum Wing (Class IV–V), Foundation Wing (Class VI–VIII), and MIS Ignite Wing (Class XI–XII).",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Rupahi Town, Near Block Development Office (BDO), Rupahi-Juria Road",
        addressLocality: "Rupahihat / Nagaon",
        addressRegion: "Assam",
        postalCode: "782125",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "26.4384",
        longitude: "92.6841",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Rupahi" },
        { "@type": "AdministrativeArea", name: "Rupahihat" },
        { "@type": "AdministrativeArea", name: "Juria" },
        { "@type": "AdministrativeArea", name: "Batadrava" },
        { "@type": "AdministrativeArea", name: "Dhing" },
        { "@type": "AdministrativeArea", name: "Alitangani" },
        { "@type": "AdministrativeArea", name: "Samaguri" },
        { "@type": "City", name: "Nagaon" },
      ],
      telephone: "+91-93650-34877",
      email: "admissions@misrupahi.com",
      priceRange: "₹₹",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:30",
          closes: "15:30",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Academic Wings & Admissions 2027–2028",
        itemListElement: [
          {
            "@type": "Course",
            name: "Iqra Wing (Pre-Primary Year 1 · Age 3–4)",
            description:
              "Joyful early learning blending English phonics, numeracy, daily Duas, Adab, and Noorani Qaida fundamentals.",
            provider: "Mahmud International School",
          },
          {
            "@type": "Course",
            name: "Genesis Wing (Pre-Primary Year 2 · Age 4–5)",
            description:
              "Early reading, writing, numeracy, Arabic literacy, and Class I readiness in an Islamic English-medium environment.",
            provider: "Mahmud International School",
          },
          {
            "@type": "Course",
            name: "Prism Wing (Lower Primary · Class I to III)",
            description:
              "Structured primary foundation in English, Mathematics, EVS, basic computers, and Nazra Qur'an.",
            provider: "Mahmud International School",
          },
          {
            "@type": "Course",
            name: "Quantum Wing (Class IV–V) & Foundation Wing (Class VI–VIII)",
            description:
              "Academic mastery in STEM, AI & Robotics literacy, English, and Islamic character building.",
            provider: "Mahmud International School",
          },
          {
            "@type": "Course",
            name: "MIS Ignite Wing (Class XI–XII Science & Arts)",
            description:
              "Senior secondary preparation integrated with NEET, JEE, UPSC & APSC coaching.",
            provider: "Mahmud International School",
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://admission.misrupahi.com/#website",
      url: "https://admission.misrupahi.com",
      name: "Mahmud International School Admission Portal",
      publisher: { "@id": "https://admission.misrupahi.com/#school" },
      inLanguage: "en-IN",
    },
    {
      "@type": "ApplyAction",
      name: "Apply for Iqra Wing & Genesis Wing Admission 2027–2028",
      target: "https://admission.misrupahi.com",
      actionStatus: "https://schema.org/ActiveActionStatus",
      agent: {
        "@type": "EducationalOrganization",
        name: "Mahmud International School",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fustat.variable}>
      <head>
        <meta
          name="google-site-verification"
          content="google46adb45f47e61000"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#F3EEE5] text-[#1F2024]">
        <LenisProvider>
          {children}
          <Toaster richColors position="top-center" />
        </LenisProvider>
      </body>
    </html>
  );
}
