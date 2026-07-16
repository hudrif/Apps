import { useState } from "react";
import { useGetLesson, useUpdateProgress } from "@workspace/api-client-react";
import { AppLayout } from "@/components/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, BrainCircuit, CheckCircle2, ChevronLeft, ChevronRight, Globe, Info, Loader2, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LessonDetail({ params }: { params: { id: string } }) {
  const [, setLocation] = useLocation();
  const id = parseInt(params.id, 10);
  const { data: lesson, isLoading } = useGetLesson(id, { query: { enabled: !!id } });
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const updateProgress = useUpdateProgress();

  if (isLoading || !lesson) {
    return (
      <AppLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary/40" />
        </div>
      </AppLayout>
    );
  }

  const vocabItems = lesson.vocabItems || [];
  const currentItem = vocabItems[currentIndex];
  
  const handleNext = () => {
    if (currentIndex < vocabItems.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(c => c + 1), 150);
    } else {
      // Completed the flashcards
      setIsCompleted(true);
      updateProgress.mutate({
        data: {
          lessonId: lesson.id,
          vocabReviewed: vocabItems.length,
        }
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(c => c - 1), 150);
    }
  };

  if (isCompleted) {
    return (
      <AppLayout>
        <div className="p-6 md:p-10 max-w-3xl mx-auto min-h-[80vh] flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-8">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-serif font-bold mb-4">¡Excelente!</h1>
          <p className="text-xl text-muted-foreground mb-8">
            You've reviewed all {vocabItems.length} words in this lesson.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button size="lg" className="gap-2" onClick={() => setLocation(`/quiz/${lesson.id}`)}>
              <BrainCircuit className="w-5 h-5" /> Take the Quiz
            </Button>
            <Button size="lg" variant="outline" className="gap-2" onClick={() => setLocation('/lessons')}>
              <ArrowLeft className="w-5 h-5" /> Back to Lessons
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-4 md:p-10 max-w-5xl mx-auto flex flex-col min-h-[100dvh] md:min-h-[80vh]">
        
        {/* Top Nav */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/lessons" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium transition-colors px-2 py-1 -ml-2 rounded-lg hover:bg-muted">
            <ArrowLeft className="w-5 h-5" /> Back
          </Link>
          <div className="text-sm font-bold text-muted-foreground">
            {currentIndex + 1} / {vocabItems.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2 mb-8 overflow-hidden">
          <div 
            className="bg-primary h-full rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${((currentIndex) / vocabItems.length) * 100}%` }}
          />
        </div>

        {/* Cultural Note Banner */}
        {lesson.culturalNote && currentIndex === 0 && !isFlipped && (
          <div className="bg-secondary/10 border border-secondary/20 rounded-2xl p-5 mb-8 flex gap-4 items-start animate-in fade-in slide-in-from-top-4">
            <div className="p-2 bg-secondary/20 rounded-full text-secondary shrink-0 mt-1">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-secondary mb-1">Cultural Context</h4>
              <p className="text-sm text-foreground/80 leading-relaxed">{lesson.culturalNote}</p>
            </div>
          </div>
        )}

        {/* Flashcard Area */}
        {currentItem ? (
          <div className="flex-1 flex flex-col items-center justify-center perspective-[1000px] mb-10 w-full max-w-2xl mx-auto">
            <div 
              className={cn(
                "relative w-full aspect-[4/3] md:aspect-[3/2] cursor-pointer transition-all duration-500 preserve-3d",
                isFlipped ? "rotate-y-180" : ""
              )}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {/* Front (Spanish) */}
              <Card className="absolute inset-0 backface-hidden bg-card border-2 shadow-lg flex flex-col items-center justify-center p-8 text-center hover:border-primary/50 transition-colors">
                <div className="absolute top-6 left-6 text-sm font-bold text-muted-foreground uppercase tracking-widest">Spanish</div>
                <div className="absolute top-6 right-6 text-muted-foreground opacity-50">
                  <ArrowRight className="w-5 h-5" />
                </div>
                
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-4">
                  {currentItem.spanish}
                </h2>
                <div className="flex items-center gap-2 text-primary font-mono bg-primary/5 px-4 py-2 rounded-xl">
                  <Volume2 className="w-4 h-4" />
                  {currentItem.pronunciation}
                </div>
                
                <div className="absolute bottom-6 left-0 right-0 text-sm text-muted-foreground font-medium animate-pulse">
                  Click to flip
                </div>
              </Card>

              {/* Back (English & Details) */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 bg-primary text-primary-foreground border-none shadow-xl flex flex-col p-6 md:p-10 overflow-y-auto">
                <div className="flex items-baseline justify-between mb-4">
                  <div className="text-sm font-bold text-primary-foreground/60 uppercase tracking-widest">Translation</div>
                  <div className="font-serif font-bold text-primary-foreground/50 text-lg">{currentItem.spanish}</div>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">
                  {currentItem.english}
                </h2>
                
                <div className="space-y-6 flex-1">
                  <div>
                    <h4 className="text-sm font-bold text-primary-foreground/60 mb-2 uppercase tracking-wide">Example</h4>
                    <p className="text-lg md:text-xl font-medium mb-1">"{currentItem.exampleSentence}"</p>
                    <p className="text-primary-foreground/80 italic">"{currentItem.exampleTranslation}"</p>
                  </div>
                  
                  {currentItem.eqContext && (
                    <div className="bg-black/10 rounded-xl p-4 border border-white/10 backdrop-blur-sm">
                      <h4 className="flex items-center gap-2 text-sm font-bold text-secondary mb-2 uppercase tracking-wide">
                        <Info className="w-4 h-4" /> EQ Context
                      </h4>
                      <p className="text-sm text-primary-foreground/90">{currentItem.eqContext}</p>
                    </div>
                  )}
                </div>
              </Card>
            </div>
            
            {/* Controls */}
            <div className="flex items-center justify-between w-full mt-8 gap-4">
              <Button 
                variant="outline" 
                size="lg" 
                onClick={handlePrev} 
                disabled={currentIndex === 0}
                className="w-14 h-14 rounded-full p-0 flex-shrink-0 border-2"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              
              <Button 
                size="lg" 
                onClick={handleNext}
                className="flex-1 h-14 rounded-full text-lg font-bold shadow-lg shadow-primary/20 gap-2"
              >
                {currentIndex === vocabItems.length - 1 ? (
                  <>Finish Review <CheckCircle2 className="w-5 h-5" /></>
                ) : (
                  <>Next Card <ChevronRight className="w-5 h-5" /></>
                )}
              </Button>
            </div>
          </div>
        ) : null}

      </div>
    </AppLayout>
  );
}
