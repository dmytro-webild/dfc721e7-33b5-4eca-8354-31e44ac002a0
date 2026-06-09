import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Inter_Tight } from "next/font/google";



export const metadata: Metadata = {
  title: 'Clifnova | Innovation Moves Tanzania Forward',
  description: 'Experience Clifnova\'s interactive storytelling platform. We blend technology and vision to solve tomorrow\'s challenges and build East Africa\'s hybrid tech future.',
  keywords: ["Clifnova, Tanzania, hybrid tech, interactive storytelling, innovation, East Africa, technology solutions, digital transformation, enterprise solutions, tech investors, startup founders"],
  openGraph: {
    "title": "Clifnova | Innovation Moves Tanzania Forward",
    "description": "Clifnova: Building Africa's hybrid tech future with innovative solutions and dynamic storytelling.",
    "url": "https://www.clifnova.com",
    "siteName": "Clifnova",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241207.jpg",
        "alt": "Clifnova's innovative digital dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Clifnova | Innovation Moves Tanzania Forward",
    "description": "Clifnova: Building Africa's hybrid tech future with innovative solutions and dynamic storytelling.",
    "images": [
      "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241207.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${interTight.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
