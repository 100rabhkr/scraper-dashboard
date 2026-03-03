"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PinterestBoardData } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { Layout, Users, Lock } from "lucide-react";

export function PinterestBoardCard({ data }: { data: PinterestBoardData }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <Avatar className="h-20 w-20 shrink-0">
            <AvatarImage src={data.image_url} alt={data.name} />
            <AvatarFallback><Layout className="h-6 w-6" /></AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-semibold">{data.name}</h3>
              {data.is_collaborative && <Badge variant="secondary">Collaborative</Badge>}
              {data.privacy === "secret" && (
                <Badge variant="outline" className="gap-1"><Lock className="h-3 w-3" /> Secret</Badge>
              )}
            </div>
            {data.description && <p className="text-sm text-muted-foreground">{data.description}</p>}
            <div className="flex gap-6 pt-2">
              <Stat label="Pins" value={formatNumber(data.pin_count)} />
              <Stat label="Followers" value={formatNumber(data.follower_count)} />
            </div>
            <p className="text-xs text-muted-foreground">
              By @{data.owner_username} | ID: {data.board_id}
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
