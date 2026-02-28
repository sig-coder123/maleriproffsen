import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maleriproffsen – Proffsiga målare för ditt hem",
  description:
    "Förvandla ditt hem med experthjälp. Certifierade och försäkrade målare med 5-stjärnigt betyg. Kvalitet, trygghet och nöjda kunder i varje penseldrag.",
  other: {
    "material-symbols":
      "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} bg-background-light text-text-main font-display antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
