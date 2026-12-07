export type ExerciseCategory = 'Peito & Braços' | 'Pernas & Glúteos' | 'Core & Abdômen' | 'HIIT & Cardio';
export type DifficultyLevel = 'Iniciante' | 'Intermediário' | 'Avançado';

export interface ExerciseVideo {
  id: string;
  name: string;
  category: ExerciseCategory;
  difficulty: DifficultyLevel;
  muscles: string;
  instructorLabel: string;
  videoUrl: string;
  clipSeconds: number;
  posterImage: string;
  defaultDurationSec: number;
  kcalPerMinute: number;
  summary: string;
  steps: string[];
  commonMistakes: string[];
  breathingTip: string;
}

export interface WorkoutStep {
  exerciseId: string;
  workSec: number;
  restSec: number;
}

export interface WorkoutProgram {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  level: DifficultyLevel;
  focus: string;
  estimatedKcal: number;
  rounds: number;
  coverImage: string;
  steps: WorkoutStep[];
}

export const HERO_WORKOUT_IMAGE = '/src/assets/images/hero_male_calisthenics_1796678617901.jpg';

export const EXERCISES: ExerciseVideo[] = [
  {
    id: 'flexao-classica',
    name: 'Flexão de Braço Clássica',
    category: 'Peito & Braços',
    difficulty: 'Iniciante',
    muscles: 'Peitoral, Tríceps e Ombros',
    instructorLabel: 'Demonstração masculina em casa',
    videoUrl: 'https://assets.mixkit.co/videos/5048/5048-360.mp4',
    clipSeconds: 12,
    posterImage: '/src/assets/images/male_pushup_form_1796678617469.jpg',
    defaultDurationSec: 40,
    kcalPerMinute: 8.5,
    summary: 'Movimento fundamental com o peso do corpo para fortalecer peito, ombros e tríceps sem qualquer aparelho.',
    steps: [
      'Apoie as mãos no chão um pouco mais abertas que a largura dos ombros, dedos apontando para frente.',
      'Mantenha o corpo alinhado da cabeça aos calcanhares, contraindo abdômen e glúteos.',
      'Desça controladamente com os cotovelos a cerca de 45 graus do tronco até o peito quase tocar o chão.',
      'Empurre o solo com firmeza estendendo os braços sem travar bruscamente os cotovelos.',
    ],
    commonMistakes: [
      'Deixar o quadril cair em direção ao chão por falta de contração abdominal.',
      'Abrir os cotovelos a 90 graus, sobrecarregando os ombros.',
    ],
    breathingTip: 'Inspire na descida controlada e expire com força ao empurrar o corpo para cima.',
  },
  {
    id: 'agachamento-livre',
    name: 'Agachamento Livre Corporal',
    category: 'Pernas & Glúteos',
    difficulty: 'Iniciante',
    muscles: 'Quadríceps, Glúteos e Posteriores',
    instructorLabel: 'Demonstração masculina em casa',
    videoUrl: 'https://assets.mixkit.co/videos/21273/21273-360.mp4',
    clipSeconds: 10,
    posterImage: '/src/assets/images/male_squat_form_1796678618311.jpg',
    defaultDurationSec: 45,
    kcalPerMinute: 9.0,
    summary: 'O exercício mais eficiente para pernas fortes e alto gasto calórico em casa, usando apenas a gravidade.',
    steps: [
      'Posicione os pés na largura dos ombros, pontas levemente voltadas para fora.',
      'Estenda os braços à frente para equilíbrio e mantenha o peito aberto.',
      'Empurre o quadril para trás e flexione os joelhos descendo até as coxas ficarem paralelas ao chão.',
      'Faça força pelos calcanhares e meio do pé para retornar à posição inicial.',
    ],
    commonMistakes: [
      'Deixar os joelhos fecharem para dentro durante a subida.',
      'Tirar os calcanhares do chão ou curvar a lombar no fundo do movimento.',
    ],
    breathingTip: 'Inspire fundo antes de descer, mantenha o abdômen firme e expire na subida.',
  },
  {
    id: 'prancha-isometrica',
    name: 'Prancha Isométrica no Solo',
    category: 'Core & Abdômen',
    difficulty: 'Iniciante',
    muscles: 'Abdômen Profundo, Lombar e Ombros',
    instructorLabel: 'Demonstração masculina na sala',
    videoUrl: 'https://assets.mixkit.co/videos/36813/36813-360.mp4',
    clipSeconds: 11,
    posterImage: '/src/assets/images/male_plank_form_1796678619176.jpg',
    defaultDurationSec: 40,
    kcalPerMinute: 6.5,
    summary: 'Estabiliza a coluna, protege as costas de quem trabalha sentado e fortalece todo o cinturão abdominal.',
    steps: [
      'Apoie os antebraços no chão com os cotovelos alinhados exatamente abaixo dos ombros.',
      'Estenda as pernas atrás apoiando as pontas dos pés, mantendo o corpo em linha reta.',
      'Contraia glúteos e puxe o umbigo em direção à coluna sem prender a respiração.',
      'Olhe para um ponto fixo no chão à frente das mãos para manter o pescoço neutro.',
    ],
    commonMistakes: [
      'Elevar demais o quadril formando um V invertido ou deixá-lo afundar.',
      'Prender o ar durante a isometria.',
    ],
    breathingTip: 'Respire de forma curta e contínua mantendo o abdômen travado o tempo todo.',
  },
  {
    id: 'burpee-completo',
    name: 'Burpee Completo Metabólico',
    category: 'HIIT & Cardio',
    difficulty: 'Avançado',
    muscles: 'Corpo Inteiro e Sistema Cardiovascular',
    instructorLabel: 'Demonstração masculina dinâmica',
    videoUrl: 'https://assets.mixkit.co/videos/11766/11766-360.mp4',
    clipSeconds: 10,
    posterImage: '/src/assets/images/male_burpee_hiit_1796678618682.jpg',
    defaultDurationSec: 40,
    kcalPerMinute: 13.5,
    summary: 'O rei da queima calórica rápida: integra agachamento, prancha, flexão e salto em segundos.',
    steps: [
      'Agache apoiando as duas mãos firmes no chão à frente dos pés.',
      'Salte com os dois pés para trás caindo em posição de prancha alta com controle.',
      'Execute uma flexão rápida (ou mantenha a prancha na versão adaptada) e puxe os pés de volta.',
      'Finalize com um salto vertical explosivo elevando os braços acima da cabeça.',
    ],
    commonMistakes: [
      'Desabar o quadril na hora de jogar os pés para trás.',
      'Aterrissar com os joelhos completamente travados após o salto.',
    ],
    breathingTip: 'Expire ao saltar para cima e recupere o ritmo ao apoiar as mãos.',
  },
  {
    id: 'escalador',
    name: 'Escalador (Mountain Climbers)',
    category: 'HIIT & Cardio',
    difficulty: 'Intermediário',
    muscles: 'Abdômen, Flexores de Quadril e Cardio',
    instructorLabel: 'Demonstração masculina no solo',
    videoUrl: 'https://assets.mixkit.co/videos/5388/5388-360.mp4',
    clipSeconds: 10,
    posterImage: '/src/assets/images/male_burpee_hiit_1796678618682.jpg',
    defaultDurationSec: 40,
    kcalPerMinute: 11.5,
    summary: 'Acelera os batimentos cardíacos em poucos segundos sem impacto alto e define a região abdominal.',
    steps: [
      'Entre em posição de prancha alta com mãos firmes abaixo dos ombros.',
      'Traga o joelho direito em direção ao peito mantendo o quadril baixo e estável.',
      'Alterne rapidamente levando a perna direita atrás enquanto puxa o joelho esquerdo à frente.',
      'Mantenha ritmo constante e controlado sem quicar o quadril para cima.',
    ],
    commonMistakes: [
      'Subir demais os quadris transformando o movimento em corrida inclinada.',
      'Deixar os ombros recuarem para trás da linha das mãos.',
    ],
    breathingTip: 'Mantenha cadência rítmica de expiração a cada duas trocas de perna.',
  },
  {
    id: 'afundo-alternado',
    name: 'Afundo Alternado em Casa',
    category: 'Pernas & Glúteos',
    difficulty: 'Iniciante',
    muscles: 'Quadríceps, Glúteos e Equilíbrio',
    instructorLabel: 'Demonstração masculina',
    videoUrl: 'https://assets.mixkit.co/videos/52101/52101-360.mp4',
    clipSeconds: 11,
    posterImage: '/src/assets/images/male_squat_form_1796678618311.jpg',
    defaultDurationSec: 45,
    kcalPerMinute: 8.5,
    summary: 'Trabalha cada perna de forma unilateral, corrigindo assimetrias e acelerando o gasto energético.',
    steps: [
      'Fique em pé com os pés na largura do quadril e tronco ereto.',
      'Dê um passo firme à frente e flexione ambos os joelhos até formar ângulos próximos de 90 graus.',
      'Evite que o joelho traseiro bata com força no chão.',
      'Empurre o solo com o pé da frente para retornar e alterne o lado.',
    ],
    commonMistakes: [
      'Dar um passo curto demais, jogando o joelho muito além da ponta do pé.',
      'Inclinar o tronco para frente perdendo estabilidade.',
    ],
    breathingTip: 'Inspire ao dar o passo e descer; expire ao empurrar o chão para retornar.',
  },
  {
    id: 'flexao-diamante',
    name: 'Flexão Diamante (Tríceps & Peito)',
    category: 'Peito & Braços',
    difficulty: 'Avançado',
    muscles: 'Tríceps, Peitoral Interno e Core',
    instructorLabel: 'Demonstração masculina intensa',
    videoUrl: 'https://assets.mixkit.co/videos/50761/50761-360.mp4',
    clipSeconds: 10,
    posterImage: '/src/assets/images/hero_male_calisthenics_1796678617901.jpg',
    defaultDurationSec: 35,
    kcalPerMinute: 9.2,
    summary: 'Variação intensa para braços definidos e força de empurrada sem halteres ou máquinas.',
    steps: [
      'Em posição de flexão, aproxime as mãos abaixo do centro do peito formando um triângulo com polegares e indicadores.',
      'Contraia fortemente abdômen e glúteos para manter a coluna neutra.',
      'Desça controladamente mantendo os cotovelos próximos ao corpo.',
      'Empurre o chão ativando tríceps e parte central do peitoral.',
    ],
    commonMistakes: [
      'Posicionar as mãos muito à frente do rosto em vez de alinhadas ao centro do peito.',
      'Perder o alinhamento lombar na subida.',
    ],
    breathingTip: 'Inspire descendo devagar e expire forte na extensão dos braços.',
  },
  {
    id: 'mergulho-cadeira',
    name: 'Mergulho no Banco ou Cadeira',
    category: 'Peito & Braços',
    difficulty: 'Iniciante',
    muscles: 'Tríceps e Deltóide Anterior',
    instructorLabel: 'Demonstração masculina em apoio',
    videoUrl: 'https://assets.mixkit.co/videos/40159/40159-360.mp4',
    clipSeconds: 12,
    posterImage: '/src/assets/images/male_pushup_form_1796678617469.jpg',
    defaultDurationSec: 40,
    kcalPerMinute: 7.5,
    summary: 'Usa apenas uma cadeira firme ou o sofá de casa para esculpir a parte posterior dos braços.',
    steps: [
      'Apoie as mãos na borda de uma cadeira estável ou sofá firme, dedos voltados para frente.',
      'Mantenha as costas próximas ao assento e estenda as pernas (ou flexione levemente os joelhos para facilitar).',
      'Desça dobrando os cotovelos para trás até atingir cerca de 90 graus.',
      'Empurre para cima estendendo os braços sem projetar os ombros às orelhas.',
    ],
    commonMistakes: [
      'Afastar o quadril demais do banco, forçando a articulação do ombro.',
      'Deixar os ombros encolhidos perto do pescoço.',
    ],
    breathingTip: 'Inspire na descida e expire ao estender os cotovelos.',
  },
  {
    id: 'abdominal-supra',
    name: 'Abdominal Supra Controlado',
    category: 'Core & Abdômen',
    difficulty: 'Iniciante',
    muscles: 'Reto Abdominal Superior',
    instructorLabel: 'Demonstração masculina em casa',
    videoUrl: 'https://assets.mixkit.co/videos/36811/36811-360.mp4',
    clipSeconds: 11,
    posterImage: '/src/assets/images/male_plank_form_1796678619176.jpg',
    defaultDurationSec: 40,
    kcalPerMinute: 6.2,
    summary: 'Execução curta e precisa focada em contração real do abdômen sem puxar o pescoço.',
    steps: [
      'Deite-se de costas com os joelhos flexionados e pés apoiados no chão.',
      'Apoie suavemente as pontas dos dedos atrás das orelhas ou cruze os braços no peito.',
      'Eleve os ombros do solo enrolando a coluna torácica e contraindo o abdômen por 1 segundo no topo.',
      'Desça de forma lenta sem relaxar totalmente a tensão abdominal.',
    ],
    commonMistakes: [
      'Puxar a cabeça com as mãos causando tensão cervical.',
      'Usar impulso das pernas ou subir até sentar completamente.',
    ],
    breathingTip: 'Solte todo o ar na subida para maximizar a contração abdominal.',
  },
  {
    id: 'burpee-polichinelo',
    name: 'Saltos Metabólicos (HIIT)',
    category: 'HIIT & Cardio',
    difficulty: 'Intermediário',
    muscles: 'Cardiorrespiratório, Pernas e Ombros',
    instructorLabel: 'Demonstração masculina cardio',
    videoUrl: 'https://assets.mixkit.co/videos/23919/23919-360.mp4',
    clipSeconds: 10,
    posterImage: '/src/assets/images/male_burpee_hiit_1796678618682.jpg',
    defaultDurationSec: 40,
    kcalPerMinute: 12.8,
    summary: 'Combinação dinâmica de saltos para elevar o gasto energético em minutos e acelerar a perda de gordura.',
    steps: [
      'Mantenha joelhos levemente flexionados e tronco ereto.',
      'Execute saltos contínuos coordenando braços e pernas com ritmo firme.',
      'Aterrisse sempre com a ponta dos pés absorvendo o impacto suavemente.',
    ],
    commonMistakes: [
      'Aterrissar com os pés pesados e joelhos travados fazendo barulho no chão.',
      'Prender a respiração durante a sequência.',
    ],
    breathingTip: 'Sincronize a expiração com cada salto mantendo o ritmo fluido.',
  },
];

export const WORKOUT_PROGRAMS: WorkoutProgram[] = [
  {
    id: 'expresso-matinal-10',
    title: 'Expresso Matinal Sem Academia',
    subtitle: 'Para quem tem apenas 10 minutos antes do trabalho. Ativa circulação, força básica e metabolismo.',
    durationMinutes: 10,
    level: 'Iniciante',
    focus: 'Corpo Inteiro · Baixo Impacto',
    estimatedKcal: 110,
    rounds: 2,
    coverImage: '/src/assets/images/hero_male_calisthenics_1796678617901.jpg',
    steps: [
      { exerciseId: 'agachamento-livre', workSec: 40, restSec: 20 },
      { exerciseId: 'flexao-classica', workSec: 35, restSec: 25 },
      { exerciseId: 'afundo-alternado', workSec: 40, restSec: 20 },
      { exerciseId: 'prancha-isometrica', workSec: 35, restSec: 25 },
      { exerciseId: 'abdominal-supra', workSec: 40, restSec: 20 },
    ],
  },
  {
    id: 'queima-hiit-15',
    title: 'Queima Metabólica HIIT 15 Min',
    subtitle: 'Protocolo intervalado intenso para máxima queima de gordura em casa sem esteira ou bicicleta.',
    durationMinutes: 15,
    level: 'Avançado',
    focus: 'Emagrecimento Rápido · HIIT',
    estimatedKcal: 195,
    rounds: 3,
    coverImage: '/src/assets/images/male_burpee_hiit_1796678618682.jpg',
    steps: [
      { exerciseId: 'burpee-completo', workSec: 40, restSec: 20 },
      { exerciseId: 'escalador', workSec: 45, restSec: 15 },
      { exerciseId: 'agachamento-livre', workSec: 45, restSec: 15 },
      { exerciseId: 'burpee-polichinelo', workSec: 40, restSec: 20 },
      { exerciseId: 'prancha-isometrica', workSec: 45, restSec: 15 },
    ],
  },
  {
    id: 'forca-superior-12',
    title: 'Peito, Braços e Abdômen em Casa',
    subtitle: 'Foco em membros superiores e definição usando apenas o chão e uma cadeira firme.',
    durationMinutes: 12,
    level: 'Intermediário',
    focus: 'Superiores & Core',
    estimatedKcal: 135,
    rounds: 3,
    coverImage: '/src/assets/images/male_pushup_form_1796678617469.jpg',
    steps: [
      { exerciseId: 'flexao-classica', workSec: 40, restSec: 20 },
      { exerciseId: 'mergulho-cadeira', workSec: 40, restSec: 20 },
      { exerciseId: 'flexao-diamante', workSec: 30, restSec: 30 },
      { exerciseId: 'abdominal-supra', workSec: 40, restSec: 20 },
    ],
  },
  {
    id: 'completo-20-min',
    title: 'Circuito Completo Peso Corporal 20 Min',
    subtitle: 'Substitui uma sessão inteira de academia combinando força muscular e picos cardiovasculares.',
    durationMinutes: 20,
    level: 'Intermediário',
    focus: 'Força + Definição Total',
    estimatedKcal: 245,
    rounds: 4,
    coverImage: '/src/assets/images/male_squat_form_1796678618311.jpg',
    steps: [
      { exerciseId: 'agachamento-livre', workSec: 45, restSec: 15 },
      { exerciseId: 'flexao-classica', workSec: 40, restSec: 20 },
      { exerciseId: 'escalador', workSec: 40, restSec: 20 },
      { exerciseId: 'afundo-alternado', workSec: 45, restSec: 15 },
      { exerciseId: 'prancha-isometrica', workSec: 40, restSec: 20 },
    ],
  },
];
