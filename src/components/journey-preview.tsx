"use client";

import { useId, useState } from "react";
import { WorkflowScreen, type WorkflowScreenData } from "./workflow-screen";

export type JourneyStep = WorkflowScreenData & { label: string; description: string };

export function JourneyPreview({steps}: {steps: readonly JourneyStep[]}) {
  const name = useId();
  const [{active, previous}, setStep] = useState<{active: number; previous: number | null}>({active: 0, previous: null});
  const step = steps[active];
  return <div className="inner-journey">
    <fieldset className="inner-journey-steps">
      <legend className="sr-only">Class day steps</legend>
      {steps.map(({label,description}, index) => <label key={label}>
        <input className="sr-only" type="radio" name={name} checked={index === active}
          onChange={() => setStep({active: index, previous: active})} />
        <span className="inner-journey-option"><span>{index + 1}</span><span><strong>{label}</strong><small>{description}</small></span></span>
      </label>)}
    </fieldset>
    <div className="inner-journey-stage" aria-live="polite">
      {previous !== null && <div className="inner-journey-old" aria-hidden="true"><WorkflowScreen {...steps[previous]} /></div>}
      <div key={active} className={previous === null ? "inner-journey-current" : "inner-journey-current is-revealing"}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && event.animationName === "inner-journey-reveal") {
            setStep({active, previous: null});
          }
        }}>
        <WorkflowScreen {...step} />
        {previous !== null && <span className="inner-journey-spark" aria-hidden="true" />}
      </div>
    </div>
  </div>;
}
