import { ArrowRight } from 'lucide-react';

// The data path on a project card: API-Football > Kafka > PySpark > ...
export function Pipeline({ steps }: { steps: string[] }) {
  return (
    <ol
      aria-label="Data path"
      className="bg-background flex flex-wrap items-center gap-x-2 gap-y-1.5 rounded-lg border px-4 py-3 text-sm font-medium"
    >
      {steps.map((step, index) => (
        <li key={step} className="flex items-center gap-2">
          {index > 0 ? (
            <ArrowRight className="text-accent size-3.5" aria-hidden />
          ) : null}
          {step}
        </li>
      ))}
    </ol>
  );
}
