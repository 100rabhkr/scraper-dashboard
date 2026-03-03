"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PinterestUserData } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { CheckCircle, ExternalLink, Globe } from "lucide-react";

export function PinterestUserCard({ data }: { data: PinterestUserData }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <Avatar className="h-20 w-20 shrink-0">
            <AvatarImage src={data.profile_image_url} alt={data.username} />
            <AvatarFallback>{data.username[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-semibold">{data.username}</h3>
              {data.is_verified && <CheckCircle className="h-5 w-5 text-red-500" />}
              {data.domain_verified && (
                <Badge variant="outline" className="gap-1"><Globe className="h-3 w-3" /> Domain Verified</Badge>
              )}
            </div>
            {data.full_name && <p className="text-muted-foreground">{data.full_name}</p>}
            {data.bio && <p className="text-sm">{data.bio}</p>}
            {data.website_url && (
              <a href={data.website_url} target="_blank" rel="noopener noreferrer" className="text-sm text-red-600 dark:text-red-400 hover:underline inline-flex items-center gap-1">
                <ExternalLink className="h-3 w-3" /> {data.website_url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
            )}
            <div className="flex gap-6 pt-2">
              <Stat label="Pins" value={formatNumber(data.pin_count)} />
              <Stat label="Boards" value={formatNumber(data.board_count)} />
              <Stat label="Followers" value={formatNumber(data.follower_count)} />
              <Stat label="Following" value={formatNumber(data.following_count)} />
            </div>
            <p className="text-xs text-muted-foreground">User ID: {data.user_id}</p>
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
