"use client";
import "./globals.css";
import AnimatedWallpaper from "./components/AnimatedWallpaper";
import Navbar from "./components/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative min-h-screen overflow-x-hidden text-white bg-slate-900">
        {/* Animated background */}
        <AnimatedWallpaper />

        {/* Navbar with creator name */}
        <Navbar />

        {/* Main content */}
        <main className="relative z-10 pt-28">{children}</main>
      </body>
    </html>
  );
}
