import { Dumbbell, Flame, LogOut, ShieldCheck, UserCheck, Utensils, Video } from 'lucide-react';
import type { User } from '../firebase';

export type AppSection = 'treinos' | 'videos' | 'dieta' | 'progresso';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  user: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  user,
  onOpenAuth,
  onLogout,
}: NavbarProps) {
  const navItems: { id: AppSection; label: string }[] = [
    { id: 'treinos', label: 'Treinos' },
    { id: 'videos', label: 'Exercícios em Vídeo' },
    { id: 'dieta', label: 'Emagrecimento & Dieta' },
    { id: 'progresso', label: 'Meu Progresso' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark em uma linha */}
          <button
            type="button"
            onClick={() => onNavigate('treinos')}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            CorpoLivre
          </button>

          {/* Zona 2: Links de navegação concisos em linha única */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-slate-900 border-emerald-600'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: 1 ação primária */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('progresso')}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[40px] cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 text-emerald-700" />
                  <span className="max-w-[110px] truncate">
                    {user.displayName?.split(' ')[0] || 'Minha Conta'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  aria-label="Sair da conta"
                  title="Sair da conta"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[40px] cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Login Seguro</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Barra inferior mobile respeitando limite <= 15% da altura */}
      <nav
        aria-label="Menu rápido mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200"
      >
        <div className="grid grid-cols-4 h-14 items-center">
          <button
            type="button"
            onClick={() => onNavigate('treinos')}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] text-[11px] font-medium ${
              activeSection === 'treinos' ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            <Dumbbell className="w-5 h-5 mb-0.5" />
            <span>Treinos</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('videos')}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] text-[11px] font-medium ${
              activeSection === 'videos' ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            <Video className="w-5 h-5 mb-0.5" />
            <span>Vídeos</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dieta')}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] text-[11px] font-medium ${
              activeSection === 'dieta' ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            <Utensils className="w-5 h-5 mb-0.5" />
            <span>Dieta</span>
          </button>
          <button
            type="button"
            onClick={() => (user ? onNavigate('progresso') : onOpenAuth())}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] text-[11px] font-medium ${
              activeSection === 'progresso' ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            <Flame className="w-5 h-5 mb-0.5" />
            <span>{user ? 'Progresso' : 'Entrar'}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
