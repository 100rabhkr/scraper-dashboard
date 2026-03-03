"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProfileData } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { ExternalLink, Lock, CheckCircle } from "lucide-react";

export function InstagramProfileCard({ data }: { data: ProfileData }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <Avatar className="h-20 w-20 shrink-0">
            <AvatarImage src={data.profile_pic_url} alt={data.username} />
            <AvatarFallback>{data.username[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-semibold">{data.username}</h3>
              {data.is_verified && <CheckCircle className="h-5 w-5 text-blue-500" />}
              {data.is_private && (
                <Badge variant="secondary" className="gap-1">
                  <Lock className="h-3 w-3" /> Private
                </Badge>
              )}
              {data.category && <Badge variant="outline">{data.category}</Badge>}
            </div>
            {data.full_name && <p className="text-muted-foreground">{data.full_name}</p>}
            {data.biography && <p className="text-sm whitespace-pre-line">{data.biography}</p>}
            {data.external_url && (
              <a
                href={data.external_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
              >
                <ExternalLink className="h-3 w-3" />
                {data.external_url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
            )}
            <div className="flex gap-6 pt-2">
              <Stat label="Posts" value={formatNumber(data.media_count)} />
              <Stat label="Followers" value={formatNumber(data.follower_count)} />
              <Stat label="Following" value={formatNumber(data.following_count)} />
            </div>
            <p className="text-xs text-muted-foreground pt-1">User ID: {data.user_id}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="font-semibold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
