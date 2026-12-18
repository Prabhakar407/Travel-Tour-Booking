import { motion } from 'framer-motion';
import ConnectForm from '../components/ConnectForm';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import TourCarouselSection from '../components/TourCarouselSection';
import VideoFeedbackSection from '../components/VideoFeedbackSection';

export default function HomePage({ currency }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#E9F6F6] text-[#073B3A]"
    >
      <Hero />

      {/* Services We Provide */}
      <ServicesSection />

      {/* Dual-Row Moving Tour Carousels (Domestic L->R, International R->L) */}
      <TourCarouselSection currency={currency} />

      {/* Travelers in Their Own Words */}
      <VideoFeedbackSection />

      {/* Home Page Connect Us Form Section — Exact Device-Height on Laptop to <2K; 50svh combined with VideoFeedbackSection on 2K+ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#073B3A] via-[#009890] to-[#00C1D4] pt-8 pb-12 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-4 qhd:flex qhd:h-[50svh] qhd:flex-col qhd:justify-center qhd:overflow-hidden qhd:py-[1.2svh]">
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 qhd:max-w-[60vw]"
        >
          <div className="mb-5 text-center text-white lg:mb-4 qhd:mb-[1.2svh]">
            <h2 className="inline-block bg-gradient-to-r from-white via-[#F2DEB6] to-[#E9F6F6] bg-clip-text font-serif text-3xl font-bold text-transparent sm:text-4xl qhd:text-[clamp(1.75rem,3.1svh,3rem)]">
              Plan Your Next Journey With Our Experts
            </h2>
          </div>

          <div className="rounded-lg border border-white/25 bg-white p-5 shadow-2xl sm:p-7 lg:p-6 qhd:px-[2vw] qhd:py-[1.6svh]">
            <ConnectForm
              compact
              heading="Share Your Travel Details"
              subheading="Tell us your destination ideas, dates, and required services—we'll craft a tailored plan."
            />
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}
