export interface ScrapeResponse<T = unknown> {
  success: boolean;
  cached: boolean;
  data: T;
  error: string | null;
  pagination: PaginationInfo | null;
}

export interface PaginationInfo {
  has_next_page: boolean;
  end_cursor: string;
}

// Instagram
export interface ProfileData {
  user_id: string; username: string; full_name: string; biography: string;
  profile_pic_url: string; is_private: boolean; is_verified: boolean;
  follower_count: number; following_count: number; media_count: number;
  external_url: string; category: string;
}

export interface ProfilePostData {
  shortcode: string; post_id: string; caption: string; timestamp: number;
  like_count: number; comment_count: number; thumbnail_url: string;
  is_video: boolean; video_view_count: number;
}

export interface PostData {
  post_id: string; shortcode: string; owner_id: string; owner_username: string;
  caption: string; timestamp: number; like_count: number; comment_count: number;
  media_type: string; media_urls: string[]; thumbnail_url: string;
  is_video: boolean; video_url: string; video_view_count: number;
  location_name: string; location_id: string; accessibility_caption: string;
}

export interface CommentData {
  comment_id: string; text: string; timestamp: number;
  owner_id: string; owner_username: string; owner_profile_pic: string;
  like_count: number; reply_count: number;
}

export interface HashtagData {
  tag_id: string; name: string; media_count: number; profile_pic_url: string;
  posts: HashtagPostData[];
}

export interface HashtagPostData {
  shortcode: string; post_id: string; caption: string; timestamp: number;
  like_count: number; comment_count: number; thumbnail_url: string; is_video: boolean;
}

export interface HashtagSearchResult {
  name: string; media_count: number; search_result_subtitle: string;
}

export interface PlaceData {
  place_id: string; name: string; slug: string; lat: number; lng: number;
  address: string; city: string; media_count: number; profile_pic_url: string;
  posts: PlacePostData[];
}

export interface PlacePostData {
  shortcode: string; post_id: string; caption: string; timestamp: number;
  like_count: number; comment_count: number; thumbnail_url: string; is_video: boolean;
}

export interface PlaceSearchResult {
  place_id: string; name: string; address: string; lat: number; lng: number;
}

// Reddit
export interface RedditUserData {
  user_id: string; username: string; display_name: string; bio: string;
  icon_url: string; is_verified: boolean; is_gold: boolean; is_mod: boolean;
  link_karma: number; comment_karma: number; total_karma: number;
  created_utc: number; has_verified_email: boolean;
}

export interface RedditPostData {
  post_id: string; title: string; selftext: string; author: string;
  subreddit: string; subreddit_id: string; permalink: string; url: string;
  thumbnail: string; score: number; upvote_ratio: number; num_comments: number;
  created_utc: number; is_self: boolean; is_video: boolean; over_18: boolean;
  spoiler: boolean; stickied: boolean; link_flair_text: string; media_url: string;
}

export interface RedditCommentData {
  comment_id: string; author: string; body: string; score: number;
  created_utc: number; parent_id: string; depth: number;
  is_submitter: boolean; stickied: boolean; edited: boolean;
}

export interface RedditSubredditData {
  subreddit_id: string; name: string; display_name: string; title: string;
  description: string; public_description: string; subscribers: number;
  active_user_count: number; created_utc: number; over18: boolean;
  icon_url: string; banner_url: string; subreddit_type: string;
}

export interface RedditSubredditSearchResultData {
  name: string; title: string; public_description: string;
  subscribers: number; icon_url: string; over18: boolean;
}

// Pinterest
export interface PinterestPinData {
  pin_id: string; title: string; description: string; dominant_color: string;
  image_url: string; link: string; repin_count: number; comment_count: number;
  save_count: number; created_at: string; pinner_username: string;
  pinner_full_name: string; board_name: string; board_url: string;
}

export interface PinterestUserData {
  user_id: string; username: string; full_name: string; bio: string;
  profile_image_url: string; website_url: string; follower_count: number;
  following_count: number; pin_count: number; board_count: number;
  is_verified: boolean; domain_verified: boolean;
}

export interface PinterestBoardData {
  board_id: string; name: string; description: string; url: string;
  pin_count: number; follower_count: number; image_url: string;
  owner_username: string; is_collaborative: boolean; privacy: string;
}
