import RemoteImage from "@/components/remote-image";

type MenuItem = { name: string; desc: string; price: string; query: string; file: string; spicy?: boolean };

const items: MenuItem[] = [
  { name: "Griyo", desc: "Crispy marinated pork with pikliz", price: "$15", query: "haitian griot pork", file: "griyo.jpg" },
  { name: "Legim", desc: "Hearty vegetable stew", price: "$14", query: "caribbean vegetable stew", file: "legim.jpg" },
  { name: "Diri Djon Djon", desc: "Black mushroom rice", price: "$16", query: "caribbean black mushroom rice", file: "diri-djon-djon.jpg" },
  { name: "Pwason Fri", desc: "Fried fish with sauces", price: "$18", query: "caribbean fried fish", file: "pwason-fri.jpg" },
  { name: "Bannann Peze", desc: "Twice-fried plantains", price: "$6", query: "fried plantains", file: "bannann-peze.jpg" },
  { name: "Marinad", desc: "Savory fritters", price: "$7", query: "caribbean fritters", file: "marinad.jpg" },
];

export default function MenuGrid() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold">Popular Dishes</h2>
          <a href="/menu" className="text-sm font-medium hover:text-gold">See full menu →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((m) => (
            <article key={m.name} className="card p-0 overflow-hidden">
              <div className="relative w-full aspect-[4/3]">
                <RemoteImage
                  srcPrimary={`/images/menu/${m.file}`}
                  srcFallback={`https://source.unsplash.com/800x600/?${encodeURIComponent(m.query)}&sig=1`}
                  alt={m.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent" />
                <div className="absolute top-3 right-3 rounded-full bg-black/40 text-gold text-xs font-semibold px-2 py-1 border border-white/10">
                  {m.price}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold">{m.name}</h3>
                </div>
                <p className="mt-2 text-sm text-foreground/75">{m.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
