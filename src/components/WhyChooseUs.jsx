import { motion } from 'framer-motion';
import { Headphones, PlaneTakeoff, ShieldCheck, Wallet } from 'lucide-react';

const FEATURES = [
  {
    icon: PlaneTakeoff,
    title: 'Domestic & Global Expertise',
    desc: 'Seamless flight, rail, and hotel coordination across India and 45+ international destinations.',
  },
  {
    icon: ShieldCheck,
    title: 'Visa & Travel Insurance',
    desc: 'Dedicated visa specialists handle Schengen, Japan, UAE, and Bali documentation end-to-end.',
  },
  {
    icon: Wallet,
    title: 'Best Price Guarantee',
    desc: 'Transparent packages with zero hidden surcharges and flexible EMI or instant-pay options.',
  },
  {
    icon: Headphones,
    title: '24/7 Live Concierge',
    desc: 'On-trip WhatsApp and phone support in every time zone—from airport pickups to last-minute changes.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-slate-900 py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-widest text-teal-400 uppercase">
            The WanderLuxe Difference
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
            Travel Crafted Around Peace of Mind
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Whether it’s a weekend coastal escape in Goa or a multi-city European rail odyssey,
            every detail is vetted by our travel specialists.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs transition hover:border-teal-400/40 hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
