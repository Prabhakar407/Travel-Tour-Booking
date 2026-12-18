import { motion } from 'framer-motion';
import { Compass, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="overflow-hidden border-t border-[#009890]/25 bg-[#073B3A] text-[#E9F6F6]">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#009890] text-white">
                <Compass className="h-5 w-5" />
              </span>
              <span className="font-serif text-xl font-bold text-white">
                Wander<span className="text-[#00C1D4]">Luxe</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E9F6F6]/75">
              Your trusted partner for curated domestic escapes across India and bespoke
              international holidays around the globe.
            </p>

            <div className="mt-5 space-y-2 text-xs text-[#E9F6F6]/75">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#00C1D4]" />
                +91 1800-555-0199 (24/7 Toll-Free)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#00C1D4]" />
                concierge@wanderluxe.travel
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#00C1D4]" />
                Bengaluru • Mumbai • New Delhi • Singapore
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold tracking-wider text-[#F2DEB6] uppercase">
              Explore Pages
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E9F6F6]/80">
              <li>
                <Link to="/domestic" className="hover:text-[#00C1D4]">
                  Domestic India Packages
                </Link>
              </li>
              <li>
                <Link to="/international" className="hover:text-[#00C1D4]">
                  International Voyages
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="hover:text-[#00C1D4]">
                  Why Choose WanderLuxe
                </Link>
              </li>
              <li>
                <Link to="/connect-us" className="hover:text-[#00C1D4]">
                  Connect Us
                </Link>
              </li>
              <li>
                <Link to="/book" className="font-semibold text-[#FC6042] hover:underline">
                  Book Travel / Tour Package
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold tracking-wider text-[#F2DEB6] uppercase">
              Exclusive Deals Newsletter
            </h4>
            <p className="mt-3 text-xs text-[#E9F6F6]/75">
              Get seasonal flight drops and early-bird domestic & international package alerts.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-[#009890]/40 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-[#E9F6F6]/50 focus:border-[#00C1D4] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-[#FC6042] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#e55034] cursor-pointer"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs font-medium text-[#00C1D4]">
                Thanks for subscribing! Watch your inbox for curated deals.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-[#009890]/30 pt-6 text-center text-xs text-[#E9F6F6]/60">
          © {CURRENT_YEAR} WanderLuxe Travel Agency. All rights reserved.
        </div>
      </motion.div>
    </footer>
  );
}
