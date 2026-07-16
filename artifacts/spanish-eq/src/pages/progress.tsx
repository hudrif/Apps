import { useGetStats, useGetProgress, useGetLessons } from "@workspace/api-client-react";
import { AppLayout } from "@/components/AppLayout";
import { Card } from "@/components/ui/card";
import { BookOpen, Flame, GraduationCap, Library, Trophy, Loader2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function ProgressPage() {
  const { data: stats, isLoading: isLoadingStats } = useGetStats();
  const { data: progressList, isLoading: isLoadingProgress } = useGetProgress();
  const { data: lessons, isLoading: isLoadingLessons } = useGetLessons();

  const isLoading = isLoadingStats || isLoadingProgress || isLoadingLessons;

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary/40" />
        </div>
      </AppLayout>
    );
  }

  const completedLessonIds = new Set(progressList?.map(p => p.lessonId) || []);
  const completedLessonsData = lessons?.filter(l => completedLessonIds.has(l.id)) || [];

  return (
    <AppLayout>
      <div className="p-6 md:p-10 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary mb-4 text-sm font-bold tracking-wide uppercase">
            <Trophy className="w-4 h-4" /> Achievements
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Your Progress
          </h1>
          <p className="text-muted-foreground text-lg">
            Track your journey through the language and culture of Equatorial Guinea.
          </p>
        </header>

        {/* High Level Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-6 border-l-4 border-l-secondary bg-card/50">
            <Flame className="w-8 h-8 text-secondary mb-4" />
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Current Streak</p>
            <p className="text-3xl font-serif font-bold">{stats?.streakDays || 0} Days</p>
          </Card>
          
          <Card className="p-6 border-l-4 border-l-primary bg-card/50">
            <GraduationCap className="w-8 h-8 text-primary mb-4" />
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Lessons Done</p>
            <p className="text-3xl font-serif font-bold">{stats?.lessonsCompleted || 0} <span className="text-lg text-muted-foreground">/ {stats?.totalLessons || 0}</span></p>
          </Card>

          <Card className="p-6 border-l-4 border-l-accent bg-card/50">
            <Library className="w-8 h-8 text-accent mb-4" />
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Vocab Learned</p>
            <p className="text-3xl font-serif font-bold">{stats?.vocabLearned || 0} <span className="text-lg text-muted-foreground">/ {stats?.totalVocab || 0}</span></p>
          </Card>
          
          <Card className="p-6 border-l-4 border-l-[#F59E0B] bg-card/50">
            <BookOpen className="w-8 h-8 text-[#F59E0B] mb-4" />
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Categories</p>
            <p className="text-3xl font-serif font-bold">{stats?.categories?.length || 0}</p>
          </Card>
        </div>

        {/* Categories Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <section>
            <h2 className="text-2xl font-serif font-bold mb-6">Learning Areas</h2>
            <Card className="p-6">
              <div className="space-y-6">
                {stats?.categories?.map((cat) => {
                  // Rough estimation for UI purposes since API doesn't give per-category progress breakdown directly
                  const catLessons = lessons?.filter(l => l.category === cat) || [];
                  const completedCatLessons = completedLessonsData.filter(l => l.category === cat);
                  const percent = catLessons.length > 0 ? (completedCatLessons.length / catLessons.length) * 100 : 0;
                  
                  return (
                    <div key={cat}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold uppercase tracking-wider text-sm">{cat}</span>
                        <span className="text-sm text-muted-foreground">{completedCatLessons.length} / {catLessons.length}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3">
                        <div 
                          className="bg-primary h-3 rounded-full" 
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
                {(!stats?.categories || stats.categories.length === 0) && (
                  <p className="text-muted-foreground text-center py-4">Complete lessons to see your areas of expertise.</p>
                )}
              </div>
            </Card>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold mb-6">Recent Achievements</h2>
            <Card className="overflow-hidden">
              {completedLessonsData.length > 0 ? (
                <div className="divide-y border-border/50">
                  {completedLessonsData.slice(0, 5).map(lesson => {
                    const prog = progressList?.find(p => p.lessonId === lesson.id);
                    return (
                      <div key={lesson.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl">
                            {lesson.imageEmoji || "🌍"}
                          </div>
                          <div>
                            <h4 className="font-bold">{lesson.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {prog?.completedAt ? new Date(prog.completedAt).toLocaleDateString() : 'Completed'}
                            </p>
                          </div>
                        </div>
                        {prog?.score !== null && prog?.score !== undefined && (
                          <div className="text-right">
                            <div className="font-bold text-lg text-primary">{prog.score}%</div>
                            <div className="text-xs text-muted-foreground uppercase">Quiz Score</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-10 text-center">
                  <GraduationCap className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">You haven't completed any lessons yet.</p>
                  <Link href="/lessons" className="inline-flex items-center gap-2 mt-4 text-primary font-bold">
                    Start Learning <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </Card>
          </section>
        </div>

      </div>
    </AppLayout>
  );
}
