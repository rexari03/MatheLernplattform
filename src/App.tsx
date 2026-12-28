import { useEffect, useState } from 'react';
import { chapters } from './data/chapters';
import { quizQuestions } from './data/quizzes';
import { flashcards } from './data/flashcards';
import { formulas } from './data/formulas';
import { useLearningStore } from './store/useLearningStore';
import { AppShell } from './components/layout/AppShell';
import type { Route } from './components/layout/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { ChapterPage } from './pages/ChapterPage';
import { QuizPage } from './pages/QuizPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { ExamPage } from './pages/ExamPage';
import { LabsPage } from './pages/LabsPage';
import { FormulasPage } from './pages/FormulasPage';

function parseHashRoute(hash: string): Route {
  const cleaned = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  if (!cleaned) return { page: 'dashboard' };

  const parts = cleaned.split('/');
  const head = parts[0];

  if (head === 'kapitel') {
    const chapterId = Number(parts[1]) || 1;
    const sectionId = parts[2] ? decodeURIComponent(parts[2]) : undefined;
    return { page: 'chapter', chapterId, sectionId };
  }
  if (head === 'quiz') {
    const chapterId = parts[1] ? Number(parts[1]) : undefined;
    return { page: 'quiz', chapterId: chapterId && !Number.isNaN(chapterId) ? chapterId : undefined };
  }
  if (head === 'karten') {
    const chapterId = parts[1] ? Number(parts[1]) : undefined;
    return { page: 'flashcards', chapterId: chapterId && !Number.isNaN(chapterId) ? chapterId : undefined };
  }
  if (head === 'klausur') {
    return { page: 'exam' };
  }
  if (head === 'labs') {
    return { page: 'labs', labId: parts[1] ? decodeURIComponent(parts[1]) : undefined };
  }
  if (head === 'formeln') {
    const chapterId = parts[1] ? Number(parts[1]) : undefined;
    return { page: 'formulas', chapterId: chapterId && !Number.isNaN(chapterId) ? chapterId : undefined };
  }

  return { page: 'dashboard' };
}

export function App() {
  const [route, setRoute] = useState<Route>(() =>
    parseHashRoute(window.location.hash),
  );
  const store = useLearningStore(chapters, flashcards);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  let pageContent;
  switch (route.page) {
    case 'chapter':
      pageContent = (
        <ChapterPage
          chapters={chapters}
          chapterId={route.chapterId}
          sectionId={route.sectionId}
          store={store}
        />
      );
      break;
    case 'quiz':
      pageContent = (
        <QuizPage
          key={route.chapterId ?? 'all'}
          chapters={chapters}
          quizQuestions={quizQuestions}
          initialChapterId={route.chapterId}
          store={store}
        />
      );
      break;
    case 'flashcards':
      pageContent = (
        <FlashcardsPage
          key={route.chapterId ?? 'all'}
          chapters={chapters}
          flashcards={flashcards}
          initialChapterId={route.chapterId}
          store={store}
        />
      );
      break;
    case 'exam':
      pageContent = (
        <ExamPage
          chapters={chapters}
          quizQuestions={quizQuestions}
          store={store}
        />
      );
      break;
    case 'labs':
      pageContent = <LabsPage selectedLabId={route.labId} />;
      break;
    case 'formulas':
      pageContent = (
        <FormulasPage
          key={route.chapterId ?? 'all'}
          chapters={chapters}
          formulas={formulas}
          initialChapterId={route.chapterId}
        />
      );
      break;
    case 'dashboard':
    default:
      pageContent = (
        <DashboardPage
          chapters={chapters}
          quizQuestions={quizQuestions}
          store={store}
        />
      );
      break;
  }

  return (
    <AppShell route={route} chapters={chapters} store={store}>
      {pageContent}
    </AppShell>
  );
}

export default App;
