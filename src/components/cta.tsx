import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-flag-gradient text-white shadow-glow">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Ready to taste Haiti today?</h2>
              <p className="text-white/90 mt-2 max-w-2xl">Order online for pickup or make a reservation. Nou la pou nou sèvi w! 🇭🇹</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 z-10">
              <Link href="/order" className="rounded-full bg-gold text-black px-6 py-3 font-semibold hover:brightness-95">Order Now</Link>
              <Link href="/reservations" className="rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10">Reserve a Table</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
