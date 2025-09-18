"use client";

import Link from "next/link";
import { motion, cubicBezier, type Variants } from "framer-motion";
import RemoteImage from "@/components/remote-image";

const easeCurve = cubicBezier(0.22, 1, 0.36, 1);
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeCurve },
  },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-flag-gradient opacity-10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="pt-10 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          initial="hidden"
          animate="show"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-4">
              <motion.span className="chip" variants={fadeUp} transition={{ delay: 0.05 }}>
                Authentic Haitian Cuisine
              </motion.span>
              <motion.span className="chip" variants={fadeUp} transition={{ delay: 0.1 }}>
                EN • HT
              </motion.span>
              <motion.span className="chip" variants={fadeUp} transition={{ delay: 0.15 }}>
                Open today
              </motion.span>
            </div>
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
            >
              Taste Haiti — bold flavors, warm hospitality
            </motion.h1>
            <motion.p
              className="mt-5 text-base sm:text-lg text-foreground/80 max-w-2xl"
              variants={fadeUp}
              transition={{ delay: 0.3 }}
            >
              From legim and diri blan to griyo and pikliz — enjoy daily specials and
              classics cooked with pride.
            </motion.p>
            <motion.div className="mt-8 flex flex-col sm:flex-row gap-3" variants={fadeUp} transition={{ delay: 0.4 }}>
              <Link
                href="/order"
                className="inline-flex items-center justify-center rounded-full bg-gold text-black px-6 py-3 text-sm sm:text-base font-semibold shadow-glow hover:brightness-95 transition"
              >
                Order Online
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm sm:text-base font-semibold hover:bg-white/10 transition"
              >
                View Menu
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              className="relative h-64 sm:h-80 lg:h-[28rem] rounded-3xl border border-white/10 bg-white/5 backdrop-blur shadow-glow overflow-hidden"
              style={{ backgroundImage: "url('/placeholder.svg')", backgroundSize: "cover", backgroundPosition: "center" }}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.7, delay: 0.2, ease: easeCurve } }}
            >
              {/* Image with fallback */}
              <RemoteImage
                srcPrimary="/images/hero/hero-1.jpg"
                srcFallback="/placeholder.svg"
                alt="Haitian food assortment"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-black/10 to-transparent" />
              {/* Decorative circles */}
              <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-brand-blue/30 blur-2xl" />
              <div className="absolute -bottom-12 -right-10 h-48 w-48 rounded-full bg-brand-red/30 blur-2xl" />
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-3 text-center">
                {[
                  { title: "Griyo", desc: "Crispy pork" },
                  { title: "Legim", desc: "Vegetable stew" },
                  { title: "Diri Djon Djon", desc: "Black mushroom rice" },
                ].map((i, idx) => (
                  <motion.div
                    key={i.title}
                    className="rounded-xl bg-black/30 border border-white/10 p-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.35 + idx * 0.08 } }}
                  >
                    <div className="text-sm font-semibold">{i.title}</div>
                    <div className="text-xs text-white/70">{i.desc}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
