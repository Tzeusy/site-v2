import type { ReactNode } from "react";

type TimelineProps = {
  /** Lane headings, left then right. */
  left: string;
  right: string;
  children: ReactNode;
};

/**
 * Two-lane vertical timeline. Children are <TimelineBeat>s, with any other
 * content (headings, images) between them spanning both lanes.
 * Below `md` the lanes stack.
 */
export function Timeline({ left, right, children }: TimelineProps) {
  return (
    <div className="mermaid-breakout my-10 hyphens-none text-left [&>h3]:mb-3">
      <div
        aria-hidden="true"
        className="hidden grid-cols-2 border-b border-rule pb-2 text-sm uppercase tracking-[0.08em] text-accent md:grid"
      >
        <p className="pr-6">{left}</p>
        <p className="pl-6">{right}</p>
      </div>
      {children}
    </div>
  );
}

type TimelineBeatProps = {
  time: string;
  /** Note shown before the beat, e.g. a break in the work. */
  gap?: string;
  children: ReactNode;
};

export function TimelineBeat({ time, gap, children }: TimelineBeatProps) {
  return (
    <>
      {gap ? (
        <p className="border-t border-rule py-3 text-center text-sm italic text-muted">
          {gap}
        </p>
      ) : null}
      <section className="border-t border-rule py-5">
        <p className="mb-2 text-sm tabular-nums text-muted">{time}</p>
        <div className="grid gap-4 md:grid-cols-2 md:gap-0">{children}</div>
      </section>
    </>
  );
}

type LaneProps = {
  /** Lane name, shown only when the lanes are stacked. */
  label: string;
  children: ReactNode;
};

const laneContent =
  "[&_p]:my-2 [&_ul]:my-2 [&_ul]:space-y-1 [&_blockquote]:my-2 [&_blockquote>p]:my-0! [&>*:first-child]:mt-0!";

export function LeftLane({ label, children }: LaneProps) {
  return (
    <div className="md:col-start-1 md:pr-6">
      <LaneLabel>{label}</LaneLabel>
      <div className={laneContent}>{children}</div>
    </div>
  );
}

export function RightLane({ label, children }: LaneProps) {
  return (
    <div className="md:col-start-2 md:border-l md:border-rule md:pl-6">
      <LaneLabel>{label}</LaneLabel>
      <div className={laneContent}>{children}</div>
    </div>
  );
}

function LaneLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-1 text-xs uppercase tracking-[0.08em] text-accent md:sr-only">
      {children}
    </p>
  );
}
