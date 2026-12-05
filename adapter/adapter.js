/* ==========================================================================
   Bilibili CoraOS Streaming Adapter (Built on CoraAdapterKit)
   ========================================================================== */
(function () {
  if (window.__MACTV_BILI_V2__) return;
  window.__MACTV_BILI_V2__ = true;

  const Core = window.CoraCore || window.MacTVCore;
  const Kit = window.CoraAdapterKit || window.MacTVAdapterKit;
  if (!Core || !Kit) return;

  let danmakuEnabled = true;
  let danmakuHalfScreen = false;
  let cinemaObserver = null;

  function isPlayPath(loc) {
    const p = loc.pathname || "";
    return p.startsWith("/video/") || p.startsWith("/bangumi/play/") || p.startsWith("/festival/");
  }

  // Apply isolation classes immediately
  document.documentElement.classList.add("cora-tv-isolated");
  if (isPlayPath(location)) {
    document.documentElement.classList.add("cora-tv-cinema");
    document.documentElement.classList.remove("cora-tv-browse", "cora-tv-booting");
  } else {
    document.documentElement.classList.add("cora-tv-browse");
    document.documentElement.classList.remove("cora-tv-cinema", "cora-tv-booting");
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeHTTPS(url) {
    if (!url) return "";
    let u = url.trim();
    if (u.startsWith("//")) u = "https:" + u;
    else if (u.startsWith("http://")) u = u.replace("http://", "https://");
    return u;
  }

  function cardCover(url, aspect = "16:9") {
    const clean = normalizeHTTPS(url).replace(/@.*$/, "");
    if (!clean || !clean.includes("hdslb.com")) return clean;
    return aspect === "2:3" ? `${clean}@440w_660h_1c.webp` : `${clean}@672w_378h_1c.webp`;
  }

  function heroBackdrop(url) {
    return normalizeHTTPS(url).replace(/@.*$/, "");
  }

  function formatCount(n) {
    const num = Number(n);
    if (!isFinite(num) || num <= 0) return "";
    if (num >= 100000000) return (num / 100000000).toFixed(1) + "亿";
    if (num >= 10000) return (num / 10000).toFixed(1) + "万";
    return String(num);
  }

  function formatDuration(val) {
    if (!val) return "";
    if (typeof val === "string" && val.includes(":")) {
      const parts = val.split(":").map((p) => p.padStart(2, "0"));
      return parts.join(":");
    }
    return Core.formatTime(Number(val) || 0);
  }

  async function fetchJSON(url) {
    const res = await fetch(url, { credentials: "include" });
    return res.json();
  }

  const sessionSeenBvids = new Set();

  function isValidArchiveItem(it) {
    if (!it || !it.bvid || !it.title) return false;
    if (it.goto && it.goto !== "av") return false;
    if (it.business_info) return false;
    return true;
  }

  function dedupCards(cards, usedSet, excludeSessionSeen = false) {
    const out = [];
    for (const c of cards) {
      if (!c) continue;
      const key = c.id || c.url || c.title;
      if (!key || usedSet.has(key)) continue;
      if (excludeSessionSeen && sessionSeenBvids.has(key)) continue;
      usedSet.add(key);
      out.push(c);
    }
    return out;
  }

  function mapArchiveToCard(it, eyebrowOverride = "") {
    const bvid = it.bvid || "";
    const url = it.uri?.startsWith("http") ? it.uri : `https://www.bilibili.com/video/${bvid}`;
    const views = formatCount(it.stat?.view);
    const dm = formatCount(it.stat?.danmaku);
    const rcmdReason = it.rcmd_reason?.content || eyebrowOverride || "";

    return {
      id: bvid,
      url,
      title: it.title || "",
      subtitle: it.owner?.name || "UP主",
      author: it.owner?.name || "UP主",
      stat: views ? `${views}播放` : "",
      duration: formatDuration(it.duration),
      topBadge: rcmdReason,
      eyebrow: rcmdReason || "哔哩哔哩 · 精选推荐",
      badges: ["高清", dm ? `${dm}弹幕` : ""].filter(Boolean),
      desc: it.desc || (views ? `${views}次观看 · UP主 ${it.owner?.name || ""}` : ""),
      cover: cardCover(it.pic, "16:9"),
      backdrop: heroBackdrop(it.pic)
    };
  }

  function mapPGCToPoster(it) {
    return {
      id: String(it.season_id || it.media_id || ""),
      url: it.url || `https://www.bilibili.com/bangumi/play/ss${it.season_id}`,
      title: it.title || "",
      subtitle: it.new_ep?.index_show || "",
      stat: it.rating ? `★ ${it.rating}` : (formatCount(it.stat?.view) ? `${formatCount(it.stat.view)}追番` : ""),
      topBadge: it.badge || (it.rating ? `${it.rating}分` : ""),
      duration: "",
      cardAspect: "2:3",
      cover: cardCover(it.cover || it.ss_horizontal_cover, "2:3"),
      backdrop: heroBackdrop(it.ss_horizontal_cover || it.cover)
    };
  }

  function scrapeFallbackDOM() {
    const cards = Array.from(document.querySelectorAll(".bili-video-card, .feed-card"));
    return cards
      .map((c) => {
        const a = c.querySelector("a[href*='/video/BV']");
        const img = c.querySelector("img");
        const tit = c.querySelector(".bili-video-card__info--tit, h3");
        const up = c.querySelector(".bili-video-card__info--author");
        if (!a || !tit) return null;
        const rawPic = img?.currentSrc || img?.src || "";
        return {
          url: a.href,
          title: tit.textContent.trim(),
          subtitle: up ? up.textContent.trim() : "哔哩哔哩",
          author: up ? up.textContent.trim() : "哔哩哔哩",
          cover: cardCover(rawPic),
          backdrop: heroBackdrop(rawPic),
          badges: ["推荐"]
        };
      })
      .filter(Boolean)
      .slice(0, 16);
  }

  // =========================================================================
  // Cinema Video Detail Page & UP Creator Space Controller
  // =========================================================================
  const RETURN_DETAIL_KEY = "cora_bili_return_detail";
  let biliRuntime = null;
  let overlayOpen = false;
  let commentModalOpen = false;
  let viewStack = [];
  let currentView = null;
  let lastBrowseFocus = null;
  let lastCommentCardEl = null;
  const detailRowColMemory = new Map();

  async function invokeBiliRpc(operation, params = {}) {
    if (!window.coraChannelHost?.invoke) {
      return { ok: false, error: "当前宿主未启用 RPC 通道" };
    }
    return window.coraChannelHost.invoke("app.rpc", {
      appId: "bilibili",
      operation,
      params
    });
  }

  function formatPubDate(ts) {
    const sec = Number(ts || 0);
    if (!sec) return "";
    const d = new Date(sec * 1000);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function ensureDetailOverlayEl() {
    let el = document.getElementById("bili-detail-overlay");
    if (!el && document.body) {
      el = document.createElement("div");
      el.id = "bili-detail-overlay";
      el.className = "hidden";
      document.body.appendChild(el);
    }
    return el;
  }

  function ensureCommentModalEl() {
    let el = document.getElementById("bili-comment-modal");
    if (!el && document.body) {
      el = document.createElement("div");
      el.id = "bili-comment-modal";
      el.className = "hidden";
      document.body.appendChild(el);
    }
    return el;
  }

  function setDetailFocus(target, shouldScroll = true) {
    if (!target) return false;
    Core.setFocus(target, false);
    if (target.dataset.biliRow !== undefined && target.dataset.biliCol !== undefined) {
      detailRowColMemory.set(Number(target.dataset.biliRow), Number(target.dataset.biliCol));
    }
    if (!shouldScroll) return true;

    const track = target.closest(".bili-track");
    if (track) {
      const tr = track.getBoundingClientRect();
      const er = target.getBoundingClientRect();
      const leftTarget = track.scrollLeft + (er.left - tr.left) - tr.width * 0.16;
      track.scrollTo({ left: Math.max(0, leftTarget), behavior: "smooth" });
    }

    const scroller = document.getElementById("bili-detail-scroller");
    if (scroller) {
      const row = Number(target.dataset.biliRow ?? 0);
      if (row <= 2 && currentView?.mode === "video") {
        scroller.scrollTo({ top: 0, behavior: "smooth" });
      } else if (row <= 1 && currentView?.mode === "space") {
        scroller.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const sr = scroller.getBoundingClientRect();
        const er = target.getBoundingClientRect();
        const offTop = er.top - sr.top;
        if (offTop < 110 || offTop > sr.height - er.height - 90) {
          const topTarget = scroller.scrollTop + offTop - sr.height * 0.34;
          scroller.scrollTo({ top: Math.max(0, topTarget), behavior: "smooth" });
        }
      }
    }
    return true;
  }

  function focusDetailDefault(preferBtnId = null) {
    setTimeout(() => {
      if (!overlayOpen || commentModalOpen || biliRuntime?.loginModalOpen) return;
      const root = document.getElementById("bili-detail-overlay");
      if (!root) return;
      const target =
        (preferBtnId && document.getElementById(preferBtnId)) ||
        root.querySelector('[data-bili-default="true"]') ||
        root.querySelector("[data-bili-row][data-tv-focusable]");
      if (target) setDetailFocus(target, false);
    }, 45);
  }

  function spawnTripleParticles(btn) {
    if (!btn) return;
    btn.classList.remove("bursting");
    void btn.offsetWidth;
    btn.classList.add("bursting");
    const colors = ["#fb7299", "#00aeec", "#ffb800", "#ff85ad", "#ffffff"];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement("span");
      p.className = "bili-particle";
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
      const dist = 48 + Math.random() * 52;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      btn.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  }

  function closeCommentModal() {
    if (!commentModalOpen) return;
    commentModalOpen = false;
    const modal = document.getElementById("bili-comment-modal");
    if (modal) modal.classList.add("hidden");
    Core.setFocusScope("#bili-detail-overlay");
    if (lastCommentCardEl && document.body.contains(lastCommentCardEl)) {
      setTimeout(() => setDetailFocus(lastCommentCardEl, false), 25);
    } else {
      focusDetailDefault();
    }
    lastCommentCardEl = null;
  }

  function openCommentModal(comment, cardEl, oid = 0) {
    if (!comment) return;
    lastCommentCardEl = cardEl || null;
    commentModalOpen = true;
    const modal = ensureCommentModalEl();
    modal.classList.remove("hidden");

    let subList = Array.isArray(comment.subReplies) ? [...comment.subReplies] : [];
    let subPage = 1;
    let subHasMore = Boolean(oid && comment.id && comment.subCount > 0);
    let subLoading = false;

    const renderSubItems = (items) =>
      items
        .map(
          (sr) => `
          <div class="bili-cmt-subitem">
            <strong>${escapeHTML(sr.user)}：</strong>${escapeHTML(sr.message)}${sr.likeCount ? `<span style="opacity:0.55;margin-left:10px;">👍 ${escapeHTML(formatCount(sr.likeCount) || String(sr.likeCount))}</span>` : ""}
          </div>
        `
        )
        .join("");

    modal.innerHTML = `
      <div class="bili-cmt-sheet" id="bili-cmt-sheet" role="dialog" aria-modal="true" aria-label="评论详情">
        <div class="bili-cmt-head">
          <div class="bili-cmt-user">
            ${comment.avatar ? `<img class="bili-cmt-avatar" src="${escapeHTML(comment.avatar)}" referrerpolicy="no-referrer" alt="" />` : ""}
            <span class="bili-cmt-name">${escapeHTML(comment.user)}</span>
            ${comment.level ? `<span class="bili-cmt-lv">LV${comment.level}</span>` : ""}
            ${comment.isTop ? `<span class="bili-cmt-badge">置顶</span>` : ""}
            ${comment.upLiked ? `<span class="bili-cmt-badge">UP主觉得很赞</span>` : ""}
          </div>
          <button class="bili-pill-btn atv-focus-custom"
                  type="button"
                  id="bili-cmt-close-btn"
                  data-tv-focusable="true"
                  data-tv-default="true">
            <span>关闭</span>
          </button>
        </div>
        <div class="bili-cmt-sheet-body">${escapeHTML(comment.message)}</div>
        <div class="bili-cmt-foot">
          <span>👍 ${escapeHTML(formatCount(comment.likeCount) || String(comment.likeCount || 0))} 赞${comment.location ? ` · ${escapeHTML(comment.location)}` : ""}</span>
          <span>${comment.subCount ? `共 ${comment.subCount} 条回复` : ""}</span>
        </div>
        <div class="bili-cmt-sublist ${subList.length || subHasMore ? "" : "hidden"}" id="bili-cmt-sublist">
          ${renderSubItems(subList)}
        </div>
        <div class="bili-cmt-sentinel" id="bili-cmt-sub-status">
          ${subHasMore ? "滚动加载更多楼中楼回复…" : ""}
        </div>
      </div>
    `;

    const loadSubReplies = async () => {
      if (!commentModalOpen || subLoading || !subHasMore || !oid || !comment.id) return;
      subLoading = true;
      const statusEl = document.getElementById("bili-cmt-sub-status");
      if (statusEl) statusEl.textContent = "正在加载楼中楼回复…";
      const res = await invokeBiliRpc("commentReplies", { oid, rpid: comment.id, page: subPage });
      subLoading = false;
      if (!commentModalOpen) return;
      if (res?.ok && Array.isArray(res.replies)) {
        if (subPage === 1 && res.replies.length > 0) {
          subList = res.replies;
        } else {
          subList = [...subList, ...res.replies];
        }
        subPage += 1;
        subHasMore = Boolean(res.hasMore);
        const listEl = document.getElementById("bili-cmt-sublist");
        if (listEl) {
          listEl.classList.toggle("hidden", subList.length === 0);
          listEl.innerHTML = renderSubItems(subList);
        }
      } else {
        subHasMore = false;
      }
      if (statusEl) {
        statusEl.textContent = subHasMore ? "向下滚动加载更多回复…" : subList.length ? "已加载全部回复" : "";
      }
    };

    const sheet = document.getElementById("bili-cmt-sheet");
    sheet?.addEventListener(
      "scroll",
      () => {
        if (sheet.scrollHeight - sheet.scrollTop - sheet.clientHeight < 180) {
          void loadSubReplies();
        }
      },
      { passive: true }
    );

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCommentModal();
    });
    modal.querySelector("#bili-cmt-close-btn")?.addEventListener("click", closeCommentModal);
    Core.setFocusScope("#bili-comment-modal");
    setTimeout(() => {
      const btn = document.getElementById("bili-cmt-close-btn");
      if (btn) Core.setFocus(btn, false);
    }, 30);

    if (subHasMore) {
      void loadSubReplies();
    }
  }

  function closeDetailOverlay(restoreFocus = true) {
    closeCommentModal();
    overlayOpen = false;
    viewStack = [];
    currentView = null;
    detailRowColMemory.clear();
    const overlay = document.getElementById("bili-detail-overlay");
    if (overlay) overlay.classList.add("hidden");
    Core.setFocusScope("#mactv-atv-shell");
    if (restoreFocus && lastBrowseFocus && document.body.contains(lastBrowseFocus)) {
      const target = lastBrowseFocus;
      setTimeout(() => Core.setFocus(target, false), 35);
    }
    lastBrowseFocus = null;
  }

  function launchPlayFromDetail(playTarget) {
    if (!playTarget?.url) return;
    try {
      sessionStorage.setItem(
        RETURN_DETAIL_KEY,
        JSON.stringify({
          currentView: {
            mode: currentView?.mode,
            seed: currentView?.seed,
            mid: currentView?.mid,
            name: currentView?.name,
            order: currentView?.order
          },
          viewStack: viewStack.map((v) => ({
            mode: v.mode,
            seed: v.seed,
            mid: v.mid,
            name: v.name,
            order: v.order
          }))
        })
      );
    } catch (_) {}
    overlayOpen = false;
    const overlay = document.getElementById("bili-detail-overlay");
    if (overlay) overlay.classList.add("hidden");
    if (biliRuntime) {
      biliRuntime.playVideoDirect(playTarget);
    } else {
      location.replace(playTarget.url);
    }
  }

  function popDetailView() {
    if (commentModalOpen) {
      closeCommentModal();
      return true;
    }
    if (viewStack.length > 1) {
      viewStack.pop();
      currentView = viewStack[viewStack.length - 1];
      detailRowColMemory.clear();
      renderCurrentDetailView();
      return true;
    }
    closeDetailOverlay(true);
    return true;
  }

  function navigateDetailOverlay(dir) {
    const root = document.getElementById("bili-detail-overlay");
    if (!root) return false;
    const allNodes = Array.from(root.querySelectorAll("[data-tv-focusable][data-bili-row]"));
    if (!allNodes.length) return false;

    let cur = Core.getCurrentFocused();
    if (!cur || !root.contains(cur)) {
      cur = allNodes.find((n) => n.dataset.biliDefault === "true") || allNodes[0];
      return setDetailFocus(cur, true);
    }

    const curRow = Number(cur.dataset.biliRow);
    const curCol = Number(cur.dataset.biliCol || 0);

    if (dir === "left" || dir === "right") {
      const sameRow = allNodes
        .filter((n) => Number(n.dataset.biliRow) === curRow)
        .sort((a, b) => Number(a.dataset.biliCol) - Number(b.dataset.biliCol));
      const idx = sameRow.indexOf(cur);
      const nextIdx = dir === "right" ? idx + 1 : idx - 1;
      if (nextIdx >= 0 && nextIdx < sameRow.length) {
        return setDetailFocus(sameRow[nextIdx], true);
      }
      return true;
    }

    if (dir === "up" || dir === "down") {
      const rows = Array.from(new Set(allNodes.map((n) => Number(n.dataset.biliRow)))).sort((a, b) => a - b);
      const rPos = rows.indexOf(curRow);
      const targetRow = dir === "down" ? rows[rPos + 1] : rows[rPos - 1];

      // Prefetch more comments near bottom or when pressing Down at bottom row of comment grid
      if (dir === "down" && currentView?.mode === "video" && cur.closest("#bili-cmt-grid")) {
        if (targetRow === undefined) {
          if (currentView.commentHasMore) {
            void loadMoreComments(currentView, { advanceFocusFromEl: cur });
            return true;
          }
          return false;
        }
        if (rPos >= rows.length - 3 && currentView.commentHasMore) {
          void loadMoreComments(currentView);
        }
      }

      if (targetRow === undefined) return false;

      const candidates = allNodes
        .filter((n) => Number(n.dataset.biliRow) === targetRow)
        .sort((a, b) => Number(a.dataset.biliCol) - Number(b.dataset.biliCol));
      if (!candidates.length) return false;

      // Grid-to-grid vertical navigation preserves column directly
      const sameGrid =
        (cur.closest(".bili-space-grid") && candidates[0]?.closest(".bili-space-grid")) ||
        (cur.closest(".bili-cmt-grid") && candidates[0]?.closest(".bili-cmt-grid"));
      const desiredCol = sameGrid
        ? curCol
        : detailRowColMemory.has(targetRow)
          ? detailRowColMemory.get(targetRow)
          : candidates.find((c) => c.dataset.biliDefault === "true")
            ? Number(candidates.find((c) => c.dataset.biliDefault === "true").dataset.biliCol || 0)
            : 0;

      const picked = candidates.find((c) => Number(c.dataset.biliCol) === desiredCol) || candidates[Math.min(desiredCol, candidates.length - 1)];
      return setDetailFocus(picked, true);
    }

    return false;
  }

  function renderCurrentDetailView() {
    const overlay = ensureDetailOverlayEl();
    if (!overlay || !currentView) return;
    overlay.classList.remove("hidden");
    overlayOpen = true;
    Core.setFocusScope("#bili-detail-overlay");

    if (currentView.mode === "space") {
      renderUpSpaceHTML(overlay, currentView);
    } else {
      renderVideoDetailHTML(overlay, currentView);
    }
  }

  function buildCommentCardHTML(c, idx, startRow) {
    const row = startRow + Math.floor(idx / 2);
    const col = idx % 2;
    return `
      <button class="bili-cmt-card atv-focus-custom"
              type="button"
              data-tv-focusable="true"
              data-bili-row="${row}"
              data-bili-col="${col}"
              data-cmt-idx="${idx}">
        <div>
          <div class="bili-cmt-head">
            <div class="bili-cmt-user">
              ${c.avatar ? `<img class="bili-cmt-avatar" src="${escapeHTML(c.avatar)}" referrerpolicy="no-referrer" alt="" />` : ""}
              <span class="bili-cmt-name">${escapeHTML(c.user)}</span>
              ${c.level ? `<span class="bili-cmt-lv">LV${c.level}</span>` : ""}
            </div>
            <div class="bili-cmt-badges">
              ${c.isTop ? `<span class="bili-cmt-badge">置顶</span>` : ""}
              ${c.upLiked ? `<span class="bili-cmt-badge">UP赞</span>` : ""}
            </div>
          </div>
          <div class="bili-cmt-body">${escapeHTML(c.message)}</div>
        </div>
        <div class="bili-cmt-foot">
          <span>👍 ${escapeHTML(formatCount(c.likeCount) || String(c.likeCount || 0))}${c.location ? ` · ${escapeHTML(c.location)}` : ""}</span>
          <span>${c.subCount ? `${c.subCount} 条回复 · 展开` : "查看全文"}</span>
        </div>
      </button>
    `;
  }

  function renderCommentFooterHTML(view) {
    const data = view.data;
    const comments = data?.comments || [];
    const total = Number(data?.totalComments || 0);
    const startRow = view.cmtGridStartRow || 5;
    const footerRow = startRow + Math.max(1, Math.ceil(comments.length / 2)) + 1;

    if (view.commentLoadingMore) {
      return `<div class="bili-cmt-sentinel">正在加载更多评论…</div>`;
    }
    if (view.commentHasMore) {
      return `<div class="bili-cmt-sentinel">向下滚动或按方向下键继续加载更多评论（已显示 ${comments.length} 条）</div>`;
    }
    if (!data?.loggedIn && total > comments.length) {
      return `
        <div class="bili-cmt-sentinel">当前未登录仅展示精选热评，扫码登录即可滚动加载全部 ${formatCount(total) || total} 条评论</div>
        <button class="bili-pill-btn atv-focus-custom"
                type="button"
                id="bili-cmt-login-more-btn"
                data-tv-focusable="true"
                data-bili-row="${footerRow}"
                data-bili-col="0">
          <span class="atv-btn-ico">${Core.icon("qr")}</span>
          <span>扫码登录查看全部评论</span>
        </button>
      `;
    }
    if (comments.length > 0) {
      return `<div class="bili-cmt-sentinel">已显示全部评论（共 ${comments.length} 条）</div>`;
    }
    return "";
  }

  function bindCommentFooterEvents() {
    document.getElementById("bili-cmt-login-more-btn")?.addEventListener("click", () => {
      biliRuntime?.openLoginModal();
    });
  }

  async function switchCommentMode(view, mode) {
    const aid = Number(view?.data?.video?.aid || 0);
    if (!aid || view.commentLoadingMore) return;
    view.commentMode = mode;
    view.commentLoadingMore = true;

    const hotBtn = document.getElementById("bili-cmt-sort-hot");
    const newBtn = document.getElementById("bili-cmt-sort-new");
    hotBtn?.classList.toggle("is-active", mode === 3);
    newBtn?.classList.toggle("is-active", mode === 2);

    const grid = document.getElementById("bili-cmt-grid");
    const footer = document.getElementById("bili-cmt-footer");
    if (footer) footer.innerHTML = `<div class="bili-cmt-sentinel">正在切换评论排序…</div>`;

    const res = await invokeBiliRpc("videoComments", { oid: aid, mode, page: 1 });
    view.commentLoadingMore = false;
    if (currentView !== view) return;

    if (res?.ok) {
      const nextComments = Array.isArray(res.comments) ? res.comments : [];
      view.data.comments = nextComments;
      view.data.totalComments = res.totalCount || view.data.totalComments;
      view.seenCommentIds = new Set(nextComments.map((c) => c.id).filter(Boolean));
      view.commentHasMore = Boolean(res.hasMore);
      view.commentNextOffset = res.nextOffset || "";
      view.commentNextPage = res.nextPage || 2;
      view.commentSessionId = res.sessionId || "";

      if (grid) {
        grid.className = "bili-cmt-grid";
        grid.removeAttribute("style");
        const startRow = view.cmtGridStartRow || 5;
        grid.innerHTML = nextComments.map((c, idx) => buildCommentCardHTML(c, idx, startRow)).join("");
        grid.querySelectorAll("[data-cmt-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const cmt = view.data.comments[Number(btn.dataset.cmtIdx)];
            if (cmt) openCommentModal(cmt, btn, aid);
          });
        });
      }
    }
    if (footer) {
      footer.innerHTML = renderCommentFooterHTML(view);
      bindCommentFooterEvents();
    }
  }

  async function loadMoreComments(view, { advanceFocusFromEl } = {}) {
    const aid = Number(view?.data?.video?.aid || 0);
    if (!aid || !view || view.commentLoadingMore || !view.commentHasMore) return;
    view.commentLoadingMore = true;

    const footer = document.getElementById("bili-cmt-footer");
    if (footer) footer.innerHTML = renderCommentFooterHTML(view);

    const res = await invokeBiliRpc("videoComments", {
      oid: aid,
      mode: view.commentMode || 3,
      page: view.commentNextPage || 2,
      nextOffset: view.commentNextOffset || "",
      sessionId: view.commentSessionId || ""
    });

    view.commentLoadingMore = false;
    if (currentView !== view) return;

    const grid = document.getElementById("bili-cmt-grid");
    const firstNewCol = Number(advanceFocusFromEl?.dataset?.biliCol || 0);
    let newlyAddedFirstCard = null;

    if (res?.ok && Array.isArray(res.comments)) {
      if (!view.seenCommentIds) {
        view.seenCommentIds = new Set((view.data.comments || []).map((c) => c.id).filter(Boolean));
      }
      const startRow = view.cmtGridStartRow || 5;
      const incoming = [];
      for (const c of res.comments) {
        if (c.id && view.seenCommentIds.has(c.id)) continue;
        if (c.id) view.seenCommentIds.add(c.id);
        incoming.push(c);
      }

      if (grid && incoming.length > 0) {
        const baseIdx = view.data.comments.length;
        const frag = document.createDocumentFragment();
        const tmp = document.createElement("div");
        incoming.forEach((c, offset) => {
          const absIdx = baseIdx + offset;
          view.data.comments.push(c);
          tmp.innerHTML = buildCommentCardHTML(c, absIdx, startRow).trim();
          const cardEl = tmp.firstElementChild;
          if (cardEl) {
            cardEl.addEventListener("click", () => openCommentModal(c, cardEl, aid));
            if (!newlyAddedFirstCard && Number(cardEl.dataset.biliCol) === firstNewCol) {
              newlyAddedFirstCard = cardEl;
            }
            frag.appendChild(cardEl);
          }
        });
        grid.appendChild(frag);
      }

      view.commentHasMore = Boolean(res.hasMore) && incoming.length > 0;
      view.commentNextOffset = res.nextOffset || "";
      view.commentNextPage = res.nextPage || (view.commentNextPage || 2) + 1;
      view.commentSessionId = res.sessionId || view.commentSessionId || "";
    } else {
      view.commentHasMore = false;
    }

    if (footer) {
      footer.innerHTML = renderCommentFooterHTML(view);
      bindCommentFooterEvents();
    }

    if (advanceFocusFromEl && newlyAddedFirstCard && document.body.contains(newlyAddedFirstCard)) {
      setDetailFocus(newlyAddedFirstCard, true);
    }
  }

  function renderVideoDetailHTML(overlay, view) {
    const prevScroller = document.getElementById("bili-detail-scroller");
    const prevScrollTop = prevScroller && view._sameViewRendered ? prevScroller.scrollTop : 0;
    view._sameViewRendered = true;

    const data = view.data;
    const seed = view.seed || {};
    const v = data?.video || {};
    const owner = data?.owner || null;
    const rel = data?.relation || {};
    const episodes = data?.episodes || [];
    const comments = data?.comments || [];
    const related = data?.related || [];

    const title = v.title || seed.title || "正在加载视频详情…";
    const cover = v.cover || seed.backdrop || seed.cover || "";
    const backdrop = v.backdrop || cover;
    const stat = v.stat || {};
    const isUgc = !data || data.kind !== "pgc";
    const isTripleDone = Boolean(rel.liked && rel.coinCount > 0 && rel.favorited);

    const tags = Array.isArray(v.tags) ? v.tags : [];
    const statItems = [
      stat.view ? `▶ ${formatCount(stat.view)} 播放` : "",
      stat.danmaku ? `💬 ${formatCount(stat.danmaku)} 弹幕` : "",
      stat.like ? `👍 ${formatCount(stat.like)} 点赞` : "",
      stat.coin ? `🪙 ${formatCount(stat.coin)} 投币` : "",
      stat.favorite ? `⭐ ${formatCount(stat.favorite)} 收藏` : "",
      v.duration ? `🕒 ${escapeHTML(v.duration)}` : "",
      v.pubdate ? `📅 ${formatPubDate(v.pubdate)}` : ""
    ].filter(Boolean);

    let nextRow = 3;
    const epRow = episodes.length > 0 ? nextRow++ : -1;
    const relRow = related.length > 0 ? nextRow++ : -1;
    const cmtSortRow = nextRow++;
    const cmtGridStartRow = nextRow;
    view.cmtGridStartRow = cmtGridStartRow;
    const cmtMode = view.commentMode || 3;

    const ownerHTML = owner
      ? `
        <div class="bili-up-bar">
          <button class="bili-up-card-btn atv-focus-custom"
                  type="button"
                  id="bili-up-enter-btn"
                  aria-label="进入 ${escapeHTML(owner.name)} 的个人主页"
                  data-tv-focusable="true"
                  data-bili-row="1"
                  data-bili-col="0">
            ${owner.avatar ? `<img class="bili-up-avatar" src="${escapeHTML(owner.avatar)}" referrerpolicy="no-referrer" alt="" />` : ""}
            <div class="bili-up-meta">
              <span class="bili-up-name-row">
                <span>${escapeHTML(owner.name)}</span>
                ${owner.level ? `<span class="bili-cmt-lv">LV${owner.level}</span>` : ""}
                <span class="bili-kicker-pill neutral" style="padding:2px 8px;font-size:15px;">进主页 →</span>
              </span>
              <span class="bili-up-sub">
                ${owner.fans ? `${formatCount(owner.fans)} 粉丝` : "创作者"}${owner.archiveCount ? ` · ${owner.archiveCount} 投稿` : ""}${owner.officialTitle ? ` · ${escapeHTML(owner.officialTitle)}` : ""}
              </span>
            </div>
          </button>
          ${
            owner.mid
              ? `<button class="bili-follow-btn atv-focus-custom ${rel.following ? "is-following" : ""}"
                         type="button"
                         id="bili-follow-btn"
                         data-tv-focusable="true"
                         data-bili-row="1"
                         data-bili-col="1">
                   <span>${rel.following ? "✓ 已关注" : "+ 关注 UP 主"}</span>
                 </button>`
              : ""
          }
        </div>
      `
      : view.loading
        ? `<div class="bili-skeleton-bar" style="width:45%;height:56px;border-radius:999px;"></div>`
        : "";

    const ctaHTML = `
      <div class="bili-cta-dock">
        <button class="bili-cta primary atv-focus-custom"
                type="button"
                id="bili-btn-play"
                data-tv-focusable="true"
                data-bili-default="true"
                data-bili-row="2"
                data-bili-col="0">
          <span class="atv-btn-ico">${Core.icon("play")}</span>
          <span>立即播放</span>
        </button>
        ${
          isUgc && v.bvid
            ? `
          <button class="bili-cta triple atv-focus-custom ${isTripleDone ? "is-active" : ""}"
                  type="button"
                  id="bili-btn-triple"
                  data-tv-focusable="true"
                  data-bili-row="2"
                  data-bili-col="1">
            <span class="atv-btn-ico">${Core.icon("flame")}</span>
            <span>${isTripleDone ? "⚡ 已三连" : "⚡ 一键三连"}</span>
          </button>
          <button class="bili-cta atv-focus-custom ${rel.liked ? "is-active-pink" : ""}"
                  type="button"
                  id="bili-btn-like"
                  data-tv-focusable="true"
                  data-bili-row="2"
                  data-bili-col="2">
            <span class="atv-btn-ico">${Core.icon("thumbsUp")}</span>
            <span>${rel.liked ? "已赞" : "点赞"}</span>
          </button>
          <button class="bili-cta atv-focus-custom ${rel.coinCount > 0 ? "is-active-gold" : ""}"
                  type="button"
                  id="bili-btn-coin"
                  data-tv-focusable="true"
                  data-bili-row="2"
                  data-bili-col="3">
            <span>🪙 ${rel.coinCount > 0 ? `已投${rel.coinCount}币` : "投币"}</span>
          </button>
          <button class="bili-cta atv-focus-custom ${rel.favorited ? "is-active-amber" : ""}"
                  type="button"
                  id="bili-btn-fav"
                  data-tv-focusable="true"
                  data-bili-row="2"
                  data-bili-col="4">
            <span>⭐ ${rel.favorited ? "已收藏" : "收藏"}</span>
          </button>`
            : ""
        }
      </div>
    `;

    const episodesHTML =
      episodes.length > 0
        ? `
          <section class="bili-section">
            <div class="bili-section-head">
              <h2 class="bili-section-title">选集 / 合集</h2>
              <span class="bili-section-sub">共 ${episodes.length} P</span>
            </div>
            <div class="bili-track">
              ${episodes
                .map(
                  (ep, idx) => `
                  <button class="bili-ep-card atv-focus-custom"
                          type="button"
                          data-tv-focusable="true"
                          data-bili-row="${epRow}"
                          data-bili-col="${idx}"
                          data-ep-idx="${idx}">
                    <small>${escapeHTML(ep.badge || `P${idx + 1}`)}</small>
                    <strong>${escapeHTML(ep.title || `第 ${idx + 1} 集`)}</strong>
                  </button>
                `
                )
                .join("")}
            </div>
          </section>
        `
        : "";

    const commentsTrackHTML = view.loading
      ? `<div class="bili-cmt-grid"><div class="bili-cmt-card"><div class="bili-skeleton-bar" style="width:60%"></div><div class="bili-skeleton-bar" style="width:92%;height:48px"></div></div><div class="bili-cmt-card"><div class="bili-skeleton-bar" style="width:55%"></div><div class="bili-skeleton-bar" style="width:88%;height:48px"></div></div></div>`
      : comments.length > 0
        ? `
          <div class="bili-cmt-grid" id="bili-cmt-grid">
            ${comments.map((c, idx) => buildCommentCardHTML(c, idx, cmtGridStartRow)).join("")}
          </div>
          <div class="bili-cmt-footer" id="bili-cmt-footer">
            ${renderCommentFooterHTML(view)}
          </div>
        `
        : `<div id="bili-cmt-grid" style="padding:10px var(--safe-x);opacity:0.5;font-size:calc(22 * var(--u));">暂无精选评论</div><div class="bili-cmt-footer" id="bili-cmt-footer"></div>`;

    const relatedHTML =
      related.length > 0
        ? `
          <section class="bili-section">
            <div class="bili-section-head">
              <h2 class="bili-section-title">相关推荐视频</h2>
              <span class="bili-section-sub">点击即可继续探索详情</span>
            </div>
            <div class="bili-track">
              ${related
                .map(
                  (r, idx) => `
                  <button class="bili-vcard atv-focus-custom"
                          type="button"
                          data-tv-focusable="true"
                          data-bili-row="${relRow}"
                          data-bili-col="${idx}"
                          data-rel-idx="${idx}">
                    <div class="bili-vcard-art">
                      <img src="${escapeHTML(r.cover)}" loading="lazy" referrerpolicy="no-referrer" alt="" />
                      ${r.duration ? `<span class="bili-vcard-dur">${escapeHTML(r.duration)}</span>` : ""}
                    </div>
                    <div class="bili-vcard-title">${escapeHTML(r.title)}</div>
                    <div class="bili-vcard-sub">${escapeHTML(r.author)}${r.view ? ` · ${formatCount(r.view)}播放` : ""}</div>
                  </button>
                `
                )
                .join("")}
            </div>
          </section>
        `
        : "";

    overlay.innerHTML = `
      <div class="bili-det-backdrop">
        ${backdrop ? `<img src="${escapeHTML(backdrop)}" referrerpolicy="no-referrer" alt="" />` : ""}
        <div class="bili-det-scrim"></div>
      </div>

      <div class="bili-det-scroller" id="bili-detail-scroller">
        <div class="bili-det-topbar">
          <div class="bili-det-topbar-left">
            <button class="bili-pill-btn atv-focus-custom"
                    type="button"
                    id="bili-det-back-btn"
                    data-tv-focusable="true"
                    data-bili-row="0"
                    data-bili-col="0">
              <span class="atv-btn-ico">${Core.icon("back")}</span>
              <span>${viewStack.length > 1 ? "返回上一页" : "返回首页"}</span>
            </button>
            <span class="bili-crumb">哔哩哔哩 · 影院详情${v.bvid ? ` · ${escapeHTML(v.bvid)}` : ""}</span>
          </div>
          ${v.onlineTotal ? `<span class="bili-kicker-pill blue">● ${escapeHTML(v.onlineTotal)} 人正在观看</span>` : ""}
        </div>

        <section class="bili-hero-grid">
          <div class="bili-hero-left">
            <div class="bili-kicker-row">
              ${v.tname ? `<span class="bili-kicker-pill">${escapeHTML(v.tname)}</span>` : `<span class="bili-kicker-pill">哔哩哔哩精选</span>`}
              ${v.rating ? `<span class="bili-kicker-pill blue">★ ${escapeHTML(v.rating)}</span>` : ""}
              ${data?.loggedIn === false ? `<span class="bili-kicker-pill neutral">未登录 · 点赞/关注时可快捷扫码</span>` : ""}
            </div>

            <h1 class="bili-det-title">${escapeHTML(title)}</h1>

            ${statItems.length ? `<div class="bili-stat-strip">${statItems.map((s) => `<span class="bili-stat-item">${s}</span>`).join("")}</div>` : ""}

            ${
              v.desc
                ? `<p class="bili-det-desc">${escapeHTML(v.desc)}</p>`
                : view.loading
                  ? `<div class="bili-skeleton-bar" style="width:76%"></div>`
                  : ""
            }

            ${tags.length ? `<div class="bili-tags-row">${tags.map((t) => `<span class="bili-tag-chip"># ${escapeHTML(t)}</span>`).join("")}</div>` : ""}

            ${ownerHTML}
            ${ctaHTML}
          </div>

          <div class="bili-hero-artwork-wrap">
            ${cover ? `<img src="${escapeHTML(cover)}" referrerpolicy="no-referrer" alt="" />` : ""}
            <div class="bili-artwork-gloss"></div>
            <div class="bili-artwork-badges">
              <span class="bili-art-pill">Apple TV+ 大屏影院</span>
              ${v.duration ? `<span class="bili-art-pill">${escapeHTML(v.duration)}</span>` : ""}
            </div>
          </div>
        </section>

        ${episodesHTML}

        ${relatedHTML}

        <section class="bili-section">
          <div class="bili-cmt-toolbar">
            <div>
              <h2 class="bili-section-title" style="display:inline-block;margin-right:16px;">评论区</h2>
              <span class="bili-section-sub">${data?.totalComments ? `共 ${formatCount(data.totalComments) || data.totalComments} 条 · 向下滚动自动加载更多` : ""}</span>
            </div>
            <div class="bili-cmt-sort-group">
              <button class="bili-cmt-sort-btn atv-focus-custom ${cmtMode === 3 ? "is-active" : ""}"
                      type="button"
                      id="bili-cmt-sort-hot"
                      data-tv-focusable="true"
                      data-bili-row="${cmtSortRow}"
                      data-bili-col="0">热门评论</button>
              <button class="bili-cmt-sort-btn atv-focus-custom ${cmtMode === 2 ? "is-active" : ""}"
                      type="button"
                      id="bili-cmt-sort-new"
                      data-tv-focusable="true"
                      data-bili-row="${cmtSortRow}"
                      data-bili-col="1">最新评论</button>
            </div>
          </div>
          ${commentsTrackHTML}
        </section>
      </div>
    `;

    // Bind Interactions
    document.getElementById("bili-det-back-btn")?.addEventListener("click", () => popDetailView());
    document.getElementById("bili-up-enter-btn")?.addEventListener("click", () => {
      if (owner?.mid) {
        openUpSpace({ mid: owner.mid, name: owner.name, seedOwner: owner });
      }
    });

    document.getElementById("bili-follow-btn")?.addEventListener("click", async () => {
      if (!owner?.mid) return;
      const targetFollow = !rel.following;
      const res = await invokeBiliRpc("followUser", { mid: owner.mid, follow: targetFollow });
      if (!res?.ok && res?.needLogin) {
        Core.showOSD("qr", "请先扫码登录哔哩哔哩");
        biliRuntime?.openLoginModal();
        return;
      }
      if (res?.ok) {
        rel.following = targetFollow;
        owner.following = targetFollow;
        owner.fans = Math.max(0, Number(owner.fans || 0) + (targetFollow ? 1 : -1));
        Core.showOSD(targetFollow ? "check" : "user", targetFollow ? `已关注 ${owner.name}` : `已取消关注 ${owner.name}`);
        renderCurrentDetailView();
        focusDetailDefault("bili-follow-btn");
      } else {
        Core.showOSD("close", res?.message || res?.error || "关注操作失败");
      }
    });

    document.getElementById("bili-btn-play")?.addEventListener("click", () => {
      launchPlayFromDetail({
        id: v.bvid || seed.id || "",
        url: v.url || seed.url,
        title,
        subtitle: owner?.name || seed.author || "",
        backdrop
      });
    });

    document.getElementById("bili-btn-triple")?.addEventListener("click", async () => {
      if (!v.bvid) return;
      const btn = document.getElementById("bili-btn-triple");
      const res = await invokeBiliRpc("tripleVideo", { bvid: v.bvid });
      if (!res?.ok && res?.needLogin) {
        Core.showOSD("qr", "请先扫码登录以使用一键三连");
        biliRuntime?.openLoginModal();
        return;
      }
      if (res?.ok) {
        spawnTripleParticles(btn);
        if (!rel.liked) stat.like = Number(stat.like || 0) + 1;
        if (!rel.coinCount) stat.coin = Number(stat.coin || 0) + 2;
        if (!rel.favorited) stat.favorite = Number(stat.favorite || 0) + 1;
        rel.liked = true;
        rel.coinCount = Math.max(2, Number(rel.coinCount || 0));
        rel.favorited = true;
        Core.showOSD("flame", "⚡ 一键三连成功！", "点赞 + 投币 + 收藏已生效");
        setTimeout(() => {
          renderCurrentDetailView();
          focusDetailDefault("bili-btn-triple");
        }, 420);
      } else {
        Core.showOSD("close", res?.message || res?.error || "一键三连失败");
      }
    });

    document.getElementById("bili-btn-like")?.addEventListener("click", async () => {
      if (!v.bvid) return;
      const next = !rel.liked;
      const res = await invokeBiliRpc("likeVideo", { bvid: v.bvid, like: next });
      if (!res?.ok && res?.needLogin) {
        biliRuntime?.openLoginModal();
        return;
      }
      if (res?.ok) {
        rel.liked = next;
        stat.like = Math.max(0, Number(stat.like || 0) + (next ? 1 : -1));
        Core.showOSD("thumbsUp", next ? "已点赞支持 UP 主" : "已取消点赞");
        renderCurrentDetailView();
        focusDetailDefault("bili-btn-like");
      } else {
        Core.showOSD("close", res?.message || res?.error || "点赞失败");
      }
    });

    document.getElementById("bili-btn-coin")?.addEventListener("click", async () => {
      if (!v.bvid) return;
      if (rel.coinCount >= 2) {
        Core.showOSD("check", "已投满 2 枚硬币");
        return;
      }
      const res = await invokeBiliRpc("coinVideo", { bvid: v.bvid, multiply: 1 });
      if (!res?.ok && res?.needLogin) {
        biliRuntime?.openLoginModal();
        return;
      }
      if (res?.ok) {
        rel.coinCount = Math.min(2, Number(rel.coinCount || 0) + 1);
        stat.coin = Number(stat.coin || 0) + 1;
        Core.showOSD("sparkles", "投币成功 (+1)");
        renderCurrentDetailView();
        focusDetailDefault("bili-btn-coin");
      } else {
        Core.showOSD("close", res?.message || res?.error || "投币失败");
      }
    });

    document.getElementById("bili-btn-fav")?.addEventListener("click", async () => {
      if (!v.aid) return;
      const next = !rel.favorited;
      const res = await invokeBiliRpc("favVideo", { aid: v.aid, fav: next });
      if (!res?.ok && res?.needLogin) {
        biliRuntime?.openLoginModal();
        return;
      }
      if (res?.ok) {
        rel.favorited = next;
        stat.favorite = Math.max(0, Number(stat.favorite || 0) + (next ? 1 : -1));
        Core.showOSD("check", next ? "已加入默认收藏夹" : "已移出收藏夹");
        renderCurrentDetailView();
        focusDetailDefault("bili-btn-fav");
      } else {
        Core.showOSD("close", res?.message || res?.error || "收藏失败");
      }
    });

    overlay.querySelectorAll("[data-ep-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ep = episodes[Number(btn.dataset.epIdx)];
        if (ep) {
          launchPlayFromDetail({ id: ep.id, url: ep.url, title: `${title} · ${ep.title}`, subtitle: owner?.name || "", backdrop });
        }
      });
    });

    overlay.querySelectorAll("[data-cmt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cmt = view.data?.comments?.[Number(btn.dataset.cmtIdx)];
        if (cmt) openCommentModal(cmt, btn, v.aid);
      });
    });

    document.getElementById("bili-cmt-sort-hot")?.addEventListener("click", () => {
      if ((view.commentMode || 3) !== 3) void switchCommentMode(view, 3);
    });
    document.getElementById("bili-cmt-sort-new")?.addEventListener("click", () => {
      if ((view.commentMode || 3) !== 2) void switchCommentMode(view, 2);
    });

    bindCommentFooterEvents();

    const scroller = document.getElementById("bili-detail-scroller");
    if (scroller) {
      if (prevScrollTop > 0) scroller.scrollTop = prevScrollTop;
      scroller.addEventListener(
        "scroll",
        () => {
          if (currentView !== view || !view.commentHasMore || view.commentLoadingMore) return;
          if (scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 420) {
            void loadMoreComments(view);
          }
        },
        { passive: true }
      );
    }

    overlay.querySelectorAll("[data-rel-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = related[Number(btn.dataset.relIdx)];
        if (r) openVideoDetail(r, { push: true });
      });
    });

    if (!view.focusInitialized) {
      view.focusInitialized = true;
      focusDetailDefault("bili-btn-play");
    }
  }

  function renderUpSpaceHTML(overlay, view) {
    const profile = view.profile || view.seedOwner || {};
    const videos = view.videos || [];
    const order = view.order || "pubdate";
    const cols = 4;
    const moreRow = Math.ceil(videos.length / cols) + 2;

    const gridHTML = view.loading
      ? `<div class="bili-space-grid">${Array.from({ length: 8 }).map(() => `<div class="bili-vcard"><div class="bili-vcard-art"><div class="bili-skeleton-bar" style="width:100%;height:100%"></div></div><div class="bili-skeleton-bar" style="width:82%"></div></div>`).join("")}</div>`
      : videos.length > 0
        ? `
          <div class="bili-space-grid">
            ${videos
              .map((it, i) => {
                const r = Math.floor(i / cols) + 2;
                const c = i % cols;
                return `
                  <button class="bili-vcard atv-focus-custom"
                          type="button"
                          data-tv-focusable="true"
                          ${i === 0 ? 'data-bili-default="true"' : ""}
                          data-bili-row="${r}"
                          data-bili-col="${c}"
                          data-space-idx="${i}">
                    <div class="bili-vcard-art">
                      <img src="${escapeHTML(it.cover)}" loading="lazy" referrerpolicy="no-referrer" alt="" />
                      ${it.duration ? `<span class="bili-vcard-dur">${escapeHTML(it.duration)}</span>` : ""}
                    </div>
                    <div class="bili-vcard-title">${escapeHTML(it.title)}</div>
                    <div class="bili-vcard-sub">${it.view ? `${formatCount(it.view)}播放` : "视频"}${it.pubdate ? ` · ${formatPubDate(it.pubdate)}` : ""}</div>
                  </button>
                `;
              })
              .join("")}
          </div>
        `
        : `<div style="padding:28px var(--safe-x);opacity:0.6;font-size:calc(24 * var(--u));">暂无可展示的投稿视频</div>`;

    overlay.innerHTML = `
      <div class="bili-det-backdrop">
        ${profile.banner || profile.avatar ? `<img src="${escapeHTML(profile.banner || profile.avatar)}" referrerpolicy="no-referrer" alt="" />` : ""}
        <div class="bili-det-scrim"></div>
      </div>

      <div class="bili-det-scroller" id="bili-detail-scroller">
        <div class="bili-det-topbar">
          <div class="bili-det-topbar-left">
            <button class="bili-pill-btn atv-focus-custom"
                    type="button"
                    id="bili-space-back-btn"
                    data-tv-focusable="true"
                    data-bili-row="0"
                    data-bili-col="0">
              <span class="atv-btn-ico">${Core.icon("back")}</span>
              <span>${viewStack.length > 1 ? "返回视频详情" : "返回首页"}</span>
            </button>
            <span class="bili-crumb">UP 主创作者主页 · UID ${escapeHTML(String(view.mid || ""))}</span>
          </div>
        </div>

        <section class="bili-space-banner-card">
          ${profile.banner ? `<img class="bili-space-banner-bg" src="${escapeHTML(profile.banner)}" referrerpolicy="no-referrer" alt="" />` : ""}
          <div class="bili-space-banner-scrim"></div>
          <div class="bili-space-banner-inner">
            <div class="bili-space-profile">
              ${profile.avatar ? `<img class="bili-space-avatar" src="${escapeHTML(profile.avatar)}" referrerpolicy="no-referrer" alt="" />` : ""}
              <div>
                <h1 class="bili-space-name">
                  <span>${escapeHTML(profile.name || view.name || "UP主")}</span>
                  ${profile.level ? `<span class="bili-cmt-lv">LV${profile.level}</span>` : ""}
                  ${profile.officialTitle ? `<span class="bili-kicker-pill blue">${escapeHTML(profile.officialTitle)}</span>` : ""}
                </h1>
                <p class="bili-space-sign">${escapeHTML(profile.sign || "正在加载 UP 主简介…")}</p>
                <div class="bili-space-stats">
                  <span><b>${formatCount(profile.fans) || String(profile.fans || 0)}</b> 粉丝</span>
                  <span><b>${formatCount(profile.likeNum) || String(profile.likeNum || 0)}</b> 获赞</span>
                  <span><b>${profile.archiveCount || videos.length || 0}</b> 投稿</span>
                </div>
              </div>
            </div>

            <div class="bili-space-controls">
              <button class="bili-follow-btn atv-focus-custom ${profile.following ? "is-following" : ""}"
                      type="button"
                      id="bili-space-follow-btn"
                      data-tv-focusable="true"
                      data-bili-row="1"
                      data-bili-col="0">
                <span>${profile.following ? "✓ 已关注" : "+ 关注 UP 主"}</span>
              </button>
              <button class="bili-pill-btn atv-focus-custom"
                      type="button"
                      id="bili-sort-pubdate"
                      style="${order === "pubdate" ? "border-color:#fb7299;color:#ff9ebb;" : ""}"
                      data-tv-focusable="true"
                      data-bili-row="1"
                      data-bili-col="1">
                <span>最新发布</span>
              </button>
              <button class="bili-pill-btn atv-focus-custom"
                      type="button"
                      id="bili-sort-click"
                      style="${order === "click" ? "border-color:#fb7299;color:#ff9ebb;" : ""}"
                      data-tv-focusable="true"
                      data-bili-row="1"
                      data-bili-col="2">
                <span>最多播放</span>
              </button>
            </div>
          </div>
        </section>

        ${gridHTML}

        ${
          view.hasMore
            ? `<div class="bili-space-more-wrap">
                 <button class="bili-pill-btn atv-focus-custom"
                         type="button"
                         id="bili-space-more-btn"
                         data-tv-focusable="true"
                         data-bili-row="${moreRow}"
                         data-bili-col="0">
                   <span>加载更多投稿</span>
                 </button>
               </div>`
            : ""
        }
      </div>
    `;

    document.getElementById("bili-space-back-btn")?.addEventListener("click", () => popDetailView());
    document.getElementById("bili-space-follow-btn")?.addEventListener("click", async () => {
      const targetFollow = !profile.following;
      const res = await invokeBiliRpc("followUser", { mid: view.mid, follow: targetFollow });
      if (!res?.ok && res?.needLogin) {
        biliRuntime?.openLoginModal();
        return;
      }
      if (res?.ok) {
        profile.following = targetFollow;
        profile.fans = Math.max(0, Number(profile.fans || 0) + (targetFollow ? 1 : -1));
        // Also sync following state back to parent video detail in stack
        for (const st of viewStack) {
          if (st.mode === "video" && st.data?.owner?.mid === view.mid) {
            st.data.owner.following = targetFollow;
            st.data.relation.following = targetFollow;
          }
        }
        Core.showOSD(targetFollow ? "check" : "user", targetFollow ? `已关注 ${profile.name}` : `已取消关注 ${profile.name}`);
        renderCurrentDetailView();
        focusDetailDefault("bili-space-follow-btn");
      }
    });

    document.getElementById("bili-sort-pubdate")?.addEventListener("click", () => {
      if (view.order !== "pubdate") void fetchUpSpaceData(view, { order: "pubdate", page: 1, append: false });
    });
    document.getElementById("bili-sort-click")?.addEventListener("click", () => {
      if (view.order !== "click") void fetchUpSpaceData(view, { order: "click", page: 1, append: false });
    });
    document.getElementById("bili-space-more-btn")?.addEventListener("click", () => {
      void fetchUpSpaceData(view, { order: view.order || "pubdate", page: (view.page || 1) + 1, append: true });
    });

    overlay.querySelectorAll("[data-space-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vid = videos[Number(btn.dataset.spaceIdx)];
        if (vid) openVideoDetail(vid, { push: true });
      });
    });

    if (!view.focusInitialized && !view.loading) {
      view.focusInitialized = true;
      focusDetailDefault();
    }
  }

  async function fetchVideoDetailData(view) {
    const res = await invokeBiliRpc("videoDetail", { bvid: view.seed?.id, url: view.seed?.url });
    if (currentView !== view) return;
    view.loading = false;
    if (res?.ok) {
      view.data = res;
      view.commentMode = res.commentCursor?.mode || 3;
      view.commentHasMore = Boolean(res.commentCursor?.hasMore);
      view.commentNextOffset = res.commentCursor?.nextOffset || "";
      view.commentNextPage = res.commentCursor?.nextPage || 2;
      view.commentSessionId = res.commentCursor?.sessionId || "";
      view.commentLoadingMore = false;
      view.seenCommentIds = new Set((res.comments || []).map((c) => c.id).filter(Boolean));
      view.focusInitialized = false;
    } else {
      Core.showOSD("close", res?.error || "加载视频详情失败");
    }
    renderCurrentDetailView();
  }

  async function fetchUpSpaceData(view, opts = {}) {
    const order = opts.order || view.order || "pubdate";
    const page = opts.page || 1;
    view.order = order;
    view.page = page;
    if (!opts.append) {
      view.loading = true;
      view.focusInitialized = false;
      renderCurrentDetailView();
    }
    const res = await invokeBiliRpc("upSpace", { mid: view.mid, name: view.name, order, page });
    if (currentView !== view) return;
    view.loading = false;
    if (res?.ok) {
      view.profile = res.profile;
      view.videos = opts.append ? [...(view.videos || []), ...(res.videos || [])] : res.videos || [];
      view.hasMore = Boolean(res.hasMore);
    } else {
      Core.showOSD("close", res?.error || "加载 UP 主主页失败");
    }
    renderCurrentDetailView();
  }

  function openVideoDetail(seedItem, opts = {}) {
    if (!seedItem?.url) return false;
    if (!opts.push && !overlayOpen) {
      lastBrowseFocus = Core.getCurrentFocused();
      viewStack = [];
    }
    const view = { mode: "video", seed: seedItem, loading: true, data: null, focusInitialized: false };
    viewStack.push(view);
    currentView = view;
    detailRowColMemory.clear();
    renderCurrentDetailView();
    void fetchVideoDetailData(view);
    return true;
  }

  function openUpSpace({ mid, name, seedOwner }) {
    if (!mid) return;
    const view = {
      mode: "space",
      mid,
      name: name || seedOwner?.name || "",
      seedOwner,
      order: "pubdate",
      page: 1,
      loading: true,
      profile: seedOwner || null,
      videos: [],
      hasMore: false,
      focusInitialized: false
    };
    viewStack.push(view);
    currentView = view;
    detailRowColMemory.clear();
    renderCurrentDetailView();
    void fetchUpSpaceData(view, { order: "pubdate", page: 1, append: false });
  }

  // =========================================================================
  // Register Bilibili Provider with CoraAdapterKit
  // =========================================================================
  biliRuntime = Kit.register({
    id: "bilibili",
    homeURL: "https://www.bilibili.com/",
    browseSceneName: "media.browse",
    playSceneName: "media.play",
    brand: {
      name: "哔哩哔哩",
      badge: "",
      accent: "#FB7299"
    },

    tabs: [
      { id: "home", label: "精选" },
      { id: "popular", label: "热门" },
      { id: "bangumi", label: "番剧影视" },
      { id: "dynamic", label: "关注动态" },
      { id: "history", label: "观看历史" }
    ],

    cleanTitle(raw) {
      return String(raw || "").replace(/_哔哩哔哩.*$/, "").trim();
    },

    resolveVideoUrl(id) {
      const clean = String(id || "").trim();
      if (/^BV[a-zA-Z0-9]+$/i.test(clean)) {
        return `https://www.bilibili.com/video/${clean}`;
      }
      return null;
    },

    detectRoute(loc) {
      return isPlayPath(loc) ? "play" : "browse";
    },

    onOpenItem(item, rt) {
      biliRuntime = rt || biliRuntime;
      if (!item?.url) return false;
      if (item.url.includes("/video/BV") || item.url.includes("/bangumi/play/")) {
        return openVideoDetail(item, { push: false });
      }
      return false;
    },

    getActiveFocusScope() {
      if (commentModalOpen) return "#bili-comment-modal";
      if (overlayOpen) return "#bili-detail-overlay";
      return null;
    },

    onAuthChanged() {
      if (overlayOpen && currentView) {
        if (currentView.mode === "video") {
          void fetchVideoDetailData(currentView);
        } else if (currentView.mode === "space") {
          void fetchUpSpaceData(currentView, { order: currentView.order || "pubdate", page: 1, append: false });
        }
      }
    },

    onBrowseMounted(rt) {
      biliRuntime = rt || biliRuntime;
      try {
        const raw = sessionStorage.getItem(RETURN_DETAIL_KEY);
        if (!raw) return;
        sessionStorage.removeItem(RETURN_DETAIL_KEY);
        const saved = JSON.parse(raw);
        const restoredStack = Array.isArray(saved?.viewStack) ? saved.viewStack : [];
        if (restoredStack.length > 0) {
          viewStack = restoredStack.map((st) => ({
            ...st,
            loading: true,
            data: null,
            profile: null,
            videos: [],
            focusInitialized: false
          }));
          currentView = viewStack[viewStack.length - 1];
          renderCurrentDetailView();
          // Hydrate top view (and lazily hydrate parent views in background)
          for (const st of viewStack) {
            if (st.mode === "video" && st.seed) void fetchVideoDetailData(st);
            else if (st.mode === "space" && st.mid) void fetchUpSpaceData(st, { order: st.order || "pubdate", page: 1 });
          }
        }
      } catch (_) {}
    },

    auth: {
      async generateQR() {
        if (window.coraChannelHost?.invoke) {
          return window.coraChannelHost.invoke("app.rpc", { appId: "bilibili", operation: "qrGenerate" });
        }
        const res = await fetch("https://passport.bilibili.com/x/passport-login/web/qrcode/generate", {
          credentials: "include"
        });
        const json = await res.json();
        return json?.code === 0
          ? { ok: true, url: json.data?.url, qrcodeKey: json.data?.qrcode_key }
          : { ok: false, error: json?.message || "获取二维码失败" };
      },

      async pollQR(qrcodeKey) {
        if (window.coraChannelHost?.invoke) {
          return window.coraChannelHost.invoke("app.rpc", {
            appId: "bilibili",
            operation: "qrPoll",
            params: { qrcodeKey }
          });
        }
        const res = await fetch(
          `https://passport.bilibili.com/x/passport-login/web/qrcode/poll?qrcode_key=${encodeURIComponent(qrcodeKey)}`,
          { credentials: "include" }
        );
        const json = await res.json();
        return {
          ok: json?.code === 0,
          code: json?.data?.code ?? -1,
          message: json?.data?.message || ""
        };
      },

      async logout() {
        if (window.coraChannelHost?.invoke) {
          return window.coraChannelHost.invoke("app.rpc", { appId: "bilibili", operation: "logout" });
        }
        return { ok: false };
      }
    },

    async getUserProfile() {
      try {
        if (window.coraChannelHost?.invoke) {
          const prof = await window.coraChannelHost.invoke("app.rpc", {
            appId: "bilibili",
            operation: "userProfile"
          });
          if (prof && typeof prof.loggedIn === "boolean") {
            return prof;
          }
        }
        const json = await fetchJSON("https://api.bilibili.com/x/web-interface/nav");
        if (json.code === 0 && json.data?.isLogin) {
          return {
            loggedIn: true,
            name: json.data.uname,
            avatar: normalizeHTTPS(json.data.face),
            vipLabel: json.data.vipStatus === 1 ? "大会员" : ""
          };
        }
      } catch (_) {}
      return { loggedIn: false };
    },

    // -----------------------------------------------------------------------
    // Multi-Shelf & Bento Tab Data Loaders
    // -----------------------------------------------------------------------
    async loadTab(tabId, { page = 1 } = {}) {
      if (tabId === "home") {
        const idxA = (page - 1) * 2 + 1;
        const idxB = idxA + 1;
        const uniqA = `${Date.now() % 1000000}${Math.floor(Math.random() * 900 + 100)}`;
        const uniqB = `${(Date.now() + 7919) % 1000000}${Math.floor(Math.random() * 900 + 100)}`;

        const [rcmdResA, rcmdResB, popRes, rankRes, pgcRes] = await Promise.allSettled([
          fetchJSON(`https://api.bilibili.com/x/web-interface/index/top/rcmd?fresh_type=4&ps=14&fresh_idx=${idxA}&fresh_idx_1h=${idxA}&uniq_id=${uniqA}&version=1`),
          fetchJSON(`https://api.bilibili.com/x/web-interface/index/top/rcmd?fresh_type=4&ps=14&fresh_idx=${idxB}&fresh_idx_1h=${idxB}&uniq_id=${uniqB}&version=1`),
          fetchJSON(`https://api.bilibili.com/x/web-interface/popular?ps=20&pn=${page}`),
          fetchJSON(`https://api.bilibili.com/x/web-interface/ranking/v2?rid=0&type=all`),
          fetchJSON(`https://api.bilibili.com/pgc/web/rank/list?day=3&season_type=1`)
        ]);

        if (sessionSeenBvids.size > 240) sessionSeenBvids.clear();
        const pageUsed = new Set();

        const rawRcmdA =
          rcmdResA.status === "fulfilled" && rcmdResA.value?.code === 0
            ? (rcmdResA.value.data?.item || []).filter(isValidArchiveItem).map((it) => mapArchiveToCard(it))
            : [];
        const rawRcmdB =
          rcmdResB.status === "fulfilled" && rcmdResB.value?.code === 0
            ? (rcmdResB.value.data?.item || []).filter(isValidArchiveItem).map((it) => mapArchiveToCard(it))
            : [];

        let rcmdItems = dedupCards([...rawRcmdA, ...rawRcmdB], pageUsed, page > 1);
        if (rcmdItems.length < 6) {
          rcmdItems = dedupCards([...rcmdItems, ...rawRcmdA, ...rawRcmdB], new Set());
          rcmdItems.forEach((c) => pageUsed.add(c.id || c.url));
        }
        if (!rcmdItems.length) {
          rcmdItems = dedupCards(scrapeFallbackDOM(), pageUsed, false);
        }
        rcmdItems.forEach((c) => {
          if (c.id) sessionSeenBvids.add(c.id);
        });

        const heroPool = rcmdItems.slice(0, 4);
        const shelfRcmd = rcmdItems.slice(4);

        const rawPop =
          popRes.status === "fulfilled" && popRes.value?.code === 0
            ? (popRes.value.data?.list || []).filter(isValidArchiveItem).map((it) => mapArchiveToCard(it, "热门飙升"))
            : [];
        const popItems = dedupCards(rawPop, pageUsed, false);

        if (heroPool.length < 5 && popItems.length > 0) {
          heroPool.push(popItems.shift());
        }

        const rawRank =
          rankRes.status === "fulfilled" && rankRes.value?.code === 0
            ? (rankRes.value.data?.list || [])
                .filter(isValidArchiveItem)
                .slice(0, 24)
                .map((it, idx) => mapArchiveToCard(it, `TOP ${idx + 1}`))
            : [];
        const rankItems = dedupCards(rawRank, pageUsed, false).slice(0, 16);

        const pgcUsed = new Set();
        const pgcItems =
          pgcRes.status === "fulfilled" && pgcRes.value?.code === 0
            ? dedupCards(
                (pgcRes.value.result?.list || pgcRes.value.data?.list || []).slice(0, 18).map(mapPGCToPoster),
                pgcUsed,
                false
              )
            : [];

        const shelves = [];

        if (shelfRcmd.length) {
          shelves.push({
            id: "rcmd",
            title: "为你推荐",
            subtitle: "个性精选 · 自动去重",
            cardAspect: "16:9",
            items: shelfRcmd
          });
        }

        if (popItems.length) {
          shelves.push({
            id: "popular",
            title: "全站热门飙升",
            subtitle: "当下大家都在看",
            cardAspect: "16:9",
            items: popItems
          });
        }

        if (pgcItems.length) {
          shelves.push({
            id: "bangumi",
            title: "热播番剧精选",
            subtitle: "高分正版番剧海报墙",
            cardAspect: "2:3",
            items: pgcItems
          });
        }

        if (rankItems.length) {
          shelves.push({
            id: "ranking",
            title: "全站必看排行榜",
            subtitle: "高能口碑作品 TOP 榜",
            cardAspect: "16:9",
            items: rankItems
          });
        }

        return { heroItems: heroPool, shelves };
      }

      if (tabId === "popular") {
        const json = await fetchJSON(`https://api.bilibili.com/x/web-interface/popular?ps=24&pn=${page}`);
        const gridItems = json.code === 0 ? (json.data?.list || []).map((it) => mapArchiveToCard(it)) : [];
        return { heading: "全站热门综合", gridItems };
      }

      if (tabId === "bangumi") {
        const [animeRes, guochuangRes, docRes] = await Promise.allSettled([
          fetchJSON("https://api.bilibili.com/pgc/web/rank/list?day=3&season_type=1"),
          fetchJSON("https://api.bilibili.com/pgc/web/rank/list?day=3&season_type=4"),
          fetchJSON("https://api.bilibili.com/pgc/web/rank/list?day=3&season_type=3")
        ]);

        const anime =
          animeRes.status === "fulfilled" && animeRes.value?.code === 0
            ? (animeRes.value.result?.list || animeRes.value.data?.list || []).slice(0, 18).map(mapPGCToPoster)
            : [];
        const guochuang =
          guochuangRes.status === "fulfilled" && guochuangRes.value?.code === 0
            ? (guochuangRes.value.result?.list || guochuangRes.value.data?.list || []).slice(0, 18).map(mapPGCToPoster)
            : [];
        const docs =
          docRes.status === "fulfilled" && docRes.value?.code === 0
            ? (docRes.value.result?.list || docRes.value.data?.list || []).slice(0, 18).map(mapPGCToPoster)
            : [];

        const heroItems = anime.slice(0, 4).map((p) => ({
          ...p,
          eyebrow: "哔哩哔哩番剧 · 热播榜首",
          badges: [p.topBadge || "高分番剧", p.subtitle].filter(Boolean),
          desc: `${p.subtitle} · ${p.stat}`
        }));

        return {
          heroItems,
          shelves: [
            anime.length && { id: "anime", title: "热播番剧 TOP", subtitle: "三日追番热度榜", cardAspect: "2:3", items: anime },
            guochuang.length && { id: "gc", title: "国创动画风云榜", subtitle: "人气国产动画", cardAspect: "2:3", items: guochuang },
            docs.length && { id: "doc", title: "高分纪录片影院", subtitle: "人文自然真实视界", cardAspect: "2:3", items: docs }
          ].filter(Boolean)
        };
      }

      if (tabId === "dynamic") {
        const json = window.coraChannelHost?.invoke
          ? await invokeBiliRpc("dynamicFeed", { page })
          : await fetchJSON(`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=video&page=${page}`);
        if (json.code === -101) {
          return {
            heading: "关注动态",
            gridItems: [],
            emptyAction: "login",
            emptyActionLabel: "扫码登录哔哩哔哩",
            emptyMessage: "尚未登录哔哩哔哩账号，扫码后即可同步关注的 UP 主最新视频更新。"
          };
        }
        const gridItems = (json.data?.items || [])
          .map((entry) => {
            const arc = entry.modules?.module_dynamic?.major?.archive;
            const author = entry.modules?.module_author?.name || "关注UP";
            if (!arc) return null;
            return {
              id: arc.bvid || "",
              url: `https://www.bilibili.com/video/${arc.bvid}`,
              title: arc.title,
              subtitle: author,
              author,
              stat: arc.stat?.play ? `${arc.stat.play}播放` : "",
              duration: arc.duration_text || "",
              cover: cardCover(arc.cover),
              backdrop: heroBackdrop(arc.cover)
            };
          })
          .filter(Boolean);
        return { heading: "关注动态更新", gridItems };
      }

      if (tabId === "history") {
        const json = window.coraChannelHost?.invoke
          ? await invokeBiliRpc("historyFeed", {})
          : await fetchJSON(`https://api.bilibili.com/x/web-interface/history/cursor?ps=24&type=archive`);
        if (json.code === -101) {
          return {
            heading: "观看历史",
            gridItems: [],
            emptyAction: "login",
            emptyActionLabel: "扫码登录哔哩哔哩",
            emptyMessage: "扫码登录哔哩哔哩账号后，自动同步多端观看进度与高码率画质。"
          };
        }
        const gridItems = (json.data?.list || []).map((it) => {
          const bvid = it.history?.bvid || "";
          const progressSec = Number(it.progress) > 5 ? Number(it.progress) : 0;
          const resumeQuery = progressSec > 0 ? `?t=${progressSec}` : "";
          return {
            id: bvid,
            url: `https://www.bilibili.com/video/${bvid}${resumeQuery}`,
            title: it.title,
            subtitle: it.author_name || "UP主",
            author: it.author_name || "UP主",
            stat: it.progress === -1 ? "已看完" : progressSec > 0 ? `看到 ${Core.formatTime(progressSec)}` : "刚刚看过",
            topBadge: progressSec > 0 ? `续播 ${Core.formatTime(progressSec)}` : "",
            duration: formatDuration(it.duration),
            cover: cardCover(it.cover),
            backdrop: heroBackdrop(it.cover)
          };
        });
        return { heading: "继续观看 · 历史记录", gridItems };
      }

      return { gridItems: [] };
    },

    async search(keyword, { page = 1 } = {}) {
      const json = await fetchJSON(
        `https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=${encodeURIComponent(keyword)}&page=${page}`
      );
      const gridItems =
        json.code === 0 && Array.isArray(json.data?.result)
          ? json.data.result.map((it) => ({
              url: `https://www.bilibili.com/video/${it.bvid}`,
              title: (it.title || "").replace(/<[^>]+>/g, ""),
              subtitle: it.author || "UP主",
              stat: formatCount(it.play) ? `${formatCount(it.play)}播放` : "",
              duration: formatDuration(it.duration),
              cover: cardCover(it.pic),
              backdrop: heroBackdrop(it.pic)
            }))
          : [];
      return {
        gridItems,
        emptyMessage: `未找到与 “${keyword}” 相关的视频`
      };
    },

    // -----------------------------------------------------------------------
    // Pure Cinema Player Hook & Metadata / Episodes / Related Provider
    // -----------------------------------------------------------------------
    player: {
      setupCinemaDOM(hooks = {}) {
        document.documentElement.classList.add("cora-bili-isolated", "mactv-bili-cinema");
        document.documentElement.classList.remove("cora-bili-browse", "cora-bili-booting");

        let readySignaled = false;
        const markReady = () => {
          if (readySignaled) return;
          readySignaled = true;
          hooks.onReady?.();
        };

        const findMedia = () => Core.findPrimaryVideo() || document.querySelector("bwp-video");

        if (cinemaObserver) {
          cinemaObserver.disconnect();
          cinemaObserver = null;
        }

        const dismissUnloggedMask = () => {
          const closeMaskBtn = document.querySelector(".bili-mini-close-icon:not([data-cora-dismissed])");
          if (closeMaskBtn) {
            closeMaskBtn.setAttribute("data-cora-dismissed", "1");
            closeMaskBtn.click();
            const mask = closeMaskBtn.closest(".bili-mini-mask");
            if (mask) mask.remove();
            const v = findMedia();
            if (v && v.paused && typeof v.play === "function") v.play().catch(() => {});
          }
        };

        if (document.body) {
          cinemaObserver = new MutationObserver(dismissUnloggedMask);
          cinemaObserver.observe(document.body, { childList: true, subtree: true });
        }

        let ticks = 0;
        const bootTimer = setInterval(() => {
          ticks++;
          const webFsBtn = document.querySelector(".bpx-player-ctrl-web:not(.bpx-state-entered)");
          if (webFsBtn) webFsBtn.click();

          dismissUnloggedMask();

          const v = findMedia();
          if (v) {
            v.muted = false;
            if (!v.dataset.coraReadyHooked) {
              v.dataset.coraReadyHooked = "1";
              v.addEventListener("loadeddata", markReady, { once: true });
              v.addEventListener("playing", markReady, { once: true });
            }
            if ((v.readyState ?? 0) >= 2) {
              markReady();
            }
            if (v.paused && ticks < 10 && typeof v.play === "function") {
              v.play().catch(() => {});
            }
            if (ticks >= 6) clearInterval(bootTimer);
          }
          if (ticks > 25) clearInterval(bootTimer);
        }, 240);

        // Safety fallback so video layer is never stuck behind curtain
        setTimeout(markReady, 1600);
      },

      async loadExtras(loc) {
        const bvMatch = loc.pathname.match(/(BV[0-9A-Za-z]+)/);
        if (!bvMatch) {
          const epMatch = loc.pathname.match(/\/bangumi\/play\/(ep|ss)(\d+)/);
          if (epMatch) {
            const param = epMatch[1] === "ep" ? `ep_id=${epMatch[2]}` : `season_id=${epMatch[2]}`;
            try {
              const pgc = await fetchJSON(`https://api.bilibili.com/pgc/view/web/season?${param}`);
              if (pgc?.code === 0 && pgc.result) {
                const r = pgc.result;
                const curEpId = epMatch[1] === "ep" ? Number(epMatch[2]) : 0;
                const eps = (r.episodes || []).map((ep, idx) => ({
                  id: `ep${ep.id}`,
                  badge: ep.title ? `第 ${ep.title} 话` : `第 ${idx + 1} 话`,
                  title: ep.long_title || ep.share_copy || `第 ${ep.title || idx + 1} 话`,
                  url: `https://www.bilibili.com/bangumi/play/ep${ep.id}`,
                  active: ep.id === curEpId
                }));
                return {
                  title: r.season_title || r.title || document.title.replace("_哔哩哔哩_bilibili", "").trim(),
                  subtitle: r.new_ep?.desc || "哔哩哔哩番剧",
                  badges: [danmakuEnabled ? "弹幕开启" : "弹幕关闭"],
                  episodes: eps,
                  related: []
                };
              }
            } catch (_) {}
          }
          return {
            title: document.title.replace("_哔哩哔哩_bilibili", "").trim(),
            subtitle: "哔哩哔哩番剧影院",
            badges: ["HD"],
            episodes: [],
            related: []
          };
        }

        const bvid = bvMatch[1];
        const curPageParam = Number(new URLSearchParams(loc.search).get("p") || "1");

        const [viewRes, relRes] = await Promise.allSettled([
          fetchJSON(`https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`),
          fetchJSON(`https://api.bilibili.com/x/web-interface/archive/related?bvid=${bvid}`)
        ]);

        let title = "";
        let subtitle = "";
        let episodes = [];

        if (viewRes.status === "fulfilled" && viewRes.value?.code === 0) {
          const d = viewRes.value.data;
          title = d.title || "";
          subtitle = d.owner?.name ? `UP · ${d.owner.name}` : "";

          if (Array.isArray(d.pages) && d.pages.length > 1) {
            episodes = d.pages.map((p) => ({
              id: `p${p.page}`,
              badge: `P${p.page} · ${formatDuration(p.duration)}`,
              title: p.part || `第 ${p.page} 集`,
              url: `https://www.bilibili.com/video/${bvid}?p=${p.page}`,
              active: p.page === curPageParam
            }));
          } else if (d.ugc_season?.sections?.[0]?.episodes?.length > 1) {
            episodes = d.ugc_season.sections[0].episodes.map((ep, idx) => ({
              id: ep.bvid,
              badge: `合集 ${idx + 1} · ${formatDuration(ep.arc?.duration)}`,
              title: ep.title,
              url: `https://www.bilibili.com/video/${ep.bvid}`,
              active: ep.bvid === bvid
            }));
          }
        }

        const related =
          relRes.status === "fulfilled" && relRes.value?.code === 0
            ? (relRes.value.data || []).slice(0, 16).map((it) => ({
                id: it.bvid,
                title: it.title,
                subtitle: `${it.owner?.name || "UP主"} · ${formatCount(it.stat?.view)}播放`,
                duration: formatDuration(it.duration),
                cover: cardCover(it.pic, "16:9"),
                url: `https://www.bilibili.com/video/${it.bvid}`
              }))
            : [];

        return {
          title,
          subtitle,
          badges: [danmakuEnabled ? "弹幕开启" : "弹幕关闭"],
          episodes,
          related
        };
      },

      getQualities() {
        return Array.from(document.querySelectorAll(".bpx-player-ctrl-quality-menu-item"))
          .map((el) => el.textContent.trim())
          .filter(Boolean);
      },

      getCurrentQuality() {
        const el = document.querySelector(
          ".bpx-player-ctrl-quality-result, .bpx-player-ctrl-quality-menu-item.bpx-state-active"
        );
        return el ? el.textContent.trim() : "高清";
      },

      setQuality(target) {
        const items = Array.from(document.querySelectorAll(".bpx-player-ctrl-quality-menu-item"));
        const match = items.find((el) => el.textContent.includes(target));
        if (match) {
          match.click();
          Core.showOSD("film", `画质切换：${match.textContent.trim()}`);
          return true;
        }
        return false;
      },

      getControlState() {
        return {
          danmakuEnabled,
          danmakuHalfScreen,
          liked: !!document.querySelector(".video-like.on")
        };
      },

      toggleDanmaku() {
        danmakuEnabled = !danmakuEnabled;
        document.documentElement.classList.toggle("mactv-dm-hidden", !danmakuEnabled);
        Core.showOSD(danmakuEnabled ? "danmaku" : "danmakuOff", danmakuEnabled ? "弹幕已开启" : "弹幕已关闭");
        return danmakuEnabled;
      },

      toggleDanmakuHalf() {
        danmakuHalfScreen = !danmakuHalfScreen;
        document.documentElement.classList.toggle("mactv-dm-half", danmakuHalfScreen);
        Core.showOSD("screenHalf", danmakuHalfScreen ? "已切换为半屏防挡弹幕" : "已恢复全屏弹幕");
        return danmakuHalfScreen;
      },

      like() {
        const btn = document.querySelector(".video-like, .toolbar-left .like");
        if (btn) {
          btn.click();
          Core.showOSD("thumbsUp", "已点赞支持 UP 主");
        }
      },

      tripleLike() {
        const btn = document.querySelector(".video-like, .toolbar-left .like");
        if (!btn) return;
        btn.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, button: 0 }));
        Core.showOSD("sparkles", "正在触发一键三连…");
        setTimeout(() => {
          btn.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, cancelable: true, button: 0 }));
          Core.showOSD("flame", "一键三连成功");
        }, 1250);
      }
    }
  });

  // High-priority Detail & UP Space remote navigation + AI tool hooks (unshift runs before Kit defaults)
  Core.onCommand((cmd) => {
    const route = isPlayPath(location) ? "play" : "browse";
    if (route !== "browse" || !overlayOpen || biliRuntime?.loginModalOpen) return false;

    if (commentModalOpen) {
      if (cmd.type === "nav") {
        if (cmd.key === "back" || cmd.key === "select") {
          closeCommentModal();
        }
        return true;
      }
      return false;
    }

    if (cmd.type === "nav") {
      if (["up", "down", "left", "right"].includes(cmd.key)) {
        return navigateDetailOverlay(cmd.key);
      }
      if (cmd.key === "select") {
        return Core.activateFocused();
      }
      if (cmd.key === "back") {
        return popDetailView();
      }
    }
    return false;
  });

  Core.registerAIHandler(async (tool, args = {}) => {
    const route = isPlayPath(location) ? "play" : "browse";
    if (route !== "browse") return undefined;

    if (tool === "go_back" && overlayOpen) {
      return { ok: popDetailView() };
    }
    if (tool === "open_up_space" && overlayOpen && currentView?.data?.owner?.mid) {
      const ow = currentView.data.owner;
      openUpSpace({ mid: ow.mid, name: ow.name, seedOwner: ow });
      return { ok: true, mid: ow.mid, name: ow.name };
    }
    if (tool === "follow_up" && overlayOpen && (currentView?.data?.owner?.mid || currentView?.mid)) {
      const mid = currentView?.data?.owner?.mid || currentView?.mid;
      const follow = args.follow !== false;
      const res = await invokeBiliRpc("followUser", { mid, follow });
      if (res?.ok) {
        if (currentView.mode === "video") await fetchVideoDetailData(currentView);
        else await fetchUpSpaceData(currentView, { order: currentView.order || "pubdate", page: 1 });
      }
      return res;
    }
    if (tool === "player_control" && overlayOpen && currentView?.data?.video?.bvid) {
      const act = String(args.action || "");
      const bvid = currentView.data.video.bvid;
      if (act === "like") {
        const res = await invokeBiliRpc("likeVideo", { bvid, like: true });
        if (res?.ok) await fetchVideoDetailData(currentView);
        return res;
      }
      if (act === "triple_like") {
        const res = await invokeBiliRpc("tripleVideo", { bvid });
        if (res?.ok) await fetchVideoDetailData(currentView);
        return res;
      }
    }
    if (tool === "get_feed" && overlayOpen && currentView) {
      if (currentView.mode === "space") {
        return {
          ok: true,
          route: "up_space",
          mid: currentView.mid,
          name: currentView.profile?.name || currentView.name,
          videos: (currentView.videos || []).slice(0, 16)
        };
      }
      return {
        ok: true,
        route: "detail",
        video: currentView.data?.video || currentView.seed,
        owner: currentView.data?.owner || null,
        relation: currentView.data?.relation || null,
        comments: (currentView.data?.comments || []).slice(0, 8),
        related: (currentView.data?.related || []).slice(0, 12)
      };
    }
    return undefined;
  });
})();
