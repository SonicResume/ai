export function getSonicResumeSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",

    name: "SonicResume Group",
    url: "https://www.sonicresume.com",

    description:
      "AI-powered enterprise software ecosystem for resume building, document automation, and structured career tools.",

    applicationCategory: "BusinessApplication",

    operatingSystem: "Web, Windows, Linux, macOS",

    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },

    provider: {
      "@type": "Organization",
      name: "SonicResume Group",
      url: "https://www.sonicresume.com",
    },

    sameAs: [
      "https://github.com",
      "https://www.linkedin.com",
      "https://twitter.com",
    ],
  };
}