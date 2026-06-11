import { useEffect, useMemo, useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Lock,
  User,
  ShieldCheck,
  ArrowLeft,
  LoaderCircle,
  // Use a valid lucide icon for the "Continue with ..." button.
  // (The previous code referenced `Google` without importing it, causing a runtime crash.)
  // If you want a true Google icon, replace this with an icon that exists in your lucide-react version.
  Shield,
} from 'lucide-react';



const brand = {
  terracotta: '#B85A36',
  cream: '#F8F5EF',
  brown: '#2B1E1B',
};

function Field({ label, icon: Icon, type = 'text', value, onChange, placeholder, autoComplete }) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 text-xs font-bold tracking-wide text-brown/70">
        {Icon ? <Icon className="h-4 w-4 text-terracotta" style={{ color: brand.terracotta }} /> : null}
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className="mt-2 w-full h-12 rounded-2xl border border-brown/10 bg-white/70 backdrop-blur px-4 text-sm font-semibold text-brown/80 placeholder:text-brown/40 outline-none focus:ring-2 focus:ring-terracotta/30"
      />
    </label>
  );
}

function SocialButton({ icon: Icon, children }) {
  return (
    <button
      type="button"
      className="inline-flex items-center justify-center gap-3 w-full h-12 rounded-2xl border border-brown/10 bg-white/70 hover:bg-white transition text-sm font-extrabold text-brown/80"
    >
      <Icon className="h-5 w-5" style={{ color: brand.terracotta }} />
      {children}
    </button>
  );
}

function buildAvatarDataUrl(initials) {
  const bg = brand.terracotta;
  const fg = '#FFFFFF';
  const safe = initials.slice(0, 2).toUpperCase();

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
    <rect width="128" height="128" rx="28" ry="28" fill="${bg}"/>
    <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="46" font-weight="800" fill="${fg}">${safe}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function Auth() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);

  // Read user from AuthContext so Navbar can react to login state
  // (AuthContext still persists to localStorage)
  // eslint-disable-next-line no-unused-vars
  const [_, forceUpdate] = useState(0);


  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');

  const initials = useMemo(() => {
    const parts = regName.trim().split(/\s+/).filter(Boolean);
    const first = parts[0]?.[0] ?? 'N';
    const second = parts[1]?.[0] ?? (parts[0]?.[1] ?? 'A');
    return `${first}${second}`;
  }, [regName]);

  // local auth state handled by AuthContext; this page only needs the persistence flow
  useEffect(() => {
    // trigger rerender in case localStorage was set elsewhere
    queueMicrotask(() => {
      forceUpdate((v) => v + 1);
    });
  }, []);



  const redirectToHome = () => {
    window.location.href = '/';
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Basic client-side validation
      if (mode === 'login') {
        if (!loginEmail || !loginPassword) return;

        const nameFromEmail = loginEmail.split('@')[0]?.replace(/[._-]+/g, ' ') || 'NaariKart User';
        const niceName = nameFromEmail
          .split(' ')
          .filter(Boolean)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .slice(0, 2)
          .join(' ');

        const avatar = buildAvatarDataUrl(niceName.split(' ').map((p) => p[0]).join('').slice(0, 2));

        const payload = { name: niceName, email: loginEmail, avatar };
        localStorage.setItem('naarikart_user', JSON.stringify(payload));
        redirectToHome();
        return;
      }


      // register
      if (!regName || !regEmail || !regPassword || !regConfirm) return;
      if (regPassword !== regConfirm) {
        alert('Passwords do not match.');
        return;
      }

      const avatar = buildAvatarDataUrl(initials);
      const payload = { name: regName, email: regEmail, avatar };
      localStorage.setItem('naarikart_user', JSON.stringify(payload));
      redirectToHome();

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream pt-20 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-brown/10 bg-white/60 backdrop-blur px-4 h-11 font-extrabold text-brown/80 hover:bg-white transition"
          >
            <ArrowLeft className="h-4 w-4" style={{ color: brand.terracotta }} />
            Back to Home
          </a>

          {(() => {
            const raw = localStorage.getItem('naarikart_user');
            const u = raw ? (() => { try { return JSON.parse(raw); } catch { return null; } })() : null;
            return u ? (
              <div className="hidden sm:flex items-center gap-3 rounded-2xl border border-brown/10 bg-white/60 backdrop-blur px-4 h-11">
                <img src={u.avatar} alt="User avatar" className="h-9 w-9 rounded-2xl" />
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-brown/90 truncate">{u.name}</div>
                  <div className="text-xs font-semibold text-brown/55 truncate">{u.email}</div>
                </div>
              </div>
            ) : null;
          })()}

        </div>

        <div className="mt-10 rounded-[2.2rem] border border-brown/10 bg-white/50 backdrop-blur overflow-hidden shadow-[0_25px_90px_rgba(43,30,27,0.10)]">
          <div className="grid lg:grid-cols-12">
            {/* Image */}
            <div className="lg:col-span-5 relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10"
                style={{
                  background:
                    'radial-gradient(700px 260px at 20% 0%, rgba(184,90,54,0.16), transparent 60%), radial-gradient(700px 300px at 100% 20%, rgba(43,30,27,0.10), transparent 55%), linear-gradient(180deg, #FFFFFF 0%, #F8F5EF 100%)',
                }}
              />
              <img
                src="https://plus.unsplash.com/premium_photo-1769871746413-48606a199366?q=80&w=1208&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Women entrepreneurs working together"
                className="h-72 sm:h-80 lg:h-full w-full object-cover"
                loading="lazy"
              />

              <div className="absolute inset-x-6 bottom-6">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[1.6rem] border border-brown/10 bg-white/70 backdrop-blur p-5"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/50 bg-cream px-3 py-1 text-xs font-semibold tracking-wide text-brown/80">
                    <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: brand.terracotta }} />
                    Trusted women-led brands
                  </div>
                  <div className="mt-3 text-2xl font-extrabold leading-tight" style={{ color: brand.brown }}>
                    NaariKart helps creators grow
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brown/70">
                    Sign in or create an account to shop premium handmade collections.
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Forms */}
            <div className="lg:col-span-7 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="text-xs font-bold tracking-wide text-brown/70">Welcome</div>
                  <div className="mt-2 text-3xl font-extrabold" style={{ color: brand.brown }}>
                    {mode === 'login' ? 'Login to NaariKart' : 'Create your account'}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brown/70">
                    {mode === 'login'
                      ? 'Continue shopping with verified women makers.'
                      : 'Join the women entrepreneurs marketplace.'}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 rounded-2xl border border-brown/10 bg-cream p-1">
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className={`flex-1 h-11 rounded-2xl text-sm font-extrabold transition ${mode === 'login' ? 'bg-white/80 shadow-[0_12px_30px_rgba(43,30,27,0.08)]' : 'bg-transparent text-brown/60 hover:text-brown/80'
                      }`}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className={`flex-1 h-11 rounded-2xl text-sm font-extrabold transition ${mode === 'register' ? 'bg-white/80 shadow-[0_12px_30px_rgba(43,30,27,0.08)]' : 'bg-transparent text-brown/60 hover:text-brown/80'
                      }`}
                  >
                    Register
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="space-y-3">
                      <SocialButton icon={Shield}>
                        Continue with Google
                      </SocialButton>

                      <div className="flex items-center gap-3">
                        <div className="h-px flex-1 bg-brown/10" />
                        <div className="text-xs font-bold text-brown/50">or</div>
                        <div className="h-px flex-1 bg-brown/10" />
                      </div>

                      <form className="space-y-4" onSubmit={handleAuth}>
                        {mode === 'login' ? (
                          <>
                            <Field
                              label="Email"
                              icon={Mail}
                              type="email"
                              value={loginEmail}
                              onChange={setLoginEmail}
                              placeholder="you@example.com"
                              autoComplete="email"
                            />
                            <Field
                              label="Password"
                              icon={Lock}
                              type="password"
                              value={loginPassword}
                              onChange={setLoginPassword}
                              placeholder="Your password"
                              autoComplete="current-password"
                            />

                            <div className="flex items-center justify-between gap-3">
                              <a href="#" className="text-xs font-bold text-terracotta hover:underline">
                                Forgot Password?
                              </a>
                              <div className="inline-flex items-center gap-2 text-xs font-semibold text-brown/55">
                                <ShieldCheck className="h-4 w-4" style={{ color: brand.terracotta }} />
                                Secure
                              </div>
                            </div>

                            <motion.button
                              type="submit"
                              whileHover={{ y: -1 }}
                              whileTap={{ scale: 0.99 }}
                              className="w-full h-12 rounded-2xl bg-terracotta px-6 font-extrabold text-white shadow-[0_14px_35px_rgba(184,90,54,0.35)] transition hover:opacity-95"
                              style={{ backgroundColor: brand.terracotta }}
                              disabled={loading}
                            >
                              {loading ? (
                                <span className="inline-flex items-center gap-2">
                                  <LoaderCircle className="h-5 w-5 animate-spin" />
                                  Signing in…
                                </span>
                              ) : (
                                'Login'
                              )}
                            </motion.button>
                          </>
                        ) : (
                          <>
                            <Field
                              label="Full Name"
                              icon={User}
                              type="text"
                              value={regName}
                              onChange={setRegName}
                              placeholder="Your name"
                              autoComplete="name"
                            />
                            <Field
                              label="Email"
                              icon={Mail}
                              type="email"
                              value={regEmail}
                              onChange={setRegEmail}
                              placeholder="you@example.com"
                              autoComplete="email"
                            />
                            <Field
                              label="Password"
                              icon={Lock}
                              type="password"
                              value={regPassword}
                              onChange={setRegPassword}
                              placeholder="Create a password"
                              autoComplete="new-password"
                            />
                            <Field
                              label="Confirm Password"
                              icon={Lock}
                              type="password"
                              value={regConfirm}
                              onChange={setRegConfirm}
                              placeholder="Repeat password"
                              autoComplete="new-password"
                            />

                            <motion.button
                              type="submit"
                              whileHover={{ y: -1 }}
                              whileTap={{ scale: 0.99 }}
                              className="w-full h-12 rounded-2xl bg-terracotta px-6 font-extrabold text-white shadow-[0_14px_35px_rgba(184,90,54,0.35)] transition hover:opacity-95"
                              style={{ backgroundColor: brand.terracotta }}
                              disabled={loading}
                            >
                              {loading ? (
                                <span className="inline-flex items-center gap-2">
                                  <LoaderCircle className="h-5 w-5 animate-spin" />
                                  Creating…
                                </span>
                              ) : (
                                'Register'
                              )}
                            </motion.button>
                          </>
                        )}
                      </form>

                      <div className="pt-1 text-xs font-semibold text-brown/55">
                        By continuing, you agree to NaariKart terms & privacy.
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

