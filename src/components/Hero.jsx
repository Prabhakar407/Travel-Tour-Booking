import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/Hero.jpg';
import hero1Img from '../assets/Hero1.jpg';
import hero2Img from '../assets/Hero2.jpg';
import hero3Img from '../assets/Hero3.jpg';
import hero4Img from '../assets/Hero4.jpg';

const HERO_IMAGE_CARDS = [
  {
    id: 'h1',
    alt: 'Adventure Awaits',
    src: hero1Img,
    offset: 'lg:translate-y-2 qhd:translate-y-0',
    hideOnMobile: true,
    floatDelay: 0,
  },
  {
    id: 'h2',
    alt: 'Ladakh',
    src: hero2Img,
    offset: 'lg:-translate-y-2 qhd:translate-y-0',
    hideOnMobile: true,
    floatDelay: 0.45,
  },
  {
    id: 'h3',
    alt: 'Nainital, Uttarakhand',
    src: hero3Img,
    offset: 'lg:-translate-y-2 qhd:translate-y-0',
    hideOnMobile: false,
    floatDelay: 0.9,
  },
  {
    id: 'h4',
    alt: 'Mussoorie',
    src: hero4Img,
    offset: 'lg:translate-y-2 qhd:translate-y-0',
    hideOnMobile: false,
    floatDelay: 1.35,
  },
];

export default function Hero() {
  return (
    <section className="relative flex h-[calc(100svh-4.1rem)] flex-col justify-end overflow-hidden bg-[#073B3A] sm:h-[calc(100svh-4.35rem)] lg:h-[calc(100svh-4.35rem)] qhd:h-[45svh] qhd:justify-end">
      <motion.img
        src={heroImg}
        alt="Tropical beach paradise"
        fetchPriority="high"
        decoding="async"
        initial={{ scale: 1.08, opacity: 0.75 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#073B3A]/15 via-transparent to-[#073B3A]/70" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-8 lg:px-8 lg:pt-10 lg:pb-6 qhd:max-w-[92vw] qhd:px-6 qhd:pt-[1.8svh] qhd:pb-[1.4svh]">
        {/* < laptop: bottom 2 cards; laptop+: all 4 cards appearing smoothly left-to-right */}
        <div className="grid w-full grid-cols-2 items-center justify-items-center gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 qhd:flex qhd:items-center qhd:justify-center qhd:gap-[2.5vw]">
          {HERO_IMAGE_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: -64, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 0.95,
                delay: 0.15 + idx * 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={card.hideOnMobile ? 'hidden lg:flex' : 'flex'}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: card.floatDelay,
                }}
                whileHover={{ y: -14, scale: 1.03 }}
                className={`group flex w-fit max-w-full overflow-hidden rounded-2xl border-2 border-[#38BDF8] shadow-xl transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(56,189,248,0.6)] lg:rounded-3xl ${card.offset}`}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="eager"
                  decoding="async"
                  className="block h-auto max-h-[46svh] w-auto max-w-full object-contain transition duration-500 group-hover:scale-105 lg:max-h-[54svh] qhd:h-[30svh] qhd:max-h-none"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Compact horizontal buttons appearing bottom-to-top after cards */}
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 flex w-full flex-row flex-nowrap items-center justify-center gap-2.5 sm:gap-3.5 lg:mt-5 lg:gap-4 qhd:mt-[1.4svh] qhd:gap-[1.2vw]"
        >
          <Link
            to="/book"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#FC6042] px-3.5 py-2 text-xs font-bold whitespace-nowrap text-white shadow-xl shadow-[#073B3A]/30 transition hover:bg-[#e55034] lg:px-5 lg:py-2.5 lg:text-sm qhd:px-7 qhd:py-3 qhd:text-base"
          >
            Book Your Journey
            <ArrowRight className="h-3.5 w-3.5 lg:h-4 lg:w-4 qhd:h-5 qhd:w-5" />
          </Link>
          <Link
            to="/connect-us"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-white/85 bg-[#073B3A]/80 px-3.5 py-2 text-xs font-bold whitespace-nowrap text-white backdrop-blur-md transition hover:border-[#00C1D4] hover:bg-[#00C1D4] hover:text-[#073B3A] lg:px-5 lg:py-2.5 lg:text-sm qhd:px-7 qhd:py-3 qhd:text-base"
          >
            Connect With Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
