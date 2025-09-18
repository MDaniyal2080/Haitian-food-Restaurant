"use client";

import Link from "next/link";

const specials = [
  { dayIndex: 1, title: "Lendi (Mon)", items: ["Legim ak diri blan", "Griyo"] },
  { dayIndex: 2, title: "Madi (Tue)", items: ["Tassot kabrit", "Poul an sòs"] },
  { dayIndex: 3, title: "Mèkredi (Wed)", items: ["Diri djon djon", "Pwason fri"] },
  { dayIndex: 4, title: "Jedi (Thu)", items: ["Soup joumou", "Bannann peze"] },
  { dayIndex: 5, title: "Vandredi (Fri)", items: ["Pwason ak sòs", "Marinad"] },
  { dayIndex: 6, title: "Samdi (Sat)", items: ["Griyo", "Bannann peze"] },
  { dayIndex: 0, title: "Dimanch (Sun)", items: ["Diri djon djon", "Poul an sòs"] },
];

function today() {
  const idx = new Date().getDay(); // 0-6
  return specials.find((s) => s.dayIndex === idx) ?? specials[0];
}

export default function SpecialsTicker() {
  const s = today();
  const items = s.items.join(" • ");

  return (
    <div className="text-xs sm:text-sm py-1 text-center bg-white/5 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-2">
        <span className="text-foreground/80">Today&apos;s Special ({s.title}):</span>
        <span className="font-medium text-foreground">{items}</span>
        <span className="opacity-30">•</span>
        <Link href="/specials" className="text-gold hover:underline">View all</Link>
      </div>
    </div>
  );
}
