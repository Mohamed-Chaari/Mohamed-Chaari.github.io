import { ArrowRight } from 'lucide-react';

import { LiveFlow } from '@/components/live-flow';

// The data path on a project card: API-Football > Kafka > PySpark > ...
export function Pipeline({ steps }: { steps: string[] }) {
  return (
    <LiveFlow>
      <ol
        aria-label="Data path"
        className="bg-background flex flex-wrap items-center gap-x-2 gap-y-1.5 rounded-lg border px-4 py-3 text-sm font-medium"
      >
        {steps.map((step, index) => (
          <li
            key={step}
            className="flow-step flex items-center gap-2"
            style={{ animationDelay: `${index * 0.3}s` }}
          >
            {index > 0 ? (
              <ArrowRight className="text-accent size-3.5" aria-hidden />
            ) : null}
            {step}
          </li>
        ))}
      </ol>
    </LiveFlow>
  );
}
