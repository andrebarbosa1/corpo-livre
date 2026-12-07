import { useEffect, useMemo, useState } from 'react';
import { Check, ClipboardCheck, Copy, RotateCcw, ShoppingCart } from 'lucide-react';
import {
  SHOPPING_LISTS_BY_PLAN,
  type DietPlan,
  type ShoppingAisle,
  type ShoppingItem,
} from '../data/dietPlans';

interface ShoppingListPanelProps {
  plan: DietPlan;
}

const STORAGE_KEY = 'corpolivre_shopping_checked_v1';

function formatQuantity(baseQty: number, people: number): string {
  const scaled = baseQty * people;
  if (Number.isInteger(scaled)) return String(scaled);
  return scaled.toFixed(1).replace('.0', '');
}

export function ShoppingListPanel({ plan }: ShoppingListPanelProps) {
  const [peopleCount, setPeopleCount] = useState<1 | 2>(1);
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignora erro de armazenamento privado
    }
  }, [checkedIds]);

  const items = useMemo(() => SHOPPING_LISTS_BY_PLAN[plan.id] ?? [], [plan.id]);

  const groupedAisles = useMemo(() => {
    const order: ShoppingAisle[] = [
      'Proteínas & Ovos',
      'Grãos & Carboidratos',
      'Hortifrúti',
      'Laticínios & Despensa',
    ];
    return order
      .map((aisle) => ({
        aisle,
        items: items.filter((item) => item.aisle === aisle),
      }))
      .filter((group) => group.items.length > 0);
  }, [items]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetPlanChecks = () => {
    const planItemIds = new Set(items.map((it) => it.id));
    setCheckedIds((prev) => prev.filter((id) => !planItemIds.has(id)));
  };

  const handleCopyList = async () => {
    const lines: string[] = [
      `Lista de Compras (7 dias · ${peopleCount} ${peopleCount === 1 ? 'pessoa' : 'pessoas'}) — ${plan.name}`,
      '',
    ];
    for (const group of groupedAisles) {
      lines.push(group.aisle.toUpperCase());
      for (const item of group.items) {
        const mark = checkedIds.includes(item.id) ? '[x]' : '[ ]';
        lines.push(`${mark} ${item.name} — ${formatQuantity(item.baseQty, peopleCount)} ${item.unit}`);
      }
      lines.push('');
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback caso clipboard seja bloqueado
    }
  };

  const checkedInPlanCount = items.filter((it) => checkedIds.includes(it.id)).length;

  return (
    <div className="mt-10 border border-slate-200 rounded-2xl bg-slate-50 p-5 sm:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <ShoppingCart className="w-4 h-4" />
            <span>Lista de Compras Automática (7 dias)</span>
          </div>
          <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
            Mercado da Semana · {plan.name}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
            {checkedInPlanCount} de {items.length} itens separados no carrinho ou despensa
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
            <button
              type="button"
              onClick={() => setPeopleCount(1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] cursor-pointer ${
                peopleCount === 1 ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              1 pessoa
            </button>
            <button
              type="button"
              onClick={() => setPeopleCount(2)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] cursor-pointer ${
                peopleCount === 2 ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              2 pessoas
            </button>
          </div>

          <button
            type="button"
            onClick={() => void handleCopyList()}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            {copied ? <ClipboardCheck className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Lista copiada' : 'Copiar lista'}</span>
          </button>

          {checkedInPlanCount > 0 && (
            <button
              type="button"
              onClick={handleResetPlanChecks}
              aria-label="Desmarcar todos os itens da lista"
              className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpar</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
        {groupedAisles.map((group) => (
          <div key={group.aisle} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50/70">
              <h4 className="text-xs font-bold text-slate-900">{group.aisle}</h4>
            </div>
            <div className="divide-y divide-slate-100">
              {group.items.map((item: ShoppingItem) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-4 py-3 min-h-[46px] flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span
                        className={`text-sm truncate ${
                          isChecked ? 'line-through text-slate-400' : 'text-slate-800 font-medium'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-500 whitespace-nowrap shrink-0">
                      {formatQuantity(item.baseQty, peopleCount)} {item.unit}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
