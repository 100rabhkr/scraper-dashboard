"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RedditUserData } from "@/lib/types";
import { formatNumber, formatTimestamp } from "@/lib/utils";
import { Award, Shield, CheckCircle, Mail } from "lucide-react";

export function RedditUserCard({ data }: { data: RedditUserData }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <Avatar className="h-20 w-20 shrink-0">
            <AvatarImage src={data.icon_url} alt={data.username} />
            <AvatarFallback>{data.username[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-semibold">u/{data.username}</h3>
              {data.is_verified && <CheckCircle className="h-5 w-5 text-blue-500" />}
              {data.is_gold && (
                <Badge className="gap-1 bg-amber-500 text-white"><Award className="h-3 w-3" /> Gold</Badge>
              )}
              {data.is_mod && (
                <Badge variant="secondary" className="gap-1"><Shield className="h-3 w-3" /> Mod</Badge>
              )}
              {data.has_verified_email && (
                <Badge variant="outline" className="gap-1"><Mail className="h-3 w-3" /> Email Verified</Badge>
              )}
            </div>
            {data.display_name && data.display_name !== data.username && (
              <p className="text-muted-foreground">{data.display_name}</p>
            )}
            {data.bio && <p className="text-sm">{data.bio}</p>}
            <div className="flex gap-6 pt-2">
              <Stat label="Total Karma" value={formatNumber(data.total_karma)} />
              <Stat label="Link Karma" value={formatNumber(data.link_karma)} />
              <Stat label="Comment Karma" value={formatNumber(data.comment_karma)} />
            </div>
            <p className="text-xs text-muted-foreground">
              Joined {formatTimestamp(data.created_utc)} | ID: {data.user_id}
            </p>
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
