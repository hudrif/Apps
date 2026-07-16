import { useState } from "react";
import { useGetQuiz, useSubmitQuiz, useGetLesson } from "@workspace/api-client-react";
import { AppLayout } from "@/components/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { ArrowLeft, CheckCircle2, ChevronRight, Loader2, RefreshCcw, Trophy, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { QuizResult } from "@workspace/api-client-react/src/generated/api.schemas";

export default function Quiz({ params }: { params: { lessonId: string } }) {
  const lessonId = parseInt(params.lessonId, 10);
  const [, setLocation] = useLocation();
  
  const { data: lesson } = useGetLesson(lessonId, { query: { enabled: !!lessonId } });
  const { data: questions, isLoading } = useGetQuiz(lessonId, { query: { enabled: !!lessonId } });
  const submitQuiz = useSubmitQuiz();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);

  if (isLoading || !questions) {
    return (
      <AppLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary/40" />
        </div>
      </AppLayout>
    );
  }

  if (questions.length === 0) {
    return (
      <AppLayout>
        <div className="p-10 text-center">
          <p className="text-lg text-muted-foreground">No quiz questions available for this lesson.</p>
          <Button className="mt-4" onClick={() => setLocation(`/lessons/${lessonId}`)}>Go Back</Button>
        </div>
      </AppLayout>
    );
  }

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const hasAnsweredCurrent = answers[currentQuestion.id] !== undefined;

  const handleSelectOption = (option: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: option }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      // Submit
      const answerArray = Object.entries(answers).map(([qId, ans]) => ({
        questionId: parseInt(qId, 10),
        answer: ans
      }));
      
      submitQuiz.mutate({
        data: {
          lessonId,
          answers: answerArray
        }
      }, {
        onSuccess: (res) => {
          setResult(res);
        }
      });
    } else {
      setCurrentIndex(c => c + 1);
    }
  };

  if (result) {
    const isPerfect = result.percentage === 100;
    const isGood = result.percentage >= 70;
    
    return (
      <AppLayout>
        <div className="p-6 md:p-10 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4">
          <div className="text-center mb-10">
            <div className={cn(
              "w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 shadow-xl",
              isPerfect ? "bg-secondary text-secondary-foreground" : 
              isGood ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              <Trophy className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-serif font-bold mb-2">
              {isPerfect ? "¡Perfecto!" : isGood ? "¡Muy Bien!" : "¡Sigue Practicando!"}
            </h1>
            <p className="text-xl text-muted-foreground">
              You scored {result.score} out of {result.total} ({result.percentage}%)
            </p>
          </div>

          <div className="space-y-4 mb-10">
            <h3 className="font-bold text-lg border-b pb-2">Review your answers:</h3>
            {result.feedback.map((fb, idx) => {
              const q = questions.find(q => q.id === fb.questionId);
              return (
                <Card key={fb.questionId} className={cn(
                  "p-4 border-l-4",
                  fb.correct ? "border-l-primary bg-primary/5" : "border-l-destructive bg-destructive/5"
                )}>
                  <div className="flex gap-4">
                    <div className="mt-1">
                      {fb.correct ? (
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      ) : (
                        <XCircle className="w-5 h-5 text-destructive" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium mb-2">{idx + 1}. {q?.question}</p>
                      {!fb.correct && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mt-3">
                          <div className="bg-destructive/10 text-destructive-foreground p-2 rounded-md">
                            <span className="font-bold block text-xs uppercase opacity-70 mb-1">You answered</span>
                            {fb.yourAnswer}
                          </div>
                          <div className="bg-primary/10 text-primary p-2 rounded-md">
                            <span className="font-bold block text-xs uppercase opacity-70 mb-1">Correct answer</span>
                            {fb.correctAnswer}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="flex gap-4 justify-center">
            <Button size="lg" variant="outline" className="gap-2" onClick={() => window.location.reload()}>
              <RefreshCcw className="w-5 h-5" /> Retake Quiz
            </Button>
            <Button size="lg" className="gap-2" onClick={() => setLocation('/lessons')}>
              Continue Learning <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-4 md:p-10 max-w-3xl mx-auto min-h-[100dvh] md:min-h-[80vh] flex flex-col">
        
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm" className="gap-2 -ml-3" onClick={() => setLocation(`/lessons/${lessonId}`)}>
            <ArrowLeft className="w-4 h-4" /> Exit Quiz
          </Button>
          <div className="text-sm font-bold bg-muted px-4 py-1.5 rounded-full">
            Question {currentIndex + 1} of {questions.length}
          </div>
        </div>

        <div className="w-full bg-muted rounded-full h-2 mb-12">
          <div 
            className="bg-primary h-full rounded-full transition-all duration-300" 
            style={{ width: `${(currentIndex / questions.length) * 100}%` }}
          />
        </div>

        <div className="flex-1 flex flex-col">
          <div className="mb-10 text-center">
            <span className="inline-block text-xs font-bold text-primary uppercase tracking-widest mb-4 bg-primary/10 px-3 py-1 rounded-full">
              {currentQuestion.questionType.replace(/_/g, ' ')}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
              {currentQuestion.question}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 mb-10 w-full max-w-xl mx-auto">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === option;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option)}
                  className={cn(
                    "w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 text-lg font-medium",
                    isSelected 
                      ? "border-primary bg-primary/5 shadow-md scale-[1.02]" 
                      : "border-border hover:border-primary/30 hover:bg-muted"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0",
                      isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"
                    )}>
                      {isSelected && <CheckCircle2 className="w-5 h-5" />}
                    </div>
                    {option}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-6 border-t mt-auto flex justify-end">
          <Button 
            size="lg" 
            className="w-full md:w-auto min-w-[200px] h-14 text-lg rounded-full shadow-lg shadow-primary/20 gap-2"
            disabled={!hasAnsweredCurrent || submitQuiz.isPending}
            onClick={handleNext}
          >
            {submitQuiz.isPending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isLastQuestion ? (
              "Submit Quiz"
            ) : (
              <>Next <ChevronRight className="w-5 h-5" /></>
            )}
          </Button>
        </div>

      </div>
    </AppLayout>
  );
}
