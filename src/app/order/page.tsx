import RemoteImage from "@/components/remote-image";

export const metadata = {
  title: "Order Online • Haitian Food Restaurant",
};

type Item = { name: string; price: string; query: string; file: string };
const items: Item[] = [
  { name: "Griyo", price: "$15", query: "haitian griot pork", file: "griyo.jpg" },
  { name: "Legim", price: "$14", query: "caribbean vegetable stew", file: "legim.jpg" },
  { name: "Diri Djon Djon", price: "$16", query: "caribbean black mushroom rice", file: "diri-djon-djon.jpg" },
  { name: "Pwason Fri", price: "$18", query: "caribbean fried fish", file: "pwason-fri.jpg" },
  { name: "Bannann Peze", price: "$6", query: "fried plantains", file: "bannann-peze.jpg" },
  { name: "Marinad", price: "$7", query: "caribbean fritters", file: "marinad.jpg" },
];

export default function OrderPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Order Online</h1>
        <p className="text-foreground/70 mt-2">Prototype checkout coming soon. Explore sample items below.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {items.map((i) => (
          <div key={i.name} className="card p-0 overflow-hidden">
            <div className="relative w-full aspect-[4/3]">
              <RemoteImage
                srcPrimary={`/images/menu/${i.file}`}
                srcFallback={`https://source.unsplash.com/800x600/?${encodeURIComponent(i.query)}&sig=2`}
                alt={i.name}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute top-3 right-3 rounded-full bg-black/40 text-gold text-xs font-semibold px-2 py-1 border border-white/10">
                {i.price}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{i.name}</h3>
                <span className="text-gold font-semibold">{i.price}</span>
              </div>
              <button className="mt-4 w-full rounded-full bg-gold text-black px-4 py-2 font-semibold hover:brightness-95">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 card max-w-xl">
        <h2 className="text-lg font-semibold">Cart (Preview)</h2>
        <p className="text-sm text-foreground/70 mt-1">In prototype, cart is a visual placeholder.</p>
        <button className="mt-4 rounded-full border border-white/15 px-4 py-2 font-semibold hover:bg-white/10">Proceed to Checkout</button>
      </div>
    </div>
  );
}
