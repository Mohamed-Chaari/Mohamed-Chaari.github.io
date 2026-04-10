import { Badge } from '@/components/ui/badge';

type TechBadgeProps = {
  children: string;
};

export function TechBadge({ children }: TechBadgeProps) {
  return <Badge className="font-normal">{children}</Badge>;
}
