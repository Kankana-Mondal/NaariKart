
import { motion } from 'framer-motion';

const brand = {
  terracotta: '#B85A36',
  cream: '#F8F5EF',
  brown: '#2B1E1B',
};

function reveal(variant = 'fadeUp') {
  if (variant === 'fadeUp') {
    return {
      initial: { opacity: 0, y: 18 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: '-80px' },
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    };
  }

  return {
    initial: { opacity: 0, scale: 0.98 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  };
}

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 sm:pt-28">
      {/* Background gradients */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(1000px 500px at 20% 0%, rgba(184,90,54,0.18), transparent 55%), radial-gradient(800px 420px at 95% 20%, rgba(43,30,27,0.10), transparent 60%), linear-gradient(180deg, #F8F5EF 0%, #FFFFFF 100%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left content */}
          <div className="lg:col-span-6">
            <motion.div {...reveal('fadeUp')}>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-cream/80 px-3 py-1 text-xs font-semibold tracking-wide text-brown/80 backdrop-blur">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: brand.terracotta }}
                />
                Trusted by women-led brands across India
              </div>
            </motion.div>

            <motion.h1
              {...reveal('scale')}
              className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-[3.1rem] font-extrabold"
              style={{ color: brand.brown }}
            >
              Shop premium handmade.
              <span style={{ color: brand.terracotta }}> Designed by entrepreneurs.</span>
            </motion.h1>

            <motion.p
              {...reveal('fadeUp')}
              className="mt-4 text-base sm:text-lg leading-relaxed text-brown/70 max-w-xl"
            >
              NaariKart is a marketplace for textiles, pottery, handicrafts, and artisan-made goods—
              built to help women creators grow with every order.
            </motion.p>

            {/* CTA row */}
            <motion.div
              {...reveal('fadeUp')}
              className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center"
            >
<a
                href="#categories"
                className="inline-flex items-center justify-center rounded-2xl bg-terracotta px-6 h-12 font-bold text-white shadow-[0_14px_35px_rgba(184,90,54,0.35)] lux-btn-glow hover:opacity-95 transition"
                style={{ backgroundColor: brand.terracotta }}
              >
                Explore categories
              </a>
<a
                href="#impact"
                className="inline-flex items-center justify-center rounded-2xl border border-brown/10 bg-cream px-6 h-12 font-bold text-brown/80 hover:bg-white transition lux-frost-btn"
              >
                See impact
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              {...reveal('fadeUp')}
              className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              <div className="rounded-2xl border border-brown/10 bg-white/70 backdrop-blur p-4">
                <div className="text-sm font-extrabold" style={{ color: brand.brown }}>
                  4.8★ average
                </div>
                <div className="text-xs text-brown/60 font-semibold">verified buyers</div>
              </div>
              <div className="rounded-2xl border border-brown/10 bg-white/70 backdrop-blur p-4">
                <div className="text-sm font-extrabold" style={{ color: brand.brown }}>
                  Fair pricing
                </div>
                <div className="text-xs text-brown/60 font-semibold">for creators</div>
              </div>
              <div className="hidden sm:block rounded-2xl border border-brown/10 bg-white/70 backdrop-blur p-4">
                <div className="text-sm font-extrabold" style={{ color: brand.brown }}>
                  Secure payments
                </div>
                <div className="text-xs text-brown/60 font-semibold">simple checkout</div>
              </div>
            </motion.div>
          </div>

          {/* Right visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Main image */}
              <motion.div
                {...reveal('scale')}
                className="relative overflow-hidden rounded-[2.2rem] border border-brown/10 bg-white shadow-[0_25px_80px_rgba(43,30,27,0.12)]"
              >
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1759415636768-ca9ea1fe9431?q=80&w=1033&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Women entrepreneur working on handmade products"
                    className="h-full w-full object-cover lux-btn-glow"
                    loading="lazy"
                  />
                </div>
<div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-brown/60 via-brown/10 to-transparent lux-image-overlay"
                />

                <div className="relative p-6 sm:p-7">
                  {/* Overlay cards */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-2xl bg-cream/90 border border-amber-200/50 backdrop-blur p-4"
                    >
                      <div className="text-xs font-bold tracking-wide text-brown/70">
                        STARTUP-GRADE CURATION
                      </div>
                      <div
                        className="mt-2 text-sm font-extrabold"
                        style={{ color: brand.brown }}
                      >
                        Small batches, verified
                      </div>
                      <div className="mt-2 h-1.5 w-16 rounded-full" style={{ backgroundColor: brand.terracotta }} />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-2xl bg-white/70 border border-brown/10 backdrop-blur p-4"
                    >
                      <div className="text-xs font-bold tracking-wide text-brown/70">HANDMADE, NOT MASS</div>
                      <div className="mt-2 text-sm font-extrabold" style={{ color: brand.brown }}>
                        Artisan-first sourcing
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: brand.terracotta }} />
                        <span className="text-xs font-semibold text-brown/60">quality checks</span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="mt-5 rounded-2xl bg-white/80 border border-brown/10 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold tracking-wide text-brown/70">
                          THIS WEEK’S FEATURED
                        </div>
                        <div className="mt-2 text-base font-extrabold" style={{ color: brand.brown }}>
                          Textiles • Pottery • Handicrafts
                        </div>
                        <div className="mt-2 text-sm text-brown/70">
                          Curated by women entrepreneurs
                        </div>
                      </div>
                      <div
                        className="hidden sm:flex items-center justify-center rounded-2xl h-12 w-12"
                        style={{ backgroundColor: brand.terracotta }}
                      >
                        <span className="text-white font-extrabold">N</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative blobs */}
              <div
                aria-hidden="true"
                className="absolute -left-6 -top-6 h-28 w-28 rounded-full blur-2xl opacity-60"
                style={{ backgroundColor: brand.terracotta }}
              />
              <div
                aria-hidden="true"
                className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full blur-2xl opacity-40"
                style={{ backgroundColor: '#2B1E1B' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

