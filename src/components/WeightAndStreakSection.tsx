import { useMemo } from 'react';
import { Check, Flame, TrendingDown, TrendingUp } from 'lucide-react';
import type { WeightEntry, WorkoutLogItem } from '../hooks/useAuthAndData';

interface WeightAndStreakSectionProps {
  workoutLogs: WorkoutLogItem[];
  weightHistory: WeightEntry[];
  currentWeightKg: number;
  targetWeightKg: number;
}

function toLocalDateKey(ms: number): string {
  const dt = new Date(ms);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatShortDate(dateKey: string): string {
  const parts = dateKey.split('-');
  if (parts.length !== 3) return dateKey;
  return `${parts[2]}/${parts[1]}`;
}

export function WeightAndStreakSection({
  workoutLogs,
  weightHistory,
  currentWeightKg,
  targetWeightKg,
}: WeightAndStreakSectionProps) {
  const { last7Days, currentStreak, weekWorkoutsCount } = useMemo(() => {
    const daySet = new Set(workoutLogs.map((w) => toLocalDateKey(w.completedAtMs)));

    const days: { dateKey: string; weekday: string; shortDate: string; trained: boolean }[] = [];
    const weekdayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = toLocalDateKey(dt.getTime());
      days.push({
        dateKey: key,
        weekday: weekdayNames[dt.getDay()],
        shortDate: `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`,
        trained: daySet.has(key),
      });
    }

    // Sequência consecutiva considerando hoje ou ontem como início ativo
    let streak = 0;
    const todayKey = toLocalDateKey(now.getTime());
    const startOffset = daySet.has(todayKey) ? 0 : 1;
    for (let i = startOffset; i < 60; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      if (daySet.has(toLocalDateKey(dt.getTime()))) {
        streak += 1;
      } else {
        break;
      }
    }

    const weekCount = days.filter((d) => d.trained).length;
    return { last7Days: days, currentStreak: streak, weekWorkoutsCount: weekCount };
  }, [workoutLogs]);

  const chartData = useMemo(() => {
    const sorted = [...weightHistory].sort((a, b) => a.dateKey.localeCompare(b.dateKey)).slice(-14);
    if (sorted.length === 0) {
      return {
        points: [{ dateKey: toLocalDateKey(Date.now()), weightKg: currentWeightKg }],
        deltaKg: 0,
      };
    }
    const first = sorted[0].weightKg;
    const last = sorted[sorted.length - 1].weightKg;
    return {
      points: sorted,
      deltaKg: Number((last - first).toFixed(1)),
    };
  }, [weightHistory, currentWeightKg]);

  const svgWidth = 540;
  const svgHeight = 190;
  const padX = 36;
  const padY = 24;

  const allValues = [...chartData.points.map((p) => p.weightKg), targetWeightKg];
  const minVal = Math.floor(Math.min(...allValues) - 2);
  const maxVal = Math.ceil(Math.max(...allValues) + 2);
  const range = Math.max(1, maxVal - minVal);

  const getY = (val: number) =>
    svgHeight - padY - ((val - minVal) / range) * (svgHeight - padY * 2);

  const getX = (idx: number, total: number) => {
    if (total <= 1) return svgWidth / 2;
    return padX + (idx / (total - 1)) * (svgWidth - padX * 2);
  };

  const targetY = getY(targetWeightKg);
  const polylinePoints = chartData.points
    .map((pt, idx) => `${getX(idx, chartData.points.length)},${getY(pt.weightKg)}`)
    .join(' ');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Gráfico de Evolução de Peso */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Evolução de Peso Corporal
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Últimos {chartData.points.length} registros · Meta alvo{' '}
              <span className="font-mono tabular-nums font-semibold text-slate-700">
                {targetWeightKg.toFixed(1)} kg
              </span>
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold font-mono tabular-nums">
            {chartData.deltaKg <= 0 ? (
              <TrendingDown className="w-4 h-4 text-emerald-700" />
            ) : (
              <TrendingUp className="w-4 h-4 text-amber-600" />
            )}
            <span className={chartData.deltaKg <= 0 ? 'text-emerald-700' : 'text-amber-700'}>
              {chartData.deltaKg > 0 ? `+${chartData.deltaKg.toFixed(1)}` : chartData.deltaKg.toFixed(1)} kg no período
            </span>
          </div>
        </div>

        <div className="mt-4 w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-44 sm:h-48"
            role="img"
            aria-label="Gráfico de evolução do peso corporal em relação à meta"
          >
            {/* Linhas de grade horizontais */}
            <line
              x1={padX}
              y1={padY}
              x2={svgWidth - padX}
              y2={padY}
              stroke="#E2E8F0"
              strokeWidth="1"
            />
            <line
              x1={padX}
              y1={svgHeight - padY}
              x2={svgWidth - padX}
              y2={svgHeight - padY}
              stroke="#E2E8F0"
              strokeWidth="1"
            />

            {/* Linha pontilhada da meta */}
            <line
              x1={padX}
              y1={targetY}
              x2={svgWidth - padX}
              y2={targetY}
              stroke="#059669"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <text
              x={svgWidth - padX}
              y={Math.max(14, targetY - 6)}
              textAnchor="end"
              className="fill-emerald-700 text-[10px] font-mono"
            >
              Meta {targetWeightKg.toFixed(1)} kg
            </text>

            {/* Curva de peso */}
            {chartData.points.length > 1 && (
              <polyline
                fill="none"
                stroke="#0F172A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />
            )}

            {/* Pontos */}
            {chartData.points.map((pt, idx) => {
              const cx = getX(idx, chartData.points.length);
              const cy = getY(pt.weightKg);
              const isLast = idx === chartData.points.length - 1;
              return (
                <g key={pt.dateKey}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isLast ? 5 : 3.5}
                    fill={isLast ? '#059669' : '#0F172A'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  {(idx === 0 || isLast || chartData.points.length <= 5) && (
                    <text
                      x={cx}
                      y={svgHeight - 6}
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px] font-mono"
                    >
                      {formatShortDate(pt.dateKey)}
                    </text>
                  )}
                </g>
              );
            })}

            <text x={4} y={padY + 4} className="fill-slate-400 text-[10px] font-mono">
              {maxVal}kg
            </text>
            <text x={4} y={svgHeight - padY + 4} className="fill-slate-400 text-[10px] font-mono">
              {minVal}kg
            </text>
          </svg>
        </div>

        <p className="text-xs text-slate-500 mt-2">
          Atualize seu peso diário no menu de Dieta para alimentar o gráfico automaticamente.
        </p>
      </div>

      {/* Sequência Semanal (Últimos 7 dias) */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Sequência Semanal
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Constância dos últimos 7 dias em casa
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm font-mono font-semibold text-emerald-700 tabular-nums">
              <Flame className="w-4 h-4 text-amber-600" />
              <span>{currentStreak} {currentStreak === 1 ? 'dia seguido' : 'dias seguidos'}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-7 gap-2">
            {last7Days.map((day) => (
              <div
                key={day.dateKey}
                className={`rounded-xl border p-2 flex flex-col items-center justify-center text-center min-h-[76px] ${
                  day.trained
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <span className="text-[11px] font-semibold">{day.weekday}</span>
                <div
                  className={`my-1.5 w-6 h-6 rounded-full flex items-center justify-center ${
                    day.trained ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {day.trained ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <span className="text-[10px] font-mono">-</span>
                  )}
                </div>
                <span className="text-[10px] font-mono tabular-nums">{day.shortDate}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span>Frequência semanal</span>
          <strong className="font-mono tabular-nums text-slate-900">
            {weekWorkoutsCount} de 7 dias treinados
          </strong>
        </div>
      </div>
    </div>
  );
}
