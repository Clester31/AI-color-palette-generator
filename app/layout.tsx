import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "./components/sidebar/AppSidebar";
import { Toaster } from "@/components/ui/sonner";
import { AppContextProvider } from "@/context/Context";
import ThemeProvider from "./components/ui/ThemeWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PalettePal",
  description: "AI Suggested Color Palettes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppContextProvider>
      <ThemeProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased flex h-screen`}
        >
          <SidebarProvider defaultOpen={true}>
            <div className="flex">
              <AppSidebar />
              <SidebarTrigger />
            </div>
            <main className="flex-1 flex items-center justify-center transition-all duration-300">
              {children}
            </main>
            <Toaster />
          </SidebarProvider>
        </body>
      </ThemeProvider>
    </AppContextProvider>
  );
}
