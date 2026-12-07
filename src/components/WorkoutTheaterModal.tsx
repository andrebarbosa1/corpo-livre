import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Timer,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { EXERCISES, type WorkoutProgram } from '../data/exercises';
import {
  playCountdownTick,
  playPhaseTransition,
  playWorkoutComplete,
  unlockWorkoutAudio,
} from '../utils/workoutAudio';
import { VideoPlayer } from './VideoPlayer';

interface WorkoutTheaterModalProps {
  workout: WorkoutProgram | null;
  isAuthenticated: boolean;
  onClose: () => void;
  onCompleteWorkout: (payload: {
    workoutId: string;
    workoutTitle: string;
    durationMinutes: number;
    caloriesBurned: number;
    exercisesCompleted: number;
  }) => Promise<boolean | undefined>;
  onRequestLogin: () => void;
}

type Phase = 'work' | 'rest' | 'finished';

export function WorkoutTheaterModal({
  workout,
  isAuthenticated,
  onClose,
  onCompleteWorkout,
  onRequestLogin,
}: WorkoutTheaterModalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [roundIndex, setRoundIndex] = useState(1);
  const [phase, setPhase] = useState<Phase>('work');
  const [secondsLeft, setSecondsLeft] = useState(40);
  const [isRunning, setIsRunning] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [savedLog, setSavedLog] = useState(false);
  const [saving, setSaving] = useState(false);

  const exerciseMap = useMemo(() => {
    return new Map(EXERCISES.map((ex) => [ex.id, ex]));
  }, []);

  useEffect(() => {
    if (!workout) return;
    setStepIndex(0);
    setRoundIndex(1);
    setPhase('work');
    setSecondsLeft(workout.steps[0]?.workSec ?? 40);
    setIsRunning(false);
    setSavedLog(false);
    setSaving(false);
  }, [workout]);

  useEffect(() => {
    if (!workout || !isRunning || phase === 'finished') return;

    const timeoutId = window.setTimeout(() => {
      if (secondsLeft > 1) {
        const nextSec = secondsLeft - 1;
        if (!isMuted && nextSec <= 3 && nextSec >= 1) {
          playCountdownTick();
        }
        setSecondsLeft(nextSec);
        return;
      }

      const currentStep = workout.steps[stepIndex];
      if (phase === 'work') {
        if (!isMuted) playPhaseTransition('rest');
        setPhase('rest');
        setSecondsLeft(currentStep?.restSec ?? 20);
        return;
      }

      const nextStep = stepIndex + 1;
      if (nextStep < workout.steps.length) {
        if (!isMuted) playPhaseTransition('work');
        setStepIndex(nextStep);
        setPhase('work');
        setSecondsLeft(workout.steps[nextStep].workSec);
        return;
      }

      if (roundIndex < workout.rounds) {
        if (!isMuted) playPhaseTransition('work');
        setRoundIndex((r) => r + 1);
        setStepIndex(0);
        setPhase('work');
        setSecondsLeft(workout.steps[0].workSec);
        return;
      }

      if (!isMuted) playWorkoutComplete();
      setPhase('finished');
      setIsRunning(false);
      setSecondsLeft(0);
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [workout, isRunning, phase, secondsLeft, stepIndex, roundIndex, isMuted]);

  if (!workout) return null;

  const currentStep = workout.steps[stepIndex];
  const currentExercise = currentStep ? exerciseMap.get(currentStep.exerciseId) : undefined;
  const totalExercisesInSession = workout.steps.length * workout.rounds;
  const completedCount =
    (roundIndex - 1) * workout.steps.length + stepIndex + (phase === 'finished' ? 1 : 0);
  const progressPercent = Math.min(
    100,
    Math.round((completedCount / totalExercisesInSession) * 100)
  );

  const handleToggleRun = () => {
    if (!isRunning) {
      unlockWorkoutAudio();
      if (!isMuted && secondsLeft === (workout.steps[stepIndex]?.workSec ?? 40) && phase === 'work') {
        playPhaseTransition('work');
      }
    }
    setIsRunning((r) => !r);
  };

  const handleSkipNext = () => {
    if (phase === 'finished') return;
    unlockWorkoutAudio();
    const nextStep = stepIndex + 1;
    if (nextStep < workout.steps.length) {
      if (!isMuted) playPhaseTransition('work');
      setStepIndex(nextStep);
      setPhase('work');
      setSecondsLeft(workout.steps[nextStep].workSec);
    } else if (roundIndex < workout.rounds) {
      if (!isMuted) playPhaseTransition('work');
      setRoundIndex((r) => r + 1);
      setStepIndex(0);
      setPhase('work');
      setSecondsLeft(workout.steps[0].workSec);
    } else {
      if (!isMuted) playWorkoutComplete();
      setPhase('finished');
      setIsRunning(false);
      setSecondsLeft(0);
    }
  };

  const handleReset = () => {
    setStepIndex(0);
    setRoundIndex(1);
    setPhase('work');
    setSecondsLeft(workout.steps[0]?.workSec ?? 40);
    setIsRunning(false);
    setSavedLog(false);
  };

  const handleSaveWorkout = async () => {
    if (!isAuthenticated) {
      onRequestLogin();
      return;
    }
    setSaving(true);
    try {
      const ok = await onCompleteWorkout({
        workoutId: workout.id,
        workoutTitle: workout.title,
        durationMinutes: workout.durationMinutes,
        caloriesBurned: workout.estimatedKcal,
        exercisesCompleted: totalExercisesInSession,
      });
      if (ok) setSavedLog(true);
    } finally {
      setSaving(false);
    }
  };

  const formattedClock = `00:${String(secondsLeft).padStart(2, '0')}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 flex items-start sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workout-theater-title"
    >
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl my-auto">
        {/* Cabeçalho do treino */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-900 text-white">
          <div className="min-w-0">
            <p className="text-xs text-slate-300">
              Série {roundIndex} de {workout.rounds} · Exercício {stepIndex + 1} de{' '}
              {workout.steps.length}
            </p>
            <h2 id="workout-theater-title" className="font-display text-lg sm:text-xl font-bold truncate">
              {workout.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (isMuted) unlockWorkoutAudio();
                setIsMuted((m) => !m);
              }}
              aria-label={isMuted ? 'Ativar alertas sonoros' : 'Silenciar alertas sonoros'}
              className="inline-flex items-center gap-1.5 px-3 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-slate-400" />
                  <span className="hidden sm:inline">Sem som</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span className="hidden sm:inline">Som ativo</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Encerrar janela de treino"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Barra de progresso */}
        <div className="w-full h-1.5 bg-slate-100">
          <div
            className="h-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${phase === 'finished' ? 100 : progressPercent}%` }}
          />
        </div>

        {phase === 'finished' ? (
          <div className="p-8 sm:p-12 text-center max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Treino concluído em casa
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Você completou {totalExercisesInSession} blocos de execução usando apenas o peso do próprio corpo, com gasto estimado de{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {workout.estimatedKcal} kcal
              </span>
              .
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              {savedLog ? (
                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-50 text-emerald-800 text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Treino salvo no seu histórico seguro</span>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveWorkout}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {saving
                    ? 'Salvando...'
                    : isAuthenticated
                    ? 'Salvar no Meu Progresso'
                    : 'Entrar para Salvar Progresso'}
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
              >
                Repetir Circuito
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6">
            {/* Vídeo explicativo masculino real */}
            <div className="lg:col-span-7">
              {currentExercise && <VideoPlayer exercise={currentExercise} />}
            </div>

            {/* Painel de cronômetro e técnica */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      phase === 'work' ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    <Timer className="w-4 h-4" />
                    <span>{phase === 'work' ? 'Em Execução' : 'Descanso Ativo'}</span>
                  </span>
                  <span className="text-slate-500">{currentExercise?.muscles}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-slate-900 mt-1.5">
                  {currentExercise?.name}
                </h3>

                {/* Cronômetro tabular-nums */}
                <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 block">
                      {secondsLeft <= 3 && isRunning ? 'Prepare para trocar' : 'Tempo restante'}
                    </span>
                    <span
                      className={`font-mono text-4xl font-semibold tabular-nums tracking-tight ${
                        secondsLeft <= 3 && isRunning ? 'text-amber-600' : 'text-slate-900'
                      }`}
                    >
                      {formattedClock}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleRun}
                      aria-label={isRunning ? 'Pausar cronômetro' : 'Iniciar cronômetro'}
                      className="min-h-[48px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      {isRunning ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                      <span>{isRunning ? 'Pausar' : 'Iniciar'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSkipNext}
                      aria-label="Avançar para próximo exercício"
                      title="Próximo exercício"
                      className="w-12 h-12 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {currentExercise && (
                  <div className="mt-4 space-y-2.5">
                    <p className="text-xs font-semibold text-slate-900">
                      Como executar corretamente:
                    </p>
                    <ol className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-decimal pl-4">
                      {currentExercise.steps.slice(0, 3).map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                    <p className="text-xs text-slate-500 pt-1">
                      <strong className="text-slate-700">Respiração:</strong>{' '}
                      {currentExercise.breathingTip}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 min-h-[40px] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar treino</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    unlockWorkoutAudio();
                    if (!isMuted) playWorkoutComplete();
                    setPhase('finished');
                    setIsRunning(false);
                  }}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 min-h-[40px] cursor-pointer"
                >
                  Concluir agora
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
