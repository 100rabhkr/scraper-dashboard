"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RedditPostData } from "@/lib/types";
import { formatNumber, timeAgo } from "@/lib/utils";
import { ArrowUp, MessageCircle, ExternalLink, AlertTriangle } from "lucide-react";

export function RedditPostCard({ data }: { data: RedditPostData }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-3">
          <div className="flex flex-col items-center gap-1 text-sm text-muted-foreground shrink-0 pt-1">
            <ArrowUp className="h-4 w-4" />
            <span className="font-medium">{formatNumber(data.score)}</span>
          </div>
          <div className="flex-1 space-y-2 min-w-0">
            <div className="flex items-start gap-2 flex-wrap">
              <h4 className="font-medium text-sm leading-snug flex-1">{data.title}</h4>
              {data.over_18 && <Badge variant="destructive" className="text-xs shrink-0">NSFW</Badge>}
              {data.spoiler && <Badge variant="secondary" className="text-xs shrink-0">Spoiler</Badge>}
              {data.stickied && <Badge className="text-xs shrink-0 bg-green-600 text-white">Pinned</Badge>}
            </div>
            {data.link_flair_text && <Badge variant="outline" className="text-xs">{data.link_flair_text}</Badge>}
            {data.selftext && <p className="text-sm text-muted-foreground line-clamp-2">{data.selftext}</p>}
            {data.thumbnail && data.thumbnail.startsWith("http") && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={data.thumbnail} alt="" className="rounded max-h-32 object-cover" />
            )}
            <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
              <span>r/{data.subreddit}</span>
              <span>u/{data.author}</span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="h-3 w-3" /> {formatNumber(data.num_comments)}
              </span>
              <span>{Math.round(data.upvote_ratio * 100)}% upvoted</span>
              <span className="ml-auto">{timeAgo(data.created_utc)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function RedditPostDetailCard({ data }: { data: RedditPostData }) {
  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline">r/{data.subreddit}</Badge>
          <span className="text-sm text-muted-foreground">u/{data.author}</span>
          <span className="text-sm text-muted-foreground">{timeAgo(data.created_utc)}</span>
          {data.over_18 && <Badge variant="destructive">NSFW</Badge>}
        </div>
        <h3 className="text-lg font-semibold">{data.title}</h3>
        {data.link_flair_text && <Badge variant="outline">{data.link_flair_text}</Badge>}
        {data.selftext && <p className="text-sm whitespace-pre-line">{data.selftext}</p>}
        {data.media_url && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={data.media_url} alt="" className="rounded-lg max-h-96 object-cover" />
        )}
        {!data.is_self && data.url && (
          <a href={data.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
            <ExternalLink className="h-3 w-3" /> {data.url}
          </a>
        )}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1"><ArrowUp className="h-4 w-4" /> {formatNumber(data.score)}</span>
          <span>{Math.round(data.upvote_ratio * 100)}% upvoted</span>
          <span className="inline-flex items-center gap-1"><MessageCircle className="h-4 w-4" /> {formatNumber(data.num_comments)} comments</span>
        </div>
        <p className="text-xs text-muted-foreground">Post ID: {data.post_id}</p>
      </CardContent>
    </Card>
  );
}
