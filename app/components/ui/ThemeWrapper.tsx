"use client"

import { UseAppContext } from "@/context/Context"
import { ReactNode } from "react"

interface ThemeProviderProps {
  children: ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const { theme } = UseAppContext();
  
  return (
    <html lang="en" className={theme}>
      {children}
    </html>
  );
}