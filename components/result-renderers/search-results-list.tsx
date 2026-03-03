"use client";

import { Card, CardContent } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import { Hash, MapPin, Users } from "lucide-react";

interface GenericSearchResult {
  name?: string;
  title?: string;
  media_count?: number;
  subscribers?: number;
  search_result_subtitle?: string;
  public_description?: string;
  address?: string;
  place_id?: string;
  lat?: number;
  lng?: number;
  icon_url?: string;
  over18?: boolean;
  [key: string]: unknown;
}

export function SearchResultsList({ data }: { data: GenericSearchResult[] }) {
  if (!data?.length) {
    return <p className="text-sm text-muted-foreground">No results found.</p>;
  }

  return (
    <div className="space-y-2">
      {data.map((item, i) => (
        <Card key={i}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              {item.place_id ? (
                <MapPin className="h-5 w-5 text-muted-foreground shrink-0" />
              ) : item.subscribers !== undefined ? (
                <Users className="h-5 w-5 text-muted-foreground shrink-0" />
              ) : (
                <Hash className="h-5 w-5 text-muted-foreground shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-medium">{item.name || item.title}</p>
                {item.search_result_subtitle && (
                  <p className="text-sm text-muted-foreground">{item.search_result_subtitle}</p>
                )}
                {item.public_description && (
                  <p className="text-sm text-muted-foreground line-clamp-1">{item.public_description}</p>
                )}
                {item.address && (
                  <p className="text-sm text-muted-foreground">{item.address}</p>
                )}
              </div>
              <div className="text-right text-sm text-muted-foreground shrink-0">
                {item.media_count !== undefined && <p>{formatNumber(item.media_count)} posts</p>}
                {item.subscribers !== undefined && <p>{formatNumber(item.subscribers)} members</p>}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
