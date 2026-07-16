import { AppLayout } from "@/components/AppLayout";
import { useGetStats, useGetPhraseOfTheDay, useGetFeaturedLessons, useGetProgress } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Book, Flame, GraduationCap, ArrowRight, PlayCircle, Loader2, Sparkles, Trophy, Library } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: stats, isLoading: isLoadingStats } = useGetStats();
  const { data: phrase, isLoading: isLoadingPhrase } = useGetPhraseOfTheDay();
  const { data: featuredLessons, isLoading: isLoadingFeatured } = useGetFeaturedLessons();
  const { data: progress, isLoading: isLoadingProgress } = useGetProgress();

  const isLoading = isLoadingStats || isLoadingPhrase || isLoadingFeatured || isLoadingProgress;

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex h-full min-h-[50vh] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary/40" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6 md:p-10 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-2">
              ¡Hola, explorador!
            </h1>
            <p className="text-muted-foreground text-lg">
              Ready to discover the Spanish of Equatorial Guinea today?
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Card className="flex items-center gap-3 px-4 py-2 border-secondary/20 bg-secondary/5">
              <div className="p-2 bg-secondary/20 rounded-full text-secondary">
                <Flame className="w-5 h-5 fill-secondary/50" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Streak</p>
                <p className="font-bold text-lg leading-none">{stats?.streakDays || 0} Days</p>
              </div>
            </Card>
          </div>
        </header>

        {/* Top Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Phrase of the day - Hero Card */}
          <Card className="lg:col-span-2 relative overflow-hidden bg-primary text-primary-foreground border-none p-6 md:p-8 flex flex-col justify-between group">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-700">
              <Sparkles className="w-48 h-48" />
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md mb-6 text-sm font-medium">
                <Flame className="w-4 h-4 text-secondary" />
                Phrase of the Day
              </div>

              {phrase ? (
                <div className="space-y-4 max-w-xl">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                    {phrase.spanish}
                  </h2>
                  <p className="text-primary-foreground/80 font-mono text-sm tracking-wide">
                    [{phrase.pronunciation}]
                  </p>
                  <p className="text-xl md:text-2xl text-primary-foreground/90 font-medium">
                    {phrase.english}
                  </p>
                  
                  {phrase.eqContext && (
                    <div className="mt-6 p-4 rounded-xl bg-black/10 backdrop-blur-sm border border-white/10 text-sm">
                      <strong className="block mb-1 text-secondary">Cultural Note:</strong>
                      {phrase.eqContext}
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-10 text-center">
                  <p className="text-lg opacity-80">Check back tomorrow for a new phrase!</p>
                </div>
              )}
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
              <span className="text-sm font-medium text-white/80">Expand your vocabulary</span>
              <Link href="/vocab" className="inline-flex items-center gap-2 text-sm font-bold hover:text-secondary transition-colors">
                View Dictionary <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Card>

          {/* Quick Stats */}
          <div className="flex flex-col gap-4">
            <Card className="flex-1 p-6 border-accent/20 bg-accent/5 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-1/4 translate-y-1/4">
                <Book className="w-32 h-32" />
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-accent/20 rounded-xl text-accent">
                  <Library className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg">Vocabulary</h3>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-bold font-serif text-foreground">{stats?.vocabLearned || 0}</p>
                <p className="text-sm text-muted-foreground">words & phrases learned</p>
              </div>
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: `${Math.min(100, ((stats?.vocabLearned || 0) / (stats?.totalVocab || 1)) * 100)}%` }}></div>
                </div>
              </div>
            </Card>

            <Card className="flex-1 p-6 border-primary/20 bg-primary/5 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-1/4 translate-y-1/4">
                <GraduationCap className="w-32 h-32" />
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/20 rounded-xl text-primary">
                  <Trophy className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg">Lessons</h3>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-bold font-serif text-foreground">{stats?.lessonsCompleted || 0}</p>
                <p className="text-sm text-muted-foreground">lessons completed</p>
              </div>
              <Link href="/lessons" className="mt-4 pt-4 border-t border-border/50 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors">
                Continue Learning <ArrowRight className="w-4 h-4" />
              </Link>
            </Card>
          </div>
        </div>

        {/* Featured Lessons */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground">Featured Discoveries</h2>
              <p className="text-muted-foreground">Hand-picked lessons to immerse you in the culture.</p>
            </div>
            <Link href="/lessons">
              <Button variant="outline" className="hidden sm:flex gap-2">
                Browse All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featuredLessons?.slice(0, 3).map((lesson, idx) => (
              <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
                <Card className="group h-full flex flex-col overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 cursor-pointer">
                  <div className="h-40 bg-muted relative overflow-hidden flex items-center justify-center text-6xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-50 group-hover:opacity-100 transition-opacity"></div>
                    {lesson.imageEmoji || "🌍"}
                    
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full border shadow-sm">
                      {lesson.difficulty}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{lesson.category}</div>
                    <h3 className="font-serif font-bold text-xl mb-2 group-hover:text-primary transition-colors">{lesson.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-6 flex-1">{lesson.description}</p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-border/50 mt-auto">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                        <BookOpen className="w-4 h-4" />
                        {lesson.vocabCount} words
                      </div>
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <PlayCircle className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
            
            {(!featuredLessons || featuredLessons.length === 0) && (
              <div className="col-span-full py-12 text-center text-muted-foreground border-2 border-dashed rounded-xl">
                No featured lessons available at the moment.
              </div>
            )}
          </div>
          
          <Button variant="outline" className="w-full sm:hidden gap-2 mt-4">
            <Link href="/lessons" className="w-full flex items-center justify-center gap-2">
              Browse All Lessons <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </section>

      </div>
    </AppLayout>
  );
}

// Ensure BookOpen is imported
import { BookOpen } from "lucide-react";
