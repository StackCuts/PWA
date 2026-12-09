"use client";

import React from "react";
import { MathFormula } from "@/components/ui/MathFormula";

/** Renders prose with inline $...$, display $$...$$ KaTeX math, **bold**, and newlines. */
export function RichMathText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const paragraphs = text.split("\n");

  return (
    <div className={className}>
      {paragraphs.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("$$") && trimmed.endsWith("$$") && trimmed.length > 4) {
          return (
            <MathFormula
              key={lineIdx}
              latex={trimmed.slice(2, -2).trim()}
              display
              className="my-1.5 text-slate-900"
            />
          );
        }

        return (
          <p key={lineIdx} className={lineIdx > 0 ? "mt-1.5 leading-relaxed" : "leading-relaxed"}>
            <InlineTokens text={line} />
          </p>
        );
      })}
    </div>
  );
}

export function InlineTokens({ text }: { text: string }) {
  // Parse **bold** wrappers outside $...$ / $$...$$ safely first so **$math$** never leaves literal **
  const boldSegments = text.split(/(\*\*[^*\n]+?\*\*)/g);

  return (
    <>
      {boldSegments.map((bSeg, bIdx) => {
        if (bSeg.startsWith("**") && bSeg.endsWith("**") && bSeg.length > 4) {
          return (
            <strong key={`b-${bIdx}`} className="font-bold text-slate-900">
              <MathAndCodeTokens text={bSeg.slice(2, -2)} />
            </strong>
          );
        }
        return <MathAndCodeTokens key={`p-${bIdx}`} text={bSeg} />;
      })}
    </>
  );
}

function MathAndCodeTokens({ text }: { text: string }) {
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
          return (
            <MathFormula
              key={idx}
              latex={part.slice(2, -2).trim()}
              display
              className="my-1 text-slate-900"
            />
          );
        }
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          return (
            <MathFormula
              key={idx}
              latex={part.slice(1, -1).trim()}
              className="mx-0.5 text-slate-900"
            />
          );
        }

        const codeSegs = part.split(/(`[^`]+?`)/g);
        return (
          <React.Fragment key={idx}>
            {codeSegs.map((seg, segIdx) => {
              if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
                return (
                  <code
                    key={segIdx}
                    className="rounded bg-slate-100 px-1 py-0.5 text-[0.9em] font-semibold text-slate-800"
                  >
                    {seg.slice(1, -1)}
                  </code>
                );
              }
              return <React.Fragment key={segIdx}>{seg}</React.Fragment>;
            })}
          </React.Fragment>
        );
      })}
    </>
  );
}

/** Renders an SSC Board Activity template line containing [[box:N]] and [[frac:num|den]] markers. */
export function ActivityTemplateLine({
  template,
  boxes,
  revealed,
  checked,
  activeBoxIndex,
  pickedBoxes,
  onBoxClick,
}: {
  template: string;
  boxes: string[];
  revealed: boolean;
  checked: boolean;
  activeBoxIndex: number | null;
  pickedBoxes: Record<number, string>;
  onBoxClick: (index: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1 text-sm leading-relaxed text-slate-800">
      {renderActivitySegments(
        template,
        boxes,
        revealed,
        checked,
        activeBoxIndex,
        pickedBoxes,
        onBoxClick
      )}
    </div>
  );
}

function renderActivitySegments(
  input: string,
  boxes: string[],
  revealed: boolean,
  checked: boolean,
  activeBoxIndex: number | null,
  pickedBoxes: Record<number, string>,
  onBoxClick: (index: number) => void
): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  let cursor = 0;

  while (cursor < input.length) {
    const fracIdx = input.indexOf("[[frac:", cursor);
    const boxIdx = input.indexOf("[[box:", cursor);

    const nextSpecial =
      fracIdx !== -1 && (boxIdx === -1 || fracIdx < boxIdx)
        ? { type: "frac" as const, index: fracIdx }
        : boxIdx !== -1
          ? { type: "box" as const, index: boxIdx }
          : null;

    if (!nextSpecial) {
      const rest = input.slice(cursor);
      if (rest) tokens.push(<InlineTokens key={`t-${cursor}`} text={rest} />);
      break;
    }

    if (nextSpecial.index > cursor) {
      const plain = input.slice(cursor, nextSpecial.index);
      tokens.push(<InlineTokens key={`t-${cursor}`} text={plain} />);
    }

    if (nextSpecial.type === "box") {
      const end = input.indexOf("]]", nextSpecial.index);
      if (end === -1) {
        tokens.push(<InlineTokens key={`t-err-${cursor}`} text={input.slice(nextSpecial.index)} />);
        break;
      }
      const idStr = input.slice(nextSpecial.index + 6, end);
      const boxIndex = Number.parseInt(idStr, 10);
      const correctAnswer = boxes[boxIndex] ?? "?";
      const userPick = pickedBoxes[boxIndex];
      const isActive = activeBoxIndex === boxIndex;
      const isCorrect = Boolean(userPick && userPick === correctAnswer);

      let boxClass =
        "border-dashed border-blue-400 bg-blue-50/60 text-blue-700 hover:bg-blue-100/70";
      if (revealed) {
        boxClass = "border-emerald-500 bg-emerald-50 text-emerald-900 shadow-2xs";
      } else if (checked && userPick) {
        boxClass = isCorrect
          ? "border-emerald-500 bg-emerald-50 text-emerald-900 shadow-2xs"
          : "border-rose-400 bg-rose-50 text-rose-900";
      } else if (userPick) {
        boxClass = "border-blue-500 bg-blue-50 text-blue-950";
      }
      if (isActive && !revealed) {
        boxClass += " ring-2 ring-blue-500 ring-offset-1";
      }

      tokens.push(
        <button
          key={`b-${nextSpecial.index}-${boxIndex}`}
          type="button"
          onClick={() => onBoxClick(boxIndex)}
          title={revealed ? "Solution shown" : `Tap box ${boxIndex + 1}`}
          className={`inline-flex min-w-[3.2rem] items-center justify-center rounded-md border px-2 py-0.5 text-xs font-bold transition-all ${boxClass}`}
        >
          {revealed ? (
            <InlineTokens text={correctAnswer} />
          ) : userPick ? (
            <InlineTokens text={userPick} />
          ) : (
            <span>?</span>
          )}
        </button>
      );
      cursor = end + 2;
    } else {
      // Parse [[frac:NUM|DEN]] matching nested [[box:...]] brackets cleanly
      let depth = 0;
      let i = nextSpecial.index;
      let pipePos = -1;
      let endPos = -1;

      while (i < input.length) {
        if (input.startsWith("[[", i)) {
          depth++;
          i += 2;
          continue;
        }
        if (input.startsWith("]]", i)) {
          depth--;
          if (depth === 0) {
            endPos = i;
            break;
          }
          i += 2;
          continue;
        }
        if (input[i] === "|" && depth === 1 && pipePos === -1) {
          pipePos = i;
        }
        i++;
      }

      if (pipePos === -1 || endPos === -1) {
        tokens.push(<InlineTokens key={`t-ferr-${cursor}`} text={input.slice(nextSpecial.index)} />);
        break;
      }

      const numStr = input.slice(nextSpecial.index + 7, pipePos).trim();
      const denStr = input.slice(pipePos + 1, endPos).trim();

      tokens.push(
        <span
          key={`f-${nextSpecial.index}`}
          className="mx-1 inline-flex flex-col items-center align-middle text-xs"
        >
          <span className="flex items-center gap-0.5 px-1.5 pb-0.5">
            {renderActivitySegments(
              numStr,
              boxes,
              revealed,
              checked,
              activeBoxIndex,
              pickedBoxes,
              onBoxClick
            )}
          </span>
          <span className="h-[1.5px] w-full bg-slate-800" />
          <span className="flex items-center gap-0.5 px-1.5 pt-0.5">
            {renderActivitySegments(
              denStr,
              boxes,
              revealed,
              checked,
              activeBoxIndex,
              pickedBoxes,
              onBoxClick
            )}
          </span>
        </span>
      );
      cursor = endPos + 2;
    }
  }

  return tokens;
}
