import "./globals.css";
import { Rubik } from "next/font/google";
import localFont from "next/font/local";
import Nav from "./Ui/Nav/nav";
import Footer from "./Ui/Footer/Footer";

/**
 * Amarna n'est pas disponible officiellement dans next/font/google
 * → on la charge en local
 */
const amarna = localFont({
  src: [
    {
      path: "../app/assets/fonts/Amarna-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/assets/fonts/Amarna-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-amarna",
  display: "swap",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-rubik",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${rubik.variable} ${amarna.variable} bg-black`}>
      
      <body>
        <Nav/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
