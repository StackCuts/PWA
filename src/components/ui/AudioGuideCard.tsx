"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2 } from "lucide-react";

export interface AudioGuideCardProps {
  src: string;
  title: string;
  idleSubtitle: string;
  playingSubtitle: string;
  fallbackDuration?: string;
  ariaLabel?: string;
}

function formatTime(secs: number): string {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function AudioGuideCard({
  src,
  title,
  idleSubtitle,
  playingSubtitle,
  fallbackDuration = "0:45",
  ariaLabel = "Play audio explanation",
}: AudioGuideCardProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoaded = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration);
    };
    const handleTime = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => {
      setIsPlaying(true);
      setHasError(false);
    };
    const handleError = () => {
      setIsPlaying(false);
      setHasError(true);
    };

    audio.addEventListener("loadedmetadata", handleLoaded);
    audio.addEventListener("timeupdate", handleTime);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("error", handleError);

    if (audio.readyState >= 1 && Number.isFinite(audio.duration)) {
      setDuration(audio.duration);
    }

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoaded);
      audio.removeEventListener("timeupdate", handleTime);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("error", handleError);
    };
  }, [src]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      try {
        await audio.play();
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleRestart = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrentTime(0);
    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  const handleSeek = (val: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = val;
    setCurrentTime(val);
  };

  const displayDuration = duration > 0 ? formatTime(duration) : fallbackDuration;
  const showProgress = isPlaying || currentTime > 0;

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-xs">
      <audio ref={audioRef} src={src} preload="metadata" />

      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${title}` : ariaLabel}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white shadow-xs cursor-pointer transition hover:bg-blue-800 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 fill-current ml-0.5" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-xs font-bold text-slate-900">
                {title}
              </p>
              <span className="shrink-0 text-[11px] font-bold tabular-nums text-blue-700">
                {showProgress ? `${formatTime(currentTime)} / ${displayDuration}` : displayDuration}
              </span>
            </div>
            <p className="truncate text-[11px] text-slate-500">
              {hasError
                ? "Audio unavailable — check internet & retry"
                : isPlaying
                  ? playingSubtitle
                  : idleSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {showProgress && (
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart audio"
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <Volume2
            className={
              isPlaying
                ? "h-4 w-4 text-blue-600 animate-pulse"
                : "h-4 w-4 text-slate-400"
            }
          />
        </div>
      </div>

      {showProgress && (
        <div className="mt-2 flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 100}
            step={0.1}
            value={Math.min(currentTime, duration > 0 ? duration : 100)}
            onChange={(e) => handleSeek(Number(e.target.value))}
            aria-label="Seek audio position"
            className="h-1.5 w-full accent-blue-700 cursor-pointer"
          />
        </div>
      )}
    </div>
  );
}
