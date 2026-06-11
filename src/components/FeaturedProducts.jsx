
import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';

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

function ProductCard({ product, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55, delay: index * 0.035 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      className="group relative overflow-hidden rounded-[1.9rem] border border-brown/10 bg-white/70 backdrop-blur shadow-[0_18px_60px_rgba(43,30,27,0.06)]"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-brown/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />

      <div className="relative p-4 sm:p-5">
        {/* Image */}
        <div className="relative overflow-hidden rounded-[1.4rem] border border-brown/10 bg-cream">
          <img
            src={product.image}
            alt={product.name}
            className="h-44 sm:h-48 w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            loading="lazy"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

          {product.discountBadge ? (
            <div
              className="absolute top-3 left-3 inline-flex items-center rounded-full bg-terracotta px-3 py-1 text-xs font-extrabold text-white shadow-[0_14px_35px_rgba(184,90,54,0.35)]"
              style={{ backgroundColor: brand.terracotta }}
            >
              {product.discountBadge}
            </div>
          ) : null}
        </div>

        {/* Content */}
        <div className="mt-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-extrabold leading-snug text-brown">
                {product.name}
              </div>
              <div className="mt-1 text-xs font-semibold text-brown/60">
                by {product.seller}
              </div>
            </div>

            <div className="flex-shrink-0 inline-flex items-center gap-1 rounded-2xl border border-brown/10 bg-cream/60 px-2.5 py-1">
              <Star className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-extrabold text-brown/80">{product.rating}</span>
            </div>
          </div>

          <div className="mt-3 text-xs font-semibold text-brown/60">
            {product.reviewCount} reviews
          </div>

          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <div className="text-lg font-extrabold leading-none" style={{ color: brand.brown }}>
                ₹{product.price.toLocaleString('en-IN')}
              </div>
              <div className="mt-2 text-xs font-semibold text-brown/50 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </div>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-terracotta px-4 h-11 font-extrabold text-white transition hover:opacity-95"
              style={{ backgroundColor: brand.terracotta }}
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingCart className="h-4 w-4" />
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedProducts() {
  const products = [
    {
      name: 'Banarasi Silk Saree',
      seller: 'Katha Weaves',
      rating: '4.8',
      reviewCount: '1,284',
      price: 2499,
      originalPrice: 3299,
      discountBadge: 'Save 25%',
      image:
        'https://images.pexels.com/photos/6167463/pexels-photo-6167463.jpeg',
    },
    {
      name: 'Hand-Painted Terracotta Vase',
      seller: 'Mitti & Moods',
      rating: '4.7',
      reviewCount: '612',
      price: 899,
      originalPrice: 1199,
      discountBadge: 'Save 15%',
      image:
        'https://images.pexels.com/photos/35990366/pexels-photo-35990366.jpeg',
    },
    {
      name: 'Block-Print Kurta Set',
      seller: 'Sutra Studio',
      rating: '4.9',
      reviewCount: '903',
      price: 1599,
      originalPrice: 2199,
      discountBadge: 'Save 27%',
      image:
        'https://images.pexels.com/photos/19609205/pexels-photo-19609205.jpeg',
    },
    {
      name: 'Kanjivaram-Inspired Dupatta',
      seller: 'Weavers’ Corner',
      rating: '4.6',
      reviewCount: '444',
      price: 799,
      originalPrice: 999,
      discountBadge: 'Save 20%',
      image:
        'https://images.pexels.com/photos/5439052/pexels-photo-5439052.jpeg',
    },
    {
      name: 'Jute Tote with Tassels',
      seller: 'Eco Looms',
      rating: '4.8',
      reviewCount: '1,056',
      price: 649,
      originalPrice: 899,
      discountBadge: 'Save 28%',
      image:
        'https://images.pexels.com/photos/17555287/pexels-photo-17555287.jpeg',
    },
    {
      name: 'Moroccan-Inspired Ceramic Bowl',
      seller: 'Clay & Co.',
      rating: '4.7',
      reviewCount: '238',
      price: 699,
      originalPrice: 999,
      discountBadge: 'Save 30%',
      image:
        'https://images.pexels.com/photos/31017695/pexels-photo-31017695.jpeg',
    },
    {
      name: 'Handcrafted Silver Oxidized Earrings',
      seller: 'Nadiya Artisans',
      rating: '4.9',
      reviewCount: '784',
      price: 1199,
      originalPrice: 1599,
      discountBadge: 'Save 25%',
      image:
        'https://images.pexels.com/photos/11203822/pexels-photo-11203822.jpeg',
    },
    {
      name: 'Upcycled Cotton Shirt Dress',
      seller: 'Second Stitch',
      rating: '4.6',
      reviewCount: '319',
      price: 1799,
      originalPrice: 2299,
      discountBadge: 'Save 22%',
      image:
        'https://images.pexels.com/photos/7299635/pexels-photo-7299635.jpeg',
    },
  ];

  return (
    <section id="products" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div {...reveal}>
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-cream px-3 py-1 text-xs font-semibold tracking-wide text-brown/80">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: brand.terracotta }}
              />
              Featured this week
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight text-brown">
              Premium picks from women-led studios
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-brown/70 max-w-2xl">
              Curated handcrafted essentials—designed to look stunning, and made to last.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {products.map((p, idx) => (
            <ProductCard key={p.name} product={p} index={idx} />
          ))}
        </motion.div>

        <motion.div
          {...reveal}
          className="mt-10 rounded-[2rem] border border-brown/10 bg-white/60 backdrop-blur p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-xs font-bold tracking-wide text-brown/70">Handpicked quality</div>
              <div className="mt-2 text-2xl font-extrabold leading-tight" style={{ color: brand.brown }}>
                Shop with confidence—verified makers, premium packaging.
              </div>
            </div>
            <a
              href="#makers"
              className="inline-flex items-center justify-center rounded-2xl h-12 px-6 font-bold text-white transition hover:opacity-95"
              style={{ backgroundColor: brand.terracotta, boxShadow: '0 14px 35px rgba(184,90,54,0.35)' }}
            >
              Meet the makers
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

