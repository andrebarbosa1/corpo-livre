import { Lock, ShieldCheck } from 'lucide-react';
import { HERO_WORKOUT_IMAGE } from '../data/exercises';
import { PWAInstallButton } from './PWAInstallButton';

interface LoginScreenProps {
  onGoogleLogin: () => Promise<boolean>;
  loading: boolean;
  error: string | null;
}

export function LoginScreen({ onGoogleLogin, loading, error }: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-sm">
        {/* Painel visual lateral discreto */}
        <div className="hidden md:block md:col-span-5 relative bg-slate-900">
          <img
            src={HERO_WORKOUT_IMAGE}
            alt="Treino com peso corporal em casa"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="font-display text-xl font-bold leading-snug">
              Treino com o peso do corpo e plano de emagrecimento
            </p>
            <p className="mt-1.5 text-xs text-slate-300">
              Acesso exclusivo para alunos cadastrados
            </p>
          </div>
        </div>

        {/* Área exclusiva de login */}
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-2xl font-bold tracking-tight text-slate-900">
              CorpoLivre
            </span>
            <PWAInstallButton />
          </div>

          <div className="mt-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="w-4 h-4" />
              <span>Acesso Seguro do Aluno</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              Entrar na sua conta
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Faça login com sua conta Google para acessar seus treinos em vídeo, cronômetro guiado, cardápio de emagrecimento e histórico pessoal.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={() => void onGoogleLogin()}
            className="mt-6 w-full min-h-[50px] px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-3 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 5.04c1.9 0 3.51.68 4.82 1.84l3.6-3.6C18.23 1.24 15.32 0 12 0 7.31 0 3.26 2.69 1.28 6.61l4.2 3.26C6.46 6.99 9.01 5.04 12 5.04z"
              />
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.03 3.66-5.02 3.66-8.73z"
              />
              <path
                fill="#FBBC05"
                d="M5.48 14.13c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29L1.28 6.29C.47 7.92 0 9.79 0 11.84s.47 3.92 1.28 5.55l4.2-3.26z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.76-2.91c-1.08.72-2.45 1.16-4.17 1.16-2.99 0-5.54-1.95-6.52-4.63l-4.2 3.26C3.26 21.31 7.31 24 12 24z"
              />
            </svg>
            <span>{loading ? 'Autenticando...' : 'Entrar com Google'}</span>
          </button>

          <div className="mt-6 pt-5 border-t border-slate-200 flex items-center gap-2.5 text-xs text-slate-500">
            <Lock className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Seus dados, peso e treinos ficam salvos apenas na sua conta · Gratuito</span>
          </div>
        </div>
      </div>
    </div>
  );
}
