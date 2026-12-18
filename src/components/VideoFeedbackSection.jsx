import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import beachFriendsVideo from '../assets/istockphoto-2218221065-640_adpp_is.mp4';
import sunsetCoupleVideo from '../assets/istockphoto-2257065894-640_adpp_is.mp4';
import waterfallTrekVideo from '../assets/istockphoto-2288216494-640_adpp_is.mp4';
import sunsetGroupVideo from '../assets/istockphoto-2290447592-640_adpp_is.mp4';

const VIDEO_STORIES = [
  {
    id: 'vid-1',
    videoSrc: beachFriendsVideo,
    traveler: 'Ananya, Riya & Tara',
    place: 'Goa Coastal Escape',
  },
  {
    id: 'vid-2',
    videoSrc: sunsetCoupleVideo,
    traveler: 'Rohan & Meera',
    place: 'Bali Sunset Shoreline',
  },
  {
    id: 'vid-3',
    videoSrc: waterfallTrekVideo,
    traveler: 'Vikram, Arjun & Kabir',
    place: 'Munnar Waterfall Trek',
  },
  {
    id: 'vid-4',
    videoSrc: sunsetGroupVideo,
    traveler: 'Neha & Friends',
    place: 'Andaman Island Shores',
  },
];

function getCircularOffset(index, activeIndex, total) {
  let diff = (index - activeIndex + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

function safePlayMuted(videoEl) {
  if (!videoEl) return;
  videoEl.muted = true;
  videoEl.defaultMuted = true;
  const playPromise = videoEl.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }
}

export default function VideoFeedbackSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const sectionRef = useRef(null);
  const sliderVideoRefs = useRef([]);
  const desktopVideoRefs = useRef([]);
  const isInView = useInView(sectionRef, { amount: 0.2 });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (isDesktop) return;
    sliderVideoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      if (isInView && idx === activeIndex) {
        safePlayMuted(videoEl);
      } else {
        videoEl.pause();
      }
    });
  }, [activeIndex, isDesktop, isInView]);

  useEffect(() => {
    if (!isDesktop) return;
    desktopVideoRefs.current.forEach((videoEl) => {
      if (!videoEl) return;
      if (isInView) {
        safePlayMuted(videoEl);
      } else {
        videoEl.pause();
      }
    });
  }, [isDesktop, isInView]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + VIDEO_STORIES.length) % VIDEO_STORIES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % VIDEO_STORIES.length);
  };

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#E9F6F6] pt-8 pb-12 text-[#073B3A] lg:flex lg:h-svh lg:flex-col lg:justify-start lg:pt-10 lg:pb-8 qhd:flex qhd:h-[50svh] qhd:flex-col qhd:justify-center qhd:py-[1.5svh]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8 min-[1600px]:max-w-[92rem] qhd:flex-none qhd:max-w-[92vw] qhd:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
          <h2 className="inline-block bg-gradient-to-r from-[#073B3A] via-[#009890] to-[#00C1D4] bg-clip-text font-serif text-3xl font-bold text-transparent sm:text-4xl qhd:text-[clamp(1.8rem,3.3svh,3.25rem)]">
            Travelers in Their Own Words
          </h2>
        </motion.div>

        {/* Render only active layout so hidden <video> tags never compete for decoders */}
        {!isDesktop ? (
          <div className="mt-6">
          <div className="relative mx-auto flex h-[24rem] w-full max-w-md items-center justify-center sm:h-[28rem] sm:max-w-lg">
            {VIDEO_STORIES.map((story, idx) => {
              const offset = getCircularOffset(idx, activeIndex, VIDEO_STORIES.length);
              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isVisible = isCenter || isLeft || isRight;

              let target = { x: '0%', scale: 0.65, rotate: 0, opacity: 0, zIndex: 0 };
              if (isCenter) {
                target = { x: '0%', scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
              } else if (isLeft) {
                target = { x: '-48%', scale: 0.8, rotate: -7, opacity: 0.75, zIndex: 15 };
              } else if (isRight) {
                target = { x: '48%', scale: 0.8, rotate: 7, opacity: 0.75, zIndex: 15 };
              }

              return (
                <motion.div
                  key={story.id}
                  animate={target}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  onClick={() => {
                    if (!isCenter && isVisible) setActiveIndex(idx);
                  }}
                  style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
                  className={`absolute w-48 overflow-hidden rounded-3xl border-2 border-[#38BDF8] bg-white p-2 shadow-2xl transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(56,189,248,0.55)] sm:w-60 sm:p-2.5 ${
                    isCenter ? 'ring-2 ring-[#00C1D4]/60' : 'cursor-pointer'
                  }`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border-2 border-[#38BDF8] bg-[#073B3A]">
                    <video
                      ref={(el) => {
                        sliderVideoRefs.current[idx] = el;
                      }}
                      src={story.videoSrc}
                      muted
                      loop
                      playsInline
                      controls={isCenter}
                      preload={isInView && isCenter ? 'auto' : 'metadata'}
                      onLoadedData={(e) => {
                        if (isInView && isCenter) safePlayMuted(e.currentTarget);
                      }}
                      onCanPlay={(e) => {
                        if (isInView && isCenter) safePlayMuted(e.currentTarget);
                      }}
                      aria-label={`${story.traveler} at ${story.place}`}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="px-1.5 pt-3 pb-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="truncate font-serif text-sm font-bold text-[#073B3A]">
                        {story.traveler}
                      </p>
                      <div className="flex shrink-0 items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-[#FC6042] text-[#FC6042]" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-[#009890]">
                      {story.place}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous video"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#009890]/30 bg-white text-[#073B3A] shadow-xs hover:bg-[#009890] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {VIDEO_STORIES.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  aria-label={`Select video ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-6 bg-[#FC6042]' : 'w-2 bg-[#009890]/35'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next video"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#009890]/30 bg-white text-[#073B3A] shadow-xs hover:bg-[#009890] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        ) : (
          <div
            style={{ perspective: 1200 }}
            className="mt-6 lg:my-auto lg:grid lg:grid-cols-4 lg:gap-6 min-[1600px]:gap-10 qhd:my-0 qhd:mt-[1.6svh] qhd:grid-cols-4 qhd:gap-[3vw]"
          >
          {VIDEO_STORIES.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, scale: 0.82, rotateX: 14, z: -90 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0, z: 0 }}
              whileHover={{ y: -8, scale: 1.03 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: 'easeOut' }}
              style={{ transformStyle: 'preserve-3d' }}
              className="flex flex-col overflow-hidden rounded-3xl border-2 border-[#38BDF8] bg-white p-3 shadow-xl shadow-[#073B3A]/15 transition-shadow duration-300 hover:shadow-[0_24px_50px_rgba(56,189,248,0.55)] qhd:w-full qhd:rounded-2xl qhd:p-2.5"
            >
              <div className="relative aspect-[3/4] max-h-[60svh] w-full overflow-hidden rounded-2xl border-2 border-[#38BDF8] bg-[#073B3A] qhd:aspect-auto qhd:h-[29svh] qhd:max-h-none qhd:rounded-xl">
                <video
                  ref={(el) => {
                    desktopVideoRefs.current[idx] = el;
                  }}
                  src={story.videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload={isInView ? 'auto' : 'metadata'}
                  onLoadedData={(e) => {
                    if (isInView) safePlayMuted(e.currentTarget);
                  }}
                  onCanPlay={(e) => {
                    if (isInView) safePlayMuted(e.currentTarget);
                  }}
                  aria-label={`${story.traveler} at ${story.place}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="px-2 pt-3 pb-1.5 qhd:px-1.5 qhd:pt-2 qhd:pb-0.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif text-base font-bold text-[#073B3A]">
                    {story.traveler}
                  </p>
                  <div className="flex shrink-0 items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[#FC6042] text-[#FC6042]" />
                    ))}
                  </div>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#009890]">{story.place}</p>
              </div>
            </motion.div>
          ))}
          </div>
        )}
      </div>
    </section>
  );
}
