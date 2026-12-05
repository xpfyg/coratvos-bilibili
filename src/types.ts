export type BiliTabId = "home" | "popular" | "bangumi" | "dynamic" | "history";

export type BiliSearchOrder = "totalrank" | "click" | "pubdate" | "dm" | "stow";

export interface BiliMediaCard {
  id: string;
  bvid?: string;
  aid?: number;
  cid?: number;
  epId?: string;
  seasonId?: string;
  url: string;
  title: string;
  subtitle?: string;
  author?: string;
  mid?: number;
  stat?: string;
  view?: number;
  danmaku?: number;
  duration?: string;
  durationSec?: number;
  progressSec?: number;
  topBadge?: string;
  eyebrow?: string;
  badges?: string[];
  desc?: string;
  cover: string;
  backdrop: string;
  cardAspect?: "16:9" | "2:3";
}

export interface BiliShelf {
  id: string;
  title: string;
  subtitle?: string;
  cardAspect?: "16:9" | "2:3";
  items: BiliMediaCard[];
}

export interface BiliFeedResponse {
  ok: boolean;
  needLogin?: boolean;
  error?: string;
  message?: string;
  heroItems?: BiliMediaCard[];
  shelves?: BiliShelf[];
  items?: BiliMediaCard[];
  hasMore?: boolean;
  page?: number;
  numPages?: number;
  total?: number;
}

export interface BiliEpisode {
  id: string;
  bvid?: string;
  aid?: number;
  cid?: number;
  epId?: string;
  page?: number;
  badge?: string;
  title: string;
  url: string;
  duration?: string;
  durationSec?: number;
  active?: boolean;
}

export interface BiliSubReply {
  id?: string;
  user: string;
  avatar: string;
  level?: number;
  message: string;
  likeCount: number;
  location?: string;
}

export interface BiliComment {
  id: string;
  user: string;
  mid: number;
  avatar: string;
  level: number;
  vipLabel?: string;
  message: string;
  likeCount: number;
  ctime: number;
  location?: string;
  isTop?: boolean;
  upLiked?: boolean;
  subCount: number;
  subReplies: BiliSubReply[];
}

export interface BiliOwnerProfile {
  mid: number;
  name: string;
  avatar: string;
  sign: string;
  level?: number;
  officialTitle?: string;
  banner?: string;
  fans: number;
  archiveCount: number;
  likeNum: number;
  following: boolean;
}

export interface BiliVideoDetailResponse {
  ok: boolean;
  error?: string;
  kind?: "ugc" | "pgc";
  loggedIn?: boolean;
  video?: {
    bvid: string;
    aid: number;
    cid: number;
    epId?: string;
    seasonId?: string;
    url: string;
    title: string;
    desc: string;
    cover: string;
    backdrop: string;
    pubdate: number;
    duration: string;
    tname: string;
    onlineTotal?: string;
    rating?: string;
    tags: string[];
    parts?: Array<{
      cid?: number;
      page?: number;
      title?: string;
      duration?: string;
      durationSec?: number;
    }>;
    stat: {
      view: number;
      danmaku: number;
      reply: number;
      favorite: number;
      coin: number;
      share: number;
      like: number;
    };
  };
  relation?: {
    liked: boolean;
    coinCount: number;
    favorited: boolean;
    following: boolean;
  };
  owner?: BiliOwnerProfile | null;
  episodes?: BiliEpisode[];
  comments?: BiliComment[];
  totalComments?: number;
  commentCursor?: {
    hasMore: boolean;
    nextOffset: string;
    nextPage: number;
    sessionId: string;
    mode: 2 | 3;
  };
  related?: BiliMediaCard[];
}

export interface BiliQualityOption {
  qn: number;
  label: string;
  codecs?: string;
  hdr?: boolean;
  dolby?: boolean;
  available?: boolean;
}

export interface BiliPlayUrlResponse {
  ok: boolean;
  error?: string;
  code?: number;
  mode?: "dash" | "mp4";
  videoUrl?: string;
  audioUrl?: string;
  headers?: Record<string, string>;
  qualities?: BiliQualityOption[];
  currentQn?: number;
  duration?: number;
  cid?: number;
  aid?: number;
  bvid?: string;
  epId?: string;
  isPreview?: boolean;
}

export interface DanmakuItem {
  id: string;
  timeSec: number;
  mode: number;
  fontSize: number;
  colorHex: string;
  text: string;
}

export interface BiliUserProfile {
  ok?: boolean;
  loggedIn: boolean;
  mid?: number;
  name?: string;
  avatar?: string;
  vipLabel?: string;
}

export interface BiliUpSpaceResponse {
  ok: boolean;
  error?: string;
  profile?: BiliOwnerProfile;
  videos?: BiliMediaCard[];
  totalCount?: number;
  hasMore?: boolean;
}

export interface WatchHistoryRecord {
  id: string;
  bvid?: string;
  cid?: number;
  page?: number;
  epId?: string;
  url: string;
  title: string;
  author?: string;
  cover: string;
  progressSec: number;
  durationSec: number;
  updatedAt: number;
}

export interface BiliLocalStoreState extends Record<string, unknown> {
  danmakuEnabled: boolean;
  danmakuHalfScreen: boolean;
  preferredQn: number;
  watchHistory: WatchHistoryRecord[];
}
