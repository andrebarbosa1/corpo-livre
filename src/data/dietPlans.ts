export interface DietMeal {
  id: string;
  slot: string;
  timeHint: string;
  title: string;
  prepMinutes: number;
  kcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  foods: string[];
  practicalSwap: string;
}

export interface DietPlan {
  id: string;
  name: string;
  tagline: string;
  targetKcal: number;
  proteinTotalG: number;
  carbsTotalG: number;
  fatTotalG: number;
  bestFor: string;
  meals: DietMeal[];
}

export const DIET_MEAL_IMAGE = '/src/assets/images/diet_fatloss_meal_1796678618332.jpg';

export const DIET_PLANS: DietPlan[] = [
  {
    id: 'deficit-moderado-1650',
    name: 'Déficit Brasileiro Equilibrado',
    tagline: 'Comida de verdade do dia a dia sem cortar arroz e feijão, ajustada para secar com energia.',
    targetKcal: 1650,
    proteinTotalG: 138,
    carbsTotalG: 152,
    fatTotalG: 50,
    bestFor: 'Emagrecimento sustentável sem passar fome',
    meals: [
      {
        id: 'mod-cafe',
        slot: 'Café da Manhã',
        timeHint: '07:30',
        title: 'Ovos Mexidos com Pão Integral e Fruta',
        prepMinutes: 6,
        kcal: 360,
        proteinG: 22,
        carbsG: 34,
        fatG: 14,
        foods: [
          '3 ovos inteiros mexidos com fio mínimo de azeite',
          '1 fatia de pão 100% integral ou tapioca média (30g)',
          '1 banana pequena ou 1 fatia de mamão',
          'Café preto ou chá sem açúcar',
        ],
        practicalSwap: 'Sem tempo? Troque por 170g de iogurte natural desnatado + 2 colheres de aveia + 1 banana.',
      },
      {
        id: 'mod-almoco',
        slot: 'Almoço',
        timeHint: '12:30',
        title: 'Prato Brasileiro Proteico de Emagrecimento',
        prepMinutes: 15,
        kcal: 540,
        proteinG: 46,
        carbsG: 56,
        fatG: 13,
        foods: [
          '150g de peito de frango grelhado ou patinho moído',
          '3 colheres de sopa de arroz integral ou branco (90g)',
          '1 concha rasa de feijão preto ou carioca (80g)',
          'Salada à vontade de folhas verdes, tomate e pepino com limão',
        ],
        practicalSwap: 'Pode substituir o frango por 160g de tilápia grelhada ou 2 latas de atum em água.',
      },
      {
        id: 'mod-lanche',
        slot: 'Lanche da Tarde',
        timeHint: '16:30',
        title: 'Iogurte Proteico com Aveia e Maçã',
        prepMinutes: 3,
        kcal: 290,
        proteinG: 24,
        carbsG: 32,
        fatG: 7,
        foods: [
          '1 pote (170g) de iogurte natural ou skyr desnatado',
          '2 colheres de sopa de aveia em flocos',
          '1 maçã média picada com canela em pó',
        ],
        practicalSwap: 'Alternativa salgada: 2 fatias de pão integral com 60g de frango desfiado ou queijo cottage.',
      },
      {
        id: 'mod-jantar',
        slot: 'Jantar',
        timeHint: '20:00',
        title: 'Frango ou Carne Magra com Batata-Doce e Legumes',
        prepMinutes: 12,
        kcal: 460,
        proteinG: 46,
        carbsG: 30,
        fatG: 16,
        foods: [
          '150g de filé de frango ou omelete de 3 ovos + 2 claras',
          '100g de batata-doce cozida ou abóbora cabotiá',
          'Brócolis, abobrinha ou vagem refogados + 1/4 de abacate',
        ],
        practicalSwap: 'Para dias corridos: faça uma sopa cremosa de abóbora com frango desfiado.',
      },
    ],
  },
  {
    id: 'low-carb-pratico-1500',
    name: 'Low-Carb Prático Anti-Inchaço',
    tagline: 'Reduz retenção de líquidos rapidamente mantendo alta saciedade com proteínas e vegetais.',
    targetKcal: 1500,
    proteinTotalG: 142,
    carbsTotalG: 86,
    fatTotalG: 62,
    bestFor: 'Desinchar rápido e controlar picos de apetite',
    meals: [
      {
        id: 'lc-cafe',
        slot: 'Café da Manhã',
        timeHint: '08:00',
        title: 'Omelete Cremosa com Queijo Branco e Café',
        prepMinutes: 5,
        kcal: 340,
        proteinG: 26,
        carbsG: 6,
        fatG: 23,
        foods: [
          '3 ovos inteiros batidos com orégano e tomate picado',
          '40g de queijo minas frescal ou cottage',
          'Café preto sem açúcar',
        ],
        practicalSwap: 'Ovos cozidos preparados na noite anterior economizam 5 minutos pela manhã.',
      },
      {
        id: 'lc-almoco',
        slot: 'Almoço',
        timeHint: '12:30',
        title: 'Bowl de Carne Magra, Abóbora e Folhas',
        prepMinutes: 15,
        kcal: 490,
        proteinG: 48,
        carbsG: 28,
        fatG: 19,
        foods: [
          '170g de patinho moído ou sobrecoxa sem pele grelhada',
          '120g de abóbora assada ou purê de couve-flor',
          'Mix de rúcula, alface, tomate cereja e 1 colher de azeite extra virgem',
        ],
        practicalSwap: 'Substitua a carne por 180g de peito de frango em cubos com páprica.',
      },
      {
        id: 'lc-lanche',
        slot: 'Lanche da Tarde',
        timeHint: '16:30',
        title: 'Morangos com Castanhas e Ovo Cozido',
        prepMinutes: 3,
        kcal: 240,
        proteinG: 18,
        carbsG: 18,
        fatG: 11,
        foods: [
          '150g de morangos ou 1 pera pequena',
          '2 ovos cozidos ou 150g de iogurte natural sem açúcar',
          '3 castanhas-do-pará ou 10 amêndoas',
        ],
        practicalSwap: 'Pode trocar por 1 fatia média de melão + 100g de queijo cottage.',
      },
      {
        id: 'lc-jantar',
        slot: 'Jantar',
        timeHint: '20:00',
        title: 'Salmão ou Tilápia com Legumes Salteados',
        prepMinutes: 12,
        kcal: 430,
        proteinG: 50,
        carbsG: 34,
        fatG: 9,
        foods: [
          '180g de tilápia ou filé de frango na frigideira',
          '150g de brócolis, cenoura e vagem no vapor',
          'Salada verde com limão e ervas',
        ],
        practicalSwap: 'Frango grelhado temperado com limão e alho é opção mais econômica.',
      },
    ],
  },
  {
    id: 'rotina-corrida-1850',
    name: 'Rotina Corrida Alta Energia',
    tagline: 'Cardápio de montagem em até 10 minutos para quem trabalha fora e treina em casa à noite.',
    targetKcal: 1850,
    proteinTotalG: 150,
    carbsTotalG: 190,
    fatTotalG: 54,
    bestFor: 'Quem treina pesado em casa e tem rotina corrida',
    meals: [
      {
        id: 'rc-cafe',
        slot: 'Café da Manhã',
        timeHint: '07:00',
        title: 'Vitamina Expressa Proteica com Aveia',
        prepMinutes: 4,
        kcal: 420,
        proteinG: 28,
        carbsG: 54,
        fatG: 10,
        foods: [
          '250ml de leite desnatado ou bebida vegetal proteica',
          '1 banana madura + 3 colheres de aveia em flocos',
          '1 colher de chá de pasta de amendoim + 2 ovos cozidos à parte',
        ],
        practicalSwap: 'Se preferir mastigar, faça panqueca de banana com 2 ovos e 2 colheres de aveia.',
      },
      {
        id: 'rc-almoco',
        slot: 'Almoço',
        timeHint: '12:30',
        title: 'Marmita Inteligente de Frango, Arroz e Feijão',
        prepMinutes: 10,
        kcal: 610,
        proteinG: 48,
        carbsG: 68,
        fatG: 15,
        foods: [
          '160g de frango em tiras acebolado',
          '4 colheres de sopa de arroz integral (120g)',
          '1 concha média de feijão (100g)',
          'Cenoura ralada, beterraba e folhas com 1 colher de azeite',
        ],
        practicalSwap: 'Funciona perfeitamente em restaurante self-service mantendo a proporção do prato.',
      },
      {
        id: 'rc-lanche',
        slot: 'Pré-Treino Rápido',
        timeHint: '17:30',
        title: 'Sanduíche Natural Proteico',
        prepMinutes: 5,
        kcal: 340,
        proteinG: 28,
        carbsG: 36,
        fatG: 9,
        foods: [
          '2 fatias de pão integral',
          '90g de frango desfiado ou atum drenado',
          '1 colher de requeijão light + tomate e alface',
        ],
        practicalSwap: 'Opção doce rápida: 1 banana amassada com 2 colheres de aveia e canela.',
      },
      {
        id: 'rc-jantar',
        slot: 'Jantar Pós-Treino',
        timeHint: '20:30',
        title: 'Patinho Moído com Mandioca ou Batata-Doce',
        prepMinutes: 12,
        kcal: 480,
        proteinG: 46,
        carbsG: 32,
        fatG: 20,
        foods: [
          '160g de patinho moído refogado com alho e cebola',
          '120g de batata-doce ou aipim cozido',
          'Salada de rúcula, tomate cereja e 1/4 de abacate',
        ],
        practicalSwap: 'Pode substituir por 2 wraps integrais recheados com frango e salada.',
      },
    ],
  },
];

export interface CalorieCalculationInput {
  weightKg: number;
  heightCm: number;
  age: number;
  sex: 'masculino' | 'feminino';
  activityFactor: number;
}

export interface CalorieCalculationResult {
  bmr: number;
  tdee: number;
  targetKcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  waterMl: number;
}

export function calculateFatLossMacros(input: CalorieCalculationInput): CalorieCalculationResult {
  const safeWeight = Math.min(250, Math.max(40, input.weightKg));
  const safeHeight = Math.min(230, Math.max(130, input.heightCm));
  const safeAge = Math.min(90, Math.max(16, input.age));

  const base = 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge;
  const bmr = Math.round(input.sex === 'masculino' ? base + 5 : base - 161);
  const tdee = Math.round(bmr * input.activityFactor);

  // Déficit seguro de ~450 kcal sem baixar de piso saudável
  const minFloor = input.sex === 'masculino' ? 1450 : 1250;
  const targetKcal = Math.max(minFloor, Math.round((tdee - 450) / 10) * 10);

  // Distribuição proteica alta para preservar massa magra no emagrecimento
  const proteinG = Math.round(safeWeight * 1.8);
  const fatG = Math.round((targetKcal * 0.25) / 9);
  const remainingKcal = Math.max(200, targetKcal - proteinG * 4 - fatG * 9);
  const carbsG = Math.round(remainingKcal / 4);
  const waterMl = Math.min(4500, Math.max(1800, Math.round((safeWeight * 35) / 50) * 50));

  return { bmr, tdee, targetKcal, proteinG, carbsG, fatG, waterMl };
}

export type ShoppingAisle =
  | 'Proteínas & Ovos'
  | 'Grãos & Carboidratos'
  | 'Hortifrúti'
  | 'Laticínios & Despensa';

export interface ShoppingItem {
  id: string;
  name: string;
  aisle: ShoppingAisle;
  baseQty: number;
  unit: string;
}

export const SHOPPING_LISTS_BY_PLAN: Record<string, ShoppingItem[]> = {
  'deficit-moderado-1650': [
    { id: 'mod-ovos', name: 'Ovos inteiros', aisle: 'Proteínas & Ovos', baseQty: 24, unit: 'unidades' },
    { id: 'mod-frango', name: 'Peito de frango (filé)', aisle: 'Proteínas & Ovos', baseQty: 2.1, unit: 'kg' },
    { id: 'mod-arroz', name: 'Arroz integral ou branco', aisle: 'Grãos & Carboidratos', baseQty: 1, unit: 'kg' },
    { id: 'mod-feijao', name: 'Feijão preto ou carioca', aisle: 'Grãos & Carboidratos', baseQty: 1, unit: 'kg' },
    { id: 'mod-pao', name: 'Pão 100% integral', aisle: 'Grãos & Carboidratos', baseQty: 1, unit: 'pacote' },
    { id: 'mod-aveia', name: 'Aveia em flocos', aisle: 'Grãos & Carboidratos', baseQty: 300, unit: 'g' },
    { id: 'mod-batata', name: 'Batata-doce', aisle: 'Hortifrúti', baseQty: 800, unit: 'g' },
    { id: 'mod-banana', name: 'Bananas', aisle: 'Hortifrúti', baseQty: 7, unit: 'unidades' },
    { id: 'mod-maca', name: 'Maçãs', aisle: 'Hortifrúti', baseQty: 7, unit: 'unidades' },
    { id: 'mod-salada', name: 'Folhas verdes, tomate, pepino e brócolis', aisle: 'Hortifrúti', baseQty: 2, unit: 'kits semanais' },
    { id: 'mod-abacate', name: 'Abacate médio', aisle: 'Hortifrúti', baseQty: 2, unit: 'unidades' },
    { id: 'mod-iogurte', name: 'Iogurte natural desnatado (170g)', aisle: 'Laticínios & Despensa', baseQty: 7, unit: 'potes' },
  ],
  'low-carb-pratico-1500': [
    { id: 'lc-ovos', name: 'Ovos inteiros', aisle: 'Proteínas & Ovos', baseQty: 30, unit: 'unidades' },
    { id: 'lc-patinho', name: 'Patinho moído ou frango', aisle: 'Proteínas & Ovos', baseQty: 1.2, unit: 'kg' },
    { id: 'lc-tilapia', name: 'Filé de tilápia ou frango', aisle: 'Proteínas & Ovos', baseQty: 1.3, unit: 'kg' },
    { id: 'lc-queijo', name: 'Queijo minas frescal ou cottage', aisle: 'Laticínios & Despensa', baseQty: 300, unit: 'g' },
    { id: 'lc-castanha', name: 'Castanha-do-pará ou amêndoas', aisle: 'Laticínios & Despensa', baseQty: 150, unit: 'g' },
    { id: 'lc-azeite', name: 'Azeite extra virgem', aisle: 'Laticínios & Despensa', baseQty: 1, unit: 'frasco' },
    { id: 'lc-abobora', name: 'Abóbora cabotiá', aisle: 'Hortifrúti', baseQty: 900, unit: 'g' },
    { id: 'lc-morango', name: 'Morangos frescos ou congelados', aisle: 'Hortifrúti', baseQty: 3, unit: 'bandejas' },
    { id: 'lc-legumes', name: 'Brócolis, vagem, rúcula e tomate cereja', aisle: 'Hortifrúti', baseQty: 2, unit: 'kits semanais' },
  ],
  'rotina-corrida-1850': [
    { id: 'rc-ovos', name: 'Ovos inteiros', aisle: 'Proteínas & Ovos', baseQty: 18, unit: 'unidades' },
    { id: 'rc-frango', name: 'Peito de frango', aisle: 'Proteínas & Ovos', baseQty: 1.8, unit: 'kg' },
    { id: 'rc-patinho', name: 'Patinho moído magro', aisle: 'Proteínas & Ovos', baseQty: 1.2, unit: 'kg' },
    { id: 'rc-arroz', name: 'Arroz integral', aisle: 'Grãos & Carboidratos', baseQty: 1, unit: 'kg' },
    { id: 'rc-feijao', name: 'Feijão', aisle: 'Grãos & Carboidratos', baseQty: 1, unit: 'kg' },
    { id: 'rc-pao', name: 'Pão integral', aisle: 'Grãos & Carboidratos', baseQty: 1, unit: 'pacote' },
    { id: 'rc-aveia', name: 'Aveia em flocos', aisle: 'Grãos & Carboidratos', baseQty: 400, unit: 'g' },
    { id: 'rc-batata', name: 'Batata-doce ou mandioca', aisle: 'Hortifrúti', baseQty: 900, unit: 'g' },
    { id: 'rc-banana', name: 'Bananas', aisle: 'Hortifrúti', baseQty: 7, unit: 'unidades' },
    { id: 'rc-salada', name: 'Rúcula, alface, tomate, cenoura e abacate', aisle: 'Hortifrúti', baseQty: 2, unit: 'kits semanais' },
    { id: 'rc-leite', name: 'Leite desnatado ou bebida proteica', aisle: 'Laticínios & Despensa', baseQty: 2, unit: 'litros' },
    { id: 'rc-requeijao', name: 'Requeijão light e pasta de amendoim', aisle: 'Laticínios & Despensa', baseQty: 1, unit: 'unidade cada' },
  ],
};

