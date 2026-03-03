"use client";

import { EndpointConfig } from "@/lib/endpoints";
import { InstagramProfileCard } from "@/components/result-renderers/instagram-profile-card";
import { InstagramPostCard, InstagramPostDetailCard } from "@/components/result-renderers/instagram-post-card";
import { CommentCard } from "@/components/result-renderers/comment-card";
import { HashtagCard } from "@/components/result-renderers/hashtag-card";
import { PlaceCard } from "@/components/result-renderers/place-card";
import { RedditUserCard } from "@/components/result-renderers/reddit-user-card";
import { RedditPostCard, RedditPostDetailCard } from "@/components/result-renderers/reddit-post-card";
import { RedditCommentCard } from "@/components/result-renderers/reddit-comment-card";
import { RedditSubredditCard } from "@/components/result-renderers/reddit-subreddit-card";
import { PinterestPinCard } from "@/components/result-renderers/pinterest-pin-card";
import { PinterestUserCard } from "@/components/result-renderers/pinterest-user-card";
import { PinterestBoardCard } from "@/components/result-renderers/pinterest-board-card";
import { SearchResultsList } from "@/components/result-renderers/search-results-list";
import { RawJsonViewer } from "@/components/result-renderers/raw-json-viewer";

interface Props {
  endpoint: EndpointConfig;
  data: unknown;
  allItems: unknown[];
}

export function ResultsPanel({ endpoint, data, allItems }: Props) {
  const renderer = endpoint.resultRenderer;
  const items = allItems.length > 0 ? allItems : Array.isArray(data) ? data : [];

  // Single-item renderers
  if (endpoint.dataShape === "single" && data && !Array.isArray(data)) {
    switch (renderer) {
      case "instagram-profile":
        return <InstagramProfileCard data={data as never} />;
      case "instagram-post-detail":
        return <InstagramPostDetailCard data={data as never} />;
      case "hashtag":
        return <HashtagCard data={data as never} />;
      case "place":
        return <PlaceCard data={data as never} />;
      case "reddit-user":
        return <RedditUserCard data={data as never} />;
      case "reddit-post-detail":
        return <RedditPostDetailCard data={data as never} />;
      case "reddit-subreddit":
        return <RedditSubredditCard data={data as never} />;
      case "pinterest-pin":
        return <PinterestPinCard data={data as never} />;
      case "pinterest-user":
        return <PinterestUserCard data={data as never} />;
      case "pinterest-board":
        return <PinterestBoardCard data={data as never} />;
      default:
        return <RawJsonViewer data={data} />;
    }
  }

  // List renderers
  if (items.length > 0) {
    switch (renderer) {
      case "instagram-post":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item, i) => (
              <InstagramPostCard key={i} data={item as never} />
            ))}
          </div>
        );
      case "comment":
        return (
          <div className="space-y-2">
            {items.map((item, i) => (
              <CommentCard key={i} data={item as never} />
            ))}
          </div>
        );
      case "reddit-post":
        return (
          <div className="space-y-3">
            {items.map((item, i) => (
              <RedditPostCard key={i} data={item as never} />
            ))}
          </div>
        );
      case "reddit-comment":
        return (
          <div className="space-y-1.5">
            {items.map((item, i) => (
              <RedditCommentCard key={i} data={item as never} />
            ))}
          </div>
        );
      case "pinterest-pin":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item, i) => (
              <PinterestPinCard key={i} data={item as never} />
            ))}
          </div>
        );
      case "search-results":
        return <SearchResultsList data={items as never[]} />;
      default:
        return <RawJsonViewer data={items} />;
    }
  }

  // Fallback
  if (data) {
    return <RawJsonViewer data={data} />;
  }

  return null;
}
