import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, UtensilsCrossed } from 'lucide-react';
import { STORY_CARDS } from '../data/cultureData';

interface StoryDeckProps {
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onStartQuiz: () => void;
}

export default function StoryDeck({
  currentIndex,
  onChangeIndex,
  onStartQuiz,
}: StoryDeckProps) {
  const [direction, setDirection] = useState<number>(1);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const total = STORY_CARDS.length;
  const card = STORY_CARDS[currentIndex];

  const goNext = useCallback(() => {
    if (currentIndex < total - 1) {
      setDirection(1);
      onChangeIndex(currentIndex + 1);
    }
  }, [currentIndex, total, onChangeIndex]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      onChangeIndex(currentIndex - 1);
    }
  }, [currentIndex, onChangeIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const handleSelectDot = (idx: number) => {
    setDirection(idx >= currentIndex ? 1 : -1);
    onChangeIndex(idx);
  };

  return (
    <section aria-label="Cultural story cards" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-medium text-[#6E5346] tabular-nums">
          Swipe or tap through {total} quick cards
        </p>
        <div className="flex items-center gap-2" role="tablist" aria-label="Story card progress">
          {STORY_CARDS.map((item, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to story card ${idx + 1}`}
                onClick={() => handleSelectDot(idx)}
                className="min-h-[44px] min-w-[32px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F] rounded-lg"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-200 ${
                    active ? 'w-7 bg-[#C2461F]' : 'w-2 bg-[#E8CBB4] hover:bg-[#D9A785]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-white border border-[#F0D9C5] shadow-[0_14px_34px_-18px_rgba(92,48,24,0.22)]">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.article
            key={card.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -48 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={handleDragEnd}
            className="cursor-grab active:cursor-grabbing select-none"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFEFE2]">
              {!brokenImages[card.id] ? (
                <img
                  src={card.imageUrl}
                  alt={card.imageAlt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [card.id]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FFE7D4] via-[#FFF3E8] to-[#FFD8BD] p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-[#C2461F]">
                    <UtensilsCrossed className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-semibold text-[#2A1B14]">
                    {card.fallbackLabel}
                  </p>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-7 flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-wide text-[#B3421E] tabular-nums">
                {card.kicker}
              </p>

              <h2 className="font-display text-2xl sm:text-[26px] font-bold leading-snug text-[#2A1B14]">
                {card.title}
              </h2>

              <p className="text-[15px] sm:text-base leading-relaxed text-[#4F392E]">
                {card.body}
              </p>

              <div className="rounded-2xl bg-[#FFF4EA] border border-[#F4D8C2] px-4 py-3.5">
                <p className="text-sm font-medium leading-relaxed text-[#2A1B14]">
                  <span className="font-semibold text-[#B3421E]">Quick takeaway: </span>
                  {card.takeaway}
                </p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#ECCFB8] bg-white text-sm font-semibold text-[#2A1B14] inline-flex items-center gap-2 transition-colors hover:bg-[#FFF2E6] disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        {currentIndex < total - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#C2461F] text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors hover:bg-[#A93A17] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1B14]"
          >
            <span>Next Card</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onStartQuiz}
            className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#C2461F] text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors hover:bg-[#A93A17] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1B14]"
          >
            <span>Try the 5-Message Quiz</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
