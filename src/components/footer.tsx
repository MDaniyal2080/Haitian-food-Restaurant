import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-transparent to-foreground/5 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-blue to-brand-red ring-2 ring-gold/60" />
              <span className="font-semibold">Haitian Food Restaurant</span>
            </div>
            <p className="text-sm text-foreground/70">
              Authentic Haitian cuisine with pride and flavor. Join us for
              daily specials and warm hospitality.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Explore</h3>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li><Link href="/menu" className="hover:text-foreground">Menu</Link></li>
              <li><Link href="/specials" className="hover:text-foreground">Specials</Link></li>
              <li><Link href="/locations" className="hover:text-foreground">Locations & Hours</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Order</h3>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li><Link href="/order" className="hover:text-foreground">Order Online</Link></li>
              <li><Link href="/reservations" className="hover:text-foreground">Reservations</Link></li>
              <li><Link href="/catering" className="hover:text-foreground">Catering</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Contact</h3>
            <p className="text-sm text-foreground/80">New York, USA</p>
            <p className="text-sm text-foreground/80">haitianfoodresto@gmail.com</p>
            <div className="mt-3 flex items-center gap-3 text-sm">
              <Link href="#" className="hover:text-gold">Twitter</Link>
              <span className="opacity-30">•</span>
              <Link href="#" className="hover:text-gold">Instagram</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-foreground/70">
          <p>© {new Date().getFullYear()} Haitian Food Restaurant. All rights reserved.</p>
          <div className="mt-3 sm:mt-0 flex items-center gap-3">
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <span className="opacity-30">•</span>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
