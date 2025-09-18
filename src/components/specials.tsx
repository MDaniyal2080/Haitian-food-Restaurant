type Special = { day: string; items: { name: string; price: string }[] };

const specials: Special[] = [
  { day: "Lendi (Mon)", items: [{ name: "Legim ak diri blan", price: "$14" }, { name: "Griyo", price: "$15" }] },
  { day: "Madi (Tue)", items: [{ name: "Tassot kabrit", price: "$18" }, { name: "Poul an sòs", price: "$13" }] },
  { day: "Mèkredi (Wed)", items: [{ name: "Diri djon djon", price: "$16" }, { name: "Pwason fri", price: "$17" }] },
  { day: "Jedi (Thu)", items: [{ name: "Soup joumou", price: "$12" }, { name: "Bannann peze", price: "$6" }] },
  { day: "Vandredi (Fri)", items: [{ name: "Pwason ak sòs", price: "$18" }, { name: "Marinad", price: "$7" }] },
];

export default function SpecialsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">This Week&apos;s Specials</h2>
            <p className="text-foreground/70 mt-1">Freshly prepared, rotating daily — EN • HT</p>
          </div>
          <div className="hidden sm:block">
            <span className="chip">Chef&apos;s Pick</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specials.map((s) => (
            <div key={s.day} className="card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{s.day}</h3>
                <span className="text-xs rounded-full px-2 py-1 bg-gold/15 text-gold border border-gold/30">Special</span>
              </div>
              <ul className="space-y-2">
                {s.items.map((it) => (
                  <li key={it.name} className="flex items-center justify-between text-sm">
                    <span className="text-foreground/90">{it.name}</span>
                    <span className="text-foreground/70">{it.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
