import { useState, useMemo } from "react";
import { useGetVocab } from "@workspace/api-client-react";
import { AppLayout } from "@/components/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  ArrowLeft, ChevronLeft, ChevronRight, CheckCircle2,
  RotateCcw, Volume2, Globe, Info, Loader2, BookOpen,
  ThumbsUp, RefreshCw, Shuffle, Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Phase = "setup" | "studying" | "complete";

const LANGUAGE_OPTIONS = [
  { id: "all",     label: "All Languages", description: "Study Spanish and Fang together" },
  { id: "spanish", label: "Spanish Only",  description: "Focus on the official language" },
  { id: "fang",    label: "Fang Only",     description: "Explore the Fang language" },
];

const TAG_GROUPS: { label: string; tags: string[] }[] = [
  { label: "Essentials",  tags: ["essential"] },
  { label: "Food & Drink",tags: ["food", "drinks"] },
  { label: "Social",      tags: ["social", "slang", "expression", "greeting"] },
  { label: "Health",      tags: ["health", "body"] },
  { label: "Travel",      tags: ["transport", "directions"] },
  { label: "Home & Life", tags: ["home", "time"] },
  { label: "Nature",      tags: ["nature", "weather"] },
  { label: "Work",        tags: ["work", "business"] },
  { label: "Colors",      tags: ["colors"] },
  { label: "Verbs",       tags: ["verbs"] },
];

function hasTag(tags: string | null | undefined, tag: string): boolean {
  if (!tags) return false;
  return tags.split(",").map((t) => t.trim().toLowerCase()).includes(tag.toLowerCase());
}

function isFang(tags: string | null | undefined): boolean {
  return hasTag(tags, "fang");
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function VocabStudy() {
  const { data: allVocab, isLoading } = useGetVocab();

  const [phase, setPhase] = useState<Phase>("setup");
  const [language, setLanguage] = useState("all");
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [deck, setDeck] = useState<typeof allVocab>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const [stillLearning, setStillLearning] = useState<Set<number>>(new Set());
  const [reviewingMissed, setReviewingMissed] = useState(false);

  const filteredForSetup = useMemo(() => {
    if (!allVocab) return [];
    return allVocab.filter((v) => {
      const langOk =
        language === "all" ||
        (language === "fang" ? isFang(v.tags) : !isFang(v.tags));
      const tagOk =
        !tagFilter ||
        TAG_GROUPS.find((g) => g.label === tagFilter)?.tags.some((t) => hasTag(v.tags, t));
      return langOk && tagOk;
    });
  }, [allVocab, language, tagFilter]);

  function startStudying(cards: typeof allVocab) {
    setDeck(shuffle(cards ?? []));
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnown(new Set());
    setStillLearning(new Set());
    setReviewingMissed(false);
    setPhase("studying");
  }

  function handleKnow() {
    const item = deck![currentIndex];
    setKnown((prev) => new Set(prev).add(item.id));
    advance();
  }

  function handleStillLearning() {
    const item = deck![currentIndex];
    setStillLearning((prev) => new Set(prev).add(item.id));
    advance();
  }

  function advance() {
    if (currentIndex < (deck?.length ?? 0) - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex((c) => c + 1), 150);
    } else {
      setPhase("complete");
    }
  }

  function reviewMissed() {
    const missed = allVocab?.filter((v) => stillLearning.has(v.id)) ?? [];
    setDeck(shuffle(missed));
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnown(new Set());
    setStillLearning(new Set());
    setReviewingMissed(true);
    setPhase("studying");
  }

  function restartFull() {
    startStudying(filteredForSetup);
  }

  // ── LOADING ──────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary/40" />
        </div>
      </AppLayout>
    );
  }

  // ── SETUP SCREEN ─────────────────────────────────────────────────────────
  if (phase === "setup") {
    return (
      <AppLayout>
        <div className="p-6 md:p-10 max-w-3xl mx-auto animate-in fade-in duration-500 space-y-10">
          <div>
            <Link href="/vocab" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" /> Back to Dictionary
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-4 text-sm font-bold tracking-wide uppercase">
              <BookOpen className="w-4 h-4" /> Study Mode
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-3">Build Your Vocabulary</h1>
            <p className="text-muted-foreground text-lg">
              Flip through flashcards and mark what you know. We'll focus on what needs more practice.
            </p>
          </div>

          {/* Language */}
          <section className="space-y-3">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Language</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setLanguage(opt.id)}
                  className={cn(
                    "p-4 rounded-2xl border-2 text-left transition-all",
                    language === opt.id
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border/60 bg-card hover:border-primary/40"
                  )}
                >
                  <div className="font-bold mb-1">{opt.label}</div>
                  <div className="text-sm text-muted-foreground">{opt.description}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Tag filter */}
          <section className="space-y-3">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Filter className="w-4 h-4" /> Category <span className="text-xs normal-case font-normal">(optional)</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setTagFilter(null)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                  !tagFilter
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border/60 text-muted-foreground hover:border-primary/40"
                )}
              >
                All Categories
              </button>
              {TAG_GROUPS.map((g) => (
                <button
                  key={g.label}
                  onClick={() => setTagFilter(tagFilter === g.label ? null : g.label)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                    tagFilter === g.label
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border/60 text-muted-foreground hover:border-primary/40"
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </section>

          {/* Start */}
          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button
              size="lg"
              disabled={filteredForSetup.length === 0}
              onClick={() => startStudying(filteredForSetup)}
              className="h-14 px-10 rounded-full text-lg font-bold shadow-lg shadow-primary/20 gap-2"
            >
              <Shuffle className="w-5 h-5" />
              Start — {filteredForSetup.length} cards
            </Button>
            <p className="text-sm text-muted-foreground">Cards are shuffled randomly each session.</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  // ── COMPLETE SCREEN ───────────────────────────────────────────────────────
  if (phase === "complete") {
    const knownCount = known.size;
    const missedCount = stillLearning.size;
    const total = deck?.length ?? 0;
    const pct = Math.round((knownCount / total) * 100);

    return (
      <AppLayout>
        <div className="p-6 md:p-10 max-w-2xl mx-auto min-h-[80vh] flex flex-col items-center justify-center text-center animate-in zoom-in duration-500 space-y-8">
          <div className={cn(
            "w-28 h-28 rounded-full flex items-center justify-center text-5xl",
            pct >= 80 ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
          )}>
            {pct >= 80 ? "🎉" : "💪"}
          </div>

          <div>
            <h1 className="text-4xl font-serif font-bold mb-3">
              {reviewingMissed ? "Review Complete!" : pct >= 80 ? "¡Excelente!" : "Good effort!"}
            </h1>
            <p className="text-muted-foreground text-lg">
              You knew <strong className="text-foreground">{knownCount}</strong> of <strong className="text-foreground">{total}</strong> cards ({pct}%).
            </p>
          </div>

          {/* Score bar */}
          <div className="w-full max-w-sm">
            <div className="flex justify-between text-sm font-medium mb-2">
              <span className="text-primary">Known: {knownCount}</span>
              <span className="text-accent">Still learning: {missedCount}</span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {missedCount > 0 && (
              <Button size="lg" onClick={reviewMissed} className="gap-2 h-12 rounded-full font-bold">
                <RefreshCw className="w-5 h-5" /> Review {missedCount} missed
              </Button>
            )}
            <Button size="lg" variant="outline" onClick={restartFull} className="gap-2 h-12 rounded-full">
              <Shuffle className="w-5 h-5" /> Shuffle full deck
            </Button>
            <Button size="lg" variant="ghost" asChild className="gap-2 h-12 rounded-full">
              <Link href="/vocab"><ArrowLeft className="w-5 h-5" /> Dictionary</Link>
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  // ── STUDY SCREEN ──────────────────────────────────────────────────────────
  const currentItem = deck?.[currentIndex];
  const isItemFang = isFang(currentItem?.tags);
  const progress = currentIndex / (deck?.length ?? 1);

  return (
    <AppLayout>
      <div className="p-4 md:p-10 max-w-5xl mx-auto flex flex-col min-h-[100dvh] md:min-h-[80vh]">

        {/* Top nav */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setPhase("setup")}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium transition-colors px-2 py-1 -ml-2 rounded-lg hover:bg-muted"
          >
            <ArrowLeft className="w-5 h-5" /> Change filters
          </button>
          <div className="flex items-center gap-4 text-sm font-bold text-muted-foreground">
            <span className="text-primary">{known.size} ✓</span>
            <span>{currentIndex + 1} / {deck?.length}</span>
            <span className="text-accent">{stillLearning.size} ↺</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-muted rounded-full h-2 mb-8 overflow-hidden">
          <div
            className="bg-primary h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        {/* Flashcard */}
        {currentItem && (
          <div className="flex-1 flex flex-col items-center justify-center mb-6">
            <div
              className={cn(
                "relative w-full max-w-2xl aspect-[4/3] md:aspect-[3/2] cursor-pointer transition-all duration-500 preserve-3d perspective-[1000px]",
                isFlipped ? "rotate-y-180" : ""
              )}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {/* Front */}
              <Card className="absolute inset-0 backface-hidden bg-card border-2 shadow-lg flex flex-col items-center justify-center p-8 text-center hover:border-primary/50 transition-colors">
                <div className="absolute top-6 left-6 flex items-center gap-2 text-sm font-bold text-muted-foreground uppercase tracking-widest">
                  {isItemFang ? (
                    <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs">Fang</span>
                  ) : (
                    "Spanish"
                  )}
                </div>
                <div className="absolute top-6 right-6 text-muted-foreground opacity-40">
                  <ChevronRight className="w-5 h-5" />
                </div>

                <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-4">
                  {currentItem.spanish}
                </h2>
                <div className="flex items-center gap-2 text-primary font-mono bg-primary/5 px-4 py-2 rounded-xl text-sm">
                  <Volume2 className="w-4 h-4 shrink-0" />
                  {currentItem.pronunciation}
                </div>

                <div className="absolute bottom-6 text-sm text-muted-foreground font-medium animate-pulse">
                  Tap to reveal
                </div>
              </Card>

              {/* Back */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 bg-primary text-primary-foreground border-none shadow-xl flex flex-col p-6 md:p-10 overflow-y-auto">
                <div className="flex items-baseline justify-between mb-4">
                  <div className="text-sm font-bold text-primary-foreground/60 uppercase tracking-widest">English</div>
                  <div className="font-serif font-bold text-primary-foreground/50 text-lg">{currentItem.spanish}</div>
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">{currentItem.english}</h2>

                <div className="space-y-4 flex-1">
                  {currentItem.exampleSentence && (
                    <div>
                      <h4 className="text-xs font-bold text-primary-foreground/60 mb-1 uppercase tracking-wide">Example</h4>
                      <p className="text-base md:text-lg font-medium mb-1">"{currentItem.exampleSentence}"</p>
                      <p className="text-primary-foreground/70 italic text-sm">"{currentItem.exampleTranslation}"</p>
                    </div>
                  )}
                  {currentItem.eqContext && (
                    <div className="bg-black/10 rounded-xl p-4 border border-white/10">
                      <h4 className="flex items-center gap-2 text-xs font-bold text-secondary mb-2 uppercase tracking-wide">
                        <Info className="w-3.5 h-3.5" /> EQ Context
                      </h4>
                      <p className="text-sm text-primary-foreground/90">{currentItem.eqContext}</p>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* Action buttons — only show after flip */}
            <div className={cn(
              "flex gap-4 w-full max-w-2xl mt-6 transition-all duration-300",
              isFlipped ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}>
              <Button
                variant="outline"
                size="lg"
                onClick={handleStillLearning}
                className="flex-1 h-14 rounded-2xl border-2 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent font-bold gap-2"
              >
                <RotateCcw className="w-5 h-5" /> Still learning
              </Button>
              <Button
                size="lg"
                onClick={handleKnow}
                className="flex-1 h-14 rounded-2xl font-bold gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg"
              >
                <ThumbsUp className="w-5 h-5" /> Know it!
              </Button>
            </div>

            {/* Skip before flip */}
            {!isFlipped && (
              <div className="flex items-center gap-4 w-full max-w-2xl mt-6">
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={currentIndex === 0}
                  onClick={() => { setIsFlipped(false); setTimeout(() => setCurrentIndex(c => c - 1), 100); }}
                  className="rounded-full w-12 h-12 p-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <div className="flex-1 text-center text-sm text-muted-foreground">Tap the card to reveal the answer</div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { setIsFlipped(false); setTimeout(() => { if (currentIndex < (deck?.length ?? 0) - 1) setCurrentIndex(c => c + 1); else setPhase("complete"); }, 100); }}
                  className="rounded-full w-12 h-12 p-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
