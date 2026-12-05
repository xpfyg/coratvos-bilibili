const crypto = require("node:crypto");
const zlib = require("node:zlib");

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const GET_HEADERS = {
  "User-Agent": UA,
  Referer: "https://www.bilibili.com/"
};

const WRITE_HEADERS = {
  "User-Agent": UA,
  Referer: "https://www.bilibili.com/",
  Origin: "https://www.bilibili.com"
};

const MEDIA_HEADERS = {
  Referer: "https://www.bilibili.com/",
  "User-Agent": UA
};

const AUTH_COOKIE_NAMES = new Set(["SESSDATA", "bili_jct", "DedeUserID", "DedeUserID__ckMd5", "sid"]);

const MIXIN_KEY_ENC_TAB = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38,
  41, 13, 37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36,
  20, 34, 44, 52
];

let wbiCache = { mixinKey: "", fetchedAt: 0 };

function normalizeHttps(url) {
  if (!url) return "";
  let u = String(url).trim();
  if (u.startsWith("//")) u = `https:${u}`;
  else if (u.startsWith("http://")) u = `https://${u.slice(7)}`;
  return u;
}

function cleanCover(url, suffix = "@672w_378h_1c.webp") {
  const clean = normalizeHttps(url).replace(/@.*$/, "");
  if (!clean || !clean.includes("hdslb.com")) return clean;
  return suffix ? `${clean}${suffix}` : clean;
}

function formatDuration(val) {
  if (!val) return "";
  if (typeof val === "string" && val.includes(":")) return val;
  const total = Math.max(0, Math.floor(Number(val) || 0));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function formatCount(n) {
  const num = Number(n);
  if (!Number.isFinite(num) || num <= 0) return "";
  if (num >= 100000000) return `${(num / 100000000).toFixed(1)}亿`;
  if (num >= 10000) return `${(num / 10000).toFixed(1)}万`;
  return String(Math.floor(num));
}

function isValidArchiveItem(it) {
  if (!it || !it.bvid || !it.title) return false;
  if (it.goto && it.goto !== "av") return false;
  if (it.business_info) return false;
  return true;
}

function dedupCards(cards, usedSet) {
  const out = [];
  for (const c of cards) {
    if (!c) continue;
    const key = c.bvid || c.id || c.url || c.title;
    if (!key || usedSet.has(key)) continue;
    usedSet.add(key);
    out.push(c);
  }
  return out;
}

function mapArchiveToCard(it, eyebrowOverride = "") {
  const bvid = it.bvid || "";
  const url = it.uri?.startsWith("http") ? it.uri : `https://www.bilibili.com/video/${bvid}`;
  const viewNum = Number(it.stat?.view ?? it.play ?? 0);
  const dmNum = Number(it.stat?.danmaku ?? it.danmaku ?? it.video_review ?? 0);
  const views = formatCount(viewNum);
  const dm = formatCount(dmNum);
  const rcmdReason = it.rcmd_reason?.content || eyebrowOverride || "";
  const authorName = it.owner?.name || it.author || "UP主";
  const mid = Number(it.owner?.mid || it.mid || 0);
  const cleanTitle = String(it.title || "").replace(/<[^>]+>/g, "");

  return {
    id: bvid,
    bvid,
    aid: Number(it.aid || it.id || 0),
    cid: Number(it.cid || 0),
    url,
    title: cleanTitle,
    subtitle: authorName,
    author: authorName,
    mid,
    stat: views ? `${views}播放` : "",
    view: viewNum,
    danmaku: dmNum,
    duration: formatDuration(it.duration),
    durationSec: typeof it.duration === "number" ? it.duration : 0,
    topBadge: rcmdReason,
    eyebrow: rcmdReason || "哔哩哔哩 · 精选推荐",
    badges: ["高清", dm ? `${dm}弹幕` : ""].filter(Boolean),
    desc: String(it.desc || (views ? `${views}次观看 · UP主 ${authorName}` : "")).trim(),
    cover: cleanCover(it.pic, "@672w_378h_1c.webp"),
    backdrop: normalizeHttps(it.pic).replace(/@.*$/, ""),
    cardAspect: "16:9"
  };
}

function mapPGCToPoster(it) {
  const seasonId = String(it.season_id || it.media_id || "");
  const epId = String(it.new_ep?.id || it.ep_id || "");
  const rating = it.rating ? String(it.rating) : "";
  const views = formatCount(it.stat?.view);
  return {
    id: seasonId,
    seasonId,
    epId,
    url: normalizeHttps(it.url) || `https://www.bilibili.com/bangumi/play/ss${seasonId}`,
    title: it.title || "",
    subtitle: it.new_ep?.index_show || "",
    author: "哔哩哔哩番剧",
    stat: rating ? `★ ${rating}` : views ? `${views}追番` : "",
    view: Number(it.stat?.view || 0),
    topBadge: it.badge || (rating ? `${rating}分` : ""),
    eyebrow: "哔哩哔哩番剧 · 精选",
    badges: [it.badge || "高分番剧", it.new_ep?.index_show || ""].filter(Boolean),
    desc: `${it.new_ep?.index_show || "正版番剧"}${views ? ` · ${views}次追番` : ""}`,
    duration: "",
    cardAspect: "2:3",
    cover: cleanCover(it.cover || it.ss_horizontal_cover, "@440w_660h_1c.webp"),
    backdrop: normalizeHttps(it.ss_horizontal_cover || it.cover).replace(/@.*$/, "")
  };
}

const PCDN_HOST_PATTERNS = [/mountaintoys\.cn/i, /mcdn\.bilivideo\.cn/i, /szbdyd\.com/i];

function scoreCdnUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return -1;
  try {
    const parsed = new URL(normalizeHttps(rawUrl));
    const host = parsed.hostname.toLowerCase();
    const isPcdn = PCDN_HOST_PATTERNS.some((re) => re.test(host));
    if (isPcdn) return 1;
    if (host.includes("upos-") && host.endsWith("bilivideo.com")) return 5;
    if (host.endsWith("bilivideo.com")) return 4;
    if (host.endsWith("akamaized.net") || host.endsWith("bilivideo.cn")) return 3;
    return 2;
  } catch {
    return 0;
  }
}

function pickBestCdnUrl(item) {
  if (!item) return "";
  const candidates = [];
  const backups = Array.isArray(item.backupUrl)
    ? item.backupUrl
    : Array.isArray(item.backup_url)
      ? item.backup_url
      : [];
  for (const u of backups) {
    if (u) candidates.push(normalizeHttps(u));
  }
  const base = item.baseUrl || item.base_url || item.url;
  if (base) candidates.push(normalizeHttps(base));
  if (candidates.length === 0) return "";
  let best = candidates[0];
  let bestScore = scoreCdnUrl(best);
  for (let i = 1; i < candidates.length; i += 1) {
    const s = scoreCdnUrl(candidates[i]);
    if (s > bestScore) {
      best = candidates[i];
      bestScore = s;
    }
  }
  return best;
}

const QN_LABELS = {
  127: "8K 超高清",
  126: "杜比视界",
  125: "HDR 真彩",
  120: "4K 超清",
  116: "1080P 60帧",
  112: "1080P 高码率",
  80: "1080P 高清",
  64: "720P 高清",
  32: "480P 清晰",
  16: "360P 流畅"
};

function selectDashStreams(dash, requestedQn = 80, supportFormats = [], acceptQuality = [], acceptDescription = []) {
  const videos = Array.isArray(dash?.video) ? dash.video : [];
  const audios = Array.isArray(dash?.audio) ? dash.audio : [];
  const dolbyAudios = Array.isArray(dash?.dolby?.audio) ? dash.dolby.audio : [];
  const flacAudio = dash?.flac?.audio ? [dash.flac.audio] : [];

  const availableIds = new Set(videos.map((v) => Number(v.id)));
  const hasDolbyAudio = dolbyAudios.length > 0;

  let qualities = [];
  if (Array.isArray(supportFormats) && supportFormats.length > 0) {
    qualities = supportFormats.map((f) => {
      const qn = Number(f.quality);
      return {
        qn,
        label: f.new_description || f.display_desc || QN_LABELS[qn] || `${qn}P`,
        codecs: Array.isArray(f.codecs) ? f.codecs.join(",") : String(f.codecs || ""),
        hdr: qn === 125 || qn === 126,
        dolby: qn === 126 || hasDolbyAudio,
        available: availableIds.has(qn)
      };
    });
  } else if (Array.isArray(acceptQuality) && acceptQuality.length > 0) {
    qualities = acceptQuality.map((q, idx) => {
      const qn = Number(q);
      return {
        qn,
        label: acceptDescription[idx] || QN_LABELS[qn] || `${qn}P`,
        codecs: "",
        hdr: qn === 125 || qn === 126,
        dolby: qn === 126 || hasDolbyAudio,
        available: availableIds.has(qn)
      };
    });
  }

  let selectedVideo = null;
  if (videos.length > 0) {
    const distinctIds = Array.from(availableIds).sort((a, b) => b - a);
    let targetQn = distinctIds.includes(Number(requestedQn)) ? Number(requestedQn) : null;
    if (targetQn === null) {
      const lowerOrEq = distinctIds.filter((id) => id <= Number(requestedQn));
      targetQn = lowerOrEq.length > 0 ? lowerOrEq[0] : distinctIds[0];
    }
    const candidates = videos.filter((v) => Number(v.id) === targetQn);
    const codecPriority = Number(requestedQn) > 80 ? [12, 7, 13] : [7, 12, 13];
    candidates.sort((a, b) => {
      const pa = codecPriority.indexOf(Number(a.codecid));
      const pb = codecPriority.indexOf(Number(b.codecid));
      const ra = pa === -1 ? 99 : pa;
      const rb = pb === -1 ? 99 : pb;
      if (ra !== rb) return ra - rb;
      return Number(b.bandwidth || 0) - Number(a.bandwidth || 0);
    });
    selectedVideo = candidates[0] || videos[0];
  }

  let selectedAudio = null;
  if ((Number(requestedQn) === 126 || Number(selectedVideo?.id) === 126) && dolbyAudios.length > 0) {
    selectedAudio = dolbyAudios[0];
  } else if (audios.length > 0) {
    selectedAudio = [...audios].sort((a, b) => Number(b.bandwidth || 0) - Number(a.bandwidth || 0))[0];
  } else if (dolbyAudios.length > 0) {
    selectedAudio = dolbyAudios[0];
  } else if (flacAudio.length > 0) {
    selectedAudio = flacAudio[0];
  }

  return {
    videoStream: selectedVideo,
    audioStream: selectedAudio,
    videoUrl: pickBestCdnUrl(selectedVideo),
    audioUrl: pickBestCdnUrl(selectedAudio),
    qualities,
    currentQn: Number(selectedVideo?.id || requestedQn)
  };
}

function decodeXmlEntities(str) {
  return String(str || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      try {
        return String.fromCodePoint(parseInt(hex, 16));
      } catch {
        return "";
      }
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      try {
        return String.fromCodePoint(parseInt(dec, 10));
      } catch {
        return "";
      }
    });
}

function parseDanmakuXml(xmlText, segmentIndex = 0) {
  const items = [];
  const seg = Number(segmentIndex || 0);
  const segStart = seg >= 1 ? (seg - 1) * 360 : -1;
  const segEnd = seg >= 1 ? seg * 360 : Number.POSITIVE_INFINITY;
  const re = /<d\s+p="([^"]+)">([\s\S]*?)<\/d>/g;
  let match;
  let idx = 0;
  while ((match = re.exec(String(xmlText || ""))) !== null) {
    const attrs = match[1].split(",");
    const timeSec = Number(attrs[0] || 0);
    const rawMode = Number(attrs[1]);
    const mode = Number.isFinite(rawMode) && rawMode > 0 ? Math.floor(rawMode) : 1;
    const rawFontSize = Number(attrs[2]);
    const fontSize = Number.isFinite(rawFontSize) && rawFontSize > 0 ? Math.floor(rawFontSize) : 25;
    const rawColor = attrs[3] !== undefined && attrs[3] !== "" ? Number(attrs[3]) : 16777215;
    const colorInt = Number.isFinite(rawColor) ? Math.floor(rawColor) : 16777215;
    const rawId = attrs[7] ? String(attrs[7]).trim() : `dm-${idx}`;
    idx += 1;
    if (!Number.isFinite(timeSec) || timeSec < 0) continue;
    if (seg >= 1 && (timeSec < segStart || timeSec >= segEnd)) continue;
    const text = decodeXmlEntities(match[2]).replace(/\s+/g, " ").trim();
    if (!text) continue;
    const colorHex = `#${(colorInt & 0xffffff).toString(16).padStart(6, "0")}`;
    items.push({
      id: rawId,
      timeSec: Number(timeSec.toFixed(3)),
      mode,
      fontSize,
      colorHex,
      text
    });
  }
  items.sort((a, b) => a.timeSec - b.timeSec);
  return items;
}

async function safeJson(res) {
  try {
    const text = await res.text();
    if (!text || text.trim().startsWith("<")) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function sanitizeCookieValue(val) {
  return String(val || "").trim().replace(/,/g, "%2C").replace(/;/g, "%3B");
}

function extractRawCrossDomainCookies(crossDomainUrl, setCookieHeaders = []) {
  const out = new Map();
  if (typeof crossDomainUrl === "string" && crossDomainUrl.includes("?")) {
    const queryStr = crossDomainUrl.slice(crossDomainUrl.indexOf("?") + 1).split("#")[0];
    for (const part of queryStr.split("&")) {
      if (!part) continue;
      const eq = part.indexOf("=");
      if (eq <= 0) continue;
      const name = decodeURIComponent(part.slice(0, eq).trim());
      if (!AUTH_COOKIE_NAMES.has(name)) continue;
      const rawVal = part.slice(eq + 1);
      if (rawVal) out.set(name, sanitizeCookieValue(rawVal));
    }
  }
  for (const headerLine of Array.isArray(setCookieHeaders) ? setCookieHeaders : []) {
    const first = String(headerLine || "").split(";")[0];
    const eq = first.indexOf("=");
    if (eq <= 0) continue;
    const name = first.slice(0, eq).trim();
    if (!AUTH_COOKIE_NAMES.has(name) || out.has(name)) continue;
    const rawVal = first.slice(eq + 1).trim();
    if (rawVal) out.set(name, sanitizeCookieValue(rawVal));
  }
  return out;
}

async function biliFetch(ctx, url, init = {}) {
  const cookies = await ctx.cookies.get({ domain: "bilibili.com" }).catch(() => []);
  const cookieHeader = (cookies || [])
    .filter((c) => c && c.name && c.value !== undefined)
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");
  const mergedHeaders = { ...(init.headers || {}) };
  if (cookieHeader && !mergedHeaders.Cookie && !mergedHeaders.cookie) {
    mergedHeaders.Cookie = cookieHeader;
  }
  return ctx.sessionFetch(url, {
    credentials: "include",
    ...init,
    headers: mergedHeaders
  });
}

async function getAuthContext(ctx) {
  const cookies = await ctx.cookies.get({ domain: "bilibili.com" }).catch(() => []);
  const map = {};
  for (const c of cookies || []) {
    if (c && c.name) map[c.name] = c.value || "";
  }
  return {
    biliJct: map.bili_jct || "",
    sessdata: map.SESSDATA || "",
    dedeUserId: map.DedeUserID || "",
    buvid3: map.buvid3 || "",
    buvid4: map.buvid4 || "",
    loggedIn: Boolean(map.SESSDATA && map.bili_jct)
  };
}

async function ensureBuvids(ctx) {
  const auth = await getAuthContext(ctx);
  if (auth.buvid3) return auth;
  try {
    const res = await biliFetch(ctx, "https://api.bilibili.com/x/frontend/finger/spi", {
      headers: GET_HEADERS
    });
    const json = await safeJson(res);
    const b3 = json?.data?.b_3;
    const b4 = json?.data?.b_4;
    const exp = Math.floor(Date.now() / 1000) + 86400 * 180;
    if (b3) {
      await ctx.cookies.set({
        url: "https://www.bilibili.com",
        name: "buvid3",
        value: sanitizeCookieValue(b3),
        domain: ".bilibili.com",
        path: "/",
        secure: true,
        sameSite: "lax",
        expirationDate: exp
      }).catch(() => {});
    }
    if (b4) {
      await ctx.cookies.set({
        url: "https://www.bilibili.com",
        name: "buvid4",
        value: sanitizeCookieValue(b4),
        domain: ".bilibili.com",
        path: "/",
        secure: true,
        sameSite: "lax",
        expirationDate: exp
      }).catch(() => {});
    }
  } catch {
    /* ignore */
  }
  return await getAuthContext(ctx);
}

async function getWbiMixinKey(ctx) {
  if (wbiCache.mixinKey && Date.now() - wbiCache.fetchedAt < 30 * 60_000) {
    return wbiCache.mixinKey;
  }
  const res = await biliFetch(ctx, "https://api.bilibili.com/x/web-interface/nav", {
    headers: GET_HEADERS
  });
  const json = await safeJson(res);
  const imgUrl = json?.data?.wbi_img?.img_url || "";
  const subUrl = json?.data?.wbi_img?.sub_url || "";
  const imgKey = imgUrl.split("/").pop()?.split(".")[0] || "";
  const subKey = subUrl.split("/").pop()?.split(".")[0] || "";
  const rawKey = `${imgKey}${subKey}`;
  if (rawKey.length < 32) return "";
  const mixinKey = MIXIN_KEY_ENC_TAB.map((idx) => rawKey[idx] || "").join("").slice(0, 32);
  wbiCache = { mixinKey, fetchedAt: Date.now() };
  return mixinKey;
}

async function signWbi(ctx, params) {
  const mixinKey = await getWbiMixinKey(ctx);
  const wts = Math.floor(Date.now() / 1000);
  const all = { ...params, wts };
  const query = Object.keys(all)
    .sort()
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(String(all[k]).replace(/[!'()*]/g, ""))}`)
    .join("&");
  if (!mixinKey) return query;
  const wRid = crypto.createHash("md5").update(`${query}${mixinKey}`).digest("hex");
  return `${query}&w_rid=${wRid}`;
}

function mapReplyItem(r, isTop = false) {
  if (!r || !r.member) return null;
  const subReplies = Array.isArray(r.replies)
    ? r.replies.slice(0, 3).map((sr) => ({
        user: sr.member?.uname || "用户",
        avatar: normalizeHttps(sr.member?.avatar),
        message: sr.content?.message || "",
        likeCount: Number(sr.like || 0)
      }))
    : [];
  return {
    id: String(r.rpid || ""),
    user: r.member?.uname || "B站用户",
    mid: Number(r.mid || r.member?.mid || 0),
    avatar: normalizeHttps(r.member?.avatar),
    level: Number(r.member?.level_info?.current_level || 0),
    vipLabel: r.member?.vip?.vipStatus === 1 ? r.member?.vip?.label?.text || "大会员" : "",
    message: r.content?.message || "",
    likeCount: Number(r.like || 0),
    ctime: Number(r.ctime || 0),
    location: String(r.reply_control?.location || "").replace(/^IP属地：/, ""),
    isTop: Boolean(isTop),
    upLiked: Boolean(r.up_action?.like),
    subCount: Number(r.rcount || subReplies.length || 0),
    subReplies
  };
}

async function fetchVideoComments(ctx, opts) {
  const oid = typeof opts === "object" ? opts.oid : opts;
  const mode = Number(typeof opts === "object" && opts.mode === 2 ? 2 : 3);
  const page = Math.max(1, Math.floor(Number((typeof opts === "object" ? opts.page : 1) || 1)));
  const nextOffset = typeof opts === "object" ? String(opts.nextOffset || "") : "";
  const sessionId = typeof opts === "object" ? String(opts.sessionId || "") : "";

  if (!oid) {
    return {
      totalCount: 0,
      comments: [],
      hasMore: false,
      nextOffset: "",
      nextPage: 2,
      sessionId: "",
      mode
    };
  }

  let replyJson = null;
  let usedLegacy = false;

  try {
    const wbiParams = {
      type: 1,
      oid,
      mode,
      plat: 1,
      web_location: "1315875",
      pagination_str: JSON.stringify({ offset: nextOffset || "" })
    };
    if (sessionId) wbiParams.session_id = sessionId;
    const qs = await signWbi(ctx, wbiParams);
    const res = await biliFetch(ctx, `https://api.bilibili.com/x/v2/reply/wbi/main?${qs}`, {
      headers: GET_HEADERS
    });
    replyJson = await safeJson(res);
  } catch {
    /* fallback below */
  }

  if (!replyJson || replyJson.code !== 0) {
    usedLegacy = true;
    try {
      const sort = mode === 2 ? 0 : 2;
      const res = await biliFetch(
        ctx,
        `https://api.bilibili.com/x/v2/reply?type=1&oid=${encodeURIComponent(oid)}&sort=${sort}&ps=20&pn=${page}`,
        { headers: GET_HEADERS }
      );
      replyJson = await safeJson(res);
    } catch {
      return {
        totalCount: 0,
        comments: [],
        hasMore: false,
        nextOffset: "",
        nextPage: page + 1,
        sessionId: "",
        mode
      };
    }
  }

  if (!replyJson || replyJson.code !== 0 || !replyJson.data) {
    return {
      totalCount: 0,
      comments: [],
      hasMore: false,
      nextOffset: "",
      nextPage: page + 1,
      sessionId: "",
      mode
    };
  }

  const d = replyJson.data;
  const out = [];
  const seen = new Set();
  const isFirstPage = page <= 1 && !nextOffset;

  if (isFirstPage) {
    const topUpper = d.top?.upper || d.upper?.top;
    if (topUpper) {
      const mapped = mapReplyItem(topUpper, true);
      if (mapped) {
        seen.add(mapped.id);
        out.push(mapped);
      }
    }

    const hotList = Array.isArray(d.top_replies) ? d.top_replies : Array.isArray(d.hots) ? d.hots : [];
    for (const r of hotList) {
      const mapped = mapReplyItem(r, false);
      if (mapped && !seen.has(mapped.id)) {
        seen.add(mapped.id);
        out.push(mapped);
      }
    }
  }

  const repliesArr = Array.isArray(d.replies) ? d.replies : [];
  for (const r of repliesArr) {
    const mapped = mapReplyItem(r, false);
    if (mapped && !seen.has(mapped.id)) {
      seen.add(mapped.id);
      out.push(mapped);
    }
  }

  const cursor = d.cursor || {};
  const totalCount = Number(cursor.all_count || d.page?.count || out.length || 0);
  const nextOffsetOut = String(cursor.pagination_reply?.next_offset || "");
  const sessionIdOut = String(cursor.session_id || sessionId || "");
  let hasMore = false;
  if (usedLegacy) {
    hasMore = repliesArr.length > 0 && page * 20 < totalCount;
  } else {
    hasMore = !cursor.is_end && Boolean(nextOffsetOut) && repliesArr.length > 0;
  }

  return {
    totalCount,
    comments: out,
    hasMore,
    nextOffset: nextOffsetOut,
    nextPage: page + 1,
    sessionId: sessionIdOut,
    mode
  };
}

function parseMediaTarget(rawParams = {}) {
  const params = rawParams && typeof rawParams === "object" && !Array.isArray(rawParams) ? rawParams : {};
  const explicitEpId = String(params.epId ?? "").trim().replace(/^ep/i, "");
  const explicitSeasonId = String(params.seasonId ?? "").trim().replace(/^ss/i, "");
  const rawId = String(params.bvid ?? params.id ?? "").trim();
  const rawUrl = String(params.url ?? "").trim();
  const joined = `${rawId} ${rawUrl}`;

  if (explicitEpId || explicitSeasonId) {
    const prefix = explicitEpId ? "ep" : "ss";
    const numId = explicitEpId || explicitSeasonId;
    return {
      kind: "pgc",
      epId: explicitEpId,
      seasonId: explicitSeasonId,
      url: rawUrl || `https://www.bilibili.com/bangumi/play/${prefix}${numId}`
    };
  }

  const pgcUrlMatch = joined.match(/\/bangumi\/play\/(ep|ss)(\d+)/i);
  if (pgcUrlMatch) {
    const prefix = pgcUrlMatch[1].toLowerCase();
    const numId = pgcUrlMatch[2];
    return {
      kind: "pgc",
      epId: prefix === "ep" ? numId : "",
      seasonId: prefix === "ss" ? numId : "",
      url: rawUrl || `https://www.bilibili.com/bangumi/play/${prefix}${numId}`
    };
  }

  const bvMatch = joined.match(/(BV[0-9A-Za-z]+)/i);
  if (bvMatch) {
    return { kind: "ugc", bvid: bvMatch[1], url: rawUrl || `https://www.bilibili.com/video/${bvMatch[1]}` };
  }

  const pgcIdMatch = rawId.match(/^(ep|ss)(\d+)$/i) || rawId.match(/^(\d+)$/);
  if (pgcIdMatch) {
    const prefix = pgcIdMatch[1] && /^(ep|ss)$/i.test(pgcIdMatch[1]) ? pgcIdMatch[1].toLowerCase() : "ss";
    const numId = pgcIdMatch[2] || pgcIdMatch[1];
    return {
      kind: "pgc",
      epId: prefix === "ep" ? numId : "",
      seasonId: prefix === "ss" ? numId : "",
      url: rawUrl || `https://www.bilibili.com/bangumi/play/${prefix}${numId}`
    };
  }
  return { kind: "unknown", url: rawUrl };
}

async function postBiliForm(ctx, endpoint, fields) {
  const auth = await getAuthContext(ctx);
  if (!auth.loggedIn) {
    return { ok: false, needLogin: true, error: "请先扫码登录哔哩哔哩账号" };
  }
  const body = new URLSearchParams({ ...fields, csrf: auth.biliJct }).toString();
  const res = await biliFetch(ctx, endpoint, {
    method: "POST",
    headers: {
      ...WRITE_HEADERS,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body
  });
  const json = await safeJson(res);
  if (!json) {
    return { ok: false, error: `请求返回异常 (${res.status})` };
  }
  if (json.code === -101 || json.code === -111) {
    return { ok: false, needLogin: true, code: json.code, error: "登录态已失效，请重新扫码登录" };
  }
  return { ok: json.code === 0, code: json.code, message: json.message || "", data: json.data ?? null };
}

async function fetchNavProfile(ctx) {
  const res = await biliFetch(ctx, "https://api.bilibili.com/x/web-interface/nav", {
    headers: WRITE_HEADERS
  });
  const json = await safeJson(res);
  if (json && json.code === 0 && json.data && json.data.isLogin) {
    return {
      ok: true,
      loggedIn: true,
      mid: Number(json.data.mid || 0),
      name: json.data.uname || "B站用户",
      avatar: normalizeHttps(json.data.face),
      vipLabel: json.data.vipStatus === 1 ? "大会员" : ""
    };
  }
  return { ok: true, loggedIn: false };
}

function createAppService(ctx) {
  return {
    async handleRequest(operation, rawParams = {}) {
      const params = rawParams && typeof rawParams === "object" && !Array.isArray(rawParams) ? rawParams : {};
      if (operation === "qrGenerate") {
        const res = await biliFetch(ctx, "https://passport.bilibili.com/x/passport-login/web/qrcode/generate", {
          headers: WRITE_HEADERS
        });
        const json = await safeJson(res);
        if (json && json.code === 0 && json.data && json.data.url && json.data.qrcode_key) {
          return { ok: true, url: json.data.url, qrcodeKey: json.data.qrcode_key };
        }
        return { ok: false, error: (json && json.message) || "生成登录二维码失败" };
      }

      if (operation === "qrPoll") {
        const qrcodeKey = String(params.qrcodeKey || "").trim();
        if (!qrcodeKey) return { ok: false, error: "缺少 qrcodeKey" };
        const res = await biliFetch(
          ctx,
          `https://passport.bilibili.com/x/passport-login/web/qrcode/poll?qrcode_key=${encodeURIComponent(qrcodeKey)}`,
          { headers: WRITE_HEADERS }
        );
        const setCookieHeaders =
          typeof res.headers?.getSetCookie === "function" ? res.headers.getSetCookie() : [];
        const json = await safeJson(res);
        const d = (json && json.data) || {};
        let profile = null;
        if (json && json.code === 0 && d.code === 0) {
          const cookieMap = extractRawCrossDomainCookies(d.url || "", setCookieHeaders);
          let expParam = 0;
          try {
            expParam = Number(new URL(d.url).searchParams.get("Expires") || "0");
          } catch {
            /* ignore */
          }
          const expirationDate =
            Number.isFinite(expParam) && expParam > Date.now() / 1000
              ? expParam
              : Math.floor(Date.now() / 1000) + 86400 * 150;

          for (const [name, value] of cookieMap.entries()) {
            const cookiePayload = {
              url: "https://www.bilibili.com",
              name,
              value,
              domain: ".bilibili.com",
              path: "/",
              secure: true,
              httpOnly: name === "SESSDATA",
              sameSite: "no_restriction",
              expirationDate
            };
            try {
              await ctx.cookies.set(cookiePayload);
            } catch {
              try {
                await ctx.cookies.set({ ...cookiePayload, sameSite: "lax" });
              } catch {
                /* ignore individual cookie failure */
              }
            }
          }
          await ctx.cookies.flushStore();
          profile = await fetchNavProfile(ctx).catch(() => null);
        }
        return {
          ok: Boolean(json && json.code === 0),
          code: typeof d.code === "number" ? d.code : -1,
          message: String(d.message || (json && json.message) || ""),
          ...(profile ? { profile } : {})
        };
      }

      if (operation === "userProfile") {
        return await fetchNavProfile(ctx);
      }

      if (operation === "logout") {
        const cookies = await ctx.cookies.get({ domain: "bilibili.com" });
        for (const c of cookies) {
          if (!AUTH_COOKIE_NAMES.has(c.name)) continue;
          const proto = c.secure ? "https" : "http";
          const host = (c.domain || ".bilibili.com").replace(/^\./, "");
          await ctx.cookies.remove(`${proto}://${host}${c.path || "/"}`, c.name).catch(() => {});
        }
        await ctx.cookies.flushStore();
        return { ok: true };
      }

      if (operation === "videoDetail") {
        const auth = await ensureBuvids(ctx);
        const target = parseMediaTarget(params);

        if (target.kind === "ugc") {
          const bvid = target.bvid;
          const detailRes = await biliFetch(
            ctx,
            `https://api.bilibili.com/x/web-interface/view/detail?bvid=${encodeURIComponent(bvid)}`,
            { headers: GET_HEADERS }
          );
          const detailJson = await safeJson(detailRes);
          if (!detailJson || detailJson.code !== 0 || !detailJson.data?.View) {
            return { ok: false, error: detailJson?.message || "获取视频详情失败" };
          }

          const { View: v, Card: cardBlock, Related: relList, Tags: tagList } = detailJson.data;
          const aid = Number(v.aid || 0);
          let requestedPage = Math.max(1, Math.floor(Number(params.page || 0)));
          if (!requestedPage && target.url) {
            try {
              const parsedU = new URL(target.url);
              requestedPage = Math.max(1, Math.floor(Number(parsedU.searchParams.get("p") || 1)));
            } catch {
              requestedPage = 1;
            }
          }
          if (!requestedPage) requestedPage = 1;
          const matchedPage = Array.isArray(v.pages)
            ? v.pages.find((p) => Number(p.page) === requestedPage)
            : null;
          const cid = Number(matchedPage?.cid || v.cid || 0);

          const [relOutcome, onlineOutcome, commentOutcome] = await Promise.allSettled([
            auth.loggedIn
              ? biliFetch(
                  ctx,
                  `https://api.bilibili.com/x/web-interface/archive/relation?bvid=${encodeURIComponent(bvid)}`,
                  { headers: GET_HEADERS }
                ).then(safeJson)
              : Promise.resolve(null),
            cid
              ? biliFetch(
                  ctx,
                  `https://api.bilibili.com/x/player/online/total?bvid=${encodeURIComponent(bvid)}&cid=${cid}`,
                  { headers: GET_HEADERS }
                ).then(safeJson)
              : Promise.resolve(null),
            fetchVideoComments(ctx, { oid: aid, mode: 3, page: 1 })
          ]);

          const relData = relOutcome.status === "fulfilled" && relOutcome.value?.code === 0 ? relOutcome.value.data : null;
          const onlineTotal =
            onlineOutcome.status === "fulfilled" && onlineOutcome.value?.code === 0
              ? String(onlineOutcome.value.data?.total || "")
              : "";
          const commentInfo =
            commentOutcome.status === "fulfilled"
              ? commentOutcome.value
              : { totalCount: 0, comments: [], hasMore: false, nextOffset: "", nextPage: 2, sessionId: "", mode: 3 };

          let episodes = [];
          if (Array.isArray(v.pages) && v.pages.length > 1) {
            episodes = v.pages.map((p) => ({
              id: `p${p.page}`,
              bvid,
              aid,
              cid: Number(p.cid || 0),
              page: Number(p.page || 1),
              badge: `P${p.page} · ${formatDuration(p.duration)}`,
              title: p.part || `第 ${p.page} 集`,
              url: `https://www.bilibili.com/video/${bvid}?p=${p.page}`,
              duration: formatDuration(p.duration),
              durationSec: Number(p.duration || 0),
              active: Number(p.page) === requestedPage
            }));
          } else if (Array.isArray(v.ugc_season?.sections?.[0]?.episodes) && v.ugc_season.sections[0].episodes.length > 1) {
            episodes = v.ugc_season.sections[0].episodes.map((ep, idx) => ({
              id: ep.bvid,
              bvid: ep.bvid || "",
              aid: Number(ep.aid || ep.arc?.aid || 0),
              cid: Number(ep.cid || ep.arc?.cid || 0),
              badge: `合集 ${idx + 1} · ${formatDuration(ep.arc?.duration)}`,
              title: ep.title,
              url: `https://www.bilibili.com/video/${ep.bvid}`,
              duration: formatDuration(ep.arc?.duration),
              durationSec: Number(ep.arc?.duration || 0),
              active: ep.bvid === bvid
            }));
          }

          const related = (Array.isArray(relList) ? relList : []).slice(0, 16).map((it) => ({
            id: it.bvid || "",
            bvid: it.bvid || "",
            aid: Number(it.aid || 0),
            cid: Number(it.cid || 0),
            url: `https://www.bilibili.com/video/${it.bvid}`,
            title: it.title || "",
            author: it.owner?.name || "UP主",
            mid: Number(it.owner?.mid || 0),
            view: Number(it.stat?.view || 0),
            danmaku: Number(it.stat?.danmaku || 0),
            duration: formatDuration(it.duration),
            cover: cleanCover(it.pic, "@672w_378h_1c.webp"),
            backdrop: normalizeHttps(it.pic).replace(/@.*$/, "")
          }));

          const cardUser = cardBlock?.card || {};
          const owner = {
            mid: Number(v.owner?.mid || cardUser.mid || 0),
            name: v.owner?.name || cardUser.name || "UP主",
            avatar: normalizeHttps(v.owner?.face || cardUser.face),
            sign: String(cardUser.sign || "").trim(),
            level: Number(cardUser.level_info?.current_level || 0),
            officialTitle: cardUser.Official?.title || cardUser.official_verify?.desc || "",
            fans: Number(cardBlock?.follower ?? cardUser.fans ?? 0),
            archiveCount: Number(cardBlock?.archive_count || 0),
            likeNum: Number(cardBlock?.like_num || 0),
            following: Boolean(relData?.attention ?? cardBlock?.following)
          };

          return {
            ok: true,
            kind: "ugc",
            loggedIn: auth.loggedIn,
            video: {
              bvid,
              aid,
              cid,
              url: `https://www.bilibili.com/video/${bvid}`,
              title: v.title || "",
              desc: String(v.desc || "").trim(),
              cover: cleanCover(v.pic, "@960w_540h_1c.webp"),
              backdrop: normalizeHttps(v.pic).replace(/@.*$/, ""),
              pubdate: Number(v.pubdate || 0),
              duration: formatDuration(v.duration),
              tname: v.tname || "",
              onlineTotal,
              tags: (Array.isArray(tagList) ? tagList : []).slice(0, 8).map((t) => t.tag_name).filter(Boolean),
              stat: {
                view: Number(v.stat?.view || 0),
                danmaku: Number(v.stat?.danmaku || 0),
                reply: Number(v.stat?.reply || commentInfo.totalCount || 0),
                favorite: Number(v.stat?.favorite || 0),
                coin: Number(v.stat?.coin || 0),
                share: Number(v.stat?.share || 0),
                like: Number(v.stat?.like || 0)
              }
            },
            relation: {
              liked: Boolean(relData?.like),
              coinCount: Number(relData?.coin || 0),
              favorited: Boolean(relData?.favorite || relData?.season_fav),
              following: owner.following
            },
            owner,
            episodes,
            comments: commentInfo.comments,
            totalComments: commentInfo.totalCount,
            commentCursor: {
              hasMore: Boolean(commentInfo.hasMore),
              nextOffset: commentInfo.nextOffset || "",
              nextPage: commentInfo.nextPage || 2,
              sessionId: commentInfo.sessionId || "",
              mode: commentInfo.mode || 3
            },
            related
          };
        }

        if (target.kind === "pgc") {
          const q = target.epId ? `ep_id=${target.epId}` : `season_id=${target.seasonId}`;
          const pgcRes = await biliFetch(ctx, `https://api.bilibili.com/pgc/view/web/season?${q}`, {
            headers: GET_HEADERS
          });
          const pgcJson = await safeJson(pgcRes);
          if (!pgcJson || pgcJson.code !== 0 || !pgcJson.result) {
            return { ok: false, error: pgcJson?.message || "获取番剧详情失败" };
          }
          const r = pgcJson.result;
          const focusEp =
            (target.epId && (r.episodes || []).find((e) => String(e.id) === String(target.epId))) ||
            (r.episodes && r.episodes[0]) ||
            null;
          const episodes = (r.episodes || []).slice(0, 48).map((ep, idx) => ({
            id: `ep${ep.id}`,
            epId: String(ep.id || ""),
            aid: Number(ep.aid || 0),
            cid: Number(ep.cid || 0),
            bvid: ep.bvid || "",
            badge: ep.title ? `第 ${ep.title} 话` : `第 ${idx + 1} 话`,
            title: ep.long_title || ep.share_copy || `第 ${ep.title || idx + 1} 话`,
            url: `https://www.bilibili.com/bangumi/play/ep${ep.id}`,
            duration: formatDuration((Number(ep.duration) || 0) / 1000),
            durationSec: Math.round((Number(ep.duration) || 0) / 1000),
            active: focusEp ? String(ep.id) === String(focusEp.id) : idx === 0
          }));
          const commentInfo = focusEp?.aid
            ? await fetchVideoComments(ctx, { oid: focusEp.aid, mode: 3, page: 1 })
            : { totalCount: 0, comments: [], hasMore: false, nextOffset: "", nextPage: 2, sessionId: "", mode: 3 };

          return {
            ok: true,
            kind: "pgc",
            loggedIn: auth.loggedIn,
            video: {
              bvid: focusEp?.bvid || "",
              aid: Number(focusEp?.aid || 0),
              cid: Number(focusEp?.cid || 0),
              epId: focusEp?.id ? String(focusEp.id) : target.epId || "",
              seasonId: String(r.season_id || target.seasonId || ""),
              url: focusEp?.id ? `https://www.bilibili.com/bangumi/play/ep${focusEp.id}` : target.url,
              title: r.season_title || r.title || "",
              desc: String(r.evaluate || "").trim(),
              cover: normalizeHttps(r.horizontal_cover_169 || r.cover),
              backdrop: normalizeHttps(r.horizontal_cover_169 || r.cover),
              pubdate: 0,
              duration: r.new_ep?.desc || "",
              tname: r.type_name || "番剧影视",
              onlineTotal: "",
              tags: (Array.isArray(r.styles) ? r.styles : []).slice(0, 6),
              rating: r.rating?.score ? `${r.rating.score} 分` : "",
              stat: {
                view: Number(r.stat?.views || 0),
                danmaku: Number(r.stat?.danmakus || 0),
                reply: Number(commentInfo.totalCount || 0),
                favorite: Number(r.stat?.favorites || 0),
                coin: Number(r.stat?.coins || 0),
                share: Number(r.stat?.share || 0),
                like: Number(r.stat?.likes || 0)
              }
            },
            relation: { liked: false, coinCount: 0, favorited: false, following: false },
            owner: r.up_info
              ? {
                  mid: Number(r.up_info.mid || 0),
                  name: r.up_info.uname || "官方出品",
                  avatar: normalizeHttps(r.up_info.avatar),
                  sign: r.up_info.verify_type ? "官方认证出品" : "",
                  fans: Number(r.up_info.follower || 0),
                  archiveCount: 0,
                  likeNum: 0,
                  following: Boolean(r.up_info.is_follow)
                }
              : null,
            episodes,
            comments: commentInfo.comments,
            totalComments: commentInfo.totalCount,
            commentCursor: {
              hasMore: Boolean(commentInfo.hasMore),
              nextOffset: commentInfo.nextOffset || "",
              nextPage: commentInfo.nextPage || 2,
              sessionId: commentInfo.sessionId || "",
              mode: commentInfo.mode || 3
            },
            related: []
          };
        }

        return { ok: false, error: "无法识别该视频地址" };
      }

      if (operation === "videoComments") {
        const auth = await ensureBuvids(ctx);
        const oid = Number(params.oid || params.aid || 0);
        if (!oid) return { ok: false, error: "缺少评论目标 oid" };
        const result = await fetchVideoComments(ctx, {
          oid,
          mode: params.mode === 2 ? 2 : 3,
          page: Math.max(1, Math.floor(Number(params.page || 1))),
          nextOffset: String(params.nextOffset || ""),
          sessionId: String(params.sessionId || "")
        });
        return {
          ok: true,
          loggedIn: auth.loggedIn,
          ...result
        };
      }

      if (operation === "commentReplies") {
        await ensureBuvids(ctx);
        const oid = Number(params.oid || 0);
        const rpid = String(params.rpid || "").trim();
        const page = Math.max(1, Math.floor(Number(params.page || 1)));
        if (!oid || !rpid) return { ok: false, error: "缺少评论参数" };

        const res = await biliFetch(
          ctx,
          `https://api.bilibili.com/x/v2/reply/reply?type=1&oid=${encodeURIComponent(oid)}&root=${encodeURIComponent(rpid)}&ps=20&pn=${page}`,
          { headers: GET_HEADERS }
        );
        const json = await safeJson(res);
        if (!json || json.code !== 0 || !json.data) {
          return { ok: false, error: json?.message || "加载楼中楼回复失败", replies: [], hasMore: false };
        }
        const replies = (Array.isArray(json.data.replies) ? json.data.replies : []).map((sr) => ({
          id: String(sr.rpid || ""),
          user: sr.member?.uname || "用户",
          avatar: normalizeHttps(sr.member?.avatar),
          level: Number(sr.member?.level_info?.current_level || 0),
          message: sr.content?.message || "",
          likeCount: Number(sr.like || 0),
          location: String(sr.reply_control?.location || "").replace(/^IP属地：/, "")
        }));
        const total = Number(json.data.page?.count || replies.length || 0);
        return {
          ok: true,
          replies,
          totalCount: total,
          hasMore: replies.length > 0 && page * 20 < total
        };
      }

      if (operation === "tripleVideo") {
        const bvid = String(params.bvid || "").trim();
        if (!bvid) return { ok: false, error: "缺少 bvid" };
        const res = await postBiliForm(ctx, "https://api.bilibili.com/x/web-interface/archive/like/triple", { bvid });
        return {
          ...res,
          like: Boolean(res.data?.like ?? res.ok),
          coin: Boolean(res.data?.coin ?? res.ok),
          fav: Boolean(res.data?.fav ?? res.ok)
        };
      }

      if (operation === "likeVideo") {
        const bvid = String(params.bvid || "").trim();
        if (!bvid) return { ok: false, error: "缺少 bvid" };
        const like = params.like !== false;
        const res = await postBiliForm(ctx, "https://api.bilibili.com/x/web-interface/archive/like", {
          bvid,
          like: like ? "1" : "2"
        });
        return { ...res, liked: res.ok ? like : undefined };
      }

      if (operation === "coinVideo") {
        const bvid = String(params.bvid || "").trim();
        if (!bvid) return { ok: false, error: "缺少 bvid" };
        const multiply = Number(params.multiply) === 2 ? "2" : "1";
        const res = await postBiliForm(ctx, "https://api.bilibili.com/x/web-interface/coin/add", {
          bvid,
          multiply,
          select_like: "1"
        });
        return { ...res, coinAdded: res.ok ? Number(multiply) : 0 };
      }

      if (operation === "favVideo") {
        const aid = Number(params.aid || 0);
        if (!aid) return { ok: false, error: "缺少视频 aid" };
        const auth = await getAuthContext(ctx);
        if (!auth.loggedIn || !auth.dedeUserId) {
          return { ok: false, needLogin: true, error: "请先扫码登录哔哩哔哩账号" };
        }
        const folderRes = await biliFetch(
          ctx,
          `https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(auth.dedeUserId)}&type=2&rid=${aid}`,
          { headers: GET_HEADERS }
        );
        const folderJson = await safeJson(folderRes);
        const folders = folderJson?.data?.list || [];
        const defaultFolder = folders[0];
        if (!defaultFolder?.id) {
          return { ok: false, error: "未找到默认收藏夹" };
        }
        const fav = params.fav !== false;
        const res = await postBiliForm(ctx, "https://api.bilibili.com/x/v3/fav/resource/deal", {
          rid: String(aid),
          type: "2",
          add_media_ids: fav ? String(defaultFolder.id) : "",
          del_media_ids: fav ? "" : String(defaultFolder.id)
        });
        return { ...res, favorited: res.ok ? fav : undefined };
      }

      if (operation === "followUser") {
        const mid = Number(params.mid || 0);
        if (!mid) return { ok: false, error: "缺少 UP 主 mid" };
        const follow = params.follow !== false;
        const res = await postBiliForm(ctx, "https://api.bilibili.com/x/relation/modify", {
          fid: String(mid),
          act: follow ? "1" : "2",
          re_src: "11"
        });
        return { ...res, following: res.ok ? follow : undefined };
      }

      if (operation === "upSpace") {
        const mid = Number(params.mid || 0);
        if (!mid) return { ok: false, error: "缺少 UP 主 mid" };
        const order = params.order === "click" ? "click" : "pubdate";
        const page = Math.max(1, Math.floor(Number(params.page || 1)));
        await ensureBuvids(ctx);

        const cardRes = await biliFetch(
          ctx,
          `https://api.bilibili.com/x/web-interface/card?mid=${encodeURIComponent(mid)}&photo=true`,
          { headers: GET_HEADERS }
        );
        const cardJson = await safeJson(cardRes);
        const cd = cardJson?.data || {};
        const cUser = cd.card || {};
        const upName = cUser.name || String(params.name || "UP主");

        const profile = {
          mid,
          name: upName,
          avatar: normalizeHttps(cUser.face),
          sign: String(cUser.sign || "这个人很懒，什么都没有写~").trim(),
          level: Number(cUser.level_info?.current_level || 0),
          officialTitle: cUser.Official?.title || cUser.official_verify?.desc || "",
          banner: cleanCover(cd.space?.l_img || cd.space?.s_img || "", ""),
          fans: Number(cd.follower ?? cUser.fans ?? 0),
          archiveCount: Number(cd.archive_count || 0),
          likeNum: Number(cd.like_num || 0),
          following: Boolean(cd.following)
        };

        let videos = [];
        let totalCount = Number(cd.archive_count || 0);

        // Primary WBI UP archive search
        try {
          const qs = await signWbi(ctx, { mid, ps: 20, pn: page, order });
          const arcRes = await biliFetch(ctx, `https://api.bilibili.com/x/space/wbi/arc/search?${qs}`, {
            headers: GET_HEADERS
          });
          const arcJson = await safeJson(arcRes);
          if (arcJson && arcJson.code === 0 && Array.isArray(arcJson.data?.list?.vlist)) {
            totalCount = Number(arcJson.data?.page?.count || totalCount);
            videos = arcJson.data.list.vlist.map((v) => ({
              id: v.bvid || "",
              bvid: v.bvid || "",
              url: `https://www.bilibili.com/video/${v.bvid}`,
              title: v.title || "",
              author: upName,
              mid,
              view: Number(v.play || 0),
              danmaku: Number(v.video_review || 0),
              duration: formatDuration(v.length),
              pubdate: Number(v.created || 0),
              cover: cleanCover(v.pic, "@672w_378h_1c.webp"),
              backdrop: normalizeHttps(v.pic).replace(/@.*$/, "")
            }));
          }
        } catch {
          /* fallback below */
        }

        // Reliable fallback via search API matched strictly by UP mid when WBI space endpoint throttles
        if (videos.length === 0 && upName) {
          try {
            const sRes = await biliFetch(
              ctx,
              `https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=${encodeURIComponent(upName)}&order=${order}&page=${page}`,
              { headers: GET_HEADERS }
            );
            const sJson = await safeJson(sRes);
            const rawList = Array.isArray(sJson?.data?.result) ? sJson.data.result : [];
            const strictMatched = rawList.filter((it) => Number(it.mid) === Number(mid));
            const picked = strictMatched.length > 0 ? strictMatched : [];
            videos = picked.map((v) => ({
              id: v.bvid || "",
              bvid: v.bvid || "",
              url: `https://www.bilibili.com/video/${v.bvid}`,
              title: String(v.title || "").replace(/<[^>]+>/g, ""),
              author: v.author || upName,
              mid: Number(v.mid || mid),
              view: Number(v.play || 0),
              danmaku: Number(v.danmaku || 0),
              duration: formatDuration(v.duration),
              pubdate: Number(v.pubdate || 0),
              cover: cleanCover(v.pic, "@672w_378h_1c.webp"),
              backdrop: normalizeHttps(v.pic).replace(/@.*$/, "")
            }));
          } catch {
            /* ignore */
          }
        }

        return {
          ok: true,
          profile,
          videos,
          totalCount,
          hasMore: page * 20 < totalCount || videos.length >= 20
        };
      }

      if (operation === "dynamicFeed") {
        const page = Math.max(1, Math.floor(Number(params.page || 1)));
        const auth = await ensureBuvids(ctx);
        if (!auth.loggedIn) {
          return { ok: false, needLogin: true, code: -101, message: "尚未登录哔哩哔哩账号", items: [] };
        }
        const res = await biliFetch(
          ctx,
          `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=video&page=${page}`,
          { headers: GET_HEADERS }
        );
        const json = await safeJson(res);
        if (!json) {
          return { ok: false, needLogin: true, code: -101, message: "读取关注动态失败", items: [] };
        }
        if (json.code === -101) {
          return { ...json, ok: false, needLogin: true, items: [] };
        }
        const items = (json.data?.items || [])
          .map((entry) => {
            const arc = entry.modules?.module_dynamic?.major?.archive;
            const author = entry.modules?.module_author?.name || "关注UP";
            const mid = Number(entry.modules?.module_author?.mid || 0);
            if (!arc || !arc.bvid) return null;
            return {
              id: arc.bvid,
              bvid: arc.bvid,
              aid: Number(arc.aid || 0),
              url: `https://www.bilibili.com/video/${arc.bvid}`,
              title: arc.title || "",
              subtitle: author,
              author,
              mid,
              stat: arc.stat?.play ? `${arc.stat.play}播放` : "",
              duration: arc.duration_text || "",
              cover: cleanCover(arc.cover, "@672w_378h_1c.webp"),
              backdrop: normalizeHttps(arc.cover).replace(/@.*$/, ""),
              cardAspect: "16:9"
            };
          })
          .filter(Boolean);
        return { ...json, ok: json.code === 0, items };
      }

      if (operation === "historyFeed") {
        const auth = await ensureBuvids(ctx);
        if (!auth.loggedIn) {
          return { ok: false, needLogin: true, code: -101, message: "尚未登录哔哩哔哩账号", items: [] };
        }
        const res = await biliFetch(
          ctx,
          `https://api.bilibili.com/x/web-interface/history/cursor?ps=24&type=archive`,
          { headers: GET_HEADERS }
        );
        const json = await safeJson(res);
        if (!json) {
          return { ok: false, needLogin: true, code: -101, message: "读取观看历史失败", items: [] };
        }
        if (json.code === -101) {
          return { ...json, ok: false, needLogin: true, items: [] };
        }
        const items = (json.data?.list || [])
          .filter((it) => it.history?.bvid)
          .map((it) => {
            const bvid = it.history.bvid;
            const progressSec = Number(it.progress) > 5 ? Number(it.progress) : 0;
            const resumeQuery = progressSec > 0 ? `?t=${progressSec}` : "";
            return {
              id: bvid,
              bvid,
              aid: Number(it.history?.oid || 0),
              cid: Number(it.history?.cid || 0),
              url: `https://www.bilibili.com/video/${bvid}${resumeQuery}`,
              title: it.title || "",
              subtitle: it.author_name || "UP主",
              author: it.author_name || "UP主",
              mid: Number(it.author_mid || 0),
              stat:
                it.progress === -1
                  ? "已看完"
                  : progressSec > 0
                    ? `看到 ${formatDuration(progressSec)}`
                    : "刚刚看过",
              topBadge: progressSec > 0 ? `续播 ${formatDuration(progressSec)}` : "",
              progressSec,
              durationSec: Number(it.duration || 0),
              duration: formatDuration(it.duration),
              cover: cleanCover(it.cover, "@672w_378h_1c.webp"),
              backdrop: normalizeHttps(it.cover).replace(/@.*$/, ""),
              cardAspect: "16:9"
            };
          });
        return { ...json, ok: json.code === 0, items };
      }

      if (operation === "homeFeed") {
        const page = Math.max(1, Math.floor(Number(params.page || 1)));
        const freshIdx = Math.max(1, Math.floor(Number(params.freshIdx || (page - 1) * 2 + 1)));
        await ensureBuvids(ctx);

        const uniqA = `${Date.now() % 1000000}${Math.floor(Math.random() * 900 + 100)}`;
        const uniqB = `${(Date.now() + 7919) % 1000000}${Math.floor(Math.random() * 900 + 100)}`;

        const fetchRcmd = async (idx, uniq) => {
          try {
            const qs = await signWbi(ctx, {
              fresh_type: 4,
              ps: 14,
              fresh_idx: idx,
              fresh_idx_1h: idx,
              uniq_id: uniq,
              version: 1
            });
            const r = await biliFetch(ctx, `https://api.bilibili.com/x/web-interface/wbi/index/top/feed/rcmd?${qs}`, {
              headers: GET_HEADERS
            });
            const j = await safeJson(r);
            if (j && j.code === 0 && Array.isArray(j.data?.item) && j.data.item.length > 0) {
              return j;
            }
          } catch {
            /* fallback below */
          }
          const r2 = await biliFetch(
            ctx,
            `https://api.bilibili.com/x/web-interface/index/top/rcmd?fresh_type=4&ps=14&fresh_idx=${idx}&fresh_idx_1h=${idx}&uniq_id=${uniq}&version=1`,
            { headers: GET_HEADERS }
          );
          return await safeJson(r2);
        };

        const [rcmdResA, rcmdResB, popRes, rankRes, pgcRes] = await Promise.allSettled([
          fetchRcmd(freshIdx, uniqA),
          fetchRcmd(freshIdx + 1, uniqB),
          biliFetch(ctx, `https://api.bilibili.com/x/web-interface/popular?ps=20&pn=${page}`, { headers: GET_HEADERS }).then(
            safeJson
          ),
          biliFetch(ctx, `https://api.bilibili.com/x/web-interface/ranking/v2?rid=0&type=all`, { headers: GET_HEADERS }).then(
            safeJson
          ),
          biliFetch(ctx, `https://api.bilibili.com/pgc/web/rank/list?day=3&season_type=1`, { headers: GET_HEADERS }).then(
            safeJson
          )
        ]);

        const pageUsed = new Set();
        const rawRcmdA =
          rcmdResA.status === "fulfilled" && rcmdResA.value?.code === 0
            ? (rcmdResA.value.data?.item || []).filter(isValidArchiveItem).map((it) => mapArchiveToCard(it))
            : [];
        const rawRcmdB =
          rcmdResB.status === "fulfilled" && rcmdResB.value?.code === 0
            ? (rcmdResB.value.data?.item || []).filter(isValidArchiveItem).map((it) => mapArchiveToCard(it))
            : [];

        const rcmdItems = dedupCards([...rawRcmdA, ...rawRcmdB], pageUsed);
        const rawPop =
          popRes.status === "fulfilled" && popRes.value?.code === 0
            ? (popRes.value.data?.list || []).filter(isValidArchiveItem).map((it) => mapArchiveToCard(it, "热门飙升"))
            : [];
        const popItems = dedupCards(rawPop, pageUsed);

        const heroItems = rcmdItems.slice(0, 4);
        const shelfRcmd = rcmdItems.slice(4);
        if (heroItems.length < 5 && popItems.length > 0) {
          heroItems.push(popItems.shift());
        }

        const rawRank =
          rankRes.status === "fulfilled" && rankRes.value?.code === 0
            ? (rankRes.value.data?.list || [])
                .filter(isValidArchiveItem)
                .slice(0, 24)
                .map((it, idx) => mapArchiveToCard(it, `TOP ${idx + 1}`))
            : [];
        const rankItems = dedupCards(rawRank, pageUsed).slice(0, 16);

        const pgcUsed = new Set();
        const pgcItems =
          pgcRes.status === "fulfilled" && pgcRes.value?.code === 0
            ? dedupCards(
                (pgcRes.value.result?.list || pgcRes.value.data?.list || []).slice(0, 18).map(mapPGCToPoster),
                pgcUsed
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

        const items = dedupCards(
          [...heroItems, ...shelves.flatMap((s) => (Array.isArray(s.items) ? s.items : []))],
          new Set()
        );
        return { ok: true, heroItems, shelves, items };
      }

      if (operation === "popularFeed") {
        const page = Math.max(1, Math.floor(Number(params.page || 1)));
        const pageSize = Math.min(50, Math.max(6, Math.floor(Number(params.pageSize || 24))));
        await ensureBuvids(ctx);
        const res = await biliFetch(
          ctx,
          `https://api.bilibili.com/x/web-interface/popular?ps=${pageSize}&pn=${page}`,
          { headers: GET_HEADERS }
        );
        const json = await safeJson(res);
        if (!json || json.code !== 0) {
          return { ok: false, error: json?.message || "加载热门视频失败", items: [], hasMore: false };
        }
        const items = (json.data?.list || []).filter(isValidArchiveItem).map((it) => mapArchiveToCard(it));
        return {
          ok: true,
          items,
          hasMore: !json.data?.no_more && items.length > 0
        };
      }

      if (operation === "bangumiFeed") {
        await ensureBuvids(ctx);
        const reqType = params.type ? Number(params.type) : 0;
        const fetchRank = async (seasonType) => {
          const r = await biliFetch(ctx, `https://api.bilibili.com/pgc/web/rank/list?day=3&season_type=${seasonType}`, {
            headers: GET_HEADERS
          });
          const j = await safeJson(r);
          return j && j.code === 0 ? (j.result?.list || j.data?.list || []).slice(0, 18).map(mapPGCToPoster) : [];
        };

        if (reqType) {
          const items = dedupCards(await fetchRank(reqType), new Set());
          return {
            ok: true,
            heroItems: items.slice(0, 4),
            shelves: items.length ? [{ id: `pgc-${reqType}`, title: "精选榜单", cardAspect: "2:3", items }] : [],
            items
          };
        }

        const [animeRes, gcRes, docRes] = await Promise.allSettled([fetchRank(1), fetchRank(4), fetchRank(3)]);
        const seen = new Set();
        const anime = dedupCards(animeRes.status === "fulfilled" ? animeRes.value : [], seen);
        const guochuang = dedupCards(gcRes.status === "fulfilled" ? gcRes.value : [], seen);
        const docs = dedupCards(docRes.status === "fulfilled" ? docRes.value : [], seen);

        const heroItems = anime.slice(0, 4).map((p) => ({
          ...p,
          eyebrow: "哔哩哔哩番剧 · 热播榜首",
          badges: [p.topBadge || "高分番剧", p.subtitle].filter(Boolean),
          desc: `${p.subtitle} · ${p.stat}`
        }));

        const shelves = [];
        if (anime.length) {
          shelves.push({ id: "anime", title: "热播番剧 TOP", subtitle: "三日追番热度榜", cardAspect: "2:3", items: anime });
        }
        if (guochuang.length) {
          shelves.push({ id: "gc", title: "国创动画风云榜", subtitle: "人气国产动画", cardAspect: "2:3", items: guochuang });
        }
        if (docs.length) {
          shelves.push({ id: "doc", title: "高分纪录片影院", subtitle: "人文自然真实视界", cardAspect: "2:3", items: docs });
        }

        const items = dedupCards(
          [...heroItems, ...shelves.flatMap((s) => (Array.isArray(s.items) ? s.items : []))],
          new Set()
        );
        return { ok: true, heroItems, shelves, items };
      }

      if (operation === "searchVideos") {
        const keyword = String(params.keyword || "").trim();
        if (!keyword) return { ok: false, error: "请输入搜索关键词", items: [] };
        const page = Math.max(1, Math.floor(Number(params.page || 1)));
        const order = ["totalrank", "click", "pubdate", "dm", "stow"].includes(String(params.order || ""))
          ? String(params.order)
          : "totalrank";
        await ensureBuvids(ctx);

        let json = null;
        try {
          const qs = await signWbi(ctx, {
            search_type: "video",
            keyword,
            order,
            page
          });
          const res = await biliFetch(ctx, `https://api.bilibili.com/x/web-interface/wbi/search/type?${qs}`, {
            headers: GET_HEADERS
          });
          json = await safeJson(res);
        } catch {
          /* fallback below */
        }

        if (!json || json.code !== 0) {
          const res2 = await biliFetch(
            ctx,
            `https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=${encodeURIComponent(keyword)}&order=${order}&page=${page}`,
            { headers: GET_HEADERS }
          );
          json = await safeJson(res2);
        }

        if (!json || json.code !== 0) {
          return { ok: false, error: json?.message || "搜索视频失败", items: [], page, numPages: 0, total: 0 };
        }
        const rawList = Array.isArray(json.data?.result) ? json.data.result : [];
        const items = rawList.filter((it) => it && it.bvid).map((it) => mapArchiveToCard(it));
        return {
          ok: true,
          items,
          page: Number(json.data?.page || page),
          numPages: Number(json.data?.numPages || 1),
          total: Number(json.data?.numResults || items.length)
        };
      }

      if (operation === "playUrl") {
        const safeParams = params && typeof params === "object" && !Array.isArray(params) ? params : {};
        const target = parseMediaTarget(safeParams);

        const rawCid = safeParams.cid;
        let cid = 0;
        if (rawCid !== undefined && rawCid !== null && String(rawCid).trim() !== "") {
          if (typeof rawCid === "boolean") {
            return { ok: false, error: "视频 cid 参数无效" };
          }
          const parsedCid = Number(rawCid);
          if (!Number.isSafeInteger(parsedCid) || parsedCid <= 0) {
            return { ok: false, error: "视频 cid 参数无效" };
          }
          cid = parsedCid;
        }

        const rawEpId = safeParams.epId !== undefined && safeParams.epId !== null ? String(safeParams.epId).trim() : "";
        let epId = "";
        if (rawEpId !== "") {
          if (typeof safeParams.epId === "boolean") {
            return { ok: false, error: "番剧 epId 参数无效" };
          }
          const strippedEpId = rawEpId.replace(/^ep/i, "");
          if (!/^\d+$/.test(strippedEpId) || Number(strippedEpId) <= 0) {
            return { ok: false, error: "番剧 epId 参数无效" };
          }
          epId = strippedEpId;
        } else if (target.kind === "pgc" && target.epId) {
          const strippedEpId = String(target.epId).trim().replace(/^ep/i, "");
          if (!/^\d+$/.test(strippedEpId) || Number(strippedEpId) <= 0) {
            return { ok: false, error: "番剧 epId 参数无效" };
          }
          epId = strippedEpId;
        }

        const rawSeasonId =
          safeParams.seasonId !== undefined && safeParams.seasonId !== null ? String(safeParams.seasonId).trim() : "";
        let seasonId = "";
        if (rawSeasonId !== "") {
          if (typeof safeParams.seasonId === "boolean") {
            return { ok: false, error: "番剧 seasonId 参数无效" };
          }
          const strippedSeasonId = rawSeasonId.replace(/^ss/i, "");
          if (!/^\d+$/.test(strippedSeasonId) || Number(strippedSeasonId) <= 0) {
            return { ok: false, error: "番剧 seasonId 参数无效" };
          }
          seasonId = strippedSeasonId;
        } else if (target.kind === "pgc" && target.seasonId) {
          const strippedSeasonId = String(target.seasonId).trim().replace(/^ss/i, "");
          if (!/^\d+$/.test(strippedSeasonId) || Number(strippedSeasonId) <= 0) {
            return { ok: false, error: "番剧 seasonId 参数无效" };
          }
          seasonId = strippedSeasonId;
        }

        const rawBvid = safeParams.bvid !== undefined && safeParams.bvid !== null ? String(safeParams.bvid).trim() : "";
        let bvid = rawBvid || (target.kind === "ugc" ? String(target.bvid || "").trim() : "");
        if (rawBvid !== "" && !/^BV[0-9A-Za-z]+$/i.test(rawBvid)) {
          if (!cid && !epId && !seasonId) {
            return { ok: false, error: "视频 bvid 参数无效" };
          }
          bvid = target.kind === "ugc" ? String(target.bvid || "").trim() : "";
        }

        let aid = Number(safeParams.aid || 0);
        const requestedQn = Math.max(16, Math.floor(Number(safeParams.qn || 80)));
        const fnval = Math.floor(Number(safeParams.fnval || 4048));
        const pageNum = Math.max(1, Math.floor(Number(safeParams.page || 1)));

        if (!cid && !bvid && !epId && !seasonId) {
          return { ok: false, error: "缺少视频参数（bvid / cid / epId），无法解析播放地址" };
        }

        const auth = await ensureBuvids(ctx);

        if (!cid) {
          if (epId || seasonId) {
            const q = epId ? `ep_id=${encodeURIComponent(epId)}` : `season_id=${encodeURIComponent(seasonId)}`;
            const pgcRes = await biliFetch(ctx, `https://api.bilibili.com/pgc/view/web/season?${q}`, {
              headers: GET_HEADERS
            });
            const pgcJson = await safeJson(pgcRes);
            const eps = pgcJson?.result?.episodes || [];
            const ep = (epId && eps.find((e) => String(e.id) === epId)) || eps[0];
            if (ep) {
              cid = Number(ep.cid || 0);
              aid = Number(ep.aid || aid || 0);
              bvid = bvid || ep.bvid || "";
              epId = epId || String(ep.id || "");
            }
          } else if (bvid) {
            const vRes = await biliFetch(
              ctx,
              `https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(bvid)}`,
              { headers: GET_HEADERS }
            );
            const vJson = await safeJson(vRes);
            if (vJson?.code === 0 && vJson.data) {
              aid = Number(vJson.data.aid || aid || 0);
              const matchedPage = Array.isArray(vJson.data.pages)
                ? vJson.data.pages.find((p) => Number(p.page) === pageNum)
                : null;
              cid = Number(matchedPage?.cid || vJson.data.cid || 0);
            }
          }
        }

        if (!cid) {
          return { ok: false, error: "缺少视频 cid，无法解析播放地址" };
        }

        let info = null;
        if (epId) {
          const pgcUrl = `https://api.bilibili.com/pgc/player/web/v2/playurl?ep_id=${encodeURIComponent(epId)}&cid=${encodeURIComponent(cid)}&qn=${requestedQn}&fnval=${fnval}&fnver=0&fourk=1`;
          const res = await biliFetch(ctx, pgcUrl, { headers: GET_HEADERS });
          const json = await safeJson(res);
          if (!json || json.code !== 0) {
            return { ok: false, error: json?.message || "获取番剧播放流失败", code: json?.code };
          }
          info = json.result?.video_info || json.result || json.data || null;
        } else {
          const wbiFields = {
            ...(bvid ? { bvid } : {}),
            ...(aid ? { aid } : {}),
            cid,
            qn: requestedQn,
            fnval,
            fnver: 0,
            fourk: 1,
            ...(auth.loggedIn ? {} : { try_look: 1 })
          };
          const qs = await signWbi(ctx, wbiFields);
          const res = await biliFetch(ctx, `https://api.bilibili.com/x/player/wbi/playurl?${qs}`, {
            headers: GET_HEADERS
          });
          const json = await safeJson(res);
          if (!json || json.code !== 0) {
            return { ok: false, error: json?.message || "获取视频播放流失败", code: json?.code };
          }
          info = json.data || null;
        }

        if (!info) {
          return { ok: false, error: "播放流数据为空" };
        }

        const supportFormats = info.support_formats || [];
        const acceptQuality = info.accept_quality || [];
        const acceptDescription = info.accept_description || [];

        if (fnval !== 1 && info.dash && Array.isArray(info.dash.video) && info.dash.video.length > 0) {
          const picked = selectDashStreams(info.dash, requestedQn, supportFormats, acceptQuality, acceptDescription);
          if (picked.videoUrl) {
            return {
              ok: true,
              mode: "dash",
              videoUrl: picked.videoUrl,
              ...(picked.audioUrl ? { audioUrl: picked.audioUrl } : {}),
              headers: MEDIA_HEADERS,
              qualities: picked.qualities,
              currentQn: picked.currentQn,
              duration: Math.round(Number(info.dash.duration || (info.timelength || 0) / 1000)),
              cid,
              aid,
              bvid,
              epId,
              isPreview: Boolean(info.is_preview)
            };
          }
        }

        // MP4 fallback (durl / durls or secondary html5 request)
        let durlItem = info.durl?.[0] || info.durls?.[0]?.durl?.[0] || null;
        if (!durlItem && !epId && bvid) {
          const qsMp4 = await signWbi(ctx, {
            bvid,
            ...(aid ? { aid } : {}),
            cid,
            qn: requestedQn,
            fnval: 1,
            fnver: 0,
            platform: "html5"
          });
          const mp4Res = await biliFetch(ctx, `https://api.bilibili.com/x/player/wbi/playurl?${qsMp4}`, {
            headers: GET_HEADERS
          });
          const mp4Json = await safeJson(mp4Res);
          if (mp4Json?.code === 0 && mp4Json.data?.durl?.[0]) {
            info = mp4Json.data;
            durlItem = mp4Json.data.durl[0];
          }
        }

        const mp4Url = pickBestCdnUrl(durlItem);
        if (!mp4Url) {
          return { ok: false, error: "未解析到可用视频播放地址" };
        }

        const fallbackQualities = selectDashStreams(
          null,
          requestedQn,
          info.support_formats || supportFormats,
          info.accept_quality || acceptQuality,
          info.accept_description || acceptDescription
        ).qualities;

        return {
          ok: true,
          mode: "mp4",
          videoUrl: mp4Url,
          headers: MEDIA_HEADERS,
          qualities: fallbackQualities,
          currentQn: Number(info.quality || requestedQn),
          duration: Math.round(Number(durlItem?.length || info.timelength || 0) / 1000),
          cid,
          aid,
          bvid,
          epId,
          isPreview: Boolean(info.is_preview)
        };
      }

      if (operation === "danmaku") {
        const cid = Number(params.cid || 0);
        if (!cid) return { ok: false, error: "缺少 cid", items: [] };
        const segmentIndex = Math.max(0, Math.floor(Number(params.segmentIndex || 0)));
        await ensureBuvids(ctx);

        const tryFetchXml = async (url) => {
          const res = await biliFetch(ctx, url, { headers: GET_HEADERS });
          if (!res || !res.ok) return "";
          const buf = Buffer.from(await res.arrayBuffer());
          if (buf.length === 0) return "";
          const headText = buf.slice(0, 128).toString("utf8").trimStart();
          if (headText.startsWith("<")) {
            return buf.toString("utf8");
          }
          try {
            return zlib.inflateRawSync(buf).toString("utf8");
          } catch {
            try {
              return zlib.inflateSync(buf).toString("utf8");
            } catch {
              return buf.toString("utf8");
            }
          }
        };

        let xmlText = "";
        try {
          xmlText = await tryFetchXml(`https://comment.bilibili.com/${cid}.xml`);
        } catch {
          /* fallback below */
        }
        if (!xmlText || !xmlText.includes("<d ")) {
          try {
            xmlText = await tryFetchXml(`https://api.bilibili.com/x/v1/dm/list.so?oid=${cid}`);
          } catch {
            /* ignore */
          }
        }

        const items = parseDanmakuXml(xmlText, segmentIndex);
        return { ok: true, cid, items };
      }

      if (operation === "reportProgress") {
        const aid = Number(params.aid || 0);
        const cid = Number(params.cid || 0);
        const progressSec = Math.max(0, Math.floor(Number(params.progressSec || 0)));
        if (!aid || !cid) {
          return { ok: false, error: "缺少 aid 或 cid" };
        }
        return await postBiliForm(ctx, "https://api.bilibili.com/x/v2/history/report", {
          aid: String(aid),
          cid: String(cid),
          progress: String(progressSec),
          platform: "pc"
        });
      }

      return { ok: false, error: `未知 Bilibili 服务操作: ${operation}` };
    }
  };
}

module.exports = {
  createAppService,
  extractRawCrossDomainCookies,
  parseDanmakuXml,
  parseMediaTarget,
  pickBestCdnUrl,
  selectDashStreams,
  mapArchiveToCard,
  mapPGCToPoster
};
