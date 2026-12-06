const $t = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", Ft = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", Lt = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: $i,
  FocusGroup: Ie,
  FocusScope: Fi,
  useFocusable: Li,
  useIsFocused: Ri,
  useSystem: Oe,
  useIsAppActive: Rt,
  useParallax: Ti,
  useDesignUnit: Bi,
  spring: Vi,
  ease: Ui,
  duration: qi,
  fade: Hi,
  stagger: Ei,
  NativeBridge: gt,
  isNativeHost: Ge,
  CoraSpeech: Ki,
  useSystemPrefs: ji,
  updateSystemPrefs: zi,
  triggerScreensaverNow: Oi,
  getActiveProfile: Qi,
  getSystemPrefs: Gi,
  inferWallpaperKindFromUrl: Wi,
  useI18n: Ji,
  t: Zi,
  translate: Yi,
  getActiveLocale: Di,
  resolveSystemLocale: Xi,
  localizeAppManifest: en,
  localizeProfileName: tn,
  registerAppI18n: nn,
  useAppI18n: rn,
  LOCALE_DESCRIPTORS: sn,
  LANGUAGE_CYCLE_ORDER: on,
  useCommercialEntitlement: an,
  getEntitlementSnapshot: ln,
  validateProLicenseKey: cn,
  generateProLicenseKey: dn,
  hasProFeature: un,
  TRIAL_DAYS: fn,
  PinPadSheet: mn,
  useBack: Tt,
  useRemoteCommand: pn,
  useRemoteProfile: Bt,
  useInputPassthrough: hn,
  useRawKey: bn,
  useAIContext: Vt,
  useAIAction: Te,
  TVScrollView: st,
  TVButton: Z,
  TVTabs: Ze,
  Poster: ze,
  Shelf: tt,
  PosterGrid: ot,
  TVCard: et,
  TVTextField: Ut,
  TVSection: Ee,
  TVListRow: qe,
  TVToggleRow: mt,
  TVCycleRow: gn,
  Sheet: at,
  ProgressBar: vn,
  TVNavigationStack: qt,
  useNavigationStack: Ht,
  createAppStore: Et,
  useAppStore: Kt,
  shallowEqual: yn,
  TVVideoPlayer: kn,
  TVPlayerViewController: jt,
  usePlaybackProgress: Sn,
  createProgressTracker: wn,
  useDrmAuth: In,
  acquireUnderlaySurface: Nn,
  releaseUnderlaySurface: Cn,
  resolveCachedImageUrl: vt,
  resolveProxiedMediaUrl: zt,
  QRCodeSVG: Ot,
  encodeQRMatrix: Mn,
  AudioSession: _n,
  useAudioSession: xn,
  useAudioTime: An,
  AppAIRegistry: Pn
} = Lt;
async function ce(e, t = {}) {
  try {
    return await (await fetch("/api/app-rpc/bilibili", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ operation: e, params: t })
    })).json();
  } catch (d) {
    return { ok: !1, error: (d == null ? void 0 : d.message) || "网络请求失败" };
  }
}
const Ye = Et("bilibili", {
  danmakuEnabled: !0,
  danmakuHalfScreen: !1,
  preferredQn: 80,
  watchHistory: []
});
function Je(e) {
  if (e.epId) return e.epId;
  const t = e.bvid || (e.aid ? String(e.aid) : "") || e.seasonId || "";
  return e.cid && e.cid > 0 ? t ? `${t}:${e.cid}` : String(e.cid) : e.page && e.page > 1 && t ? `${t}:p${e.page}` : t;
}
function pt(e) {
  Ye.set((t) => {
    const p = (Array.isArray(t.watchHistory) ? t.watchHistory : []).filter((y) => y.id !== e.id);
    return {
      ...t,
      watchHistory: [e, ...p].slice(0, 48)
    };
  });
}
function Qt(e) {
  const t = Ye.get().watchHistory || [];
  let d;
  if (typeof e == "string")
    d = t.find((p) => p.id === e || p.epId === e) || t.find((p) => p.bvid === e && (!p.page || p.page <= 1)) || t.find((p) => p.bvid === e);
  else {
    const { bvid: p, aid: y, cid: u, epId: k, seasonId: S, page: s } = e;
    if (k)
      d = t.find((n) => n.id === k || n.epId === k);
    else if (u && u > 0) {
      const n = Je({ bvid: p, aid: y, cid: u });
      d = t.find((c) => c.id === n || c.cid === u);
    } else if (s && s > 1) {
      const n = Je({ bvid: p, aid: y, page: s });
      d = t.find((c) => c.id === n || p && c.bvid === p && c.page === s);
    } else {
      const n = p || (y ? String(y) : "") || S || "";
      n && (d = t.find((c) => c.id === n) || t.find((c) => c.bvid === n && (!c.page || c.page <= 1)) || t.find((c) => c.bvid === n));
    }
  }
  return !d || d.progressSec <= 5 || d.durationSec > 0 && d.progressSec >= d.durationSec - 12 ? 0 : Math.floor(d.progressSec);
}
function Ke(e) {
  const t = String(e || "").trim();
  if (!t) return {};
  let d, p;
  try {
    if (t.includes("?")) {
      const k = new URL(t.startsWith("http") ? t : `https://www.bilibili.com${t.startsWith("/") ? "" : "/"}${t}`), S = Number(k.searchParams.get("p") || 0);
      S > 1 && (d = S);
      const s = Number(k.searchParams.get("t") || 0);
      s > 0 && (p = Math.floor(s));
    }
  } catch {
  }
  const y = t.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || t.match(/^(ep|ss)(\d+)$/i);
  if (y)
    return y[1].toLowerCase() === "ep" ? { epId: y[2], t: p } : { seasonId: y[2], t: p };
  const u = t.match(/(BV[0-9A-Za-z]+)/i);
  return u ? { bvid: u[1], page: d, t: p } : {};
}
function we(e) {
  return e ? vt(e) : "";
}
function ht(e) {
  return e ? Ge() ? e : zt(e) : "";
}
function ke(e) {
  const t = Number(e || 0);
  return !Number.isFinite(t) || t <= 0 ? "0" : t >= 1e8 ? `${(t / 1e8).toFixed(1)}亿` : t >= 1e4 ? `${(t / 1e4).toFixed(1)}万` : String(Math.floor(t));
}
function Gt(e) {
  const t = Number(e || 0);
  if (!t) return "";
  const d = new Date(t * 1e3);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function Wt(e) {
  const t = Math.max(0, Math.floor(Number(e || 0))), d = Math.floor(t / 3600), p = Math.floor(t % 3600 / 60), y = t % 60, u = (k) => String(k).padStart(2, "0");
  return d > 0 ? `${d}:${u(p)}:${u(y)}` : `${u(p)}:${u(y)}`;
}
function Jt(e = ce, t = 1e4) {
  let d = 0, p = "", y = -1;
  return {
    async report(u, k, S, s = !1) {
      if (!u || !k) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(S) || 0)), c = `${u}:${k}`, o = Date.now();
      if (!s) {
        if (c === p && Math.abs(n - y) < 3) return { skipped: !0 };
        if (c === p && o - d < t) return { skipped: !0 };
      }
      return p = c, y = n, d = o, e("reportProgress", { aid: u, cid: k, progressSec: n });
    },
    reset() {
      d = 0, p = "", y = -1;
    }
  };
}
function lt(e) {
  if (!(e != null && e.video)) return [];
  if (Array.isArray(e.episodes) && e.episodes.length > 0)
    return e.episodes;
  const t = e.video, d = t.parts;
  return !Array.isArray(d) || d.length === 0 ? [] : d.map((p, y) => {
    const u = p.page ?? y + 1;
    return {
      id: `p${u}-${p.cid ?? y}`,
      bvid: t.bvid,
      aid: t.aid,
      cid: p.cid,
      page: u,
      title: p.title || `P${u}`,
      duration: p.duration,
      durationSec: p.durationSec,
      url: t.bvid ? `https://www.bilibili.com/video/${t.bvid}?p=${u}` : t.url
    };
  });
}
const Q = {
  userProfile: () => ce("userProfile"),
  qrGenerate: () => ce("qrGenerate"),
  qrPoll: (e) => ce("qrPoll", { qrcodeKey: e }),
  logout: () => ce("logout"),
  homeFeed: (e = 1) => ce("homeFeed", { page: e }),
  popularFeed: (e = 1, t = 24) => ce("popularFeed", { page: e, pageSize: t }),
  bangumiFeed: (e = 1) => ce("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => ce("dynamicFeed", { page: e }),
  historyFeed: () => ce("historyFeed", {}),
  searchVideos: (e, t = 1, d = "totalrank") => ce("searchVideos", { keyword: e, page: t, order: d }),
  videoDetail: (e) => ce("videoDetail", e),
  videoComments: (e) => ce("videoComments", e),
  commentReplies: (e) => ce("commentReplies", e),
  playUrl: (e) => ce("playUrl", e),
  danmaku: (e) => ce("danmaku", e),
  reportProgress: (e) => ce("reportProgress", e),
  likeVideo: (e, t) => ce("likeVideo", { bvid: e, like: t }),
  coinVideo: (e, t = 1) => ce("coinVideo", { bvid: e, multiply: t }),
  favVideo: (e, t) => ce("favVideo", { aid: e, fav: t }),
  tripleVideo: (e) => ce(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, t) => ce("followUser", { mid: e, follow: t }),
  upSpace: (e) => ce("upSpace", e)
}, $n = [
  "get_feed",
  "open_up_space",
  "follow_up",
  "switch_tab",
  "search_videos",
  "open_video",
  "open_login_qr",
  "go_back",
  "player_control"
], Fn = {
  id: "bilibili",
  tier: "external",
  category: "流媒体",
  version: "2.0.0",
  author: "xpfyg",
  kind: "react",
  name: "哔哩哔哩 TV",
  description: "Apple TV+ 大屏重绘 · 弹幕与选集联动。",
  tint: "#FB7299",
  icon: {
    layers: [
      { src: $t, depth: 0 },
      { src: Ft, depth: 1 }
    ]
  },
  i18n: {
    "zh-CN": {
      name: "哔哩哔哩 TV",
      description: "Apple TV+ 大屏重绘 · 弹幕与选集联动。",
      category: "外部视频"
    },
    "zh-TW": {
      name: "嗶哩嗶哩 TV",
      description: "Apple TV+ 大螢幕重繪 · 彈幕與選集聯動。",
      category: "外部影音"
    },
    en: {
      name: "Bilibili TV",
      description: "10-foot cinema redesign with synced danmaku & episode controls.",
      category: "Streaming"
    },
    ja: {
      name: "Bilibili TV",
      description: "大画面最適化 UI · 弾幕・エピソード連動再生。",
      category: "動画配信"
    }
  },
  topShelf: () => Promise.resolve().then(() => ti).then((e) => e.provider),
  entry: () => Promise.resolve().then(() => Pi),
  ai: {
    summary: "哔哩哔哩 TV 原生大屏客户端：支持推荐/热门/番剧/动态/历史频道浏览、搜索、影视级详情页（一键三连/点赞/投币/收藏/评论/楼中楼/相关推荐）、UP 主空间、扫码登录以及系统播放器 DASH 4K/HDR/杜比硬解与实时弹幕控制。",
    getState: () => {
      const e = Ye.get();
      return {
        route: "unmounted",
        danmakuEnabled: e.danmakuEnabled,
        danmakuHalfScreen: e.danmakuHalfScreen,
        preferredQn: e.preferredQn,
        recentHistoryCount: Array.isArray(e.watchHistory) ? e.watchHistory.length : 0
      };
    },
    tools: [
      {
        name: "get_feed",
        description: "读取当前 B 站界面路由（browse/detail/up_space/play）、登录状态、视频详情、评论或正在播放的选集信息",
        parameters: {},
        handler(e, t) {
          return t.launch({ route: "browse" }), { ok: !0, launched: "browse" };
        }
      },
      {
        name: "open_up_space",
        description: "在视频详情页中进入当前 UP 主个人主页查看其投稿作品与粉丝数据",
        parameters: {},
        handler(e, t) {
          return t.launch({ route: "ai", command: { tool: "open_up_space" } }), { ok: !0, dispatched: "open_up_space" };
        }
      },
      {
        name: "follow_up",
        description: "在详情页或 UP 主主页中关注或取消关注当前 UP 主",
        parameters: {
          follow: {
            type: "boolean",
            description: "true 为关注，false 为取消关注"
          }
        },
        handler(e, t) {
          return t.launch({ route: "ai", command: { tool: "follow_up", args: e } }), { ok: !0, dispatched: "follow_up" };
        }
      },
      {
        name: "switch_tab",
        description: "切换 B 站顶部频道标签",
        parameters: {
          tabId: {
            type: "string",
            description: "目标标签：home(精选) | popular(热门) | bangumi(番剧) | dynamic(动态) | history(历史)",
            required: !0,
            enum: ["home", "popular", "bangumi", "dynamic", "history"]
          }
        },
        handler(e, t) {
          const d = String(e.tabId || "home");
          return t.launch({ route: "browse", params: { tabId: d } }), { ok: !0, tabId: d };
        }
      },
      {
        name: "search_videos",
        description: "在 B 站搜索指定关键词的视频或 UP 主并返回搜索结果列表",
        parameters: {
          keyword: {
            type: "string",
            description: "搜索关键词",
            required: !0
          }
        },
        handler(e, t) {
          const d = String(e.keyword || "").trim();
          return t.launch({ route: "search", params: { keyword: d } }), { ok: !0, keyword: d };
        }
      },
      {
        name: "open_video",
        description: "打开并播放 B 站列表中的某个视频（可按序号 index、标题关键词 title 或 BV 号 id）",
        parameters: {
          index: {
            type: "number",
            description: "列表中第几个视频（从 0 开始）"
          },
          title: {
            type: "string",
            description: "视频标题关键词"
          },
          id: {
            type: "string",
            description: "BV 号或视频 URL"
          }
        },
        handler(e, t) {
          return e.id ? (t.launch({ route: "play", params: { id: String(e.id) } }), { ok: !0, id: String(e.id) }) : (t.launch({ route: "ai", command: { tool: "open_video", args: e } }), { ok: !0, dispatched: "open_video" });
        }
      },
      {
        name: "open_login_qr",
        description: "直接在应用内打开 B 站扫码登录弹窗二维码",
        parameters: {},
        handler(e, t) {
          return t.launch({ route: "login" }), { ok: !0, launched: "login" };
        }
      },
      {
        name: "go_back",
        description: "执行一次应用内返回（关闭弹窗/退出播放返回首页/回到桌面）",
        parameters: {},
        handler(e, t) {
          return t.exit(), { ok: !0 };
        }
      },
      {
        name: "player_control",
        description: "控制 B 站播放器（弹幕、半屏弹幕、清晰度、点赞、一键三连、打开选集抽屉）",
        parameters: {
          action: {
            type: "string",
            description: "操作名称",
            required: !0,
            enum: ["toggle_danmaku", "half_danmaku", "set_quality", "like", "triple_like", "open_drawer"]
          },
          value: {
            type: "string",
            description: "当 action 为 set_quality 时的画质名称（如 1080P、4K）"
          }
        },
        handler(e, t) {
          return t.launch({ route: "ai", command: { tool: "player_control", args: e } }), { ok: !0, dispatched: "player_control" };
        }
      }
    ]
  }
}, yt = "coraos.bili.topshelf.v1";
function Zt(e) {
  if (!e) return "";
  const t = e.trim();
  return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? t.replace("http://", "https://") : t;
}
function Yt(e) {
  const t = Number(e || 0);
  return !Number.isFinite(t) || t <= 0 ? "" : t >= 1e8 ? `${(t / 1e8).toFixed(1)}亿播放` : t >= 1e4 ? `${(t / 1e4).toFixed(1)}万播放` : `${t}播放`;
}
function Dt() {
  try {
    const e = localStorage.getItem(yt);
    if (!e) return [];
    const t = JSON.parse(e);
    if (Array.isArray(t.items) && t.items.length > 0 && Date.now() - (t.ts || 0) < 900 * 1e3)
      return t.items;
  } catch {
  }
  return [];
}
function Xt(e) {
  try {
    localStorage.setItem(yt, JSON.stringify({ ts: Date.now(), items: e }));
  } catch {
  }
}
const ei = {
  async load() {
    var t;
    const e = Dt();
    if (e.length > 0)
      return { style: "carousel", items: e };
    try {
      const d = await gt.proxyFetch({
        url: "https://api.bilibili.com/x/web-interface/popular?ps=8&pn=1",
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://www.bilibili.com/"
        }
      });
      if (!d.ok || !d.body) return null;
      const p = JSON.parse(d.body);
      if (p.code !== 0 || !Array.isArray((t = p.data) == null ? void 0 : t.list)) return null;
      const y = p.data.list.filter((u) => u.bvid && u.title && u.pic).slice(0, 5).map((u) => {
        var n, c, o;
        const k = Zt(u.pic).replace(/@.*$/, ""), S = vt(k), s = `https://www.bilibili.com/video/${u.bvid}`;
        return {
          id: u.bvid,
          title: u.title,
          meta: [
            (n = u.owner) != null && n.name ? `UP · ${u.owner.name}` : "",
            Yt((c = u.stat) == null ? void 0 : c.view),
            ((o = u.rcmd_reason) == null ? void 0 : o.content) || ""
          ].filter(Boolean),
          overview: u.desc || "哔哩哔哩全站热门精选",
          image: S,
          actionLabel: "立即观看",
          action: { appId: "bilibili", route: "play", params: { bvid: u.bvid, url: s, title: u.title } }
        };
      });
      return y.length === 0 ? null : (Xt(y), { style: "carousel", items: y });
    } catch {
      return null;
    }
  }
}, ti = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: ei
}, Symbol.toStringTag, { value: "Module" })), ii = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: He, jsx: i, jsxs: b } = ii, ni = globalThis.__CORA_RUNTIME__.React, {
  Children: Ln,
  Component: Rn,
  Fragment: Tn,
  PureComponent: Bn,
  StrictMode: Vn,
  Suspense: Un,
  cloneElement: qn,
  createContext: Hn,
  createElement: it,
  createRef: En,
  forwardRef: kt,
  isValidElement: Kn,
  lazy: jn,
  memo: zn,
  startTransition: On,
  useCallback: j,
  useContext: Qn,
  useDebugValue: Gn,
  useDeferredValue: Wn,
  useEffect: fe,
  useId: Jn,
  useImperativeHandle: Zn,
  useInsertionEffect: Yn,
  useLayoutEffect: Dn,
  useMemo: Ae,
  useReducer: Xn,
  useRef: te,
  useState: R,
  useSyncExternalStore: er,
  useTransition: tr,
  version: ir
} = ni;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ri = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), St = (...e) => e.filter((t, d, p) => !!t && t.trim() !== "" && p.indexOf(t) === d).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var si = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oi = kt(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: p,
    className: y = "",
    children: u,
    iconNode: k,
    ...S
  }, s) => it(
    "svg",
    {
      ref: s,
      ...si,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: p ? Number(d) * 24 / Number(t) : d,
      className: St("lucide", y),
      ...S
    },
    [
      ...k.map(([n, c]) => it(n, c)),
      ...Array.isArray(u) ? u : [u]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const me = (e, t) => {
  const d = kt(
    ({ className: p, ...y }, u) => it(oi, {
      ref: u,
      iconNode: t,
      className: St(`lucide-${ri(e)}`, p),
      ...y
    })
  );
  return d.displayName = `${e}`, d;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const je = me("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wt = me("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const It = me("Coins", [
  ["circle", { cx: "8", cy: "8", r: "6", key: "3yglwk" }],
  ["path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18", key: "t5s6rm" }],
  ["path", { d: "M7 6h1v4", key: "1obek4" }],
  ["path", { d: "m16.71 13.88.7.71-2.82 2.82", key: "1rbuyh" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ai = me("Eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const li = me("Flame", [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ci = me("Info", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const di = me("LogOut", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ui = me("MessageSquareOff", [
  ["path", { d: "M21 15V5a2 2 0 0 0-2-2H9", key: "43el77" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M3.6 3.6c-.4.3-.6.8-.6 1.4v16l4-4h10", key: "pwpm4a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nt = me("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ct = me("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mt = me("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _t = me("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fi = me("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mi = me("SquareSplitVertical", [
  ["path", { d: "M5 8V5c0-1 1-2 2-2h10c1 0 2 1 2 2v3", key: "1pi83i" }],
  ["path", { d: "M19 16v3c0 1-1 2-2 2H7c-1 0-2-1-2-2v-3", key: "ido5k7" }],
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nt = me("ThumbsUp", [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ct = me("UserCheck", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["polyline", { points: "16 11 18 13 22 9", key: "1pwet4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dt = me("UserPlus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pi = me("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rt = me("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), hi = [
  { id: "home", label: "精选推荐" },
  { id: "popular", label: "热门" },
  { id: "bangumi", label: "番剧影视" },
  { id: "dynamic", label: "关注动态" },
  { id: "history", label: "观看历史" }
], bi = ({
  activeTab: e,
  onTabChange: t,
  user: d,
  heroItems: p,
  shelves: y,
  gridItems: u,
  loading: k,
  needLogin: S,
  hasMorePopular: s,
  onRefresh: n,
  onLoadMorePopular: c,
  onOpenSearch: o,
  onOpenLogin: T,
  onOpenDetail: J,
  onPlayDirectly: I
}) => {
  var A;
  const [z, O] = R(0), [a, Y] = R("");
  fe(() => {
    O(0), Y("");
  }, [e]);
  const $ = p.length > 0 ? p : [], E = $[z % Math.max(1, $.length)] || null, ee = Ae(() => {
    var x;
    const _ = a || (E == null ? void 0 : E.backdrop) || (E == null ? void 0 : E.cover) || ((x = u[0]) == null ? void 0 : x.backdrop) || "";
    return we(_);
  }, [a, E, u]), de = (e === "home" || e === "bangumi") && E !== null;
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-browse-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      ee && /* @__PURE__ */ i("img", { className: "bili-backdrop-img", src: ee, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim" }),
      /* @__PURE__ */ i("div", { className: "bili-pink-glow" })
    ] }),
    /* @__PURE__ */ b("header", { className: "bili-header", children: [
      /* @__PURE__ */ b("div", { className: "bili-brand", children: [
        /* @__PURE__ */ i("span", { className: "bili-brand-badge", children: "B" }),
        /* @__PURE__ */ i("span", { className: "t-callout bili-brand-name", children: "哔哩哔哩" })
      ] }),
      /* @__PURE__ */ i("div", { className: "bili-nav-pill glass-thin", children: /* @__PURE__ */ i(Ze, { id: "bili-main-tabs", items: hi, value: e, onChange: t, variant: "pill" }) }),
      /* @__PURE__ */ b(Ie, { id: "bili-header-tools", className: "bili-header-tools", children: [
        /* @__PURE__ */ i(Z, { variant: "glass", icon: /* @__PURE__ */ i(Mt, {}), aiLabel: "刷新频道", onSelect: n }),
        /* @__PURE__ */ i(Z, { variant: "glass", icon: /* @__PURE__ */ i(_t, {}), aiLabel: "搜索视频", onSelect: o, children: "搜索" }),
        /* @__PURE__ */ i(
          Z,
          {
            variant: d.loggedIn ? "glass" : "solid",
            icon: d.loggedIn && d.avatar ? /* @__PURE__ */ i("img", { className: "bili-mini-avatar", src: we(d.avatar), alt: "" }) : /* @__PURE__ */ i(pi, {}),
            aiLabel: d.loggedIn ? d.name || "账号" : "扫码登录",
            onSelect: T,
            children: d.loggedIn ? d.name || "已登录" : "登录"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ b(st, { className: "bili-browse-scroll", maskTop: !0, children: [
      de && E && /* @__PURE__ */ i("section", { className: "bili-hero-stage", children: /* @__PURE__ */ b("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ b("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ i("span", { className: "bili-pill is-pink", children: E.eyebrow || "哔哩哔哩精选" }),
          (A = E.badges) == null ? void 0 : A.map((_) => /* @__PURE__ */ i("span", { className: "bili-pill", children: _ }, _))
        ] }),
        /* @__PURE__ */ i("h1", { className: "t-title2 bili-hero-title", children: E.title }),
        /* @__PURE__ */ i("p", { className: "t-body bili-hero-desc", children: [E.author ? `UP · ${E.author}` : "", E.stat, E.duration, E.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ b(Ie, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ i(Z, { variant: "solid", size: "lg", icon: /* @__PURE__ */ i(Ct, {}), autoFocus: !0, onSelect: () => I(E), children: "立即播放" }),
          /* @__PURE__ */ i(Z, { variant: "glass", size: "lg", icon: /* @__PURE__ */ i(ci, {}), onSelect: () => J(E), children: "视频详情" }),
          $.length > 1 && /* @__PURE__ */ b(
            Z,
            {
              variant: "glass",
              size: "md",
              onSelect: () => O((_) => (_ + 1) % $.length),
              children: [
                "下一条 (",
                z % $.length + 1,
                "/",
                $.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ i("div", { className: `bili-content-body ${de ? "has-hero" : "no-hero"}`, children: k && y.length === 0 && u.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : S ? /* @__PURE__ */ b("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ i("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ i("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ i(Ie, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ i(Z, { variant: "solid", size: "lg", autoFocus: !0, onSelect: T, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ i("div", { className: "bili-shelves-stack", children: y.map((_, x) => /* @__PURE__ */ i(tt, { id: `bili-shelf-${e}-${_.id}`, title: _.title, children: _.items.map((B, K) => /* @__PURE__ */ i(
        ze,
        {
          aspect: _.cardAspect === "2:3" || B.cardAspect === "2:3" ? "poster" : "landscape",
          image: we(B.cover),
          title: B.title,
          subtitle: [B.subtitle, B.stat].filter(Boolean).join(" · "),
          badge: B.topBadge || B.duration,
          autoFocus: !de && x === 0 && K === 0,
          onFocus: () => Y(B.backdrop || B.cover),
          onSelect: () => J(B)
        },
        B.id || `${_.id}-${K}`
      )) }, _.id)) }) : u.length > 0 ? /* @__PURE__ */ b(He, { children: [
        /* @__PURE__ */ i("div", { className: "bili-grid-head", children: /* @__PURE__ */ i("h2", { className: "t-headline", children: e === "popular" ? "全站热门综合" : e === "dynamic" ? "关注动态更新" : "继续观看 · 历史记录" }) }),
        /* @__PURE__ */ i(ot, { id: `bili-grid-${e}`, columns: 4, children: u.map((_, x) => /* @__PURE__ */ i(
          ze,
          {
            aspect: "landscape",
            image: we(_.cover),
            title: _.title,
            subtitle: [_.author, _.stat].filter(Boolean).join(" · "),
            badge: _.topBadge || _.duration,
            progress: _.progressSec && _.durationSec ? Math.min(1, _.progressSec / Math.max(1, _.durationSec)) : void 0,
            autoFocus: x === 0,
            onFocus: () => Y(_.backdrop || _.cover),
            onSelect: () => J(_)
          },
          _.id || `grid-${x}`
        )) }),
        e === "popular" && s && /* @__PURE__ */ i(Ie, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ i(Z, { variant: "glass", onSelect: c, children: k ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, gi = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], vi = ({ open: e, initialKeyword: t = "", onClose: d, onSelectVideo: p }) => {
  const [y, u] = R(t), [k, S] = R("totalrank"), [s, n] = R([]), [c, o] = R(!1), [T, J] = R(""), [I, z] = R(1), [O, a] = R(!1), Y = te(""), $ = te(0), E = te(k);
  E.current = k;
  const ee = j(
    async (A, _, x = 1, B = !1) => {
      const K = A.trim();
      if (!K) return;
      const F = ++$.current;
      o(!0);
      try {
        const ne = await Q.searchVideos(K, x, _);
        if (F !== $.current) return;
        const be = ne.items || [];
        J(K), z(x), a(x < Number(ne.numPages || 1) && be.length > 0), n((Se) => {
          if (!B) return be;
          const Ne = new Set(Se.map((g) => g.id));
          return [...Se, ...be.filter((g) => !Ne.has(g.id))];
        });
      } finally {
        F === $.current && o(!1);
      }
    },
    []
  );
  return fe(() => {
    if (!e) {
      Y.current = "", $.current += 1, o(!1);
      return;
    }
    const A = t.trim();
    A && A !== Y.current && (Y.current = A, u(A), ee(A, E.current, 1, !1));
  }, [e, t, ee]), /* @__PURE__ */ b(
    at,
    {
      id: "bili-search",
      open: e,
      onClose: d,
      title: "搜索哔哩哔哩",
      subtitle: "选中输入框后可用手机遥控器直接输入，或使用外接键盘搜索",
      size: "tall",
      children: [
        /* @__PURE__ */ b("div", { className: "bili-search-bar-row", children: [
          /* @__PURE__ */ i(
            Ut,
            {
              id: "bili-search-input",
              value: y,
              onChange: u,
              onSubmit: (A) => void ee(A, k, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ i(_t, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ i(Z, { variant: "solid", onSelect: () => void ee(y, k, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ i("div", { className: "bili-search-orders", children: /* @__PURE__ */ i(Ze, { id: "bili-search-order", items: gi, value: k, onChange: (A) => {
          S(A), y.trim() && ee(y, A, 1, !1);
        }, variant: "pill" }) }),
        c && s.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : s.length > 0 ? /* @__PURE__ */ b(He, { children: [
          /* @__PURE__ */ i(ot, { id: "bili-search-grid", columns: 4, children: s.map((A) => /* @__PURE__ */ i(
            ze,
            {
              aspect: "landscape",
              image: we(A.cover),
              title: A.title,
              subtitle: [A.author, A.stat, A.duration].filter(Boolean).join(" · "),
              badge: A.duration || A.topBadge,
              onSelect: () => {
                d(), p(A);
              }
            },
            A.id
          )) }),
          O && /* @__PURE__ */ i(Ie, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ i(Z, { variant: "glass", onSelect: () => void ee(T, k, I + 1, !0), children: c ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : T ? /* @__PURE__ */ b("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          T,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, yi = ({ open: e, user: t, onClose: d, onAuthChanged: p }) => {
  const { toast: y } = Oe(), [u, k] = R(""), [S, s] = R(""), [n, c] = R("请使用哔哩哔哩手机客户端扫描二维码"), [o, T] = R(!1), J = te(null), I = j(() => {
    J.current !== null && (clearInterval(J.current), J.current = null);
  }, []), z = j(async () => {
    I(), T(!0), c("正在生成登录二维码…");
    try {
      const a = await Q.qrGenerate();
      if (!a.ok || !a.url || !a.qrcodeKey) {
        c(a.error || "生成二维码失败，请重试"), k(""), s("");
        return;
      }
      k(a.url), s(a.qrcodeKey), c("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      T(!1);
    }
  }, [I]);
  fe(() => {
    if (!e) {
      I();
      return;
    }
    return t.loggedIn || z(), I;
  }, [e, t.loggedIn, z, I]), fe(() => {
    if (!(!e || t.loggedIn || !S))
      return I(), J.current = setInterval(async () => {
        const a = await Q.qrPoll(S);
        if (!(!a.ok && a.code === -1))
          if (a.code === 0) {
            I();
            const Y = a.profile || await Q.userProfile();
            p(Y.loggedIn ? Y : { loggedIn: !0, name: "B站用户" }), y("哔哩哔哩账号登录成功"), d();
          } else a.code === 86090 ? c("已扫码，请在手机上点击确认登录") : a.code === 86038 && (c("二维码已过期，请点击刷新二维码"), I());
      }, 2e3), I;
  }, [e, t.loggedIn, S, I, p, d, y]);
  const O = j(async () => {
    await Q.logout(), p({ loggedIn: !1 }), y("已退出哔哩哔哩登录");
  }, [p, y]);
  return /* @__PURE__ */ i(
    at,
    {
      id: "bili-login",
      open: e,
      onClose: d,
      title: t.loggedIn ? "哔哩哔哩账号" : "扫码登录哔哩哔哩",
      subtitle: t.loggedIn ? "已同步登录态与高画质权限" : "解锁 4K / HDR / 杜比视界、关注动态与一键三连",
      size: "auto",
      children: t.loggedIn ? /* @__PURE__ */ b("div", { className: "bili-login-logged", children: [
        /* @__PURE__ */ b("div", { className: "bili-login-profile", children: [
          t.avatar ? /* @__PURE__ */ i("img", { className: "bili-login-avatar", src: we(t.avatar), alt: t.name || "用户" }) : /* @__PURE__ */ i("div", { className: "bili-login-avatar is-placeholder" }),
          /* @__PURE__ */ b("div", { className: "bili-login-meta", children: [
            /* @__PURE__ */ i("div", { className: "t-title3", children: t.name || "哔哩哔哩用户" }),
            /* @__PURE__ */ b("div", { className: "bili-login-badges", children: [
              t.vipLabel && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: t.vipLabel }),
              /* @__PURE__ */ b("span", { className: "bili-pill t-footnote", children: [
                /* @__PURE__ */ i(fi, { className: "bili-inline-icon" }),
                " UID ",
                t.mid || "已验证"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ b(Ie, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ i(Z, { variant: "glass", icon: /* @__PURE__ */ i(di, {}), onSelect: () => void O(), children: "退出当前账号" }),
          /* @__PURE__ */ i(Z, { variant: "solid", autoFocus: !0, onSelect: d, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ b("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ i("div", { className: "bili-qr-box", children: u ? /* @__PURE__ */ i(Ot, { value: u, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ i("div", { className: "bili-qr-placeholder t-caption", children: o ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ b("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ i("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ i("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ b(Ie, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ i(Z, { variant: "solid", icon: /* @__PURE__ */ i(Mt, {}), autoFocus: !0, onSelect: () => void z(), children: "刷新二维码" }),
            /* @__PURE__ */ i(Z, { variant: "glass", onSelect: d, children: "稍后再说" })
          ] })
        ] })
      ] })
    }
  );
}, ki = [
  { id: "3", label: "热门评论" },
  { id: "2", label: "最新评论" }
], Si = ({
  detailRecord: e,
  onBack: t,
  onPlay: d,
  onOpenRelated: p,
  onOpenUpSpace: y,
  onRequireLogin: u,
  onPatchDetail: k
}) => {
  var V, W, Le;
  const { toast: S } = Oe(), s = e.detail, n = s == null ? void 0 : s.video, c = s == null ? void 0 : s.owner, o = s == null ? void 0 : s.relation, [T, J] = R("3"), [I, z] = R(!1), [O, a] = R(null), [Y, $] = R([]), [E, ee] = R(1), [de, A] = R(!1), [_, x] = R(!1), B = te(!0), K = te(0), F = te(0);
  fe(() => (B.current = !0, () => {
    B.current = !1;
  }), []), fe(() => {
    K.current += 1, F.current += 1, z(!1), a(null), $([]), ee(1), A(!1), x(!1);
  }, [n == null ? void 0 : n.aid]), fe(() => {
    var f;
    (f = s == null ? void 0 : s.commentCursor) != null && f.mode && J(s.commentCursor.mode === 2 ? "2" : "3");
  }, [(V = s == null ? void 0 : s.video) == null ? void 0 : V.bvid, (W = s == null ? void 0 : s.commentCursor) == null ? void 0 : W.mode]);
  const ne = j(async () => {
    if (!(n != null && n.bvid)) return;
    const f = !(o != null && o.liked), L = await Q.likeVideo(n.bvid, f);
    if (L.needLogin) {
      u();
      return;
    }
    L.ok ? (k((P) => ({
      ...P,
      relation: { ...P.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: f }
    })), S(f ? "已点赞支持 UP 主" : "已取消点赞")) : S(L.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, o == null ? void 0 : o.liked, u, k, S]), be = j(async () => {
    if (!(n != null && n.bvid)) return;
    const f = await Q.coinVideo(n.bvid, 1);
    if (f.needLogin) {
      u();
      return;
    }
    f.ok ? (k((L) => {
      var P;
      return {
        ...L,
        relation: {
          ...L.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((P = L.relation) == null ? void 0 : P.coinCount) || 0) + 1)
        }
      };
    }), S("投币成功 +1")) : S(f.error || "投币失败");
  }, [n == null ? void 0 : n.bvid, u, k, S]), Se = j(async () => {
    if (!(n != null && n.aid)) return;
    const f = !(o != null && o.favorited), L = await Q.favVideo(n.aid, f);
    if (L.needLogin) {
      u();
      return;
    }
    L.ok ? (k((P) => ({
      ...P,
      relation: { ...P.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: f }
    })), S(f ? "已加入默认收藏夹" : "已取消收藏")) : S(L.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, o == null ? void 0 : o.favorited, u, k, S]), Ne = j(async () => {
    if (!(n != null && n.bvid)) return;
    const f = await Q.tripleVideo(n.bvid);
    if (f.needLogin) {
      u();
      return;
    }
    f.ok ? (k((L) => {
      var P;
      return {
        ...L,
        relation: {
          ...L.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((P = L.relation) == null ? void 0 : P.coinCount) || 0),
          favorited: !0
        }
      };
    }), S("⚡ 一键三连成功！")) : S(f.error || "一键三连失败");
  }, [n == null ? void 0 : n.bvid, u, k, S]), g = j(async () => {
    if (!(c != null && c.mid)) return;
    const f = !(o != null && o.following), L = await Q.followUser(c.mid, f);
    if (L.needLogin) {
      u();
      return;
    }
    L.ok ? (k((P) => ({
      ...P,
      relation: { ...P.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: f },
      owner: P.owner ? { ...P.owner, following: f } : P.owner
    })), S(f ? `已关注 ${c.name}` : `已取消关注 ${c.name}`)) : S(L.error || "操作失败");
  }, [c == null ? void 0 : c.mid, c == null ? void 0 : c.name, o == null ? void 0 : o.following, u, k, S]), q = j(
    async (f) => {
      if (!(n != null && n.aid)) return;
      const L = n.aid, P = f === "2" ? 2 : 3, ie = ++K.current;
      J(f), z(!0);
      try {
        const D = await Q.videoComments({ oid: L, mode: P, page: 1 });
        if (!B.current || ie !== K.current) return;
        D.ok && k((se) => {
          var ge;
          return ((ge = se.video) == null ? void 0 : ge.aid) !== L ? se : {
            ...se,
            comments: D.comments,
            totalComments: D.totalCount,
            commentCursor: {
              hasMore: D.hasMore,
              nextOffset: D.nextOffset,
              nextPage: D.nextPage,
              sessionId: D.sessionId,
              mode: P
            }
          };
        });
      } finally {
        B.current && ie === K.current && z(!1);
      }
    },
    [n == null ? void 0 : n.aid, k]
  ), h = j(async () => {
    var ie;
    if (!(n != null && n.aid) || !((ie = s == null ? void 0 : s.commentCursor) != null && ie.hasMore) || I) return;
    const f = n.aid, L = s.commentCursor, P = ++K.current;
    z(!0);
    try {
      const D = await Q.videoComments({
        oid: f,
        mode: L.mode,
        page: L.nextPage,
        nextOffset: L.nextOffset,
        sessionId: L.sessionId
      });
      if (!B.current || P !== K.current) return;
      D.ok && k((se) => {
        var $e, r;
        if ((($e = se.video) == null ? void 0 : $e.aid) !== f || ((r = se.commentCursor) == null ? void 0 : r.mode) !== L.mode) return se;
        const ge = se.comments || [], xe = new Set(ge.map((M) => M.id));
        return {
          ...se,
          comments: [...ge, ...D.comments.filter((M) => !xe.has(M.id))],
          totalComments: D.totalCount || se.totalComments,
          commentCursor: {
            hasMore: D.hasMore,
            nextOffset: D.nextOffset,
            nextPage: D.nextPage,
            sessionId: D.sessionId,
            mode: L.mode
          }
        };
      });
    } finally {
      B.current && P === K.current && z(!1);
    }
  }, [n == null ? void 0 : n.aid, s == null ? void 0 : s.commentCursor, I, k]), re = j(() => {
    F.current += 1, a(null), $([]), ee(1), A(!1), x(!1);
  }, []), Be = j(
    async (f) => {
      var ie;
      const L = ++F.current, P = n == null ? void 0 : n.aid;
      if (a(f), $(f.subReplies || []), ee(1), A(f.subCount > (((ie = f.subReplies) == null ? void 0 : ie.length) || 0)), !P || !f.id) {
        x(!1);
        return;
      }
      x(!0);
      try {
        const D = await Q.commentReplies({ oid: P, rpid: f.id, page: 1 });
        if (!B.current || L !== F.current) return;
        D.ok && ($(D.replies), A(D.hasMore));
      } finally {
        B.current && L === F.current && x(!1);
      }
    },
    [n == null ? void 0 : n.aid]
  ), Ce = j(async () => {
    if (!(n != null && n.aid) || !(O != null && O.id) || !de || _) return;
    const f = ++F.current, L = n.aid, P = O.id, ie = E + 1;
    x(!0);
    try {
      const D = await Q.commentReplies({ oid: L, rpid: P, page: ie });
      if (!B.current || f !== F.current) return;
      D.ok && (ee(ie), A(D.hasMore), $((se) => {
        const ge = new Set(se.map((xe) => xe.id));
        return [...se, ...D.replies.filter((xe) => !ge.has(xe.id))];
      }));
    } finally {
      B.current && f === F.current && x(!1);
    }
  }, [n == null ? void 0 : n.aid, O == null ? void 0 : O.id, de, _, E]);
  if (e.loading && !n)
    return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ i("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ i(Z, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), autoFocus: !0, onSelect: t, children: "返回" }) }),
      /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!s || !s.ok || !n)
    return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ i("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ i(Z, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), autoFocus: !0, onSelect: t, children: "返回" }) }),
      /* @__PURE__ */ i("div", { className: "bili-empty-state t-callout", children: e.error || (s == null ? void 0 : s.error) || "获取视频详情失败" })
    ] });
  const Me = we(n.backdrop || n.cover), ue = lt(s), _e = Array.isArray(s.related) ? s.related : [], pe = Array.isArray(s.comments) ? s.comments : [], Pe = n.stat, ye = Array.isArray(n.tags) ? n.tags : [];
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      Me && /* @__PURE__ */ i("img", { className: "bili-backdrop-img is-detail", src: Me, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ b(st, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ b("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ i(Z, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), onSelect: t, children: "返回" }),
        /* @__PURE__ */ b("div", { className: "bili-detail-pills", children: [
          n.tname && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: n.tname }),
          n.rating && /* @__PURE__ */ i("span", { className: "bili-pill is-gold t-footnote", children: n.rating }),
          n.onlineTotal && /* @__PURE__ */ b("span", { className: "bili-pill t-footnote", children: [
            /* @__PURE__ */ i(ai, { className: "bili-inline-icon" }),
            " ",
            n.onlineTotal,
            " 人正在看"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i("section", { className: "bili-detail-hero", children: /* @__PURE__ */ b("div", { className: "bili-detail-info", children: [
        /* @__PURE__ */ i("h1", { className: "t-title2 bili-detail-title", children: n.title }),
        /* @__PURE__ */ b("div", { className: "bili-stat-strip t-caption", children: [
          Pe && /* @__PURE__ */ b(He, { children: [
            /* @__PURE__ */ b("span", { children: [
              ke(Pe.view ?? 0),
              " 播放"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              ke(Pe.danmaku ?? 0),
              " 弹幕"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              ke(Pe.like ?? 0),
              " 点赞"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              ke(Pe.coin ?? 0),
              " 投币"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              ke(Pe.favorite ?? 0),
              " 收藏"
            ] })
          ] }),
          n.duration && /* @__PURE__ */ b("span", { children: [
            "时长 ",
            n.duration
          ] }),
          (n.pubdate ?? 0) > 0 && /* @__PURE__ */ i("span", { children: Gt(n.pubdate) })
        ] }),
        n.desc && /* @__PURE__ */ i("p", { className: "t-body bili-detail-desc", children: n.desc }),
        ye.length > 0 && /* @__PURE__ */ i("div", { className: "bili-tag-row", children: ye.map((f) => /* @__PURE__ */ b("span", { className: "bili-tag-chip t-footnote", children: [
          "#",
          f
        ] }, f)) }),
        c && /* @__PURE__ */ b("div", { className: "bili-up-row", children: [
          /* @__PURE__ */ i(
            et,
            {
              variant: "glass",
              padding: "sm",
              className: "bili-up-card",
              aiLabel: `进入 ${c.name} 的主页`,
              onSelect: () => c.mid > 0 && y(c.mid, c.name),
              children: /* @__PURE__ */ b("div", { className: "bili-up-card-inner", children: [
                c.avatar ? /* @__PURE__ */ i("img", { className: "bili-up-avatar", src: we(c.avatar), alt: c.name }) : /* @__PURE__ */ i("div", { className: "bili-up-avatar is-placeholder" }),
                /* @__PURE__ */ b("div", { className: "bili-up-text", children: [
                  /* @__PURE__ */ b("div", { className: "t-callout bili-up-name", children: [
                    c.name,
                    c.level ? /* @__PURE__ */ b("span", { className: "bili-lv-badge t-footnote", children: [
                      "LV",
                      c.level
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ i("div", { className: "t-footnote bili-secondary", children: [
                    c.fans ? `${ke(c.fans)} 粉丝` : "",
                    c.archiveCount ? `${c.archiveCount} 投稿` : "",
                    c.officialTitle || ""
                  ].filter(Boolean).join(" · ") })
                ] })
              ] })
            }
          ),
          c.mid > 0 && /* @__PURE__ */ i(
            Z,
            {
              variant: o != null && o.following ? "glass" : "solid",
              icon: o != null && o.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
              onSelect: () => void g(),
              children: o != null && o.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ b(Ie, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ i(Z, { variant: "solid", size: "lg", icon: /* @__PURE__ */ i(Ct, {}), autoFocus: !0, onSelect: () => d(s), children: "立即播放" }),
          s.kind === "ugc" && /* @__PURE__ */ b(He, { children: [
            /* @__PURE__ */ i(
              Z,
              {
                variant: "glass",
                size: "lg",
                active: !!(o != null && o.liked && ((o == null ? void 0 : o.coinCount) || 0) > 0 && (o != null && o.favorited)),
                icon: /* @__PURE__ */ i(rt, {}),
                onSelect: () => void Ne(),
                children: "一键三连"
              }
            ),
            /* @__PURE__ */ i(
              Z,
              {
                variant: "glass",
                active: !!(o != null && o.liked),
                icon: /* @__PURE__ */ i(nt, {}),
                onSelect: () => void ne(),
                children: o != null && o.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ i(
              Z,
              {
                variant: "glass",
                active: ((o == null ? void 0 : o.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ i(It, {}),
                onSelect: () => void be(),
                children: ((o == null ? void 0 : o.coinCount) || 0) > 0 ? `已投 ${o == null ? void 0 : o.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ i(
              Z,
              {
                variant: "glass",
                active: !!(o != null && o.favorited),
                icon: /* @__PURE__ */ i(wt, {}),
                onSelect: () => void Se(),
                children: o != null && o.favorited ? "已收藏" : "收藏"
              }
            )
          ] })
        ] })
      ] }) }),
      ue.length > 0 && /* @__PURE__ */ i(tt, { id: "bili-detail-episodes", title: `选集 / 分P（共 ${ue.length} 集）`, children: ue.map((f) => /* @__PURE__ */ b(
        et,
        {
          variant: "surface",
          active: !!f.active,
          className: "bili-ep-card",
          aiLabel: f.title,
          onSelect: () => d(s, f),
          children: [
            /* @__PURE__ */ i("div", { className: "bili-ep-badge t-footnote", children: f.badge || f.duration }),
            /* @__PURE__ */ i("div", { className: "t-caption bili-ep-title", children: f.title })
          ]
        },
        f.id
      )) }),
      _e.length > 0 && /* @__PURE__ */ i(tt, { id: "bili-detail-related", title: "相关推荐", children: _e.map((f) => /* @__PURE__ */ i(
        ze,
        {
          aspect: "landscape",
          image: we(f.cover),
          title: f.title,
          subtitle: [f.author, f.view ? `${ke(f.view)}播放` : ""].filter(Boolean).join(" · "),
          badge: f.duration,
          onSelect: () => p(f)
        },
        f.id
      )) }),
      /* @__PURE__ */ b("section", { className: "bili-comments-section", children: [
        /* @__PURE__ */ b("div", { className: "bili-comments-head", children: [
          /* @__PURE__ */ b("h2", { className: "t-headline", children: [
            /* @__PURE__ */ i(Nt, { className: "bili-inline-icon" }),
            " 评论区（",
            ke(s.totalComments || pe.length),
            "）"
          ] }),
          /* @__PURE__ */ i(
            Ze,
            {
              id: "bili-comment-sort",
              items: ki,
              value: T,
              onChange: (f) => void q(f),
              variant: "pill"
            }
          )
        ] }),
        pe.length > 0 ? /* @__PURE__ */ b(He, { children: [
          /* @__PURE__ */ i(Ie, { id: "bili-comments-grid", className: "bili-comments-grid", children: pe.map((f) => /* @__PURE__ */ b(
            et,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${f.user}: ${f.message}`,
              onSelect: () => void Be(f),
              children: [
                /* @__PURE__ */ b("div", { className: "bili-comment-top", children: [
                  f.avatar ? /* @__PURE__ */ i("img", { className: "bili-comment-avatar", src: we(f.avatar), alt: f.user }) : /* @__PURE__ */ i("div", { className: "bili-comment-avatar is-placeholder" }),
                  /* @__PURE__ */ i("span", { className: "t-caption bili-comment-user", children: f.user }),
                  f.isTop && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: "置顶" }),
                  f.upLiked && /* @__PURE__ */ i("span", { className: "bili-pill is-gold t-footnote", children: "UP觉得很赞" }),
                  /* @__PURE__ */ b("span", { className: "t-footnote bili-secondary bili-comment-likes", children: [
                    /* @__PURE__ */ i(li, { className: "bili-inline-icon" }),
                    " ",
                    ke(f.likeCount)
                  ] })
                ] }),
                /* @__PURE__ */ i("p", { className: "t-body bili-comment-msg", children: f.message }),
                /* @__PURE__ */ b("div", { className: "t-footnote bili-secondary bili-comment-foot", children: [
                  /* @__PURE__ */ i("span", { children: f.subCount > 0 ? `查看 ${f.subCount} 条回复` : "查看完整评论" }),
                  f.location && /* @__PURE__ */ b("span", { children: [
                    "IP属地：",
                    f.location
                  ] })
                ] })
              ]
            },
            f.id
          )) }),
          ((Le = s.commentCursor) == null ? void 0 : Le.hasMore) && /* @__PURE__ */ i(Ie, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ i(Z, { variant: "glass", onSelect: () => void h(), children: I ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-caption bili-secondary", children: s.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ i(
      at,
      {
        id: "bili-comment-replies",
        open: O !== null,
        onClose: re,
        title: O ? `${O.user} 的评论` : "评论详情",
        subtitle: O ? `${ke(O.likeCount)} 赞 · ${O.subCount} 条回复` : void 0,
        size: "tall",
        children: O && /* @__PURE__ */ b("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ i("div", { className: "bili-reply-root", children: /* @__PURE__ */ i("p", { className: "t-callout", children: O.message }) }),
          /* @__PURE__ */ i("div", { className: "bili-reply-list", children: Y.map((f, L) => /* @__PURE__ */ b("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ b("div", { className: "bili-reply-head", children: [
              f.avatar && /* @__PURE__ */ i("img", { className: "bili-comment-avatar", src: we(f.avatar), alt: f.user }),
              /* @__PURE__ */ i("span", { className: "t-caption bili-comment-user", children: f.user }),
              /* @__PURE__ */ b("span", { className: "t-footnote bili-secondary", children: [
                ke(f.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ i("p", { className: "t-body bili-reply-msg", children: f.message })
          ] }, f.id || `sr-${L}`)) }),
          de && /* @__PURE__ */ i(Ie, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ i(Z, { variant: "glass", autoFocus: !0, onSelect: () => void Ce(), children: _ ? "加载回复中…" : "加载更多楼中楼回复" }) })
        ] })
      }
    )
  ] });
}, wi = [
  { id: "pubdate", label: "最新发布" },
  { id: "click", label: "最多播放" }
], Ii = ({
  mid: e,
  name: t,
  onBack: d,
  onSelectVideo: p,
  onFollowSynced: y,
  onRequireLogin: u
}) => {
  var _;
  const { toast: k } = Oe(), [S, s] = R("pubdate"), [n, c] = R(null), [o, T] = R([]), [J, I] = R(1), [z, O] = R(!1), [a, Y] = R(!0), $ = te(0), E = te(!0);
  fe(() => (E.current = !0, () => {
    E.current = !1, $.current += 1;
  }), []);
  const ee = j(
    async (x, B, K) => {
      const F = ++$.current;
      K || (T([]), I(1), O(!1)), Y(!0);
      try {
        const ne = await Q.upSpace({ mid: e, name: t, order: x, page: B });
        if (!E.current || F !== $.current) return;
        if (ne.ok) {
          ne.profile && c(ne.profile);
          const be = ne.videos || [];
          I(B), O(!!ne.hasMore), T((Se) => {
            if (!K) return be;
            const Ne = new Set(Se.map((g) => g.id));
            return [...Se, ...be.filter((g) => !Ne.has(g.id))];
          });
        }
      } catch {
        if (!E.current || F !== $.current) return;
      } finally {
        E.current && F === $.current && Y(!1);
      }
    },
    [e, t]
  );
  fe(() => {
    ee(S, 1, !1);
  }, [S, ee]);
  const de = j(async () => {
    const x = !((n == null ? void 0 : n.following) ?? !1), B = await Q.followUser(e, x);
    if (E.current) {
      if (B.needLogin) {
        u();
        return;
      }
      B.ok ? (c((K) => K && { ...K, following: x }), y(e, x), k(x ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : k(B.error || "操作失败");
    }
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, y, u, k]), A = we((n == null ? void 0 : n.banner) || ((_ = o[0]) == null ? void 0 : _.backdrop) || "");
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      A && /* @__PURE__ */ i("img", { className: "bili-backdrop-img is-detail", src: A, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ b(st, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ b("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ i(Z, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), onSelect: d, children: "返回" }),
        /* @__PURE__ */ i(
          Ze,
          {
            id: "bili-space-sort",
            items: wi,
            value: S,
            onChange: (x) => s(x),
            variant: "pill"
          }
        )
      ] }),
      /* @__PURE__ */ b("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ b("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ i("img", { className: "bili-space-avatar", src: we(n.avatar), alt: n.name }) : /* @__PURE__ */ i("div", { className: "bili-space-avatar is-placeholder" }),
          /* @__PURE__ */ b("div", { className: "bili-space-meta", children: [
            /* @__PURE__ */ b("h1", { className: "t-title2", children: [
              (n == null ? void 0 : n.name) || t || "UP主空间",
              n != null && n.level ? /* @__PURE__ */ b("span", { className: "bili-lv-badge t-footnote", children: [
                "LV",
                n.level
              ] }) : null
            ] }),
            (n == null ? void 0 : n.officialTitle) && /* @__PURE__ */ i("div", { className: "t-caption bili-pink", children: n.officialTitle }),
            /* @__PURE__ */ i("p", { className: "t-body bili-secondary", children: (n == null ? void 0 : n.sign) || "这个人很懒，什么都没有写~" }),
            /* @__PURE__ */ b("div", { className: "bili-stat-strip t-caption", children: [
              /* @__PURE__ */ b("span", { children: [
                ke(n == null ? void 0 : n.fans),
                " 粉丝"
              ] }),
              /* @__PURE__ */ b("span", { children: [
                ke(n == null ? void 0 : n.likeNum),
                " 获赞"
              ] }),
              /* @__PURE__ */ b("span", { children: [
                (n == null ? void 0 : n.archiveCount) || o.length,
                " 投稿"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i(Ie, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ i(
          Z,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
            autoFocus: !0,
            onSelect: () => void de(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      a && o.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : o.length > 0 ? /* @__PURE__ */ b(He, { children: [
        /* @__PURE__ */ i(ot, { id: "bili-space-grid", columns: 4, children: o.map((x) => /* @__PURE__ */ i(
          ze,
          {
            aspect: "landscape",
            image: we(x.cover),
            title: x.title,
            subtitle: [x.view ? `${ke(x.view)}播放` : "", x.duration].filter(Boolean).join(" · "),
            badge: x.duration,
            onSelect: () => p(x)
          },
          x.id
        )) }),
        z && /* @__PURE__ */ i(Ie, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ i(Z, { variant: "glass", onSelect: () => void ee(S, J + 1, !0), children: a ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function Ni({
  items: e,
  currentTime: t,
  enabled: d,
  halfScreen: p,
  maxLanesFull: y = 10,
  maxLanesHalf: u = 5,
  scrollDurationSec: k = 7.8
}) {
  if (!d || !Array.isArray(e) || e.length === 0) return [];
  const S = Math.max(0, Number(t || 0)), s = p ? Math.max(1, u) : Math.max(1, y), n = 5, o = (p ? 40 : 74) / s, T = Math.max(0, S - k), J = S + 0.08, I = new Array(s).fill(-1), z = new Array(Math.max(2, Math.floor(s / 2))).fill(-1), O = [], a = Math.max(0, T - k);
  for (let Y = 0; Y < e.length; Y += 1) {
    const $ = e[Y];
    if ($.timeSec < a) continue;
    if ($.timeSec > J) break;
    const E = $.mode === 4 || $.mode === 5, ee = E ? 4 : k, de = $.timeSec <= S + 0.08 && $.timeSec + ee >= S;
    let A = 0;
    if (E) {
      let K = 0;
      for (let F = 0; F < z.length; F += 1) {
        if (z[F] <= $.timeSec) {
          K = F;
          break;
        }
        z[F] < z[K] && (K = F);
      }
      z[K] = $.timeSec + 3.8, A = $.mode === 4 && !p ? Math.max(0, s - 1 - K) : K;
    } else {
      const K = Math.min(2.6, Math.max(1.2, $.text.length * 0.14));
      let F = -1;
      for (let ne = 0; ne < s; ne += 1)
        if (I[ne] <= $.timeSec) {
          F = ne;
          break;
        }
      if (F === -1) {
        if (de)
          continue;
        F = Y % s;
      }
      I[F] = $.timeSec + K, A = F;
    }
    if (!de) continue;
    const _ = Math.max(0, S - $.timeSec), x = Math.min(1, _ / ee), B = Number((n + A * o).toFixed(2));
    O.push({
      id: $.id,
      text: $.text,
      colorHex: $.colorHex || "#ffffff",
      mode: $.mode,
      lane: A,
      totalLanes: s,
      topPercent: B,
      progress: x,
      durationSec: ee
    });
  }
  return O;
}
function Ci(e, t) {
  if (e.isActive === !1) return null;
  const d = typeof e.currentTime == "number" ? e.currentTime : e.position, p = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, y = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof d == "number" ? d : t,
    paused: p,
    rate: Math.max(0.25, y)
  };
}
const Mi = ({
  items: e,
  currentTime: t,
  enabled: d,
  halfScreen: p,
  mediaKey: y
}) => {
  const [u, k] = R(t), S = te({
    mediaTime: t,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), s = te({ value: t, changedAt: Date.now() });
  fe(() => {
    const c = typeof performance < "u" ? performance.now() : Date.now();
    S.current = {
      mediaTime: t,
      perfMs: c,
      paused: !1,
      rate: 1
    }, s.current = { value: t, changedAt: Date.now() }, k(t);
  }, [y]), fe(() => {
    if (Ge())
      return gt.onPlayerTick((c) => {
        const o = Ci(c, S.current.mediaTime);
        if (!o) return;
        const T = typeof performance < "u" ? performance.now() : Date.now();
        S.current = {
          mediaTime: o.mediaTime,
          perfMs: T,
          paused: o.paused,
          rate: o.rate
        };
      });
  }, []), fe(() => {
    if (Ge()) return;
    const c = typeof performance < "u" ? performance.now() : Date.now(), o = Date.now(), T = s.current;
    Math.abs(t - T.value) > 0.02 && (s.current = { value: t, changedAt: o }, S.current = {
      mediaTime: t,
      perfMs: c,
      paused: !1,
      rate: S.current.rate
    });
  }, [t]), fe(() => {
    if (!d || e.length === 0) return;
    let c = 0;
    const o = () => {
      const T = typeof performance < "u" ? performance.now() : Date.now(), J = S.current;
      let I = J.paused;
      !Ge() && Date.now() - s.current.changedAt > 650 && (I = !0);
      const z = I ? 0 : Math.max(0, (T - J.perfMs) / 1e3) * J.rate;
      k(J.mediaTime + z), c = requestAnimationFrame(o);
    };
    return c = requestAnimationFrame(o), () => cancelAnimationFrame(c);
  }, [d, e.length]);
  const n = Ae(
    () => Ni({
      items: e,
      currentTime: u,
      enabled: d,
      halfScreen: p
    }),
    [e, u, d, p]
  );
  return !d || n.length === 0 ? null : /* @__PURE__ */ i(
    "div",
    {
      className: `bili-dm-stage ${p ? "is-half" : "is-full"}`,
      "aria-hidden": "true",
      "data-danmaku-mode": p ? "half" : "full",
      children: n.map((c) => {
        if (c.mode === 4 || c.mode === 5)
          return /* @__PURE__ */ i(
            "span",
            {
              className: "bili-dm-item is-fixed",
              style: {
                top: `${c.topPercent}%`,
                color: c.colorHex,
                transform: "translate3d(-50%, 0, 0)"
              },
              children: c.text
            },
            c.id
          );
        const T = 102 - c.progress * 144;
        return /* @__PURE__ */ i(
          "span",
          {
            className: "bili-dm-item is-scroll",
            style: {
              top: `${c.topPercent}%`,
              color: c.colorHex,
              transform: `translate3d(${T.toFixed(3)}vw, 0, 0)`
            },
            children: c.text
          },
          c.id
        );
      })
    }
  );
};
function _i(e) {
  return `${e.bvid || ""}:${e.epId || ""}:${e.seasonId || ""}:${e.page || 1}:${e.cid || 0}:${e.url || ""}`;
}
function xi(e, t) {
  var u, k, S, s, n, c;
  const d = e.page || 1, p = lt(t), y = d > 1 ? (u = p.find((o) => o.page === d)) == null ? void 0 : u.cid : void 0;
  return {
    bvid: e.bvid || ((k = t == null ? void 0 : t.video) == null ? void 0 : k.bvid) || "",
    aid: e.aid || ((S = t == null ? void 0 : t.video) == null ? void 0 : S.aid) || 0,
    cid: e.cid || y || (d <= 1 ? (s = t == null ? void 0 : t.video) == null ? void 0 : s.cid : 0) || 0,
    epId: e.epId || ((n = t == null ? void 0 : t.video) == null ? void 0 : n.epId) || "",
    seasonId: e.seasonId || ((c = t == null ? void 0 : t.video) == null ? void 0 : c.seasonId) || ""
  };
}
const Ai = ({
  detail: e,
  target: t,
  onBack: d,
  onSwitchEpisodeOrVideo: p,
  onOpenUpSpace: y,
  onRequireLogin: u,
  onPatchDetail: k,
  actionHandleRef: S
}) => {
  const { toast: s } = Oe(), [n, c] = Kt(Ye), o = n.danmakuEnabled, T = n.danmakuHalfScreen, J = n.preferredQn || 80, I = _i(t), [z, O] = R({ key: I, data: null, loading: !0, error: null }), a = z.key === I ? z.data : null, Y = z.key === I ? z.loading : !0, $ = z.key === I ? z.error : null, [E, ee] = R([]), de = j((l) => l.startSeconds && l.startSeconds > 0 ? Math.floor(l.startSeconds) : !l.epId && !l.bvid && !l.seasonId && !l.aid && !l.cid ? 0 : Qt({
    bvid: l.bvid,
    aid: l.aid,
    cid: l.cid,
    epId: l.epId,
    seasonId: l.seasonId,
    page: l.page
  }), []), [A, _] = R(() => ({
    key: I,
    sec: de(t)
  })), x = A.key === I ? A.sec : de(t), [B, K] = R(x), F = te(x), ne = te(0), be = te(0), Se = te(0), Ne = te(Jt()), g = e == null ? void 0 : e.video, q = e == null ? void 0 : e.owner, h = e == null ? void 0 : e.relation, re = Ae(() => lt(e), [e]), Be = (e == null ? void 0 : e.related) || [], Ce = te({
    streamKey: "",
    title: "",
    hasRealTitle: !1
  }), Me = te(0), ue = t.page || 1, _e = Ae(
    () => {
      var l;
      return ue > 1 ? (l = re.find((v) => v.page === ue)) == null ? void 0 : l.cid : void 0;
    },
    [ue, re]
  ), pe = Ae(
    () => ({
      bvid: t.bvid || (a == null ? void 0 : a.bvid) || (g == null ? void 0 : g.bvid) || "",
      aid: t.aid || (a == null ? void 0 : a.aid) || (g == null ? void 0 : g.aid) || 0,
      cid: t.cid || (a == null ? void 0 : a.cid) || _e || (ue <= 1 ? g == null ? void 0 : g.cid : 0) || 0,
      epId: t.epId || (a == null ? void 0 : a.epId) || (g == null ? void 0 : g.epId) || "",
      seasonId: t.seasonId || (g == null ? void 0 : g.seasonId) || ""
    }),
    [
      t.bvid,
      t.aid,
      t.cid,
      t.epId,
      t.seasonId,
      ue,
      _e,
      a == null ? void 0 : a.bvid,
      a == null ? void 0 : a.aid,
      a == null ? void 0 : a.cid,
      a == null ? void 0 : a.epId,
      g == null ? void 0 : g.bvid,
      g == null ? void 0 : g.aid,
      g == null ? void 0 : g.cid,
      g == null ? void 0 : g.epId,
      g == null ? void 0 : g.seasonId
    ]
  ), Pe = te(pe);
  Pe.current = pe;
  const ye = te({
    streamKey: I,
    page: ue,
    ids: pe,
    video: g,
    ownerName: q == null ? void 0 : q.name,
    durationSec: (a == null ? void 0 : a.duration) || 0,
    timeSec: x,
    actualDurationSec: 0,
    flushedAtSec: null
  });
  fe(() => {
    ye.current.streamKey === I && (ye.current.ids = pe, ye.current.video = g, ye.current.ownerName = q == null ? void 0 : q.name, ye.current.durationSec = (a == null ? void 0 : a.duration) || 0);
  }, [I, pe, g, q == null ? void 0 : q.name, a == null ? void 0 : a.duration]);
  const V = pe.bvid, W = pe.aid, Le = pe.cid, f = pe.epId, L = j(
    async (l, v) => {
      const C = ++Me.current, ve = Pe.current;
      O((X) => ({
        key: I,
        data: X.key === I ? X.data : null,
        loading: !0,
        error: null
      }));
      try {
        const X = await Q.playUrl({
          bvid: ve.bvid || void 0,
          aid: ve.aid || void 0,
          cid: ve.cid || void 0,
          epId: ve.epId || void 0,
          seasonId: ve.seasonId || void 0,
          url: t.url || void 0,
          page: t.page || 1,
          qn: l
        });
        if (C !== Me.current) return;
        if (!X.ok || !X.videoUrl) {
          O({
            key: I,
            data: null,
            loading: !1,
            error: X.error || "无法解析该视频播放地址"
          });
          return;
        }
        if (typeof v == "number" && _({ key: I, sec: Math.max(0, Math.floor(v)) }), O({ key: I, data: X, loading: !1, error: null }), X.cid) {
          const Ue = await Q.danmaku({ cid: X.cid });
          C === Me.current && Ue.ok && Array.isArray(Ue.items) && ee(Ue.items);
        }
      } finally {
        C === Me.current && O(
          (X) => X.key === I && X.loading ? { ...X, loading: !1 } : X
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [I]
  ), P = j((l, v = !0) => {
    const { ids: C, page: ve, video: X, ownerName: Ue, durationSec: At, timeSec: Qe, actualDurationSec: Pt, flushedAtSec: ut } = l, Xe = Math.floor(Number(Qe) || 0);
    if (!(v && ut !== null && Xe === ut) && (C.aid && C.cid && Qe > 0 && (v && (l.flushedAtSec = Xe), Ne.current.report(C.aid, C.cid, Qe, v)), X && Qe > 2)) {
      const ft = Je({ ...C, page: ve });
      ft && pt({
        id: ft,
        bvid: C.bvid || void 0,
        cid: C.cid || void 0,
        page: ve > 1 ? ve : void 0,
        epId: C.epId || void 0,
        url: X.url,
        title: X.title,
        author: Ue,
        cover: X.cover,
        progressSec: Xe,
        durationSec: Math.floor(Pt || At || 0),
        updatedAt: Date.now()
      });
    }
  }, []), ie = j(
    (l = !0) => {
      P(ye.current, l);
    },
    [P]
  );
  fe(() => {
    var v;
    const l = de(t);
    return Ne.current.reset(), F.current = l, ne.current = 0, be.current = 0, Se.current = 0, ye.current = {
      streamKey: I,
      page: t.page || 1,
      ids: xi(t, e),
      video: e == null ? void 0 : e.video,
      ownerName: (v = e == null ? void 0 : e.owner) == null ? void 0 : v.name,
      durationSec: 0,
      timeSec: l,
      actualDurationSec: 0,
      flushedAtSec: null
    }, _({ key: I, sec: l }), K(l), ee([]), L(J), () => {
      P(ye.current, !0);
    };
  }, [I]);
  const D = j((l, v) => {
    F.current = l, v > 0 && (ne.current = v);
    const C = ye.current;
    C.timeSec = l, C.flushedAtSec = null, v > 0 && (C.actualDurationSec = v);
    const ve = Date.now();
    ve - Se.current >= 220 && (Se.current = ve, K(l));
    const X = C.ids;
    if (X.aid && X.cid && Ne.current.report(X.aid, X.cid, l, !1), C.video && ve - be.current >= 5e3 && l > 2) {
      be.current = ve;
      const Ue = Je({ ...X, page: C.page });
      Ue && pt({
        id: Ue,
        bvid: X.bvid || void 0,
        cid: X.cid || void 0,
        page: C.page > 1 ? C.page : void 0,
        epId: X.epId || void 0,
        url: C.video.url,
        title: C.video.title,
        author: C.ownerName,
        cover: C.video.cover,
        progressSec: Math.floor(l),
        durationSec: Math.floor(v || C.durationSec || 0),
        updatedAt: ve
      });
    }
  }, []), se = j(() => {
    const l = !o;
    return c((v) => ({ ...v, danmakuEnabled: l })), s(l ? "弹幕已开启" : "弹幕已关闭"), l;
  }, [o, c, s]), ge = j(() => {
    const l = !T;
    return c((v) => ({ ...v, danmakuHalfScreen: l })), s(l ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), l;
  }, [T, c, s]), xe = j(
    async (l, v) => {
      c((C) => ({ ...C, preferredQn: l })), s(`正在切换至 ${v}…`), await L(l, F.current);
    },
    [c, s, L]
  ), $e = j(async () => {
    if (!V) return;
    const l = !(h != null && h.liked), v = await Q.likeVideo(V, l);
    if (v.needLogin) {
      u();
      return;
    }
    v.ok ? (k((C) => ({
      ...C,
      relation: { ...C.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: l }
    })), s(l ? "已点赞支持 UP 主" : "已取消点赞")) : s(v.error || "点赞失败");
  }, [V, h == null ? void 0 : h.liked, u, k, s]), r = j(async () => {
    if (!V) return;
    const l = await Q.coinVideo(V, 1);
    if (l.needLogin) {
      u();
      return;
    }
    l.ok ? (k((v) => {
      var C;
      return {
        ...v,
        relation: {
          ...v.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((C = v.relation) == null ? void 0 : C.coinCount) || 0) + 1)
        }
      };
    }), s("投币成功 +1")) : s(l.error || "投币失败");
  }, [V, u, k, s]), M = j(async () => {
    if (!W) return;
    const l = !(h != null && h.favorited), v = await Q.favVideo(W, l);
    if (v.needLogin) {
      u();
      return;
    }
    v.ok ? (k((C) => ({
      ...C,
      relation: { ...C.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: l }
    })), s(l ? "已收藏" : "已取消收藏")) : s(v.error || "收藏失败");
  }, [W, h == null ? void 0 : h.favorited, u, k, s]), m = j(async () => {
    if (!V) return;
    const l = await Q.tripleVideo(V);
    if (l.needLogin) {
      u();
      return;
    }
    l.ok ? (k((v) => {
      var C;
      return {
        ...v,
        relation: {
          ...v.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((C = v.relation) == null ? void 0 : C.coinCount) || 0),
          favorited: !0
        }
      };
    }), s("⚡ 一键三连成功！")) : s(l.error || "一键三连失败");
  }, [V, u, k, s]), N = j(async () => {
    if (!(q != null && q.mid)) return;
    const l = !(h != null && h.following), v = await Q.followUser(q.mid, l);
    if (v.needLogin) {
      u();
      return;
    }
    v.ok ? (k((C) => ({
      ...C,
      relation: { ...C.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: l },
      owner: C.owner ? { ...C.owner, following: l } : C.owner
    })), s(l ? `已关注 ${q.name}` : `已取消关注 ${q.name}`)) : s(v.error || "操作失败");
  }, [q == null ? void 0 : q.mid, q == null ? void 0 : q.name, h == null ? void 0 : h.following, u, k, s]), w = Ae(() => {
    var v;
    const l = (v = a == null ? void 0 : a.qualities) == null ? void 0 : v.find((C) => C.qn === a.currentQn);
    return (l == null ? void 0 : l.label) || (a != null && a.currentQn ? `${a.currentQn}P` : "高清");
  }, [a]);
  fe(() => {
    if (S)
      return S.current = {
        toggleDanmaku: se,
        toggleHalfScreen: ge,
        setQualityByLabel: async (l) => {
          const C = ((a == null ? void 0 : a.qualities) || []).find((ve) => ve.label.toLowerCase().includes(l.toLowerCase()));
          return C ? (await xe(C.qn, C.label), !0) : !1;
        },
        like: $e,
        triple: m,
        getSnapshot: () => ({
          title: (g == null ? void 0 : g.title) || t.title || "",
          bvid: V,
          cid: (a == null ? void 0 : a.cid) || Le,
          currentQn: a == null ? void 0 : a.currentQn,
          qualities: ((a == null ? void 0 : a.qualities) || []).map((l) => l.label),
          danmakuEnabled: o,
          danmakuHalfScreen: T,
          currentTime: Math.floor(F.current)
        })
      }, () => {
        S.current = null;
      };
  }, [
    S,
    se,
    ge,
    a,
    xe,
    $e,
    m,
    g == null ? void 0 : g.title,
    t.title,
    V,
    Le,
    o,
    T
  ]);
  const U = Ae(() => {
    if (re.length === 0) return -1;
    if (f) {
      const v = re.findIndex((C) => C.epId === f || C.id === `ep${f}`);
      if (v >= 0) return v;
    }
    if (ue > 1) {
      const v = re.findIndex((C) => C.page === ue);
      if (v >= 0) return v;
    }
    const l = re.findIndex((v) => Le && v.cid === Le || V && v.bvid === V);
    return l >= 0 ? l : 0;
  }, [re, f, ue, Le, V]), oe = Ae(() => {
    if (re.length !== 0)
      return re.map((l, v) => ({
        id: l.id,
        title: l.title,
        subtitle: l.badge || l.duration,
        duration: l.durationSec,
        active: v === U,
        onSelect: () => {
          ie(!0), p({
            bvid: l.bvid || V,
            aid: l.aid || W,
            cid: l.cid,
            epId: l.epId,
            seasonId: t.seasonId || (g == null ? void 0 : g.seasonId),
            url: l.url,
            page: l.page,
            title: l.title
          });
        }
      }));
  }, [re, U, ie, p, V, W, t.seasonId, g == null ? void 0 : g.seasonId]), ae = Ae(() => {
    if (U < 0 || U + 1 >= re.length) return;
    const l = re[U + 1];
    return {
      title: l.title,
      subtitle: l.badge || "下一集",
      onPlayNext: () => {
        ie(!0), p({
          bvid: l.bvid || V,
          aid: l.aid || W,
          cid: l.cid,
          epId: l.epId,
          seasonId: t.seasonId || (g == null ? void 0 : g.seasonId),
          url: l.url,
          page: l.page,
          title: l.title
        });
      }
    };
  }, [U, re, ie, p, V, W, t.seasonId, g == null ? void 0 : g.seasonId]), he = Ae(
    () => [
      {
        id: "bili-danmaku",
        label: o ? "关闭弹幕" : "开启弹幕",
        icon: o ? /* @__PURE__ */ i(Nt, {}) : /* @__PURE__ */ i(ui, {}),
        active: o,
        onSelect: () => {
          se();
        }
      },
      {
        id: "bili-danmaku-half",
        label: T ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ i(mi, {}),
        active: T,
        onSelect: () => {
          ge();
        }
      },
      {
        id: "bili-like",
        label: h != null && h.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ i(nt, {}),
        active: !!(h != null && h.liked),
        onSelect: () => {
          $e();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ i(rt, {}),
        active: !!(h != null && h.liked && ((h == null ? void 0 : h.coinCount) || 0) > 0 && (h != null && h.favorited)),
        onSelect: () => {
          m();
        }
      }
    ],
    [
      o,
      T,
      h == null ? void 0 : h.liked,
      h == null ? void 0 : h.coinCount,
      h == null ? void 0 : h.favorited,
      se,
      ge,
      $e,
      m
    ]
  ), Re = Ae(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer: l }) => /* @__PURE__ */ b("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ i(Ee, { title: "清晰度与音画规格", footer: "高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）", children: ((a == null ? void 0 : a.qualities) || []).map((v) => /* @__PURE__ */ i(
            qe,
            {
              title: v.label,
              subtitle: [v.hdr ? "HDR" : "", v.dolby ? "杜比音效" : "", v.codecs || ""].filter(Boolean).join(" · ") || void 0,
              value: v.qn === (a == null ? void 0 : a.currentQn) ? "当前" : v.available === !1 ? "需登录/会员" : void 0,
              checked: v.qn === (a == null ? void 0 : a.currentQn),
              onSelect: () => {
                l(), xe(v.qn, v.label);
              }
            },
            v.qn
          )) }),
          /* @__PURE__ */ b(Ee, { title: "弹幕显示设置", children: [
            /* @__PURE__ */ i(mt, { title: "开启实时弹幕", checked: o, onToggle: () => se() }),
            /* @__PURE__ */ i(
              mt,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: T,
                onToggle: () => ge()
              }
            )
          ] })
        ] })
      },
      {
        id: "interact",
        label: "互动三连",
        render: ({ closeDrawer: l }) => /* @__PURE__ */ b("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ b(Ee, { title: "互动支持", children: [
            /* @__PURE__ */ i(
              qe,
              {
                title: "一键三连（点赞 + 投币 + 收藏）",
                icon: /* @__PURE__ */ i(rt, {}),
                checked: !!(h != null && h.liked && ((h == null ? void 0 : h.coinCount) || 0) > 0 && (h != null && h.favorited)),
                onSelect: () => void m()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: h != null && h.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ i(nt, {}),
                checked: !!(h != null && h.liked),
                onSelect: () => void $e()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ i(It, {}),
                value: h != null && h.coinCount ? `已投 ${h.coinCount} 枚` : void 0,
                onSelect: () => void r()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: h != null && h.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ i(wt, {}),
                checked: !!(h != null && h.favorited),
                onSelect: () => void M()
              }
            )
          ] }),
          q && q.mid > 0 && /* @__PURE__ */ b(Ee, { title: "UP 主", children: [
            /* @__PURE__ */ i(
              qe,
              {
                title: h != null && h.following ? `已关注 ${q.name}` : `关注 ${q.name}`,
                subtitle: `${ke(q.fans)} 粉丝`,
                icon: h != null && h.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
                checked: !!(h != null && h.following),
                onSelect: () => void N()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: `进入 ${q.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  l(), ie(!0), y(q.mid, q.name);
                }
              }
            )
          ] })
        ] })
      },
      ...Be.length > 0 ? [
        {
          id: "related",
          label: "相关推荐",
          render: ({ closeDrawer: l }) => /* @__PURE__ */ i("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ i(Ee, { title: "接下来播放推荐", children: Be.slice(0, 12).map((v) => /* @__PURE__ */ i(
            qe,
            {
              title: v.title,
              subtitle: [v.author, v.view ? `${ke(v.view)}播放` : "", v.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                l(), ie(!0), p({
                  bvid: v.bvid || v.id,
                  cid: v.cid,
                  aid: v.aid,
                  epId: v.epId,
                  seasonId: v.seasonId,
                  url: v.url,
                  title: v.title
                });
              }
            },
            v.id
          )) }) })
        }
      ] : []
    ],
    [
      a == null ? void 0 : a.qualities,
      a == null ? void 0 : a.currentQn,
      o,
      T,
      h,
      q,
      Be,
      xe,
      se,
      ge,
      m,
      $e,
      r,
      M,
      N,
      ie,
      y,
      p
    ]
  ), Ve = Y || !(a != null && a.videoUrl);
  if (Tt(() => (ie(!0), d(), !0), Ve), Ve)
    return /* @__PURE__ */ i("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ b("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ i("div", { className: "t-title3", children: Y ? "正在准备硬解播放流…" : $ || "播放准备失败" }),
      /* @__PURE__ */ b("p", { className: "t-body bili-secondary", children: [
        (g == null ? void 0 : g.title) || t.title || V || "哔哩哔哩视频",
        x > 0 ? ` · 将从 ${Wt(x)} 续播` : ""
      ] }),
      /* @__PURE__ */ b(Ie, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !Y && /* @__PURE__ */ i(Z, { variant: "solid", autoFocus: !0, onSelect: () => void L(J), children: "重试解析" }),
        /* @__PURE__ */ i(
          Z,
          {
            variant: "glass",
            icon: /* @__PURE__ */ i(je, {}),
            autoFocus: Y,
            onSelect: () => {
              ie(!0), d();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const H = U >= 0 ? re[U] : null, G = (g == null ? void 0 : g.title) || t.title || "", le = !!G, Fe = H && re.length > 1 ? `${G || V || "哔哩哔哩"} · ${H.title}` : G || V || "哔哩哔哩";
  (Ce.current.streamKey !== I || !Ce.current.title || !Ce.current.hasRealTitle && le) && (Ce.current = {
    streamKey: I,
    title: Fe,
    hasRealTitle: le
  });
  const De = Ce.current.title;
  return /* @__PURE__ */ i("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ i(
    jt,
    {
      src: ht(a.videoUrl),
      audioSrc: a.audioUrl ? ht(a.audioUrl) : void 0,
      headers: a.headers,
      preferNativeMpv: !0,
      title: De,
      subtitle: q != null && q.name ? `UP · ${q.name}` : (g == null ? void 0 : g.tname) || "哔哩哔哩",
      description: g == null ? void 0 : g.desc,
      metadataBadges: [
        w,
        a.mode === "dash" ? "DASH 硬解" : "MP4",
        o ? T ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: we((g == null ? void 0 : g.backdrop) || (g == null ? void 0 : g.cover)),
      startSeconds: x,
      episodes: oe,
      nextEpisode: ae,
      onTimeUpdate: D,
      onEnded: () => {
        ie(!0);
      },
      onBack: () => {
        ie(!0), d();
      },
      overlaySlot: /* @__PURE__ */ i(
        Mi,
        {
          items: E,
          currentTime: B,
          enabled: o,
          halfScreen: T,
          mediaKey: I
        }
      ),
      quickActions: he,
      extraTabs: Re
    }
  ) });
};
function xt(e) {
  if (!e || e.route !== "ai" && !e.command) return null;
  const t = e.command || {}, d = typeof t.tool == "string" ? t.tool.trim() : "";
  if (!d) return null;
  const p = t.args && typeof t.args == "object" && !Array.isArray(t.args) ? t.args : {};
  return { tool: d, args: p };
}
function We(e) {
  if (e.detailKey) return e.detailKey;
  const t = e.url ? Ke(e.url) : {}, d = e.id ? Ke(e.id) : {}, p = e.bvid ? Ke(e.bvid) : {}, y = e.seasonId || t.seasonId || d.seasonId, u = e.epId || t.epId || d.epId, k = e.bvid || t.bvid || d.bvid || p.bvid;
  return y ? `ss${y}` : u ? `ep${u}` : k || String(e.id || e.url || "");
}
const bt = ({ launch: e }) => {
  var ie, D, se, ge, xe, $e;
  const { exit: t, toast: d } = Oe(), p = Rt(), y = Ht({ key: "browse", kind: "browse" }), [u, k] = R({ loggedIn: !1 }), [S, s] = R("home"), [n, c] = R([]), [o, T] = R([]), [J, I] = R([]), [z, O] = R(!0), [a, Y] = R(!1), [$, E] = R(1), [ee, de] = R(!1), [A, _] = R(!1), [x, B] = R(""), [K, F] = R(!1), [ne, be] = R({}), Se = te(ne);
  Se.current = ne;
  const Ne = te(null), g = te(null), q = te(null), h = te(0), re = te(S);
  re.current = S;
  const Be = j(async () => {
    const r = await Q.userProfile();
    r && typeof r.loggedIn == "boolean" && k(r);
  }, []);
  fe(() => {
    Be();
  }, [Be]);
  const Ce = j(async (r, M = 1, m = !1) => {
    const N = ++h.current;
    m || (c([]), T([]), I([]), de(!1)), O(!0), Y(!1);
    try {
      if (r === "home") {
        const w = await Q.homeFeed(M);
        if (N !== h.current || re.current !== "home") return;
        if (w.ok) {
          const U = w.shelves && w.shelves.length > 0 ? w.shelves : Array.isArray(w.items) && w.items.length > 0 ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9", items: w.items }] : [];
          c(w.heroItems || []), T(U), I([]);
        }
      } else if (r === "popular") {
        const w = await Q.popularFeed(M, 24);
        if (N !== h.current || re.current !== "popular") return;
        if (w.ok) {
          c([]), T([]), E(M), de(!!w.hasMore);
          const U = w.items || [];
          I((oe) => {
            if (!m) return U;
            const ae = new Set(oe.map((he) => he.id));
            return [...oe, ...U.filter((he) => !ae.has(he.id))];
          });
        }
      } else if (r === "bangumi") {
        const w = await Q.bangumiFeed(M);
        if (N !== h.current || re.current !== "bangumi") return;
        if (w.ok) {
          const U = w.shelves && w.shelves.length > 0 ? w.shelves : Array.isArray(w.items) && w.items.length > 0 ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9", items: w.items }] : [];
          c(w.heroItems || []), T(U), I([]);
        }
      } else if (r === "dynamic") {
        const w = await Q.dynamicFeed(M);
        if (N !== h.current || re.current !== "dynamic") return;
        c([]), T([]), w.needLogin ? (Y(!0), I([])) : I(w.items || []);
      } else if (r === "history") {
        const w = await Q.historyFeed();
        if (N !== h.current || re.current !== "history") return;
        c([]), T([]), w.needLogin ? (Y(!0), I([])) : I(w.items || []);
      }
    } finally {
      N === h.current && O(!1);
    }
  }, []);
  fe(() => {
    Ce(S, 1, !1);
  }, [S, Ce]);
  const Me = j(
    async (r, M) => {
      be((N) => {
        var w;
        return {
          ...N,
          [r]: (w = N[r]) != null && w.detail ? N[r] : { detail: null, loading: !0, error: null }
        };
      });
      const m = await Q.videoDetail(M);
      return be((N) => ({
        ...N,
        [r]: {
          detail: m.ok ? m : null,
          loading: !1,
          error: m.ok ? null : m.error || "获取视频详情失败"
        }
      })), m;
    },
    []
  ), ue = j(
    (r) => {
      const M = typeof r == "string" ? r : r.url || r.bvid || r.id, m = Ke(M), N = typeof r == "object" && r.bvid || m.bvid, w = typeof r == "object" && r.epId || m.epId, U = typeof r == "object" && r.seasonId || m.seasonId, oe = typeof r == "object" ? r.url : M.startsWith("http") ? M : void 0, ae = We({
        seasonId: U,
        epId: w,
        bvid: N,
        id: typeof r == "object" ? r.id : M,
        url: oe
      });
      ae && (y.push({
        key: `detail-${ae}-${Date.now()}`,
        kind: "detail",
        mediaKey: ae,
        bvid: N,
        epId: w,
        seasonId: U,
        url: oe,
        page: m.page
      }), Me(ae, { bvid: N, epId: w, seasonId: U, id: ae, url: oe, page: m.page }));
    },
    [y, Me]
  ), _e = j(
    (r) => {
      var Re;
      const M = r.url || r.bvid || r.id || "", m = Ke(M), N = r.bvid || m.bvid, w = r.epId || m.epId, U = r.seasonId || m.seasonId, oe = r.page || m.page || 1, ae = r.startSeconds ?? m.t, he = We({
        detailKey: r.detailKey,
        seasonId: U,
        epId: w,
        bvid: N,
        id: r.id,
        url: r.url
      });
      he && (y.push({
        key: `play-${he}-${oe}-${Date.now()}`,
        kind: "play",
        mediaKey: he,
        bvid: N,
        aid: r.aid,
        cid: r.cid,
        epId: w,
        seasonId: U,
        url: r.url,
        page: oe,
        startSeconds: ae,
        title: r.title
      }), (Re = Se.current[he]) != null && Re.detail || Me(he, { bvid: N, epId: w, seasonId: U, id: he, url: r.url, page: oe }));
    },
    [y, Me]
  ), pe = j(
    (r, M) => {
      r && y.push({
        key: `space-${r}-${Date.now()}`,
        kind: "space",
        mid: r,
        name: M
      });
    },
    [y]
  ), Pe = j(
    (r, M) => {
      be((m) => {
        const N = m[r];
        return N != null && N.detail ? {
          ...m,
          [r]: { ...N, detail: M(N.detail) }
        } : m;
      });
    },
    []
  ), ye = j((r, M) => {
    be((m) => {
      var w, U;
      const N = { ...m };
      for (const [oe, ae] of Object.entries(N))
        ((U = (w = ae.detail) == null ? void 0 : w.owner) == null ? void 0 : U.mid) === r && (N[oe] = {
          ...ae,
          detail: {
            ...ae.detail,
            owner: { ...ae.detail.owner, following: M },
            relation: {
              ...ae.detail.relation || { liked: !1, coinCount: 0, favorited: !1, following: M },
              following: M
            }
          }
        });
      return N;
    });
  }, []), V = y.current, W = (V.kind === "detail" || V.kind === "play") && ((ie = ne[V.mediaKey]) == null ? void 0 : ie.detail) || null, Le = Ae(() => {
    var r, M;
    return V.kind === "play" ? null : {
      scene: "nas.browse",
      title: V.kind === "detail" ? ((r = W == null ? void 0 : W.video) == null ? void 0 : r.title) || "视频详情" : V.kind === "space" ? V.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: V.kind === "detail" ? (M = W == null ? void 0 : W.owner) == null ? void 0 : M.name : void 0
    };
  }, [V, W]);
  Bt(Le);
  const f = Ae(() => {
    if (J.length > 0) return J;
    const r = o.flatMap((M) => M.items);
    return [...n, ...r];
  }, [J, o, n]), L = te({
    currentRoute: V,
    currentDetail: W,
    visibleFeedItems: f,
    feedLoading: z,
    activeTab: S,
    user: u,
    loginOpen: K,
    searchOpen: A
  });
  L.current = {
    currentRoute: V,
    currentDetail: W,
    visibleFeedItems: f,
    feedLoading: z,
    activeTab: S,
    user: u,
    loginOpen: K,
    searchOpen: A
  };
  const P = j(
    async (r, M = {}) => {
      var N, w, U, oe, ae, he, Re, Ve;
      const m = L.current;
      if (r === "get_feed")
        return {
          ok: !0,
          route: m.currentRoute.kind || "browse",
          activeTab: m.activeTab,
          loggedIn: m.user.loggedIn,
          itemCount: m.visibleFeedItems.length,
          items: m.visibleFeedItems.slice(0, 12).map((H, G) => ({
            index: G,
            bvid: H.bvid || H.id,
            title: H.title,
            author: H.author
          })),
          detail: (N = m.currentDetail) != null && N.video ? {
            bvid: m.currentDetail.video.bvid,
            title: m.currentDetail.video.title,
            owner: (w = m.currentDetail.owner) == null ? void 0 : w.name,
            episodes: ((U = m.currentDetail.episodes) == null ? void 0 : U.length) || 0
          } : null,
          player: ((oe = g.current) == null ? void 0 : oe.getSnapshot()) || null
        };
      if (r === "open_up_space")
        return (he = (ae = m.currentDetail) == null ? void 0 : ae.owner) != null && he.mid ? (pe(m.currentDetail.owner.mid, m.currentDetail.owner.name), { ok: !0, mid: m.currentDetail.owner.mid, name: m.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (r === "follow_up") {
        const H = ((Ve = (Re = m.currentDetail) == null ? void 0 : Re.owner) == null ? void 0 : Ve.mid) || (m.currentRoute.kind === "space" ? m.currentRoute.mid : 0);
        if (!H) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const G = M.follow !== !1, le = await Q.followUser(H, G);
        return le.needLogin ? (F(!0), { ok: !1, needLogin: !0 }) : (le.ok && ye(H, G), le);
      }
      if (r === "switch_tab") {
        const H = String(M.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(H) ? (y.reset({ key: "browse", kind: "browse" }), _(!1), B(""), F(!1), s(H), { ok: !0, tabId: H }) : { ok: !1, error: `未知标签: ${H}` };
      }
      if (r === "search_videos") {
        const H = String(M.keyword || "").trim();
        if (!H) return { ok: !1, error: "缺少搜索关键词" };
        B(H), _(!0);
        const G = await Q.searchVideos(H, 1, "totalrank");
        return {
          ok: G.ok,
          keyword: H,
          items: (G.items || []).slice(0, 10).map((le, Fe) => ({
            index: Fe,
            bvid: le.bvid || le.id,
            title: le.title,
            author: le.author
          }))
        };
      }
      if (r === "open_video") {
        if (M.id) {
          const le = String(M.id).trim();
          return _e({ id: le, url: le.startsWith("http") ? le : void 0 }), { ok: !0, id: le };
        }
        let H = m.visibleFeedItems;
        if (H.length === 0 && m.feedLoading)
          return q.current = { ...M }, { ok: !0, pending: !0 };
        if (H.length === 0) {
          const le = await Q.homeFeed(1);
          if (le.ok) {
            const Fe = (le.shelves || []).flatMap((De) => De.items);
            H = [...le.heroItems || [], ...Fe];
          }
          if (H.length === 0) {
            const Fe = await Q.popularFeed(1, 12);
            Fe.ok && Array.isArray(Fe.items) && (H = Fe.items);
          }
        }
        let G;
        if (typeof M.index == "number" && H[M.index])
          G = H[M.index];
        else if (typeof M.title == "string" && M.title.trim()) {
          const le = M.title.trim().toLowerCase();
          G = H.find((Fe) => Fe.title.toLowerCase().includes(le));
        }
        return G ? (_e({
          url: G.url,
          bvid: G.bvid,
          epId: G.epId,
          seasonId: G.seasonId,
          cid: G.cid,
          aid: G.aid,
          title: G.title
        }), { ok: !0, bvid: G.bvid || G.id, title: G.title }) : { ok: !1, error: "未找到匹配的视频" };
      }
      if (r === "open_login_qr")
        return F(!0), { ok: !0 };
      if (r === "go_back")
        return m.loginOpen ? (F(!1), { ok: !0, action: "closed_login" }) : m.searchOpen ? (_(!1), B(""), { ok: !0, action: "closed_search" }) : y.canPop ? (y.pop(), { ok: !0, action: "popped_route" }) : (t(), { ok: !0, action: "exited_app" });
      if (r === "player_control") {
        const H = g.current;
        if (!H) return { ok: !1, error: "当前未处于播放界面" };
        const G = String(M.action || "");
        return G === "toggle_danmaku" ? { ok: !0, danmakuEnabled: H.toggleDanmaku() } : G === "half_danmaku" ? { ok: !0, danmakuHalfScreen: H.toggleHalfScreen() } : G === "set_quality" ? { ok: await H.setQualityByLabel(String(M.value || "1080P")) } : G === "like" ? (await H.like(), { ok: !0 }) : G === "triple_like" ? (await H.triple(), { ok: !0 }) : G === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${G}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${r}` };
    },
    [y, pe, ye, _e, t]
  );
  return fe(() => {
    const r = q.current;
    r && (f.length > 0 || !z) && (q.current = null, P("open_video", r));
  }, [f, z, P]), fe(() => {
    var M, m;
    if (!p) {
      Ne.current = null;
      return;
    }
    if (!e || e === Ne.current || !e.route && !e.command) return;
    Ne.current = e;
    const r = xt(e);
    if (r) {
      P(r.tool, r.args);
      return;
    }
    if (e.route === "play" && e.params) {
      _e({
        url: typeof e.params.url == "string" ? e.params.url : void 0,
        bvid: typeof e.params.bvid == "string" ? e.params.bvid : void 0,
        id: typeof e.params.id == "string" ? e.params.id : void 0,
        epId: typeof e.params.epId == "string" ? e.params.epId : void 0,
        seasonId: typeof e.params.seasonId == "string" ? e.params.seasonId : void 0,
        cid: typeof e.params.cid == "number" ? e.params.cid : void 0,
        aid: typeof e.params.aid == "number" ? e.params.aid : void 0,
        page: typeof e.params.page == "number" ? e.params.page : void 0,
        startSeconds: typeof e.params.startSeconds == "number" ? e.params.startSeconds : void 0,
        title: typeof e.params.title == "string" ? e.params.title : void 0
      });
      return;
    }
    if (e.route === "detail" && e.params) {
      const N = typeof e.params.epId == "string" ? `ep${e.params.epId.replace(/^ep/i, "")}` : "", w = typeof e.params.seasonId == "string" ? `ss${e.params.seasonId.replace(/^ss/i, "")}` : "", U = String(
        e.params.bvid || N || w || e.params.url || e.params.id || ""
      );
      U && ue(U);
      return;
    }
    if (e.route === "search") {
      const N = String(((M = e.params) == null ? void 0 : M.keyword) || "");
      B(N), _(!0);
      return;
    }
    if (e.route === "login") {
      F(!0);
      return;
    }
    if (e.route === "browse" && (_(!1), B(""), F(!1), y.reset({ key: "browse", kind: "browse" }), (m = e.params) != null && m.tabId)) {
      const N = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(N) && s(N);
    }
  }, [p, e, _e, ue, P, y]), Vt({
    route: V.kind === "play" ? "play" : V.kind === "detail" ? "detail" : V.kind === "space" ? "up_space" : "browse",
    activeTab: S,
    loggedIn: u.loggedIn,
    userName: u.name || null,
    searchOpen: A,
    loginOpen: K,
    detailTitle: ((D = W == null ? void 0 : W.video) == null ? void 0 : D.title) || null,
    detailBvid: ((se = W == null ? void 0 : W.video) == null ? void 0 : se.bvid) || null,
    upName: ((ge = W == null ? void 0 : W.owner) == null ? void 0 : ge.name) || (V.kind === "space" ? V.name : null) || null,
    upMid: ((xe = W == null ? void 0 : W.owner) == null ? void 0 : xe.mid) || (V.kind === "space" ? V.mid : null) || null,
    player: (($e = g.current) == null ? void 0 : $e.getSnapshot()) || null
  }), Te("get_feed", () => P("get_feed")), Te("open_up_space", () => P("open_up_space")), Te("follow_up", (r) => P("follow_up", r)), Te("switch_tab", (r) => P("switch_tab", r)), Te("search_videos", (r) => P("search_videos", r)), Te("open_video", (r) => P("open_video", r)), Te("open_login_qr", () => P("open_login_qr")), Te("go_back", () => P("go_back")), Te("player_control", (r) => P("player_control", r)), /* @__PURE__ */ b("div", { className: "bili-root", children: [
    /* @__PURE__ */ i(
      qt,
      {
        stack: y.stack,
        onPop: y.pop,
        renderScreen: (r) => {
          if (r.kind === "browse")
            return /* @__PURE__ */ i(
              bi,
              {
                activeTab: S,
                onTabChange: s,
                user: u,
                heroItems: n,
                shelves: o,
                gridItems: J,
                loading: z,
                needLogin: a,
                hasMorePopular: ee,
                onRefresh: () => void Ce(S, 1, !1),
                onLoadMorePopular: () => void Ce("popular", $ + 1, !0),
                onOpenSearch: () => {
                  B(""), _(!0);
                },
                onOpenLogin: () => F(!0),
                onOpenDetail: ue,
                onPlayDirectly: (m) => _e({
                  url: m.url,
                  bvid: m.bvid,
                  epId: m.epId,
                  seasonId: m.seasonId,
                  cid: m.cid,
                  aid: m.aid,
                  title: m.title
                })
              }
            );
          if (r.kind === "detail") {
            const m = ne[r.mediaKey] || { detail: null, loading: !0, error: null };
            return /* @__PURE__ */ i(
              Si,
              {
                detailRecord: m,
                onBack: y.pop,
                onPlay: (N, w) => {
                  var U, oe, ae, he, Re, Ve, H;
                  _e({
                    detailKey: r.mediaKey,
                    url: (w == null ? void 0 : w.url) || ((U = N.video) == null ? void 0 : U.url),
                    bvid: (w == null ? void 0 : w.bvid) || ((oe = N.video) == null ? void 0 : oe.bvid),
                    aid: (w == null ? void 0 : w.aid) || ((ae = N.video) == null ? void 0 : ae.aid),
                    cid: (w == null ? void 0 : w.cid) || ((he = N.video) == null ? void 0 : he.cid),
                    epId: (w == null ? void 0 : w.epId) || ((Re = N.video) == null ? void 0 : Re.epId),
                    seasonId: (Ve = N.video) == null ? void 0 : Ve.seasonId,
                    page: w == null ? void 0 : w.page,
                    title: (H = N.video) == null ? void 0 : H.title
                  });
                },
                onOpenRelated: ue,
                onOpenUpSpace: pe,
                onRequireLogin: () => F(!0),
                onPatchDetail: (N) => Pe(r.mediaKey, N)
              }
            );
          }
          if (r.kind === "space")
            return /* @__PURE__ */ i(
              Ii,
              {
                mid: r.mid,
                name: r.name,
                onBack: y.pop,
                onSelectVideo: ue,
                onFollowSynced: ye,
                onRequireLogin: () => F(!0)
              }
            );
          const M = ne[r.mediaKey];
          return /* @__PURE__ */ i(
            Ai,
            {
              detail: (M == null ? void 0 : M.detail) || null,
              target: {
                bvid: r.bvid,
                aid: r.aid,
                cid: r.cid,
                epId: r.epId,
                seasonId: r.seasonId,
                url: r.url,
                page: r.page,
                startSeconds: r.startSeconds,
                title: r.title
              },
              onBack: y.pop,
              onSwitchEpisodeOrVideo: (m) => {
                var oe;
                const N = m.seasonId || (m.epId ? r.seasonId : void 0), w = !!(N && (m.epId || m.page)), U = We({
                  detailKey: w ? r.mediaKey : void 0,
                  seasonId: N,
                  epId: m.epId,
                  bvid: m.bvid,
                  url: m.url
                });
                y.replace({
                  key: `play-${U}-${m.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: U,
                  bvid: m.bvid,
                  aid: m.aid,
                  cid: m.cid,
                  epId: m.epId,
                  seasonId: N,
                  url: m.url,
                  page: m.page,
                  startSeconds: 0,
                  title: m.title
                }), U && !((oe = Se.current[U]) != null && oe.detail) && Me(U, {
                  bvid: m.bvid,
                  epId: m.epId,
                  seasonId: N,
                  id: U,
                  url: m.url,
                  page: m.page
                });
              },
              onOpenUpSpace: pe,
              onRequireLogin: () => F(!0),
              onPatchDetail: (m) => Pe(r.mediaKey, m),
              actionHandleRef: g
            }
          );
        }
      }
    ),
    /* @__PURE__ */ i(
      vi,
      {
        open: A,
        initialKeyword: x,
        onClose: () => {
          _(!1), B("");
        },
        onSelectVideo: (r) => ue(r)
      }
    ),
    /* @__PURE__ */ i(
      yi,
      {
        open: K,
        user: u,
        onClose: () => F(!1),
        onAuthChanged: (r) => {
          k(r), r.loggedIn && (S === "dynamic" || S === "history") ? Ce(S, 1, !1) : r.loggedIn && d(`欢迎回来，${r.name || "B站用户"}`);
        }
      }
    )
  ] });
}, Pi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BilibiliApp: bt,
  default: bt,
  extractAiLaunchCommand: xt,
  resolveDetailKey: We
}, Symbol.toStringTag, { value: "Module" }));
export {
  $n as BILIBILI_AI_TOOL_NAMES,
  Fn as manifest
};
