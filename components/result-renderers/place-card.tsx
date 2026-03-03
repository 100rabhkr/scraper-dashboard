"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PlaceData } from "@/lib/types";
import { formatNumber, timeAgo } from "@/lib/utils";
import { MapPin, Heart, MessageCircle } from "lucide-react";

export function PlaceCard({ data }: { data: PlaceData }) {
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={data.profile_pic_url} alt={data.name} />
              <AvatarFallback><MapPin className="h-6 w-6" /></AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <h3 className="text-xl font-semibold flex items-center gap-1">
                <MapPin className="h-5 w-5" />{data.name}
              </h3>
              {data.address && <p className="text-sm text-muted-foreground">{data.address}{data.city ? `, ${data.city}` : ""}</p>}
              <p className="text-sm text-muted-foreground">{formatNumber(data.media_count)} posts</p>
              <p className="text-xs text-muted-foreground">
                ID: {data.place_id} | Lat: {data.lat}, Lng: {data.lng}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {data.posts?.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {data.posts.map((post) => (
            <Card key={post.shortcode} className="overflow-hidden">
              <div className="relative aspect-square">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.thumbnail_url} alt={post.caption?.slice(0, 40) || "Post"} className="w-full h-full object-cover" />
                {post.is_video && (
                  <Badge variant="secondary" className="absolute top-1 right-1 text-xs bg-black/60 text-white">Video</Badge>
                )}
              </div>
              <CardContent className="p-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-0.5"><Heart className="h-3 w-3" /> {formatNumber(post.like_count)}</span>
                  <span className="inline-flex items-center gap-0.5"><MessageCircle className="h-3 w-3" /> {formatNumber(post.comment_count)}</span>
                  <span className="ml-auto">{timeAgo(post.timestamp)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
