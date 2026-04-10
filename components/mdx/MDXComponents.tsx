import type { MDXComponents } from 'mdx/types';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type CalloutProps = {
  children: React.ReactNode;
};

function Callout({ children }: CalloutProps) {
  return <div className="my-6 rounded-lg border border-border bg-muted p-4 text-sm text-muted-foreground">{children}</div>;
}

type MetricProps = {
  label: string;
  value: string;
};

function Metric({ label, value }: MetricProps) {
  return (
    <Card className="my-6 max-w-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}

export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 className="mt-10 text-2xl font-semibold tracking-tight" {...props} />,
  h3: (props) => <h3 className="mt-8 text-xl font-semibold tracking-tight" {...props} />,
  p: (props) => <p className="mt-4 leading-7 text-muted-foreground" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground" {...props} />,
  li: (props) => <li className="leading-7" {...props} />,
  pre: (props) => <pre className="my-6 overflow-x-auto rounded-lg border border-border bg-muted p-4 text-sm" {...props} />,
  code: (props) => <code className="rounded bg-muted px-1.5 py-0.5" {...props} />,
  Callout,
  Metric
};
