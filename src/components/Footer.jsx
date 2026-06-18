import { motion } from 'framer-motion';
import {
  X,
  Bird,
  Link2,
  Mail,
  MapPin,
  HelpCircle,
  MessageCircle,
} from 'lucide-react';
import logo from '../assets/logo.png';



const brand = {
  terracotta: '#B85A36',
  cream: '#F8F5EF',
  brown: '#2B1E1B',
};

function reveal({ delay = 0 } = {}) {
  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  };
}

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 text-sm font-semibold text-brown/70 hover:text-brown transition-colors"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brown/20 group-hover:bg-terracotta transition-colors" />
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer id="footer" className="relative">
      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(900px 300px at 20% 0%, rgba(184,90,54,0.16), transparent 55%), radial-gradient(700px 280px at 95% 10%, rgba(43,30,27,0.10), transparent 60%), linear-gradient(180deg, #FFFFFF 0%, #F8F5EF 100%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-14 sm:pt-18">
          <motion.div
            {...reveal()}
            className="rounded-[2rem] border border-brown/10 bg-white/60 backdrop-blur p-6 md:p-8"
          >
            <div className="grid gap-8 md:grid-cols-12">
              {/* Left / Newsletter */}
              <div className="md:col-span-5">
                <motion.div {...reveal({ delay: 0.05 })}>
                  <div className="flex items-center gap-3">
                    <div
                      className="relative h-12 w-12 rounded-2xl p-[1px]"
                      style={{ background: `linear-gradient(135deg, ${brand.terracotta}, ${brand.brown})` }}
                    >
                      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-[#F8F3F0] ring-1 ring-[#D9C2B5]">
                        <img
                          src={logo}
                          alt="NaariKart logo"
                          className="h-[88%] w-[88%] object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="text-base font-extrabold leading-tight" style={{ color: brand.brown }}>
                        NaariKart
                      </div>
                      <div className="text-xs font-semibold text-brown/60">
                        Women-led marketplace
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-brown/70 max-w-md">
                    Discover premium handmade essentials curated from women creators across India.
                  </p>
                </motion.div>

                <motion.div
                  {...reveal({ delay: 0.12 })}
                  className="mt-7 rounded-[1.6rem] border border-brown/10 bg-cream/70 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold tracking-wide text-brown/70">
                        Newsletter
                      </div>
                      <div className="mt-2 text-sm font-extrabold" style={{ color: brand.brown }}>
                        Get drops, deals & makers stories
                      </div>
                    </div>
                    <div
                      className="hidden sm:flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: `${brand.terracotta}18` }}
                    >
                      <Mail className="h-5 w-5" style={{ color: brand.terracotta }} />
                    </div>
                  </div>

                  <form
                    className="mt-4 flex flex-col sm:flex-row gap-3"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="relative flex-1">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        required
                        className="w-full h-11 rounded-2xl border border-brown/10 bg-white/70 backdrop-blur px-4 pr-10 text-sm font-semibold text-brown/80 placeholder:text-brown/40 outline-none focus:ring-2 focus:ring-terracotta/30"
                      />
                      <div
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      >
                        <Mail className="h-4 w-4 text-brown/40" />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.99 }}
                      className="inline-flex items-center justify-center rounded-2xl h-11 px-6 font-extrabold text-white shadow-[0_14px_35px_rgba(184,90,54,0.35)] transition hover:opacity-95"
                      style={{ backgroundColor: brand.terracotta }}
                    >
                      Subscribe
                    </motion.button>
                  </form>

                  <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-brown/55">
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: brand.terracotta }}
                    />
                    No spam. Only curated updates.
                  </div>
                </motion.div>
              </div>

              {/* Columns */}
              <div className="md:col-span-7">
                <div className="grid gap-8 sm:grid-cols-3">
                  <motion.div {...reveal({ delay: 0.18 })}>
                    <div className="text-xs font-bold tracking-wide text-brown/70">Company</div>
                    <div className="mt-3 grid gap-3">
                      <FooterLink href="#about">About Us</FooterLink>
                      <FooterLink href="#mission">Mission</FooterLink>
                      <FooterLink href="#careers">Careers</FooterLink>
                    </div>
                  </motion.div>

                  <motion.div {...reveal({ delay: 0.23 })}>
                    <div className="text-xs font-bold tracking-wide text-brown/70">Support</div>
                    <div className="mt-3 grid gap-3">
                      <FooterLink href="#faqs">FAQs</FooterLink>
                      <FooterLink href="#contact">Contact</FooterLink>
                      <FooterLink href="#help">Help Center</FooterLink>
                    </div>
                  </motion.div>

                  <motion.div {...reveal({ delay: 0.28 })}>
                    <div className="text-xs font-bold tracking-wide text-brown/70">Explore</div>
                    <div className="mt-3 grid gap-3">
                      <FooterLink href="#categories">Categories</FooterLink>
                      <FooterLink href="#products">Featured Products</FooterLink>
                      <FooterLink href="#makers">Meet The Makers</FooterLink>
                    </div>
                  </motion.div>
                </div>

                {/* Social */}
                <motion.div {...reveal({ delay: 0.33 })} className="mt-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-xs font-bold tracking-wide text-brown/70">Social</div>
                    <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-brown/55">
                      <MapPin className="h-3.5 w-3.5" style={{ color: brand.terracotta }} />
                      Support for makers & buyers
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    {[
                      {
                        Icon: X,
                        href: '#',
                        label: 'Facebook',
                      },
                      {
                        Icon: Bird,
                        href: '#',
                        label: 'Instagram',
                      },
                      {
                        Icon: Link2,
                        href: '#',
                        label: 'LinkedIn',
                      },
                      {
                        Icon: X,
                        href: '#',
                        label: 'Twitter/X',
                      },
                    ].map(({ Icon, href, label }) => (

                      <motion.a
                        key={label}
                        href={href}
                        aria-label={label}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        className="h-11 w-11 rounded-2xl border border-brown/10 bg-white/70 backdrop-blur flex items-center justify-center transition hover:bg-white"
                      >
                        <Icon className="h-5 w-5" style={{ color: brand.brown }} />
                      </motion.a>
                    ))}

                    <motion.a
                      href="#contact"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      className="hidden sm:flex ml-auto items-center gap-2 rounded-2xl border border-terracotta/20 bg-cream px-4 h-11 transition hover:bg-white"
                      aria-label="Message us"
                    >
                      <MessageCircle className="h-4 w-4" style={{ color: brand.terracotta }} />
                      <span className="text-sm font-extrabold" style={{ color: brand.brown }}>
                        Message
                      </span>
                    </motion.a>

                    <motion.a
                      href="#help"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      className="hidden sm:flex items-center gap-2 rounded-2xl border border-brown/10 bg-white/70 px-4 h-11 transition hover:bg-white"
                      aria-label="Get help"
                    >
                      <HelpCircle className="h-4 w-4" style={{ color: brand.brown }} />
                      <span className="text-sm font-extrabold" style={{ color: brand.brown }}>
                        Help
                      </span>
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Footer bottom */}
            <motion.div
              {...reveal({ delay: 0.38 })}
              className="mt-10 pt-6 border-t border-brown/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
            >
              <div className="text-sm font-semibold text-brown/60">
                © 2026 NaariKart. All Rights Reserved.
              </div>

              <div className="text-sm font-semibold text-brown/60 inline-flex items-center gap-2">
                <span>Made with</span>
                <span
                  className="inline-flex items-center justify-center h-6 w-6 rounded-xl"
                  style={{ backgroundColor: `${brand.terracotta}1A` }}
                >
                  ❤️
                </span>
                <span>for Women Entrepreneurs</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Spacer for better scroll target */}
          <div className="h-10" />
        </div>
      </div>
    </footer>
  );
}

