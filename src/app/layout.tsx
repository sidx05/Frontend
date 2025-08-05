import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "next-themes";
import { UserProvider } from "@/components/UserRoleSwitcher";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NewsHub - Your Trusted News Source",
  description: "Stay updated with the latest news from around the world. Politics, technology, sports, entertainment, and more.",
  keywords: ["news", "politics", "technology", "sports", "entertainment", "world news", "breaking news"],
  authors: [{ name: "NewsHub Team" }],
  openGraph: {
    title: "NewsHub - Your Trusted News Source",
    description: "Stay updated with the latest news from around the world",
    url: "https://newshub.com",
    siteName: "NewsHub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NewsHub - Your Trusted News Source",
    description: "Stay updated with the latest news from around the world",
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
          <UserProvider>
            <Header />
            <main className="min-h-screen pt-32">
              {children}
            </main>
            <Footer />
            <Toaster />
          </UserProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
