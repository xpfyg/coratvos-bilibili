import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FocusGroup,
  Poster,
  PosterGrid,
  Shelf,
  TVButton,
  TVScrollView,
  TVTabs,
  useBack,
  useDesignUnit,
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
  const u = useDesignUnit();
  const [heroIndex, setHeroIndex] = useState(0);
  const [focusedBackdrop, setFocusedBackdrop] = useState("");
  const [navHidden, setNavHidden] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const summoningRef = useRef(false);
  const summonTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSummonLock = useCallback(() => {
    summoningRef.current = false;
    if (summonTimerRef.current !== null) {
      clearTimeout(summonTimerRef.current);
      summonTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearSummonLock, [clearSummonLock]);

  const scrollBrowseToTop = useCallback((smooth: boolean) => {
    const el = scrollRef.current;
    if (!el) return;
    if (typeof el.scrollTo === "function") {
      el.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    } else {
      el.scrollTop = 0;
    }
  }, []);

  const focusNavbarPrimary = useCallback(() => {
    const header = headerRef.current;
    if (!header || typeof header.querySelector !== "function") return;
    const target =
      (header.querySelector("[data-focus-group='bili-main-tabs'] .tv-btn.is-active") as HTMLElement | null) ||
      (header.querySelector(".bili-nav-pill .tv-btn.is-active") as HTMLElement | null) ||
      (header.querySelector(".bili-nav-pill button") as HTMLElement | null);
    if (!target) return;
    if (typeof MouseEvent === "function" && typeof target.dispatchEvent === "function") {
      target.dispatchEvent(new MouseEvent("mousemove", { bubbles: true }));
    }
    target.focus?.({ preventScroll: true });
  }, []);

  const summonNav = useCallback(
    (restoreFocus: boolean) => {
      summoningRef.current = true;
      if (summonTimerRef.current !== null) {
        clearTimeout(summonTimerRef.current);
      }
      summonTimerRef.current = setTimeout(() => {
        summoningRef.current = false;
        summonTimerRef.current = null;
      }, 650);
      setNavHidden(false);
      scrollBrowseToTop(true);
      if (restoreFocus) {
        if (typeof requestAnimationFrame === "function") {
          requestAnimationFrame(() => focusNavbarPrimary());
        } else {
          focusNavbarPrimary();
        }
      }
    },
    [scrollBrowseToTop, focusNavbarPrimary]
  );

  const handleBrowseScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const top = e.currentTarget.scrollTop;
      const threshold = 40 * u;
      if (top <= threshold) {
        clearSummonLock();
        setNavHidden((prev) => (prev ? false : prev));
      } else if (!summoningRef.current) {
        setNavHidden((prev) => (prev ? prev : true));
      }
    },
    [u, clearSummonLock]
  );

  // When navHidden is true on browse screen, Back summons the floating glass navbar and scrolls to top
  useBack(() => {
    if (!navHidden) return false;
    summonNav(true);
    return true;
  }, navHidden);

  // Detect spatial-navigation focus entering any navbar item (tabs or utility tools) while nav is hidden
  useEffect(() => {
    const header = headerRef.current;
    if (!header || typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(() => {
      if (!navHidden) return;
      if (header.querySelector("[data-focused='true'], .is-focused")) {
        summonNav(false);
      }
    });
    observer.observe(header, {
      attributes: true,
      subtree: true,
      attributeFilter: ["data-focused", "class"]
    });
    return () => observer.disconnect();
  }, [navHidden, summonNav]);

  const handleHeaderFocus = useCallback(() => {
    if (navHidden) {
      summonNav(false);
    }
  }, [navHidden, summonNav]);

  useEffect(() => {
    setHeroIndex(0);
    setFocusedBackdrop("");
    clearSummonLock();
    setNavHidden(false);
    scrollBrowseToTop(false);
  }, [activeTab, clearSummonLock, scrollBrowseToTop]);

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

      {/* tvOS 26 Floating Frosted-Glass Navigation Cluster */}
      <header
        ref={headerRef}
        className={`bili-header ${navHidden ? "is-hidden" : ""}`}
        onFocusCapture={handleHeaderFocus}
      >
        <div className="bili-nav-pill tv-glass-tabbar">
          <span className="bili-nav-emblem" aria-hidden="true">
            <svg className="bili-nav-emblem-svg" viewBox="0 0 24 24" fill="none">
              <path
                d="M7.5 4.2L10.2 6.9M16.5 4.2L13.8 6.9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect
                x="4"
                y="7.2"
                width="16"
                height="12.2"
                rx="3.4"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M9.4 11.8V14.4M14.6 11.8V14.4"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="bili-nav-divider" aria-hidden="true" />
          <TVTabs id="bili-main-tabs" items={BROWSE_TABS} value={activeTab} onChange={onTabChange} variant="pill" />
        </div>

        <FocusGroup id="bili-header-tools" className="bili-header-tools tv-glass-tabbar">
          <TVButton
            variant="plain"
            className="bili-tool-btn"
            icon={<Search />}
            aiLabel="搜索视频"
            onFocus={handleHeaderFocus}
            onSelect={onOpenSearch}
          >
            搜索
          </TVButton>
          <TVButton
            variant="plain"
            className="bili-tool-btn bili-tool-icon-btn"
            icon={<RefreshCw />}
            aiLabel="刷新频道"
            onFocus={handleHeaderFocus}
            onSelect={onRefresh}
          />
          <TVButton
            variant="plain"
            className={`bili-tool-btn ${user.loggedIn ? "bili-tool-avatar-btn" : "bili-tool-login-btn"}`}
            icon={
              user.loggedIn && user.avatar ? (
                <img className="bili-mini-avatar" src={imgUrl(user.avatar)} alt="" />
              ) : (
                <User />
              )
            }
            aiLabel={user.loggedIn ? user.name || "账号" : "扫码登录"}
            onFocus={handleHeaderFocus}
            onSelect={onOpenLogin}
          >
            {user.loggedIn ? user.name || "已登录" : "登录"}
          </TVButton>
        </FocusGroup>
      </header>

      <TVScrollView ref={scrollRef} className="bili-browse-scroll" maskTop onScroll={handleBrowseScroll}>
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
