import React from "react";

export type ProjectStoryEvidence = Partial<
  Record<
    "challenge" | "solution" | "process" | "deliverables" | "result",
    string
  >
>;

const storyLabels: Record<keyof ProjectStoryEvidence, string> = {
  challenge: "Challenge",
  solution: "Solution",
  process: "Process",
  deliverables: "Deliverables",
  result: "Result",
};

export default function ProjectStoryBlocks({
  evidence,
}: {
  evidence: ProjectStoryEvidence;
}) {
  const entries = (
    Object.keys(storyLabels) as Array<keyof ProjectStoryEvidence>
  )
    .map(key => ({
      key,
      label: storyLabels[key],
      value: evidence[key]?.trim(),
    }))
    .filter(
      (
        entry
      ): entry is {
        key: keyof ProjectStoryEvidence;
        label: string;
        value: string;
      } => Boolean(entry.value)
    );

  if (!entries.length) return null;

  return (
    <div className="grid gap-px bg-[var(--tes-line)] sm:grid-cols-2">
      {entries.map(entry => (
        <article className="bg-[var(--tes-surface-raised)] p-6" key={entry.key}>
          <p className="text-[0.62rem] font-bold tracking-[0.13em] text-[var(--tes-orange)]">
            {entry.label.toUpperCase()}
          </p>
          <p className="mt-4 text-sm leading-6 text-[var(--tes-muted)]">
            {entry.value}
          </p>
        </article>
      ))}
    </div>
  );
}
