import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IBRAHIM - Full-Stack Developer & UI/UX Designer",
  description: "Modern portfolio showcasing full-stack development, UI/UX design, and innovative digital solutions. Built with Next.js, TypeScript, and Tailwind CSS.",
  keywords: ["IBRAHIM", "portfolio", "full-stack developer", "UI/UX designer", "Next.js", "TypeScript", "Tailwind CSS", "React", "web development"],
  authors: [{ name: "IBRAHIM" }],
  openGraph: {
    title: "IBRAHIM - Full-Stack Developer & UI/UX Designer",
    description: "Modern portfolio showcasing full-stack development, UI/UX design, and innovative digital solutions.",
    url: "https://ibrahimportfolio.com",
    siteName: "IBRAHIM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IBRAHIM - Full-Stack Developer & UI/UX Designer",
    description: "Modern portfolio showcasing full-stack development, UI/UX design, and innovative digital solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
