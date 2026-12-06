import React, { useCallback, useEffect, useRef, useState } from "react";
import { FocusGroup, Poster, PosterGrid, TVButton, TVScrollView, TVTabs, useSystem, type TVTabItem } from "@cora/sdk";
import { ArrowLeft, UserCheck, UserPlus } from "lucide-react";
import { biliApi, formatStatCount, imgUrl } from "../services/biliRpc";
import type { BiliMediaCard, BiliOwnerProfile } from "../types";

interface UpSpaceProps {
  mid: number;
  name?: string;
  onBack: () => void;
  onSelectVideo: (card: BiliMediaCard) => void;
  onFollowSynced: (mid: number, following: boolean) => void;
  onRequireLogin: () => void;
}

const SPACE_SORT_TABS: ReadonlyArray<TVTabItem<"pubdate" | "click">> = [
  { id: "pubdate", label: "最新发布" },
  { id: "click", label: "最多播放" }
];

export const UpSpace: React.FC<UpSpaceProps> = ({
  mid,
  name,
  onBack,
  onSelectVideo,
  onFollowSynced,
  onRequireLogin
}) => {
  const { toast } = useSystem();
  const [order, setOrder] = useState<"pubdate" | "click">("pubdate");
  const [profile, setProfile] = useState<BiliOwnerProfile | null>(null);
  const [videos, setVideos] = useState<BiliMediaCard[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const reqSeqRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      reqSeqRef.current += 1;
    };
  }, []);

  const loadSpace = useCallback(
    async (ord: "pubdate" | "click", pg: number, append: boolean) => {
      const seq = ++reqSeqRef.current;
      if (!append) {
        setVideos([]);
        setPage(1);
        setHasMore(false);
      }
      setLoading(true);
      try {
        const res = await biliApi.upSpace({ mid, name, order: ord, page: pg });
        if (!mountedRef.current || seq !== reqSeqRef.current) return;
        if (res.ok) {
          if (res.profile) setProfile(res.profile);
          const list = res.videos || [];
          setPage(pg);
          setHasMore(Boolean(res.hasMore));
          setVideos((prev) => {
            if (!append) return list;
            const seen = new Set(prev.map((x) => x.id));
            return [...prev, ...list.filter((x) => !seen.has(x.id))];
          });
        }
      } catch {
        if (!mountedRef.current || seq !== reqSeqRef.current) return;
      } finally {
        if (mountedRef.current && seq === reqSeqRef.current) {
          setLoading(false);
        }
      }
    },
    [mid, name]
  );

  useEffect(() => {
    void loadSpace(order, 1, false);
  }, [order, loadSpace]);

  const handleToggleFollow = useCallback(async () => {
    const nextFollow = !(profile?.following ?? false);
    const res = await biliApi.followUser(mid, nextFollow);
    if (!mountedRef.current) return;
    if (res.needLogin) {
      onRequireLogin();
      return;
    }
    if (res.ok) {
      setProfile((prev) => (prev ? { ...prev, following: nextFollow } : prev));
      onFollowSynced(mid, nextFollow);
      toast(nextFollow ? `已关注 ${profile?.name || "UP主"}` : "已取消关注");
    } else {
      toast(res.error || "操作失败");
    }
  }, [mid, profile?.following, profile?.name, onFollowSynced, onRequireLogin, toast]);

  const bannerSrc = imgUrl(profile?.banner || videos[0]?.backdrop || "");

  return (
    <div className="bili-screen bili-space-screen">
      <div className="bili-backdrop-stage" aria-hidden="true">
        {bannerSrc && <img className="bili-backdrop-img is-detail" src={bannerSrc} alt="" />}
        <div className="bili-backdrop-scrim is-detail" />
      </div>

      <TVScrollView className="bili-detail-scroll" maskTop>
        <div className="bili-detail-topbar">
          <TVButton variant="glass" icon={<ArrowLeft />} onSelect={onBack}>
            返回
          </TVButton>
          <TVTabs
            id="bili-space-sort"
            items={SPACE_SORT_TABS}
            value={order}
            onChange={(next) => setOrder(next)}
            variant="pill"
          />
        </div>

        <section className="bili-space-banner">
          <div className="bili-space-profile">
            {profile?.avatar ? (
              <img className="bili-space-avatar" src={imgUrl(profile.avatar)} alt={profile.name} />
            ) : (
              <div className="bili-space-avatar is-placeholder" />
            )}
            <div className="bili-space-meta">
              <h1 className="t-title2">
                {profile?.name || name || "UP主空间"}
                {profile?.level ? <span className="bili-lv-badge t-footnote">LV{profile.level}</span> : null}
              </h1>
              {profile?.officialTitle && <div className="t-caption bili-pink">{profile.officialTitle}</div>}
              <p className="t-body bili-secondary">{profile?.sign || "这个人很懒，什么都没有写~"}</p>
              <div className="bili-stat-strip t-caption">
                <span>{formatStatCount(profile?.fans)} 粉丝</span>
                <span>{formatStatCount(profile?.likeNum)} 获赞</span>
                <span>{profile?.archiveCount || videos.length} 投稿</span>
              </div>
            </div>
          </div>

          <FocusGroup id="bili-space-actions" className="bili-space-actions">
            <TVButton
              variant={profile?.following ? "glass" : "solid"}
              size="lg"
              icon={profile?.following ? <UserCheck /> : <UserPlus />}
              autoFocus
              onSelect={() => void handleToggleFollow()}
            >
              {profile?.following ? "已关注" : "关注 UP 主"}
            </TVButton>
          </FocusGroup>
        </section>

        {loading && videos.length === 0 ? (
          <div className="bili-loading-box t-callout">正在加载投稿列表…</div>
        ) : videos.length > 0 ? (
          <>
            <PosterGrid id="bili-space-grid" columns={4}>
              {videos.map((v) => (
                <Poster
                  key={v.id}
                  aspect="landscape"
                  image={imgUrl(v.cover)}
                  title={v.title}
                  subtitle={[v.view ? `${formatStatCount(v.view)}播放` : "", v.duration].filter(Boolean).join(" · ")}
                  badge={v.duration}
                  onSelect={() => onSelectVideo(v)}
                />
              ))}
            </PosterGrid>
            {hasMore && (
              <FocusGroup id="bili-space-more" className="bili-center-actions">
                <TVButton variant="glass" onSelect={() => void loadSpace(order, page + 1, true)}>
                  {loading ? "加载中…" : "加载更多投稿"}
                </TVButton>
              </FocusGroup>
            )}
          </>
        ) : (
          <div className="bili-empty-state t-body">暂无投稿视频</div>
        )}
      </TVScrollView>
    </div>
  );
};
