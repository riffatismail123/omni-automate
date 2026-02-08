"use client";
import Link from "next/link";

export default function Navbar() {
  const links = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Workflows", href: "/workflows" },
    { name: "AI Insights", href: "/insights" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full flex items-center justify-between px-8 py-4 z-50 bg-white/10 backdrop-blur-lg border-b border-white/20">
      {/* Creator name */}
      <div className="font-bold text-lg bg-clip-text text-transparent bg-linear-to-r from-cyan-400 via-pink-400 to-yellow-300">
        Riffat Ismail
      </div>

      {/* Links as buttons */}
      <div className="flex gap-4">
        {links.map((link) => (
          <Link key={link.name} href={link.href}>
            <button className="px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 hover:scale-105 transition">
              {link.name}
            </button>
          </Link>
        ))}
      </div>
    </nav>
  );
}
