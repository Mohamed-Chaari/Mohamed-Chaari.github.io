import { Fragment } from 'react';
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';

import { LiveFlow } from '@/components/live-flow';
import type { DiagramStep } from '@/data/projects';

type Props = {
  steps: DiagramStep[];
  note: string;
};

function Arrow() {
  return (
    <li
      aria-hidden="true"
      className="text-accent flex items-center justify-center"
    >
      <ArrowDown className="size-5 lg:hidden" />
      <ArrowRight className="hidden size-5 lg:block" />
    </li>
  );
}

// Inside one step, the second box feeds the first one.
function InnerArrow() {
  return (
    <span aria-hidden="true" className="text-accent flex justify-center">
      <ArrowDown className="size-5 lg:hidden" />
      <ArrowUp className="hidden size-5 lg:block" />
    </span>
  );
}

// Goes from top to bottom on small screens and from left to right on large ones.
export function Diagram({ steps, note }: Props) {
  return (
    <figure>
      <LiveFlow>
        <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
          {steps.map((boxes, index) => (
            <Fragment key={boxes[0].title}>
              {index > 0 ? <Arrow /> : null}
              <li className="flex flex-col-reverse justify-center gap-2 lg:min-w-0 lg:flex-1 lg:flex-col">
                {boxes.map((box, boxIndex) => (
                  <Fragment key={box.title}>
                    {boxIndex > 0 ? <InnerArrow /> : null}
                    <div
                      style={{ animationDelay: `${index * 0.3}s` }}
                      className="flow-box bg-card rounded-lg border p-3 text-center"
                    >
                      <p className="text-sm font-semibold">{box.title}</p>
                      <p className="text-muted-foreground mt-1 text-xs leading-5">
                        {box.text}
                      </p>
                    </div>
                  </Fragment>
                ))}
              </li>
            </Fragment>
          ))}
        </ol>
      </LiveFlow>
      <figcaption className="text-muted-foreground mt-4 max-w-3xl text-sm leading-6">
        {note}
      </figcaption>
    </figure>
  );
}
