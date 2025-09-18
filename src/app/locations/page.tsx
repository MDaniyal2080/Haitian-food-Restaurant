export const metadata = {
  title: "Locations & Hours • Haitian Food Restaurant",
};

const hours: { day: string; open: string; close: string; closed?: boolean }[] = [
  { day: "Monday", open: "11:00", close: "21:00" },
  { day: "Tuesday", open: "11:00", close: "21:00" },
  { day: "Wednesday", open: "11:00", close: "21:00" },
  { day: "Thursday", open: "11:00", close: "21:30" },
  { day: "Friday", open: "11:00", close: "22:00" },
  { day: "Saturday", open: "12:00", close: "22:00" },
  { day: "Sunday", open: "12:00", close: "20:00" },
];

export default function LocationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <section>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Locations & Hours</h1>
          <p className="text-foreground/70 mt-2">Find us in New York — parking nearby, subway access.</p>

          <div className="card mt-6">
            <h2 className="text-xl font-semibold">New York (Primary)</h2>
            <p className="text-sm text-foreground/75 mt-1">123 Sample Ave, New York, NY</p>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <h3 className="font-medium">Phone</h3>
                <p className="text-foreground/75">(555) 555‑1234</p>
              </div>
              <div>
                <h3 className="font-medium">Email</h3>
                <p className="text-foreground/75">haitianfoodresto@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="card mt-6">
            <h3 className="text-lg font-semibold">Hours</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {hours.map((h) => (
                <li key={h.day} className="flex items-center justify-between">
                  <span className="text-foreground/85">{h.day}</span>
                  <span className="text-foreground/70">{h.closed ? "Closed" : `${h.open} – ${h.close}`}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className="relative h-80 sm:h-[28rem] rounded-2xl border border-white/10 overflow-hidden shadow-glow bg-white/5">
            <div className="absolute inset-0 grid place-items-center text-center p-6">
              <div>
                <div className="chip mb-3">Map Placeholder</div>
                <p className="text-sm text-foreground/70">
                  Google Maps embed will appear here at launch.
                </p>
              </div>
            </div>
          </div>
          <div className="text-xs text-foreground/60 mt-3">
            For prototype, we show a placeholder card. We&apos;ll embed Google Maps in production.
          </div>
        </section>
      </div>
    </div>
  );
}
