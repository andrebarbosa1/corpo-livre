import { useMemo, useState } from 'react';
import { Calculator, Check, Droplets, Scale, Utensils } from 'lucide-react';
import {
  calculateFatLossMacros,
  DIET_MEAL_IMAGE,
  DIET_PLANS,
} from '../data/dietPlans';
import type { DailyDietState, UserProfile } from '../hooks/useAuthAndData';
import { ShoppingListPanel } from './ShoppingListPanel';

interface DietMenuSectionProps {
  profile: UserProfile | null;
  dailyDiet: DailyDietState;
  isAuthenticated: boolean;
  onSaveDailyDiet: (next: DailyDietState) => Promise<void>;
  onSaveCalorieGoal: (updates: {
    currentWeightKg: number;
    dailyCalorieTarget: number;
    dailyWaterTargetMl: number;
  }) => Promise<void>;
  onRequestLogin: () => void;
}

export function DietMenuSection({
  profile,
  dailyDiet,
  isAuthenticated,
  onSaveDailyDiet,
  onSaveCalorieGoal,
  onRequestLogin,
}: DietMenuSectionProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(dailyDiet.dietPlanId || DIET_PLANS[0].id);
  const [calcWeight, setCalcWeight] = useState<number>(profile?.currentWeightKg ?? dailyDiet.weightKg ?? 82);
  const [calcHeight, setCalcHeight] = useState<number>(175);
  const [calcAge, setCalcAge] = useState<number>(32);
  const [calcSex, setCalcSex] = useState<'masculino' | 'feminino'>('masculino');
  const [calcActivity, setCalcActivity] = useState<number>(1.375);
  const [savedNotice, setSavedNotice] = useState(false);

  const activePlan = useMemo(
    () => DIET_PLANS.find((p) => p.id === selectedPlanId) ?? DIET_PLANS[0],
    [selectedPlanId]
  );

  const calcResult = useMemo(
    () =>
      calculateFatLossMacros({
        weightKg: calcWeight,
        heightCm: calcHeight,
        age: calcAge,
        sex: calcSex,
        activityFactor: calcActivity,
      }),
    [calcWeight, calcHeight, calcAge, calcSex, calcActivity]
  );

  const waterTarget = profile?.dailyWaterTargetMl ?? calcResult.waterMl;
  const calorieTarget = profile?.dailyCalorieTarget ?? activePlan.targetKcal;

  const handleToggleMeal = async (mealId: string) => {
    const exists = dailyDiet.completedMealIds.includes(mealId);
    const nextIds = exists
      ? dailyDiet.completedMealIds.filter((id) => id !== mealId)
      : [...dailyDiet.completedMealIds, mealId].slice(0, 10);

    const nextCalories = activePlan.meals
      .filter((m) => nextIds.includes(m.id))
      .reduce((acc, m) => acc + m.kcal, 0);

    await onSaveDailyDiet({
      ...dailyDiet,
      dietPlanId: activePlan.id,
      completedMealIds: nextIds,
      caloriesConsumed: nextCalories,
    });
  };

  const handleAdjustWater = async (deltaMl: number) => {
    const nextWater = Math.min(8000, Math.max(0, dailyDiet.waterMl + deltaMl));
    await onSaveDailyDiet({
      ...dailyDiet,
      dietPlanId: activePlan.id,
      waterMl: nextWater,
    });
  };

  const handleWeightChange = async (newWeight: number) => {
    const clamped = Math.min(300, Math.max(30, newWeight));
    setCalcWeight(clamped);
    await onSaveDailyDiet({
      ...dailyDiet,
      dietPlanId: activePlan.id,
      weightKg: clamped,
    });
  };

  const handleApplyMacroTarget = async () => {
    if (!isAuthenticated) {
      onRequestLogin();
      return;
    }
    await onSaveCalorieGoal({
      currentWeightKg: calcWeight,
      dailyCalorieTarget: calcResult.targetKcal,
      dailyWaterTargetMl: calcResult.waterMl,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const waterPct = Math.min(100, Math.round((dailyDiet.waterMl / waterTarget) * 100));
  const caloriePct = Math.min(100, Math.round((dailyDiet.caloriesConsumed / calorieTarget) * 100));

  return (
    <section id="dieta" className="py-10 sm:py-14 bg-white min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-emerald-700 tracking-wide">
              Emagrecimento com Dieta Prática · Sem Restrições Extremas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2 text-balance">
              Cardápios de emagrecimento para quem não tem tempo
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
              Calcule seu déficit calórico seguro e siga cardápios brasileiros simples de preparar em até 15 minutos, combinados aos treinos com o peso do corpo.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <img
                src={DIET_MEAL_IMAGE}
                alt="Refeição balanceada para emagrecimento com frango grelhado, arroz integral, feijão e vegetais"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Painel de metas diárias e calculadora */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Calculadora de Déficit Calórico */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Calculator className="w-5 h-5 text-emerald-700" />
              <h3 className="font-display text-lg font-bold text-slate-900">
                Calculadora de Déficit Calórico
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-medium text-slate-700">Peso atual (kg)</span>
                <input
                  type="number"
                  min={40}
                  max={250}
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(Number(e.target.value) || 70)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-700">Altura (cm)</span>
                <input
                  type="number"
                  min={130}
                  max={230}
                  value={calcHeight}
                  onChange={(e) => setCalcHeight(Number(e.target.value) || 175)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-700">Idade</span>
                <input
                  type="number"
                  min={16}
                  max={90}
                  value={calcAge}
                  onChange={(e) => setCalcAge(Number(e.target.value) || 30)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-slate-700">Perfil biológico</span>
                <select
                  value={calcSex}
                  onChange={(e) => setCalcSex(e.target.value as 'masculino' | 'feminino')}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="masculino">Masculino</option>
                  <option value="feminino">Feminino</option>
                </select>
              </label>
            </div>

            <label className="block mt-3">
              <span className="text-xs font-medium text-slate-700">Frequência de treino em casa</span>
              <select
                value={calcActivity}
                onChange={(e) => setCalcActivity(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value={1.2}>Sedentário (iniciando agora)</option>
                <option value={1.375}>3 a 4 treinos rápidos por semana</option>
                <option value={1.55}>5 a 6 treinos por semana</option>
              </select>
            </label>

            <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-500">Meta para emagrecer</span>
                <p className="font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
                  {calcResult.targetKcal} kcal
                </p>
                <span className="text-xs text-slate-500">Gasto estimado: {calcResult.tdee} kcal</span>
              </div>
              <div className="text-xs text-slate-600 space-y-1 font-mono tabular-nums">
                <div>Proteína: <strong className="text-slate-900">{calcResult.proteinG}g</strong></div>
                <div>Carboidratos: <strong className="text-slate-900">{calcResult.carbsG}g</strong></div>
                <div>Gorduras: <strong className="text-slate-900">{calcResult.fatG}g</strong></div>
                <div>Água: <strong className="text-slate-900">{calcResult.waterMl} ml</strong></div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyMacroTarget}
              className="mt-5 w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {savedNotice
                ? 'Meta salva no seu perfil'
                : isAuthenticated
                ? 'Aplicar meta no meu perfil seguro'
                : 'Entrar para salvar esta meta'}
            </button>
          </div>

          {/* Cardápios + Checklist de Refeições & Hidratação */}
          <div className="lg:col-span-7 space-y-6">
            {/* Controle rápido do dia */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Calorias marcadas hoje</span>
                  <Utensils className="w-4 h-4 text-emerald-700" />
                </div>
                <p className="mt-1.5 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  {dailyDiet.caloriesConsumed} / {calorieTarget}
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-emerald-600 transition-all" style={{ width: `${caloriePct}%` }} />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Hidratação diária</span>
                  <Droplets className="w-4 h-4 text-sky-600" />
                </div>
                <p className="mt-1.5 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  {dailyDiet.waterMl} / {waterTarget} ml
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAdjustWater(250)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold cursor-pointer"
                  >
                    +250ml
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAdjustWater(500)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold cursor-pointer"
                  >
                    +500ml
                  </button>
                  <span className="text-xs font-mono text-slate-500 tabular-nums ml-auto">{waterPct}%</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Peso registrado hoje</span>
                  <Scale className="w-4 h-4 text-slate-700" />
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min={30}
                    max={300}
                    aria-label="Peso corporal de hoje em kg"
                    value={dailyDiet.weightKg}
                    onChange={(e) => void handleWeightChange(Number(e.target.value) || 80)}
                    className="w-24 rounded-lg border border-slate-200 px-2.5 py-1 font-mono text-lg font-semibold text-slate-900 tabular-nums"
                  />
                  <span className="text-sm text-slate-600">kg</span>
                </div>
              </div>
            </div>

            {/* Seletor de Protocolo Alimentar */}
            <div>
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
                {DIET_PLANS.map((plan) => {
                  const active = plan.id === activePlan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors min-h-[40px] cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {plan.name} · {plan.targetKcal} kcal
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-sm text-slate-600">
                {activePlan.tagline} — <strong className="text-slate-900">{activePlan.bestFor}.</strong>
              </p>
            </div>

            {/* Lista de Refeições do Cardápio */}
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
              {activePlan.meals.map((meal) => {
                const isDone = dailyDiet.completedMealIds.includes(meal.id);
                return (
                  <div key={meal.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-emerald-700">{meal.slot}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{meal.timeHint}</span>
                        <span aria-hidden="true">·</span>
                        <span>Preparo em {meal.prepMinutes} min</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-slate-700 font-medium">
                          {meal.kcal} kcal ({meal.proteinG}g prot)
                        </span>
                      </div>
                      <h4 className="font-display text-base font-bold text-slate-900 mt-1">
                        {meal.title}
                      </h4>
                      <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        {meal.foods.map((food, idx) => (
                          <li key={idx}>• {food}</li>
                        ))}
                      </ul>
                      <p className="mt-2.5 text-xs text-slate-500">
                        <strong className="text-slate-700">Troca rápida:</strong> {meal.practicalSwap}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleToggleMeal(meal.id)}
                      className={`shrink-0 min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      <span>{isDone ? 'Refeição feita' : 'Marcar feita'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Lista de compras automática vinculada ao cardápio selecionado */}
        <ShoppingListPanel plan={activePlan} />
      </div>
    </section>
  );
}
