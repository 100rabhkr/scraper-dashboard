export type Platform = "instagram" | "reddit" | "pinterest";
export type DataShape = "single" | "list";

export interface FieldConfig {
  name: string;
  label: string;
  type: "text" | "number" | "select";
  required: boolean;
  placeholder?: string;
  defaultValue?: string | number;
  options?: { label: string; value: string }[];
  min?: number;
  max?: number;
  group?: "auth";
}

export interface EndpointConfig {
  id: string;
  platform: Platform;
  label: string;
  description: string;
  apiPath: string;
  backendPath: string;
  fields: FieldConfig[];
  dataShape: DataShape;
  resultRenderer: string;
  supportsPagination: boolean;
}

const igAuth: FieldConfig[] = [
  { name: "session_id", label: "Session ID", type: "text", required: false, placeholder: "Optional", group: "auth" },
  { name: "csrftoken", label: "CSRF Token", type: "text", required: false, placeholder: "Optional", group: "auth" },
];

export const ENDPOINTS: EndpointConfig[] = [
  // Instagram
  {
    id: "ig-profile", platform: "instagram", label: "Profile Lookup",
    description: "Fetch profile metadata",
    apiPath: "instagram/profile", backendPath: "/api/scrape/profile",
    fields: [
      { name: "username", label: "Username", type: "text", required: true, placeholder: "e.g. natgeo" },
      ...igAuth,
    ],
    dataShape: "single", resultRenderer: "instagram-profile", supportsPagination: false,
  },
  {
    id: "ig-profile-posts", platform: "instagram", label: "Profile Posts",
    description: "Fetch posts from a profile",
    apiPath: "instagram/profile/posts", backendPath: "/api/scrape/profile/posts",
    fields: [
      { name: "username", label: "Username", type: "text", required: false, placeholder: "Username or User ID" },
      { name: "user_id", label: "User ID", type: "text", required: false, placeholder: "Numeric ID" },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 12, min: 1, max: 50 },
      ...igAuth,
    ],
    dataShape: "list", resultRenderer: "instagram-post", supportsPagination: true,
  },
  {
    id: "ig-post", platform: "instagram", label: "Post Details",
    description: "Fetch a single post",
    apiPath: "instagram/post", backendPath: "/api/scrape/post",
    fields: [
      { name: "shortcode", label: "Shortcode", type: "text", required: false, placeholder: "e.g. CxYz123" },
      { name: "url", label: "Post URL", type: "text", required: false, placeholder: "https://instagram.com/p/..." },
      ...igAuth,
    ],
    dataShape: "single", resultRenderer: "instagram-post-detail", supportsPagination: false,
  },
  {
    id: "ig-comments", platform: "instagram", label: "Post Comments",
    description: "Fetch comments on a post",
    apiPath: "instagram/comments", backendPath: "/api/scrape/comments",
    fields: [
      { name: "shortcode", label: "Shortcode", type: "text", required: false, placeholder: "e.g. CxYz123" },
      { name: "url", label: "Post URL", type: "text", required: false, placeholder: "https://instagram.com/p/..." },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 20, min: 1, max: 50 },
      ...igAuth,
    ],
    dataShape: "list", resultRenderer: "comment", supportsPagination: true,
  },
  {
    id: "ig-hashtag", platform: "instagram", label: "Hashtag",
    description: "Fetch hashtag data and posts",
    apiPath: "instagram/hashtag", backendPath: "/api/scrape/hashtag",
    fields: [
      { name: "tag", label: "Hashtag", type: "text", required: true, placeholder: "e.g. travel" },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 12, min: 1, max: 50 },
      ...igAuth,
    ],
    dataShape: "single", resultRenderer: "hashtag", supportsPagination: true,
  },
  {
    id: "ig-hashtag-search", platform: "instagram", label: "Search Hashtags",
    description: "Search hashtags by keyword",
    apiPath: "instagram/hashtag/search", backendPath: "/api/scrape/hashtag/search",
    fields: [
      { name: "query", label: "Query", type: "text", required: true, placeholder: "e.g. food" },
      ...igAuth,
    ],
    dataShape: "list", resultRenderer: "search-results", supportsPagination: false,
  },
  {
    id: "ig-place", platform: "instagram", label: "Place / Location",
    description: "Fetch location data and posts",
    apiPath: "instagram/place", backendPath: "/api/scrape/place",
    fields: [
      { name: "place_id", label: "Place ID", type: "text", required: true, placeholder: "Numeric place ID" },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 12, min: 1, max: 50 },
      ...igAuth,
    ],
    dataShape: "single", resultRenderer: "place", supportsPagination: true,
  },
  {
    id: "ig-place-search", platform: "instagram", label: "Search Places",
    description: "Search locations by keyword",
    apiPath: "instagram/place/search", backendPath: "/api/scrape/place/search",
    fields: [
      { name: "query", label: "Query", type: "text", required: true, placeholder: "e.g. New York" },
      ...igAuth,
    ],
    dataShape: "list", resultRenderer: "search-results", supportsPagination: false,
  },

  // Reddit
  {
    id: "rd-user", platform: "reddit", label: "User Profile",
    description: "Fetch Reddit user profile",
    apiPath: "reddit/user", backendPath: "/api/scrape/reddit/user",
    fields: [
      { name: "username", label: "Username", type: "text", required: true, placeholder: "e.g. spez" },
    ],
    dataShape: "single", resultRenderer: "reddit-user", supportsPagination: false,
  },
  {
    id: "rd-user-posts", platform: "reddit", label: "User Posts",
    description: "Fetch a user's submissions",
    apiPath: "reddit/user/posts", backendPath: "/api/scrape/reddit/user/posts",
    fields: [
      { name: "username", label: "Username", type: "text", required: true, placeholder: "e.g. spez" },
      { name: "sort", label: "Sort", type: "select", required: false, defaultValue: "new", options: [
        { label: "New", value: "new" }, { label: "Hot", value: "hot" }, { label: "Top", value: "top" },
      ]},
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 25, min: 1, max: 100 },
    ],
    dataShape: "list", resultRenderer: "reddit-post", supportsPagination: true,
  },
  {
    id: "rd-subreddit", platform: "reddit", label: "Subreddit Info",
    description: "Fetch subreddit metadata",
    apiPath: "reddit/subreddit", backendPath: "/api/scrape/reddit/subreddit",
    fields: [
      { name: "subreddit", label: "Subreddit", type: "text", required: true, placeholder: "e.g. python" },
    ],
    dataShape: "single", resultRenderer: "reddit-subreddit", supportsPagination: false,
  },
  {
    id: "rd-subreddit-posts", platform: "reddit", label: "Subreddit Posts",
    description: "Fetch posts from a subreddit",
    apiPath: "reddit/subreddit/posts", backendPath: "/api/scrape/reddit/subreddit/posts",
    fields: [
      { name: "subreddit", label: "Subreddit", type: "text", required: true, placeholder: "e.g. python" },
      { name: "sort", label: "Sort", type: "select", required: false, defaultValue: "hot", options: [
        { label: "Hot", value: "hot" }, { label: "New", value: "new" }, { label: "Top", value: "top" }, { label: "Rising", value: "rising" },
      ]},
      { name: "time_filter", label: "Time", type: "select", required: false, options: [
        { label: "All", value: "all" }, { label: "Hour", value: "hour" }, { label: "Day", value: "day" },
        { label: "Week", value: "week" }, { label: "Month", value: "month" }, { label: "Year", value: "year" },
      ]},
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 25, min: 1, max: 100 },
    ],
    dataShape: "list", resultRenderer: "reddit-post", supportsPagination: true,
  },
  {
    id: "rd-post", platform: "reddit", label: "Post Details",
    description: "Fetch a single Reddit post",
    apiPath: "reddit/post", backendPath: "/api/scrape/reddit/post",
    fields: [
      { name: "post_id", label: "Post ID", type: "text", required: false, placeholder: "e.g. abc123" },
      { name: "url", label: "Post URL", type: "text", required: false, placeholder: "https://reddit.com/r/..." },
      { name: "subreddit", label: "Subreddit", type: "text", required: false, placeholder: "Optional" },
    ],
    dataShape: "single", resultRenderer: "reddit-post-detail", supportsPagination: false,
  },
  {
    id: "rd-comments", platform: "reddit", label: "Post Comments",
    description: "Fetch comments on a post",
    apiPath: "reddit/post/comments", backendPath: "/api/scrape/reddit/post/comments",
    fields: [
      { name: "post_id", label: "Post ID", type: "text", required: false, placeholder: "e.g. abc123" },
      { name: "url", label: "Post URL", type: "text", required: false, placeholder: "https://reddit.com/r/..." },
      { name: "subreddit", label: "Subreddit", type: "text", required: false },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 50, min: 1, max: 500 },
    ],
    dataShape: "list", resultRenderer: "reddit-comment", supportsPagination: false,
  },
  {
    id: "rd-search", platform: "reddit", label: "Search Posts",
    description: "Search Reddit posts",
    apiPath: "reddit/search", backendPath: "/api/scrape/reddit/search",
    fields: [
      { name: "query", label: "Query", type: "text", required: true, placeholder: "e.g. python tips" },
      { name: "subreddit", label: "Subreddit", type: "text", required: false, placeholder: "Restrict to subreddit" },
      { name: "sort", label: "Sort", type: "select", required: false, defaultValue: "relevance", options: [
        { label: "Relevance", value: "relevance" }, { label: "Hot", value: "hot" },
        { label: "Top", value: "top" }, { label: "New", value: "new" },
      ]},
      { name: "time_filter", label: "Time", type: "select", required: false, defaultValue: "all", options: [
        { label: "All", value: "all" }, { label: "Hour", value: "hour" }, { label: "Day", value: "day" },
        { label: "Week", value: "week" }, { label: "Month", value: "month" }, { label: "Year", value: "year" },
      ]},
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 25, min: 1, max: 100 },
    ],
    dataShape: "list", resultRenderer: "reddit-post", supportsPagination: true,
  },
  {
    id: "rd-search-subs", platform: "reddit", label: "Search Subreddits",
    description: "Search subreddits by keyword",
    apiPath: "reddit/search/subreddits", backendPath: "/api/scrape/reddit/search/subreddits",
    fields: [
      { name: "query", label: "Query", type: "text", required: true, placeholder: "e.g. programming" },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 25, min: 1, max: 100 },
    ],
    dataShape: "list", resultRenderer: "search-results", supportsPagination: true,
  },

  // Pinterest
  {
    id: "pt-pin", platform: "pinterest", label: "Pin Details",
    description: "Fetch a Pinterest pin",
    apiPath: "pinterest/pin", backendPath: "/api/scrape/pinterest/pin",
    fields: [
      { name: "pin_id", label: "Pin ID", type: "text", required: true, placeholder: "e.g. 1234567890" },
    ],
    dataShape: "single", resultRenderer: "pinterest-pin", supportsPagination: false,
  },
  {
    id: "pt-user", platform: "pinterest", label: "User Profile",
    description: "Fetch Pinterest user profile",
    apiPath: "pinterest/user", backendPath: "/api/scrape/pinterest/user",
    fields: [
      { name: "username", label: "Username", type: "text", required: true, placeholder: "e.g. pinterest" },
    ],
    dataShape: "single", resultRenderer: "pinterest-user", supportsPagination: false,
  },
  {
    id: "pt-user-pins", platform: "pinterest", label: "User Pins",
    description: "Fetch a user's pins",
    apiPath: "pinterest/user/pins", backendPath: "/api/scrape/pinterest/user/pins",
    fields: [
      { name: "username", label: "Username", type: "text", required: true, placeholder: "e.g. pinterest" },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 25, min: 1, max: 50 },
    ],
    dataShape: "list", resultRenderer: "pinterest-pin", supportsPagination: true,
  },
  {
    id: "pt-board", platform: "pinterest", label: "Board Details",
    description: "Fetch board metadata",
    apiPath: "pinterest/board", backendPath: "/api/scrape/pinterest/board",
    fields: [
      { name: "username", label: "Username", type: "text", required: true, placeholder: "Board owner" },
      { name: "board_slug", label: "Board Slug", type: "text", required: true, placeholder: "e.g. travel-ideas" },
    ],
    dataShape: "single", resultRenderer: "pinterest-board", supportsPagination: false,
  },
  {
    id: "pt-board-pins", platform: "pinterest", label: "Board Pins",
    description: "Fetch pins from a board",
    apiPath: "pinterest/board/pins", backendPath: "/api/scrape/pinterest/board/pins",
    fields: [
      { name: "username", label: "Username", type: "text", required: true, placeholder: "Board owner" },
      { name: "board_slug", label: "Board Slug", type: "text", required: true, placeholder: "e.g. travel-ideas" },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 25, min: 1, max: 50 },
    ],
    dataShape: "list", resultRenderer: "pinterest-pin", supportsPagination: true,
  },
  {
    id: "pt-search", platform: "pinterest", label: "Search Pins",
    description: "Search Pinterest pins",
    apiPath: "pinterest/search", backendPath: "/api/scrape/pinterest/search",
    fields: [
      { name: "query", label: "Query", type: "text", required: true, placeholder: "e.g. home decor" },
      { name: "count", label: "Count", type: "number", required: false, defaultValue: 25, min: 1, max: 50 },
    ],
    dataShape: "list", resultRenderer: "pinterest-pin", supportsPagination: true,
  },
];

export function getEndpointsByPlatform(platform: Platform): EndpointConfig[] {
  return ENDPOINTS.filter((e) => e.platform === platform);
}
