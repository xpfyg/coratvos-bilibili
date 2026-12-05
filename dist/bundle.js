const yi = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", ki = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", wi = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: gt,
  FocusGroup: ye,
  FocusScope: vt,
  useFocusable: yt,
  useIsFocused: kt,
  useSystem: Ee,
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
  useSystemPrefs: At,
  updateSystemPrefs: Pt,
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
  TVButton: W,
  TVTabs: je,
  Poster: He,
  Shelf: Ge,
  PosterGrid: Ye,
  TVCard: Qe,
  TVTextField: Mi,
  TVSection: Ue,
  TVListRow: Fe,
  TVToggleRow: ti,
  TVCycleRow: nn,
  Sheet: Xe,
  ProgressBar: an,
  TVNavigationStack: _i,
  useNavigationStack: xi,
  createAppStore: Ai,
  useAppStore: Pi,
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
async function ae(e, i = {}) {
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
const ze = Ai("bilibili", {
  danmakuEnabled: !0,
  danmakuHalfScreen: !1,
  preferredQn: 80,
  watchHistory: []
});
function ni(e) {
  ze.set((i) => {
    const k = (Array.isArray(i.watchHistory) ? i.watchHistory : []).filter((v) => v.id !== e.id);
    return {
      ...i,
      watchHistory: [e, ...k].slice(0, 48)
    };
  });
}
function ai(e) {
  const d = (ze.get().watchHistory || []).find((k) => k.id === e || k.bvid === e || k.epId === e);
  return !d || d.progressSec <= 5 || d.durationSec > 0 && d.progressSec >= d.durationSec - 12 ? 0 : Math.floor(d.progressSec);
}
function Ve(e) {
  const i = String(e || "").trim();
  if (!i) return {};
  let d, k;
  try {
    if (i.includes("?")) {
      const y = new URL(i.startsWith("http") ? i : `https://www.bilibili.com${i.startsWith("/") ? "" : "/"}${i}`), w = Number(y.searchParams.get("p") || 0);
      w > 1 && (d = w);
      const r = Number(y.searchParams.get("t") || 0);
      r > 0 && (k = Math.floor(r));
    }
  } catch {
  }
  const v = i.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || i.match(/^(ep|ss)(\d+)$/i);
  if (v)
    return v[1].toLowerCase() === "ep" ? { epId: v[2], t: k } : { seasonId: v[2], t: k };
  const h = i.match(/(BV[0-9A-Za-z]+)/i);
  return h ? { bvid: h[1], page: d, t: k } : {};
}
function he(e) {
  return e ? li(e) : "";
}
function si(e) {
  return e ? Ke() ? e : Fi(e) : "";
}
function fe(e) {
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
  const i = Math.max(0, Math.floor(Number(e || 0))), d = Math.floor(i / 3600), k = Math.floor(i % 3600 / 60), v = i % 60, h = (y) => String(y).padStart(2, "0");
  return d > 0 ? `${d}:${h(k)}:${h(v)}` : `${h(k)}:${h(v)}`;
}
function Ui(e = ae, i = 1e4) {
  let d = 0, k = "", v = -1;
  return {
    async report(h, y, w, r = !1) {
      if (!h || !y) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(w) || 0)), m = `${h}:${y}`, o = Date.now();
      if (!r) {
        if (m === k && Math.abs(n - v) < 3) return { skipped: !0 };
        if (m === k && o - d < i) return { skipped: !0 };
      }
      return k = m, v = n, d = o, e("reportProgress", { aid: h, cid: y, progressSec: n });
    },
    reset() {
      d = 0, k = "", v = -1;
    }
  };
}
const K = {
  userProfile: () => ae("userProfile"),
  qrGenerate: () => ae("qrGenerate"),
  qrPoll: (e) => ae("qrPoll", { qrcodeKey: e }),
  logout: () => ae("logout"),
  homeFeed: (e = 1) => ae("homeFeed", { page: e }),
  popularFeed: (e = 1, i = 24) => ae("popularFeed", { page: e, pageSize: i }),
  bangumiFeed: (e = 1) => ae("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => ae("dynamicFeed", { page: e }),
  historyFeed: () => ae("historyFeed", {}),
  searchVideos: (e, i = 1, d = "totalrank") => ae("searchVideos", { keyword: e, page: i, order: d }),
  videoDetail: (e) => ae("videoDetail", e),
  videoComments: (e) => ae("videoComments", e),
  commentReplies: (e) => ae("commentReplies", e),
  playUrl: (e) => ae("playUrl", e),
  danmaku: (e) => ae("danmaku", e),
  reportProgress: (e) => ae("reportProgress", e),
  likeVideo: (e, i) => ae("likeVideo", { bvid: e, like: i }),
  coinVideo: (e, i = 1) => ae("coinVideo", { bvid: e, multiply: i }),
  favVideo: (e, i) => ae("favVideo", { aid: e, fav: i }),
  tripleVideo: (e) => ae(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, i) => ae("followUser", { mid: e, follow: i }),
  upSpace: (e) => ae("upSpace", e)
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
      const k = JSON.parse(d.body);
      if (k.code !== 0 || !Array.isArray((i = k.data) == null ? void 0 : i.list)) return null;
      const v = k.data.list.filter((h) => h.bvid && h.title && h.pic).slice(0, 5).map((h) => {
        var n, m, o;
        const y = Vi(h.pic).replace(/@.*$/, ""), w = li(y), r = `https://www.bilibili.com/video/${h.bvid}`;
        return {
          id: h.bvid,
          title: h.title,
          meta: [
            (n = h.owner) != null && n.name ? `UP · ${h.owner.name}` : "",
            Ri((m = h.stat) == null ? void 0 : m.view),
            ((o = h.rcmd_reason) == null ? void 0 : o.content) || ""
          ].filter(Boolean),
          overview: h.desc || "哔哩哔哩全站热门精选",
          image: w,
          actionLabel: "立即观看",
          action: { appId: "bilibili", route: "play", params: { bvid: h.bvid, url: r, title: h.title } }
        };
      });
      return v.length === 0 ? null : (Ei(v), { style: "carousel", items: v });
    } catch {
      return null;
    }
  }
}, qi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: Ki
}, Symbol.toStringTag, { value: "Module" })), ji = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: Te, jsx: t, jsxs: f } = ji, zi = globalThis.__CORA_RUNTIME__.React, {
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
  lazy: An,
  memo: Pn,
  startTransition: $n,
  useCallback: V,
  useContext: Fn,
  useDebugValue: Ln,
  useDeferredValue: Tn,
  useEffect: pe,
  useId: Bn,
  useImperativeHandle: Un,
  useInsertionEffect: Vn,
  useLayoutEffect: Rn,
  useMemo: Me,
  useReducer: Hn,
  useRef: de,
  useState: P,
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
const Oi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ui = (...e) => e.filter((i, d, k) => !!i && i.trim() !== "" && k.indexOf(i) === d).join(" ").trim();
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
    absoluteStrokeWidth: k,
    className: v = "",
    children: h,
    iconNode: y,
    ...w
  }, r) => We(
    "svg",
    {
      ref: r,
      ...Qi,
      width: i,
      height: i,
      stroke: e,
      strokeWidth: k ? Number(d) * 24 / Number(i) : d,
      className: ui("lucide", v),
      ...w
    },
    [
      ...y.map(([n, m]) => We(n, m)),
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
const ce = (e, i) => {
  const d = di(
    ({ className: k, ...v }, h) => We(Gi, {
      ref: h,
      iconNode: i,
      className: ui(`lucide-${Oi(e)}`, k),
      ...v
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
const Re = ce("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pi = ce("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mi = ce("Coins", [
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
const Wi = ce("Eye", [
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
const Di = ce("Flame", [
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
const Ji = ce("Info", [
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
const Zi = ce("LogOut", [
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
const Yi = ce("MessageSquareOff", [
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
const fi = ce("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hi = ce("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bi = ce("RefreshCw", [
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
const gi = ce("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xi = ce("ShieldCheck", [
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
const et = ce("SquareSplitVertical", [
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
const De = ce("ThumbsUp", [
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
const ei = ce("UserCheck", [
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
const ii = ce("UserPlus", [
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
const it = ce("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Je = ce("Zap", [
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
  heroItems: k,
  shelves: v,
  gridItems: h,
  loading: y,
  needLogin: w,
  hasMorePopular: r,
  onRefresh: n,
  onLoadMorePopular: m,
  onOpenSearch: o,
  onOpenLogin: $,
  onOpenDetail: Q,
  onPlayDirectly: c
}) => {
  var F;
  const [q, R] = P(0), [j, J] = P(""), T = k.length > 0 ? k : [], x = T[q % Math.max(1, T.length)] || null, re = Me(() => {
    var Z;
    const N = j || (x == null ? void 0 : x.backdrop) || (x == null ? void 0 : x.cover) || ((Z = h[0]) == null ? void 0 : Z.backdrop) || "";
    return he(N);
  }, [j, x, h]), ie = (e === "home" || e === "bangumi") && x !== null;
  return /* @__PURE__ */ f("div", { className: "bili-screen bili-browse-screen", children: [
    /* @__PURE__ */ f("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      re && /* @__PURE__ */ t("img", { className: "bili-backdrop-img", src: re, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim" }),
      /* @__PURE__ */ t("div", { className: "bili-pink-glow" })
    ] }),
    /* @__PURE__ */ f("header", { className: "bili-header", children: [
      /* @__PURE__ */ f("div", { className: "bili-brand", children: [
        /* @__PURE__ */ t("span", { className: "bili-brand-badge", children: "B" }),
        /* @__PURE__ */ t("span", { className: "t-callout bili-brand-name", children: "哔哩哔哩" })
      ] }),
      /* @__PURE__ */ t("div", { className: "bili-nav-pill glass-thin", children: /* @__PURE__ */ t(je, { id: "bili-main-tabs", items: tt, value: e, onChange: i, variant: "pill" }) }),
      /* @__PURE__ */ f(ye, { id: "bili-header-tools", className: "bili-header-tools", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(bi, {}), aiLabel: "刷新频道", onSelect: n }),
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(gi, {}), aiLabel: "搜索视频", onSelect: o, children: "搜索" }),
        /* @__PURE__ */ t(
          W,
          {
            variant: d.loggedIn ? "glass" : "solid",
            icon: d.loggedIn && d.avatar ? /* @__PURE__ */ t("img", { className: "bili-mini-avatar", src: he(d.avatar), alt: "" }) : /* @__PURE__ */ t(it, {}),
            aiLabel: d.loggedIn ? d.name || "账号" : "扫码登录",
            onSelect: $,
            children: d.loggedIn ? d.name || "已登录" : "登录"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(Ze, { className: "bili-browse-scroll", maskTop: !0, children: [
      ie && x && /* @__PURE__ */ t("section", { className: "bili-hero-stage", children: /* @__PURE__ */ f("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ f("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ t("span", { className: "bili-pill is-pink", children: x.eyebrow || "哔哩哔哩精选" }),
          (F = x.badges) == null ? void 0 : F.map((N) => /* @__PURE__ */ t("span", { className: "bili-pill", children: N }, N))
        ] }),
        /* @__PURE__ */ t("h1", { className: "t-title2 bili-hero-title", children: x.title }),
        /* @__PURE__ */ t("p", { className: "t-body bili-hero-desc", children: [x.author ? `UP · ${x.author}` : "", x.stat, x.duration, x.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ f(ye, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ t(W, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(hi, {}), autoFocus: !0, onSelect: () => c(x), children: "立即播放" }),
          /* @__PURE__ */ t(W, { variant: "glass", size: "lg", icon: /* @__PURE__ */ t(Ji, {}), onSelect: () => Q(x), children: "视频详情" }),
          T.length > 1 && /* @__PURE__ */ f(
            W,
            {
              variant: "glass",
              size: "md",
              onSelect: () => R((N) => (N + 1) % T.length),
              children: [
                "下一条 (",
                q % T.length + 1,
                "/",
                T.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ t("div", { className: `bili-content-body ${ie ? "has-hero" : "no-hero"}`, children: y && v.length === 0 && h.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : w ? /* @__PURE__ */ f("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ t("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ t("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ t(ye, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "solid", size: "lg", autoFocus: !0, onSelect: $, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ t("div", { className: "bili-shelves-stack", children: v.map((N, Z) => /* @__PURE__ */ t(Ge, { id: `bili-shelf-${e}-${N.id}`, title: N.title, children: N.items.map((H, Y) => /* @__PURE__ */ t(
        He,
        {
          aspect: N.cardAspect === "2:3" || H.cardAspect === "2:3" ? "poster" : "landscape",
          image: he(H.cover),
          title: H.title,
          subtitle: [H.subtitle, H.stat].filter(Boolean).join(" · "),
          badge: H.topBadge || H.duration,
          autoFocus: !ie && Z === 0 && Y === 0,
          onFocus: () => J(H.backdrop || H.cover),
          onSelect: () => Q(H)
        },
        H.id || `${N.id}-${Y}`
      )) }, N.id)) }) : h.length > 0 ? /* @__PURE__ */ f(Te, { children: [
        /* @__PURE__ */ t("div", { className: "bili-grid-head", children: /* @__PURE__ */ t("h2", { className: "t-headline", children: e === "popular" ? "全站热门综合" : e === "dynamic" ? "关注动态更新" : "继续观看 · 历史记录" }) }),
        /* @__PURE__ */ t(Ye, { id: `bili-grid-${e}`, columns: 4, children: h.map((N, Z) => /* @__PURE__ */ t(
          He,
          {
            aspect: "landscape",
            image: he(N.cover),
            title: N.title,
            subtitle: [N.author, N.stat].filter(Boolean).join(" · "),
            badge: N.topBadge || N.duration,
            progress: N.progressSec && N.durationSec ? Math.min(1, N.progressSec / Math.max(1, N.durationSec)) : void 0,
            autoFocus: Z === 0,
            onFocus: () => J(N.backdrop || N.cover),
            onSelect: () => Q(N)
          },
          N.id || `grid-${Z}`
        )) }),
        e === "popular" && r && /* @__PURE__ */ t(ye, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: m, children: y ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, at = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], st = ({ open: e, initialKeyword: i = "", onClose: d, onSelectVideo: k }) => {
  const [v, h] = P(i), [y, w] = P("totalrank"), [r, n] = P([]), [m, o] = P(!1), [$, Q] = P(""), [c, q] = P(1), [R, j] = P(!1), J = V(
    async (x, re, ie = 1, F = !1) => {
      const N = x.trim();
      if (N) {
        o(!0);
        try {
          const Z = await K.searchVideos(N, ie, re), H = Z.items || [];
          Q(N), q(ie), j(ie < Number(Z.numPages || 1) && H.length > 0), n((Y) => {
            if (!F) return H;
            const E = new Set(Y.map((oe) => oe.id));
            return [...Y, ...H.filter((oe) => !E.has(oe.id))];
          });
        } finally {
          o(!1);
        }
      }
    },
    []
  );
  return pe(() => {
    e && i && i.trim() && i.trim() !== $ && (h(i.trim()), J(i.trim(), y, 1, !1));
  }, [e, i, y, J, $]), /* @__PURE__ */ f(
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
              value: v,
              onChange: h,
              onSubmit: (x) => void J(x, y, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ t(gi, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ t(W, { variant: "solid", onSelect: () => void J(v, y, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ t("div", { className: "bili-search-orders", children: /* @__PURE__ */ t(je, { id: "bili-search-order", items: at, value: y, onChange: (x) => {
          w(x), v.trim() && J(v, x, 1, !1);
        }, variant: "pill" }) }),
        m && r.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : r.length > 0 ? /* @__PURE__ */ f(Te, { children: [
          /* @__PURE__ */ t(Ye, { id: "bili-search-grid", columns: 4, children: r.map((x) => /* @__PURE__ */ t(
            He,
            {
              aspect: "landscape",
              image: he(x.cover),
              title: x.title,
              subtitle: [x.author, x.stat, x.duration].filter(Boolean).join(" · "),
              badge: x.duration || x.topBadge,
              onSelect: () => {
                d(), k(x);
              }
            },
            x.id
          )) }),
          R && /* @__PURE__ */ t(ye, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void J($, y, c + 1, !0), children: m ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : $ ? /* @__PURE__ */ f("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          $,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, ot = ({ open: e, user: i, onClose: d, onAuthChanged: k }) => {
  const { toast: v } = Ee(), [h, y] = P(""), [w, r] = P(""), [n, m] = P("请使用哔哩哔哩手机客户端扫描二维码"), [o, $] = P(!1), Q = de(null), c = V(() => {
    Q.current !== null && (clearInterval(Q.current), Q.current = null);
  }, []), q = V(async () => {
    c(), $(!0), m("正在生成登录二维码…");
    try {
      const j = await K.qrGenerate();
      if (!j.ok || !j.url || !j.qrcodeKey) {
        m(j.error || "生成二维码失败，请重试"), y(""), r("");
        return;
      }
      y(j.url), r(j.qrcodeKey), m("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      $(!1);
    }
  }, [c]);
  pe(() => {
    if (!e) {
      c();
      return;
    }
    return i.loggedIn || q(), c;
  }, [e, i.loggedIn, q, c]), pe(() => {
    if (!(!e || i.loggedIn || !w))
      return c(), Q.current = setInterval(async () => {
        const j = await K.qrPoll(w);
        if (!(!j.ok && j.code === -1))
          if (j.code === 0) {
            c();
            const J = j.profile || await K.userProfile();
            k(J.loggedIn ? J : { loggedIn: !0, name: "B站用户" }), v("哔哩哔哩账号登录成功"), d();
          } else j.code === 86090 ? m("已扫码，请在手机上点击确认登录") : j.code === 86038 && (m("二维码已过期，请点击刷新二维码"), c());
      }, 2e3), c;
  }, [e, i.loggedIn, w, c, k, d, v]);
  const R = V(async () => {
    await K.logout(), k({ loggedIn: !1 }), v("已退出哔哩哔哩登录");
  }, [k, v]);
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
          i.avatar ? /* @__PURE__ */ t("img", { className: "bili-login-avatar", src: he(i.avatar), alt: i.name || "用户" }) : /* @__PURE__ */ t("div", { className: "bili-login-avatar is-placeholder" }),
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
        /* @__PURE__ */ f(ye, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(Zi, {}), onSelect: () => void R(), children: "退出当前账号" }),
          /* @__PURE__ */ t(W, { variant: "solid", autoFocus: !0, onSelect: d, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ f("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ t("div", { className: "bili-qr-box", children: h ? /* @__PURE__ */ t(Li, { value: h, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ t("div", { className: "bili-qr-placeholder t-caption", children: o ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ f("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ t("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ t("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ f(ye, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ t(W, { variant: "solid", icon: /* @__PURE__ */ t(bi, {}), autoFocus: !0, onSelect: () => void q(), children: "刷新二维码" }),
            /* @__PURE__ */ t(W, { variant: "glass", onSelect: d, children: "稍后再说" })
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
  onOpenRelated: k,
  onOpenUpSpace: v,
  onRequireLogin: h,
  onPatchDetail: y
}) => {
  var X, D, G;
  const { toast: w } = Ee(), r = e.detail, n = r == null ? void 0 : r.video, m = r == null ? void 0 : r.owner, o = r == null ? void 0 : r.relation, [$, Q] = P("3"), [c, q] = P(!1), [R, j] = P(null), [J, T] = P([]), [x, re] = P(1), [ie, F] = P(!1), [N, Z] = P(!1);
  pe(() => {
    var l;
    (l = r == null ? void 0 : r.commentCursor) != null && l.mode && Q(r.commentCursor.mode === 2 ? "2" : "3");
  }, [(X = r == null ? void 0 : r.video) == null ? void 0 : X.bvid, (D = r == null ? void 0 : r.commentCursor) == null ? void 0 : D.mode]);
  const H = V(async () => {
    if (!(n != null && n.bvid)) return;
    const l = !(o != null && o.liked), M = await K.likeVideo(n.bvid, l);
    if (M.needLogin) {
      h();
      return;
    }
    M.ok ? (y((A) => ({
      ...A,
      relation: { ...A.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: l }
    })), w(l ? "已点赞支持 UP 主" : "已取消点赞")) : w(M.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, o == null ? void 0 : o.liked, h, y, w]), Y = V(async () => {
    if (!(n != null && n.bvid)) return;
    const l = await K.coinVideo(n.bvid, 1);
    if (l.needLogin) {
      h();
      return;
    }
    l.ok ? (y((M) => {
      var A;
      return {
        ...M,
        relation: {
          ...M.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((A = M.relation) == null ? void 0 : A.coinCount) || 0) + 1)
        }
      };
    }), w("投币成功 +1")) : w(l.error || "投币失败");
  }, [n == null ? void 0 : n.bvid, h, y, w]), E = V(async () => {
    if (!(n != null && n.aid)) return;
    const l = !(o != null && o.favorited), M = await K.favVideo(n.aid, l);
    if (M.needLogin) {
      h();
      return;
    }
    M.ok ? (y((A) => ({
      ...A,
      relation: { ...A.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: l }
    })), w(l ? "已加入默认收藏夹" : "已取消收藏")) : w(M.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, o == null ? void 0 : o.favorited, h, y, w]), oe = V(async () => {
    if (!(n != null && n.bvid)) return;
    const l = await K.tripleVideo(n.bvid);
    if (l.needLogin) {
      h();
      return;
    }
    l.ok ? (y((M) => {
      var A;
      return {
        ...M,
        relation: {
          ...M.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((A = M.relation) == null ? void 0 : A.coinCount) || 0),
          favorited: !0
        }
      };
    }), w("⚡ 一键三连成功！")) : w(l.error || "一键三连失败");
  }, [n == null ? void 0 : n.bvid, h, y, w]), be = V(async () => {
    if (!(m != null && m.mid)) return;
    const l = !(o != null && o.following), M = await K.followUser(m.mid, l);
    if (M.needLogin) {
      h();
      return;
    }
    M.ok ? (y((A) => ({
      ...A,
      relation: { ...A.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: l },
      owner: A.owner ? { ...A.owner, following: l } : A.owner
    })), w(l ? `已关注 ${m.name}` : `已取消关注 ${m.name}`)) : w(M.error || "操作失败");
  }, [m == null ? void 0 : m.mid, m == null ? void 0 : m.name, o == null ? void 0 : o.following, h, y, w]), S = V(
    async (l) => {
      if (!(n != null && n.aid)) return;
      const M = l === "2" ? 2 : 3;
      Q(l), q(!0);
      try {
        const A = await K.videoComments({ oid: n.aid, mode: M, page: 1 });
        A.ok && y((U) => ({
          ...U,
          comments: A.comments,
          totalComments: A.totalCount,
          commentCursor: {
            hasMore: A.hasMore,
            nextOffset: A.nextOffset,
            nextPage: A.nextPage,
            sessionId: A.sessionId,
            mode: M
          }
        }));
      } finally {
        q(!1);
      }
    },
    [n == null ? void 0 : n.aid, y]
  ), B = V(async () => {
    var l;
    if (!(!(n != null && n.aid) || !((l = r == null ? void 0 : r.commentCursor) != null && l.hasMore) || c)) {
      q(!0);
      try {
        const M = r.commentCursor, A = await K.videoComments({
          oid: n.aid,
          mode: M.mode,
          page: M.nextPage,
          nextOffset: M.nextOffset,
          sessionId: M.sessionId
        });
        A.ok && y((U) => {
          const Ie = U.comments || [], Ne = new Set(Ie.map((ke) => ke.id));
          return {
            ...U,
            comments: [...Ie, ...A.comments.filter((ke) => !Ne.has(ke.id))],
            totalComments: A.totalCount || U.totalComments,
            commentCursor: {
              hasMore: A.hasMore,
              nextOffset: A.nextOffset,
              nextPage: A.nextPage,
              sessionId: A.sessionId,
              mode: M.mode
            }
          };
        });
      } finally {
        q(!1);
      }
    }
  }, [n == null ? void 0 : n.aid, r == null ? void 0 : r.commentCursor, c, y]), b = V(
    async (l) => {
      var M;
      if (j(l), T(l.subReplies || []), re(1), F(l.subCount > (((M = l.subReplies) == null ? void 0 : M.length) || 0)), !(!(n != null && n.aid) || !l.id)) {
        Z(!0);
        try {
          const A = await K.commentReplies({ oid: n.aid, rpid: l.id, page: 1 });
          A.ok && (T(A.replies), F(A.hasMore));
        } finally {
          Z(!1);
        }
      }
    },
    [n == null ? void 0 : n.aid]
  ), le = V(async () => {
    if (!(n != null && n.aid) || !(R != null && R.id) || !ie || N) return;
    const l = x + 1;
    Z(!0);
    try {
      const M = await K.commentReplies({ oid: n.aid, rpid: R.id, page: l });
      M.ok && (re(l), F(M.hasMore), T((A) => {
        const U = new Set(A.map((Ie) => Ie.id));
        return [...A, ...M.replies.filter((Ie) => !U.has(Ie.id))];
      }));
    } finally {
      Z(!1);
    }
  }, [n == null ? void 0 : n.aid, R == null ? void 0 : R.id, ie, N, x]);
  if (e.loading && !n)
    return /* @__PURE__ */ f("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(Re, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!r || !r.ok || !n)
    return /* @__PURE__ */ f("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(Re, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-empty-state t-callout", children: e.error || (r == null ? void 0 : r.error) || "获取视频详情失败" })
    ] });
  const _e = he(n.backdrop || n.cover), ue = n.parts, Se = Array.isArray(r.episodes) && r.episodes.length > 0 ? r.episodes : Array.isArray(ue) ? ue.map((l, M) => ({
    id: `p${l.page ?? M + 1}-${l.cid ?? M}`,
    bvid: n.bvid,
    aid: n.aid,
    cid: l.cid,
    page: l.page ?? M + 1,
    title: l.title || `P${l.page ?? M + 1}`,
    duration: l.duration,
    url: n.bvid ? `https://www.bilibili.com/video/${n.bvid}?p=${l.page ?? M + 1}` : n.url
  })) : [], ge = Array.isArray(r.related) ? r.related : [], me = Array.isArray(r.comments) ? r.comments : [], ee = n.stat, xe = Array.isArray(n.tags) ? n.tags : [];
  return /* @__PURE__ */ f("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ f("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      _e && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: _e, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ f(Ze, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ f("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(Re, {}), onSelect: i, children: "返回" }),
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
          ee && /* @__PURE__ */ f(Te, { children: [
            /* @__PURE__ */ f("span", { children: [
              fe(ee.view ?? 0),
              " 播放"
            ] }),
            /* @__PURE__ */ f("span", { children: [
              fe(ee.danmaku ?? 0),
              " 弹幕"
            ] }),
            /* @__PURE__ */ f("span", { children: [
              fe(ee.like ?? 0),
              " 点赞"
            ] }),
            /* @__PURE__ */ f("span", { children: [
              fe(ee.coin ?? 0),
              " 投币"
            ] }),
            /* @__PURE__ */ f("span", { children: [
              fe(ee.favorite ?? 0),
              " 收藏"
            ] })
          ] }),
          n.duration && /* @__PURE__ */ f("span", { children: [
            "时长 ",
            n.duration
          ] }),
          (n.pubdate ?? 0) > 0 && /* @__PURE__ */ t("span", { children: Ti(n.pubdate) })
        ] }),
        n.desc && /* @__PURE__ */ t("p", { className: "t-body bili-detail-desc", children: n.desc }),
        xe.length > 0 && /* @__PURE__ */ t("div", { className: "bili-tag-row", children: xe.map((l) => /* @__PURE__ */ f("span", { className: "bili-tag-chip t-footnote", children: [
          "#",
          l
        ] }, l)) }),
        m && /* @__PURE__ */ f("div", { className: "bili-up-row", children: [
          /* @__PURE__ */ t(
            Qe,
            {
              variant: "glass",
              padding: "sm",
              className: "bili-up-card",
              aiLabel: `进入 ${m.name} 的主页`,
              onSelect: () => m.mid > 0 && v(m.mid, m.name),
              children: /* @__PURE__ */ f("div", { className: "bili-up-card-inner", children: [
                m.avatar ? /* @__PURE__ */ t("img", { className: "bili-up-avatar", src: he(m.avatar), alt: m.name }) : /* @__PURE__ */ t("div", { className: "bili-up-avatar is-placeholder" }),
                /* @__PURE__ */ f("div", { className: "bili-up-text", children: [
                  /* @__PURE__ */ f("div", { className: "t-callout bili-up-name", children: [
                    m.name,
                    m.level ? /* @__PURE__ */ f("span", { className: "bili-lv-badge t-footnote", children: [
                      "LV",
                      m.level
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ t("div", { className: "t-footnote bili-secondary", children: [
                    m.fans ? `${fe(m.fans)} 粉丝` : "",
                    m.archiveCount ? `${m.archiveCount} 投稿` : "",
                    m.officialTitle || ""
                  ].filter(Boolean).join(" · ") })
                ] })
              ] })
            }
          ),
          m.mid > 0 && /* @__PURE__ */ t(
            W,
            {
              variant: o != null && o.following ? "glass" : "solid",
              icon: o != null && o.following ? /* @__PURE__ */ t(ei, {}) : /* @__PURE__ */ t(ii, {}),
              onSelect: () => void be(),
              children: o != null && o.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ f(ye, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ t(W, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(hi, {}), autoFocus: !0, onSelect: () => d(r), children: "立即播放" }),
          r.kind === "ugc" && /* @__PURE__ */ f(Te, { children: [
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                size: "lg",
                active: !!(o != null && o.liked && ((o == null ? void 0 : o.coinCount) || 0) > 0 && (o != null && o.favorited)),
                icon: /* @__PURE__ */ t(Je, {}),
                onSelect: () => void oe(),
                children: "一键三连"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: !!(o != null && o.liked),
                icon: /* @__PURE__ */ t(De, {}),
                onSelect: () => void H(),
                children: o != null && o.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: ((o == null ? void 0 : o.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ t(mi, {}),
                onSelect: () => void Y(),
                children: ((o == null ? void 0 : o.coinCount) || 0) > 0 ? `已投 ${o == null ? void 0 : o.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: !!(o != null && o.favorited),
                icon: /* @__PURE__ */ t(pi, {}),
                onSelect: () => void E(),
                children: o != null && o.favorited ? "已收藏" : "收藏"
              }
            )
          ] })
        ] })
      ] }) }),
      Se.length > 0 && /* @__PURE__ */ t(Ge, { id: "bili-detail-episodes", title: `选集 / 分P（共 ${Se.length} 集）`, children: Se.map((l) => /* @__PURE__ */ f(
        Qe,
        {
          variant: "surface",
          active: !!l.active,
          className: "bili-ep-card",
          aiLabel: l.title,
          onSelect: () => d(r, l),
          children: [
            /* @__PURE__ */ t("div", { className: "bili-ep-badge t-footnote", children: l.badge || l.duration }),
            /* @__PURE__ */ t("div", { className: "t-caption bili-ep-title", children: l.title })
          ]
        },
        l.id
      )) }),
      ge.length > 0 && /* @__PURE__ */ t(Ge, { id: "bili-detail-related", title: "相关推荐", children: ge.map((l) => /* @__PURE__ */ t(
        He,
        {
          aspect: "landscape",
          image: he(l.cover),
          title: l.title,
          subtitle: [l.author, l.view ? `${fe(l.view)}播放` : ""].filter(Boolean).join(" · "),
          badge: l.duration,
          onSelect: () => k(l)
        },
        l.id
      )) }),
      /* @__PURE__ */ f("section", { className: "bili-comments-section", children: [
        /* @__PURE__ */ f("div", { className: "bili-comments-head", children: [
          /* @__PURE__ */ f("h2", { className: "t-headline", children: [
            /* @__PURE__ */ t(fi, { className: "bili-inline-icon" }),
            " 评论区（",
            fe(r.totalComments || me.length),
            "）"
          ] }),
          /* @__PURE__ */ t(
            je,
            {
              id: "bili-comment-sort",
              items: rt,
              value: $,
              onChange: (l) => void S(l),
              variant: "pill"
            }
          )
        ] }),
        me.length > 0 ? /* @__PURE__ */ f(Te, { children: [
          /* @__PURE__ */ t(ye, { id: "bili-comments-grid", className: "bili-comments-grid", children: me.map((l) => /* @__PURE__ */ f(
            Qe,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${l.user}: ${l.message}`,
              onSelect: () => void b(l),
              children: [
                /* @__PURE__ */ f("div", { className: "bili-comment-top", children: [
                  l.avatar ? /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: he(l.avatar), alt: l.user }) : /* @__PURE__ */ t("div", { className: "bili-comment-avatar is-placeholder" }),
                  /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: l.user }),
                  l.isTop && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: "置顶" }),
                  l.upLiked && /* @__PURE__ */ t("span", { className: "bili-pill is-gold t-footnote", children: "UP觉得很赞" }),
                  /* @__PURE__ */ f("span", { className: "t-footnote bili-secondary bili-comment-likes", children: [
                    /* @__PURE__ */ t(Di, { className: "bili-inline-icon" }),
                    " ",
                    fe(l.likeCount)
                  ] })
                ] }),
                /* @__PURE__ */ t("p", { className: "t-body bili-comment-msg", children: l.message }),
                /* @__PURE__ */ f("div", { className: "t-footnote bili-secondary bili-comment-foot", children: [
                  /* @__PURE__ */ t("span", { children: l.subCount > 0 ? `查看 ${l.subCount} 条回复` : "查看完整评论" }),
                  l.location && /* @__PURE__ */ f("span", { children: [
                    "IP属地：",
                    l.location
                  ] })
                ] })
              ]
            },
            l.id
          )) }),
          ((G = r.commentCursor) == null ? void 0 : G.hasMore) && /* @__PURE__ */ t(ye, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void B(), children: c ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: r.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ t(
      Xe,
      {
        id: "bili-comment-replies",
        open: R !== null,
        onClose: () => j(null),
        title: R ? `${R.user} 的评论` : "评论详情",
        subtitle: R ? `${fe(R.likeCount)} 赞 · ${R.subCount} 条回复` : void 0,
        size: "tall",
        children: R && /* @__PURE__ */ f("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ t("div", { className: "bili-reply-root", children: /* @__PURE__ */ t("p", { className: "t-callout", children: R.message }) }),
          /* @__PURE__ */ t("div", { className: "bili-reply-list", children: J.map((l, M) => /* @__PURE__ */ f("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ f("div", { className: "bili-reply-head", children: [
              l.avatar && /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: he(l.avatar), alt: l.user }),
              /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: l.user }),
              /* @__PURE__ */ f("span", { className: "t-footnote bili-secondary", children: [
                fe(l.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ t("p", { className: "t-body bili-reply-msg", children: l.message })
          ] }, l.id || `sr-${M}`)) }),
          ie && /* @__PURE__ */ t(ye, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", autoFocus: !0, onSelect: () => void le(), children: N ? "加载回复中…" : "加载更多楼中楼回复" }) })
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
  onSelectVideo: k,
  onFollowSynced: v,
  onRequireLogin: h
}) => {
  var ie;
  const { toast: y } = Ee(), [w, r] = P("pubdate"), [n, m] = P(null), [o, $] = P([]), [Q, c] = P(1), [q, R] = P(!1), [j, J] = P(!0), T = V(
    async (F, N, Z) => {
      J(!0);
      try {
        const H = await K.upSpace({ mid: e, name: i, order: F, page: N });
        if (H.ok) {
          H.profile && m(H.profile);
          const Y = H.videos || [];
          c(N), R(!!H.hasMore), $((E) => {
            if (!Z) return Y;
            const oe = new Set(E.map((be) => be.id));
            return [...E, ...Y.filter((be) => !oe.has(be.id))];
          });
        }
      } finally {
        J(!1);
      }
    },
    [e, i]
  );
  pe(() => {
    T(w, 1, !1);
  }, [w, T]);
  const x = V(async () => {
    const F = !((n == null ? void 0 : n.following) ?? !1), N = await K.followUser(e, F);
    if (N.needLogin) {
      h();
      return;
    }
    N.ok ? (m((Z) => Z && { ...Z, following: F }), v(e, F), y(F ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : y(N.error || "操作失败");
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, v, h, y]), re = he((n == null ? void 0 : n.banner) || ((ie = o[0]) == null ? void 0 : ie.backdrop) || "");
  return /* @__PURE__ */ f("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ f("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      re && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: re, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ f(Ze, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ f("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(Re, {}), onSelect: d, children: "返回" }),
        /* @__PURE__ */ t(
          je,
          {
            id: "bili-space-sort",
            items: ct,
            value: w,
            onChange: (F) => r(F),
            variant: "pill"
          }
        )
      ] }),
      /* @__PURE__ */ f("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ f("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ t("img", { className: "bili-space-avatar", src: he(n.avatar), alt: n.name }) : /* @__PURE__ */ t("div", { className: "bili-space-avatar is-placeholder" }),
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
                fe(n == null ? void 0 : n.fans),
                " 粉丝"
              ] }),
              /* @__PURE__ */ f("span", { children: [
                fe(n == null ? void 0 : n.likeNum),
                " 获赞"
              ] }),
              /* @__PURE__ */ f("span", { children: [
                (n == null ? void 0 : n.archiveCount) || o.length,
                " 投稿"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(ye, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ t(
          W,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ t(ei, {}) : /* @__PURE__ */ t(ii, {}),
            autoFocus: !0,
            onSelect: () => void x(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      j && o.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : o.length > 0 ? /* @__PURE__ */ f(Te, { children: [
        /* @__PURE__ */ t(Ye, { id: "bili-space-grid", columns: 4, children: o.map((F) => /* @__PURE__ */ t(
          He,
          {
            aspect: "landscape",
            image: he(F.cover),
            title: F.title,
            subtitle: [F.view ? `${fe(F.view)}播放` : "", F.duration].filter(Boolean).join(" · "),
            badge: F.duration,
            onSelect: () => k(F)
          },
          F.id
        )) }),
        q && /* @__PURE__ */ t(ye, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void T(w, Q + 1, !0), children: j ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function ut({
  items: e,
  currentTime: i,
  enabled: d,
  halfScreen: k,
  maxLanesFull: v = 10,
  maxLanesHalf: h = 5,
  scrollDurationSec: y = 7.8
}) {
  if (!d || !Array.isArray(e) || e.length === 0) return [];
  const w = Math.max(0, Number(i || 0)), r = k ? Math.max(1, h) : Math.max(1, v), n = 5, o = (k ? 40 : 74) / r, $ = Math.max(0, w - y), Q = w + 0.08, c = new Array(r).fill(-1), q = new Array(Math.max(2, Math.floor(r / 2))).fill(-1), R = [], j = Math.max(0, $ - y);
  for (let J = 0; J < e.length; J += 1) {
    const T = e[J];
    if (T.timeSec < j) continue;
    if (T.timeSec > Q) break;
    const x = T.mode === 4 || T.mode === 5, re = x ? 4 : y, ie = T.timeSec <= w + 0.08 && T.timeSec + re >= w;
    let F = 0;
    if (x) {
      let Y = 0;
      for (let E = 0; E < q.length; E += 1) {
        if (q[E] <= T.timeSec) {
          Y = E;
          break;
        }
        q[E] < q[Y] && (Y = E);
      }
      q[Y] = T.timeSec + 3.8, F = T.mode === 4 && !k ? Math.max(0, r - 1 - Y) : Y;
    } else {
      const Y = Math.min(2.6, Math.max(1.2, T.text.length * 0.14));
      let E = -1;
      for (let oe = 0; oe < r; oe += 1)
        if (c[oe] <= T.timeSec) {
          E = oe;
          break;
        }
      if (E === -1) {
        if (ie)
          continue;
        E = J % r;
      }
      c[E] = T.timeSec + Y, F = E;
    }
    if (!ie) continue;
    const N = Math.max(0, w - T.timeSec), Z = Math.min(1, N / re), H = Number((n + F * o).toFixed(2));
    R.push({
      id: T.id,
      text: T.text,
      colorHex: T.colorHex || "#ffffff",
      mode: T.mode,
      lane: F,
      totalLanes: r,
      topPercent: H,
      progress: Z,
      durationSec: re
    });
  }
  return R;
}
function pt(e, i) {
  if (e.isActive === !1) return null;
  const d = typeof e.currentTime == "number" ? e.currentTime : e.position, k = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, v = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof d == "number" ? d : i,
    paused: k,
    rate: Math.max(0.25, v)
  };
}
const mt = ({
  items: e,
  currentTime: i,
  enabled: d,
  halfScreen: k,
  mediaKey: v
}) => {
  const [h, y] = P(i), w = de({
    mediaTime: i,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), r = de({ value: i, changedAt: Date.now() });
  pe(() => {
    const m = typeof performance < "u" ? performance.now() : Date.now();
    w.current = {
      mediaTime: i,
      perfMs: m,
      paused: !1,
      rate: 1
    }, r.current = { value: i, changedAt: Date.now() }, y(i);
  }, [v]), pe(() => {
    if (Ke())
      return ri.onPlayerTick((m) => {
        const o = pt(m, w.current.mediaTime);
        if (!o) return;
        const $ = typeof performance < "u" ? performance.now() : Date.now();
        w.current = {
          mediaTime: o.mediaTime,
          perfMs: $,
          paused: o.paused,
          rate: o.rate
        };
      });
  }, []), pe(() => {
    if (Ke()) return;
    const m = typeof performance < "u" ? performance.now() : Date.now(), o = Date.now(), $ = r.current;
    Math.abs(i - $.value) > 0.02 && (r.current = { value: i, changedAt: o }, w.current = {
      mediaTime: i,
      perfMs: m,
      paused: !1,
      rate: w.current.rate
    });
  }, [i]), pe(() => {
    if (!d || e.length === 0) return;
    let m = 0;
    const o = () => {
      const $ = typeof performance < "u" ? performance.now() : Date.now(), Q = w.current;
      let c = Q.paused;
      !Ke() && Date.now() - r.current.changedAt > 650 && (c = !0);
      const q = c ? 0 : Math.max(0, ($ - Q.perfMs) / 1e3) * Q.rate;
      y(Q.mediaTime + q), m = requestAnimationFrame(o);
    };
    return m = requestAnimationFrame(o), () => cancelAnimationFrame(m);
  }, [d, e.length]);
  const n = Me(
    () => ut({
      items: e,
      currentTime: h,
      enabled: d,
      halfScreen: k
    }),
    [e, h, d, k]
  );
  return !d || n.length === 0 ? null : /* @__PURE__ */ t(
    "div",
    {
      className: `bili-dm-stage ${k ? "is-half" : "is-full"}`,
      "aria-hidden": "true",
      "data-danmaku-mode": k ? "half" : "full",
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
  onSwitchEpisodeOrVideo: k,
  onOpenUpSpace: v,
  onRequireLogin: h,
  onPatchDetail: y,
  actionHandleRef: w
}) => {
  const { toast: r } = Ee(), [n, m] = Pi(ze), o = n.danmakuEnabled, $ = n.danmakuHalfScreen, Q = n.preferredQn || 80, [c, q] = P(null), [R, j] = P(!0), [J, T] = P(null), [x, re] = P([]), [ie, F] = P(() => {
    if (i.startSeconds && i.startSeconds > 0) return Math.floor(i.startSeconds);
    const s = i.epId || i.bvid || i.seasonId || "";
    return s ? ai(s) : 0;
  }), [N, Z] = P(ie), H = de(ie), Y = de(0), E = de(0), oe = de(0), be = de(Ui()), S = e == null ? void 0 : e.video, B = e == null ? void 0 : e.owner, b = e == null ? void 0 : e.relation, le = (e == null ? void 0 : e.episodes) || [], _e = (e == null ? void 0 : e.related) || [], ue = ft(i), Se = de(ue), ge = de(""), me = de(0), ee = de({
    bvid: i.bvid || "",
    aid: i.aid || 0,
    cid: i.cid || 0,
    epId: i.epId || "",
    seasonId: i.seasonId || ""
  });
  Se.current !== ue && (Se.current = ue, ge.current = "", ee.current = {
    bvid: i.bvid || "",
    aid: i.aid || 0,
    cid: i.cid || 0,
    epId: i.epId || "",
    seasonId: i.seasonId || ""
  }), ee.current = {
    bvid: i.bvid || (c == null ? void 0 : c.bvid) || (S == null ? void 0 : S.bvid) || ee.current.bvid || "",
    aid: i.aid || (c == null ? void 0 : c.aid) || (S == null ? void 0 : S.aid) || ee.current.aid || 0,
    cid: i.cid || (c == null ? void 0 : c.cid) || (S == null ? void 0 : S.cid) || ee.current.cid || 0,
    epId: i.epId || (c == null ? void 0 : c.epId) || (S == null ? void 0 : S.epId) || ee.current.epId || "",
    seasonId: i.seasonId || (S == null ? void 0 : S.seasonId) || ee.current.seasonId || ""
  };
  const xe = de({
    video: S,
    ownerName: B == null ? void 0 : B.name,
    durationSec: (c == null ? void 0 : c.duration) || 0
  });
  xe.current = {
    video: S,
    ownerName: B == null ? void 0 : B.name,
    durationSec: (c == null ? void 0 : c.duration) || 0
  };
  const X = ee.current.bvid, D = ee.current.aid, G = ee.current.cid, l = ee.current.epId, M = i.page || 1;
  pe(() => {
    const s = i.startSeconds && i.startSeconds > 0 ? Math.floor(i.startSeconds) : ai(i.epId || i.bvid || i.seasonId || "");
    F(s), Z(s), H.current = s, be.current.reset();
  }, [ue, i.startSeconds, i.epId, i.bvid, i.seasonId]);
  const A = V(
    async (s, u) => {
      const _ = ++me.current, se = ee.current;
      j(!0), T(null);
      try {
        const we = await K.playUrl({
          bvid: se.bvid || void 0,
          aid: se.aid || void 0,
          cid: se.cid || void 0,
          epId: se.epId || void 0,
          seasonId: se.seasonId || void 0,
          url: i.url || void 0,
          page: i.page || 1,
          qn: s
        });
        if (_ !== me.current) return;
        if (!we.ok || !we.videoUrl) {
          q(null), T(we.error || "无法解析该视频播放地址");
          return;
        }
        if (typeof u == "number" && F(Math.max(0, Math.floor(u))), q(we), we.cid) {
          const Oe = await K.danmaku({ cid: we.cid });
          _ === me.current && Oe.ok && Array.isArray(Oe.items) && re(Oe.items);
        }
      } finally {
        _ === me.current && j(!1);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ue]
  );
  pe(() => {
    re([]), A(Q);
  }, [ue]);
  const U = V((s = !0) => {
    const u = ee.current, _ = xe.current, se = H.current;
    u.aid && u.cid && se > 0 && be.current.report(u.aid, u.cid, se, s), _.video && se > 2 && ni({
      id: u.epId || u.bvid || String(u.aid),
      bvid: u.bvid || void 0,
      epId: u.epId || void 0,
      url: _.video.url,
      title: _.video.title,
      author: _.ownerName,
      cover: _.video.cover,
      progressSec: Math.floor(se),
      durationSec: Math.floor(Y.current || _.durationSec || 0),
      updatedAt: Date.now()
    });
  }, []);
  pe(() => () => {
    U(!0);
  }, [ue, U]);
  const Ie = V((s, u) => {
    H.current = s, u > 0 && (Y.current = u);
    const _ = Date.now();
    _ - oe.current >= 220 && (oe.current = _, Z(s));
    const se = ee.current, we = xe.current;
    se.aid && se.cid && be.current.report(se.aid, se.cid, s, !1), we.video && _ - E.current >= 5e3 && s > 2 && (E.current = _, ni({
      id: se.epId || se.bvid || String(se.aid),
      bvid: se.bvid || void 0,
      epId: se.epId || void 0,
      url: we.video.url,
      title: we.video.title,
      author: we.ownerName,
      cover: we.video.cover,
      progressSec: Math.floor(s),
      durationSec: Math.floor(u || we.durationSec || 0),
      updatedAt: _
    }));
  }, []), Ne = V(() => {
    const s = !o;
    return m((u) => ({ ...u, danmakuEnabled: s })), r(s ? "弹幕已开启" : "弹幕已关闭"), s;
  }, [o, m, r]), ke = V(() => {
    const s = !$;
    return m((u) => ({ ...u, danmakuHalfScreen: s })), r(s ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), s;
  }, [$, m, r]), Le = V(
    async (s, u) => {
      m((_) => ({ ..._, preferredQn: s })), r(`正在切换至 ${u}…`), await A(s, H.current);
    },
    [m, r, A]
  ), Ae = V(async () => {
    if (!X) return;
    const s = !(b != null && b.liked), u = await K.likeVideo(X, s);
    if (u.needLogin) {
      h();
      return;
    }
    u.ok ? (y((_) => ({
      ..._,
      relation: { ..._.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: s }
    })), r(s ? "已点赞支持 UP 主" : "已取消点赞")) : r(u.error || "点赞失败");
  }, [X, b == null ? void 0 : b.liked, h, y, r]), Be = V(async () => {
    if (!X) return;
    const s = await K.coinVideo(X, 1);
    if (s.needLogin) {
      h();
      return;
    }
    s.ok ? (y((u) => {
      var _;
      return {
        ...u,
        relation: {
          ...u.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((_ = u.relation) == null ? void 0 : _.coinCount) || 0) + 1)
        }
      };
    }), r("投币成功 +1")) : r(s.error || "投币失败");
  }, [X, h, y, r]), a = V(async () => {
    if (!D) return;
    const s = !(b != null && b.favorited), u = await K.favVideo(D, s);
    if (u.needLogin) {
      h();
      return;
    }
    u.ok ? (y((_) => ({
      ..._,
      relation: { ..._.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: s }
    })), r(s ? "已收藏" : "已取消收藏")) : r(u.error || "收藏失败");
  }, [D, b == null ? void 0 : b.favorited, h, y, r]), I = V(async () => {
    if (!X) return;
    const s = await K.tripleVideo(X);
    if (s.needLogin) {
      h();
      return;
    }
    s.ok ? (y((u) => {
      var _;
      return {
        ...u,
        relation: {
          ...u.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((_ = u.relation) == null ? void 0 : _.coinCount) || 0),
          favorited: !0
        }
      };
    }), r("⚡ 一键三连成功！")) : r(s.error || "一键三连失败");
  }, [X, h, y, r]), p = V(async () => {
    if (!(B != null && B.mid)) return;
    const s = !(b != null && b.following), u = await K.followUser(B.mid, s);
    if (u.needLogin) {
      h();
      return;
    }
    u.ok ? (y((_) => ({
      ..._,
      relation: { ..._.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: s },
      owner: _.owner ? { ..._.owner, following: s } : _.owner
    })), r(s ? `已关注 ${B.name}` : `已取消关注 ${B.name}`)) : r(u.error || "操作失败");
  }, [B == null ? void 0 : B.mid, B == null ? void 0 : B.name, b == null ? void 0 : b.following, h, y, r]), g = Me(() => {
    var u;
    const s = (u = c == null ? void 0 : c.qualities) == null ? void 0 : u.find((_) => _.qn === c.currentQn);
    return (s == null ? void 0 : s.label) || (c != null && c.currentQn ? `${c.currentQn}P` : "高清");
  }, [c]);
  pe(() => {
    if (w)
      return w.current = {
        toggleDanmaku: Ne,
        toggleHalfScreen: ke,
        setQualityByLabel: async (s) => {
          const _ = ((c == null ? void 0 : c.qualities) || []).find((se) => se.label.toLowerCase().includes(s.toLowerCase()));
          return _ ? (await Le(_.qn, _.label), !0) : !1;
        },
        like: Ae,
        triple: I,
        getSnapshot: () => ({
          title: (S == null ? void 0 : S.title) || i.title || "",
          bvid: X,
          cid: (c == null ? void 0 : c.cid) || G,
          currentQn: c == null ? void 0 : c.currentQn,
          qualities: ((c == null ? void 0 : c.qualities) || []).map((s) => s.label),
          danmakuEnabled: o,
          danmakuHalfScreen: $,
          currentTime: Math.floor(H.current)
        })
      }, () => {
        w.current = null;
      };
  }, [
    w,
    Ne,
    ke,
    c,
    Le,
    Ae,
    I,
    S == null ? void 0 : S.title,
    i.title,
    X,
    G,
    o,
    $
  ]);
  const C = Me(() => {
    if (le.length === 0) return -1;
    if (l) {
      const u = le.findIndex((_) => _.epId === l || _.id === `ep${l}`);
      if (u >= 0) return u;
    }
    if (M > 1) {
      const u = le.findIndex((_) => _.page === M);
      if (u >= 0) return u;
    }
    const s = le.findIndex((u) => G && u.cid === G || X && u.bvid === X);
    return s >= 0 ? s : 0;
  }, [le, l, M, G, X]), z = Me(() => {
    if (le.length !== 0)
      return le.map((s, u) => ({
        id: s.id,
        title: s.title,
        subtitle: s.badge || s.duration,
        duration: s.durationSec,
        active: u === C,
        onSelect: () => {
          U(!0), k({
            bvid: s.bvid || X,
            aid: s.aid || D,
            cid: s.cid,
            epId: s.epId,
            seasonId: i.seasonId || (S == null ? void 0 : S.seasonId),
            url: s.url,
            page: s.page,
            title: s.title
          });
        }
      }));
  }, [le, C, U, k, X, D, i.seasonId, S == null ? void 0 : S.seasonId]), ne = Me(() => {
    if (C < 0 || C + 1 >= le.length) return;
    const s = le[C + 1];
    return {
      title: s.title,
      subtitle: s.badge || "下一集",
      onPlayNext: () => {
        U(!0), k({
          bvid: s.bvid || X,
          aid: s.aid || D,
          cid: s.cid,
          epId: s.epId,
          seasonId: i.seasonId || (S == null ? void 0 : S.seasonId),
          url: s.url,
          page: s.page,
          title: s.title
        });
      }
    };
  }, [C, le, U, k, X, D, i.seasonId, S == null ? void 0 : S.seasonId]), te = Me(
    () => [
      {
        id: "bili-danmaku",
        label: o ? "关闭弹幕" : "开启弹幕",
        icon: o ? /* @__PURE__ */ t(fi, {}) : /* @__PURE__ */ t(Yi, {}),
        active: o,
        onSelect: () => {
          Ne();
        }
      },
      {
        id: "bili-danmaku-half",
        label: $ ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ t(et, {}),
        active: $,
        onSelect: () => {
          ke();
        }
      },
      {
        id: "bili-like",
        label: b != null && b.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ t(De, {}),
        active: !!(b != null && b.liked),
        onSelect: () => {
          Ae();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ t(Je, {}),
        active: !!(b != null && b.liked && ((b == null ? void 0 : b.coinCount) || 0) > 0 && (b != null && b.favorited)),
        onSelect: () => {
          I();
        }
      }
    ],
    [
      o,
      $,
      b == null ? void 0 : b.liked,
      b == null ? void 0 : b.coinCount,
      b == null ? void 0 : b.favorited,
      Ne,
      ke,
      Ae,
      I
    ]
  ), ve = Me(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer: s }) => /* @__PURE__ */ f("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ t(Ue, { title: "清晰度与音画规格", footer: "高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）", children: ((c == null ? void 0 : c.qualities) || []).map((u) => /* @__PURE__ */ t(
            Fe,
            {
              title: u.label,
              subtitle: [u.hdr ? "HDR" : "", u.dolby ? "杜比音效" : "", u.codecs || ""].filter(Boolean).join(" · ") || void 0,
              value: u.qn === (c == null ? void 0 : c.currentQn) ? "当前" : u.available === !1 ? "需登录/会员" : void 0,
              checked: u.qn === (c == null ? void 0 : c.currentQn),
              onSelect: () => {
                s(), Le(u.qn, u.label);
              }
            },
            u.qn
          )) }),
          /* @__PURE__ */ f(Ue, { title: "弹幕显示设置", children: [
            /* @__PURE__ */ t(ti, { title: "开启实时弹幕", checked: o, onToggle: () => Ne() }),
            /* @__PURE__ */ t(
              ti,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: $,
                onToggle: () => ke()
              }
            )
          ] })
        ] })
      },
      {
        id: "interact",
        label: "互动三连",
        render: ({ closeDrawer: s }) => /* @__PURE__ */ f("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ f(Ue, { title: "互动支持", children: [
            /* @__PURE__ */ t(
              Fe,
              {
                title: "一键三连（点赞 + 投币 + 收藏）",
                icon: /* @__PURE__ */ t(Je, {}),
                checked: !!(b != null && b.liked && ((b == null ? void 0 : b.coinCount) || 0) > 0 && (b != null && b.favorited)),
                onSelect: () => void I()
              }
            ),
            /* @__PURE__ */ t(
              Fe,
              {
                title: b != null && b.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ t(De, {}),
                checked: !!(b != null && b.liked),
                onSelect: () => void Ae()
              }
            ),
            /* @__PURE__ */ t(
              Fe,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ t(mi, {}),
                value: b != null && b.coinCount ? `已投 ${b.coinCount} 枚` : void 0,
                onSelect: () => void Be()
              }
            ),
            /* @__PURE__ */ t(
              Fe,
              {
                title: b != null && b.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ t(pi, {}),
                checked: !!(b != null && b.favorited),
                onSelect: () => void a()
              }
            )
          ] }),
          B && B.mid > 0 && /* @__PURE__ */ f(Ue, { title: "UP 主", children: [
            /* @__PURE__ */ t(
              Fe,
              {
                title: b != null && b.following ? `已关注 ${B.name}` : `关注 ${B.name}`,
                subtitle: `${fe(B.fans)} 粉丝`,
                icon: b != null && b.following ? /* @__PURE__ */ t(ei, {}) : /* @__PURE__ */ t(ii, {}),
                checked: !!(b != null && b.following),
                onSelect: () => void p()
              }
            ),
            /* @__PURE__ */ t(
              Fe,
              {
                title: `进入 ${B.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  s(), U(!0), v(B.mid, B.name);
                }
              }
            )
          ] })
        ] })
      },
      ..._e.length > 0 ? [
        {
          id: "related",
          label: "相关推荐",
          render: ({ closeDrawer: s }) => /* @__PURE__ */ t("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ t(Ue, { title: "接下来播放推荐", children: _e.slice(0, 12).map((u) => /* @__PURE__ */ t(
            Fe,
            {
              title: u.title,
              subtitle: [u.author, u.view ? `${fe(u.view)}播放` : "", u.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                s(), U(!0), k({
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
      o,
      $,
      b,
      B,
      _e,
      Le,
      Ne,
      ke,
      I,
      Ae,
      Be,
      a,
      p,
      U,
      v,
      k
    ]
  ), Ce = R || !(c != null && c.videoUrl);
  if (Ii(() => (U(!0), d(), !0), Ce), Ce)
    return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ f("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ t("div", { className: "t-title3", children: R ? "正在准备硬解播放流…" : J || "播放准备失败" }),
      /* @__PURE__ */ f("p", { className: "t-body bili-secondary", children: [
        (S == null ? void 0 : S.title) || i.title || X || "哔哩哔哩视频",
        ie > 0 ? ` · 将从 ${Bi(ie)} 续播` : ""
      ] }),
      /* @__PURE__ */ f(ye, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !R && /* @__PURE__ */ t(W, { variant: "solid", autoFocus: !0, onSelect: () => void A(Q), children: "重试解析" }),
        /* @__PURE__ */ t(
          W,
          {
            variant: "glass",
            icon: /* @__PURE__ */ t(Re, {}),
            autoFocus: R,
            onSelect: () => {
              U(!0), d();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const $e = C >= 0 ? le[C] : null, L = $e && le.length > 1 ? `${(S == null ? void 0 : S.title) || i.title || ""} · ${$e.title}` : (S == null ? void 0 : S.title) || i.title || X || "哔哩哔哩";
  ge.current || (ge.current = L);
  const O = ge.current;
  return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ t(
    $i,
    {
      src: si(c.videoUrl),
      audioSrc: c.audioUrl ? si(c.audioUrl) : void 0,
      headers: c.headers,
      preferNativeMpv: !0,
      title: O,
      subtitle: B != null && B.name ? `UP · ${B.name}` : (S == null ? void 0 : S.tname) || "哔哩哔哩",
      description: S == null ? void 0 : S.desc,
      metadataBadges: [
        g,
        c.mode === "dash" ? "DASH 硬解" : "MP4",
        o ? $ ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: he((S == null ? void 0 : S.backdrop) || (S == null ? void 0 : S.cover)),
      startSeconds: ie,
      episodes: z,
      nextEpisode: ne,
      onTimeUpdate: Ie,
      onEnded: () => {
        U(!0), ne && ne.onPlayNext();
      },
      onBack: () => {
        U(!0), d();
      },
      overlaySlot: /* @__PURE__ */ t(
        mt,
        {
          items: x,
          currentTime: N,
          enabled: o,
          halfScreen: $,
          mediaKey: ue
        }
      ),
      quickActions: te,
      extraTabs: ve
    }
  ) });
};
function vi(e) {
  if (!e || e.route !== "ai" && !e.command) return null;
  const i = e.command || {}, d = typeof i.tool == "string" ? i.tool.trim() : "";
  if (!d) return null;
  const k = i.args && typeof i.args == "object" && !Array.isArray(i.args) ? i.args : {};
  return { tool: d, args: k };
}
function qe(e) {
  if (e.detailKey) return e.detailKey;
  const i = e.url ? Ve(e.url) : {}, d = e.id ? Ve(e.id) : {}, k = e.bvid ? Ve(e.bvid) : {}, v = e.seasonId || i.seasonId || d.seasonId, h = e.epId || i.epId || d.epId, y = e.bvid || i.bvid || d.bvid || k.bvid;
  return v ? `ss${v}` : h ? `ep${h}` : y || String(e.id || e.url || "");
}
const oi = ({ launch: e }) => {
  var Ie, Ne, ke, Le, Ae, Be;
  const { exit: i, toast: d } = Ee(), k = Si(), v = xi({ key: "browse", kind: "browse" }), [h, y] = P({ loggedIn: !1 }), [w, r] = P("home"), [n, m] = P([]), [o, $] = P([]), [Q, c] = P([]), [q, R] = P(!0), [j, J] = P(!1), [T, x] = P(1), [re, ie] = P(!1), [F, N] = P(!1), [Z, H] = P(""), [Y, E] = P(!1), [oe, be] = P({}), S = de(oe);
  S.current = oe;
  const B = de(null), b = de(null), le = de(null), _e = V(async () => {
    const a = await K.userProfile();
    a && typeof a.loggedIn == "boolean" && y(a);
  }, []);
  pe(() => {
    _e();
  }, [_e]);
  const ue = V(async (a, I = 1, p = !1) => {
    R(!0), J(!1);
    try {
      if (a === "home") {
        const g = await K.homeFeed(I);
        if (g.ok) {
          const C = g.shelves && g.shelves.length > 0 ? g.shelves : Array.isArray(g.items) && g.items.length > 0 ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9", items: g.items }] : [];
          m(g.heroItems || []), $(C), c([]);
        }
      } else if (a === "popular") {
        const g = await K.popularFeed(I, 24);
        if (g.ok) {
          m([]), $([]), x(I), ie(!!g.hasMore);
          const C = g.items || [];
          c((z) => {
            if (!p) return C;
            const ne = new Set(z.map((te) => te.id));
            return [...z, ...C.filter((te) => !ne.has(te.id))];
          });
        }
      } else if (a === "bangumi") {
        const g = await K.bangumiFeed(I);
        if (g.ok) {
          const C = g.shelves && g.shelves.length > 0 ? g.shelves : Array.isArray(g.items) && g.items.length > 0 ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9", items: g.items }] : [];
          m(g.heroItems || []), $(C), c([]);
        }
      } else if (a === "dynamic") {
        const g = await K.dynamicFeed(I);
        m([]), $([]), g.needLogin ? (J(!0), c([])) : c(g.items || []);
      } else if (a === "history") {
        const g = await K.historyFeed();
        m([]), $([]), g.needLogin ? (J(!0), c([])) : c(g.items || []);
      }
    } finally {
      R(!1);
    }
  }, []);
  pe(() => {
    ue(w, 1, !1);
  }, [w, ue]);
  const Se = V(
    async (a, I) => {
      be((g) => {
        var C;
        return {
          ...g,
          [a]: (C = g[a]) != null && C.detail ? g[a] : { detail: null, loading: !0, error: null }
        };
      });
      const p = await K.videoDetail(I);
      return be((g) => ({
        ...g,
        [a]: {
          detail: p.ok ? p : null,
          loading: !1,
          error: p.ok ? null : p.error || "获取视频详情失败"
        }
      })), p;
    },
    []
  ), ge = V(
    (a) => {
      const I = typeof a == "string" ? a : a.url || a.bvid || a.id, p = Ve(I), g = typeof a == "object" && a.bvid || p.bvid, C = typeof a == "object" && a.epId || p.epId, z = typeof a == "object" && a.seasonId || p.seasonId, ne = typeof a == "object" ? a.url : I.startsWith("http") ? I : void 0, te = qe({
        seasonId: z,
        epId: C,
        bvid: g,
        id: typeof a == "object" ? a.id : I,
        url: ne
      });
      te && (v.push({
        key: `detail-${te}-${Date.now()}`,
        kind: "detail",
        mediaKey: te,
        bvid: g,
        epId: C,
        seasonId: z,
        url: ne,
        page: p.page
      }), Se(te, { bvid: g, epId: C, seasonId: z, id: te, url: ne, page: p.page }));
    },
    [v, Se]
  ), me = V(
    (a) => {
      var Ce;
      const I = a.url || a.bvid || a.id || "", p = Ve(I), g = a.bvid || p.bvid, C = a.epId || p.epId, z = a.seasonId || p.seasonId, ne = a.page || p.page || 1, te = a.startSeconds ?? p.t, ve = qe({
        detailKey: a.detailKey,
        seasonId: z,
        epId: C,
        bvid: g,
        id: a.id,
        url: a.url
      });
      ve && (v.push({
        key: `play-${ve}-${ne}-${Date.now()}`,
        kind: "play",
        mediaKey: ve,
        bvid: g,
        aid: a.aid,
        cid: a.cid,
        epId: C,
        seasonId: z,
        url: a.url,
        page: ne,
        startSeconds: te,
        title: a.title
      }), (Ce = S.current[ve]) != null && Ce.detail || Se(ve, { bvid: g, epId: C, seasonId: z, id: ve, url: a.url, page: ne }));
    },
    [v, Se]
  ), ee = V(
    (a, I) => {
      a && v.push({
        key: `space-${a}-${Date.now()}`,
        kind: "space",
        mid: a,
        name: I
      });
    },
    [v]
  ), xe = V(
    (a, I) => {
      be((p) => {
        const g = p[a];
        return g != null && g.detail ? {
          ...p,
          [a]: { ...g, detail: I(g.detail) }
        } : p;
      });
    },
    []
  ), X = V((a, I) => {
    be((p) => {
      var C, z;
      const g = { ...p };
      for (const [ne, te] of Object.entries(g))
        ((z = (C = te.detail) == null ? void 0 : C.owner) == null ? void 0 : z.mid) === a && (g[ne] = {
          ...te,
          detail: {
            ...te.detail,
            owner: { ...te.detail.owner, following: I },
            relation: {
              ...te.detail.relation || { liked: !1, coinCount: 0, favorited: !1, following: I },
              following: I
            }
          }
        });
      return g;
    });
  }, []), D = v.current, G = (D.kind === "detail" || D.kind === "play") && ((Ie = oe[D.mediaKey]) == null ? void 0 : Ie.detail) || null, l = Me(() => {
    var a, I;
    return D.kind === "play" ? null : {
      scene: "nas.browse",
      title: D.kind === "detail" ? ((a = G == null ? void 0 : G.video) == null ? void 0 : a.title) || "视频详情" : D.kind === "space" ? D.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: D.kind === "detail" ? (I = G == null ? void 0 : G.owner) == null ? void 0 : I.name : void 0
    };
  }, [D, G]);
  Ni(l);
  const M = Me(() => {
    if (Q.length > 0) return Q;
    const a = o.flatMap((I) => I.items);
    return [...n, ...a];
  }, [Q, o, n]), A = de({
    currentRoute: D,
    currentDetail: G,
    visibleFeedItems: M,
    feedLoading: q,
    activeTab: w,
    user: h,
    loginOpen: Y,
    searchOpen: F
  });
  A.current = {
    currentRoute: D,
    currentDetail: G,
    visibleFeedItems: M,
    feedLoading: q,
    activeTab: w,
    user: h,
    loginOpen: Y,
    searchOpen: F
  };
  const U = V(
    async (a, I = {}) => {
      var g, C, z, ne, te, ve, Ce, $e;
      const p = A.current;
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
          detail: (g = p.currentDetail) != null && g.video ? {
            bvid: p.currentDetail.video.bvid,
            title: p.currentDetail.video.title,
            owner: (C = p.currentDetail.owner) == null ? void 0 : C.name,
            episodes: ((z = p.currentDetail.episodes) == null ? void 0 : z.length) || 0
          } : null,
          player: ((ne = b.current) == null ? void 0 : ne.getSnapshot()) || null
        };
      if (a === "open_up_space")
        return (ve = (te = p.currentDetail) == null ? void 0 : te.owner) != null && ve.mid ? (ee(p.currentDetail.owner.mid, p.currentDetail.owner.name), { ok: !0, mid: p.currentDetail.owner.mid, name: p.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (a === "follow_up") {
        const L = (($e = (Ce = p.currentDetail) == null ? void 0 : Ce.owner) == null ? void 0 : $e.mid) || (p.currentRoute.kind === "space" ? p.currentRoute.mid : 0);
        if (!L) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const O = I.follow !== !1, s = await K.followUser(L, O);
        return s.needLogin ? (E(!0), { ok: !1, needLogin: !0 }) : (s.ok && X(L, O), s);
      }
      if (a === "switch_tab") {
        const L = String(I.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(L) ? (v.reset({ key: "browse", kind: "browse" }), N(!1), E(!1), r(L), { ok: !0, tabId: L }) : { ok: !1, error: `未知标签: ${L}` };
      }
      if (a === "search_videos") {
        const L = String(I.keyword || "").trim();
        if (!L) return { ok: !1, error: "缺少搜索关键词" };
        H(L), N(!0);
        const O = await K.searchVideos(L, 1, "totalrank");
        return {
          ok: O.ok,
          keyword: L,
          items: (O.items || []).slice(0, 10).map((s, u) => ({
            index: u,
            bvid: s.bvid || s.id,
            title: s.title,
            author: s.author
          }))
        };
      }
      if (a === "open_video") {
        if (I.id) {
          const s = String(I.id).trim();
          return me({ id: s, url: s.startsWith("http") ? s : void 0 }), { ok: !0, id: s };
        }
        let L = p.visibleFeedItems;
        if (L.length === 0 && p.feedLoading)
          return le.current = { ...I }, { ok: !0, pending: !0 };
        if (L.length === 0) {
          const s = await K.homeFeed(1);
          if (s.ok) {
            const u = (s.shelves || []).flatMap((_) => _.items);
            L = [...s.heroItems || [], ...u];
          }
          if (L.length === 0) {
            const u = await K.popularFeed(1, 12);
            u.ok && Array.isArray(u.items) && (L = u.items);
          }
        }
        let O;
        if (typeof I.index == "number" && L[I.index])
          O = L[I.index];
        else if (typeof I.title == "string" && I.title.trim()) {
          const s = I.title.trim().toLowerCase();
          O = L.find((u) => u.title.toLowerCase().includes(s));
        }
        return O ? (me({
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
        return E(!0), { ok: !0 };
      if (a === "go_back")
        return p.loginOpen ? (E(!1), { ok: !0, action: "closed_login" }) : p.searchOpen ? (N(!1), { ok: !0, action: "closed_search" }) : v.canPop ? (v.pop(), { ok: !0, action: "popped_route" }) : (i(), { ok: !0, action: "exited_app" });
      if (a === "player_control") {
        const L = b.current;
        if (!L) return { ok: !1, error: "当前未处于播放界面" };
        const O = String(I.action || "");
        return O === "toggle_danmaku" ? { ok: !0, danmakuEnabled: L.toggleDanmaku() } : O === "half_danmaku" ? { ok: !0, danmakuHalfScreen: L.toggleHalfScreen() } : O === "set_quality" ? { ok: await L.setQualityByLabel(String(I.value || "1080P")) } : O === "like" ? (await L.like(), { ok: !0 }) : O === "triple_like" ? (await L.triple(), { ok: !0 }) : O === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${O}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${a}` };
    },
    [v, ee, X, me, i]
  );
  return pe(() => {
    const a = le.current;
    a && (M.length > 0 || !q) && (le.current = null, U("open_video", a));
  }, [M, q, U]), pe(() => {
    var I, p;
    if (!k) {
      B.current = null;
      return;
    }
    if (!e || e === B.current || !e.route && !e.command) return;
    B.current = e;
    const a = vi(e);
    if (a) {
      U(a.tool, a.args);
      return;
    }
    if (e.route === "play" && e.params) {
      me({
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
      const g = typeof e.params.epId == "string" ? `ep${e.params.epId.replace(/^ep/i, "")}` : "", C = typeof e.params.seasonId == "string" ? `ss${e.params.seasonId.replace(/^ss/i, "")}` : "", z = String(
        e.params.bvid || g || C || e.params.url || e.params.id || ""
      );
      z && ge(z);
      return;
    }
    if (e.route === "search") {
      const g = String(((I = e.params) == null ? void 0 : I.keyword) || "");
      H(g), N(!0);
      return;
    }
    if (e.route === "login") {
      E(!0);
      return;
    }
    if (e.route === "browse" && (N(!1), E(!1), v.reset({ key: "browse", kind: "browse" }), (p = e.params) != null && p.tabId)) {
      const g = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(g) && r(g);
    }
  }, [k, e, me, ge, U, v]), Ci({
    route: D.kind === "play" ? "play" : D.kind === "detail" ? "detail" : D.kind === "space" ? "up_space" : "browse",
    activeTab: w,
    loggedIn: h.loggedIn,
    userName: h.name || null,
    searchOpen: F,
    loginOpen: Y,
    detailTitle: ((Ne = G == null ? void 0 : G.video) == null ? void 0 : Ne.title) || null,
    detailBvid: ((ke = G == null ? void 0 : G.video) == null ? void 0 : ke.bvid) || null,
    upName: ((Le = G == null ? void 0 : G.owner) == null ? void 0 : Le.name) || (D.kind === "space" ? D.name : null) || null,
    upMid: ((Ae = G == null ? void 0 : G.owner) == null ? void 0 : Ae.mid) || (D.kind === "space" ? D.mid : null) || null,
    player: ((Be = b.current) == null ? void 0 : Be.getSnapshot()) || null
  }), Pe("get_feed", () => U("get_feed")), Pe("open_up_space", () => U("open_up_space")), Pe("follow_up", (a) => U("follow_up", a)), Pe("switch_tab", (a) => U("switch_tab", a)), Pe("search_videos", (a) => U("search_videos", a)), Pe("open_video", (a) => U("open_video", a)), Pe("open_login_qr", () => U("open_login_qr")), Pe("go_back", () => U("go_back")), Pe("player_control", (a) => U("player_control", a)), /* @__PURE__ */ f("div", { className: "bili-root", children: [
    /* @__PURE__ */ t(
      _i,
      {
        stack: v.stack,
        onPop: v.pop,
        renderScreen: (a) => {
          if (a.kind === "browse")
            return /* @__PURE__ */ t(
              nt,
              {
                activeTab: w,
                onTabChange: r,
                user: h,
                heroItems: n,
                shelves: o,
                gridItems: Q,
                loading: q,
                needLogin: j,
                hasMorePopular: re,
                onRefresh: () => void ue(w, 1, !1),
                onLoadMorePopular: () => void ue("popular", T + 1, !0),
                onOpenSearch: () => N(!0),
                onOpenLogin: () => E(!0),
                onOpenDetail: ge,
                onPlayDirectly: (p) => me({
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
            const p = oe[a.mediaKey] || { detail: null, loading: !0, error: null };
            return /* @__PURE__ */ t(
              lt,
              {
                detailRecord: p,
                onBack: v.pop,
                onPlay: (g, C) => {
                  var z, ne, te, ve, Ce, $e, L;
                  me({
                    detailKey: a.mediaKey,
                    url: (C == null ? void 0 : C.url) || ((z = g.video) == null ? void 0 : z.url),
                    bvid: (C == null ? void 0 : C.bvid) || ((ne = g.video) == null ? void 0 : ne.bvid),
                    aid: (C == null ? void 0 : C.aid) || ((te = g.video) == null ? void 0 : te.aid),
                    cid: (C == null ? void 0 : C.cid) || ((ve = g.video) == null ? void 0 : ve.cid),
                    epId: (C == null ? void 0 : C.epId) || ((Ce = g.video) == null ? void 0 : Ce.epId),
                    seasonId: ($e = g.video) == null ? void 0 : $e.seasonId,
                    page: C == null ? void 0 : C.page,
                    title: (L = g.video) == null ? void 0 : L.title
                  });
                },
                onOpenRelated: ge,
                onOpenUpSpace: ee,
                onRequireLogin: () => E(!0),
                onPatchDetail: (g) => xe(a.mediaKey, g)
              }
            );
          }
          if (a.kind === "space")
            return /* @__PURE__ */ t(
              dt,
              {
                mid: a.mid,
                name: a.name,
                onBack: v.pop,
                onSelectVideo: ge,
                onFollowSynced: X,
                onRequireLogin: () => E(!0)
              }
            );
          const I = oe[a.mediaKey];
          return /* @__PURE__ */ t(
            ht,
            {
              detail: (I == null ? void 0 : I.detail) || null,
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
              onBack: v.pop,
              onSwitchEpisodeOrVideo: (p) => {
                var ne;
                const g = p.seasonId || (p.epId ? a.seasonId : void 0), C = !!(g && (p.epId || p.page)), z = qe({
                  detailKey: C ? a.mediaKey : void 0,
                  seasonId: g,
                  epId: p.epId,
                  bvid: p.bvid,
                  url: p.url
                });
                v.replace({
                  key: `play-${z}-${p.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: z,
                  bvid: p.bvid,
                  aid: p.aid,
                  cid: p.cid,
                  epId: p.epId,
                  seasonId: g,
                  url: p.url,
                  page: p.page,
                  startSeconds: 0,
                  title: p.title
                }), z && !((ne = S.current[z]) != null && ne.detail) && Se(z, {
                  bvid: p.bvid,
                  epId: p.epId,
                  seasonId: g,
                  id: z,
                  url: p.url,
                  page: p.page
                });
              },
              onOpenUpSpace: ee,
              onRequireLogin: () => E(!0),
              onPatchDetail: (p) => xe(a.mediaKey, p),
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
        initialKeyword: Z,
        onClose: () => N(!1),
        onSelectVideo: (a) => ge(a)
      }
    ),
    /* @__PURE__ */ t(
      ot,
      {
        open: Y,
        user: h,
        onClose: () => E(!1),
        onAuthChanged: (a) => {
          y(a), a.loggedIn && (w === "dynamic" || w === "history") ? ue(w, 1, !1) : a.loggedIn && d(`欢迎回来，${a.name || "B站用户"}`);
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
