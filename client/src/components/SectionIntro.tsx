import React, { type ReactNode } from "react";

export default function SectionIntro({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-end">
      <div>
        <p className="tes-eyebrow">{eyebrow}</p>
        <h2 className="tes-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)] sm:text-5xl">
          {title}
        </h2>
      </div>
      <div className="lg:pb-1">
        {description && (
          <p className="max-w-xl text-sm leading-6 text-[var(--tes-muted)] sm:text-base sm:leading-7">
            {description}
          </p>
        )}
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  );
}
