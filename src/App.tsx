import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  TVNavigationStack,
  useAIAction,
  useAIContext,
  useIsAppActive,
  useNavigationStack,
  useRemoteProfile,
  useSystem,
  type AppProps,
  type LaunchParams,
  type TVRouteBase
} from "@cora/sdk";
import { biliApi, parseBiliTarget } from "./services/biliRpc";
import { HomeBrowse } from "./screens/HomeBrowse";
import { SearchSheet } from "./screens/SearchSheet";
import { LoginModal } from "./screens/LoginModal";
import { VideoDetail } from "./screens/VideoDetail";
import { UpSpace } from "./screens/UpSpace";
import { PlayerStage, type PlayerActionHandle } from "./screens/PlayerStage";
import type {
  BiliEpisode,
  BiliMediaCard,
  BiliShelf,
  BiliTabId,
  BiliUserProfile,
  BiliVideoDetailResponse
} from "./types";
import "./bilibili.css";

interface DetailRecord {
  detail: BiliVideoDetailResponse | null;
  loading: boolean;
  error: string | null;
}

type BiliRoute =
  | ({ key: "browse"; kind: "browse" } & TVRouteBase)
  | ({
      key: string;
      kind: "detail";
      mediaKey: string;
      url?: string;
      bvid?: string;
      epId?: string;
      seasonId?: string;
      page?: number;
    } & TVRouteBase)
  | ({ key: string; kind: "space"; mid: number; name?: string } & TVRouteBase)
  | ({
      key: string;
      kind: "play";
      mediaKey: string;
      bvid?: string;
      aid?: number;
      cid?: number;
      epId?: string;
      seasonId?: string;
      url?: string;
      page?: number;
      startSeconds?: number;
      title?: string;
    } & TVRouteBase);

export function extractAiLaunchCommand(launch?: LaunchParams): { tool: string; args: Record<string, unknown> } | null {
  if (!launch) return null;
  if (launch.route !== "ai" && !launch.command) return null;
  const cmd = (launch.command || {}) as { tool?: unknown; args?: unknown };
  const tool = typeof cmd.tool === "string" ? cmd.tool.trim() : "";
  if (!tool) return null;
  const args =
    cmd.args && typeof cmd.args === "object" && !Array.isArray(cmd.args)
      ? (cmd.args as Record<string, unknown>)
      : {};
  return { tool, args };
}

export function resolveDetailKey(target: {
  detailKey?: string;
  seasonId?: string;
  epId?: string;
  bvid?: string;
  id?: string;
  url?: string;
}): string {
  if (target.detailKey) return target.detailKey;
  const parsedUrl = target.url ? parseBiliTarget(target.url) : {};
  const parsedId = target.id ? parseBiliTarget(target.id) : {};
  const parsedBv = target.bvid ? parseBiliTarget(target.bvid) : {};
  const seasonId = target.seasonId || parsedUrl.seasonId || parsedId.seasonId;
  const epId = target.epId || parsedUrl.epId || parsedId.epId;
  const bvid = target.bvid || parsedUrl.bvid || parsedId.bvid || parsedBv.bvid;
  if (seasonId) return `ss${seasonId}`;
  if (epId) return `ep${epId}`;
  if (bvid) return bvid;
  return String(target.id || target.url || "");
}

export const BilibiliApp: React.FC<AppProps> = ({ launch }) => {
  const { exit, toast } = useSystem();
  const isAppActive = useIsAppActive();
  const nav = useNavigationStack<BiliRoute>({ key: "browse", kind: "browse" });

  const [user, setUser] = useState<BiliUserProfile>({ loggedIn: false });
  const [activeTab, setActiveTab] = useState<BiliTabId>("home");

  const [heroItems, setHeroItems] = useState<BiliMediaCard[]>([]);
  const [shelves, setShelves] = useState<BiliShelf[]>([]);
  const [gridItems, setGridItems] = useState<BiliMediaCard[]>([]);
  const [feedLoading, setFeedLoading] = useState(true);
  const [feedNeedLogin, setFeedNeedLogin] = useState(false);
  const [popularPage, setPopularPage] = useState(1);
  const [hasMorePopular, setHasMorePopular] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);

  const [detailMap, setDetailMap] = useState<Record<string, DetailRecord>>({});
  const detailMapRef = useRef(detailMap);
  detailMapRef.current = detailMap;

  const handledLaunchRef = useRef<unknown>(null);
  const playerActionRef = useRef<PlayerActionHandle | null>(null);
  const pendingOpenVideoRef = useRef<Record<string, unknown> | null>(null);
  const tabSeqRef = useRef(0);
  const activeTabRef = useRef<BiliTabId>(activeTab);
  activeTabRef.current = activeTab;

  const refreshProfile = useCallback(async () => {
    const profile = await biliApi.userProfile();
    if (profile && typeof profile.loggedIn === "boolean") {
      setUser(profile);
    }
  }, []);

  useEffect(() => {
    void refreshProfile();
  }, [refreshProfile]);

  const loadTab = useCallback(async (tab: BiliTabId, page = 1, append = false) => {
    const seq = ++tabSeqRef.current;
    if (!append) {
      setHeroItems([]);
      setShelves([]);
      setGridItems([]);
      setHasMorePopular(false);
    }
    setFeedLoading(true);
    setFeedNeedLogin(false);
    try {
      if (tab === "home") {
        const res = await biliApi.homeFeed(page);
        if (seq !== tabSeqRef.current || activeTabRef.current !== "home") return;
        if (res.ok) {
          const fallbackShelves =
            res.shelves && res.shelves.length > 0
              ? res.shelves
              : Array.isArray(res.items) && res.items.length > 0
                ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9" as const, items: res.items }]
                : [];
          setHeroItems(res.heroItems || []);
          setShelves(fallbackShelves);
          setGridItems([]);
        }
      } else if (tab === "popular") {
        const res = await biliApi.popularFeed(page, 24);
        if (seq !== tabSeqRef.current || activeTabRef.current !== "popular") return;
        if (res.ok) {
          setHeroItems([]);
          setShelves([]);
          setPopularPage(page);
          setHasMorePopular(Boolean(res.hasMore));
          const list = res.items || [];
          setGridItems((prev) => {
            if (!append) return list;
            const seen = new Set(prev.map((x) => x.id));
            return [...prev, ...list.filter((x) => !seen.has(x.id))];
          });
        }
      } else if (tab === "bangumi") {
        const res = await biliApi.bangumiFeed(page);
        if (seq !== tabSeqRef.current || activeTabRef.current !== "bangumi") return;
        if (res.ok) {
          const fallbackShelves =
            res.shelves && res.shelves.length > 0
              ? res.shelves
              : Array.isArray(res.items) && res.items.length > 0
                ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9" as const, items: res.items }]
                : [];
          setHeroItems(res.heroItems || []);
          setShelves(fallbackShelves);
          setGridItems([]);
        }
      } else if (tab === "dynamic") {
        const res = await biliApi.dynamicFeed(page);
        if (seq !== tabSeqRef.current || activeTabRef.current !== "dynamic") return;
        setHeroItems([]);
        setShelves([]);
        if (res.needLogin) {
          setFeedNeedLogin(true);
          setGridItems([]);
        } else {
          setGridItems(res.items || []);
        }
      } else if (tab === "history") {
        const res = await biliApi.historyFeed();
        if (seq !== tabSeqRef.current || activeTabRef.current !== "history") return;
        setHeroItems([]);
        setShelves([]);
        if (res.needLogin) {
          setFeedNeedLogin(true);
          setGridItems([]);
        } else {
          setGridItems(res.items || []);
        }
      }
    } finally {
      if (seq === tabSeqRef.current) {
        setFeedLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadTab(activeTab, 1, false);
  }, [activeTab, loadTab]);

  const fetchAndStoreDetail = useCallback(
    async (
      mediaKey: string,
      params: { bvid?: string; id?: string; url?: string; page?: number; epId?: string; seasonId?: string }
    ) => {
      setDetailMap((prev) => ({
        ...prev,
        [mediaKey]: prev[mediaKey]?.detail
          ? prev[mediaKey]
          : { detail: null, loading: true, error: null }
      }));
      const res = await biliApi.videoDetail(params);
      setDetailMap((prev) => ({
        ...prev,
        [mediaKey]: {
          detail: res.ok ? res : null,
          loading: false,
          error: res.ok ? null : res.error || "获取视频详情失败"
        }
      }));
      return res;
    },
    []
  );

  const openDetail = useCallback(
    (cardOrId: BiliMediaCard | string) => {
      const raw = typeof cardOrId === "string" ? cardOrId : cardOrId.url || cardOrId.bvid || cardOrId.id;
      const parsed = parseBiliTarget(raw);
      const bvid = typeof cardOrId === "object" ? cardOrId.bvid || parsed.bvid : parsed.bvid;
      const epId = typeof cardOrId === "object" ? cardOrId.epId || parsed.epId : parsed.epId;
      const seasonId = typeof cardOrId === "object" ? cardOrId.seasonId || parsed.seasonId : parsed.seasonId;
      const url = typeof cardOrId === "object" ? cardOrId.url : raw.startsWith("http") ? raw : undefined;
      const mediaKey = resolveDetailKey({
        seasonId,
        epId,
        bvid,
        id: typeof cardOrId === "object" ? cardOrId.id : raw,
        url
      });
      if (!mediaKey) return;

      nav.push({
        key: `detail-${mediaKey}-${Date.now()}`,
        kind: "detail",
        mediaKey,
        bvid,
        epId,
        seasonId,
        url,
        page: parsed.page
      });
      void fetchAndStoreDetail(mediaKey, { bvid, epId, seasonId, id: mediaKey, url, page: parsed.page });
    },
    [nav, fetchAndStoreDetail]
  );

  const openPlayerDirect = useCallback(
    (params: {
      detailKey?: string;
      url?: string;
      bvid?: string;
      id?: string;
      epId?: string;
      seasonId?: string;
      page?: number;
      startSeconds?: number;
      title?: string;
      cid?: number;
      aid?: number;
    }) => {
      const raw = params.url || params.bvid || params.id || "";
      const parsed = parseBiliTarget(raw);
      const bvid = params.bvid || parsed.bvid;
      const epId = params.epId || parsed.epId;
      const seasonId = params.seasonId || parsed.seasonId;
      const page = params.page || parsed.page || 1;
      const startSeconds = params.startSeconds ?? parsed.t;
      const mediaKey = resolveDetailKey({
        detailKey: params.detailKey,
        seasonId,
        epId,
        bvid,
        id: params.id,
        url: params.url
      });
      if (!mediaKey) return;

      nav.push({
        key: `play-${mediaKey}-${page}-${Date.now()}`,
        kind: "play",
        mediaKey,
        bvid,
        aid: params.aid,
        cid: params.cid,
        epId,
        seasonId,
        url: params.url,
        page,
        startSeconds,
        title: params.title
      });

      if (!detailMapRef.current[mediaKey]?.detail) {
        void fetchAndStoreDetail(mediaKey, { bvid, epId, seasonId, id: mediaKey, url: params.url, page });
      }
    },
    [nav, fetchAndStoreDetail]
  );

  const openUpSpace = useCallback(
    (mid: number, name?: string) => {
      if (!mid) return;
      nav.push({
        key: `space-${mid}-${Date.now()}`,
        kind: "space",
        mid,
        name
      });
    },
    [nav]
  );

  const handlePatchDetail = useCallback(
    (mediaKey: string, updater: (prev: BiliVideoDetailResponse) => BiliVideoDetailResponse) => {
      setDetailMap((prev) => {
        const rec = prev[mediaKey];
        if (!rec?.detail) return prev;
        return {
          ...prev,
          [mediaKey]: { ...rec, detail: updater(rec.detail) }
        };
      });
    },
    []
  );

  const handleFollowSynced = useCallback((mid: number, following: boolean) => {
    setDetailMap((prev) => {
      const next = { ...prev };
      for (const [k, rec] of Object.entries(next)) {
        if (rec.detail?.owner?.mid === mid) {
          next[k] = {
            ...rec,
            detail: {
              ...rec.detail,
              owner: { ...rec.detail.owner, following },
              relation: {
                ...(rec.detail.relation || { liked: false, coinCount: 0, favorited: false, following }),
                following
              }
            }
          };
        }
      }
      return next;
    });
  }, []);

  const currentRoute = nav.current;
  const currentDetail =
    currentRoute.kind === "detail" || currentRoute.kind === "play" ? detailMap[currentRoute.mediaKey]?.detail || null : null;

  // Remote profile sync for browse/detail/space (player screen delegates nas.play to TVPlayerViewController)
  const remoteParams = useMemo(() => {
    if (currentRoute.kind === "play") return null;
    return {
      scene: "nas.browse" as const,
      title:
        currentRoute.kind === "detail"
          ? currentDetail?.video?.title || "视频详情"
          : currentRoute.kind === "space"
            ? currentRoute.name || "UP主空间"
            : "哔哩哔哩 TV",
      subtitle: currentRoute.kind === "detail" ? currentDetail?.owner?.name : undefined
    };
  }, [currentRoute, currentDetail]);
  useRemoteProfile(remoteParams);

  // Visible cards for AI `open_video`
  const visibleFeedItems = useMemo(() => {
    if (gridItems.length > 0) return gridItems;
    const shelfItems = shelves.flatMap((s) => s.items);
    return [...heroItems, ...shelfItems];
  }, [gridItems, shelves, heroItems]);

  const liveStateRef = useRef({
    currentRoute,
    currentDetail,
    visibleFeedItems,
    feedLoading,
    activeTab,
    user,
    loginOpen,
    searchOpen
  });
  liveStateRef.current = {
    currentRoute,
    currentDetail,
    visibleFeedItems,
    feedLoading,
    activeTab,
    user,
    loginOpen,
    searchOpen
  };

  const executeAiTool = useCallback(
    async (tool: string, args: Record<string, unknown> = {}) => {
      const st = liveStateRef.current;

      if (tool === "get_feed") {
        return {
          ok: true,
          route: st.currentRoute.kind || "browse",
          activeTab: st.activeTab,
          loggedIn: st.user.loggedIn,
          itemCount: st.visibleFeedItems.length,
          items: st.visibleFeedItems.slice(0, 12).map((it, idx) => ({
            index: idx,
            bvid: it.bvid || it.id,
            title: it.title,
            author: it.author
          })),
          detail: st.currentDetail?.video
            ? {
                bvid: st.currentDetail.video.bvid,
                title: st.currentDetail.video.title,
                owner: st.currentDetail.owner?.name,
                episodes: st.currentDetail.episodes?.length || 0
              }
            : null,
          player: playerActionRef.current?.getSnapshot() || null
        };
      }

      if (tool === "open_up_space") {
        if (st.currentDetail?.owner?.mid) {
          openUpSpace(st.currentDetail.owner.mid, st.currentDetail.owner.name);
          return { ok: true, mid: st.currentDetail.owner.mid, name: st.currentDetail.owner.name };
        }
        return { ok: false, error: "当前页面没有可进入的 UP 主主页" };
      }

      if (tool === "follow_up") {
        const mid = st.currentDetail?.owner?.mid || (st.currentRoute.kind === "space" ? st.currentRoute.mid : 0);
        if (!mid) return { ok: false, error: "当前页面没有可关注的 UP 主" };
        const follow = args.follow !== false;
        const res = await biliApi.followUser(mid, follow);
        if (res.needLogin) {
          setLoginOpen(true);
          return { ok: false, needLogin: true };
        }
        if (res.ok) {
          handleFollowSynced(mid, follow);
        }
        return res;
      }

      if (tool === "switch_tab") {
        const tabId = String(args.tabId || "home") as BiliTabId;
        if (!["home", "popular", "bangumi", "dynamic", "history"].includes(tabId)) {
          return { ok: false, error: `未知标签: ${tabId}` };
        }
        nav.reset({ key: "browse", kind: "browse" });
        setSearchOpen(false);
        setSearchKeyword("");
        setLoginOpen(false);
        setActiveTab(tabId);
        return { ok: true, tabId };
      }

      if (tool === "search_videos") {
        const kw = String(args.keyword || "").trim();
        if (!kw) return { ok: false, error: "缺少搜索关键词" };
        setSearchKeyword(kw);
        setSearchOpen(true);
        const res = await biliApi.searchVideos(kw, 1, "totalrank");
        return {
          ok: res.ok,
          keyword: kw,
          items: (res.items || []).slice(0, 10).map((it, idx) => ({
            index: idx,
            bvid: it.bvid || it.id,
            title: it.title,
            author: it.author
          }))
        };
      }

      if (tool === "open_video") {
        if (args.id) {
          const idStr = String(args.id).trim();
          openPlayerDirect({ id: idStr, url: idStr.startsWith("http") ? idStr : undefined });
          return { ok: true, id: idStr };
        }

        let candidates = st.visibleFeedItems;
        if (candidates.length === 0 && st.feedLoading) {
          pendingOpenVideoRef.current = { ...args };
          return { ok: true, pending: true };
        }
        if (candidates.length === 0) {
          const homeRes = await biliApi.homeFeed(1);
          if (homeRes.ok) {
            const shelfItems = (homeRes.shelves || []).flatMap((s) => s.items);
            candidates = [...(homeRes.heroItems || []), ...shelfItems];
          }
          if (candidates.length === 0) {
            const popRes = await biliApi.popularFeed(1, 12);
            if (popRes.ok && Array.isArray(popRes.items)) {
              candidates = popRes.items;
            }
          }
        }

        let chosen: BiliMediaCard | undefined;
        if (typeof args.index === "number" && candidates[args.index]) {
          chosen = candidates[args.index];
        } else if (typeof args.title === "string" && args.title.trim()) {
          const q = args.title.trim().toLowerCase();
          chosen = candidates.find((it) => it.title.toLowerCase().includes(q));
        }
        if (!chosen) return { ok: false, error: "未找到匹配的视频" };
        openPlayerDirect({
          url: chosen.url,
          bvid: chosen.bvid,
          epId: chosen.epId,
          seasonId: chosen.seasonId,
          cid: chosen.cid,
          aid: chosen.aid,
          title: chosen.title
        });
        return { ok: true, bvid: chosen.bvid || chosen.id, title: chosen.title };
      }

      if (tool === "open_login_qr") {
        setLoginOpen(true);
        return { ok: true };
      }

      if (tool === "go_back") {
        if (st.loginOpen) {
          setLoginOpen(false);
          return { ok: true, action: "closed_login" };
        }
        if (st.searchOpen) {
          setSearchOpen(false);
          setSearchKeyword("");
          return { ok: true, action: "closed_search" };
        }
        if (nav.canPop) {
          nav.pop();
          return { ok: true, action: "popped_route" };
        }
        exit();
        return { ok: true, action: "exited_app" };
      }

      if (tool === "player_control") {
        const h = playerActionRef.current;
        if (!h) return { ok: false, error: "当前未处于播放界面" };
        const action = String(args.action || "");
        if (action === "toggle_danmaku") {
          return { ok: true, danmakuEnabled: h.toggleDanmaku() };
        }
        if (action === "half_danmaku") {
          return { ok: true, danmakuHalfScreen: h.toggleHalfScreen() };
        }
        if (action === "set_quality") {
          const ok = await h.setQualityByLabel(String(args.value || "1080P"));
          return { ok };
        }
        if (action === "like") {
          await h.like();
          return { ok: true };
        }
        if (action === "triple_like") {
          await h.triple();
          return { ok: true };
        }
        if (action === "open_drawer") {
          if (typeof window !== "undefined") {
            window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
          }
          return { ok: true };
        }
        return { ok: false, error: `未知播放器动作: ${action}` };
      }

      return { ok: false, error: `未知 AI 工具: ${tool}` };
    },
    [nav, openUpSpace, handleFollowSynced, openPlayerDirect, exit]
  );

  // Flush deferred cold-launch AI `open_video` once initial home feed resolves
  useEffect(() => {
    const pending = pendingOpenVideoRef.current;
    if (!pending) return;
    if (visibleFeedItems.length > 0 || !feedLoading) {
      pendingOpenVideoRef.current = null;
      void executeAiTool("open_video", pending);
    }
  }, [visibleFeedItems, feedLoading, executeAiTool]);

  // Warm & cold launch handling (resets handledLaunchRef on background/inactive so repeat launches work)
  useEffect(() => {
    if (!isAppActive) {
      handledLaunchRef.current = null;
      return;
    }
    if (!launch || launch === handledLaunchRef.current) return;
    if (!launch.route && !launch.command) return;
    handledLaunchRef.current = launch;

    const aiCmd = extractAiLaunchCommand(launch);
    if (aiCmd) {
      void executeAiTool(aiCmd.tool, aiCmd.args);
      return;
    }

    if (launch.route === "play" && launch.params) {
      openPlayerDirect({
        url: typeof launch.params.url === "string" ? launch.params.url : undefined,
        bvid: typeof launch.params.bvid === "string" ? launch.params.bvid : undefined,
        id: typeof launch.params.id === "string" ? launch.params.id : undefined,
        epId: typeof launch.params.epId === "string" ? launch.params.epId : undefined,
        seasonId: typeof launch.params.seasonId === "string" ? launch.params.seasonId : undefined,
        cid: typeof launch.params.cid === "number" ? launch.params.cid : undefined,
        aid: typeof launch.params.aid === "number" ? launch.params.aid : undefined,
        page: typeof launch.params.page === "number" ? launch.params.page : undefined,
        startSeconds: typeof launch.params.startSeconds === "number" ? launch.params.startSeconds : undefined,
        title: typeof launch.params.title === "string" ? launch.params.title : undefined
      });
      return;
    }

    if (launch.route === "detail" && launch.params) {
      const rawEp = typeof launch.params.epId === "string" ? `ep${launch.params.epId.replace(/^ep/i, "")}` : "";
      const rawSs = typeof launch.params.seasonId === "string" ? `ss${launch.params.seasonId.replace(/^ss/i, "")}` : "";
      const target = String(
        launch.params.bvid || rawEp || rawSs || launch.params.url || launch.params.id || ""
      );
      if (target) openDetail(target);
      return;
    }

    if (launch.route === "search") {
      const kw = String(launch.params?.keyword || "");
      setSearchKeyword(kw);
      setSearchOpen(true);
      return;
    }

    if (launch.route === "login") {
      setLoginOpen(true);
      return;
    }

    if (launch.route === "browse") {
      setSearchOpen(false);
      setSearchKeyword("");
      setLoginOpen(false);
      nav.reset({ key: "browse", kind: "browse" });
      if (launch.params?.tabId) {
        const tab = String(launch.params.tabId) as BiliTabId;
        if (["home", "popular", "bangumi", "dynamic", "history"].includes(tab)) {
          setActiveTab(tab);
        }
      }
    }
  }, [isAppActive, launch, openPlayerDirect, openDetail, executeAiTool, nav]);

  // Live AI Context
  useAIContext({
    route:
      currentRoute.kind === "play"
        ? "play"
        : currentRoute.kind === "detail"
          ? "detail"
          : currentRoute.kind === "space"
            ? "up_space"
            : "browse",
    activeTab,
    loggedIn: user.loggedIn,
    userName: user.name || null,
    searchOpen,
    loginOpen,
    detailTitle: currentDetail?.video?.title || null,
    detailBvid: currentDetail?.video?.bvid || null,
    upName: currentDetail?.owner?.name || (currentRoute.kind === "space" ? currentRoute.name : null) || null,
    upMid: currentDetail?.owner?.mid || (currentRoute.kind === "space" ? currentRoute.mid : null) || null,
    player: playerActionRef.current?.getSnapshot() || null
  });

  // Register all 9 AI tools
  useAIAction("get_feed", () => executeAiTool("get_feed"));
  useAIAction("open_up_space", () => executeAiTool("open_up_space"));
  useAIAction("follow_up", (args) => executeAiTool("follow_up", args));
  useAIAction("switch_tab", (args) => executeAiTool("switch_tab", args));
  useAIAction("search_videos", (args) => executeAiTool("search_videos", args));
  useAIAction("open_video", (args) => executeAiTool("open_video", args));
  useAIAction("open_login_qr", () => executeAiTool("open_login_qr"));
  useAIAction("go_back", () => executeAiTool("go_back"));
  useAIAction("player_control", (args) => executeAiTool("player_control", args));

  return (
    <div className="bili-root">
      <TVNavigationStack
        stack={nav.stack}
        onPop={nav.pop}
        renderScreen={(route) => {
          if (route.kind === "browse") {
            return (
              <HomeBrowse
                activeTab={activeTab}
                onTabChange={setActiveTab}
                user={user}
                heroItems={heroItems}
                shelves={shelves}
                gridItems={gridItems}
                loading={feedLoading}
                needLogin={feedNeedLogin}
                hasMorePopular={hasMorePopular}
                onRefresh={() => void loadTab(activeTab, 1, false)}
                onLoadMorePopular={() => void loadTab("popular", popularPage + 1, true)}
                onOpenSearch={() => {
                  setSearchKeyword("");
                  setSearchOpen(true);
                }}
                onOpenLogin={() => setLoginOpen(true)}
                onOpenDetail={openDetail}
                onPlayDirectly={(item) =>
                  openPlayerDirect({
                    url: item.url,
                    bvid: item.bvid,
                    epId: item.epId,
                    seasonId: item.seasonId,
                    cid: item.cid,
                    aid: item.aid,
                    title: item.title
                  })
                }
              />
            );
          }

          if (route.kind === "detail") {
            const rec = detailMap[route.mediaKey] || { detail: null, loading: true, error: null };
            return (
              <VideoDetail
                detailRecord={rec}
                onBack={nav.pop}
                onPlay={(det: BiliVideoDetailResponse, ep?: BiliEpisode) => {
                  openPlayerDirect({
                    detailKey: route.mediaKey,
                    url: ep?.url || det.video?.url,
                    bvid: ep?.bvid || det.video?.bvid,
                    aid: ep?.aid || det.video?.aid,
                    cid: ep?.cid || det.video?.cid,
                    epId: ep?.epId || det.video?.epId,
                    seasonId: det.video?.seasonId,
                    page: ep?.page,
                    title: det.video?.title
                  });
                }}
                onOpenRelated={openDetail}
                onOpenUpSpace={openUpSpace}
                onRequireLogin={() => setLoginOpen(true)}
                onPatchDetail={(updater) => handlePatchDetail(route.mediaKey, updater)}
              />
            );
          }

          if (route.kind === "space") {
            return (
              <UpSpace
                mid={route.mid}
                name={route.name}
                onBack={nav.pop}
                onSelectVideo={openDetail}
                onFollowSynced={handleFollowSynced}
                onRequireLogin={() => setLoginOpen(true)}
              />
            );
          }

          // route.kind === "play"
          const rec = detailMap[route.mediaKey];
          return (
            <PlayerStage
              detail={rec?.detail || null}
              target={{
                bvid: route.bvid,
                aid: route.aid,
                cid: route.cid,
                epId: route.epId,
                seasonId: route.seasonId,
                url: route.url,
                page: route.page,
                startSeconds: route.startSeconds,
                title: route.title
              }}
              onBack={nav.pop}
              onSwitchEpisodeOrVideo={(next) => {
                const inheritedSeasonId = next.seasonId || (next.epId ? route.seasonId : undefined);
                const isSameSeason = Boolean(inheritedSeasonId && (next.epId || next.page));
                const nextKey = resolveDetailKey({
                  detailKey: isSameSeason ? route.mediaKey : undefined,
                  seasonId: inheritedSeasonId,
                  epId: next.epId,
                  bvid: next.bvid,
                  url: next.url
                });
                nav.replace({
                  key: `play-${nextKey}-${next.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: nextKey,
                  bvid: next.bvid,
                  aid: next.aid,
                  cid: next.cid,
                  epId: next.epId,
                  seasonId: inheritedSeasonId,
                  url: next.url,
                  page: next.page,
                  startSeconds: 0,
                  title: next.title
                });
                if (nextKey && !detailMapRef.current[nextKey]?.detail) {
                  void fetchAndStoreDetail(nextKey, {
                    bvid: next.bvid,
                    epId: next.epId,
                    seasonId: inheritedSeasonId,
                    id: nextKey,
                    url: next.url,
                    page: next.page
                  });
                }
              }}
              onOpenUpSpace={openUpSpace}
              onRequireLogin={() => setLoginOpen(true)}
              onPatchDetail={(updater) => handlePatchDetail(route.mediaKey, updater)}
              actionHandleRef={playerActionRef}
            />
          );
        }}
      />

      <SearchSheet
        open={searchOpen}
        initialKeyword={searchKeyword}
        onClose={() => {
          setSearchOpen(false);
          setSearchKeyword("");
        }}
        onSelectVideo={(card) => openDetail(card)}
      />

      <LoginModal
        open={loginOpen}
        user={user}
        onClose={() => setLoginOpen(false)}
        onAuthChanged={(nextUser) => {
          setUser(nextUser);
          if (nextUser.loggedIn && (activeTab === "dynamic" || activeTab === "history")) {
            void loadTab(activeTab, 1, false);
          } else if (nextUser.loggedIn) {
            toast(`欢迎回来，${nextUser.name || "B站用户"}`);
          }
        }}
      />
    </div>
  );
};

export default BilibiliApp;
