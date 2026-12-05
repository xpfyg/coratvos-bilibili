import React, { useEffect, useMemo, useState } from "react";
import {
  FocusGroup,
  Poster,
  PosterGrid,
  Shelf,
  TVButton,
  TVScrollView,
  TVTabs,
  type TVTabItem
} from "@cora/sdk";
import { Info, Play, RefreshCw, Search, User } from "lucide-react";
import { imgUrl } from "../services/biliRpc";
import type { BiliMediaCard, BiliShelf, BiliTabId, BiliUserProfile } from "../types";

interface HomeBrowseProps {
  activeTab: BiliTabId;
  onTabChange: (tab: BiliTabId) => void;
  user: BiliUserProfile;
  heroItems: BiliMediaCard[];
  shelves: BiliShelf[];
  gridItems: BiliMediaCard[];
  loading: boolean;
  needLogin?: boolean;
  hasMorePopular?: boolean;
  onRefresh: () => void;
  onLoadMorePopular: () => void;
  onOpenSearch: () => void;
  onOpenLogin: () => void;
  onOpenDetail: (item: BiliMediaCard) => void;
  onPlayDirectly: (item: BiliMediaCard) => void;
}

const BROWSE_TABS: ReadonlyArray<TVTabItem<BiliTabId>> = [
  { id: "home", label: "精选推荐" },
  { id: "popular", label: "热门" },
  { id: "bangumi", label: "番剧影视" },
  { id: "dynamic", label: "关注动态" },
  { id: "history", label: "观看历史" }
];

export const HomeBrowse: React.FC<HomeBrowseProps> = ({
  activeTab,
  onTabChange,
  user,
  heroItems,
  shelves,
  gridItems,
  loading,
  needLogin,
  hasMorePopular,
  onRefresh,
  onLoadMorePopular,
  onOpenSearch,
  onOpenLogin,
  onOpenDetail,
  onPlayDirectly
}) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [focusedBackdrop, setFocusedBackdrop] = useState("");

  useEffect(() => {
    setHeroIndex(0);
    setFocusedBackdrop("");
  }, [activeTab]);

  const safeHeroes = heroItems.length > 0 ? heroItems : [];
  const activeHero = safeHeroes[heroIndex % Math.max(1, safeHeroes.length)] || null;

  const stageBackdrop = useMemo(() => {
    const raw = focusedBackdrop || activeHero?.backdrop || activeHero?.cover || gridItems[0]?.backdrop || "";
    return imgUrl(raw);
  }, [focusedBackdrop, activeHero, gridItems]);

  const showHero = (activeTab === "home" || activeTab === "bangumi") && activeHero !== null;

  return (
    <div className="bili-screen bili-browse-screen">
      {/* Ambient backdrop stage */}
      <div className="bili-backdrop-stage" aria-hidden="true">
        {stageBackdrop && <img className="bili-backdrop-img" src={stageBackdrop} alt="" />}
        <div className="bili-backdrop-scrim" />
        <div className="bili-pink-glow" />
      </div>

      {/* Top Glass Header */}
      <header className="bili-header">
        <div className="bili-brand">
          <span className="bili-brand-badge">B</span>
          <span className="t-callout bili-brand-name">哔哩哔哩</span>
        </div>

        <div className="bili-nav-pill glass-thin">
          <TVTabs id="bili-main-tabs" items={BROWSE_TABS} value={activeTab} onChange={onTabChange} variant="pill" />
        </div>

        <FocusGroup id="bili-header-tools" className="bili-header-tools">
          <TVButton variant="glass" icon={<RefreshCw />} aiLabel="刷新频道" onSelect={onRefresh} />
          <TVButton variant="glass" icon={<Search />} aiLabel="搜索视频" onSelect={onOpenSearch}>
            搜索
          </TVButton>
          <TVButton
            variant={user.loggedIn ? "glass" : "solid"}
            icon={
              user.loggedIn && user.avatar ? (
                <img className="bili-mini-avatar" src={imgUrl(user.avatar)} alt="" />
              ) : (
                <User />
              )
            }
            aiLabel={user.loggedIn ? user.name || "账号" : "扫码登录"}
            onSelect={onOpenLogin}
          >
            {user.loggedIn ? user.name || "已登录" : "登录"}
          </TVButton>
        </FocusGroup>
      </header>

      <TVScrollView className="bili-browse-scroll" maskTop>
        {showHero && activeHero && (
          <section className="bili-hero-stage">
            <div className="bili-hero-content">
              <div className="bili-hero-eyebrow t-footnote">
                <span className="bili-pill is-pink">{activeHero.eyebrow || "哔哩哔哩精选"}</span>
                {activeHero.badges?.map((b) => (
                  <span key={b} className="bili-pill">
                    {b}
                  </span>
                ))}
              </div>
              <h1 className="t-title2 bili-hero-title">{activeHero.title}</h1>
              <p className="t-body bili-hero-desc">
                {[activeHero.author ? `UP · ${activeHero.author}` : "", activeHero.stat, activeHero.duration, activeHero.desc]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <FocusGroup id="bili-hero-actions" className="bili-hero-actions">
                <TVButton variant="solid" size="lg" icon={<Play />} autoFocus onSelect={() => onPlayDirectly(activeHero)}>
                  立即播放
                </TVButton>
                <TVButton variant="glass" size="lg" icon={<Info />} onSelect={() => onOpenDetail(activeHero)}>
                  视频详情
                </TVButton>
                {safeHeroes.length > 1 && (
                  <TVButton
                    variant="glass"
                    size="md"
                    onSelect={() => setHeroIndex((prev) => (prev + 1) % safeHeroes.length)}
                  >
                    下一条 ({(heroIndex % safeHeroes.length) + 1}/{safeHeroes.length})
                  </TVButton>
                )}
              </FocusGroup>
            </div>
          </section>
        )}

        <div className={`bili-content-body ${showHero ? "has-hero" : "no-hero"}`}>
          {loading && shelves.length === 0 && gridItems.length === 0 ? (
            <div className="bili-loading-box t-callout">正在加载哔哩哔哩精选内容…</div>
          ) : needLogin ? (
            <div className="bili-login-prompt">
              <div className="t-title3">
                {activeTab === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史"}
              </div>
              <p className="t-body bili-secondary">
                使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。
              </p>
              <FocusGroup id="bili-empty-login" className="bili-center-actions">
                <TVButton variant="solid" size="lg" autoFocus onSelect={onOpenLogin}>
                  扫码登录哔哩哔哩
                </TVButton>
              </FocusGroup>
            </div>
          ) : activeTab === "home" || activeTab === "bangumi" ? (
            <div className="bili-shelves-stack">
              {shelves.map((shelf, sIdx) => (
                <Shelf key={shelf.id} id={`bili-shelf-${activeTab}-${shelf.id}`} title={shelf.title}>
                  {shelf.items.map((item, idx) => (
                    <Poster
                      key={item.id || `${shelf.id}-${idx}`}
                      aspect={shelf.cardAspect === "2:3" || item.cardAspect === "2:3" ? "poster" : "landscape"}
                      image={imgUrl(item.cover)}
                      title={item.title}
                      subtitle={[item.subtitle, item.stat].filter(Boolean).join(" · ")}
                      badge={item.topBadge || item.duration}
                      autoFocus={!showHero && sIdx === 0 && idx === 0}
                      onFocus={() => setFocusedBackdrop(item.backdrop || item.cover)}
                      onSelect={() => onOpenDetail(item)}
                    />
                  ))}
                </Shelf>
              ))}
            </div>
          ) : gridItems.length > 0 ? (
            <>
              <div className="bili-grid-head">
                <h2 className="t-headline">
                  {activeTab === "popular"
                    ? "全站热门综合"
                    : activeTab === "dynamic"
                      ? "关注动态更新"
                      : "继续观看 · 历史记录"}
                </h2>
              </div>
              <PosterGrid id={`bili-grid-${activeTab}`} columns={4}>
                {gridItems.map((item, idx) => (
                  <Poster
                    key={item.id || `grid-${idx}`}
                    aspect="landscape"
                    image={imgUrl(item.cover)}
                    title={item.title}
                    subtitle={[item.author, item.stat].filter(Boolean).join(" · ")}
                    badge={item.topBadge || item.duration}
                    progress={
                      item.progressSec && item.durationSec
                        ? Math.min(1, item.progressSec / Math.max(1, item.durationSec))
                        : undefined
                    }
                    autoFocus={idx === 0}
                    onFocus={() => setFocusedBackdrop(item.backdrop || item.cover)}
                    onSelect={() => onOpenDetail(item)}
                  />
                ))}
              </PosterGrid>
              {activeTab === "popular" && hasMorePopular && (
                <FocusGroup id="bili-popular-more" className="bili-center-actions">
                  <TVButton variant="glass" onSelect={onLoadMorePopular}>
                    {loading ? "加载中…" : "加载更多热门视频"}
                  </TVButton>
                </FocusGroup>
              )}
            </>
          ) : (
            <div className="bili-empty-state t-body">暂无内容，按刷新重试</div>
          )}
        </div>
      </TVScrollView>
    </div>
  );
};
