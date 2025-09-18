export const metadata = {
  title: "Reservations • Haitian Food Restaurant",
};

export default function ReservationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Reservations</h1>
        <p className="text-foreground/70 mt-2">Prototype reservation form — in the full app this will connect to our API and email/SMS confirmations.</p>
      </div>

      <form className="card mt-8 max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input type="text" className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input type="tel" className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Party Size</label>
          <input type="number" min={1} max={12} className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date</label>
          <input type="date" className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1">Time</label>
          <input type="time" className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1">Notes</label>
          <textarea rows={4} placeholder="Allergies, high chair, special occasion..." className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div className="sm:col-span-2 flex items-center justify-end">
          <button type="button" className="rounded-full bg-gold text-black px-6 py-2.5 font-semibold hover:brightness-95">Request Reservation</button>
        </div>
      </form>
    </div>
  );
}
