export function ToolList({ tools }: { tools: string[] }) {
  return (
    <ul aria-label="Tools" className="flex flex-wrap gap-2">
      {tools.map((tool) => (
        <li key={tool} className="bg-muted rounded-md px-2.5 py-1 text-xs">
          {tool}
        </li>
      ))}
    </ul>
  );
}
