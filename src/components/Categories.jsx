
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

export default function Categories() {
  const categories = [
    {
      title: 'Sarees & Textiles',
      subtitle: 'Handwoven fabrics & everyday elegance',
      image:
        'https://images.unsplash.com/photo-1698755681165-5faf525669fe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Handicrafts',
      subtitle: 'Curated artisan-made home & décor',
      image:
        'https://images.unsplash.com/photo-1714255876591-0a735a53058f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Pottery & Terracotta',
      subtitle: 'Studio ceramics with a handcrafted finish',
      image:
        'https://plus.unsplash.com/premium_photo-1679811675652-2302bf23c9f2?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Handmade Accessories',
      subtitle: 'Ethnic accessories made with care',
      image:
        'https://images.unsplash.com/photo-1777932087263-c16861c2ad25?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Ethnic Wear',
      subtitle: 'Comfort, craft, and confidence',
      image:
        'https://plus.unsplash.com/premium_photo-1724762184738-838e4d502b31?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Footwear & Upcycled',
      subtitle: 'Style-forward pieces from skilled hands',
      image:
        'https://images.unsplash.com/photo-1563357732-cd38bbef7e81?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  return (
    <section id="categories" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-10">
          <motion.div {...reveal}>
            <SectionHeader
              eyebrow="Shop by craft"
              title="Categories made to impress"
              subtitle="From textiles to pottery—discover premium handmade pieces made by women entrepreneurs."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {categories.map((c, idx) => (
              <motion.a
                key={c.title}
                href="#"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                className="group relative overflow-hidden rounded-[1.8rem] border border-brown/10 bg-cream/50 backdrop-blur"
              >
                <div className="absolute inset-0">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                </div>

                {/* Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brown/70 via-brown/20 to-transparent"
                />

                {/* Content */}
                <div className="relative p-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/35 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white/90">
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: brand.terracotta }}
                    />
                    {String(idx + 1).padStart(2, '0')}
                  </div>

                  <div className="mt-4 text-xl font-extrabold leading-snug text-white">
                    {c.title}
                  </div>
                  <div className="mt-2 text-sm leading-relaxed text-white/85 font-semibold">
                    {c.subtitle}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div
                      className="h-9 w-9 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(248,245,239,0.20)' }}
                    >
                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: brand.terracotta }} />
                    </div>
                    <div className="text-sm font-bold text-white/95">
                      View craft →
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.div {...reveal} className="rounded-[2rem] border border-brown/10 bg-white/70 backdrop-blur p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-xs font-bold tracking-wide text-brown/70">New drops weekly</div>
                <div className="mt-2 text-2xl font-extrabold leading-tight" style={{ color: brand.brown }}>
                  Discover handmade collections tailored to your style
                </div>
              </div>
              <a
                href="#home"
                className="inline-flex items-center justify-center rounded-2xl h-12 px-6 font-bold text-white transition hover:opacity-95"
                style={{ backgroundColor: brand.terracotta, boxShadow: '0 14px 35px rgba(184,90,54,0.35)' }}
              >
                Back to top
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

