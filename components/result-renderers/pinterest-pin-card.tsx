"use client";

import { Card, CardContent } from "@/components/ui/card";
import { PinterestPinData } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { Heart, MessageCircle, Bookmark, ExternalLink } from "lucide-react";

export function PinterestPinCard({ data }: { data: PinterestPinData }) {
  return (
    <Card className="overflow-hidden">
      {data.image_url && (
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.image_url}
            alt={data.title || "Pin"}
            className="w-full object-cover max-h-64"
            style={data.dominant_color ? { backgroundColor: data.dominant_color } : undefined}
          />
        </div>
      )}
      <CardContent className="p-3 space-y-2">
        {data.title && <h4 className="font-medium text-sm line-clamp-2">{data.title}</h4>}
        {data.description && <p className="text-xs text-muted-foreground line-clamp-2">{data.description}</p>}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {data.save_count > 0 && (
            <span className="inline-flex items-center gap-1"><Bookmark className="h-3 w-3" /> {formatNumber(data.save_count)}</span>
          )}
          {data.repin_count > 0 && (
            <span className="inline-flex items-center gap-1"><Heart className="h-3 w-3" /> {formatNumber(data.repin_count)}</span>
          )}
          {data.comment_count > 0 && (
            <span className="inline-flex items-center gap-1"><MessageCircle className="h-3 w-3" /> {formatNumber(data.comment_count)}</span>
          )}
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{data.pinner_username && `@${data.pinner_username}`}</span>
          {data.link && (
            <a href={data.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
              <ExternalLink className="h-3 w-3" /> Link
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
