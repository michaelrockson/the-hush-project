import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ColorThemeScheduler } from "@/components/ColorThemeScheduler";
import { colorThemeInitScript } from "@/lib/theme/colorTheme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hush: All of YouTube. None of the noise.",
  description:
    "A quieter way to use YouTube. Find the videos that answer your question, then turn the one worth keeping into a note.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: colorThemeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ColorThemeScheduler />
        {children}
      </body>
    </html>
  );
}
