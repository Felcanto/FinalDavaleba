import { Geist, Geist_Mono } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata = {
  title: {
    default: "TechVault | Gadgets & Hardware",
    template: "%s | TechVault",
  },
  description: "Explore gadgets and hardware, check specifications, and organize your tech collection with TechVault.",
  icons: { icon: "/vault.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col bg-vault font-sans text-slate-50 antialiased">
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
