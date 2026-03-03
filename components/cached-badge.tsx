import { Badge } from "@/components/ui/badge";
import { Database } from "lucide-react";

export function CachedBadge({ cached }: { cached: boolean }) {
  if (!cached) return null;
  return (
    <Badge variant="secondary" className="gap-1 text-xs">
      <Database className="h-3 w-3" />
      Cached
    </Badge>
  );
}
