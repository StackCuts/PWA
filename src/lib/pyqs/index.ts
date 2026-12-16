import type { PyqPaper } from "@/lib/pyqs/types";
import { MARCH_2022_ALGEBRA } from "@/lib/pyqs/papers/march-2022-algebra";
import { MARCH_2022_GEOMETRY } from "@/lib/pyqs/papers/march-2022-geometry";
import { MARCH_2023_ALGEBRA } from "@/lib/pyqs/papers/march-2023-algebra";
import { MARCH_2023_GEOMETRY } from "@/lib/pyqs/papers/march-2023-geometry";
import { MARCH_2024_ALGEBRA } from "@/lib/pyqs/papers/march-2024-algebra";
import { MARCH_2024_GEOMETRY } from "@/lib/pyqs/papers/march-2024-geometry";
import { MARCH_2025_ALGEBRA } from "@/lib/pyqs/papers/march-2025-algebra";
import { MARCH_2025_GEOMETRY } from "@/lib/pyqs/papers/march-2025-geometry";
import { MARCH_2026_ALGEBRA } from "@/lib/pyqs/papers/march-2026-algebra";
import { MARCH_2026_GEOMETRY } from "@/lib/pyqs/papers/march-2026-geometry";

export const LIVE_PYQ_PAPERS: PyqPaper[] = [
  MARCH_2026_ALGEBRA,
  MARCH_2026_GEOMETRY,
  MARCH_2025_ALGEBRA,
  MARCH_2025_GEOMETRY,
  MARCH_2024_ALGEBRA,
  MARCH_2024_GEOMETRY,
  MARCH_2023_ALGEBRA,
  MARCH_2023_GEOMETRY,
  MARCH_2022_ALGEBRA,
  MARCH_2022_GEOMETRY,
];

export function getPyqPaperById(id: string): PyqPaper | undefined {
  return LIVE_PYQ_PAPERS.find((p) => p.id === id);
}

export { LIVE_PYQ_PAPER_IDS, PYQ_SCORE_META, SSC_PYQ_VAULT } from "@/lib/pyqs/vault";
export type { PyqPaperScoreMeta, PyqSectionScoreMeta } from "@/lib/pyqs/vault";
