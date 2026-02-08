"use client";
import Link from "next/link";

interface ButtonProps {
  text: string;
  href: string;
}

export default function GradientButton({ text, href }: ButtonProps) {
  return (
    <Link href={href}>
      <button className="px-6 py-3 rounded-xl bg-linear-to-r from-cyan-400 via-pink-400 to-yellow-300 text-black font-semibold hover:scale-105 transition-transform">
        {text}
      </button>
    </Link>
  );
}
