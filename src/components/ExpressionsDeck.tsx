import { useState } from 'react';
import {
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { ENGLISH_EXPRESSIONS } from '../data/cultureData';

interface ExpressionsDeckProps {
  onGoToStory: () => void;
  onGoToQuiz: () => void;
}

export default function ExpressionsDeck({
  onGoToStory,
  onGoToQuiz,
}: ExpressionsDeckProps) {
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({ 1: true });
  const [learnedIds, setLearnedIds] = useState<Record<number, boolean>>({});
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const learnedCount = Object.values(learnedIds).filter(Boolean).length;

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleLearned = (id: number) => {
    setLearnedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = async (id: number, phrase: string) => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1600);
    } catch {
      // Clipboard may be restricted in some environments; fail silently without disrupting UX
    }
  };

  return (
    <section aria-label="3 English expressions to review" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-medium text-[#6E5346] tabular-nums">
          {learnedCount} of {ENGLISH_EXPRESSIONS.length} expressions practiced
        </p>
        <p className="text-xs font-medium text-[#B3421E]">
          Tap any card to preview a chat
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {ENGLISH_EXPRESSIONS.map((item, idx) => {
          const isExpanded = Boolean(expandedIds[item.id]);
          const isLearned = Boolean(learnedIds[item.id]);
          const isCopied = copiedId === item.id;

          return (
            <article
              key={item.id}
              className={`rounded-3xl border transition-colors p-5 sm:p-6 ${
                isLearned
                  ? 'bg-[#F8FCF9] border-[#BFE2CD]'
                  : 'bg-white border-[#F0D9C5] shadow-[0_12px_28px_-18px_rgba(92,48,24,0.2)]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold text-[#B3421E] tabular-nums">
                  0{idx + 1}. {item.situation} · {item.vibe}
                </p>
              </div>

              <h3 className="font-display text-xl sm:text-[22px] font-bold leading-snug text-[#2A1B14] mt-2.5">
                &ldquo;{item.phrase}&rdquo;
              </h3>

              <div className="flex flex-wrap items-center gap-2.5 mt-4">
                <button
                  type="button"
                  onClick={() => toggleExpand(item.id)}
                  aria-expanded={isExpanded}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFF3E7] border border-[#F3D5BD] text-xs font-semibold text-[#2A1B14] inline-flex items-center gap-1.5 transition-colors hover:bg-[#FFE8D4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F]"
                >
                  <span>{isExpanded ? 'Hide Chat Example' : 'See Chat Example'}</span>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.phrase)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#ECCFB8] bg-white text-xs font-semibold text-[#4F392E] inline-flex items-center gap-1.5 transition-colors hover:bg-[#FFF6EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F]"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-4 w-4 text-[#1E6B4B]" aria-hidden="true" />
                      <span className="text-[#1E6B4B]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleLearned(item.id)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B4B] ${
                    isLearned
                      ? 'bg-[#1E6B4B] text-white'
                      : 'border border-[#D5E9DD] bg-[#EBF7F1] text-[#195C40] hover:bg-[#DCF1E6]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{isLearned ? 'Got It' : 'Mark Practiced'}</span>
                </button>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-[#F4E3D3] flex flex-col gap-3.5">
                  <p className="text-sm leading-relaxed text-[#4F392E]">
                    {item.whyItWorks}
                  </p>

                  <div className="rounded-2xl bg-[#FFF8F2] border border-[#F3DFCD] p-4 flex flex-col gap-2.5 text-sm">
                    <div className="flex flex-col items-start">
                      <span className="text-[11px] font-semibold text-[#6E5346] mb-1">
                        Korean friend
                      </span>
                      <p className="rounded-2xl rounded-tl-sm bg-white border border-[#EFE0D2] px-3.5 py-2 text-[#2A1B14]">
                        {item.replyPreview.friendLine}
                      </p>
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="text-[11px] font-semibold text-[#B3421E] mb-1">
                        You
                      </span>
                      <p className="rounded-2xl rounded-tr-sm bg-[#FFE6D2] px-3.5 py-2 font-medium text-[#2A1B14] text-right">
                        {item.replyPreview.yourLine}
                      </p>
                    </div>

                    <div className="flex flex-col items-start">
                      <span className="text-[11px] font-semibold text-[#6E5346] mb-1">
                        Korean friend
                      </span>
                      <p className="rounded-2xl rounded-tl-sm bg-white border border-[#EFE0D2] px-3.5 py-2 text-[#2A1B14]">
                        {item.replyPreview.friendFollowUp}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {learnedCount === ENGLISH_EXPRESSIONS.length && (
        <div className="rounded-3xl bg-[#FFEFE2] border border-[#F0CEB3] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold text-[#2A1B14]">
              You are ready for campus small talk!
            </p>
            <p className="text-sm text-[#4F392E] mt-1">
              Next time a friend says &ldquo;Let&rsquo;s eat sometime,&rdquo; you will know exactly how to smile, read the clues, and reply.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onGoToStory}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#ECCFB8] text-xs font-semibold text-[#2A1B14] inline-flex items-center gap-1.5 hover:bg-[#FFF8F1] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Reread Story</span>
            </button>
            <button
              type="button"
              onClick={onGoToQuiz}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#C2461F] text-xs font-semibold text-white inline-flex items-center gap-1.5 hover:bg-[#A93A17] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Retry Quiz</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
