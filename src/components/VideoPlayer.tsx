import { useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Video } from 'lucide-react';
import type { ExerciseVideo } from '../data/exercises';

interface VideoPlayerProps {
  exercise: ExerciseVideo;
  compact?: boolean;
}

export function VideoPlayer({ exercise, compact = false }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const handleTogglePlay = async () => {
    const el = videoRef.current;
    if (!el || videoFailed) return;
    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setVideoFailed(true);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleRestart = async () => {
    const el = videoRef.current;
    if (!el || videoFailed) return;
    el.currentTime = 0;
    try {
      await el.play();
      setIsPlaying(true);
    } catch {
      setVideoFailed(true);
    }
  };

  return (
    <div className="w-full">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-900 border border-slate-200">
        {!videoFailed ? (
          <>
            <video
              ref={videoRef}
              key={exercise.videoUrl}
              src={exercise.videoUrl}
              poster={exercise.posterImage}
              loop
              muted
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoFailed(true)}
              onClick={() => void handleTogglePlay()}
              className="w-full h-full object-cover cursor-pointer"
            />

            {!isPlaying && (
              <>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => void handleTogglePlay()}
                    aria-label={`Reproduzir trecho demonstrativo de ${exercise.name}`}
                    className="flex items-center gap-2.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg transition-transform active:scale-[0.98] min-h-[48px] cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <span className="whitespace-nowrap">Ver Demonstração</span>
                  </button>
                </div>
              </>
            )}

            {!compact && (
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between gap-4 text-xs text-slate-100">
                <span className="truncate font-medium">
                  {exercise.instructorLabel}
                </span>
                <span className="font-mono tabular-nums whitespace-nowrap shrink-0 text-slate-200">
                  Trecho {exercise.clipSeconds}s · Loop
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="relative w-full h-full">
            {!imgFailed ? (
              <img
                src={exercise.posterImage}
                alt={`${exercise.name} demonstrado por instrutor masculino`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex flex-col items-center justify-center p-6 text-center">
                <Video className="w-10 h-10 text-emerald-500 mb-3" />
                <p className="text-sm font-semibold text-white">{exercise.name}</p>
                <p className="text-xs text-slate-400 mt-1">{exercise.instructorLabel}</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-xs text-slate-200">
              <span>{exercise.instructorLabel} · Referência visual de postura</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Trecho curto explicativo ({exercise.clipSeconds}s em repetição) · Sem anúncios
        </span>
        {!videoFailed && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void handleTogglePlay()}
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-900 font-semibold cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pausar' : 'Reproduzir'}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleRestart()}
              className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Repetir trecho</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
