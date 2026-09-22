import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getPortfolioData } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const data = getPortfolioData();
  const name = data.site_meta?.name || "Senior Developer";
  const title = data.site_meta?.title || "AI-Accelerated Full-Stack Developer";
  const headline = data.hero?.headline || "I turn ambitious ideas into live products.";

  return {
    title: `${name} | ${title}`,
    description: `${headline} ${data.hero?.description || ""}`,
    keywords: [
      "Mobile Engineer",
      "Android",
      "Flutter",
      "Full-Stack",
      "AI Developer",
      "Next.js",
      "Tailwind CSS",
      name,
    ],
    openGraph: {
      title: `${name} - ${title}`,
      description: data.hero?.description,
      type: "website",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="antialiased selection:bg-[#0A70EB] selection:text-white">
        {children}
      </body>
    </html>
  );
}
