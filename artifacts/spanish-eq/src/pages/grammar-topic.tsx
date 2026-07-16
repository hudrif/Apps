import { useState } from "react";
import { Link } from "wouter";
import { AppLayout } from "@/components/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { grammarTopics, type Level } from "@/data/grammar";
import {
  ArrowLeft, CheckCircle2, XCircle, ChevronRight,
  GraduationCap, RotateCcw, BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

const levelColor: Record<Level, string> = {
  Beginner:     "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Intermediate: "bg-accent/15 text-accent",
  Advanced:     "bg-destructive/15 text-destructive",
};

type QuizState = "idle" | "answered" | "complete";

export default function GrammarTopicPage({ params }: { params: { id: string } }) {
  const topic = grammarTopics.find((t) => t.id === params.id);

  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQ, setCurrentQ]       = useState(0);
  const [selected, setSelected]       = useState<string | null>(null);
  const [quizState, setQuizState]     = useState<QuizState>("idle");
  const [score, setScore]             = useState(0);

  if (!topic) {
    return (
      <AppLayout>
        <div className="p-10 text-center">
          <h1 className="text-2xl font-bold mb-4">Topic not found</h1>
          <Link href="/grammar" className="text-primary underline">Back to Grammar</Link>
        </div>
      </AppLayout>
    );
  }

  const exercise = topic.exercises[currentQ];
  const isCorrect = selected === exercise?.answer;

  function handleSelect(option: string) {
    if (quizState === "answered") return;
    setSelected(option);
    setQuizState("answered");
    if (option === exercise.answer) setScore((s) => s + 1);
  }

  function handleNext() {
    if (currentQ < topic.exercises.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setQuizState("idle");
    } else {
      setQuizState("complete");
    }
  }

  function restartQuiz() {
    setCurrentQ(0);
    setSelected(null);
    setQuizState("idle");
    setScore(0);
  }

  const pct = Math.round((score / topic.exercises.length) * 100);

  return (
    <AppLayout>
      <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">

        {/* Header */}
        <div>
          <Link href="/grammar" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Grammar Guide
          </Link>
          <div className="flex items-start gap-4">
            <div className="text-4xl shrink-0">{topic.emoji}</div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h1 className="text-2xl md:text-4xl font-serif font-bold">{topic.title}</h1>
                <Badge className={cn("text-xs font-bold border-0", levelColor[topic.level])}>
                  {topic.level}
                </Badge>
              </div>
              <p className="text-muted-foreground">{topic.description}</p>
            </div>
          </div>
        </div>

        {/* Explanation sections */}
        <div className="space-y-8">
          {topic.sections.map((section, i) => (
            <section key={i} className="space-y-4">
              <h2 className="text-xl font-serif font-bold text-foreground border-b border-border/50 pb-2">
                {section.heading}
              </h2>
              <p className="text-foreground/80 leading-relaxed">{section.body}</p>

              {/* Table */}
              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-border/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/50">
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3 text-left font-bold text-foreground/70 uppercase tracking-wide text-xs">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, ri) => (
                        <tr key={ri} className="border-t border-border/30 hover:bg-muted/20 transition-colors">
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-4 py-3 font-mono text-foreground">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Examples */}
              {section.examples && section.examples.length > 0 && (
                <div className="space-y-2">
                  {section.examples.map((ex, ei) => (
                    <div key={ei} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 bg-primary/5 rounded-xl px-4 py-3">
                      <span className="font-serif font-bold text-primary text-lg shrink-0">{ex.spanish}</span>
                      <span className="text-muted-foreground text-sm">— {ex.english}</span>
                      {ex.note && (
                        <span className="text-xs text-accent font-medium ml-auto shrink-0">({ex.note})</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Quiz */}
        <section className="space-y-6 pt-4 border-t-2 border-border/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-serif font-bold">Practice Quiz</h2>
            </div>
            {quizStarted && quizState !== "complete" && (
              <span className="text-sm font-bold text-muted-foreground">
                {currentQ + 1} / {topic.exercises.length}
              </span>
            )}
          </div>

          {!quizStarted ? (
            <Card className="p-8 bg-card border-border/50 text-center">
              <BookOpen className="w-10 h-10 text-primary/40 mx-auto mb-4" />
              <h3 className="font-serif font-bold text-xl mb-2">Ready to test yourself?</h3>
              <p className="text-muted-foreground mb-6">
                {topic.exercises.length} questions based on what you just learned.
              </p>
              <Button
                size="lg"
                onClick={() => setQuizStarted(true)}
                className="rounded-full px-8 font-bold gap-2"
              >
                Start Quiz <ChevronRight className="w-4 h-4" />
              </Button>
            </Card>
          ) : quizState === "complete" ? (
            <Card className="p-8 bg-card border-border/50 text-center space-y-4">
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto",
                pct >= 80 ? "bg-emerald-500/20" : "bg-accent/20"
              )}>
                {pct >= 80 ? "🎉" : "💪"}
              </div>
              <div>
                <h3 className="font-serif font-bold text-2xl mb-1">
                  {pct >= 80 ? "¡Muy bien!" : "Keep practicing!"}
                </h3>
                <p className="text-muted-foreground">
                  You got <strong className="text-foreground">{score}</strong> of <strong className="text-foreground">{topic.exercises.length}</strong> correct ({pct}%).
                </p>
              </div>
              <div className="w-full max-w-xs mx-auto h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={cn("h-full rounded-full", pct >= 80 ? "bg-emerald-500" : "bg-accent")}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <Button onClick={restartQuiz} variant="outline" className="gap-2 rounded-full">
                  <RotateCcw className="w-4 h-4" /> Try again
                </Button>
                <Button asChild className="gap-2 rounded-full">
                  <Link href="/grammar"><ArrowLeft className="w-4 h-4" /> More topics</Link>
                </Button>
              </div>
            </Card>
          ) : (
            <div className="space-y-4">
              {/* Progress bar */}
              <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-500"
                  style={{ width: `${(currentQ / topic.exercises.length) * 100}%` }}
                />
              </div>

              <Card className="p-6 md:p-8 bg-card border-border/50 space-y-6">
                <p className="text-lg md:text-xl font-semibold text-foreground leading-relaxed">
                  {exercise.question}
                </p>

                <div className="grid grid-cols-1 gap-3">
                  {exercise.options.map((opt) => {
                    const isSelected = selected === opt;
                    const isRight = opt === exercise.answer;
                    const revealed = quizState === "answered";

                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelect(opt)}
                        disabled={revealed}
                        className={cn(
                          "w-full text-left px-5 py-4 rounded-xl border-2 font-medium transition-all text-sm md:text-base",
                          !revealed && "hover:border-primary/50 hover:bg-primary/5 border-border/60 bg-card",
                          revealed && isRight && "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
                          revealed && isSelected && !isRight && "border-destructive bg-destructive/10 text-destructive",
                          revealed && !isSelected && !isRight && "border-border/40 opacity-50",
                        )}
                      >
                        <div className="flex items-center gap-3">
                          {revealed && isRight && <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />}
                          {revealed && isSelected && !isRight && <XCircle className="w-5 h-5 shrink-0 text-destructive" />}
                          {(!revealed || (!isRight && !isSelected)) && (
                            <div className="w-5 h-5 shrink-0" />
                          )}
                          {opt}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {quizState === "answered" && (
                  <div className={cn(
                    "rounded-xl p-4 text-sm border",
                    isCorrect
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300"
                      : "bg-destructive/10 border-destructive/30 text-destructive"
                  )}>
                    <p className="font-bold mb-1">{isCorrect ? "✓ Correct!" : "✗ Not quite."}</p>
                    <p className="opacity-90">{exercise.explanation}</p>
                  </div>
                )}

                {quizState === "answered" && (
                  <Button
                    onClick={handleNext}
                    className="w-full h-12 rounded-xl font-bold gap-2"
                  >
                    {currentQ < topic.exercises.length - 1 ? (
                      <>Next question <ChevronRight className="w-4 h-4" /></>
                    ) : (
                      <>See results <CheckCircle2 className="w-4 h-4" /></>
                    )}
                  </Button>
                )}
              </Card>
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
