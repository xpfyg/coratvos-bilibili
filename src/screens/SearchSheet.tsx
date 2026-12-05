import React, { useCallback, useEffect, useRef, useState } from "react";
import { FocusGroup, Poster, PosterGrid, Sheet, TVButton, TVTabs, TVTextField, type TVTabItem } from "@cora/sdk";
import { Search } from "lucide-react";
import { biliApi, imgUrl } from "../services/biliRpc";
import type { BiliMediaCard, BiliSearchOrder } from "../types";

interface SearchSheetProps {
  open: boolean;
  initialKeyword?: string;
  onClose: () => void;
  onSelectVideo: (card: BiliMediaCard) => void;
}

const ORDER_TABS: ReadonlyArray<TVTabItem<BiliSearchOrder>> = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
];

export const SearchSheet: React.FC<SearchSheetProps> = ({ open, initialKeyword = "", onClose, onSelectVideo }) => {
  const [keyword, setKeyword] = useState(initialKeyword);
  const [order, setOrder] = useState<BiliSearchOrder>("totalrank");
  const [results, setResults] = useState<BiliMediaCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchedQuery, setSearchedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const appliedInitialRef = useRef<string>("");
  const searchSeqRef = useRef<number>(0);
  const orderRef = useRef<BiliSearchOrder>(order);
  orderRef.current = order;

  const runSearch = useCallback(
    async (kw: string, ord: BiliSearchOrder, pg = 1, append = false) => {
      const clean = kw.trim();
      if (!clean) return;
      const seq = ++searchSeqRef.current;
      setLoading(true);
      try {
        const res = await biliApi.searchVideos(clean, pg, ord);
        if (seq !== searchSeqRef.current) return;
        const list = res.items || [];
        setSearchedQuery(clean);
        setPage(pg);
        setHasMore(pg < Number(res.numPages || 1) && list.length > 0);
        setResults((prev) => {
          if (!append) return list;
          const seen = new Set(prev.map((x) => x.id));
          return [...prev, ...list.filter((x) => !seen.has(x.id))];
        });
      } finally {
        if (seq === searchSeqRef.current) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    if (!open) {
      appliedInitialRef.current = "";
      searchSeqRef.current += 1;
      setLoading(false);
      return;
    }
    const cleanInitial = initialKeyword.trim();
    if (cleanInitial && cleanInitial !== appliedInitialRef.current) {
      appliedInitialRef.current = cleanInitial;
      setKeyword(cleanInitial);
      void runSearch(cleanInitial, orderRef.current, 1, false);
    }
  }, [open, initialKeyword, runSearch]);

  const handleOrderChange = (nextOrder: BiliSearchOrder) => {
    setOrder(nextOrder);
    if (keyword.trim()) {
      void runSearch(keyword, nextOrder, 1, false);
    }
  };

  return (
    <Sheet
      id="bili-search"
      open={open}
      onClose={onClose}
      title="搜索哔哩哔哩"
      subtitle="选中输入框后可用手机遥控器直接输入，或使用外接键盘搜索"
      size="tall"
    >
      <div className="bili-search-bar-row">
        <TVTextField
          id="bili-search-input"
          value={keyword}
          onChange={setKeyword}
          onSubmit={(val) => void runSearch(val, order, 1, false)}
          placeholder="搜索视频标题、BV 号或 UP 主…"
          icon={<Search />}
          wide
          autoFocus
          aiLabel="搜索 B 站视频"
        />
        <TVButton variant="solid" onSelect={() => void runSearch(keyword, order, 1, false)}>
          搜索
        </TVButton>
      </div>

      <div className="bili-search-orders">
        <TVTabs id="bili-search-order" items={ORDER_TABS} value={order} onChange={handleOrderChange} variant="pill" />
      </div>

      {loading && results.length === 0 ? (
        <div className="bili-empty-state t-body">正在检索全站视频…</div>
      ) : results.length > 0 ? (
        <>
          <PosterGrid id="bili-search-grid" columns={4}>
            {results.map((item) => (
              <Poster
                key={item.id}
                aspect="landscape"
                image={imgUrl(item.cover)}
                title={item.title}
                subtitle={[item.author, item.stat, item.duration].filter(Boolean).join(" · ")}
                badge={item.duration || item.topBadge}
                onSelect={() => {
                  onClose();
                  onSelectVideo(item);
                }}
              />
            ))}
          </PosterGrid>
          {hasMore && (
            <FocusGroup id="bili-search-more" className="bili-center-actions">
              <TVButton variant="glass" onSelect={() => void runSearch(searchedQuery, order, page + 1, true)}>
                {loading ? "加载中…" : "加载更多搜索结果"}
              </TVButton>
            </FocusGroup>
          )}
        </>
      ) : searchedQuery ? (
        <div className="bili-empty-state t-body">未找到与 “{searchedQuery}” 相关的视频</div>
      ) : (
        <div className="bili-empty-state t-caption bili-secondary">
          试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称
        </div>
      )}
    </Sheet>
  );
};
