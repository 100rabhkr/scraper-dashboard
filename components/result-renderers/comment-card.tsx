"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CommentData } from "@/lib/types";
import { formatNumber, timeAgo } from "@/lib/utils";
import { Heart, MessageCircle } from "lucide-react";

export function CommentCard({ data }: { data: CommentData }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-3">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarImage src={data.owner_profile_pic} alt={data.owner_username} />
            <AvatarFallback>{data.owner_username?.[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">{data.owner_username}</span>
              <span className="text-xs text-muted-foreground">{timeAgo(data.timestamp)}</span>
            </div>
            <p className="text-sm">{data.text}</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Heart className="h-3 w-3" /> {formatNumber(data.like_count)}
              </span>
              {data.reply_count > 0 && (
                <span className="inline-flex items-center gap-1">
                  <MessageCircle className="h-3 w-3" /> {data.reply_count} replies
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
