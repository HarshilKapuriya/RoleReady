import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RoleReady — AI-Powered Job Description Writer",
  description:
    "Write better, bias-free, ATS-optimized job descriptions in 30 seconds. Trusted by HR teams worldwide.",
  openGraph: {
    title: "RoleReady — AI-Powered Job Description Writer",
    description:
      "Write better, bias-free, ATS-optimized job descriptions in 30 seconds.",
    type: "website",
    url: "https://roleready.vercel.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" className={inter.variable} suppressHydrationWarning={true}>
        <body className="font-[family-name:var(--font-inter)] antialiased" suppressHydrationWarning={true}>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1A1A2E",
                color: "#E2E8F0",
                border: "1px solid #2D2D4A",
                borderRadius: "12px",
              },
              success: {
                iconTheme: {
                  primary: "#10B981",
                  secondary: "#1A1A2E",
                },
              },
              error: {
                iconTheme: {
                  primary: "#EF4444",
                  secondary: "#1A1A2E",
                },
              },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}

