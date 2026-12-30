import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import AuthSync from "@/components/AuthSync";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const appDescription =
  "Full-stack Next.js 16 authentication app with JWT sessions, email verification, password reset, and MongoDB — built by Yash Sharma.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.DOMAIN || "http://localhost:3000"),
  title: "Nextjs Auth App",
  description: appDescription,
  openGraph: {
    title: "Nextjs Auth App",
    description: appDescription,
    images: [
      {
        url: "/thumbnail.jpg",
        width: 1200,
        height: 630,
        alt: "Nextjs Auth App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nextjs Auth App",
    description: appDescription,
    images: ["/thumbnail.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
// export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Toaster />
        <AuthSync />
        {children}
      </body>
    </html>
  );
}
