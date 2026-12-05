"use client";

import { useEffect } from "react";
import { CheckCircle2, Circle, Sparkles } from "lucide-react";
import { useLanguage, type LocalizedText } from "@/lib/i18n";
import { useProgress, type LiveModuleId } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

interface ModuleProgressBarProps {
  moduleId: LiveModuleId;
  href: string;
  title: LocalizedText;
  solvedProblemId?: string | null;
  quizAttempt?: { id: string; correct: boolean } | null;
}

export function ModuleProgressBar({
  moduleId,
  href,
  title,
  solvedProblemId,
  quizAttempt,
}: ModuleProgressBarProps) {
  const { t } = useLanguage();
  const {
    completedModules,
    markModuleVisited,
    toggleModuleComplete,
    recordProblemSolved,
    recordQuizAttempt,
    totalXP,
    solvedTotal,
  } = useProgress();

  useEffect(() => {
    markModuleVisited(moduleId, href, title);
  }, [moduleId, href, title, markModuleVisited]);

  useEffect(() => {
    if (solvedProblemId) {
      recordProblemSolved(solvedProblemId);
    }
  }, [solvedProblemId, recordProblemSolved]);

  useEffect(() => {
    if (quizAttempt) {
      recordQuizAttempt(quizAttempt.id, quizAttempt.correct);
    }
  }, [quizAttempt, recordQuizAttempt]);

  const isDone = Boolean(completedModules[moduleId]);

  return (
    <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/90 bg-white px-3 py-2 shadow-xs">
      <div className="flex items-center gap-2 min-w-0">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-800 shrink-0 tabular-nums">
          <Sparkles className="h-3 w-3" />
          {totalXP} XP
        </span>
        <span className="truncate text-[11px] font-semibold text-slate-500">
          {solvedTotal > 0
            ? t({
                mr: `${solvedTotal} प्रश्न पूर्ण`,
                semi: `${solvedTotal} Solved`,
                en: `${solvedTotal} Solved`,
              })
            : t({
                mr: "प्रगती आपोआप सेव्ह होते",
                semi: "Auto-saves progress",
                en: "Progress saves locally",
              })}
        </span>
      </div>

      <button
        type="button"
        onClick={() => toggleModuleComplete(moduleId)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-bold transition cursor-pointer shrink-0",
          isDone
            ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
            : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
        )}
      >
        {isDone ? (
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
        ) : (
          <Circle className="h-3.5 w-3.5 text-slate-400" />
        )}
        {isDone
          ? t({ mr: "पूर्ण झाले ✓", semi: "Completed ✓", en: "Completed ✓" })
          : t({
              mr: "पूर्ण मार्क करा",
              semi: "Mark Complete",
              en: "Mark Complete",
            })}
      </button>
    </div>
  );
}
