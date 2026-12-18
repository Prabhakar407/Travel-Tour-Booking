import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Ananya & Rohan Mehta',
    trip: 'Swiss Alps & Scenic Rail (International)',
    quote:
      'WanderLuxe handled our Schengen visas, 1st-class Swiss Travel Passes, and lakeside hotels flawlessly. Every train connection was effortless.',
  },
  {
    name: 'Vikramaditya Nair',
    trip: 'Ladakh Himalayan Expedition (Domestic)',
    quote:
      'From acclimatization planning in Leh to the luxury camp at Pangong Lake, our local driver and guide made this the trip of a lifetime.',
  },
  {
    name: 'Priya Deshmukh',
    trip: 'Bali Villas & Island Bliss (International)',
    quote:
      'Our Ubud private pool villa and Nusa Penida fast-boat tour were curated to perfection. Support on WhatsApp was instant.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="text-center">
        <span className="text-xs font-bold tracking-widest text-teal-600 uppercase">
          Traveler Stories
        </span>
        <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Loved by Explorers Worldwide
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {REVIEWS.map((rev, idx) => (
          <motion.div
            key={rev.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-teal-600/40" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">&ldquo;{rev.quote}&rdquo;</p>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="font-semibold text-slate-900">{rev.name}</p>
              <p className="text-xs font-medium text-teal-600">{rev.trip}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
