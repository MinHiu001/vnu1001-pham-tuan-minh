import {useCallback, useEffect, useState} from 'react';
import {Footer, Header} from './components/Chrome';
import {CurriculumTrajectory} from './components/CurriculumTrajectory';
import {HomeDirectory} from './components/HomeDirectory';
import {LessonView} from './components/LessonView';
import {MolecularPrismHero} from './components/MolecularPrismHero';
import {PracticeReel} from './components/PracticeReel';
import {SynthesisView} from './components/SynthesisView';
import {getLessonById, student, type RouteId} from './content';
import {useReducedMotion} from './hooks/useReducedMotion';
import {scrollToTop, startScroll} from './lib/scroll';

function parseHash(): RouteId {
  const raw = decodeURIComponent(window.location.hash || '')
    .replace(/^#\/?/, '')
    .trim()
    .toLowerCase();

  switch (raw) {
    case 'bai-1':
    case 'bài-1':
      return 'bai-1';
    case 'bai-2':
    case 'bài-2':
      return 'bai-2';
    case 'bai-3':
    case 'bài-3':
      return 'bai-3';
    case 'bai-4':
    case 'bài-4':
      return 'bai-4';
    case 'bai-5':
    case 'bài-5':
      return 'bai-5';
    case 'bai-6':
    case 'bài-6':
      return 'bai-6';
    case 'tong-ket':
    case 'tổng-kết':
      return 'tong-ket';
    default:
      return 'home';
  }
}

export default function App() {
  const reduced = useReducedMotion();
  const [route, setRoute] = useState<RouteId>(() => parseHash());

  useEffect(() => startScroll(reduced), [reduced]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      scrollToTop(true);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route === 'home') {
      document.title = `${student.name} · ${student.courseCode} — Hồ sơ học tập số`;
    } else if (route === 'tong-ket') {
      document.title = `${student.name} · ${student.courseCode} — Tổng kết`;
    } else {
      const lesson = getLessonById(route);
      document.title = lesson
        ? `${student.name} · ${student.courseCode} — Bài ${Number(lesson.number)}: ${lesson.title}`
        : `${student.name} · ${student.courseCode}`;
    }
  }, [route]);

  const navigate = useCallback((next: RouteId) => {
    const nextHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(next);
    scrollToTop(true);
  }, []);

  const currentLesson = getLessonById(route);

  return (
    <>
      <Header route={route} onNavigate={navigate} />
      <main>
        {route === 'home' && (
          <>
            <MolecularPrismHero onNavigate={navigate} />
            <CurriculumTrajectory onNavigate={navigate} />
            <PracticeReel onNavigate={navigate} />
            <HomeDirectory onNavigate={navigate} />
          </>
        )}
        {currentLesson && <LessonView key={currentLesson.id} lesson={currentLesson} onNavigate={navigate} />}
        {route === 'tong-ket' && <SynthesisView onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </>
  );
}
