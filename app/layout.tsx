import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";

// SEO + Google Verification
export const metadata: Metadata = {
  metadataBase: new URL("https://sonicresume.com"),

  title: "SonicResume Group | Enterprise Software Ecosystem",

  description:
    "Deploy secure, production-ready backend code engines and automation tools.",

  keywords: [
    "SonicResume Group",
    "SonicResume",
    "AI automation tools",
    "Enterprise software ecosystem",
    "Backend systems",
  ],

    icons: {
    icon: "/favicon.png",
  },

  verification: {
    google: "uecDJlr38VcxhxFc-AmdE9VLQHgkTA5kNPCDiEd5HSs",
  },

  openGraph: {
    title: "SonicResume Group",
    description: "Enterprise automation and AI software ecosystem.",
    url: "https://sonicresume.com",
    siteName: "SonicResume Group",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#ffffff",
        }}
      >
        <Navbar />

        <main>{children}</main>
      </body>
    </html>
  );
}