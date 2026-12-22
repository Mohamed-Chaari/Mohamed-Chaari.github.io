import { ChevronRight } from 'lucide-react';

type Props = {
  figures: { value: string; label: string }[];
  note?: string;
};

// The row of numbers: 42,000 > 41,793 > 1,516 > 42
export function FigureFlow({ figures, note }: Props) {
  return (
    <div>
      <ol className="grid grid-cols-2 gap-x-4 gap-y-5 sm:flex sm:gap-6">
        {figures.map((figure, index) => {
          const last = index === figures.length - 1;
          return (
            <li key={figure.label}>
              <span className="flex items-center gap-3 sm:gap-6">
                <span
                  className={`text-2xl font-semibold tabular-nums sm:text-3xl ${last ? 'text-accent' : ''}`}
                >
                  {figure.value}
                </span>
                {last ? null : (
                  <ChevronRight
                    className="text-muted-foreground size-5 sm:ml-auto"
                    aria-hidden
                  />
                )}
              </span>
              <span className="text-muted-foreground text-sm">
                {figure.label}
              </span>
            </li>
          );
        })}
      </ol>
      {note ? (
        <p className="text-muted-foreground mt-4 text-sm">{note}</p>
      ) : null}
    </div>
  );
}
