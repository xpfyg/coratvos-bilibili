import {
  createAppStore,
  isNativeHost,
  resolveCachedImageUrl,
  resolveProxiedMediaUrl
} from "@cora/sdk";
import type {
  BiliComment,
  BiliEpisode,
  BiliFeedResponse,
  BiliLocalStoreState,
  BiliPlayUrlResponse,
  BiliSearchOrder,
  BiliUpSpaceResponse,
  BiliUserProfile,
  BiliVideoDetailResponse,
  DanmakuItem,
  WatchHistoryRecord
} from "../types";

export type BiliRpcCaller = <T = Record<string, unknown>>(
  operation: string,
  params?: Record<string, unknown>
) => Promise<T>;

export async function callBiliRpc<T = Record<string, unknown>>(
  operation: string,
  params: Record<string, unknown> = {}
): Promise<T> {
  try {
    const res = await fetch("/api/app-rpc/bilibili", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ operation, params })
    });
    return (await res.json()) as T;
  } catch (err) {
    return { ok: false, error: (err as Error)?.message || "网络请求失败" } as T;
  }
}

export const biliStore = createAppStore<BiliLocalStoreState>("bilibili", {
  danmakuEnabled: true,
  danmakuHalfScreen: false,
  preferredQn: 80,
  watchHistory: []
});

export interface WatchHistoryKeyInput {
  bvid?: string;
  aid?: number;
  cid?: number;
  epId?: string;
  seasonId?: string;
  page?: number;
}

export function buildWatchHistoryId(ids: WatchHistoryKeyInput): string {
  if (ids.epId) return ids.epId;
  const base = ids.bvid || (ids.aid ? String(ids.aid) : "") || ids.seasonId || "";
  if (ids.cid && ids.cid > 0) {
    return base ? `${base}:${ids.cid}` : String(ids.cid);
  }
  if (ids.page && ids.page > 1 && base) {
    return `${base}:p${ids.page}`;
  }
  return base;
}

export function recordLocalWatchHistory(entry: WatchHistoryRecord) {
  biliStore.set((prev) => {
    const list = Array.isArray(prev.watchHistory) ? prev.watchHistory : [];
    const filtered = list.filter((it) => it.id !== entry.id);
    return {
      ...prev,
      watchHistory: [entry, ...filtered].slice(0, 48)
    };
  });
}

export function getLocalResumeSeconds(idOrTarget: string | WatchHistoryKeyInput): number {
  const list = biliStore.get().watchHistory || [];
  let hit: WatchHistoryRecord | undefined;
  if (typeof idOrTarget === "string") {
    hit =
      list.find((it) => it.id === idOrTarget || it.epId === idOrTarget) ||
      list.find((it) => it.bvid === idOrTarget && (!it.page || it.page <= 1)) ||
      list.find((it) => it.bvid === idOrTarget);
  } else {
    const { bvid, aid, cid, epId, seasonId, page } = idOrTarget;
    if (epId) {
      hit = list.find((it) => it.id === epId || it.epId === epId);
    } else if (cid && cid > 0) {
      const cidKey = buildWatchHistoryId({ bvid, aid, cid });
      hit = list.find((it) => it.id === cidKey || it.cid === cid);
    } else if (page && page > 1) {
      const pageKey = buildWatchHistoryId({ bvid, aid, page });
      hit = list.find((it) => it.id === pageKey || (bvid && it.bvid === bvid && it.page === page));
    } else {
      const base = bvid || (aid ? String(aid) : "") || seasonId || "";
      if (base) {
        hit =
          list.find((it) => it.id === base) ||
          list.find((it) => it.bvid === base && (!it.page || it.page <= 1)) ||
          list.find((it) => it.bvid === base);
      }
    }
  }
  if (!hit || hit.progressSec <= 5) return 0;
  if (hit.durationSec > 0 && hit.progressSec >= hit.durationSec - 12) return 0;
  return Math.floor(hit.progressSec);
}

export function parseBiliTarget(raw?: string): { bvid?: string; epId?: string; seasonId?: string; page?: number; t?: number } {
  const str = String(raw || "").trim();
  if (!str) return {};
  let page: number | undefined;
  let t: number | undefined;
  try {
    if (str.includes("?")) {
      const u = new URL(str.startsWith("http") ? str : `https://www.bilibili.com${str.startsWith("/") ? "" : "/"}${str}`);
      const pVal = Number(u.searchParams.get("p") || 0);
      if (pVal > 1) page = pVal;
      const tVal = Number(u.searchParams.get("t") || 0);
      if (tVal > 0) t = Math.floor(tVal);
    }
  } catch {
    /* ignore */
  }
  const pgc = str.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || str.match(/^(ep|ss)(\d+)$/i);
  if (pgc) {
    const kind = pgc[1].toLowerCase();
    return kind === "ep" ? { epId: pgc[2], t } : { seasonId: pgc[2], t };
  }
  const bv = str.match(/(BV[0-9A-Za-z]+)/i);
  if (bv) return { bvid: bv[1], page, t };
  return {};
}

export function imgUrl(raw?: string): string {
  if (!raw) return "";
  return resolveCachedImageUrl(raw);
}

export function resolveVideoStreamUrl(raw?: string): string {
  if (!raw) return "";
  return isNativeHost() ? raw : resolveProxiedMediaUrl(raw);
}

export function formatStatCount(n?: number): string {
  const num = Number(n || 0);
  if (!Number.isFinite(num) || num <= 0) return "0";
  if (num >= 100000000) return `${(num / 100000000).toFixed(1)}亿`;
  if (num >= 10000) return `${(num / 10000).toFixed(1)}万`;
  return String(Math.floor(num));
}

export function formatPubDate(ts?: number): string {
  const sec = Number(ts || 0);
  if (!sec) return "";
  const d = new Date(sec * 1000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function formatSecondsClock(sec?: number): string {
  const total = Math.max(0, Math.floor(Number(sec || 0)));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (v: number) => String(v).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

/**
 * Creates a throttled progress reporter that prevents flooding `/x/v2/history/report`
 * on every 250ms `onTimeUpdate` tick while ensuring flush on exit/switch.
 */
export function createProgressReporter(rpc: BiliRpcCaller = callBiliRpc, throttleMs = 10000) {
  let lastSentAt = 0;
  let lastKey = "";
  let lastSec = -1;

  return {
    async report(aid: number | undefined, cid: number | undefined, currentTime: number, force = false) {
      if (!aid || !cid) return { skipped: true };
      const sec = Math.max(0, Math.floor(Number(currentTime) || 0));
      const key = `${aid}:${cid}`;
      const now = Date.now();
      if (!force) {
        if (key === lastKey && Math.abs(sec - lastSec) < 3) return { skipped: true };
        if (key === lastKey && now - lastSentAt < throttleMs) return { skipped: true };
      }
      lastKey = key;
      lastSec = sec;
      lastSentAt = now;
      return rpc("reportProgress", { aid, cid, progressSec: sec });
    },
    reset() {
      lastSentAt = 0;
      lastKey = "";
      lastSec = -1;
    }
  };
}

export function resolveDetailEpisodes(detail?: BiliVideoDetailResponse | null): BiliEpisode[] {
  if (!detail?.video) return [];
  if (Array.isArray(detail.episodes) && detail.episodes.length > 0) {
    return detail.episodes;
  }
  const video = detail.video;
  const rawParts = video.parts;
  if (!Array.isArray(rawParts) || rawParts.length === 0) return [];
  return rawParts.map((p, idx) => {
    const pageNum = p.page ?? idx + 1;
    return {
      id: `p${pageNum}-${p.cid ?? idx}`,
      bvid: video.bvid,
      aid: video.aid,
      cid: p.cid,
      page: pageNum,
      title: p.title || `P${pageNum}`,
      duration: p.duration,
      durationSec: p.durationSec,
      url: video.bvid ? `https://www.bilibili.com/video/${video.bvid}?p=${pageNum}` : video.url
    };
  });
}

export const biliApi = {
  userProfile: () => callBiliRpc<BiliUserProfile>("userProfile"),
  qrGenerate: () => callBiliRpc<{ ok: boolean; url?: string; qrcodeKey?: string; error?: string }>("qrGenerate"),
  qrPoll: (qrcodeKey: string) =>
    callBiliRpc<{ ok: boolean; code: number; message: string; profile?: BiliUserProfile }>("qrPoll", { qrcodeKey }),
  logout: () => callBiliRpc<{ ok: boolean }>("logout"),
  homeFeed: (page = 1) => callBiliRpc<BiliFeedResponse>("homeFeed", { page }),
  popularFeed: (page = 1, pageSize = 24) => callBiliRpc<BiliFeedResponse>("popularFeed", { page, pageSize }),
  bangumiFeed: (page = 1) => callBiliRpc<BiliFeedResponse>("bangumiFeed", { page }),
  dynamicFeed: (page = 1) => callBiliRpc<BiliFeedResponse>("dynamicFeed", { page }),
  historyFeed: () => callBiliRpc<BiliFeedResponse>("historyFeed", {}),
  searchVideos: (keyword: string, page = 1, order: BiliSearchOrder = "totalrank") =>
    callBiliRpc<BiliFeedResponse>("searchVideos", { keyword, page, order }),
  videoDetail: (params: { bvid?: string; id?: string; url?: string; page?: number; epId?: string; seasonId?: string }) =>
    callBiliRpc<BiliVideoDetailResponse>("videoDetail", params),
  videoComments: (params: { oid: number; mode?: 2 | 3; page?: number; nextOffset?: string; sessionId?: string }) =>
    callBiliRpc<{
      ok: boolean;
      comments: BiliComment[];
      totalCount: number;
      hasMore: boolean;
      nextOffset: string;
      nextPage: number;
      sessionId: string;
      mode: 2 | 3;
    }>("videoComments", params),
  commentReplies: (params: { oid: number; rpid: string; page?: number }) =>
    callBiliRpc<{
      ok: boolean;
      replies: Array<{ id: string; user: string; avatar: string; level: number; message: string; likeCount: number; location?: string }>;
      totalCount: number;
      hasMore: boolean;
      error?: string;
    }>("commentReplies", params),
  playUrl: (params: {
    bvid?: string;
    aid?: number;
    cid?: number;
    epId?: string;
    seasonId?: string;
    url?: string;
    page?: number;
    qn?: number;
  }) => callBiliRpc<BiliPlayUrlResponse>("playUrl", params),
  danmaku: (params: { cid: number; segmentIndex?: number }) =>
    callBiliRpc<{ ok: boolean; cid?: number; items: DanmakuItem[] }>("danmaku", params),
  reportProgress: (params: { aid: number; cid: number; progressSec: number }) =>
    callBiliRpc<{ ok: boolean; needLogin?: boolean }>("reportProgress", params),
  likeVideo: (bvid: string, like: boolean) =>
    callBiliRpc<{ ok: boolean; needLogin?: boolean; liked?: boolean; error?: string }>("likeVideo", { bvid, like }),
  coinVideo: (bvid: string, multiply: 1 | 2 = 1) =>
    callBiliRpc<{ ok: boolean; needLogin?: boolean; coinAdded?: number; error?: string }>("coinVideo", { bvid, multiply }),
  favVideo: (aid: number, fav: boolean) =>
    callBiliRpc<{ ok: boolean; needLogin?: boolean; favorited?: boolean; error?: string }>("favVideo", { aid, fav }),
  tripleVideo: (bvid: string) =>
    callBiliRpc<{ ok: boolean; needLogin?: boolean; like?: boolean; coin?: boolean; fav?: boolean; error?: string }>(
      "tripleVideo",
      { bvid }
    ),
  followUser: (mid: number, follow: boolean) =>
    callBiliRpc<{ ok: boolean; needLogin?: boolean; following?: boolean; error?: string }>("followUser", { mid, follow }),
  upSpace: (params: { mid: number; name?: string; order?: "pubdate" | "click"; page?: number }) =>
    callBiliRpc<BiliUpSpaceResponse>("upSpace", params)
};
