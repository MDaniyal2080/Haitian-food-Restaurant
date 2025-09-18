export const metadata = {
  title: "Menu • Haitian Food Restaurant",
};

const categories: { name: string; items: { name: string; desc: string; price: string }[] }[] = [
  {
    name: "Plat Prensipal • Mains",
    items: [
      { name: "Griyo", desc: "Crispy marinated pork with pikliz", price: "$15" },
      { name: "Tassot Kabrit", desc: "Fried goat, seasoned to perfection", price: "$19" },
      { name: "Poul an Sòs", desc: "Stewed chicken", price: "$13" },
    ],
  },
  {
    name: "Asyèt Akonpayman • Sides",
    items: [
      { name: "Bannann Peze", desc: "Twice-fried plantains", price: "$6" },
      { name: "Diri Djon Djon", desc: "Black mushroom rice", price: "$6" },
      { name: "Legim", desc: "Hearty vegetable stew", price: "$7" },
    ],
  },
  {
    name: "Bwason • Drinks",
    items: [
      { name: "Jus Kachiman", desc: "Soursop juice", price: "$5" },
      { name: "Kola Couronne", desc: "Haitian soda", price: "$3" },
    ],
  },
];

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Our Menu</h1>
        <p className="text-foreground/70 mt-2">Bilingual labels reflect Haitian roots with clear English descriptions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <section key={cat.name} className="card">
            <h2 className="text-xl font-semibold">{cat.name}</h2>
            <ul className="mt-4 space-y-3">
              {cat.items.map((it) => (
                <li key={it.name} className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium">{it.name}</div>
                    <p className="text-sm text-foreground/70">{it.desc}</p>
                  </div>
                  <div className="text-sm font-semibold text-gold whitespace-nowrap">{it.price}</div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
