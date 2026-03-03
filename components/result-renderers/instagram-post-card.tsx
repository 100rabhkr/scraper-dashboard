"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProfilePostData, PostData } from "@/lib/types";
import { formatNumber, timeAgo } from "@/lib/utils";
import { Heart, MessageCircle, Play, Eye } from "lucide-react";

export function InstagramPostCard({ data }: { data: ProfilePostData }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-square">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={data.thumbnail_url}
          alt={data.caption?.slice(0, 60) || "Post"}
          className="w-full h-full object-cover"
        />
        {data.is_video && (
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="gap-1 bg-black/60 text-white">
              <Play className="h-3 w-3" /> Video
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-3 space-y-2">
        {data.caption && (
          <p className="text-sm line-clamp-2">{data.caption}</p>
        )}
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Heart className="h-3.5 w-3.5" /> {formatNumber(data.like_count)}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3.5 w-3.5" /> {formatNumber(data.comment_count)}
          </span>
          {data.is_video && data.video_view_count > 0 && (
            <span className="inline-flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" /> {formatNumber(data.video_view_count)}
            </span>
          )}
          <span className="ml-auto">{timeAgo(data.timestamp)}</span>
        </div>
        <p className="text-xs text-muted-foreground">{data.shortcode}</p>
      </CardContent>
    </Card>
  );
}

export function InstagramPostDetailCard({ data }: { data: PostData }) {
  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div>
            <p className="font-semibold">{data.owner_username}</p>
            <p className="text-xs text-muted-foreground">{timeAgo(data.timestamp)}</p>
          </div>
          {data.location_name && (
            <Badge variant="outline" className="ml-auto">{data.location_name}</Badge>
          )}
        </div>
        {data.media_urls?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {data.media_urls.slice(0, 4).map((url, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img key={i} src={url} alt={`Media ${i + 1}`} className="rounded-lg w-full object-cover" />
            ))}
          </div>
        )}
        {!data.media_urls?.length && data.thumbnail_url && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={data.thumbnail_url} alt="Post" className="rounded-lg w-full object-cover max-h-96" />
        )}
        {data.caption && <p className="text-sm whitespace-pre-line">{data.caption}</p>}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Heart className="h-4 w-4" /> {formatNumber(data.like_count)}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-4 w-4" /> {formatNumber(data.comment_count)}
          </span>
          {data.is_video && data.video_view_count > 0 && (
            <span className="inline-flex items-center gap-1">
              <Eye className="h-4 w-4" /> {formatNumber(data.video_view_count)}
            </span>
          )}
        </div>
        <div className="text-xs text-muted-foreground space-y-1">
          <p>Shortcode: {data.shortcode} | Post ID: {data.post_id}</p>
          <p>Type: {data.media_type} | Owner ID: {data.owner_id}</p>
        </div>
      </CardContent>
    </Card>
  );
}
