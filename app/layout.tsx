import type { Metadata } from "next";
import "./globals.css";
import Session from "@/context/session";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Date from "@/context/date";
import { ViewTransitions } from "next-view-transitions";
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Faith Tee | Law, life & everything in between",
  description:
    "A personal portfolio and journal about law, life, and the lessons along the way.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" className={cn("font-sans", geist.variable)}>
        <body>
          <Session>
            <Date>{children}</Date>
          </Session>
        </body>
      </html>
    </ViewTransitions>
  );
}
