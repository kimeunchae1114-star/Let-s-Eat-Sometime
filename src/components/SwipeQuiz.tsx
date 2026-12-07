import { useState, useEffect, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  type PanInfo,
} from 'motion/react';
import {
  Hand,
  CalendarCheck,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  MessageCircle,
} from 'lucide-react';
import { FRIEND_MESSAGES, type FriendMessage } from '../data/cultureData';

interface QuizAnswer {
  message: FriendMessage;
  chosenInvite: boolean;
  isCorrect: boolean;
}

interface SwipeQuizProps {
  onGoToExpressions: () => void;
  onScoreUpdate?: (completed: number, total: number) => void;
}

export default function SwipeQuiz({
  onGoToExpressions,
  onScoreUpdate,
}: SwipeQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [pendingFeedback, setPendingFeedback] = useState<QuizAnswer | null>(null);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  const dragX = useMotionValue(0);
  const rotate = useTransform(dragX, [-180, 0, 180], [-11, 0, 11]);
  const greetingStampOpacity = useTransform(dragX, [-110, -28, 0], [1, 0.35, 0]);
  const inviteStampOpacity = useTransform(dragX, [0, 28, 110], [0, 0.35, 1]);

  const total = FRIEND_MESSAGES.length;
  const isFinished = answers.length === total && pendingFeedback === null;
  const activeMessage = FRIEND_MESSAGES[currentIdx];

  useEffect(() => {
    onScoreUpdate?.(answers.length, total);
  }, [answers.length, total, onScoreUpdate]);

  const commitChoice = useCallback(
    (chosenInvite: boolean) => {
      if (!activeMessage || pendingFeedback || isAnimatingOut) return;
      setIsAnimatingOut(true);

      const targetX = chosenInvite ? 360 : -360;
      animate(dragX, targetX, {
        duration: 0.2,
        ease: [0.16, 1, 0.3, 1],
        onComplete: () => {
          const result: QuizAnswer = {
            message: activeMessage,
            chosenInvite,
            isCorrect: chosenInvite === activeMessage.isRealInvite,
          };
          setAnswers((prev) => [...prev, result]);
          setPendingFeedback(result);
          dragX.set(0);
          setIsAnimatingOut(false);
        },
      });
    },
    [activeMessage, pendingFeedback, isAnimatingOut, dragX]
  );

  const handleNextMessage = useCallback(() => {
    if (!pendingFeedback) return;
    setPendingFeedback(null);
    if (currentIdx < total - 1) {
      setCurrentIdx((prev) => prev + 1);
    }
  }, [pendingFeedback, currentIdx, total]);

  const handleRestart = () => {
    setCurrentIdx(0);
    setAnswers([]);
    setPendingFeedback(null);
    dragX.set(0);
    setIsAnimatingOut(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFinished) return;
      if (pendingFeedback) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNextMessage();
        }
        return;
      }
      if (e.key === 'ArrowLeft') commitChoice(false);
      if (e.key === 'ArrowRight') commitChoice(true);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFinished, pendingFeedback, commitChoice, handleNextMessage]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x > 85 || info.velocity.x > 340) {
      commitChoice(true);
    } else if (info.offset.x < -85 || info.velocity.x < -340) {
      commitChoice(false);
    } else {
      animate(dragX, 0, { type: 'spring', stiffness: 420, damping: 30 });
    }
  };

  const correctCount = answers.filter((a) => a.isCorrect).length;

  if (isFinished) {
    const verdict =
      correctCount === total
        ? 'Meal-invite decoder pro! You spotted every calendar clue.'
        : correctCount >= 3
        ? 'Nice instincts! You already catch most of the hidden timing clues.'
        : 'Tricky, right? Korean friends say "let\'s eat" with so much warmth that it easily sounds like dinner tonight!';

    return (
      <section aria-label="Quiz results" className="flex flex-col gap-5">
        <div className="rounded-3xl bg-white border border-[#F0D9C5] p-6 sm:p-8 shadow-[0_14px_34px_-18px_rgba(92,48,24,0.2)] flex flex-col gap-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#F5E4D4] pb-4">
            <div>
              <p className="text-xs font-semibold text-[#B3421E]">
                Quiz Complete · 5 Messages Reviewed
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2A1B14] mt-1">
                You got {correctCount} out of {total} right
              </h2>
            </div>
            <span className="font-display text-2xl font-bold text-[#B3421E] tabular-nums">
              {correctCount}/{total}
            </span>
          </div>

          <p className="text-[15px] sm:text-base leading-relaxed text-[#4F392E]">
            {verdict}
          </p>

          <ul className="divide-y divide-[#F5E6D8]" aria-label="Message recap">
            {answers.map((item) => (
              <li key={item.message.id} className="py-3.5 flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#2A1B14]">
                    &ldquo;{item.message.message}&rdquo;
                  </p>
                  <p className="text-xs text-[#6E5346] mt-1">
                    {item.message.sender} ·{' '}
                    {item.message.isRealInvite ? 'Real Invitation' : 'Just a Greeting'}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 pt-0.5 ${
                    item.isCorrect ? 'text-[#1E6B4B]' : 'text-[#8C3B2B]'
                  }`}
                >
                  {item.isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Correct</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Missed</span>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#ECCFB8] bg-white text-sm font-semibold text-[#2A1B14] inline-flex items-center gap-2 transition-colors hover:bg-[#FFF2E6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Play Again</span>
            </button>

            <button
              type="button"
              onClick={onGoToExpressions}
              className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#C2461F] text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors hover:bg-[#A93A17] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1B14]"
            >
              <span>Review 3 English Expressions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Swipe quiz on 5 friend messages" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-medium text-[#6E5346] tabular-nums">
          Message {Math.min(currentIdx + 1, total)} of {total} · Score: {correctCount}/{answers.length}
        </p>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {FRIEND_MESSAGES.map((m, idx) => {
            const answered = answers[idx];
            let barClass = 'bg-[#EED3BE]';
            if (answered) {
              barClass = answered.isCorrect ? 'bg-[#1E6B4B]' : 'bg-[#C2461F]';
            } else if (idx === currentIdx) {
              barClass = 'bg-[#C2461F]';
            }
            return (
              <span
                key={m.id}
                className={`h-2 w-6 rounded-full transition-colors ${barClass}`}
              />
            );
          })}
        </div>
      </div>

      {!pendingFeedback && activeMessage ? (
        <>
          <div className="relative min-h-[340px] sm:min-h-[360px]">
            {/* Background card preview for tactile stack depth */}
            {currentIdx < total - 1 && (
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-3 bottom-0 rounded-3xl bg-[#FFEFE2] border border-[#F1D5BD]"
              />
            )}

            <motion.div
              key={activeMessage.id}
              style={{ x: dragX, rotate }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={handleDragEnd}
              className="relative rounded-3xl bg-white border border-[#F0D9C5] p-5 sm:p-7 shadow-[0_16px_36px_-18px_rgba(92,48,24,0.25)] cursor-grab active:cursor-grabbing select-none min-h-[330px] flex flex-col justify-between gap-5"
            >
              {/* Directional swipe stamps (dual-coded with icon + text) */}
              <motion.div
                style={{ opacity: greetingStampOpacity }}
                className="pointer-events-none absolute top-5 right-5 rounded-xl border-2 border-[#7C3F58] bg-[#FCEFF4] px-3 py-1.5 text-xs font-bold tracking-wide text-[#7C3F58] inline-flex items-center gap-1.5"
              >
                <Hand className="h-4 w-4" aria-hidden="true" />
                <span>JUST A GREETING</span>
              </motion.div>

              <motion.div
                style={{ opacity: inviteStampOpacity }}
                className="pointer-events-none absolute top-5 left-5 rounded-xl border-2 border-[#1E6B4B] bg-[#EBF7F1] px-3 py-1.5 text-xs font-bold tracking-wide text-[#1E6B4B] inline-flex items-center gap-1.5"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>REAL INVITATION</span>
              </motion.div>

              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-full bg-[#FFE2CB] border border-[#F2C7A7] flex items-center justify-center font-display text-lg font-bold text-[#9C3515] shrink-0">
                  {activeMessage.sender.slice(0, 1)}
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-[#2A1B14]">
                    {activeMessage.sender}
                  </p>
                  <p className="text-xs text-[#6E5346] truncate">
                    {activeMessage.relationship} · {activeMessage.sentAt}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-xs leading-relaxed text-[#6E5346]">
                  {activeMessage.context}
                </p>

                <div className="rounded-2xl rounded-tl-sm bg-[#FFF3E7] border border-[#F3D5BD] p-5">
                  <div className="flex items-start gap-2.5">
                    <MessageCircle
                      className="h-5 w-5 text-[#C2461F] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <p className="font-display text-xl sm:text-2xl font-bold leading-snug text-[#2A1B14]">
                      &ldquo;{activeMessage.message}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs font-medium text-[#7A5E50] text-center">
                Swipe left for greeting · Swipe right for real invite
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => commitChoice(false)}
              className="min-h-[52px] px-3 py-3 rounded-2xl border border-[#DFC0CC] bg-[#FCEFF4] text-[#6B2D47] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors hover:bg-[#F9E2EB] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B2D47]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Just a Greeting</span>
            </button>

            <button
              type="button"
              onClick={() => commitChoice(true)}
              className="min-h-[52px] px-3 py-3 rounded-2xl border border-[#B8DEC9] bg-[#EBF7F1] text-[#195C40] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors hover:bg-[#DCF1E6] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#195C40]"
            >
              <span className="truncate">Real Invitation</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </>
      ) : pendingFeedback ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white border border-[#F0D9C5] p-6 sm:p-7 shadow-[0_14px_34px_-18px_rgba(92,48,24,0.22)] flex flex-col gap-5"
        >
          <div className="flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-2 text-sm font-bold ${
                pendingFeedback.isCorrect ? 'text-[#1E6B4B]' : 'text-[#A63A1B]'
              }`}
            >
              {pendingFeedback.isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span>Spot on!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Good catch to learn!</span>
                </>
              )}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold ${
                pendingFeedback.message.isRealInvite
                  ? 'bg-[#EBF7F1] text-[#195C40]'
                  : 'bg-[#FCEFF4] text-[#6B2D47]'
              }`}
            >
              {pendingFeedback.message.isRealInvite ? (
                <>
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Real Invitation</span>
                </>
              ) : (
                <>
                  <Hand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Just a Greeting</span>
                </>
              )}
            </span>
          </div>

          <div className="rounded-2xl bg-[#FFF6EE] border border-[#F4DEC9] p-4">
            <p className="text-xs font-semibold text-[#6E5346]">
              {pendingFeedback.message.sender} said:
            </p>
            <p className="font-display text-lg font-bold text-[#2A1B14] mt-1">
              &ldquo;{pendingFeedback.message.message}&rdquo;
            </p>
            <p className="text-xs font-medium text-[#B3421E] mt-2">
              Key clue: &ldquo;{pendingFeedback.message.cluePhrase}&rdquo;
            </p>
          </div>

          <p className="text-[15px] sm:text-base leading-relaxed text-[#4F392E]">
            {pendingFeedback.message.explanation}
          </p>

          <button
            type="button"
            onClick={handleNextMessage}
            className="min-h-[48px] w-full px-5 py-3 rounded-2xl bg-[#C2461F] text-sm font-semibold text-white inline-flex items-center justify-center gap-2 transition-colors hover:bg-[#A93A17] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1B14]"
          >
            <span>
              {currentIdx < total - 1 ? 'Next Message' : 'See Quiz Results'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      ) : null}
    </section>
  );
}
