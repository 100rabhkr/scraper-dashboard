"use client";

import { Button } from "@/components/ui/button";
import { Loader2, ChevronDown } from "lucide-react";
import { PaginationInfo } from "@/lib/types";

interface Props {
  pagination: PaginationInfo | null;
  isLoading: boolean;
  totalLoaded: number;
  onLoadMore: () => void;
}

export function PaginationControls({ pagination, isLoading, totalLoaded, onLoadMore }: Props) {
  if (!pagination?.has_next_page) return null;

  return (
    <div className="flex items-center justify-between pt-4">
      <span className="text-sm text-muted-foreground">
        {totalLoaded} items loaded
      </span>
      <Button variant="outline" onClick={onLoadMore} disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <ChevronDown className="mr-2 h-4 w-4" />
        )}
        Load More
      </Button>
    </div>
  );
}
