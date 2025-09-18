export const metadata = {
  title: "Contact • Haitian Food Restaurant",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Contact Us</h1>
        <p className="text-foreground/70 mt-2">We&apos;d love to hear from you. Send us a message and we&apos;ll get back to you soon.</p>
      </div>

      <form className="card mt-8 max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-1">
          <label className="block text-sm font-medium mb-1">Name</label>
          <input type="text" placeholder="Your name" className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div className="sm:col-span-1">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" placeholder="you@example.com" className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1">Phone (optional)</label>
          <input type="tel" placeholder="(555) 555-1234" className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea rows={5} placeholder="How can we help?" className="w-full rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-gold/50" />
        </div>
        <div className="sm:col-span-2 flex items-center justify-end">
          <button type="button" className="rounded-full bg-gold text-black px-6 py-2.5 font-semibold hover:brightness-95">Send Message</button>
        </div>
      </form>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
        <div className="card">
          <div className="text-sm text-foreground/70">Email</div>
          <div className="font-medium">haitianfoodresto@gmail.com</div>
        </div>
        <div className="card">
          <div className="text-sm text-foreground/70">Phone</div>
          <div className="font-medium">(555) 555‑1234</div>
        </div>
        <div className="card">
          <div className="text-sm text-foreground/70">Address</div>
          <div className="font-medium">123 Sample Ave, New York, NY</div>
        </div>
      </div>
    </div>
  );
}
