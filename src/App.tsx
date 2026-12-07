import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, Flame, Play, Utensils, Video } from 'lucide-react';
import { DietMenuSection } from './components/DietMenuSection';
import { LoginScreen } from './components/LoginScreen';
import { Navbar, type AppSection } from './components/Navbar';
import { OfflineBanner } from './components/OfflineBanner';
import { ProgressDashboard } from './components/ProgressDashboard';
import { PWAInstallButton } from './components/PWAInstallButton';
import { VideoPlayer } from './components/VideoPlayer';
import { WorkoutTheaterModal } from './components/WorkoutTheaterModal';
import {
  EXERCISES,
  WORKOUT_PROGRAMS,
  type ExerciseCategory,
  type WorkoutProgram,
} from './data/exercises';
import { useAuthAndData } from './hooks/useAuthAndData';

type DurationFilter = 'todos' | 'curto' | 'medio';
type CategoryFilter = 'Todos' | ExerciseCategory;

function getInitialSection(): AppSection {
  if (typeof window === 'undefined') return 'treinos';
  const hash = window.location.hash.replace('#', '');
  if (hash === 'treinos' || hash === 'videos' || hash === 'dieta' || hash === 'progresso') {
    return hash;
  }
  return 'treinos';
}

export default function App() {
  const {
    authReady,
    user,
    authLoading,
    authError,
    dataLoading,
    profile,
    workoutLogs,
    weightHistory,
    dailyDiet,
    loginWithGoogle,
    logout,
    updateUserGoals,
    logCompletedWorkout,
    deleteWorkoutLog,
    saveDailyDietState,
  } = useAuthAndData();

  const [activeSection, setActiveSection] = useState<AppSection>(getInitialSection);
  const [activeWorkout, setActiveWorkout] = useState<WorkoutProgram | null>(null);
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('todos');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('Todos');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(EXERCISES[0].id);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSection(getInitialSection());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, '', `#${section}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredWorkouts = useMemo(() => {
    if (durationFilter === 'curto') {
      return WORKOUT_PROGRAMS.filter((w) => w.durationMinutes <= 12);
    }
    if (durationFilter === 'medio') {
      return WORKOUT_PROGRAMS.filter((w) => w.durationMinutes > 12);
    }
    return WORKOUT_PROGRAMS;
  }, [durationFilter]);

  const filteredExercises = useMemo(() => {
    if (categoryFilter === 'Todos') return EXERCISES;
    return EXERCISES.filter((ex) => ex.category === categoryFilter);
  }, [categoryFilter]);

  const activeExercise = useMemo(() => {
    return (
      filteredExercises.find((ex) => ex.id === selectedExerciseId) ??
      filteredExercises[0] ??
      EXERCISES[0]
    );
  }, [filteredExercises, selectedExerciseId]);

  const recommendedWorkout = useMemo(() => {
    const targetMin = profile?.availableMinutes ?? 15;
    return (
      WORKOUT_PROGRAMS.reduce((best, curr) =>
        Math.abs(curr.durationMinutes - targetMin) < Math.abs(best.durationMinutes - targetMin)
          ? curr
          : best
      ) ?? WORKOUT_PROGRAMS[0]
    );
  }, [profile]);

  const categories: CategoryFilter[] = [
    'Todos',
    'Peito & Braços',
    'Pernas & Glúteos',
    'Core & Abdômen',
    'HIIT & Cardio',
  ];

  // Carregando verificação de sessão
  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 rounded-full border-2 border-slate-300 border-t-emerald-600 animate-spin mx-auto" />
          <p className="text-xs font-medium text-slate-500">Verificando acesso seguro...</p>
        </div>
      </div>
    );
  }

  // Sem sessão autenticada: exibe APENAS a tela de login (sem landing page)
  if (!user) {
    return (
      <>
        <LoginScreen
          onGoogleLogin={loginWithGoogle}
          loading={authLoading}
          error={authError}
        />
        <OfflineBanner />
      </>
    );
  }

  const firstName =
    (profile?.displayName || user.displayName || 'Aluno').split(' ')[0] || 'Aluno';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16 md:pb-0">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        user={user}
        onOpenAuth={() => {}}
        onLogout={() => void logout()}
      />

      {/* Área do Aluno pós-login: uma tela para cada menu */}
      <main className="min-h-[calc(100vh-8rem)]">
        {activeSection === 'treinos' && (
          <section id="treinos" className="py-8 sm:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              {/* Cabeçalho funcional do aluno (pós-login) */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    Área do Aluno · Meta diária de {profile?.availableMinutes ?? 15} min
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                    Olá, {firstName}. Escolha seu treino de hoje
                  </h1>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Recomendado para sua rotina: <strong>{recommendedWorkout.title}</strong> ({recommendedWorkout.durationMinutes} min · ~{recommendedWorkout.estimatedKcal} kcal).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveWorkout(recommendedWorkout)}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Iniciar Treino Recomendado</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('dieta')}
                    className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Utensils className="w-4 h-4 text-emerald-700" />
                    <span>Ir para Dieta</span>
                  </button>
                  <PWAInstallButton />
                </div>
              </div>

              {/* Filtro e grade de treinos com o peso do corpo */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      Circuitos com Peso Corporal
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Sem equipamentos · Todos os movimentos com trecho explicativo em vídeo
                    </p>
                  </div>

                  <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-fit">
                    {(
                      [
                        { id: 'todos', label: 'Todos' },
                        { id: 'curto', label: '10–12 min' },
                        { id: 'medio', label: '15–20 min' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setDurationFilter(tab.id)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors min-h-[40px] cursor-pointer ${
                          durationFilter === tab.id
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredWorkouts.map((workout) => (
                    <article
                      key={workout.id}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900 relative">
                          <img
                            src={workout.coverImage}
                            alt={workout.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-100 font-medium">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="font-mono tabular-nums">{workout.durationMinutes} min</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Flame className="w-3.5 h-3.5 text-amber-400" />
                              <span className="font-mono tabular-nums">~{workout.estimatedKcal} kcal</span>
                            </span>
                          </div>
                        </div>

                        <div className="p-5 sm:p-6">
                          <p className="text-xs text-slate-500">
                            {workout.level} · {workout.focus} · {workout.rounds} séries
                          </p>
                          <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                            {workout.title}
                          </h3>
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                            {workout.subtitle}
                          </p>

                          <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                            {workout.steps.map((s, idx) => {
                              const ex = EXERCISES.find((e) => e.id === s.exerciseId);
                              return (
                                <div key={idx} className="flex items-center justify-between gap-3">
                                  <span className="truncate">{ex?.name}</span>
                                  <span className="font-mono tabular-nums text-slate-500 shrink-0">
                                    {s.workSec}s / {s.restSec}s
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                        <button
                          type="button"
                          onClick={() => setActiveWorkout(workout)}
                          className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <Play className="w-4 h-4 fill-current text-emerald-400" />
                          <span>Começar Treino Guiado</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'videos' && (
          <section id="videos" className="py-10 sm:py-14 bg-white min-h-[calc(100vh-8rem)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold text-emerald-700 tracking-wide">
                    Demonstração em Vídeo · Instrutores Masculinos Reais
                  </p>
                  <h2 className="font-display text-3xl font-bold text-slate-900 mt-1">
                    Exercícios Explicativos Passo a Passo
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                    Selecione qualquer movimento para assistir à execução real em trecho curto e conferir postura, respiração e erros a evitar.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCategoryFilter(cat);
                        const first =
                          cat === 'Todos'
                            ? EXERCISES[0]
                            : EXERCISES.find((e) => e.category === cat);
                        if (first) setSelectedExerciseId(first.id);
                      }}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors min-h-[40px] cursor-pointer ${
                        categoryFilter === cat
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 border border-slate-200 rounded-2xl divide-y divide-slate-200 overflow-hidden bg-slate-50">
                  {filteredExercises.map((ex) => {
                    const isSelected = ex.id === activeExercise.id;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => setSelectedExerciseId(ex.id)}
                        className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 transition-colors min-h-[60px] cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 text-white'
                            : 'bg-white hover:bg-slate-50 text-slate-900'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{ex.name}</p>
                          <p
                            className={`text-xs truncate mt-0.5 ${
                              isSelected ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {ex.category} · {ex.difficulty} · Trecho {ex.clipSeconds}s
                          </p>
                        </div>
                        <Video
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-emerald-400' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6">
                  <VideoPlayer key={activeExercise.id} exercise={activeExercise} />

                  <div className="mt-5">
                    <p className="text-xs text-slate-500">
                      {activeExercise.muscles} · Nível {activeExercise.difficulty} ·{' '}
                      <span className="font-mono tabular-nums">
                        ~{activeExercise.kcalPerMinute} kcal/min
                      </span>
                    </p>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                      {activeExercise.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {activeExercise.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 pt-5 border-t border-slate-200">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 mb-2">
                          Passo a passo da execução
                        </h4>
                        <ol className="space-y-2 text-xs text-slate-700 leading-relaxed list-decimal pl-4">
                          {activeExercise.steps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 mb-2">
                            Erros comuns a evitar
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                            {activeExercise.commonMistakes.map((err, i) => (
                              <li key={i}>• {err}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                          <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Dica de respiração</span>
                          </p>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {activeExercise.breathingTip}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'dieta' && (
          <DietMenuSection
            profile={profile}
            dailyDiet={dailyDiet}
            isAuthenticated
            onSaveDailyDiet={saveDailyDietState}
            onSaveCalorieGoal={updateUserGoals}
            onRequestLogin={() => {}}
          />
        )}

        {activeSection === 'progresso' && (
          <ProgressDashboard
            user={user}
            profile={profile}
            workoutLogs={workoutLogs}
            weightHistory={weightHistory}
            dataLoading={dataLoading}
            onOpenAuth={() => {}}
            onUpdateGoals={updateUserGoals}
            onDeleteLog={deleteWorkoutLog}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span className="font-display font-bold text-sm text-slate-900">CorpoLivre</span>
          <span>
            Área exclusiva do aluno · Treinos com o peso do próprio corpo e dieta prática.
          </span>
        </div>
      </footer>

      <WorkoutTheaterModal
        workout={activeWorkout}
        isAuthenticated
        onClose={() => setActiveWorkout(null)}
        onCompleteWorkout={logCompletedWorkout}
        onRequestLogin={() => {}}
      />

      <OfflineBanner />
    </div>
  );
}
