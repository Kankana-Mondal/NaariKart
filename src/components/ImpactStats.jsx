
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const brand = {
  terracotta: '#B85A36',
  cream: '#F8F5EF',
  brown: '#2B1E1B',
};

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

export default function ImpactStats() {
  const stats = [
    { value: '500+', label: 'Women entrepreneurs supported', accent: brand.terracotta },
    { value: '10k+', label: 'Handmade products discovered', accent: '#C87A4E' },
    { value: '4.8★', label: 'Average customer satisfaction', accent: '#2B1E1B' },
    { value: '48h', label: 'Fast dispatch on curated batches', accent: brand.terracotta },
  ];

  return (
    <section id="impact" className="relative py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(900px 360px at 10% 10%, rgba(184,90,54,0.12), transparent 55%), radial-gradient(700px 340px at 90% 20%, rgba(43,30,27,0.10), transparent 60%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-10">
          <motion.div {...reveal}>
            <SectionHeader
              eyebrow="Impact by design"
              title="A marketplace built for makers—not middlemen"
              subtitle="Every purchase helps fund tools, supplies, and fair wages for women-led artisan communities."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          >
            {stats.map((s, idx) => (
              <motion.div
                key={s.value}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                className="group rounded-[1.8rem] border border-brown/10 bg-white/80 backdrop-blur p-6 shadow-[0_18px_60px_rgba(43,30,27,0.08)]"
              >
                <div
                  className="h-11 w-11 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(184,90,54,0.10)' }}
                >
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: s.accent }}
                  />
                </div>
                <div className="mt-5">
                  <div
                    className="text-3xl font-extrabold leading-none"
                    style={{ color: brand.brown }}
                  >
                    {s.value}
                  </div>
                  <div className="mt-3 text-sm leading-relaxed text-brown/70 font-semibold">
                    {s.label}
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-6 h-1 rounded-full bg-gradient-to-r from-transparent via-brown/20 to-transparent opacity-0 group-hover:opacity-100 transition"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom feature strip */}
          <motion.div
            {...reveal}
            className="grid gap-4 md:grid-cols-3"
          >
            <div className="rounded-[1.8rem] border border-brown/10 bg-cream/60 backdrop-blur p-6">
              <div className="text-xs font-bold tracking-wide text-brown/70">Curation</div>
              <div className="mt-2 font-extrabold" style={{ color: brand.brown }}>
                Verified artisans
              </div>
              <div className="mt-2 text-sm text-brown/70 leading-relaxed">
                We spotlight women-led craft & production—so quality stays consistent.
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-brown/10 bg-white/70 backdrop-blur p-6">
              <div className="text-xs font-bold tracking-wide text-brown/70">Fairness</div>
              <div className="mt-2 font-extrabold" style={{ color: brand.brown }}>
                Transparent payouts
              </div>
              <div className="mt-2 text-sm text-brown/70 leading-relaxed">
                Better margins for makers. Less friction for creators scaling up.
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-brown/10 bg-white/70 backdrop-blur p-6">
              <div className="text-xs font-bold tracking-wide text-brown/70">Experience</div>
              <div className="mt-2 font-extrabold" style={{ color: brand.brown }}>
                Premium packaging
              </div>
              <div className="mt-2 text-sm text-brown/70 leading-relaxed">
                Handmade products arrive carefully packed—ready to gift.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

