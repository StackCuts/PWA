import { notFound } from "next/navigation";
import { PyqPaperViewer } from "@/components/pyqs/PyqPaperViewer";
import { getPyqPaperById, LIVE_PYQ_PAPERS } from "@/lib/pyqs";

export function generateStaticParams() {
  return LIVE_PYQ_PAPERS.map((paper) => ({ paperId: paper.id }));
}

export default async function PyqPaperPage({
  params,
}: {
  params: Promise<{ paperId: string }>;
}) {
  const { paperId } = await params;
  const paper = getPyqPaperById(paperId);
  if (!paper) notFound();
  return <PyqPaperViewer paper={paper} />;
}
