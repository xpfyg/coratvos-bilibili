const yi = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", ki = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", wi = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: gt,
  FocusGroup: ve,
  FocusScope: vt,
  useFocusable: yt,
  useIsFocused: kt,
  useSystem: He,
  useIsAppActive: Si,
  useParallax: wt,
  useDesignUnit: St,
  spring: It,
  ease: Nt,
  duration: Ct,
  fade: Mt,
  stagger: _t,
  NativeBridge: ri,
  isNativeHost: Ke,
  CoraSpeech: xt,
  useSystemPrefs: Pt,
  updateSystemPrefs: At,
  triggerScreensaverNow: $t,
  getActiveProfile: Ft,
  getSystemPrefs: Lt,
  inferWallpaperKindFromUrl: Tt,
  useI18n: Bt,
  t: Ut,
  translate: Vt,
  getActiveLocale: Rt,
  resolveSystemLocale: Ht,
  localizeAppManifest: Et,
  localizeProfileName: Kt,
  registerAppI18n: qt,
  useAppI18n: jt,
  LOCALE_DESCRIPTORS: zt,
  LANGUAGE_CYCLE_ORDER: Ot,
  useCommercialEntitlement: Qt,
  getEntitlementSnapshot: Gt,
  validateProLicenseKey: Wt,
  generateProLicenseKey: Dt,
  hasProFeature: Jt,
  TRIAL_DAYS: Zt,
  PinPadSheet: Yt,
  useBack: Ii,
  useRemoteCommand: Xt,
  useRemoteProfile: Ni,
  useInputPassthrough: en,
  useRawKey: tn,
  useAIContext: Ci,
  useAIAction: Pe,
  TVScrollView: Ze,
  TVButton: G,
  TVTabs: je,
  Poster: Ve,
  Shelf: Ge,
  PosterGrid: Ye,
  TVCard: Qe,
  TVTextField: Mi,
  TVSection: Te,
  TVListRow: $e,
  TVToggleRow: ti,
  TVCycleRow: nn,
  Sheet: Xe,
  ProgressBar: an,
  TVNavigationStack: _i,
  useNavigationStack: xi,
  createAppStore: Pi,
  useAppStore: Ai,
  shallowEqual: sn,
  TVVideoPlayer: on,
  TVPlayerViewController: $i,
  usePlaybackProgress: rn,
  createProgressTracker: ln,
  useDrmAuth: cn,
  acquireUnderlaySurface: dn,
  releaseUnderlaySurface: un,
  resolveCachedImageUrl: li,
  resolveProxiedMediaUrl: Fi,
  QRCodeSVG: Li,
  encodeQRMatrix: pn,
  AudioSession: mn,
  useAudioSession: fn,
  useAudioTime: hn,
  AppAIRegistry: bn
} = wi;
async function ee(e, i = {}) {
  try {
    return await (await fetch("/api/app-rpc/bilibili", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ operation: e, params: i })
    })).json();
  } catch (d) {
    return { ok: !1, error: (d == null ? void 0 : d.message) || "网络请求失败" };
  }
}
const ze = Pi("bilibili", {
  danmakuEnabled: !0,
  danmakuHalfScreen: !1,
  preferredQn: 80,
  watchHistory: []
});
function ni(e) {
  ze.set((i) => {
    const w = (Array.isArray(i.watchHistory) ? i.watchHistory : []).filter((g) => g.id !== e.id);
    return {
      ...i,
      watchHistory: [e, ...w].slice(0, 48)
    };
  });
}
function ai(e) {
  const d = (ze.get().watchHistory || []).find((w) => w.id === e || w.bvid === e || w.epId === e);
  return !d || d.progressSec <= 5 || d.durationSec > 0 && d.progressSec >= d.durationSec - 12 ? 0 : Math.floor(d.progressSec);
}
function Be(e) {
  const i = String(e || "").trim();
  if (!i) return {};
  let d, w;
  try {
    if (i.includes("?")) {
      const v = new URL(i.startsWith("http") ? i : `https://www.bilibili.com${i.startsWith("/") ? "" : "/"}${i}`), S = Number(v.searchParams.get("p") || 0);
      S > 1 && (d = S);
      const l = Number(v.searchParams.get("t") || 0);
      l > 0 && (w = Math.floor(l));
    }
  } catch {
  }
  const g = i.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || i.match(/^(ep|ss)(\d+)$/i);
  if (g)
    return g[1].toLowerCase() === "ep" ? { epId: g[2], t: w } : { seasonId: g[2], t: w };
  const h = i.match(/(BV[0-9A-Za-z]+)/i);
  return h ? { bvid: h[1], page: d, t: w } : {};
}
function fe(e) {
  return e ? li(e) : "";
}
function si(e) {
  return e ? Ke() ? e : Fi(e) : "";
}
function de(e) {
  const i = Number(e || 0);
  return !Number.isFinite(i) || i <= 0 ? "0" : i >= 1e8 ? `${(i / 1e8).toFixed(1)}亿` : i >= 1e4 ? `${(i / 1e4).toFixed(1)}万` : String(Math.floor(i));
}
function Ti(e) {
  const i = Number(e || 0);
  if (!i) return "";
  const d = new Date(i * 1e3);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function Bi(e) {
  const i = Math.max(0, Math.floor(Number(e || 0))), d = Math.floor(i / 3600), w = Math.floor(i % 3600 / 60), g = i % 60, h = (v) => String(v).padStart(2, "0");
  return d > 0 ? `${d}:${h(w)}:${h(g)}` : `${h(w)}:${h(g)}`;
}
function Ui(e = ee, i = 1e4) {
  let d = 0, w = "", g = -1;
  return {
    async report(h, v, S, l = !1) {
      if (!h || !v) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(S) || 0)), m = `${h}:${v}`, r = Date.now();
      if (!l) {
        if (m === w && Math.abs(n - g) < 3) return { skipped: !0 };
        if (m === w && r - d < i) return { skipped: !0 };
      }
      return w = m, g = n, d = r, e("reportProgress", { aid: h, cid: v, progressSec: n });
    },
    reset() {
      d = 0, w = "", g = -1;
    }
  };
}
const E = {
  userProfile: () => ee("userProfile"),
  qrGenerate: () => ee("qrGenerate"),
  qrPoll: (e) => ee("qrPoll", { qrcodeKey: e }),
  logout: () => ee("logout"),
  homeFeed: (e = 1) => ee("homeFeed", { page: e }),
  popularFeed: (e = 1, i = 24) => ee("popularFeed", { page: e, pageSize: i }),
  bangumiFeed: (e = 1) => ee("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => ee("dynamicFeed", { page: e }),
  historyFeed: () => ee("historyFeed", {}),
  searchVideos: (e, i = 1, d = "totalrank") => ee("searchVideos", { keyword: e, page: i, order: d }),
  videoDetail: (e) => ee("videoDetail", e),
  videoComments: (e) => ee("videoComments", e),
  commentReplies: (e) => ee("commentReplies", e),
  playUrl: (e) => ee("playUrl", e),
  danmaku: (e) => ee("danmaku", e),
  reportProgress: (e) => ee("reportProgress", e),
  likeVideo: (e, i) => ee("likeVideo", { bvid: e, like: i }),
  coinVideo: (e, i = 1) => ee("coinVideo", { bvid: e, multiply: i }),
  favVideo: (e, i) => ee("favVideo", { aid: e, fav: i }),
  tripleVideo: (e) => ee(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, i) => ee("followUser", { mid: e, follow: i }),
  upSpace: (e) => ee("upSpace", e)
}, gn = [
  "get_feed",
  "open_up_space",
  "follow_up",
  "switch_tab",
  "search_videos",
  "open_video",
  "open_login_qr",
  "go_back",
  "player_control"
], vn = {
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
      { src: yi, depth: 0 },
      { src: ki, depth: 1 }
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
  topShelf: () => Promise.resolve().then(() => qi).then((e) => e.provider),
  entry: () => Promise.resolve().then(() => bt),
  ai: {
    summary: "哔哩哔哩 TV 原生大屏客户端：支持推荐/热门/番剧/动态/历史频道浏览、搜索、影视级详情页（一键三连/点赞/投币/收藏/评论/楼中楼/相关推荐）、UP 主空间、扫码登录以及系统播放器 DASH 4K/HDR/杜比硬解与实时弹幕控制。",
    getState: () => {
      const e = ze.get();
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
        handler(e, i) {
          return i.launch({ route: "browse" }), { ok: !0, launched: "browse" };
        }
      },
      {
        name: "open_up_space",
        description: "在视频详情页中进入当前 UP 主个人主页查看其投稿作品与粉丝数据",
        parameters: {},
        handler(e, i) {
          return i.launch({ route: "ai", command: { tool: "open_up_space" } }), { ok: !0, dispatched: "open_up_space" };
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
        handler(e, i) {
          return i.launch({ route: "ai", command: { tool: "follow_up", args: e } }), { ok: !0, dispatched: "follow_up" };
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
        handler(e, i) {
          const d = String(e.tabId || "home");
          return i.launch({ route: "browse", params: { tabId: d } }), { ok: !0, tabId: d };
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
        handler(e, i) {
          const d = String(e.keyword || "").trim();
          return i.launch({ route: "search", params: { keyword: d } }), { ok: !0, keyword: d };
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
        handler(e, i) {
          return e.id ? (i.launch({ route: "play", params: { id: String(e.id) } }), { ok: !0, id: String(e.id) }) : (i.launch({ route: "ai", command: { tool: "open_video", args: e } }), { ok: !0, dispatched: "open_video" });
        }
      },
      {
        name: "open_login_qr",
        description: "直接在应用内打开 B 站扫码登录弹窗二维码",
        parameters: {},
        handler(e, i) {
          return i.launch({ route: "login" }), { ok: !0, launched: "login" };
        }
      },
      {
        name: "go_back",
        description: "执行一次应用内返回（关闭弹窗/退出播放返回首页/回到桌面）",
        parameters: {},
        handler(e, i) {
          return i.exit(), { ok: !0 };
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
        handler(e, i) {
          return i.launch({ route: "ai", command: { tool: "player_control", args: e } }), { ok: !0, dispatched: "player_control" };
        }
      }
    ]
  }
}, ci = "coraos.bili.topshelf.v1";
function Vi(e) {
  if (!e) return "";
  const i = e.trim();
  return i.startsWith("//") ? `https:${i}` : i.startsWith("http://") ? i.replace("http://", "https://") : i;
}
function Ri(e) {
  const i = Number(e || 0);
  return !Number.isFinite(i) || i <= 0 ? "" : i >= 1e8 ? `${(i / 1e8).toFixed(1)}亿播放` : i >= 1e4 ? `${(i / 1e4).toFixed(1)}万播放` : `${i}播放`;
}
function Hi() {
  try {
    const e = localStorage.getItem(ci);
    if (!e) return [];
    const i = JSON.parse(e);
    if (Array.isArray(i.items) && i.items.length > 0 && Date.now() - (i.ts || 0) < 900 * 1e3)
      return i.items;
  } catch {
  }
  return [];
}
function Ei(e) {
  try {
    localStorage.setItem(ci, JSON.stringify({ ts: Date.now(), items: e }));
  } catch {
  }
}
const Ki = {
  async load() {
    var i;
    const e = Hi();
    if (e.length > 0)
      return { style: "carousel", items: e };
    try {
      const d = await ri.proxyFetch({
        url: "https://api.bilibili.com/x/web-interface/popular?ps=8&pn=1",
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://www.bilibili.com/"
        }
      });
      if (!d.ok || !d.body) return null;
      const w = JSON.parse(d.body);
      if (w.code !== 0 || !Array.isArray((i = w.data) == null ? void 0 : i.list)) return null;
      const g = w.data.list.filter((h) => h.bvid && h.title && h.pic).slice(0, 5).map((h) => {
        var n, m, r;
        const v = Vi(h.pic).replace(/@.*$/, ""), S = li(v), l = `https://www.bilibili.com/video/${h.bvid}`;
        return {
          id: h.bvid,
          title: h.title,
          meta: [
            (n = h.owner) != null && n.name ? `UP · ${h.owner.name}` : "",
            Ri((m = h.stat) == null ? void 0 : m.view),
            ((r = h.rcmd_reason) == null ? void 0 : r.content) || ""
          ].filter(Boolean),
          overview: h.desc || "哔哩哔哩全站热门精选",
          image: S,
          actionLabel: "立即观看",
          action: { appId: "bilibili", route: "play", params: { bvid: h.bvid, url: l, title: h.title } }
        };
      });
      return g.length === 0 ? null : (Ei(g), { style: "carousel", items: g });
    } catch {
      return null;
    }
  }
}, qi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: Ki
}, Symbol.toStringTag, { value: "Module" })), ji = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: Re, jsx: t, jsxs: f } = ji, zi = globalThis.__CORA_RUNTIME__.React, {
  Children: yn,
  Component: kn,
  Fragment: wn,
  PureComponent: Sn,
  StrictMode: In,
  Suspense: Nn,
  cloneElement: Cn,
  createContext: Mn,
  createElement: We,
  createRef: _n,
  forwardRef: di,
  isValidElement: xn,
  lazy: Pn,
  memo: An,
  startTransition: $n,
  useCallback: U,
  useContext: Fn,
  useDebugValue: Ln,
  useDeferredValue: Tn,
  useEffect: ce,
  useId: Bn,
  useImperativeHandle: Un,
  useInsertionEffect: Vn,
  useLayoutEffect: Rn,
  useMemo: Se,
  useReducer: Hn,
  useRef: le,
  useState: A,
  useSyncExternalStore: En,
  useTransition: Kn,
  version: qn
} = zi;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Oi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ui = (...e) => e.filter((i, d, w) => !!i && i.trim() !== "" && w.indexOf(i) === d).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Qi = {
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
const Gi = di(
  ({
    color: e = "currentColor",
    size: i = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: w,
    className: g = "",
    children: h,
    iconNode: v,
    ...S
  }, l) => We(
    "svg",
    {
      ref: l,
      ...Qi,
      width: i,
      height: i,
      stroke: e,
      strokeWidth: w ? Number(d) * 24 / Number(i) : d,
      className: ui("lucide", g),
      ...S
    },
    [
      ...v.map(([n, m]) => We(n, m)),
      ...Array.isArray(h) ? h : [h]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oe = (e, i) => {
  const d = di(
    ({ className: w, ...g }, h) => We(Gi, {
      ref: h,
      iconNode: i,
      className: ui(`lucide-${Oi(e)}`, w),
      ...g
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
const Ue = oe("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pi = oe("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mi = oe("Coins", [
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
const Wi = oe("Eye", [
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
const Di = oe("Flame", [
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
const Ji = oe("Info", [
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
const Zi = oe("LogOut", [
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
const Yi = oe("MessageSquareOff", [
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
const fi = oe("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hi = oe("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bi = oe("RefreshCw", [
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
const gi = oe("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xi = oe("ShieldCheck", [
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
const et = oe("SquareSplitVertical", [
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
const De = oe("ThumbsUp", [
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
const ei = oe("UserCheck", [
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
const ii = oe("UserPlus", [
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
const it = oe("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Je = oe("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), tt = [
  { id: "home", label: "精选推荐" },
  { id: "popular", label: "热门" },
  { id: "bangumi", label: "番剧影视" },
  { id: "dynamic", label: "关注动态" },
  { id: "history", label: "观看历史" }
], nt = ({
  activeTab: e,
  onTabChange: i,
  user: d,
  heroItems: w,
  shelves: g,
  gridItems: h,
  loading: v,
  needLogin: S,
  hasMorePopular: l,
  onRefresh: n,
  onLoadMorePopular: m,
  onOpenSearch: r,
  onOpenLogin: $,
  onOpenDetail: Q,
  onPlayDirectly: c
}) => {
  var F;
  const [K, V] = A(0), [q, W] = A(""), T = w.length > 0 ? w : [], P = T[K % Math.max(1, T.length)] || null, ae = Se(() => {
    var D;
    const M = q || (P == null ? void 0 : P.backdrop) || (P == null ? void 0 : P.cover) || ((D = h[0]) == null ? void 0 : D.backdrop) || "";
    return fe(M);
  }, [q, P, h]), Z = (e === "home" || e === "bangumi") && P !== null;
  return /* @__PURE__ */ f("div", { className: "bili-screen bili-browse-screen", children: [
    /* @__PURE__ */ f("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      ae && /* @__PURE__ */ t("img", { className: "bili-backdrop-img", src: ae, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim" }),
      /* @__PURE__ */ t("div", { className: "bili-pink-glow" })
    ] }),
    /* @__PURE__ */ f("header", { className: "bili-header", children: [
      /* @__PURE__ */ f("div", { className: "bili-brand", children: [
        /* @__PURE__ */ t("span", { className: "bili-brand-badge", children: "B" }),
        /* @__PURE__ */ t("span", { className: "t-callout bili-brand-name", children: "哔哩哔哩" })
      ] }),
      /* @__PURE__ */ t("div", { className: "bili-nav-pill glass-thin", children: /* @__PURE__ */ t(je, { id: "bili-main-tabs", items: tt, value: e, onChange: i, variant: "pill" }) }),
      /* @__PURE__ */ f(ve, { id: "bili-header-tools", className: "bili-header-tools", children: [
        /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(bi, {}), aiLabel: "刷新频道", onSelect: n }),
        /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(gi, {}), aiLabel: "搜索视频", onSelect: r, children: "搜索" }),
        /* @__PURE__ */ t(
          G,
          {
            variant: d.loggedIn ? "glass" : "solid",
            icon: d.loggedIn && d.avatar ? /* @__PURE__ */ t("img", { className: "bili-mini-avatar", src: fe(d.avatar), alt: "" }) : /* @__PURE__ */ t(it, {}),
            aiLabel: d.loggedIn ? d.name || "账号" : "扫码登录",
            onSelect: $,
            children: d.loggedIn ? d.name || "已登录" : "登录"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(Ze, { className: "bili-browse-scroll", maskTop: !0, children: [
      Z && P && /* @__PURE__ */ t("section", { className: "bili-hero-stage", children: /* @__PURE__ */ f("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ f("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ t("span", { className: "bili-pill is-pink", children: P.eyebrow || "哔哩哔哩精选" }),
          (F = P.badges) == null ? void 0 : F.map((M) => /* @__PURE__ */ t("span", { className: "bili-pill", children: M }, M))
        ] }),
        /* @__PURE__ */ t("h1", { className: "t-title2 bili-hero-title", children: P.title }),
        /* @__PURE__ */ t("p", { className: "t-body bili-hero-desc", children: [P.author ? `UP · ${P.author}` : "", P.stat, P.duration, P.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ f(ve, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ t(G, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(hi, {}), autoFocus: !0, onSelect: () => c(P), children: "立即播放" }),
          /* @__PURE__ */ t(G, { variant: "glass", size: "lg", icon: /* @__PURE__ */ t(Ji, {}), onSelect: () => Q(P), children: "视频详情" }),
          T.length > 1 && /* @__PURE__ */ f(
            G,
            {
              variant: "glass",
              size: "md",
              onSelect: () => V((M) => (M + 1) % T.length),
              children: [
                "下一条 (",
                K % T.length + 1,
                "/",
                T.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ t("div", { className: `bili-content-body ${Z ? "has-hero" : "no-hero"}`, children: v && g.length === 0 && h.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : S ? /* @__PURE__ */ f("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ t("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ t("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ t(ve, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "solid", size: "lg", autoFocus: !0, onSelect: $, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ t("div", { className: "bili-shelves-stack", children: g.map((M, D) => /* @__PURE__ */ t(Ge, { id: `bili-shelf-${e}-${M.id}`, title: M.title, children: M.items.map((R, J) => /* @__PURE__ */ t(
        Ve,
        {
          aspect: M.cardAspect === "2:3" || R.cardAspect === "2:3" ? "poster" : "landscape",
          image: fe(R.cover),
          title: R.title,
          subtitle: [R.subtitle, R.stat].filter(Boolean).join(" · "),
          badge: R.topBadge || R.duration,
          autoFocus: !Z && D === 0 && J === 0,
          onFocus: () => W(R.backdrop || R.cover),
          onSelect: () => Q(R)
        },
        R.id || `${M.id}-${J}`
      )) }, M.id)) }) : h.length > 0 ? /* @__PURE__ */ f(Re, { children: [
        /* @__PURE__ */ t("div", { className: "bili-grid-head", children: /* @__PURE__ */ t("h2", { className: "t-headline", children: e === "popular" ? "全站热门综合" : e === "dynamic" ? "关注动态更新" : "继续观看 · 历史记录" }) }),
        /* @__PURE__ */ t(Ye, { id: `bili-grid-${e}`, columns: 4, children: h.map((M, D) => /* @__PURE__ */ t(
          Ve,
          {
            aspect: "landscape",
            image: fe(M.cover),
            title: M.title,
            subtitle: [M.author, M.stat].filter(Boolean).join(" · "),
            badge: M.topBadge || M.duration,
            progress: M.progressSec && M.durationSec ? Math.min(1, M.progressSec / Math.max(1, M.durationSec)) : void 0,
            autoFocus: D === 0,
            onFocus: () => W(M.backdrop || M.cover),
            onSelect: () => Q(M)
          },
          M.id || `grid-${D}`
        )) }),
        e === "popular" && l && /* @__PURE__ */ t(ve, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", onSelect: m, children: v ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, at = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], st = ({ open: e, initialKeyword: i = "", onClose: d, onSelectVideo: w }) => {
  const [g, h] = A(i), [v, S] = A("totalrank"), [l, n] = A([]), [m, r] = A(!1), [$, Q] = A(""), [c, K] = A(1), [V, q] = A(!1), W = U(
    async (P, ae, Z = 1, F = !1) => {
      const M = P.trim();
      if (M) {
        r(!0);
        try {
          const D = await E.searchVideos(M, Z, ae), R = D.items || [];
          Q(M), K(Z), q(Z < Number(D.numPages || 1) && R.length > 0), n((J) => {
            if (!F) return R;
            const H = new Set(J.map((ne) => ne.id));
            return [...J, ...R.filter((ne) => !H.has(ne.id))];
          });
        } finally {
          r(!1);
        }
      }
    },
    []
  );
  return ce(() => {
    e && i && i.trim() && i.trim() !== $ && (h(i.trim()), W(i.trim(), v, 1, !1));
  }, [e, i, v, W, $]), /* @__PURE__ */ f(
    Xe,
    {
      id: "bili-search",
      open: e,
      onClose: d,
      title: "搜索哔哩哔哩",
      subtitle: "选中输入框后可用手机遥控器直接输入，或使用外接键盘搜索",
      size: "tall",
      children: [
        /* @__PURE__ */ f("div", { className: "bili-search-bar-row", children: [
          /* @__PURE__ */ t(
            Mi,
            {
              id: "bili-search-input",
              value: g,
              onChange: h,
              onSubmit: (P) => void W(P, v, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ t(gi, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ t(G, { variant: "solid", onSelect: () => void W(g, v, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ t("div", { className: "bili-search-orders", children: /* @__PURE__ */ t(je, { id: "bili-search-order", items: at, value: v, onChange: (P) => {
          S(P), g.trim() && W(g, P, 1, !1);
        }, variant: "pill" }) }),
        m && l.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : l.length > 0 ? /* @__PURE__ */ f(Re, { children: [
          /* @__PURE__ */ t(Ye, { id: "bili-search-grid", columns: 4, children: l.map((P) => /* @__PURE__ */ t(
            Ve,
            {
              aspect: "landscape",
              image: fe(P.cover),
              title: P.title,
              subtitle: [P.author, P.stat, P.duration].filter(Boolean).join(" · "),
              badge: P.duration || P.topBadge,
              onSelect: () => {
                d(), w(P);
              }
            },
            P.id
          )) }),
          V && /* @__PURE__ */ t(ve, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", onSelect: () => void W($, v, c + 1, !0), children: m ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : $ ? /* @__PURE__ */ f("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          $,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, ot = ({ open: e, user: i, onClose: d, onAuthChanged: w }) => {
  const { toast: g } = He(), [h, v] = A(""), [S, l] = A(""), [n, m] = A("请使用哔哩哔哩手机客户端扫描二维码"), [r, $] = A(!1), Q = le(null), c = U(() => {
    Q.current !== null && (clearInterval(Q.current), Q.current = null);
  }, []), K = U(async () => {
    c(), $(!0), m("正在生成登录二维码…");
    try {
      const q = await E.qrGenerate();
      if (!q.ok || !q.url || !q.qrcodeKey) {
        m(q.error || "生成二维码失败，请重试"), v(""), l("");
        return;
      }
      v(q.url), l(q.qrcodeKey), m("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      $(!1);
    }
  }, [c]);
  ce(() => {
    if (!e) {
      c();
      return;
    }
    return i.loggedIn || K(), c;
  }, [e, i.loggedIn, K, c]), ce(() => {
    if (!(!e || i.loggedIn || !S))
      return c(), Q.current = setInterval(async () => {
        const q = await E.qrPoll(S);
        if (!(!q.ok && q.code === -1))
          if (q.code === 0) {
            c();
            const W = q.profile || await E.userProfile();
            w(W.loggedIn ? W : { loggedIn: !0, name: "B站用户" }), g("哔哩哔哩账号登录成功"), d();
          } else q.code === 86090 ? m("已扫码，请在手机上点击确认登录") : q.code === 86038 && (m("二维码已过期，请点击刷新二维码"), c());
      }, 2e3), c;
  }, [e, i.loggedIn, S, c, w, d, g]);
  const V = U(async () => {
    await E.logout(), w({ loggedIn: !1 }), g("已退出哔哩哔哩登录");
  }, [w, g]);
  return /* @__PURE__ */ t(
    Xe,
    {
      id: "bili-login",
      open: e,
      onClose: d,
      title: i.loggedIn ? "哔哩哔哩账号" : "扫码登录哔哩哔哩",
      subtitle: i.loggedIn ? "已同步登录态与高画质权限" : "解锁 4K / HDR / 杜比视界、关注动态与一键三连",
      size: "auto",
      children: i.loggedIn ? /* @__PURE__ */ f("div", { className: "bili-login-logged", children: [
        /* @__PURE__ */ f("div", { className: "bili-login-profile", children: [
          i.avatar ? /* @__PURE__ */ t("img", { className: "bili-login-avatar", src: fe(i.avatar), alt: i.name || "用户" }) : /* @__PURE__ */ t("div", { className: "bili-login-avatar is-placeholder" }),
          /* @__PURE__ */ f("div", { className: "bili-login-meta", children: [
            /* @__PURE__ */ t("div", { className: "t-title3", children: i.name || "哔哩哔哩用户" }),
            /* @__PURE__ */ f("div", { className: "bili-login-badges", children: [
              i.vipLabel && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: i.vipLabel }),
              /* @__PURE__ */ f("span", { className: "bili-pill t-footnote", children: [
                /* @__PURE__ */ t(Xi, { className: "bili-inline-icon" }),
                " UID ",
                i.mid || "已验证"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ f(ve, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(Zi, {}), onSelect: () => void V(), children: "退出当前账号" }),
          /* @__PURE__ */ t(G, { variant: "solid", autoFocus: !0, onSelect: d, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ f("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ t("div", { className: "bili-qr-box", children: h ? /* @__PURE__ */ t(Li, { value: h, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ t("div", { className: "bili-qr-placeholder t-caption", children: r ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ f("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ t("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ t("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ f(ve, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ t(G, { variant: "solid", icon: /* @__PURE__ */ t(bi, {}), autoFocus: !0, onSelect: () => void K(), children: "刷新二维码" }),
            /* @__PURE__ */ t(G, { variant: "glass", onSelect: d, children: "稍后再说" })
          ] })
        ] })
      ] })
    }
  );
}, rt = [
  { id: "3", label: "热门评论" },
  { id: "2", label: "最新评论" }
], lt = ({
  detailRecord: e,
  onBack: i,
  onPlay: d,
  onOpenRelated: w,
  onOpenUpSpace: g,
  onRequireLogin: h,
  onPatchDetail: v
}) => {
  var pe, ie, Ne;
  const { toast: S } = He(), l = e.detail, n = l == null ? void 0 : l.video, m = l == null ? void 0 : l.owner, r = l == null ? void 0 : l.relation, [$, Q] = A("3"), [c, K] = A(!1), [V, q] = A(null), [W, T] = A([]), [P, ae] = A(1), [Z, F] = A(!1), [M, D] = A(!1);
  ce(() => {
    var s;
    (s = l == null ? void 0 : l.commentCursor) != null && s.mode && Q(l.commentCursor.mode === 2 ? "2" : "3");
  }, [(pe = l == null ? void 0 : l.video) == null ? void 0 : pe.bvid, (ie = l == null ? void 0 : l.commentCursor) == null ? void 0 : ie.mode]);
  const R = U(async () => {
    if (!(n != null && n.bvid)) return;
    const s = !(r != null && r.liked), I = await E.likeVideo(n.bvid, s);
    if (I.needLogin) {
      h();
      return;
    }
    I.ok ? (v((y) => ({
      ...y,
      relation: { ...y.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: s }
    })), S(s ? "已点赞支持 UP 主" : "已取消点赞")) : S(I.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, r == null ? void 0 : r.liked, h, v, S]), J = U(async () => {
    if (!(n != null && n.bvid)) return;
    const s = await E.coinVideo(n.bvid, 1);
    if (s.needLogin) {
      h();
      return;
    }
    s.ok ? (v((I) => {
      var y;
      return {
        ...I,
        relation: {
          ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((y = I.relation) == null ? void 0 : y.coinCount) || 0) + 1)
        }
      };
    }), S("投币成功 +1")) : S(s.error || "投币失败");
  }, [n == null ? void 0 : n.bvid, h, v, S]), H = U(async () => {
    if (!(n != null && n.aid)) return;
    const s = !(r != null && r.favorited), I = await E.favVideo(n.aid, s);
    if (I.needLogin) {
      h();
      return;
    }
    I.ok ? (v((y) => ({
      ...y,
      relation: { ...y.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: s }
    })), S(s ? "已加入默认收藏夹" : "已取消收藏")) : S(I.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, r == null ? void 0 : r.favorited, h, v, S]), ne = U(async () => {
    if (!(n != null && n.bvid)) return;
    const s = await E.tripleVideo(n.bvid);
    if (s.needLogin) {
      h();
      return;
    }
    s.ok ? (v((I) => {
      var y;
      return {
        ...I,
        relation: {
          ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((y = I.relation) == null ? void 0 : y.coinCount) || 0),
          favorited: !0
        }
      };
    }), S("⚡ 一键三连成功！")) : S(s.error || "一键三连失败");
  }, [n == null ? void 0 : n.bvid, h, v, S]), he = U(async () => {
    if (!(m != null && m.mid)) return;
    const s = !(r != null && r.following), I = await E.followUser(m.mid, s);
    if (I.needLogin) {
      h();
      return;
    }
    I.ok ? (v((y) => ({
      ...y,
      relation: { ...y.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: s },
      owner: y.owner ? { ...y.owner, following: s } : y.owner
    })), S(s ? `已关注 ${m.name}` : `已取消关注 ${m.name}`)) : S(I.error || "操作失败");
  }, [m == null ? void 0 : m.mid, m == null ? void 0 : m.name, r == null ? void 0 : r.following, h, v, S]), N = U(
    async (s) => {
      if (!(n != null && n.aid)) return;
      const I = s === "2" ? 2 : 3;
      Q(s), K(!0);
      try {
        const y = await E.videoComments({ oid: n.aid, mode: I, page: 1 });
        y.ok && v((be) => ({
          ...be,
          comments: y.comments,
          totalComments: y.totalCount,
          commentCursor: {
            hasMore: y.hasMore,
            nextOffset: y.nextOffset,
            nextPage: y.nextPage,
            sessionId: y.sessionId,
            mode: I
          }
        }));
      } finally {
        K(!1);
      }
    },
    [n == null ? void 0 : n.aid, v]
  ), B = U(async () => {
    var s;
    if (!(!(n != null && n.aid) || !((s = l == null ? void 0 : l.commentCursor) != null && s.hasMore) || c)) {
      K(!0);
      try {
        const I = l.commentCursor, y = await E.videoComments({
          oid: n.aid,
          mode: I.mode,
          page: I.nextPage,
          nextOffset: I.nextOffset,
          sessionId: I.sessionId
        });
        y.ok && v((be) => {
          const me = be.comments || [], Ce = new Set(me.map((j) => j.id));
          return {
            ...be,
            comments: [...me, ...y.comments.filter((j) => !Ce.has(j.id))],
            totalComments: y.totalCount || be.totalComments,
            commentCursor: {
              hasMore: y.hasMore,
              nextOffset: y.nextOffset,
              nextPage: y.nextPage,
              sessionId: y.sessionId,
              mode: I.mode
            }
          };
        });
      } finally {
        K(!1);
      }
    }
  }, [n == null ? void 0 : n.aid, l == null ? void 0 : l.commentCursor, c, v]), b = U(
    async (s) => {
      var I;
      if (q(s), T(s.subReplies || []), ae(1), F(s.subCount > (((I = s.subReplies) == null ? void 0 : I.length) || 0)), !(!(n != null && n.aid) || !s.id)) {
        D(!0);
        try {
          const y = await E.commentReplies({ oid: n.aid, rpid: s.id, page: 1 });
          y.ok && (T(y.replies), F(y.hasMore));
        } finally {
          D(!1);
        }
      }
    },
    [n == null ? void 0 : n.aid]
  ), se = U(async () => {
    if (!(n != null && n.aid) || !(V != null && V.id) || !Z || M) return;
    const s = P + 1;
    D(!0);
    try {
      const I = await E.commentReplies({ oid: n.aid, rpid: V.id, page: s });
      I.ok && (ae(s), F(I.hasMore), T((y) => {
        const be = new Set(y.map((me) => me.id));
        return [...y, ...I.replies.filter((me) => !be.has(me.id))];
      }));
    } finally {
      D(!1);
    }
  }, [n == null ? void 0 : n.aid, V == null ? void 0 : V.id, Z, M, P]);
  if (e.loading && !n)
    return /* @__PURE__ */ f("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(Ue, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!l || !l.ok || !n)
    return /* @__PURE__ */ f("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(Ue, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-empty-state t-callout", children: e.error || (l == null ? void 0 : l.error) || "获取视频详情失败" })
    ] });
  const Ie = fe(n.backdrop || n.cover), re = l.episodes || [], ke = l.related || [], ue = l.comments || [];
  return /* @__PURE__ */ f("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ f("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      Ie && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: Ie, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ f(Ze, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ f("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(Ue, {}), onSelect: i, children: "返回" }),
        /* @__PURE__ */ f("div", { className: "bili-detail-pills", children: [
          n.tname && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: n.tname }),
          n.rating && /* @__PURE__ */ t("span", { className: "bili-pill is-gold t-footnote", children: n.rating }),
          n.onlineTotal && /* @__PURE__ */ f("span", { className: "bili-pill t-footnote", children: [
            /* @__PURE__ */ t(Wi, { className: "bili-inline-icon" }),
            " ",
            n.onlineTotal,
            " 人正在看"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("section", { className: "bili-detail-hero", children: /* @__PURE__ */ f("div", { className: "bili-detail-info", children: [
        /* @__PURE__ */ t("h1", { className: "t-title2 bili-detail-title", children: n.title }),
        /* @__PURE__ */ f("div", { className: "bili-stat-strip t-caption", children: [
          /* @__PURE__ */ f("span", { children: [
            de(n.stat.view),
            " 播放"
          ] }),
          /* @__PURE__ */ f("span", { children: [
            de(n.stat.danmaku),
            " 弹幕"
          ] }),
          /* @__PURE__ */ f("span", { children: [
            de(n.stat.like),
            " 点赞"
          ] }),
          /* @__PURE__ */ f("span", { children: [
            de(n.stat.coin),
            " 投币"
          ] }),
          /* @__PURE__ */ f("span", { children: [
            de(n.stat.favorite),
            " 收藏"
          ] }),
          n.duration && /* @__PURE__ */ f("span", { children: [
            "时长 ",
            n.duration
          ] }),
          n.pubdate > 0 && /* @__PURE__ */ t("span", { children: Ti(n.pubdate) })
        ] }),
        n.desc && /* @__PURE__ */ t("p", { className: "t-body bili-detail-desc", children: n.desc }),
        n.tags.length > 0 && /* @__PURE__ */ t("div", { className: "bili-tag-row", children: n.tags.map((s) => /* @__PURE__ */ f("span", { className: "bili-tag-chip t-footnote", children: [
          "#",
          s
        ] }, s)) }),
        m && /* @__PURE__ */ f("div", { className: "bili-up-row", children: [
          /* @__PURE__ */ t(
            Qe,
            {
              variant: "glass",
              padding: "sm",
              className: "bili-up-card",
              aiLabel: `进入 ${m.name} 的主页`,
              onSelect: () => m.mid > 0 && g(m.mid, m.name),
              children: /* @__PURE__ */ f("div", { className: "bili-up-card-inner", children: [
                m.avatar ? /* @__PURE__ */ t("img", { className: "bili-up-avatar", src: fe(m.avatar), alt: m.name }) : /* @__PURE__ */ t("div", { className: "bili-up-avatar is-placeholder" }),
                /* @__PURE__ */ f("div", { className: "bili-up-text", children: [
                  /* @__PURE__ */ f("div", { className: "t-callout bili-up-name", children: [
                    m.name,
                    m.level ? /* @__PURE__ */ f("span", { className: "bili-lv-badge t-footnote", children: [
                      "LV",
                      m.level
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ t("div", { className: "t-footnote bili-secondary", children: [
                    m.fans ? `${de(m.fans)} 粉丝` : "",
                    m.archiveCount ? `${m.archiveCount} 投稿` : "",
                    m.officialTitle || ""
                  ].filter(Boolean).join(" · ") })
                ] })
              ] })
            }
          ),
          m.mid > 0 && /* @__PURE__ */ t(
            G,
            {
              variant: r != null && r.following ? "glass" : "solid",
              icon: r != null && r.following ? /* @__PURE__ */ t(ei, {}) : /* @__PURE__ */ t(ii, {}),
              onSelect: () => void he(),
              children: r != null && r.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ f(ve, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ t(G, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(hi, {}), autoFocus: !0, onSelect: () => d(l), children: "立即播放" }),
          l.kind === "ugc" && /* @__PURE__ */ f(Re, { children: [
            /* @__PURE__ */ t(
              G,
              {
                variant: "glass",
                size: "lg",
                active: !!(r != null && r.liked && ((r == null ? void 0 : r.coinCount) || 0) > 0 && (r != null && r.favorited)),
                icon: /* @__PURE__ */ t(Je, {}),
                onSelect: () => void ne(),
                children: "一键三连"
              }
            ),
            /* @__PURE__ */ t(
              G,
              {
                variant: "glass",
                active: !!(r != null && r.liked),
                icon: /* @__PURE__ */ t(De, {}),
                onSelect: () => void R(),
                children: r != null && r.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ t(
              G,
              {
                variant: "glass",
                active: ((r == null ? void 0 : r.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ t(mi, {}),
                onSelect: () => void J(),
                children: ((r == null ? void 0 : r.coinCount) || 0) > 0 ? `已投 ${r == null ? void 0 : r.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ t(
              G,
              {
                variant: "glass",
                active: !!(r != null && r.favorited),
                icon: /* @__PURE__ */ t(pi, {}),
                onSelect: () => void H(),
                children: r != null && r.favorited ? "已收藏" : "收藏"
              }
            )
          ] })
        ] })
      ] }) }),
      re.length > 0 && /* @__PURE__ */ t(Ge, { id: "bili-detail-episodes", title: `选集 / 分P（共 ${re.length} 集）`, children: re.map((s) => /* @__PURE__ */ f(
        Qe,
        {
          variant: "surface",
          active: !!s.active,
          className: "bili-ep-card",
          aiLabel: s.title,
          onSelect: () => d(l, s),
          children: [
            /* @__PURE__ */ t("div", { className: "bili-ep-badge t-footnote", children: s.badge || s.duration }),
            /* @__PURE__ */ t("div", { className: "t-caption bili-ep-title", children: s.title })
          ]
        },
        s.id
      )) }),
      ke.length > 0 && /* @__PURE__ */ t(Ge, { id: "bili-detail-related", title: "相关推荐", children: ke.map((s) => /* @__PURE__ */ t(
        Ve,
        {
          aspect: "landscape",
          image: fe(s.cover),
          title: s.title,
          subtitle: [s.author, s.view ? `${de(s.view)}播放` : ""].filter(Boolean).join(" · "),
          badge: s.duration,
          onSelect: () => w(s)
        },
        s.id
      )) }),
      /* @__PURE__ */ f("section", { className: "bili-comments-section", children: [
        /* @__PURE__ */ f("div", { className: "bili-comments-head", children: [
          /* @__PURE__ */ f("h2", { className: "t-headline", children: [
            /* @__PURE__ */ t(fi, { className: "bili-inline-icon" }),
            " 评论区（",
            de(l.totalComments || ue.length),
            "）"
          ] }),
          /* @__PURE__ */ t(
            je,
            {
              id: "bili-comment-sort",
              items: rt,
              value: $,
              onChange: (s) => void N(s),
              variant: "pill"
            }
          )
        ] }),
        ue.length > 0 ? /* @__PURE__ */ f(Re, { children: [
          /* @__PURE__ */ t(ve, { id: "bili-comments-grid", className: "bili-comments-grid", children: ue.map((s) => /* @__PURE__ */ f(
            Qe,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${s.user}: ${s.message}`,
              onSelect: () => void b(s),
              children: [
                /* @__PURE__ */ f("div", { className: "bili-comment-top", children: [
                  s.avatar ? /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: fe(s.avatar), alt: s.user }) : /* @__PURE__ */ t("div", { className: "bili-comment-avatar is-placeholder" }),
                  /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: s.user }),
                  s.isTop && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: "置顶" }),
                  s.upLiked && /* @__PURE__ */ t("span", { className: "bili-pill is-gold t-footnote", children: "UP觉得很赞" }),
                  /* @__PURE__ */ f("span", { className: "t-footnote bili-secondary bili-comment-likes", children: [
                    /* @__PURE__ */ t(Di, { className: "bili-inline-icon" }),
                    " ",
                    de(s.likeCount)
                  ] })
                ] }),
                /* @__PURE__ */ t("p", { className: "t-body bili-comment-msg", children: s.message }),
                /* @__PURE__ */ f("div", { className: "t-footnote bili-secondary bili-comment-foot", children: [
                  /* @__PURE__ */ t("span", { children: s.subCount > 0 ? `查看 ${s.subCount} 条回复` : "查看完整评论" }),
                  s.location && /* @__PURE__ */ f("span", { children: [
                    "IP属地：",
                    s.location
                  ] })
                ] })
              ]
            },
            s.id
          )) }),
          ((Ne = l.commentCursor) == null ? void 0 : Ne.hasMore) && /* @__PURE__ */ t(ve, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", onSelect: () => void B(), children: c ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: l.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ t(
      Xe,
      {
        id: "bili-comment-replies",
        open: V !== null,
        onClose: () => q(null),
        title: V ? `${V.user} 的评论` : "评论详情",
        subtitle: V ? `${de(V.likeCount)} 赞 · ${V.subCount} 条回复` : void 0,
        size: "tall",
        children: V && /* @__PURE__ */ f("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ t("div", { className: "bili-reply-root", children: /* @__PURE__ */ t("p", { className: "t-callout", children: V.message }) }),
          /* @__PURE__ */ t("div", { className: "bili-reply-list", children: W.map((s, I) => /* @__PURE__ */ f("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ f("div", { className: "bili-reply-head", children: [
              s.avatar && /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: fe(s.avatar), alt: s.user }),
              /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: s.user }),
              /* @__PURE__ */ f("span", { className: "t-footnote bili-secondary", children: [
                de(s.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ t("p", { className: "t-body bili-reply-msg", children: s.message })
          ] }, s.id || `sr-${I}`)) }),
          Z && /* @__PURE__ */ t(ve, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", autoFocus: !0, onSelect: () => void se(), children: M ? "加载回复中…" : "加载更多楼中楼回复" }) })
        ] })
      }
    )
  ] });
}, ct = [
  { id: "pubdate", label: "最新发布" },
  { id: "click", label: "最多播放" }
], dt = ({
  mid: e,
  name: i,
  onBack: d,
  onSelectVideo: w,
  onFollowSynced: g,
  onRequireLogin: h
}) => {
  var Z;
  const { toast: v } = He(), [S, l] = A("pubdate"), [n, m] = A(null), [r, $] = A([]), [Q, c] = A(1), [K, V] = A(!1), [q, W] = A(!0), T = U(
    async (F, M, D) => {
      W(!0);
      try {
        const R = await E.upSpace({ mid: e, name: i, order: F, page: M });
        if (R.ok) {
          R.profile && m(R.profile);
          const J = R.videos || [];
          c(M), V(!!R.hasMore), $((H) => {
            if (!D) return J;
            const ne = new Set(H.map((he) => he.id));
            return [...H, ...J.filter((he) => !ne.has(he.id))];
          });
        }
      } finally {
        W(!1);
      }
    },
    [e, i]
  );
  ce(() => {
    T(S, 1, !1);
  }, [S, T]);
  const P = U(async () => {
    const F = !((n == null ? void 0 : n.following) ?? !1), M = await E.followUser(e, F);
    if (M.needLogin) {
      h();
      return;
    }
    M.ok ? (m((D) => D && { ...D, following: F }), g(e, F), v(F ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : v(M.error || "操作失败");
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, g, h, v]), ae = fe((n == null ? void 0 : n.banner) || ((Z = r[0]) == null ? void 0 : Z.backdrop) || "");
  return /* @__PURE__ */ f("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ f("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      ae && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: ae, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ f(Ze, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ f("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(Ue, {}), onSelect: d, children: "返回" }),
        /* @__PURE__ */ t(
          je,
          {
            id: "bili-space-sort",
            items: ct,
            value: S,
            onChange: (F) => l(F),
            variant: "pill"
          }
        )
      ] }),
      /* @__PURE__ */ f("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ f("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ t("img", { className: "bili-space-avatar", src: fe(n.avatar), alt: n.name }) : /* @__PURE__ */ t("div", { className: "bili-space-avatar is-placeholder" }),
          /* @__PURE__ */ f("div", { className: "bili-space-meta", children: [
            /* @__PURE__ */ f("h1", { className: "t-title2", children: [
              (n == null ? void 0 : n.name) || i || "UP主空间",
              n != null && n.level ? /* @__PURE__ */ f("span", { className: "bili-lv-badge t-footnote", children: [
                "LV",
                n.level
              ] }) : null
            ] }),
            (n == null ? void 0 : n.officialTitle) && /* @__PURE__ */ t("div", { className: "t-caption bili-pink", children: n.officialTitle }),
            /* @__PURE__ */ t("p", { className: "t-body bili-secondary", children: (n == null ? void 0 : n.sign) || "这个人很懒，什么都没有写~" }),
            /* @__PURE__ */ f("div", { className: "bili-stat-strip t-caption", children: [
              /* @__PURE__ */ f("span", { children: [
                de(n == null ? void 0 : n.fans),
                " 粉丝"
              ] }),
              /* @__PURE__ */ f("span", { children: [
                de(n == null ? void 0 : n.likeNum),
                " 获赞"
              ] }),
              /* @__PURE__ */ f("span", { children: [
                (n == null ? void 0 : n.archiveCount) || r.length,
                " 投稿"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(ve, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ t(
          G,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ t(ei, {}) : /* @__PURE__ */ t(ii, {}),
            autoFocus: !0,
            onSelect: () => void P(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      q && r.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : r.length > 0 ? /* @__PURE__ */ f(Re, { children: [
        /* @__PURE__ */ t(Ye, { id: "bili-space-grid", columns: 4, children: r.map((F) => /* @__PURE__ */ t(
          Ve,
          {
            aspect: "landscape",
            image: fe(F.cover),
            title: F.title,
            subtitle: [F.view ? `${de(F.view)}播放` : "", F.duration].filter(Boolean).join(" · "),
            badge: F.duration,
            onSelect: () => w(F)
          },
          F.id
        )) }),
        K && /* @__PURE__ */ t(ve, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", onSelect: () => void T(S, Q + 1, !0), children: q ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function ut({
  items: e,
  currentTime: i,
  enabled: d,
  halfScreen: w,
  maxLanesFull: g = 10,
  maxLanesHalf: h = 5,
  scrollDurationSec: v = 7.8
}) {
  if (!d || !Array.isArray(e) || e.length === 0) return [];
  const S = Math.max(0, Number(i || 0)), l = w ? Math.max(1, h) : Math.max(1, g), n = 5, r = (w ? 40 : 74) / l, $ = Math.max(0, S - v), Q = S + 0.08, c = new Array(l).fill(-1), K = new Array(Math.max(2, Math.floor(l / 2))).fill(-1), V = [], q = Math.max(0, $ - v);
  for (let W = 0; W < e.length; W += 1) {
    const T = e[W];
    if (T.timeSec < q) continue;
    if (T.timeSec > Q) break;
    const P = T.mode === 4 || T.mode === 5, ae = P ? 4 : v, Z = T.timeSec <= S + 0.08 && T.timeSec + ae >= S;
    let F = 0;
    if (P) {
      let J = 0;
      for (let H = 0; H < K.length; H += 1) {
        if (K[H] <= T.timeSec) {
          J = H;
          break;
        }
        K[H] < K[J] && (J = H);
      }
      K[J] = T.timeSec + 3.8, F = T.mode === 4 && !w ? Math.max(0, l - 1 - J) : J;
    } else {
      const J = Math.min(2.6, Math.max(1.2, T.text.length * 0.14));
      let H = -1;
      for (let ne = 0; ne < l; ne += 1)
        if (c[ne] <= T.timeSec) {
          H = ne;
          break;
        }
      if (H === -1) {
        if (Z)
          continue;
        H = W % l;
      }
      c[H] = T.timeSec + J, F = H;
    }
    if (!Z) continue;
    const M = Math.max(0, S - T.timeSec), D = Math.min(1, M / ae), R = Number((n + F * r).toFixed(2));
    V.push({
      id: T.id,
      text: T.text,
      colorHex: T.colorHex || "#ffffff",
      mode: T.mode,
      lane: F,
      totalLanes: l,
      topPercent: R,
      progress: D,
      durationSec: ae
    });
  }
  return V;
}
function pt(e, i) {
  if (e.isActive === !1) return null;
  const d = typeof e.currentTime == "number" ? e.currentTime : e.position, w = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, g = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof d == "number" ? d : i,
    paused: w,
    rate: Math.max(0.25, g)
  };
}
const mt = ({
  items: e,
  currentTime: i,
  enabled: d,
  halfScreen: w,
  mediaKey: g
}) => {
  const [h, v] = A(i), S = le({
    mediaTime: i,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), l = le({ value: i, changedAt: Date.now() });
  ce(() => {
    const m = typeof performance < "u" ? performance.now() : Date.now();
    S.current = {
      mediaTime: i,
      perfMs: m,
      paused: !1,
      rate: 1
    }, l.current = { value: i, changedAt: Date.now() }, v(i);
  }, [g]), ce(() => {
    if (Ke())
      return ri.onPlayerTick((m) => {
        const r = pt(m, S.current.mediaTime);
        if (!r) return;
        const $ = typeof performance < "u" ? performance.now() : Date.now();
        S.current = {
          mediaTime: r.mediaTime,
          perfMs: $,
          paused: r.paused,
          rate: r.rate
        };
      });
  }, []), ce(() => {
    if (Ke()) return;
    const m = typeof performance < "u" ? performance.now() : Date.now(), r = Date.now(), $ = l.current;
    Math.abs(i - $.value) > 0.02 && (l.current = { value: i, changedAt: r }, S.current = {
      mediaTime: i,
      perfMs: m,
      paused: !1,
      rate: S.current.rate
    });
  }, [i]), ce(() => {
    if (!d || e.length === 0) return;
    let m = 0;
    const r = () => {
      const $ = typeof performance < "u" ? performance.now() : Date.now(), Q = S.current;
      let c = Q.paused;
      !Ke() && Date.now() - l.current.changedAt > 650 && (c = !0);
      const K = c ? 0 : Math.max(0, ($ - Q.perfMs) / 1e3) * Q.rate;
      v(Q.mediaTime + K), m = requestAnimationFrame(r);
    };
    return m = requestAnimationFrame(r), () => cancelAnimationFrame(m);
  }, [d, e.length]);
  const n = Se(
    () => ut({
      items: e,
      currentTime: h,
      enabled: d,
      halfScreen: w
    }),
    [e, h, d, w]
  );
  return !d || n.length === 0 ? null : /* @__PURE__ */ t(
    "div",
    {
      className: `bili-dm-stage ${w ? "is-half" : "is-full"}`,
      "aria-hidden": "true",
      "data-danmaku-mode": w ? "half" : "full",
      children: n.map((m) => {
        if (m.mode === 4 || m.mode === 5)
          return /* @__PURE__ */ t(
            "span",
            {
              className: "bili-dm-item is-fixed",
              style: {
                top: `${m.topPercent}%`,
                color: m.colorHex,
                transform: "translate3d(-50%, 0, 0)"
              },
              children: m.text
            },
            m.id
          );
        const $ = 102 - m.progress * 144;
        return /* @__PURE__ */ t(
          "span",
          {
            className: "bili-dm-item is-scroll",
            style: {
              top: `${m.topPercent}%`,
              color: m.colorHex,
              transform: `translate3d(${$.toFixed(3)}vw, 0, 0)`
            },
            children: m.text
          },
          m.id
        );
      })
    }
  );
};
function ft(e) {
  return `${e.bvid || ""}:${e.epId || ""}:${e.seasonId || ""}:${e.page || 1}:${e.cid || 0}:${e.url || ""}`;
}
const ht = ({
  detail: e,
  target: i,
  onBack: d,
  onSwitchEpisodeOrVideo: w,
  onOpenUpSpace: g,
  onRequireLogin: h,
  onPatchDetail: v,
  actionHandleRef: S
}) => {
  const { toast: l } = He(), [n, m] = Ai(ze), r = n.danmakuEnabled, $ = n.danmakuHalfScreen, Q = n.preferredQn || 80, [c, K] = A(null), [V, q] = A(!0), [W, T] = A(null), [P, ae] = A([]), [Z, F] = A(() => {
    if (i.startSeconds && i.startSeconds > 0) return Math.floor(i.startSeconds);
    const o = i.epId || i.bvid || i.seasonId || "";
    return o ? ai(o) : 0;
  }), [M, D] = A(Z), R = le(Z), J = le(0), H = le(0), ne = le(0), he = le(Ui()), N = e == null ? void 0 : e.video, B = e == null ? void 0 : e.owner, b = e == null ? void 0 : e.relation, se = (e == null ? void 0 : e.episodes) || [], Ie = (e == null ? void 0 : e.related) || [], re = ft(i), ke = le(re), ue = le(""), pe = le(0), ie = le({
    bvid: i.bvid || "",
    aid: i.aid || 0,
    cid: i.cid || 0,
    epId: i.epId || "",
    seasonId: i.seasonId || ""
  });
  ke.current !== re && (ke.current = re, ue.current = "", ie.current = {
    bvid: i.bvid || "",
    aid: i.aid || 0,
    cid: i.cid || 0,
    epId: i.epId || "",
    seasonId: i.seasonId || ""
  }), ie.current = {
    bvid: i.bvid || (c == null ? void 0 : c.bvid) || (N == null ? void 0 : N.bvid) || ie.current.bvid || "",
    aid: i.aid || (c == null ? void 0 : c.aid) || (N == null ? void 0 : N.aid) || ie.current.aid || 0,
    cid: i.cid || (c == null ? void 0 : c.cid) || (N == null ? void 0 : N.cid) || ie.current.cid || 0,
    epId: i.epId || (c == null ? void 0 : c.epId) || (N == null ? void 0 : N.epId) || ie.current.epId || "",
    seasonId: i.seasonId || (N == null ? void 0 : N.seasonId) || ie.current.seasonId || ""
  };
  const Ne = le({
    video: N,
    ownerName: B == null ? void 0 : B.name,
    durationSec: (c == null ? void 0 : c.duration) || 0
  });
  Ne.current = {
    video: N,
    ownerName: B == null ? void 0 : B.name,
    durationSec: (c == null ? void 0 : c.duration) || 0
  };
  const s = ie.current.bvid, I = ie.current.aid, y = ie.current.cid, be = ie.current.epId, me = i.page || 1;
  ce(() => {
    const o = i.startSeconds && i.startSeconds > 0 ? Math.floor(i.startSeconds) : ai(i.epId || i.bvid || i.seasonId || "");
    F(o), D(o), R.current = o, he.current.reset();
  }, [re, i.startSeconds, i.epId, i.bvid, i.seasonId]);
  const Ce = U(
    async (o, u) => {
      const x = ++pe.current, te = ie.current;
      q(!0), T(null);
      try {
        const ye = await E.playUrl({
          bvid: te.bvid || void 0,
          aid: te.aid || void 0,
          cid: te.cid || void 0,
          epId: te.epId || void 0,
          seasonId: te.seasonId || void 0,
          url: i.url || void 0,
          page: i.page || 1,
          qn: o
        });
        if (x !== pe.current) return;
        if (!ye.ok || !ye.videoUrl) {
          K(null), T(ye.error || "无法解析该视频播放地址");
          return;
        }
        if (typeof u == "number" && F(Math.max(0, Math.floor(u))), K(ye), ye.cid) {
          const Oe = await E.danmaku({ cid: ye.cid });
          x === pe.current && Oe.ok && Array.isArray(Oe.items) && ae(Oe.items);
        }
      } finally {
        x === pe.current && q(!1);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [re]
  );
  ce(() => {
    ae([]), Ce(Q);
  }, [re]);
  const j = U((o = !0) => {
    const u = ie.current, x = Ne.current, te = R.current;
    u.aid && u.cid && te > 0 && he.current.report(u.aid, u.cid, te, o), x.video && te > 2 && ni({
      id: u.epId || u.bvid || String(u.aid),
      bvid: u.bvid || void 0,
      epId: u.epId || void 0,
      url: x.video.url,
      title: x.video.title,
      author: x.ownerName,
      cover: x.video.cover,
      progressSec: Math.floor(te),
      durationSec: Math.floor(J.current || x.durationSec || 0),
      updatedAt: Date.now()
    });
  }, []);
  ce(() => () => {
    j(!0);
  }, [re, j]);
  const Ee = U((o, u) => {
    R.current = o, u > 0 && (J.current = u);
    const x = Date.now();
    x - ne.current >= 220 && (ne.current = x, D(o));
    const te = ie.current, ye = Ne.current;
    te.aid && te.cid && he.current.report(te.aid, te.cid, o, !1), ye.video && x - H.current >= 5e3 && o > 2 && (H.current = x, ni({
      id: te.epId || te.bvid || String(te.aid),
      bvid: te.bvid || void 0,
      epId: te.epId || void 0,
      url: ye.video.url,
      title: ye.video.title,
      author: ye.ownerName,
      cover: ye.video.cover,
      progressSec: Math.floor(o),
      durationSec: Math.floor(u || ye.durationSec || 0),
      updatedAt: x
    }));
  }, []), Me = U(() => {
    const o = !r;
    return m((u) => ({ ...u, danmakuEnabled: o })), l(o ? "弹幕已开启" : "弹幕已关闭"), o;
  }, [r, m, l]), _e = U(() => {
    const o = !$;
    return m((u) => ({ ...u, danmakuHalfScreen: o })), l(o ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), o;
  }, [$, m, l]), Fe = U(
    async (o, u) => {
      m((x) => ({ ...x, preferredQn: o })), l(`正在切换至 ${u}…`), await Ce(o, R.current);
    },
    [m, l, Ce]
  ), xe = U(async () => {
    if (!s) return;
    const o = !(b != null && b.liked), u = await E.likeVideo(s, o);
    if (u.needLogin) {
      h();
      return;
    }
    u.ok ? (v((x) => ({
      ...x,
      relation: { ...x.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: o }
    })), l(o ? "已点赞支持 UP 主" : "已取消点赞")) : l(u.error || "点赞失败");
  }, [s, b == null ? void 0 : b.liked, h, v, l]), Le = U(async () => {
    if (!s) return;
    const o = await E.coinVideo(s, 1);
    if (o.needLogin) {
      h();
      return;
    }
    o.ok ? (v((u) => {
      var x;
      return {
        ...u,
        relation: {
          ...u.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((x = u.relation) == null ? void 0 : x.coinCount) || 0) + 1)
        }
      };
    }), l("投币成功 +1")) : l(o.error || "投币失败");
  }, [s, h, v, l]), a = U(async () => {
    if (!I) return;
    const o = !(b != null && b.favorited), u = await E.favVideo(I, o);
    if (u.needLogin) {
      h();
      return;
    }
    u.ok ? (v((x) => ({
      ...x,
      relation: { ...x.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: o }
    })), l(o ? "已收藏" : "已取消收藏")) : l(u.error || "收藏失败");
  }, [I, b == null ? void 0 : b.favorited, h, v, l]), C = U(async () => {
    if (!s) return;
    const o = await E.tripleVideo(s);
    if (o.needLogin) {
      h();
      return;
    }
    o.ok ? (v((u) => {
      var x;
      return {
        ...u,
        relation: {
          ...u.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((x = u.relation) == null ? void 0 : x.coinCount) || 0),
          favorited: !0
        }
      };
    }), l("⚡ 一键三连成功！")) : l(o.error || "一键三连失败");
  }, [s, h, v, l]), p = U(async () => {
    if (!(B != null && B.mid)) return;
    const o = !(b != null && b.following), u = await E.followUser(B.mid, o);
    if (u.needLogin) {
      h();
      return;
    }
    u.ok ? (v((x) => ({
      ...x,
      relation: { ...x.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: o },
      owner: x.owner ? { ...x.owner, following: o } : x.owner
    })), l(o ? `已关注 ${B.name}` : `已取消关注 ${B.name}`)) : l(u.error || "操作失败");
  }, [B == null ? void 0 : B.mid, B == null ? void 0 : B.name, b == null ? void 0 : b.following, h, v, l]), k = Se(() => {
    var u;
    const o = (u = c == null ? void 0 : c.qualities) == null ? void 0 : u.find((x) => x.qn === c.currentQn);
    return (o == null ? void 0 : o.label) || (c != null && c.currentQn ? `${c.currentQn}P` : "高清");
  }, [c]);
  ce(() => {
    if (S)
      return S.current = {
        toggleDanmaku: Me,
        toggleHalfScreen: _e,
        setQualityByLabel: async (o) => {
          const x = ((c == null ? void 0 : c.qualities) || []).find((te) => te.label.toLowerCase().includes(o.toLowerCase()));
          return x ? (await Fe(x.qn, x.label), !0) : !1;
        },
        like: xe,
        triple: C,
        getSnapshot: () => ({
          title: (N == null ? void 0 : N.title) || i.title || "",
          bvid: s,
          cid: (c == null ? void 0 : c.cid) || y,
          currentQn: c == null ? void 0 : c.currentQn,
          qualities: ((c == null ? void 0 : c.qualities) || []).map((o) => o.label),
          danmakuEnabled: r,
          danmakuHalfScreen: $,
          currentTime: Math.floor(R.current)
        })
      }, () => {
        S.current = null;
      };
  }, [
    S,
    Me,
    _e,
    c,
    Fe,
    xe,
    C,
    N == null ? void 0 : N.title,
    i.title,
    s,
    y,
    r,
    $
  ]);
  const _ = Se(() => {
    if (se.length === 0) return -1;
    if (be) {
      const u = se.findIndex((x) => x.epId === be || x.id === `ep${be}`);
      if (u >= 0) return u;
    }
    if (me > 1) {
      const u = se.findIndex((x) => x.page === me);
      if (u >= 0) return u;
    }
    const o = se.findIndex((u) => y && u.cid === y || s && u.bvid === s);
    return o >= 0 ? o : 0;
  }, [se, be, me, y, s]), z = Se(() => {
    if (se.length !== 0)
      return se.map((o, u) => ({
        id: o.id,
        title: o.title,
        subtitle: o.badge || o.duration,
        duration: o.durationSec,
        active: u === _,
        onSelect: () => {
          j(!0), w({
            bvid: o.bvid || s,
            aid: o.aid || I,
            cid: o.cid,
            epId: o.epId,
            seasonId: i.seasonId || (N == null ? void 0 : N.seasonId),
            url: o.url,
            page: o.page,
            title: o.title
          });
        }
      }));
  }, [se, _, j, w, s, I, i.seasonId, N == null ? void 0 : N.seasonId]), X = Se(() => {
    if (_ < 0 || _ + 1 >= se.length) return;
    const o = se[_ + 1];
    return {
      title: o.title,
      subtitle: o.badge || "下一集",
      onPlayNext: () => {
        j(!0), w({
          bvid: o.bvid || s,
          aid: o.aid || I,
          cid: o.cid,
          epId: o.epId,
          seasonId: i.seasonId || (N == null ? void 0 : N.seasonId),
          url: o.url,
          page: o.page,
          title: o.title
        });
      }
    };
  }, [_, se, j, w, s, I, i.seasonId, N == null ? void 0 : N.seasonId]), Y = Se(
    () => [
      {
        id: "bili-danmaku",
        label: r ? "关闭弹幕" : "开启弹幕",
        icon: r ? /* @__PURE__ */ t(fi, {}) : /* @__PURE__ */ t(Yi, {}),
        active: r,
        onSelect: () => {
          Me();
        }
      },
      {
        id: "bili-danmaku-half",
        label: $ ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ t(et, {}),
        active: $,
        onSelect: () => {
          _e();
        }
      },
      {
        id: "bili-like",
        label: b != null && b.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ t(De, {}),
        active: !!(b != null && b.liked),
        onSelect: () => {
          xe();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ t(Je, {}),
        active: !!(b != null && b.liked && ((b == null ? void 0 : b.coinCount) || 0) > 0 && (b != null && b.favorited)),
        onSelect: () => {
          C();
        }
      }
    ],
    [
      r,
      $,
      b == null ? void 0 : b.liked,
      b == null ? void 0 : b.coinCount,
      b == null ? void 0 : b.favorited,
      Me,
      _e,
      xe,
      C
    ]
  ), ge = Se(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer: o }) => /* @__PURE__ */ f("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ t(Te, { title: "清晰度与音画规格", footer: "高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）", children: ((c == null ? void 0 : c.qualities) || []).map((u) => /* @__PURE__ */ t(
            $e,
            {
              title: u.label,
              subtitle: [u.hdr ? "HDR" : "", u.dolby ? "杜比音效" : "", u.codecs || ""].filter(Boolean).join(" · ") || void 0,
              value: u.qn === (c == null ? void 0 : c.currentQn) ? "当前" : u.available === !1 ? "需登录/会员" : void 0,
              checked: u.qn === (c == null ? void 0 : c.currentQn),
              onSelect: () => {
                o(), Fe(u.qn, u.label);
              }
            },
            u.qn
          )) }),
          /* @__PURE__ */ f(Te, { title: "弹幕显示设置", children: [
            /* @__PURE__ */ t(ti, { title: "开启实时弹幕", checked: r, onToggle: () => Me() }),
            /* @__PURE__ */ t(
              ti,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: $,
                onToggle: () => _e()
              }
            )
          ] })
        ] })
      },
      {
        id: "interact",
        label: "互动三连",
        render: ({ closeDrawer: o }) => /* @__PURE__ */ f("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ f(Te, { title: "互动支持", children: [
            /* @__PURE__ */ t(
              $e,
              {
                title: "一键三连（点赞 + 投币 + 收藏）",
                icon: /* @__PURE__ */ t(Je, {}),
                checked: !!(b != null && b.liked && ((b == null ? void 0 : b.coinCount) || 0) > 0 && (b != null && b.favorited)),
                onSelect: () => void C()
              }
            ),
            /* @__PURE__ */ t(
              $e,
              {
                title: b != null && b.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ t(De, {}),
                checked: !!(b != null && b.liked),
                onSelect: () => void xe()
              }
            ),
            /* @__PURE__ */ t(
              $e,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ t(mi, {}),
                value: b != null && b.coinCount ? `已投 ${b.coinCount} 枚` : void 0,
                onSelect: () => void Le()
              }
            ),
            /* @__PURE__ */ t(
              $e,
              {
                title: b != null && b.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ t(pi, {}),
                checked: !!(b != null && b.favorited),
                onSelect: () => void a()
              }
            )
          ] }),
          B && B.mid > 0 && /* @__PURE__ */ f(Te, { title: "UP 主", children: [
            /* @__PURE__ */ t(
              $e,
              {
                title: b != null && b.following ? `已关注 ${B.name}` : `关注 ${B.name}`,
                subtitle: `${de(B.fans)} 粉丝`,
                icon: b != null && b.following ? /* @__PURE__ */ t(ei, {}) : /* @__PURE__ */ t(ii, {}),
                checked: !!(b != null && b.following),
                onSelect: () => void p()
              }
            ),
            /* @__PURE__ */ t(
              $e,
              {
                title: `进入 ${B.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  o(), j(!0), g(B.mid, B.name);
                }
              }
            )
          ] })
        ] })
      },
      ...Ie.length > 0 ? [
        {
          id: "related",
          label: "相关推荐",
          render: ({ closeDrawer: o }) => /* @__PURE__ */ t("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ t(Te, { title: "接下来播放推荐", children: Ie.slice(0, 12).map((u) => /* @__PURE__ */ t(
            $e,
            {
              title: u.title,
              subtitle: [u.author, u.view ? `${de(u.view)}播放` : "", u.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                o(), j(!0), w({
                  bvid: u.bvid || u.id,
                  cid: u.cid,
                  aid: u.aid,
                  epId: u.epId,
                  seasonId: u.seasonId,
                  url: u.url,
                  title: u.title
                });
              }
            },
            u.id
          )) }) })
        }
      ] : []
    ],
    [
      c == null ? void 0 : c.qualities,
      c == null ? void 0 : c.currentQn,
      r,
      $,
      b,
      B,
      Ie,
      Fe,
      Me,
      _e,
      C,
      xe,
      Le,
      a,
      p,
      j,
      g,
      w
    ]
  ), we = V || !(c != null && c.videoUrl);
  if (Ii(() => (j(!0), d(), !0), we), we)
    return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ f("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ t("div", { className: "t-title3", children: V ? "正在准备硬解播放流…" : W || "播放准备失败" }),
      /* @__PURE__ */ f("p", { className: "t-body bili-secondary", children: [
        (N == null ? void 0 : N.title) || i.title || s || "哔哩哔哩视频",
        Z > 0 ? ` · 将从 ${Bi(Z)} 续播` : ""
      ] }),
      /* @__PURE__ */ f(ve, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !V && /* @__PURE__ */ t(G, { variant: "solid", autoFocus: !0, onSelect: () => void Ce(Q), children: "重试解析" }),
        /* @__PURE__ */ t(
          G,
          {
            variant: "glass",
            icon: /* @__PURE__ */ t(Ue, {}),
            autoFocus: V,
            onSelect: () => {
              j(!0), d();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const Ae = _ >= 0 ? se[_] : null, L = Ae && se.length > 1 ? `${(N == null ? void 0 : N.title) || i.title || ""} · ${Ae.title}` : (N == null ? void 0 : N.title) || i.title || s || "哔哩哔哩";
  ue.current || (ue.current = L);
  const O = ue.current;
  return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ t(
    $i,
    {
      src: si(c.videoUrl),
      audioSrc: c.audioUrl ? si(c.audioUrl) : void 0,
      headers: c.headers,
      preferNativeMpv: !0,
      title: O,
      subtitle: B != null && B.name ? `UP · ${B.name}` : (N == null ? void 0 : N.tname) || "哔哩哔哩",
      description: N == null ? void 0 : N.desc,
      metadataBadges: [
        k,
        c.mode === "dash" ? "DASH 硬解" : "MP4",
        r ? $ ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: fe((N == null ? void 0 : N.backdrop) || (N == null ? void 0 : N.cover)),
      startSeconds: Z,
      episodes: z,
      nextEpisode: X,
      onTimeUpdate: Ee,
      onEnded: () => {
        j(!0), X && X.onPlayNext();
      },
      onBack: () => {
        j(!0), d();
      },
      overlaySlot: /* @__PURE__ */ t(
        mt,
        {
          items: P,
          currentTime: M,
          enabled: r,
          halfScreen: $,
          mediaKey: re
        }
      ),
      quickActions: Y,
      extraTabs: ge
    }
  ) });
};
function vi(e) {
  if (!e || e.route !== "ai" && !e.command) return null;
  const i = e.command || {}, d = typeof i.tool == "string" ? i.tool.trim() : "";
  if (!d) return null;
  const w = i.args && typeof i.args == "object" && !Array.isArray(i.args) ? i.args : {};
  return { tool: d, args: w };
}
function qe(e) {
  if (e.detailKey) return e.detailKey;
  const i = e.url ? Be(e.url) : {}, d = e.id ? Be(e.id) : {}, w = e.bvid ? Be(e.bvid) : {}, g = e.seasonId || i.seasonId || d.seasonId, h = e.epId || i.epId || d.epId, v = e.bvid || i.bvid || d.bvid || w.bvid;
  return g ? `ss${g}` : h ? `ep${h}` : v || String(e.id || e.url || "");
}
const oi = ({ launch: e }) => {
  var Ee, Me, _e, Fe, xe, Le;
  const { exit: i, toast: d } = He(), w = Si(), g = xi({ key: "browse", kind: "browse" }), [h, v] = A({ loggedIn: !1 }), [S, l] = A("home"), [n, m] = A([]), [r, $] = A([]), [Q, c] = A([]), [K, V] = A(!0), [q, W] = A(!1), [T, P] = A(1), [ae, Z] = A(!1), [F, M] = A(!1), [D, R] = A(""), [J, H] = A(!1), [ne, he] = A({}), N = le(ne);
  N.current = ne;
  const B = le(null), b = le(null), se = le(null), Ie = U(async () => {
    const a = await E.userProfile();
    a && typeof a.loggedIn == "boolean" && v(a);
  }, []);
  ce(() => {
    Ie();
  }, [Ie]);
  const re = U(async (a, C = 1, p = !1) => {
    V(!0), W(!1);
    try {
      if (a === "home") {
        const k = await E.homeFeed(C);
        k.ok && (m(k.heroItems || []), $(k.shelves || []), c([]));
      } else if (a === "popular") {
        const k = await E.popularFeed(C, 24);
        if (k.ok) {
          m([]), $([]), P(C), Z(!!k.hasMore);
          const _ = k.items || [];
          c((z) => {
            if (!p) return _;
            const X = new Set(z.map((Y) => Y.id));
            return [...z, ..._.filter((Y) => !X.has(Y.id))];
          });
        }
      } else if (a === "bangumi") {
        const k = await E.bangumiFeed(C);
        k.ok && (m(k.heroItems || []), $(k.shelves || []), c([]));
      } else if (a === "dynamic") {
        const k = await E.dynamicFeed(C);
        m([]), $([]), k.needLogin ? (W(!0), c([])) : c(k.items || []);
      } else if (a === "history") {
        const k = await E.historyFeed();
        m([]), $([]), k.needLogin ? (W(!0), c([])) : c(k.items || []);
      }
    } finally {
      V(!1);
    }
  }, []);
  ce(() => {
    re(S, 1, !1);
  }, [S, re]);
  const ke = U(
    async (a, C) => {
      he((k) => {
        var _;
        return {
          ...k,
          [a]: (_ = k[a]) != null && _.detail ? k[a] : { detail: null, loading: !0, error: null }
        };
      });
      const p = await E.videoDetail(C);
      return he((k) => ({
        ...k,
        [a]: {
          detail: p.ok ? p : null,
          loading: !1,
          error: p.ok ? null : p.error || "获取视频详情失败"
        }
      })), p;
    },
    []
  ), ue = U(
    (a) => {
      const C = typeof a == "string" ? a : a.url || a.bvid || a.id, p = Be(C), k = typeof a == "object" && a.bvid || p.bvid, _ = typeof a == "object" && a.epId || p.epId, z = typeof a == "object" && a.seasonId || p.seasonId, X = typeof a == "object" ? a.url : C.startsWith("http") ? C : void 0, Y = qe({
        seasonId: z,
        epId: _,
        bvid: k,
        id: typeof a == "object" ? a.id : C,
        url: X
      });
      Y && (g.push({
        key: `detail-${Y}-${Date.now()}`,
        kind: "detail",
        mediaKey: Y,
        bvid: k,
        epId: _,
        seasonId: z,
        url: X,
        page: p.page
      }), ke(Y, { bvid: k, epId: _, seasonId: z, id: Y, url: X, page: p.page }));
    },
    [g, ke]
  ), pe = U(
    (a) => {
      var we;
      const C = a.url || a.bvid || a.id || "", p = Be(C), k = a.bvid || p.bvid, _ = a.epId || p.epId, z = a.seasonId || p.seasonId, X = a.page || p.page || 1, Y = a.startSeconds ?? p.t, ge = qe({
        detailKey: a.detailKey,
        seasonId: z,
        epId: _,
        bvid: k,
        id: a.id,
        url: a.url
      });
      ge && (g.push({
        key: `play-${ge}-${X}-${Date.now()}`,
        kind: "play",
        mediaKey: ge,
        bvid: k,
        aid: a.aid,
        cid: a.cid,
        epId: _,
        seasonId: z,
        url: a.url,
        page: X,
        startSeconds: Y,
        title: a.title
      }), (we = N.current[ge]) != null && we.detail || ke(ge, { bvid: k, epId: _, seasonId: z, id: ge, url: a.url, page: X }));
    },
    [g, ke]
  ), ie = U(
    (a, C) => {
      a && g.push({
        key: `space-${a}-${Date.now()}`,
        kind: "space",
        mid: a,
        name: C
      });
    },
    [g]
  ), Ne = U(
    (a, C) => {
      he((p) => {
        const k = p[a];
        return k != null && k.detail ? {
          ...p,
          [a]: { ...k, detail: C(k.detail) }
        } : p;
      });
    },
    []
  ), s = U((a, C) => {
    he((p) => {
      var _, z;
      const k = { ...p };
      for (const [X, Y] of Object.entries(k))
        ((z = (_ = Y.detail) == null ? void 0 : _.owner) == null ? void 0 : z.mid) === a && (k[X] = {
          ...Y,
          detail: {
            ...Y.detail,
            owner: { ...Y.detail.owner, following: C },
            relation: {
              ...Y.detail.relation || { liked: !1, coinCount: 0, favorited: !1, following: C },
              following: C
            }
          }
        });
      return k;
    });
  }, []), I = g.current, y = (I.kind === "detail" || I.kind === "play") && ((Ee = ne[I.mediaKey]) == null ? void 0 : Ee.detail) || null, be = Se(() => {
    var a, C;
    return I.kind === "play" ? null : {
      scene: "nas.browse",
      title: I.kind === "detail" ? ((a = y == null ? void 0 : y.video) == null ? void 0 : a.title) || "视频详情" : I.kind === "space" ? I.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: I.kind === "detail" ? (C = y == null ? void 0 : y.owner) == null ? void 0 : C.name : void 0
    };
  }, [I, y]);
  Ni(be);
  const me = Se(() => {
    if (Q.length > 0) return Q;
    const a = r.flatMap((C) => C.items);
    return [...n, ...a];
  }, [Q, r, n]), Ce = le({
    currentRoute: I,
    currentDetail: y,
    visibleFeedItems: me,
    feedLoading: K,
    activeTab: S,
    user: h,
    loginOpen: J,
    searchOpen: F
  });
  Ce.current = {
    currentRoute: I,
    currentDetail: y,
    visibleFeedItems: me,
    feedLoading: K,
    activeTab: S,
    user: h,
    loginOpen: J,
    searchOpen: F
  };
  const j = U(
    async (a, C = {}) => {
      var k, _, z, X, Y, ge, we, Ae;
      const p = Ce.current;
      if (a === "get_feed")
        return {
          ok: !0,
          route: p.currentRoute.kind || "browse",
          activeTab: p.activeTab,
          loggedIn: p.user.loggedIn,
          itemCount: p.visibleFeedItems.length,
          items: p.visibleFeedItems.slice(0, 12).map((L, O) => ({
            index: O,
            bvid: L.bvid || L.id,
            title: L.title,
            author: L.author
          })),
          detail: (k = p.currentDetail) != null && k.video ? {
            bvid: p.currentDetail.video.bvid,
            title: p.currentDetail.video.title,
            owner: (_ = p.currentDetail.owner) == null ? void 0 : _.name,
            episodes: ((z = p.currentDetail.episodes) == null ? void 0 : z.length) || 0
          } : null,
          player: ((X = b.current) == null ? void 0 : X.getSnapshot()) || null
        };
      if (a === "open_up_space")
        return (ge = (Y = p.currentDetail) == null ? void 0 : Y.owner) != null && ge.mid ? (ie(p.currentDetail.owner.mid, p.currentDetail.owner.name), { ok: !0, mid: p.currentDetail.owner.mid, name: p.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (a === "follow_up") {
        const L = ((Ae = (we = p.currentDetail) == null ? void 0 : we.owner) == null ? void 0 : Ae.mid) || (p.currentRoute.kind === "space" ? p.currentRoute.mid : 0);
        if (!L) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const O = C.follow !== !1, o = await E.followUser(L, O);
        return o.needLogin ? (H(!0), { ok: !1, needLogin: !0 }) : (o.ok && s(L, O), o);
      }
      if (a === "switch_tab") {
        const L = String(C.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(L) ? (g.reset({ key: "browse", kind: "browse" }), M(!1), H(!1), l(L), { ok: !0, tabId: L }) : { ok: !1, error: `未知标签: ${L}` };
      }
      if (a === "search_videos") {
        const L = String(C.keyword || "").trim();
        if (!L) return { ok: !1, error: "缺少搜索关键词" };
        R(L), M(!0);
        const O = await E.searchVideos(L, 1, "totalrank");
        return {
          ok: O.ok,
          keyword: L,
          items: (O.items || []).slice(0, 10).map((o, u) => ({
            index: u,
            bvid: o.bvid || o.id,
            title: o.title,
            author: o.author
          }))
        };
      }
      if (a === "open_video") {
        if (C.id) {
          const o = String(C.id).trim();
          return pe({ id: o, url: o.startsWith("http") ? o : void 0 }), { ok: !0, id: o };
        }
        let L = p.visibleFeedItems;
        if (L.length === 0 && p.feedLoading)
          return se.current = { ...C }, { ok: !0, pending: !0 };
        if (L.length === 0) {
          const o = await E.homeFeed(1);
          if (o.ok) {
            const u = (o.shelves || []).flatMap((x) => x.items);
            L = [...o.heroItems || [], ...u];
          }
          if (L.length === 0) {
            const u = await E.popularFeed(1, 12);
            u.ok && Array.isArray(u.items) && (L = u.items);
          }
        }
        let O;
        if (typeof C.index == "number" && L[C.index])
          O = L[C.index];
        else if (typeof C.title == "string" && C.title.trim()) {
          const o = C.title.trim().toLowerCase();
          O = L.find((u) => u.title.toLowerCase().includes(o));
        }
        return O ? (pe({
          url: O.url,
          bvid: O.bvid,
          epId: O.epId,
          seasonId: O.seasonId,
          cid: O.cid,
          aid: O.aid,
          title: O.title
        }), { ok: !0, bvid: O.bvid || O.id, title: O.title }) : { ok: !1, error: "未找到匹配的视频" };
      }
      if (a === "open_login_qr")
        return H(!0), { ok: !0 };
      if (a === "go_back")
        return p.loginOpen ? (H(!1), { ok: !0, action: "closed_login" }) : p.searchOpen ? (M(!1), { ok: !0, action: "closed_search" }) : g.canPop ? (g.pop(), { ok: !0, action: "popped_route" }) : (i(), { ok: !0, action: "exited_app" });
      if (a === "player_control") {
        const L = b.current;
        if (!L) return { ok: !1, error: "当前未处于播放界面" };
        const O = String(C.action || "");
        return O === "toggle_danmaku" ? { ok: !0, danmakuEnabled: L.toggleDanmaku() } : O === "half_danmaku" ? { ok: !0, danmakuHalfScreen: L.toggleHalfScreen() } : O === "set_quality" ? { ok: await L.setQualityByLabel(String(C.value || "1080P")) } : O === "like" ? (await L.like(), { ok: !0 }) : O === "triple_like" ? (await L.triple(), { ok: !0 }) : O === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${O}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${a}` };
    },
    [g, ie, s, pe, i]
  );
  return ce(() => {
    const a = se.current;
    a && (me.length > 0 || !K) && (se.current = null, j("open_video", a));
  }, [me, K, j]), ce(() => {
    var C, p;
    if (!w) {
      B.current = null;
      return;
    }
    if (!e || e === B.current || !e.route && !e.command) return;
    B.current = e;
    const a = vi(e);
    if (a) {
      j(a.tool, a.args);
      return;
    }
    if (e.route === "play" && e.params) {
      pe({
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
      const k = typeof e.params.epId == "string" ? `ep${e.params.epId.replace(/^ep/i, "")}` : "", _ = typeof e.params.seasonId == "string" ? `ss${e.params.seasonId.replace(/^ss/i, "")}` : "", z = String(
        e.params.bvid || k || _ || e.params.url || e.params.id || ""
      );
      z && ue(z);
      return;
    }
    if (e.route === "search") {
      const k = String(((C = e.params) == null ? void 0 : C.keyword) || "");
      R(k), M(!0);
      return;
    }
    if (e.route === "login") {
      H(!0);
      return;
    }
    if (e.route === "browse" && (M(!1), H(!1), g.reset({ key: "browse", kind: "browse" }), (p = e.params) != null && p.tabId)) {
      const k = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(k) && l(k);
    }
  }, [w, e, pe, ue, j, g]), Ci({
    route: I.kind === "play" ? "play" : I.kind === "detail" ? "detail" : I.kind === "space" ? "up_space" : "browse",
    activeTab: S,
    loggedIn: h.loggedIn,
    userName: h.name || null,
    searchOpen: F,
    loginOpen: J,
    detailTitle: ((Me = y == null ? void 0 : y.video) == null ? void 0 : Me.title) || null,
    detailBvid: ((_e = y == null ? void 0 : y.video) == null ? void 0 : _e.bvid) || null,
    upName: ((Fe = y == null ? void 0 : y.owner) == null ? void 0 : Fe.name) || (I.kind === "space" ? I.name : null) || null,
    upMid: ((xe = y == null ? void 0 : y.owner) == null ? void 0 : xe.mid) || (I.kind === "space" ? I.mid : null) || null,
    player: ((Le = b.current) == null ? void 0 : Le.getSnapshot()) || null
  }), Pe("get_feed", () => j("get_feed")), Pe("open_up_space", () => j("open_up_space")), Pe("follow_up", (a) => j("follow_up", a)), Pe("switch_tab", (a) => j("switch_tab", a)), Pe("search_videos", (a) => j("search_videos", a)), Pe("open_video", (a) => j("open_video", a)), Pe("open_login_qr", () => j("open_login_qr")), Pe("go_back", () => j("go_back")), Pe("player_control", (a) => j("player_control", a)), /* @__PURE__ */ f("div", { className: "bili-root", children: [
    /* @__PURE__ */ t(
      _i,
      {
        stack: g.stack,
        onPop: g.pop,
        renderScreen: (a) => {
          if (a.kind === "browse")
            return /* @__PURE__ */ t(
              nt,
              {
                activeTab: S,
                onTabChange: l,
                user: h,
                heroItems: n,
                shelves: r,
                gridItems: Q,
                loading: K,
                needLogin: q,
                hasMorePopular: ae,
                onRefresh: () => void re(S, 1, !1),
                onLoadMorePopular: () => void re("popular", T + 1, !0),
                onOpenSearch: () => M(!0),
                onOpenLogin: () => H(!0),
                onOpenDetail: ue,
                onPlayDirectly: (p) => pe({
                  url: p.url,
                  bvid: p.bvid,
                  epId: p.epId,
                  seasonId: p.seasonId,
                  cid: p.cid,
                  aid: p.aid,
                  title: p.title
                })
              }
            );
          if (a.kind === "detail") {
            const p = ne[a.mediaKey] || { detail: null, loading: !0, error: null };
            return /* @__PURE__ */ t(
              lt,
              {
                detailRecord: p,
                onBack: g.pop,
                onPlay: (k, _) => {
                  var z, X, Y, ge, we, Ae, L;
                  pe({
                    detailKey: a.mediaKey,
                    url: (_ == null ? void 0 : _.url) || ((z = k.video) == null ? void 0 : z.url),
                    bvid: (_ == null ? void 0 : _.bvid) || ((X = k.video) == null ? void 0 : X.bvid),
                    aid: (_ == null ? void 0 : _.aid) || ((Y = k.video) == null ? void 0 : Y.aid),
                    cid: (_ == null ? void 0 : _.cid) || ((ge = k.video) == null ? void 0 : ge.cid),
                    epId: (_ == null ? void 0 : _.epId) || ((we = k.video) == null ? void 0 : we.epId),
                    seasonId: (Ae = k.video) == null ? void 0 : Ae.seasonId,
                    page: _ == null ? void 0 : _.page,
                    title: (L = k.video) == null ? void 0 : L.title
                  });
                },
                onOpenRelated: ue,
                onOpenUpSpace: ie,
                onRequireLogin: () => H(!0),
                onPatchDetail: (k) => Ne(a.mediaKey, k)
              }
            );
          }
          if (a.kind === "space")
            return /* @__PURE__ */ t(
              dt,
              {
                mid: a.mid,
                name: a.name,
                onBack: g.pop,
                onSelectVideo: ue,
                onFollowSynced: s,
                onRequireLogin: () => H(!0)
              }
            );
          const C = ne[a.mediaKey];
          return /* @__PURE__ */ t(
            ht,
            {
              detail: (C == null ? void 0 : C.detail) || null,
              target: {
                bvid: a.bvid,
                aid: a.aid,
                cid: a.cid,
                epId: a.epId,
                seasonId: a.seasonId,
                url: a.url,
                page: a.page,
                startSeconds: a.startSeconds,
                title: a.title
              },
              onBack: g.pop,
              onSwitchEpisodeOrVideo: (p) => {
                var X;
                const k = p.seasonId || (p.epId ? a.seasonId : void 0), _ = !!(k && (p.epId || p.page)), z = qe({
                  detailKey: _ ? a.mediaKey : void 0,
                  seasonId: k,
                  epId: p.epId,
                  bvid: p.bvid,
                  url: p.url
                });
                g.replace({
                  key: `play-${z}-${p.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: z,
                  bvid: p.bvid,
                  aid: p.aid,
                  cid: p.cid,
                  epId: p.epId,
                  seasonId: k,
                  url: p.url,
                  page: p.page,
                  startSeconds: 0,
                  title: p.title
                }), z && !((X = N.current[z]) != null && X.detail) && ke(z, {
                  bvid: p.bvid,
                  epId: p.epId,
                  seasonId: k,
                  id: z,
                  url: p.url,
                  page: p.page
                });
              },
              onOpenUpSpace: ie,
              onRequireLogin: () => H(!0),
              onPatchDetail: (p) => Ne(a.mediaKey, p),
              actionHandleRef: b
            }
          );
        }
      }
    ),
    /* @__PURE__ */ t(
      st,
      {
        open: F,
        initialKeyword: D,
        onClose: () => M(!1),
        onSelectVideo: (a) => ue(a)
      }
    ),
    /* @__PURE__ */ t(
      ot,
      {
        open: J,
        user: h,
        onClose: () => H(!1),
        onAuthChanged: (a) => {
          v(a), a.loggedIn && (S === "dynamic" || S === "history") ? re(S, 1, !1) : a.loggedIn && d(`欢迎回来，${a.name || "B站用户"}`);
        }
      }
    )
  ] });
}, bt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BilibiliApp: oi,
  default: oi,
  extractAiLaunchCommand: vi,
  resolveDetailKey: qe
}, Symbol.toStringTag, { value: "Module" }));
export {
  gn as BILIBILI_AI_TOOL_NAMES,
  vn as manifest
};
