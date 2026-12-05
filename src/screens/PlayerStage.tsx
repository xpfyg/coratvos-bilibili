import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FocusGroup,
  TVButton,
  TVListRow,
  TVPlayerViewController,
  TVSection,
  TVToggleRow,
  useAppStore,
  useBack,
  useSystem,
  type TVPlayerEpisodeItem,
  type TVPlayerExtraTab,
  type TVPlayerQuickAction
} from "@cora/sdk";
import {
  ArrowLeft,
  Bookmark,
  Coins,
  MessageSquare,
  MessageSquareOff,
  SplitSquareVertical,
  ThumbsUp,
  UserCheck,
  UserPlus,
  Zap
} from "lucide-react";
import { DanmakuOverlay } from "../components/DanmakuOverlay";
import {
  biliApi,
  biliStore,
  buildWatchHistoryId,
  createProgressReporter,
  formatSecondsClock,
  formatStatCount,
  getLocalResumeSeconds,
  imgUrl,
  recordLocalWatchHistory,
  resolveDetailEpisodes,
  resolveVideoStreamUrl
} from "../services/biliRpc";
import type {
  BiliEpisode,
  BiliMediaCard,
  BiliPlayUrlResponse,
  BiliVideoDetailResponse,
  DanmakuItem
} from "../types";

export interface PlayerActionHandle {
  toggleDanmaku: () => boolean;
  toggleHalfScreen: () => boolean;
  setQualityByLabel: (label: string) => Promise<boolean>;
  like: () => Promise<void>;
  triple: () => Promise<void>;
  getSnapshot: () => {
    title: string;
    bvid?: string;
    cid?: number;
    currentQn?: number;
    qualities: string[];
    danmakuEnabled: boolean;
    danmakuHalfScreen: boolean;
    currentTime: number;
  };
}

interface PlayerStageProps {
  detail: BiliVideoDetailResponse | null;
  target: {
    bvid?: string;
    aid?: number;
    cid?: number;
    epId?: string;
    seasonId?: string;
    url?: string;
    page?: number;
    startSeconds?: number;
    title?: string;
  };
  onBack: () => void;
  onSwitchEpisodeOrVideo: (next: {
    bvid?: string;
    epId?: string;
    seasonId?: string;
    url?: string;
    page?: number;
    cid?: number;
    aid?: number;
    title?: string;
  }) => void;
  onOpenUpSpace: (mid: number, name: string) => void;
  onRequireLogin: () => void;
  onPatchDetail: (updater: (prev: BiliVideoDetailResponse) => BiliVideoDetailResponse) => void;
  actionHandleRef?: React.MutableRefObject<PlayerActionHandle | null>;
}

export function buildPlayerStreamKey(target: {
  bvid?: string;
  epId?: string;
  seasonId?: string;
  page?: number;
  cid?: number;
  url?: string;
}): string {
  return `${target.bvid || ""}:${target.epId || ""}:${target.seasonId || ""}:${target.page || 1}:${target.cid || 0}:${target.url || ""}`;
}

function latestRenderIdsRefSnapshot(
  target: PlayerStageProps["target"],
  detail: BiliVideoDetailResponse | null
) {
  const targetPage = target.page || 1;
  const detailEps = resolveDetailEpisodes(detail);
  const matchedEpCid = targetPage > 1 ? detailEps.find((e) => e.page === targetPage)?.cid : undefined;
  return {
    bvid: target.bvid || detail?.video?.bvid || "",
    aid: target.aid || detail?.video?.aid || 0,
    cid: target.cid || matchedEpCid || (targetPage <= 1 ? detail?.video?.cid : 0) || 0,
    epId: target.epId || detail?.video?.epId || "",
    seasonId: target.seasonId || detail?.video?.seasonId || ""
  };
}

export const PlayerStage: React.FC<PlayerStageProps> = ({
  detail,
  target,
  onBack,
  onSwitchEpisodeOrVideo,
  onOpenUpSpace,
  onRequireLogin,
  onPatchDetail,
  actionHandleRef
}) => {
  const { toast } = useSystem();
  const [storeState, setStoreState] = useAppStore(biliStore);

  const danmakuEnabled = storeState.danmakuEnabled;
  const danmakuHalfScreen = storeState.danmakuHalfScreen;
  const preferredQn = storeState.preferredQn || 80;

  // Immutable stream identity derived strictly from target route props (NEVER from async detail hydration)
  const streamKey = buildPlayerStreamKey(target);

  const [playState, setPlayState] = useState<{
    key: string;
    data: BiliPlayUrlResponse | null;
    loading: boolean;
    error: string | null;
  }>({ key: streamKey, data: null, loading: true, error: null });
  const playData = playState.key === streamKey ? playState.data : null;
  const playLoading = playState.key === streamKey ? playState.loading : true;
  const playError = playState.key === streamKey ? playState.error : null;

  const [danmakuItems, setDanmakuItems] = useState<DanmakuItem[]>([]);

  const computeInitialStartSec = useCallback((t: PlayerStageProps["target"]): number => {
    if (t.startSeconds && t.startSeconds > 0) return Math.floor(t.startSeconds);
    if (!t.epId && !t.bvid && !t.seasonId && !t.aid && !t.cid) return 0;
    return getLocalResumeSeconds({
      bvid: t.bvid,
      aid: t.aid,
      cid: t.cid,
      epId: t.epId,
      seasonId: t.seasonId,
      page: t.page
    });
  }, []);

  // CRITICAL: playStartSec is ONLY updated on initial open, episode switch, or quality switch — NEVER on time ticks!
  const [playStartState, setPlayStartState] = useState<{ key: string; sec: number }>(() => ({
    key: streamKey,
    sec: computeInitialStartSec(target)
  }));
  const playStartSec = playStartState.key === streamKey ? playStartState.sec : computeInitialStartSec(target);
  const [danmakuClock, setDanmakuClock] = useState<number>(playStartSec);

  const latestTimeRef = useRef<number>(playStartSec);
  const latestDurationRef = useRef<number>(0);
  const lastLocalSaveRef = useRef<number>(0);
  const lastClockSyncRef = useRef<number>(0);
  const reporterRef = useRef(createProgressReporter());

  const video = detail?.video;
  const owner = detail?.owner;
  const relation = detail?.relation;
  const episodes = useMemo(() => resolveDetailEpisodes(detail), [detail]);
  const related = detail?.related || [];

  const mountedTitleRef = useRef<{ streamKey: string; title: string; hasRealTitle: boolean }>({
    streamKey: "",
    title: "",
    hasRealTitle: false
  });
  const loadSeqRef = useRef<number>(0);

  const activePage = target.page || 1;
  const matchedEpCid = useMemo(
    () => (activePage > 1 ? episodes.find((e) => e.page === activePage)?.cid : undefined),
    [activePage, episodes]
  );

  const currentIds = useMemo(
    () => ({
      bvid: target.bvid || playData?.bvid || video?.bvid || "",
      aid: target.aid || playData?.aid || video?.aid || 0,
      cid: target.cid || playData?.cid || matchedEpCid || (activePage <= 1 ? video?.cid : 0) || 0,
      epId: target.epId || playData?.epId || video?.epId || "",
      seasonId: target.seasonId || video?.seasonId || ""
    }),
    [
      target.bvid,
      target.aid,
      target.cid,
      target.epId,
      target.seasonId,
      activePage,
      matchedEpCid,
      playData?.bvid,
      playData?.aid,
      playData?.cid,
      playData?.epId,
      video?.bvid,
      video?.aid,
      video?.cid,
      video?.epId,
      video?.seasonId
    ]
  );

  // Render-time IDs ref used by loadStream / active handlers; NEVER read by previous-stream cleanup
  const resolvedIdsRef = useRef(currentIds);
  resolvedIdsRef.current = currentIds;

  // Effect-owned session snapshot for progress flushing so render on streamKey change NEVER corrupts cleanup
  interface StreamSessionSnapshot {
    streamKey: string;
    page: number;
    ids: typeof currentIds;
    video?: BiliVideoDetailResponse["video"];
    ownerName?: string;
    durationSec: number;
    timeSec: number;
    actualDurationSec: number;
    flushedAtSec: number | null;
  }

  const committedSessionRef = useRef<StreamSessionSnapshot>({
    streamKey,
    page: activePage,
    ids: currentIds,
    video,
    ownerName: owner?.name,
    durationSec: playData?.duration || 0,
    timeSec: playStartSec,
    actualDurationSec: 0,
    flushedAtSec: null
  });

  useEffect(() => {
    if (committedSessionRef.current.streamKey !== streamKey) return;
    committedSessionRef.current.ids = currentIds;
    committedSessionRef.current.video = video;
    committedSessionRef.current.ownerName = owner?.name;
    committedSessionRef.current.durationSec = playData?.duration || 0;
  }, [streamKey, currentIds, video, owner?.name, playData?.duration]);

  const activeBvid = currentIds.bvid;
  const activeAid = currentIds.aid;
  const activeCid = currentIds.cid;
  const activeEpId = currentIds.epId;

  // Load stream + danmaku
  const loadStream = useCallback(
    async (qnToUse: number, preserveTimeSec?: number) => {
      const seq = ++loadSeqRef.current;
      const ids = resolvedIdsRef.current;
      setPlayState((prev) => ({
        key: streamKey,
        data: prev.key === streamKey ? prev.data : null,
        loading: true,
        error: null
      }));
      try {
        const res = await biliApi.playUrl({
          bvid: ids.bvid || undefined,
          aid: ids.aid || undefined,
          cid: ids.cid || undefined,
          epId: ids.epId || undefined,
          seasonId: ids.seasonId || undefined,
          url: target.url || undefined,
          page: target.page || 1,
          qn: qnToUse
        });
        if (seq !== loadSeqRef.current) return;
        if (!res.ok || !res.videoUrl) {
          setPlayState({
            key: streamKey,
            data: null,
            loading: false,
            error: res.error || "无法解析该视频播放地址"
          });
          return;
        }
        if (typeof preserveTimeSec === "number") {
          setPlayStartState({ key: streamKey, sec: Math.max(0, Math.floor(preserveTimeSec)) });
        }
        setPlayState({ key: streamKey, data: res, loading: false, error: null });
        if (res.cid) {
          const dmRes = await biliApi.danmaku({ cid: res.cid });
          if (seq === loadSeqRef.current && dmRes.ok && Array.isArray(dmRes.items)) {
            setDanmakuItems(dmRes.items);
          }
        }
      } finally {
        if (seq === loadSeqRef.current) {
          setPlayState((prev) =>
            prev.key === streamKey && prev.loading ? { ...prev, loading: false } : prev
          );
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [streamKey]
  );

  const flushSessionProgress = useCallback((sess: StreamSessionSnapshot, force = true) => {
    const { ids, page, video: sessVideo, ownerName, durationSec, timeSec, actualDurationSec, flushedAtSec } = sess;
    const secFloor = Math.floor(Number(timeSec) || 0);
    if (force && flushedAtSec !== null && secFloor === flushedAtSec) {
      return;
    }
    if (ids.aid && ids.cid && timeSec > 0) {
      if (force) sess.flushedAtSec = secFloor;
      void reporterRef.current.report(ids.aid, ids.cid, timeSec, force);
    }
    if (sessVideo && timeSec > 2) {
      const historyId = buildWatchHistoryId({ ...ids, page });
      if (historyId) {
        recordLocalWatchHistory({
          id: historyId,
          bvid: ids.bvid || undefined,
          cid: ids.cid || undefined,
          page: page > 1 ? page : undefined,
          epId: ids.epId || undefined,
          url: sessVideo.url,
          title: sessVideo.title,
          author: ownerName,
          cover: sessVideo.cover,
          progressSec: secFloor,
          durationSec: Math.floor(actualDurationSec || durationSec || 0),
          updatedAt: Date.now()
        });
      }
    }
  }, []);

  const flushProgress = useCallback(
    (force = true) => {
      flushSessionProgress(committedSessionRef.current, force);
    },
    [flushSessionProgress]
  );

  // Stream lifecycle: flush previous stream before switching committedSessionRef to the new stream
  useEffect(() => {
    const resume = computeInitialStartSec(target);
    reporterRef.current.reset();
    latestTimeRef.current = resume;
    latestDurationRef.current = 0;
    lastLocalSaveRef.current = 0;
    lastClockSyncRef.current = 0;
    committedSessionRef.current = {
      streamKey,
      page: target.page || 1,
      ids: latestRenderIdsRefSnapshot(target, detail),
      video: detail?.video,
      ownerName: detail?.owner?.name,
      durationSec: 0,
      timeSec: resume,
      actualDurationSec: 0,
      flushedAtSec: null
    };
    setPlayStartState({ key: streamKey, sec: resume });
    setDanmakuClock(resume);
    setDanmakuItems([]);
    void loadStream(preferredQn);

    return () => {
      flushSessionProgress(committedSessionRef.current, true);
    };
    // Only re-fetch automatically when the immutable target route changes; quality switches call loadStream directly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [streamKey]);

  const handleTimeUpdate = useCallback((currentTime: number, duration: number) => {
    latestTimeRef.current = currentTime;
    if (duration > 0) latestDurationRef.current = duration;

    const sess = committedSessionRef.current;
    sess.timeSec = currentTime;
    sess.flushedAtSec = null;
    if (duration > 0) sess.actualDurationSec = duration;

    const now = Date.now();
    if (now - lastClockSyncRef.current >= 220) {
      lastClockSyncRef.current = now;
      setDanmakuClock(currentTime);
    }

    const ids = sess.ids;
    if (ids.aid && ids.cid) {
      void reporterRef.current.report(ids.aid, ids.cid, currentTime, false);
    }

    if (sess.video && now - lastLocalSaveRef.current >= 5000 && currentTime > 2) {
      lastLocalSaveRef.current = now;
      const historyId = buildWatchHistoryId({ ...ids, page: sess.page });
      if (historyId) {
        recordLocalWatchHistory({
          id: historyId,
          bvid: ids.bvid || undefined,
          cid: ids.cid || undefined,
          page: sess.page > 1 ? sess.page : undefined,
          epId: ids.epId || undefined,
          url: sess.video.url,
          title: sess.video.title,
          author: sess.ownerName,
          cover: sess.video.cover,
          progressSec: Math.floor(currentTime),
          durationSec: Math.floor(duration || sess.durationSec || 0),
          updatedAt: now
        });
      }
    }
  }, []);

  const toggleDanmaku = useCallback(() => {
    const next = !danmakuEnabled;
    setStoreState((prev) => ({ ...prev, danmakuEnabled: next }));
    toast(next ? "弹幕已开启" : "弹幕已关闭");
    return next;
  }, [danmakuEnabled, setStoreState, toast]);

  const toggleHalfScreen = useCallback(() => {
    const next = !danmakuHalfScreen;
    setStoreState((prev) => ({ ...prev, danmakuHalfScreen: next }));
    toast(next ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕");
    return next;
  }, [danmakuHalfScreen, setStoreState, toast]);

  const handleSelectQuality = useCallback(
    async (qn: number, label: string) => {
      setStoreState((prev) => ({ ...prev, preferredQn: qn }));
      toast(`正在切换至 ${label}…`);
      await loadStream(qn, latestTimeRef.current);
    },
    [setStoreState, toast, loadStream]
  );

  const handleLike = useCallback(async () => {
    if (!activeBvid) return;
    const nextLiked = !relation?.liked;
    const res = await biliApi.likeVideo(activeBvid, nextLiked);
    if (res.needLogin) {
      onRequireLogin();
      return;
    }
    if (res.ok) {
      onPatchDetail((prev) => ({
        ...prev,
        relation: { ...(prev.relation || { liked: false, coinCount: 0, favorited: false, following: false }), liked: nextLiked }
      }));
      toast(nextLiked ? "已点赞支持 UP 主" : "已取消点赞");
    } else {
      toast(res.error || "点赞失败");
    }
  }, [activeBvid, relation?.liked, onRequireLogin, onPatchDetail, toast]);

  const handleCoin = useCallback(async () => {
    if (!activeBvid) return;
    const res = await biliApi.coinVideo(activeBvid, 1);
    if (res.needLogin) {
      onRequireLogin();
      return;
    }
    if (res.ok) {
      onPatchDetail((prev) => ({
        ...prev,
        relation: {
          ...(prev.relation || { liked: false, coinCount: 0, favorited: false, following: false }),
          coinCount: Math.min(2, (prev.relation?.coinCount || 0) + 1)
        }
      }));
      toast("投币成功 +1");
    } else {
      toast(res.error || "投币失败");
    }
  }, [activeBvid, onRequireLogin, onPatchDetail, toast]);

  const handleFav = useCallback(async () => {
    if (!activeAid) return;
    const nextFav = !relation?.favorited;
    const res = await biliApi.favVideo(activeAid, nextFav);
    if (res.needLogin) {
      onRequireLogin();
      return;
    }
    if (res.ok) {
      onPatchDetail((prev) => ({
        ...prev,
        relation: { ...(prev.relation || { liked: false, coinCount: 0, favorited: false, following: false }), favorited: nextFav }
      }));
      toast(nextFav ? "已收藏" : "已取消收藏");
    } else {
      toast(res.error || "收藏失败");
    }
  }, [activeAid, relation?.favorited, onRequireLogin, onPatchDetail, toast]);

  const handleTriple = useCallback(async () => {
    if (!activeBvid) return;
    const res = await biliApi.tripleVideo(activeBvid);
    if (res.needLogin) {
      onRequireLogin();
      return;
    }
    if (res.ok) {
      onPatchDetail((prev) => ({
        ...prev,
        relation: {
          ...(prev.relation || { liked: false, coinCount: 0, favorited: false, following: false }),
          liked: true,
          coinCount: Math.max(2, prev.relation?.coinCount || 0),
          favorited: true
        }
      }));
      toast("⚡ 一键三连成功！");
    } else {
      toast(res.error || "一键三连失败");
    }
  }, [activeBvid, onRequireLogin, onPatchDetail, toast]);

  const handleFollow = useCallback(async () => {
    if (!owner?.mid) return;
    const nextFollow = !relation?.following;
    const res = await biliApi.followUser(owner.mid, nextFollow);
    if (res.needLogin) {
      onRequireLogin();
      return;
    }
    if (res.ok) {
      onPatchDetail((prev) => ({
        ...prev,
        relation: { ...(prev.relation || { liked: false, coinCount: 0, favorited: false, following: false }), following: nextFollow },
        owner: prev.owner ? { ...prev.owner, following: nextFollow } : prev.owner
      }));
      toast(nextFollow ? `已关注 ${owner.name}` : `已取消关注 ${owner.name}`);
    } else {
      toast(res.error || "操作失败");
    }
  }, [owner?.mid, owner?.name, relation?.following, onRequireLogin, onPatchDetail, toast]);

  const currentQualityLabel = useMemo(() => {
    const q = playData?.qualities?.find((x) => x.qn === playData.currentQn);
    return q?.label || (playData?.currentQn ? `${playData.currentQn}P` : "高清");
  }, [playData]);

  // Expose AI actions to App.tsx
  useEffect(() => {
    if (!actionHandleRef) return;
    actionHandleRef.current = {
      toggleDanmaku,
      toggleHalfScreen,
      setQualityByLabel: async (label: string) => {
        const qList = playData?.qualities || [];
        const match = qList.find((q) => q.label.toLowerCase().includes(label.toLowerCase()));
        if (!match) return false;
        await handleSelectQuality(match.qn, match.label);
        return true;
      },
      like: handleLike,
      triple: handleTriple,
      getSnapshot: () => ({
        title: video?.title || target.title || "",
        bvid: activeBvid,
        cid: playData?.cid || activeCid,
        currentQn: playData?.currentQn,
        qualities: (playData?.qualities || []).map((q) => q.label),
        danmakuEnabled,
        danmakuHalfScreen,
        currentTime: Math.floor(latestTimeRef.current)
      })
    };
    return () => {
      actionHandleRef.current = null;
    };
  }, [
    actionHandleRef,
    toggleDanmaku,
    toggleHalfScreen,
    playData,
    handleSelectQuality,
    handleLike,
    handleTriple,
    video?.title,
    target.title,
    activeBvid,
    activeCid,
    danmakuEnabled,
    danmakuHalfScreen
  ]);

  // Episode mapping for TVPlayerViewController
  const activeEpIdx = useMemo(() => {
    if (episodes.length === 0) return -1;
    if (activeEpId) {
      const idx = episodes.findIndex((e) => e.epId === activeEpId || e.id === `ep${activeEpId}`);
      if (idx >= 0) return idx;
    }
    if (activePage > 1) {
      const idx = episodes.findIndex((e) => e.page === activePage);
      if (idx >= 0) return idx;
    }
    const idx = episodes.findIndex((e) => (activeCid && e.cid === activeCid) || (activeBvid && e.bvid === activeBvid));
    return idx >= 0 ? idx : 0;
  }, [episodes, activeEpId, activePage, activeCid, activeBvid]);

  const playerEpisodes: TVPlayerEpisodeItem[] | undefined = useMemo(() => {
    if (episodes.length === 0) return undefined;
    return episodes.map((ep: BiliEpisode, idx: number) => ({
      id: ep.id,
      title: ep.title,
      subtitle: ep.badge || ep.duration,
      duration: ep.durationSec,
      active: idx === activeEpIdx,
      onSelect: () => {
        flushProgress(true);
        onSwitchEpisodeOrVideo({
          bvid: ep.bvid || activeBvid,
          aid: ep.aid || activeAid,
          cid: ep.cid,
          epId: ep.epId,
          seasonId: target.seasonId || video?.seasonId,
          url: ep.url,
          page: ep.page,
          title: ep.title
        });
      }
    }));
  }, [episodes, activeEpIdx, flushProgress, onSwitchEpisodeOrVideo, activeBvid, activeAid, target.seasonId, video?.seasonId]);

  const nextEpisode = useMemo(() => {
    if (activeEpIdx < 0 || activeEpIdx + 1 >= episodes.length) return undefined;
    const nextEp = episodes[activeEpIdx + 1];
    return {
      title: nextEp.title,
      subtitle: nextEp.badge || "下一集",
      onPlayNext: () => {
        flushProgress(true);
        onSwitchEpisodeOrVideo({
          bvid: nextEp.bvid || activeBvid,
          aid: nextEp.aid || activeAid,
          cid: nextEp.cid,
          epId: nextEp.epId,
          seasonId: target.seasonId || video?.seasonId,
          url: nextEp.url,
          page: nextEp.page,
          title: nextEp.title
        });
      }
    };
  }, [activeEpIdx, episodes, flushProgress, onSwitchEpisodeOrVideo, activeBvid, activeAid, target.seasonId, video?.seasonId]);

  const quickActions: TVPlayerQuickAction[] = useMemo(
    () => [
      {
        id: "bili-danmaku",
        label: danmakuEnabled ? "关闭弹幕" : "开启弹幕",
        icon: danmakuEnabled ? <MessageSquare /> : <MessageSquareOff />,
        active: danmakuEnabled,
        onSelect: () => {
          toggleDanmaku();
        }
      },
      {
        id: "bili-danmaku-half",
        label: danmakuHalfScreen ? "全屏弹幕" : "半屏防挡弹幕",
        icon: <SplitSquareVertical />,
        active: danmakuHalfScreen,
        onSelect: () => {
          toggleHalfScreen();
        }
      },
      {
        id: "bili-like",
        label: relation?.liked ? "已点赞" : "点赞",
        icon: <ThumbsUp />,
        active: Boolean(relation?.liked),
        onSelect: () => {
          void handleLike();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: <Zap />,
        active: Boolean(relation?.liked && (relation?.coinCount || 0) > 0 && relation?.favorited),
        onSelect: () => {
          void handleTriple();
        }
      }
    ],
    [
      danmakuEnabled,
      danmakuHalfScreen,
      relation?.liked,
      relation?.coinCount,
      relation?.favorited,
      toggleDanmaku,
      toggleHalfScreen,
      handleLike,
      handleTriple
    ]
  );

  const extraTabs: TVPlayerExtraTab[] = useMemo(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer }) => (
          <div className="bili-drawer-tab">
            <TVSection title="清晰度与音画规格" footer="高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）">
              {(playData?.qualities || []).map((q) => (
                <TVListRow
                  key={q.qn}
                  title={q.label}
                  subtitle={[q.hdr ? "HDR" : "", q.dolby ? "杜比音效" : "", q.codecs || ""].filter(Boolean).join(" · ") || undefined}
                  value={q.qn === playData?.currentQn ? "当前" : q.available === false ? "需登录/会员" : undefined}
                  checked={q.qn === playData?.currentQn}
                  onSelect={() => {
                    closeDrawer();
                    void handleSelectQuality(q.qn, q.label);
                  }}
                />
              ))}
            </TVSection>
            <TVSection title="弹幕显示设置">
              <TVToggleRow title="开启实时弹幕" checked={danmakuEnabled} onToggle={() => toggleDanmaku()} />
              <TVToggleRow
                title="半屏防挡弹幕"
                subtitle="仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体"
                checked={danmakuHalfScreen}
                onToggle={() => toggleHalfScreen()}
              />
            </TVSection>
          </div>
        )
      },
      {
        id: "interact",
        label: "互动三连",
        render: ({ closeDrawer }) => (
          <div className="bili-drawer-tab">
            <TVSection title="互动支持">
              <TVListRow
                title="一键三连（点赞 + 投币 + 收藏）"
                icon={<Zap />}
                checked={Boolean(relation?.liked && (relation?.coinCount || 0) > 0 && relation?.favorited)}
                onSelect={() => void handleTriple()}
              />
              <TVListRow
                title={relation?.liked ? "取消点赞" : "点赞视频"}
                icon={<ThumbsUp />}
                checked={Boolean(relation?.liked)}
                onSelect={() => void handleLike()}
              />
              <TVListRow
                title="投币支持 (+1)"
                icon={<Coins />}
                value={relation?.coinCount ? `已投 ${relation.coinCount} 枚` : undefined}
                onSelect={() => void handleCoin()}
              />
              <TVListRow
                title={relation?.favorited ? "已加入收藏" : "收藏视频"}
                icon={<Bookmark />}
                checked={Boolean(relation?.favorited)}
                onSelect={() => void handleFav()}
              />
            </TVSection>
            {owner && owner.mid > 0 && (
              <TVSection title="UP 主">
                <TVListRow
                  title={relation?.following ? `已关注 ${owner.name}` : `关注 ${owner.name}`}
                  subtitle={`${formatStatCount(owner.fans)} 粉丝`}
                  icon={relation?.following ? <UserCheck /> : <UserPlus />}
                  checked={Boolean(relation?.following)}
                  onSelect={() => void handleFollow()}
                />
                <TVListRow
                  title={`进入 ${owner.name} 的个人空间`}
                  chevron
                  onSelect={() => {
                    closeDrawer();
                    flushProgress(true);
                    onOpenUpSpace(owner.mid, owner.name);
                  }}
                />
              </TVSection>
            )}
          </div>
        )
      },
      ...(related.length > 0
        ? [
            {
              id: "related",
              label: "相关推荐",
              render: ({ closeDrawer }: { closeDrawer: () => void }) => (
                <div className="bili-drawer-tab">
                  <TVSection title="接下来播放推荐">
                    {related.slice(0, 12).map((item: BiliMediaCard) => (
                      <TVListRow
                        key={item.id}
                        title={item.title}
                        subtitle={[item.author, item.view ? `${formatStatCount(item.view)}播放` : "", item.duration]
                          .filter(Boolean)
                          .join(" · ")}
                        chevron
                        onSelect={() => {
                          closeDrawer();
                          flushProgress(true);
                          onSwitchEpisodeOrVideo({
                            bvid: item.bvid || item.id,
                            cid: item.cid,
                            aid: item.aid,
                            epId: item.epId,
                            seasonId: item.seasonId,
                            url: item.url,
                            title: item.title
                          });
                        }}
                      />
                    ))}
                  </TVSection>
                </div>
              )
            }
          ]
        : [])
    ],
    [
      playData?.qualities,
      playData?.currentQn,
      danmakuEnabled,
      danmakuHalfScreen,
      relation,
      owner,
      related,
      handleSelectQuality,
      toggleDanmaku,
      toggleHalfScreen,
      handleTriple,
      handleLike,
      handleCoin,
      handleFav,
      handleFollow,
      flushProgress,
      onOpenUpSpace,
      onSwitchEpisodeOrVideo
    ]
  );

  // Back handler only while loading/error (when TVPlayerViewController mounts, it owns useBack)
  const showFallbackStage = playLoading || !playData?.videoUrl;
  useBack(() => {
    flushProgress(true);
    onBack();
    return true;
  }, showFallbackStage);

  if (showFallbackStage) {
    return (
      <div className="bili-screen bili-player-screen">
        <div className="bili-player-loading">
          <div className="t-title3">{playLoading ? "正在准备硬解播放流…" : playError || "播放准备失败"}</div>
          <p className="t-body bili-secondary">
            {video?.title || target.title || activeBvid || "哔哩哔哩视频"}
            {playStartSec > 0 ? ` · 将从 ${formatSecondsClock(playStartSec)} 续播` : ""}
          </p>
          <FocusGroup id="bili-player-fallback-actions" className="bili-center-actions">
            {!playLoading && (
              <TVButton variant="solid" autoFocus onSelect={() => void loadStream(preferredQn)}>
                重试解析
              </TVButton>
            )}
            <TVButton
              variant="glass"
              icon={<ArrowLeft />}
              autoFocus={playLoading}
              onSelect={() => {
                flushProgress(true);
                onBack();
              }}
            >
              返回
            </TVButton>
          </FocusGroup>
        </div>
      </div>
    );
  }

  const activeEp = activeEpIdx >= 0 ? episodes[activeEpIdx] : null;
  const baseRealTitle = video?.title || target.title || "";
  const hasRealTitle = Boolean(baseRealTitle);
  const resolvedTitle =
    activeEp && episodes.length > 1
      ? `${baseRealTitle || activeBvid || "哔哩哔哩"} · ${activeEp.title}`
      : baseRealTitle || activeBvid || "哔哩哔哩";
  if (
    mountedTitleRef.current.streamKey !== streamKey ||
    !mountedTitleRef.current.title ||
    (!mountedTitleRef.current.hasRealTitle && hasRealTitle)
  ) {
    mountedTitleRef.current = {
      streamKey,
      title: resolvedTitle,
      hasRealTitle
    };
  }
  const stablePlayerTitle = mountedTitleRef.current.title;

  return (
    <div className="bili-screen bili-player-screen">
      <TVPlayerViewController
        src={resolveVideoStreamUrl(playData.videoUrl)}
        audioSrc={playData.audioUrl ? resolveVideoStreamUrl(playData.audioUrl) : undefined}
        headers={playData.headers}
        preferNativeMpv={true}
        title={stablePlayerTitle}
        subtitle={owner?.name ? `UP · ${owner.name}` : video?.tname || "哔哩哔哩"}
        description={video?.desc}
        metadataBadges={[
          currentQualityLabel,
          playData.mode === "dash" ? "DASH 硬解" : "MP4",
          danmakuEnabled ? (danmakuHalfScreen ? "半屏弹幕" : "弹幕开") : "弹幕关"
        ]}
        posterUrl={imgUrl(video?.backdrop || video?.cover)}
        startSeconds={playStartSec}
        episodes={playerEpisodes}
        nextEpisode={nextEpisode}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => {
          flushProgress(true);
        }}
        onBack={() => {
          flushProgress(true);
          onBack();
        }}
        overlaySlot={
          <DanmakuOverlay
            items={danmakuItems}
            currentTime={danmakuClock}
            enabled={danmakuEnabled}
            halfScreen={danmakuHalfScreen}
            mediaKey={streamKey}
          />
        }
        quickActions={quickActions}
        extraTabs={extraTabs}
      />
    </div>
  );
};
