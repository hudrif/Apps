import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import Home from '@/pages/home';
import LessonsBrowser from '@/pages/lessons';
import LessonDetail from '@/pages/lesson-detail';
import Quiz from '@/pages/quiz';
import GrammarBrowser from '@/pages/grammar';
import GrammarTopicPage from '@/pages/grammar-topic';
import VocabularyBrowser from '@/pages/vocab';
import VocabStudy from '@/pages/vocab-study';
import ProgressPage from '@/pages/progress';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/lessons" component={LessonsBrowser} />
      <Route path="/lessons/:id" component={LessonDetail} />
      <Route path="/quiz/:lessonId" component={Quiz} />
      <Route path="/grammar" component={GrammarBrowser} />
      <Route path="/grammar/:id" component={GrammarTopicPage} />
      <Route path="/vocab" component={VocabularyBrowser} />
      <Route path="/vocab/study" component={VocabStudy} />
      <Route path="/progress" component={ProgressPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
