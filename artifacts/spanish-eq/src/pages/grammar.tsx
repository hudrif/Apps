import { Link } from "wouter";
import { AppLayout } from "@/components/AppLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { grammarTopics, type Level } from "@/data/grammar";
import { ChevronRight, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const levelColor: Record<Level, string> = {
  Beginner:     "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Intermediate: "bg-accent/15 text-accent",
  Advanced:     "bg-destructive/15 text-destructive",
};

export default function GrammarBrowser() {
  const beginner     = grammarTopics.filter((t) => t.level === "Beginner");
  const intermediate = grammarTopics.filter((t) => t.level === "Intermediate");
  const advanced     = grammarTopics.filter((t) => t.level === "Advanced");

  const groups = [
    { label: "Beginner",     topics: beginner },
    { label: "Intermediate", topics: intermediate },
    { label: "Advanced",     topics: advanced },
  ].filter((g) => g.topics.length > 0);

  return (
    <AppLayout>
      <div className="p-6 md:p-10 space-y-10 animate-in fade-in duration-500">

        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-4 text-sm font-bold tracking-wide uppercase">
            <GraduationCap className="w-4 h-4" /> Grammar
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Grammar Guide
          </h1>
          <p className="text-muted-foreground text-lg">
            Learn the rules behind the language — each topic comes with explanations, examples from Equatorial Guinea, and a short quiz to test yourself.
          </p>
        </header>

        {groups.map((group) => (
          <section key={group.label} className="space-y-4">
            <h2 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">
              {group.label}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.topics.map((topic) => (
                <Link key={topic.id} href={`/grammar/${topic.id}`}>
                  <Card className="p-5 flex items-start gap-4 bg-card hover:shadow-md hover:border-primary/40 transition-all cursor-pointer group border-border/50">
                    <div className="text-3xl shrink-0 mt-0.5">{topic.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-serif font-bold text-lg text-foreground">{topic.title}</h3>
                        <Badge className={cn("text-xs font-bold border-0", levelColor[topic.level])}>
                          {topic.level}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{topic.subtitle}</p>
                      <p className="text-sm text-foreground/70 line-clamp-2">{topic.description}</p>
                      <div className="mt-3 text-xs font-bold text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {topic.exercises.length} exercises <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0 mt-1 group-hover:text-primary transition-colors" />
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </AppLayout>
  );
}
