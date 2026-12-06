import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FocusGroup,
  Poster,
  Shelf,
  Sheet,
  TVButton,
  TVCard,
  TVScrollView,
  TVTabs,
  useSystem,
  type TVTabItem
} from "@cora/sdk";
import { ArrowLeft, Bookmark, Coins, Eye, Flame, MessageSquare, Play, ThumbsUp, UserCheck, UserPlus, Zap } from "lucide-react";
import { biliApi, formatPubDate, formatStatCount, imgUrl, resolveDetailEpisodes } from "../services/biliRpc";
import type { BiliComment, BiliEpisode, BiliMediaCard, BiliSubReply, BiliVideoDetailResponse } from "../types";

interface VideoDetailProps {
  detailRecord: {
    detail: BiliVideoDetailResponse | null;
    loading: boolean;
    error: string | null;
  };
  onBack: () => void;
  onPlay: (detail: BiliVideoDetailResponse, episode?: BiliEpisode) => void;
  onOpenRelated: (card: BiliMediaCard) => void;
  onOpenUpSpace: (mid: number, name: string) => void;
  onRequireLogin: () => void;
  onPatchDetail: (updater: (prev: BiliVideoDetailResponse) => BiliVideoDetailResponse) => void;
}

const COMMENT_MODES: ReadonlyArray<TVTabItem<"3" | "2">> = [
  { id: "3", label: "热门评论" },
  { id: "2", label: "最新评论" }
];

export const VideoDetail: React.FC<VideoDetailProps> = ({
  detailRecord,
  onBack,
  onPlay,
  onOpenRelated,
  onOpenUpSpace,
  onRequireLogin,
  onPatchDetail
}) => {
  const { toast } = useSystem();
  const detail = detailRecord.detail;
  const video = detail?.video;
  const owner = detail?.owner;
  const relation = detail?.relation;

  const [commentMode, setCommentMode] = useState<"3" | "2">("3");
  const [commentsLoading, setCommentsLoading] = useState(false);

  const [activeComment, setActiveComment] = useState<BiliComment | null>(null);
  const [subReplies, setSubReplies] = useState<BiliSubReply[]>([]);
  const [subPage, setSubPage] = useState(1);
  const [subHasMore, setSubHasMore] = useState(false);
  const [subLoading, setSubLoading] = useState(false);

  const mountedRef = useRef(true);
  const commentReqSeqRef = useRef(0);
  const subReplySeqRef = useRef(0);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    commentReqSeqRef.current += 1;
    subReplySeqRef.current += 1;
    setCommentsLoading(false);
    setActiveComment(null);
    setSubReplies([]);
    setSubPage(1);
    setSubHasMore(false);
    setSubLoading(false);
  }, [video?.aid]);

  useEffect(() => {
    if (detail?.commentCursor?.mode) {
      setCommentMode(detail.commentCursor.mode === 2 ? "2" : "3");
    }
  }, [detail?.video?.bvid, detail?.commentCursor?.mode]);

  const handleLike = useCallback(async () => {
    if (!video?.bvid) return;
    const nextLiked = !relation?.liked;
    const res = await biliApi.likeVideo(video.bvid, nextLiked);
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
  }, [video?.bvid, relation?.liked, onRequireLogin, onPatchDetail, toast]);

  const handleCoin = useCallback(async () => {
    if (!video?.bvid) return;
    const res = await biliApi.coinVideo(video.bvid, 1);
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
  }, [video?.bvid, onRequireLogin, onPatchDetail, toast]);

  const handleFav = useCallback(async () => {
    if (!video?.aid) return;
    const nextFav = !relation?.favorited;
    const res = await biliApi.favVideo(video.aid, nextFav);
    if (res.needLogin) {
      onRequireLogin();
      return;
    }
    if (res.ok) {
      onPatchDetail((prev) => ({
        ...prev,
        relation: { ...(prev.relation || { liked: false, coinCount: 0, favorited: false, following: false }), favorited: nextFav }
      }));
      toast(nextFav ? "已加入默认收藏夹" : "已取消收藏");
    } else {
      toast(res.error || "收藏失败");
    }
  }, [video?.aid, relation?.favorited, onRequireLogin, onPatchDetail, toast]);

  const handleTriple = useCallback(async () => {
    if (!video?.bvid) return;
    const res = await biliApi.tripleVideo(video.bvid);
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
  }, [video?.bvid, onRequireLogin, onPatchDetail, toast]);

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

  const handleCommentModeChange = useCallback(
    async (modeStr: "3" | "2") => {
      if (!video?.aid) return;
      const oid = video.aid;
      const mode = modeStr === "2" ? 2 : 3;
      const reqSeq = ++commentReqSeqRef.current;
      setCommentMode(modeStr);
      setCommentsLoading(true);
      try {
        const res = await biliApi.videoComments({ oid, mode, page: 1 });
        if (!mountedRef.current || reqSeq !== commentReqSeqRef.current) return;
        if (res.ok) {
          onPatchDetail((prev) => {
            if (prev.video?.aid !== oid) return prev;
            return {
              ...prev,
              comments: res.comments,
              totalComments: res.totalCount,
              commentCursor: {
                hasMore: res.hasMore,
                nextOffset: res.nextOffset,
                nextPage: res.nextPage,
                sessionId: res.sessionId,
                mode
              }
            };
          });
        }
      } finally {
        if (mountedRef.current && reqSeq === commentReqSeqRef.current) {
          setCommentsLoading(false);
        }
      }
    },
    [video?.aid, onPatchDetail]
  );

  const handleLoadMoreComments = useCallback(async () => {
    if (!video?.aid || !detail?.commentCursor?.hasMore || commentsLoading) return;
    const oid = video.aid;
    const cur = detail.commentCursor;
    const reqSeq = ++commentReqSeqRef.current;
    setCommentsLoading(true);
    try {
      const res = await biliApi.videoComments({
        oid,
        mode: cur.mode,
        page: cur.nextPage,
        nextOffset: cur.nextOffset,
        sessionId: cur.sessionId
      });
      if (!mountedRef.current || reqSeq !== commentReqSeqRef.current) return;
      if (res.ok) {
        onPatchDetail((prev) => {
          if (prev.video?.aid !== oid || prev.commentCursor?.mode !== cur.mode) return prev;
          const existing = prev.comments || [];
          const seen = new Set(existing.map((c) => c.id));
          return {
            ...prev,
            comments: [...existing, ...res.comments.filter((c) => !seen.has(c.id))],
            totalComments: res.totalCount || prev.totalComments,
            commentCursor: {
              hasMore: res.hasMore,
              nextOffset: res.nextOffset,
              nextPage: res.nextPage,
              sessionId: res.sessionId,
              mode: cur.mode
            }
          };
        });
      }
    } finally {
      if (mountedRef.current && reqSeq === commentReqSeqRef.current) {
        setCommentsLoading(false);
      }
    }
  }, [video?.aid, detail?.commentCursor, commentsLoading, onPatchDetail]);

  const closeCommentSheet = useCallback(() => {
    subReplySeqRef.current += 1;
    setActiveComment(null);
    setSubReplies([]);
    setSubPage(1);
    setSubHasMore(false);
    setSubLoading(false);
  }, []);

  const openCommentSheet = useCallback(
    async (comment: BiliComment) => {
      const seq = ++subReplySeqRef.current;
      const oid = video?.aid;
      setActiveComment(comment);
      setSubReplies(comment.subReplies || []);
      setSubPage(1);
      setSubHasMore(comment.subCount > (comment.subReplies?.length || 0));
      if (!oid || !comment.id) {
        setSubLoading(false);
        return;
      }
      setSubLoading(true);
      try {
        const res = await biliApi.commentReplies({ oid, rpid: comment.id, page: 1 });
        if (!mountedRef.current || seq !== subReplySeqRef.current) return;
        if (res.ok) {
          setSubReplies(res.replies);
          setSubHasMore(res.hasMore);
        }
      } finally {
        if (mountedRef.current && seq === subReplySeqRef.current) {
          setSubLoading(false);
        }
      }
    },
    [video?.aid]
  );

  const loadMoreSubReplies = useCallback(async () => {
    if (!video?.aid || !activeComment?.id || !subHasMore || subLoading) return;
    const seq = ++subReplySeqRef.current;
    const oid = video.aid;
    const rpid = activeComment.id;
    const nextPg = subPage + 1;
    setSubLoading(true);
    try {
      const res = await biliApi.commentReplies({ oid, rpid, page: nextPg });
      if (!mountedRef.current || seq !== subReplySeqRef.current) return;
      if (res.ok) {
        setSubPage(nextPg);
        setSubHasMore(res.hasMore);
        setSubReplies((prev) => {
          const seen = new Set(prev.map((x) => x.id));
          return [...prev, ...res.replies.filter((x) => !seen.has(x.id))];
        });
      }
    } finally {
      if (mountedRef.current && seq === subReplySeqRef.current) {
        setSubLoading(false);
      }
    }
  }, [video?.aid, activeComment?.id, subHasMore, subLoading, subPage]);

  if (detailRecord.loading && !video) {
    return (
      <div className="bili-screen bili-detail-screen">
        <div className="bili-detail-topbar">
          <TVButton variant="glass" icon={<ArrowLeft />} autoFocus onSelect={onBack}>
            返回
          </TVButton>
        </div>
        <div className="bili-loading-box t-callout">正在加载视频详情…</div>
      </div>
    );
  }

  if (!detail || !detail.ok || !video) {
    return (
      <div className="bili-screen bili-detail-screen">
        <div className="bili-detail-topbar">
          <TVButton variant="glass" icon={<ArrowLeft />} autoFocus onSelect={onBack}>
            返回
          </TVButton>
        </div>
        <div className="bili-empty-state t-callout">{detailRecord.error || detail?.error || "获取视频详情失败"}</div>
      </div>
    );
  }

  const backdropSrc = imgUrl(video.backdrop || video.cover);
  const episodes: BiliEpisode[] = resolveDetailEpisodes(detail);
  const related = Array.isArray(detail.related) ? detail.related : [];
  const comments = Array.isArray(detail.comments) ? detail.comments : [];
  const stat = video.stat;
  const tags = Array.isArray(video.tags) ? video.tags : [];

  return (
    <div className="bili-screen bili-detail-screen">
      <div className="bili-backdrop-stage" aria-hidden="true">
        {backdropSrc && <img className="bili-backdrop-img is-detail" src={backdropSrc} alt="" />}
        <div className="bili-backdrop-scrim is-detail" />
      </div>

      <TVScrollView className="bili-detail-scroll" maskTop>
        <div className="bili-detail-topbar">
          <TVButton variant="glass" icon={<ArrowLeft />} onSelect={onBack}>
            返回
          </TVButton>
          <div className="bili-detail-pills">
            {video.tname && <span className="bili-pill is-pink t-footnote">{video.tname}</span>}
            {video.rating && <span className="bili-pill is-gold t-footnote">{video.rating}</span>}
            {video.onlineTotal && (
              <span className="bili-pill t-footnote">
                <Eye className="bili-inline-icon" /> {video.onlineTotal} 人正在看
              </span>
            )}
          </div>
        </div>

        <section className="bili-detail-hero">
          <div className="bili-detail-info">
            <h1 className="t-title2 bili-detail-title">{video.title}</h1>

            <div className="bili-stat-strip t-caption">
              {stat && (
                <>
                  <span>{formatStatCount(stat.view ?? 0)} 播放</span>
                  <span>{formatStatCount(stat.danmaku ?? 0)} 弹幕</span>
                  <span>{formatStatCount(stat.like ?? 0)} 点赞</span>
                  <span>{formatStatCount(stat.coin ?? 0)} 投币</span>
                  <span>{formatStatCount(stat.favorite ?? 0)} 收藏</span>
                </>
              )}
              {video.duration && <span>时长 {video.duration}</span>}
              {(video.pubdate ?? 0) > 0 && <span>{formatPubDate(video.pubdate)}</span>}
            </div>

            {video.desc && <p className="t-body bili-detail-desc">{video.desc}</p>}

            {tags.length > 0 && (
              <div className="bili-tag-row">
                {tags.map((tag) => (
                  <span key={tag} className="bili-tag-chip t-footnote">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {owner && (
              <div className="bili-up-row">
                <TVCard
                  variant="glass"
                  padding="sm"
                  className="bili-up-card"
                  aiLabel={`进入 ${owner.name} 的主页`}
                  onSelect={() => owner.mid > 0 && onOpenUpSpace(owner.mid, owner.name)}
                >
                  <div className="bili-up-card-inner">
                    {owner.avatar ? (
                      <img className="bili-up-avatar" src={imgUrl(owner.avatar)} alt={owner.name} />
                    ) : (
                      <div className="bili-up-avatar is-placeholder" />
                    )}
                    <div className="bili-up-text">
                      <div className="t-callout bili-up-name">
                        {owner.name}
                        {owner.level ? <span className="bili-lv-badge t-footnote">LV{owner.level}</span> : null}
                      </div>
                      <div className="t-footnote bili-secondary">
                        {[
                          owner.fans ? `${formatStatCount(owner.fans)} 粉丝` : "",
                          owner.archiveCount ? `${owner.archiveCount} 投稿` : "",
                          owner.officialTitle || ""
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </div>
                    </div>
                  </div>
                </TVCard>

                {owner.mid > 0 && (
                  <TVButton
                    variant={relation?.following ? "glass" : "solid"}
                    icon={relation?.following ? <UserCheck /> : <UserPlus />}
                    onSelect={() => void handleFollow()}
                  >
                    {relation?.following ? "已关注" : "关注 UP 主"}
                  </TVButton>
                )}
              </div>
            )}

            <FocusGroup id="bili-detail-cta" className="bili-detail-cta">
              <TVButton variant="solid" size="lg" icon={<Play />} autoFocus onSelect={() => onPlay(detail)}>
                立即播放
              </TVButton>
              {detail.kind === "ugc" && (
                <>
                  <TVButton
                    variant="glass"
                    size="lg"
                    active={Boolean(relation?.liked && (relation?.coinCount || 0) > 0 && relation?.favorited)}
                    icon={<Zap />}
                    onSelect={() => void handleTriple()}
                  >
                    一键三连
                  </TVButton>
                  <TVButton
                    variant="glass"
                    active={Boolean(relation?.liked)}
                    icon={<ThumbsUp />}
                    onSelect={() => void handleLike()}
                  >
                    {relation?.liked ? "已点赞" : "点赞"}
                  </TVButton>
                  <TVButton
                    variant="glass"
                    active={(relation?.coinCount || 0) > 0}
                    icon={<Coins />}
                    onSelect={() => void handleCoin()}
                  >
                    {(relation?.coinCount || 0) > 0 ? `已投 ${relation?.coinCount} 币` : "投币"}
                  </TVButton>
                  <TVButton
                    variant="glass"
                    active={Boolean(relation?.favorited)}
                    icon={<Bookmark />}
                    onSelect={() => void handleFav()}
                  >
                    {relation?.favorited ? "已收藏" : "收藏"}
                  </TVButton>
                </>
              )}
            </FocusGroup>
          </div>
        </section>

        {episodes.length > 0 && (
          <Shelf id="bili-detail-episodes" title={`选集 / 分P（共 ${episodes.length} 集）`}>
            {episodes.map((ep) => (
              <TVCard
                key={ep.id}
                variant="surface"
                active={Boolean(ep.active)}
                className="bili-ep-card"
                aiLabel={ep.title}
                onSelect={() => onPlay(detail, ep)}
              >
                <div className="bili-ep-badge t-footnote">{ep.badge || ep.duration}</div>
                <div className="t-caption bili-ep-title">{ep.title}</div>
              </TVCard>
            ))}
          </Shelf>
        )}

        {related.length > 0 && (
          <Shelf id="bili-detail-related" title="相关推荐">
            {related.map((item) => (
              <Poster
                key={item.id}
                aspect="landscape"
                image={imgUrl(item.cover)}
                title={item.title}
                subtitle={[item.author, item.view ? `${formatStatCount(item.view)}播放` : ""].filter(Boolean).join(" · ")}
                badge={item.duration}
                onSelect={() => onOpenRelated(item)}
              />
            ))}
          </Shelf>
        )}

        <section className="bili-comments-section">
          <div className="bili-comments-head">
            <h2 className="t-headline">
              <MessageSquare className="bili-inline-icon" /> 评论区（{formatStatCount(detail.totalComments || comments.length)}）
            </h2>
            <TVTabs
              id="bili-comment-sort"
              items={COMMENT_MODES}
              value={commentMode}
              onChange={(m) => void handleCommentModeChange(m)}
              variant="pill"
            />
          </div>

          {comments.length > 0 ? (
            <>
              <FocusGroup id="bili-comments-grid" className="bili-comments-grid">
                {comments.map((c) => (
                  <TVCard
                    key={c.id}
                    variant="surface"
                    className="bili-comment-card"
                    aiLabel={`${c.user}: ${c.message}`}
                    onSelect={() => void openCommentSheet(c)}
                  >
                    <div className="bili-comment-top">
                      {c.avatar ? (
                        <img className="bili-comment-avatar" src={imgUrl(c.avatar)} alt={c.user} />
                      ) : (
                        <div className="bili-comment-avatar is-placeholder" />
                      )}
                      <span className="t-caption bili-comment-user">{c.user}</span>
                      {c.isTop && <span className="bili-pill is-pink t-footnote">置顶</span>}
                      {c.upLiked && <span className="bili-pill is-gold t-footnote">UP觉得很赞</span>}
                      <span className="t-footnote bili-secondary bili-comment-likes">
                        <Flame className="bili-inline-icon" /> {formatStatCount(c.likeCount)}
                      </span>
                    </div>
                    <p className="t-body bili-comment-msg">{c.message}</p>
                    <div className="t-footnote bili-secondary bili-comment-foot">
                      <span>{c.subCount > 0 ? `查看 ${c.subCount} 条回复` : "查看完整评论"}</span>
                      {c.location && <span>IP属地：{c.location}</span>}
                    </div>
                  </TVCard>
                ))}
              </FocusGroup>

              {detail.commentCursor?.hasMore && (
                <FocusGroup id="bili-comments-more" className="bili-center-actions">
                  <TVButton variant="glass" onSelect={() => void handleLoadMoreComments()}>
                    {commentsLoading ? "加载评论中…" : "加载更多评论"}
                  </TVButton>
                </FocusGroup>
              )}
            </>
          ) : (
            <div className="bili-empty-state t-caption bili-secondary">
              {detail.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼"}
            </div>
          )}
        </section>
      </TVScrollView>

      <Sheet
        id="bili-comment-replies"
        open={activeComment !== null}
        onClose={closeCommentSheet}
        title={activeComment ? `${activeComment.user} 的评论` : "评论详情"}
        subtitle={activeComment ? `${formatStatCount(activeComment.likeCount)} 赞 · ${activeComment.subCount} 条回复` : undefined}
        size="tall"
      >
        {activeComment && (
          <div className="bili-reply-sheet">
            <div className="bili-reply-root">
              <p className="t-callout">{activeComment.message}</p>
            </div>
            <div className="bili-reply-list">
              {subReplies.map((sr, idx) => (
                <div key={sr.id || `sr-${idx}`} className="bili-reply-item">
                  <div className="bili-reply-head">
                    {sr.avatar && <img className="bili-comment-avatar" src={imgUrl(sr.avatar)} alt={sr.user} />}
                    <span className="t-caption bili-comment-user">{sr.user}</span>
                    <span className="t-footnote bili-secondary">{formatStatCount(sr.likeCount)} 赞</span>
                  </div>
                  <p className="t-body bili-reply-msg">{sr.message}</p>
                </div>
              ))}
            </div>
            {subHasMore && (
              <FocusGroup id="bili-subreply-more" className="bili-center-actions">
                <TVButton variant="glass" autoFocus onSelect={() => void loadMoreSubReplies()}>
                  {subLoading ? "加载回复中…" : "加载更多楼中楼回复"}
                </TVButton>
              </FocusGroup>
            )}
          </div>
        )}
      </Sheet>
    </div>
  );
};
