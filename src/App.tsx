import { useState } from 'react';
import { BookOpen, Layers, MessageSquareQuote } from 'lucide-react';
import StoryDeck from './components/StoryDeck';
import SwipeQuiz from './components/SwipeQuiz';
import ExpressionsDeck from './components/ExpressionsDeck';
import { STORY_CARDS, FRIEND_MESSAGES, ENGLISH_EXPRESSIONS } from './data/cultureData';

type AppTab = 'story' | 'quiz' | 'expressions';

const SECTION_META: Record<
  AppTab,
  {
    headline: string;
    subtitle: string;
  }
> = {
  story: {
    headline: 'Why Koreans say "Let\'s eat sometime" as a hello',
    subtitle:
      'New on campus in Korea? Swipe through 3 quick story cards to see why a meal invite is often just a warm hug in words.',
  },
  quiz: {
    headline: 'Real invite or friendly greeting? You decide.',
    subtitle:
      'Swipe right if your friend is setting a real plan, or swipe left if they are just keeping things warm and friendly.',
  },
  expressions: {
    headline: '3 easy English replies that always sound natural',
    subtitle:
      'Practice these friendly responses so you know whether to wave warmly, check the vibe, or lock in Friday dinner.',
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('story');
  const [storyIndex, setStoryIndex] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(0);

  const navigateTo = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentMeta = SECTION_META[activeTab];

  return (
    <div className="min-h-screen bg-[#FFF8F1] text-[#2A1B14] flex flex-col">
      {/* Top Bar: 3 clean zones separated by gap-8 */}
      <header className="w-full border-b border-[#F2DEC9] bg-[#FFF8F1]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('story');
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#2A1B14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F] rounded-md"
          >
            Let&rsquo;s Eat Sometime?
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-sm font-semibold"
          >
            <button
              type="button"
              onClick={() => navigateTo('story')}
              className={`min-h-[44px] px-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F] ${
                activeTab === 'story'
                  ? 'border-[#C2461F] text-[#2A1B14]'
                  : 'border-transparent text-[#6E5346] hover:text-[#2A1B14]'
              }`}
            >
              Story Cards
            </button>
            <button
              type="button"
              onClick={() => navigateTo('quiz')}
              className={`min-h-[44px] px-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F] ${
                activeTab === 'quiz'
                  ? 'border-[#C2461F] text-[#2A1B14]'
                  : 'border-transparent text-[#6E5346] hover:text-[#2A1B14]'
              }`}
            >
              Swipe Quiz
            </button>
            <button
              type="button"
              onClick={() => navigateTo('expressions')}
              className={`min-h-[44px] px-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F] ${
                activeTab === 'expressions'
                  ? 'border-[#C2461F] text-[#2A1B14]'
                  : 'border-transparent text-[#6E5346] hover:text-[#2A1B14]'
              }`}
            >
              Expressions
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                navigateTo(activeTab === 'quiz' ? 'expressions' : 'quiz')
              }
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#C2461F] text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#A93A17] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1B14]"
            >
              {activeTab === 'quiz' ? 'See Replies' : 'Start Quiz'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="top"
        className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-28 md:pb-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Guide Column */}
          <aside className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-8">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-[#B3421E]">
                Exchange Student Guide · Korea Campus Culture
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold leading-[1.15] text-[#2A1B14]">
                {currentMeta.headline}
              </h1>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#5E4337] max-w-xl">
                {currentMeta.subtitle}
              </p>
            </div>

            {/* Desktop Step Switcher */}
            <div
              className="hidden lg:flex flex-col gap-2.5 pt-2"
              aria-label="Learning steps"
            >
              <button
                type="button"
                onClick={() => navigateTo('story')}
                className={`w-full text-left rounded-2xl px-4 py-3.5 border transition-colors flex items-center justify-between gap-4 min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F] ${
                  activeTab === 'story'
                    ? 'bg-[#FFEFE2] border-[#EABFA0] text-[#2A1B14]'
                    : 'bg-white border-[#F0DCC9] text-[#5E4337] hover:bg-[#FFF5EC]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <BookOpen
                    className={`h-5 w-5 shrink-0 ${
                      activeTab === 'story' ? 'text-[#C2461F]' : 'text-[#8C6E5F]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#2A1B14]">
                      01. Story Cards
                    </p>
                    <p className="text-xs text-[#6E5346] truncate">
                      Why food talk works like a hello
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#B3421E] tabular-nums shrink-0">
                  {storyIndex + 1}/{STORY_CARDS.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('quiz')}
                className={`w-full text-left rounded-2xl px-4 py-3.5 border transition-colors flex items-center justify-between gap-4 min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F] ${
                  activeTab === 'quiz'
                    ? 'bg-[#FFEFE2] border-[#EABFA0] text-[#2A1B14]'
                    : 'bg-white border-[#F0DCC9] text-[#5E4337] hover:bg-[#FFF5EC]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Layers
                    className={`h-5 w-5 shrink-0 ${
                      activeTab === 'quiz' ? 'text-[#C2461F]' : 'text-[#8C6E5F]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#2A1B14]">
                      02. Swipe Quiz
                    </p>
                    <p className="text-xs text-[#6E5346] truncate">
                      Test 5 messages from Korean friends
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#B3421E] tabular-nums shrink-0">
                  {quizCompleted}/{FRIEND_MESSAGES.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('expressions')}
                className={`w-full text-left rounded-2xl px-4 py-3.5 border transition-colors flex items-center justify-between gap-4 min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2461F] ${
                  activeTab === 'expressions'
                    ? 'bg-[#FFEFE2] border-[#EABFA0] text-[#2A1B14]'
                    : 'bg-white border-[#F0DCC9] text-[#5E4337] hover:bg-[#FFF5EC]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <MessageSquareQuote
                    className={`h-5 w-5 shrink-0 ${
                      activeTab === 'expressions'
                        ? 'text-[#C2461F]'
                        : 'text-[#8C6E5F]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#2A1B14]">
                      03. English Expressions
                    </p>
                    <p className="text-xs text-[#6E5346] truncate">
                      {ENGLISH_EXPRESSIONS.length} natural ways to reply
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#B3421E] tabular-nums shrink-0">
                  {ENGLISH_EXPRESSIONS.length} phrases
                </span>
              </button>
            </div>

            <div className="hidden lg:block border-t border-[#F0DCC9] pt-5">
              <p className="text-xs font-semibold text-[#6E5346]">
                Golden Rule of Thumb
              </p>
              <p className="text-sm leading-relaxed text-[#4F392E] mt-1.5">
                Vague time (&ldquo;sometime&rdquo;, &ldquo;soon&rdquo;) means warm friendliness. A specific day, hour, or meetup spot means it is calendar time.
              </p>
            </div>
          </aside>

          {/* Right Interactive Stage */}
          <div className="lg:col-span-7 w-full">
            {activeTab === 'story' && (
              <StoryDeck
                currentIndex={storyIndex}
                onChangeIndex={setStoryIndex}
                onStartQuiz={() => navigateTo('quiz')}
              />
            )}

            {activeTab === 'quiz' && (
              <SwipeQuiz
                onGoToExpressions={() => navigateTo('expressions')}
                onScoreUpdate={(done) => setQuizCompleted(done)}
              />
            )}

            {activeTab === 'expressions' && (
              <ExpressionsDeck
                onGoToStory={() => {
                  setStoryIndex(0);
                  navigateTo('story');
                }}
                onGoToQuiz={() => navigateTo('quiz')}
              />
            )}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Thumb Navigation Bar (under 15% mobile viewport cap) */}
      <nav
        aria-label="Mobile section navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFBF7]/95 backdrop-blur-md border-t border-[#F0D9C5]"
      >
        <div className="grid grid-cols-3 h-16 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => navigateTo('story')}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C2461F] ${
              activeTab === 'story' ? 'text-[#C2461F]' : 'text-[#6E5346]'
            }`}
          >
            <BookOpen className="h-5 w-5" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
              Story (3)
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('quiz')}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C2461F] ${
              activeTab === 'quiz' ? 'text-[#C2461F]' : 'text-[#6E5346]'
            }`}
          >
            <Layers className="h-5 w-5" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
              Swipe (5)
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('expressions')}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C2461F] ${
              activeTab === 'expressions' ? 'text-[#C2461F]' : 'text-[#6E5346]'
            }`}
          >
            <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
              Replies (3)
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
