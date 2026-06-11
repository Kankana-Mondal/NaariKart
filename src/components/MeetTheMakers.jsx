
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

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

function MakerCard({ maker, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      className="group relative overflow-hidden rounded-[2rem] border border-brown/10 bg-white/70 backdrop-blur shadow-[0_18px_60px_rgba(43,30,27,0.06)]"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-brown/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />

      <div className="relative p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <div className="relative h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-[1.2rem] border border-brown/10 bg-cream">
            <img
              src={maker.portrait}
              alt={`${maker.name} portrait`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="text-sm font-extrabold text-brown">{maker.name}</div>
            <div className="mt-1 text-xs font-semibold text-brown/60">{maker.shgName}</div>
            <div className="mt-2 text-xs font-semibold text-brown/70">
              <span className="inline-flex items-center gap-2">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: brand.terracotta }}
                />
                {maker.location}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-brown/75 font-semibold">
          {maker.shortStory}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="inline-flex items-center rounded-2xl border border-brown/10 bg-cream/60 px-3 py-2">
            <div className="text-xs font-bold tracking-wide text-brown/70">Artisan story</div>
          </div>

          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-terracotta px-4 h-11 font-extrabold text-white transition hover:opacity-95"
            style={{ backgroundColor: brand.terracotta }}
          >
            <BookOpen className="h-4 w-4" />
            View Story
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function MeetTheMakers() {
  const makers = [
    {
      name: 'Asha Devi',
      shgName: 'Sutraa SHG',
      location: 'Varanasi, Uttar Pradesh',
      shortStory:
        'Asha refines handloom techniques through weekly community workshops—each saree carries a story of patience and precision.',
      portrait:
        'https://images.pexels.com/photos/37237353/pexels-photo-37237353.jpeg',
    },
    {
      name: 'Meera Singh',
      shgName: 'Mitti & Mirth',
      location: 'Kutch, Gujarat',
      shortStory:
        'Meera turns local clay into vibrant home décor using natural colors—every piece is hand-finished in small batches.',
      portrait:
        'https://images.pexels.com/photos/31090454/pexels-photo-31090454.jpeg',
    },
    {
      name: 'Rukmini Rao',
      shgName: 'CraftHer Collective',
      location: 'Mysuru, Karnataka',
      shortStory:
        'Rukmini leads a training circle for block-printing and stitching—designs are created with feedback from the whole group.',
      portrait:
        'https://images.pexels.com/photos/16142054/pexels-photo-16142054.jpeg',
    },
  ];

  return (
    <section id="makers" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div {...reveal}>
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-cream px-3 py-1 text-xs font-semibold tracking-wide text-brown/80">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: brand.terracotta }}
              />
              Meet the makers
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight text-brown">
              Women-led artisans with a point of view
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-brown/70 max-w-2xl">
              Small workshops. Big craft. Explore the people behind each premium, curated drop.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-3"
        >
          {makers.map((m, idx) => (
            <MakerCard maker={m} index={idx} key={m.name} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

