import type { TimelineStatus, TimelineStep } from "@/lib/project";

type ProductionTimelineProps = {
  readonly steps: ReadonlyArray<TimelineStep>;
};

const pipBaseClasses = "relative h-4 w-4 rounded-full transition-colors";

const pipClasses: Record<TimelineStatus, string> = {
  complete: "bg-amber-500",
  "in-progress": "bg-amber-500",
  upcoming: "bg-grey-300",
};

const Pip = ({ status }: { readonly status: TimelineStatus }): React.ReactElement => (
  <span
    aria-hidden
    className={`${pipBaseClasses} ${pipClasses[status]} ${
      status === "in-progress"
        ? "ring-4 ring-amber-500/25 ring-offset-2 ring-offset-paper"
        : ""
    }`}
  />
);

const statusLabels: Record<TimelineStatus, string> = {
  complete: "Complete",
  "in-progress": "We are here",
  upcoming: "Upcoming",
};

const StepBody = ({
  step,
  showPipInline,
}: {
  readonly step: TimelineStep;
  readonly showPipInline: boolean;
}): React.ReactElement => {
  const isCurrent = step.status === "in-progress";

  return (
    <article className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        {showPipInline && <Pip status={step.status} />}
        <span
          className={`font-sans text-[11px] uppercase tracking-[0.2em] ${
            isCurrent ? "text-amber-600" : "text-grey-500"
          }`}
        >
          {statusLabels[step.status]}
        </span>
      </div>
      <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
        {step.when}
      </p>
      <h3 className="font-display text-[28px] leading-[1.05] text-ink">
        {step.title}
      </h3>
      <p className="font-sans text-[15px] leading-relaxed text-grey-700">
        {step.description}
      </p>
    </article>
  );
};

export const ProductionTimeline = ({
  steps,
}: ProductionTimelineProps): React.ReactElement => (
  <div>
    {/* Desktop: horizontal scroll-snap */}
    <ol
      className="hidden md:flex md:snap-x md:snap-mandatory md:gap-12 md:overflow-x-auto md:scroll-px-12 md:px-12 md:py-4"
      aria-label="Production timeline"
    >
      {steps.map((step) => (
        <li
          key={step.id}
          className="md:w-[280px] md:shrink-0 md:snap-start"
        >
          <StepBody step={step} showPipInline />
        </li>
      ))}
    </ol>

    {/* Mobile: vertical stack with connector rail */}
    <ol className="relative flex flex-col gap-10 md:hidden" aria-label="Production timeline">
      <span
        aria-hidden
        className="absolute left-[7px] top-2 bottom-2 w-px bg-grey-200"
      />
      {steps.map((step) => (
        <li key={step.id} className="relative pl-10">
          <span className="absolute left-0 top-1">
            <Pip status={step.status} />
          </span>
          <StepBody step={step} showPipInline={false} />
        </li>
      ))}
    </ol>
  </div>
);
