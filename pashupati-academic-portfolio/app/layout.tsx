import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pashupati Baniya | Academic & Cybersecurity Researcher",
  description:
    "Academic portfolio of Pashupati Baniya, Assistant Professor in Computer Science and Engineering, with research interests in network security and cybersecurity.",
  openGraph: {
    title: "Pashupati Baniya | Academic Portfolio",
    description: "Research, teaching, publications, and academic profile.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="wordmark" href="/"><span className="wordmark-mark">PB</span><span>PASHUPATI BANIYA<span className="wordmark-dot">.</span></span></Link>
          <nav className="desktop-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/research">Research</Link><Link href="/publications">Publications</Link><Link href="/teaching">Teaching</Link><Link href="/service">Service</Link><Link href="/contact">Contact</Link></nav>
        </header>
        {children}
        <footer className="site-footer section-wrap"><span>Pashupati Baniya · Academic portfolio</span></footer>
      </body>
    </html>
  );
}
