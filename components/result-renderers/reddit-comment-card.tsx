"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RedditCommentData } from "@/lib/types";
import { formatNumber, timeAgo } from "@/lib/utils";
import { ArrowUp, Pin } from "lucide-react";

export function RedditCommentCard({ data }: { data: RedditCommentData }) {
  return (
    <Card style={{ marginLeft: `${Math.min(data.depth * 20, 80)}px` }}>
      <CardContent className="p-3 space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">u/{data.author}</span>
          {data.is_submitter && <Badge variant="outline" className="text-xs py-0">OP</Badge>}
          {data.stickied && <Pin className="h-3 w-3 text-green-600" />}
          <span className="inline-flex items-center gap-0.5">
            <ArrowUp className="h-3 w-3" /> {formatNumber(data.score)}
          </span>
          {data.edited && <span className="italic">edited</span>}
          <span className="ml-auto">{timeAgo(data.created_utc)}</span>
        </div>
        <p className="text-sm">{data.body}</p>
      </CardContent>
    </Card>
  );
}
