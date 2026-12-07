import { useEffect, useState } from 'react';
import { Calendar, Flame, Lock, ShieldCheck, Timer, Trash2 } from 'lucide-react';
import type { User } from '../firebase';
import type {
  FitnessGoal,
  UserProfile,
  WeightEntry,
  WorkoutLogItem,
} from '../hooks/useAuthAndData';
import { WeightAndStreakSection } from './WeightAndStreakSection';

interface ProgressDashboardProps {
  user: User | null;
  profile: UserProfile | null;
  workoutLogs: WorkoutLogItem[];
  weightHistory: WeightEntry[];
  dataLoading: boolean;
  onOpenAuth: () => void;
  onUpdateGoals: (updates: {
    goal?: FitnessGoal;
    availableMinutes?: number;
    currentWeightKg?: number;
    targetWeightKg?: number;
  }) => Promise<void>;
  onDeleteLog: (logId: string) => Promise<void>;
}

export function ProgressDashboard({
  user,
  profile,
  workoutLogs,
  weightHistory,
  dataLoading,
  onOpenAuth,
  onUpdateGoals,
  onDeleteLog,
}: ProgressDashboardProps) {
  const [goal, setGoal] = useState<FitnessGoal>(profile?.goal ?? 'emagrecimento');
  const [minutes, setMinutes] = useState<number>(profile?.availableMinutes ?? 15);
  const [currentKg, setCurrentKg] = useState<number>(profile?.currentWeightKg ?? 82);
  const [targetKg, setTargetKg] = useState<number>(profile?.targetWeightKg ?? 75);
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setGoal(profile.goal);
    setMinutes(profile.availableMinutes);
    setCurrentKg(profile.currentWeightKg);
    setTargetKg(profile.targetWeightKg);
  }, [profile]);

  const totalWorkouts = workoutLogs.length;
  const totalMinutes = workoutLogs.reduce((acc, w) => acc + w.durationMinutes, 0);
  const totalKcal = workoutLogs.reduce((acc, w) => acc + w.caloriesBurned, 0);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateGoals({
      goal,
      availableMinutes: minutes,
      currentWeightKg: currentKg,
      targetWeightKg: targetKg,
    });
    setSavedMsg(true);
    window.setTimeout(() => setSavedMsg(false), 3000);
  };

  return (
    <section id="progresso" className="py-10 sm:py-14 bg-slate-50 min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-emerald-700 tracking-wide">
              Área Pessoal Protegida · Sem Mensalidade
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900 mt-1">
              Meu Progresso em Casa
            </h2>
          </div>
          {user && (
            <p className="text-xs text-slate-500">
              Conectado com segurança como <strong className="text-slate-900">{user.email}</strong>
            </p>
          )}
        </div>

        {!user ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 mb-3">
                <Lock className="w-4 h-4" />
                <span>Área de Login Segura</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Salve seus treinos, curva de peso e sequência semanal com segurança
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-2xl">
                Crie sua área privada gratuitamente usando autenticação Google verificada. Nenhum dado de saúde ou histórico de treinos é compartilhado com outros usuários — tudo fica protegido por regras individuais por conta.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenAuth}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Acessar Área Segura</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Resumo numérico tabular */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Treinos concluídos</span>
                  <Calendar className="w-4 h-4 text-emerald-700" />
                </div>
                <p className="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                  {totalWorkouts}
                </p>
                <p className="text-xs text-slate-500 mt-1">Sessões registradas em casa</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Tempo total investido</span>
                  <Timer className="w-4 h-4 text-emerald-700" />
                </div>
                <p className="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                  {totalMinutes} min
                </p>
                <p className="text-xs text-slate-500 mt-1">Sem deslocamento até academia</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Energia gasta acumulada</span>
                  <Flame className="w-4 h-4 text-amber-600" />
                </div>
                <p className="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                  {totalKcal} kcal
                </p>
                <p className="text-xs text-slate-500 mt-1">Soma dos circuitos finalizados</p>
              </div>
            </div>

            {/* Gráfico de evolução de peso e sequência semanal */}
            <WeightAndStreakSection
              workoutLogs={workoutLogs}
              weightHistory={weightHistory}
              currentWeightKg={currentKg}
              targetWeightKg={targetKg}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Metas pessoais */}
              <form
                onSubmit={handleSaveProfile}
                className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Suas Metas Pessoais
                </h3>

                <label className="block">
                  <span className="text-xs font-medium text-slate-700">Objetivo principal</span>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as FitnessGoal)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900"
                  >
                    <option value="emagrecimento">Emagrecimento e Queima de Gordura</option>
                    <option value="definicao">Definição Muscular em Casa</option>
                    <option value="condicionamento">Condicionamento e Energia Diária</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-700">Tempo disponível por dia</span>
                  <select
                    value={minutes}
                    onChange={(e) => setMinutes(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900"
                  >
                    <option value={10}>10 minutos (Expresso)</option>
                    <option value={15}>15 minutos (Equilibrado)</option>
                    <option value={20}>20 minutos (Completo)</option>
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Peso atual (kg)</span>
                    <input
                      type="number"
                      step="0.5"
                      min={35}
                      max={250}
                      value={currentKg}
                      onChange={(e) => setCurrentKg(Number(e.target.value) || 80)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Meta de peso (kg)</span>
                    <input
                      type="number"
                      step="0.5"
                      min={35}
                      max={250}
                      value={targetKg}
                      onChange={(e) => setTargetKg(Number(e.target.value) || 75)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-mono tabular-nums"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {savedMsg ? 'Preferências atualizadas' : 'Salvar Metas'}
                </button>
              </form>

              {/* Histórico de Treinos */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Histórico de Treinos Realizados
                  </h3>
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    {workoutLogs.length} registros
                  </span>
                </div>

                {dataLoading ? (
                  <div className="p-6 space-y-3">
                    <div className="h-12 bg-slate-100 rounded-xl animate-pulse" />
                    <div className="h-12 bg-slate-100 rounded-xl animate-pulse" />
                  </div>
                ) : workoutLogs.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-sm font-semibold text-slate-900">
                      Nenhum treino concluído ainda
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Escolha um circuito de 10 a 20 minutos acima e finalize para registrar seu primeiro treino.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-200">
                    {workoutLogs.map((log) => (
                      <div
                        key={log.id}
                        className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {log.workoutTitle}
                          </p>
                          <p className="text-xs text-slate-500 font-mono tabular-nums">
                            {new Date(log.completedAtMs).toLocaleDateString('pt-BR')} ·{' '}
                            {log.durationMinutes} min · {log.caloriesBurned} kcal
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void onDeleteLog(log.id)}
                          aria-label={`Remover registro ${log.workoutTitle}`}
                          className="w-10 h-10 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
