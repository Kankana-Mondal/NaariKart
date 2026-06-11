import { useEffect, useMemo, useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Users,
  Lightbulb,
  Handshake,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';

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

function useReducedMotionSafe() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const onChange = () => setReduced(Boolean(mq.matches));
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

function Carousel({ images }) {
  const reducedMotion = useReducedMotionSafe();
  const [index, setIndex] = useState(0);

  const goPrev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const goNext = () => setIndex((i) => (i + 1) % images.length);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [images.length, reducedMotion]);

  return (
    <section aria-label="About NaariKart hero carousel" className="relative pt-20 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative h-[400px] lg:h-[500px] rounded-[2.2rem] overflow-hidden border border-brown/10 bg-white/70 backdrop-blur shadow-[0_25px_90px_rgba(43,30,27,0.10)]">
          <div className="absolute inset-0 bg-gradient-to-tr from-brown/60 via-brown/10 to-transparent opacity-40" />

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={images[index].src}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={images[index].src}
                alt={images[index].alt}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </motion.div>
          </AnimatePresence>

          {/* Content overlay */}
          <div className="relative p-6 sm:p-8 md:p-10 lg:p-12">
            <motion.div {...reveal} className="max-w-2xl">
              <div
                className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-cream/80 px-3 py-1 text-xs font-semibold tracking-wide text-brown/80 backdrop-blur"
                style={{ borderColor: 'rgba(255, 255, 255, 0.35)' }}
              >
                <Sparkles className="h-4 w-4" style={{ color: brand.terracotta }} />
                Women-led commerce across India
              </div>
              <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold leading-tight" style={{ color: brand.cream }}>
                Empowering Women Through Commerce
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/85 font-semibold">
                NaariKart connects customers with products made by women entrepreneurs and Self-Help Groups across India.
                Every purchase supports livelihoods, independence, skill development, and sustainable growth.
              </p>
            </motion.div>
          </div>

          {/* Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-2xl bg-white/70 hover:bg-white backdrop-blur border border-brown/10 transition flex items-center justify-center"
          >
            <ArrowLeft className="h-5 w-5" style={{ color: brand.brown }} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-2xl bg-white/70 hover:bg-white backdrop-blur border border-brown/10 transition flex items-center justify-center"
          >
            <ArrowRight className="h-5 w-5" style={{ color: brand.brown }} />
          </button>

          {/* Indicators */}
          <div className="relative pb-5 sm:pb-6">
            <div className="absolute bottom-4 sm:bottom-5 left-0 right-0 flex items-center justify-center z-10">
              <div className="flex items-center gap-2 rounded-full bg-white/60 border border-brown/10 backdrop-blur px-3 py-2">
                {images.map((_, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className="h-2.5 w-2.5 rounded-full transition"
                      style={{
                        backgroundColor: active ? brand.terracotta : 'rgba(43,30,27,0.25)',
                        transform: active ? 'scale(1.2)' : 'scale(1)',
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyCard({ icon: Icon, title, description, accent }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      className="group rounded-[2rem] border border-brown/10 bg-white/70 backdrop-blur p-6 shadow-[0_18px_60px_rgba(43,30,27,0.06)]"
    >
      <div
        className="h-12 w-12 rounded-2xl flex items-center justify-center"
        style={{ backgroundColor: `${accent}1A` }}
      >
        <Icon className="h-5 w-5" style={{ color: accent }} />
      </div>
      <div className="mt-5 text-lg font-extrabold" style={{ color: brand.brown }}>
        {title}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-brown/70 font-semibold">
        {description}
      </p>

      <div
        aria-hidden="true"
        className="mt-6 h-1 rounded-full bg-gradient-to-r from-transparent via-brown/20 to-transparent opacity-0 group-hover:opacity-100 transition"
      />
    </motion.article>
  );
}

export default function About() {
  const carouselImages = useMemo(
    () => [
      {
        src: 'https://images.pexels.com/photos/7437939/pexels-photo-7437939.jpeg',
        alt: 'Women entrepreneur working with handcrafted products',
      },
      {
        src: 'https://images.unsplash.com/photo-1592290896988-a8d7aead0c54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwd29tYW4lMjBzZXdpbmclMjBmbG93ZXIlMjBnYXJsYW5kfGVufDB8MHwwfHx8MA%3D%3D',
        alt: 'Women artisans collaborating together',
      },
      {
        src: 'https://images.pexels.com/photos/15815322/pexels-photo-15815322.jpeg',
        alt: 'Women-led SHG making handmade goods',
      },
      {
        src: 'https://images.pexels.com/photos/37841784/pexels-photo-37841784.jpeg',
        alt: 'Handicrafts and textiles made with care',
      },
      {
        src: 'https://images.unsplash.com/photo-1712166424521-c92105147d7b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        alt: 'Pottery and terracotta crafted by women',
      },
    ],
    []
  );

  return (
    <main className="bg-[#FFFFFF]">
      <Carousel images={carouselImages} />

      {/* About NaariKart */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <motion.div {...reveal} className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-cream px-3 py-1 text-xs font-semibold tracking-wide text-brown/80">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: brand.terracotta }}
                />
                About NaariKart
              </div>
              <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight" style={{ color: brand.brown }}>
                Empowering Women Through Commerce
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-brown/70 font-semibold">
                NaariKart connects customers with products made by women entrepreneurs and Self-Help Groups across India.
                Every purchase supports livelihoods, independence, skill development, and sustainable growth.
              </p>
            </motion.div>

            <motion.div
              {...reveal}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
              className="lg:col-span-7"
            >
              <div className="rounded-[2.2rem] border border-brown/10 bg-white/70 backdrop-blur p-6 sm:p-8 shadow-[0_18px_60px_rgba(43,30,27,0.06)]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold tracking-wide text-brown/70">How we work</div>
                    <div className="mt-2 text-lg sm:text-xl font-extrabold" style={{ color: brand.brown }}>
                      Direct sourcing, fair margins, and maker-first quality
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-brown/70 font-semibold">
                      From textiles and pottery to handicrafts and weaving—our curation helps women build stable incomes.
                    </p>
                  </div>
                  <div
                    className="h-14 w-14 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${brand.terracotta}1A` }}
                  >
                    <HeartHandshake className="h-6 w-6" style={{ color: brand.terracotta }} />
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: 'Livelihoods', accent: brand.terracotta },
                    { label: 'Independence', accent: '#C87A4E' },
                    { label: 'Sustainable growth', accent: brand.brown },
                  ].map((x, idx) => (
                    <motion.div
                      key={x.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.55, delay: idx * 0.06 }}
                      className="rounded-2xl border border-brown/10 bg-cream/60 p-4"
                    >
                      <div className="text-sm font-extrabold" style={{ color: x.accent }}>
                        {x.label}
                      </div>
                      <div className="mt-2 h-1 rounded-full" style={{ backgroundColor: `${x.accent}33` }} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section id="mission" className="py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="absolute inset-x-0"
          style={{ top: 'auto' }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            {...reveal}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2.4rem] border border-brown/10 bg-gradient-to-tr from-terracotta/15 via-white/70 to-cream/60 backdrop-blur p-6 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10"
              style={{
                background:
                  'radial-gradient(900px 300px at 20% 0%, rgba(184,90,54,0.18), transparent 55%), radial-gradient(800px 260px at 90% 10%, rgba(43,30,27,0.10), transparent 60%)',
              }}
            />

            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-white/60 px-3 py-1 text-xs font-semibold tracking-wide text-brown/80">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: brand.terracotta }} />
                Our mission
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl lg:text-3xl font-extrabold leading-snug" style={{ color: brand.brown }}>
                “Every woman deserves the opportunity to stand on her own feet, build her dreams, and create a future of independence, dignity, and success.”
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-brown/70 font-semibold">
                We exist to turn handcrafted talent into real opportunities—so makers and SHGs can thrive with confidence.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <div className="rounded-2xl border border-brown/10 bg-white/70 px-5 py-4">
                  <div className="text-xs font-bold tracking-wide text-brown/70">Focus</div>
                  <div className="mt-2 text-sm font-extrabold" style={{ color: brand.terracotta }}>
                    Women-led communities
                  </div>
                </div>
                <div className="rounded-2xl border border-brown/10 bg-cream/70 px-5 py-4">
                  <div className="text-xs font-bold tracking-wide text-brown/70">Outcome</div>
                  <div className="mt-2 text-sm font-extrabold" style={{ color: brand.brown }}>
                    Better income & skill growth
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us */}
      <section id="join" className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...reveal}>
            <div className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-cream px-3 py-1 text-xs font-semibold tracking-wide text-brown/80">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: brand.terracotta }} />
                Why join us
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight" style={{ color: brand.brown }}>
                A marketplace that benefits everyone
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-brown/70 font-semibold max-w-2xl">
                Customers get meaningful, premium handmade products. Makers get fair opportunities to grow.
              </p>
            </div>
          </motion.div>

          <div className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-3">
            <WhyCard
              icon={Users}
              title="Customers"
              description="Shop thoughtfully made products with verified stories behind each craft—quality you can feel."
              accent={brand.terracotta}
            />
            <WhyCard
              icon={Lightbulb}
              title="Women Entrepreneurs"
              description="Reach new buyers, scale sustainably, and keep creative control—designed to support livelihoods."
              accent={'#C87A4E'}
            />
            <WhyCard
              icon={Handshake}
              title="Self-Help Groups"
              description="Build confidence through training, consistent demand, and fair payouts—together as a community."
              accent={brand.brown}
            />
          </div>

          <motion.div
            {...reveal}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="mt-10 rounded-[2.4rem] border border-brown/10 bg-white/70 backdrop-blur p-6 sm:p-8 shadow-[0_18px_60px_rgba(43,30,27,0.06)]"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-xs font-bold tracking-wide text-brown/70">Community promise</div>
                <div className="mt-2 text-lg font-extrabold" style={{ color: brand.brown }}>
                  Transparent, maker-first, and built for long-term impact
                </div>
              </div>
              <div className="inline-flex items-center gap-3 rounded-2xl bg-cream/70 border border-brown/10 px-5 py-3">
                <Sparkles className="h-5 w-5" style={{ color: brand.terracotta }} />
                <div className="text-sm font-extrabold text-brown">Real stories, real work</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            {...reveal}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[2.4rem] border border-brown/10 bg-gradient-to-tr from-terracotta/20 via-white/70 to-cream/60 backdrop-blur p-6 sm:p-10 shadow-[0_25px_90px_rgba(43,30,27,0.10)]"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-white/60 px-3 py-1 text-xs font-semibold tracking-wide text-brown/80">
                  <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: brand.terracotta }} />
                  Be part of the change
                </div>
                <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight" style={{ color: brand.brown }}>
                  Be Part of the Change
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-brown/70 font-semibold">
                  Explore collections or meet the makers behind every craft—support women-led livelihoods with every purchase.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/#categories"
                  className="inline-flex items-center justify-center rounded-2xl bg-terracotta px-6 h-12 font-extrabold text-white shadow-[0_14px_35px_rgba(184,90,54,0.35)] transition hover:opacity-95"
                  style={{ backgroundColor: brand.terracotta }}
                >
                  Explore Products
                </a>
                <a
                  href="/#makers"
                  className="inline-flex items-center justify-center rounded-2xl border border-brown/10 bg-cream px-6 h-12 font-extrabold text-brown/80 hover:bg-white transition"
                >
                  Meet The Makers
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

