"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RedditSubredditData } from "@/lib/types";
import { formatNumber, formatTimestamp } from "@/lib/utils";
import { Users, Eye, AlertTriangle } from "lucide-react";

export function RedditSubredditCard({ data }: { data: RedditSubredditData }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <Avatar className="h-20 w-20 shrink-0">
            <AvatarImage src={data.icon_url} alt={data.name} />
            <AvatarFallback>r/</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-semibold">r/{data.display_name}</h3>
              {data.over18 && <Badge variant="destructive">NSFW</Badge>}
              <Badge variant="outline">{data.subreddit_type}</Badge>
            </div>
            {data.title && <p className="text-muted-foreground">{data.title}</p>}
            {data.public_description && <p className="text-sm">{data.public_description}</p>}
            {data.description && !data.public_description && (
              <p className="text-sm line-clamp-3">{data.description}</p>
            )}
            <div className="flex gap-6 pt-2">
              <Stat label="Members" value={formatNumber(data.subscribers)} icon={<Users className="h-4 w-4" />} />
              <Stat label="Online" value={formatNumber(data.active_user_count)} icon={<Eye className="h-4 w-4" />} />
            </div>
            <p className="text-xs text-muted-foreground">
              Created {formatTimestamp(data.created_utc)} | ID: {data.subreddit_id}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1">{icon}<span className="font-semibold">{value}</span></div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
