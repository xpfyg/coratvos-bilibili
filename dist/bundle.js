const _i = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", xi = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", Ai = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: _t,
  FocusGroup: ke,
  FocusScope: xt,
  useFocusable: At,
  useIsFocused: Pt,
  useSystem: ze,
  useIsAppActive: Pi,
  useParallax: $t,
  useDesignUnit: Ft,
  spring: Lt,
  ease: Tt,
  duration: Bt,
  fade: Rt,
  stagger: Vt,
  NativeBridge: pi,
  isNativeHost: Ge,
  CoraSpeech: Ut,
  useSystemPrefs: Ht,
  updateSystemPrefs: Et,
  triggerScreensaverNow: Kt,
  getActiveProfile: qt,
  getSystemPrefs: jt,
  inferWallpaperKindFromUrl: zt,
  useI18n: Ot,
  t: Qt,
  translate: Gt,
  getActiveLocale: Wt,
  resolveSystemLocale: Jt,
  localizeAppManifest: Zt,
  localizeProfileName: Yt,
  registerAppI18n: Dt,
  useAppI18n: Xt,
  LOCALE_DESCRIPTORS: en,
  LANGUAGE_CYCLE_ORDER: tn,
  useCommercialEntitlement: nn,
  getEntitlementSnapshot: sn,
  validateProLicenseKey: rn,
  generateProLicenseKey: an,
  hasProFeature: on,
  TRIAL_DAYS: ln,
  PinPadSheet: cn,
  useBack: $i,
  useRemoteCommand: dn,
  useRemoteProfile: Fi,
  useInputPassthrough: un,
  useRawKey: mn,
  useAIContext: Li,
  useAIAction: Fe,
  TVScrollView: ni,
  TVButton: W,
  TVTabs: Je,
  Poster: je,
  Shelf: Xe,
  PosterGrid: si,
  TVCard: De,
  TVTextField: Ti,
  TVSection: Ee,
  TVListRow: Be,
  TVToggleRow: ci,
  TVCycleRow: pn,
  Sheet: ri,
  ProgressBar: fn,
  TVNavigationStack: Bi,
  useNavigationStack: Ri,
  createAppStore: Vi,
  useAppStore: Ui,
  shallowEqual: hn,
  TVVideoPlayer: bn,
  TVPlayerViewController: Hi,
  usePlaybackProgress: gn,
  createProgressTracker: vn,
  useDrmAuth: yn,
  acquireUnderlaySurface: kn,
  releaseUnderlaySurface: Sn,
  resolveCachedImageUrl: fi,
  resolveProxiedMediaUrl: Ei,
  QRCodeSVG: Ki,
  encodeQRMatrix: wn,
  AudioSession: In,
  useAudioSession: Nn,
  useAudioTime: Cn,
  AppAIRegistry: Mn
} = Ai;
async function ne(e, i = {}) {
  try {
    return await (await fetch("/api/app-rpc/bilibili", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ operation: e, params: i })
    })).json();
  } catch (l) {
    return { ok: !1, error: (l == null ? void 0 : l.message) || "网络请求失败" };
  }
}
const Ze = Vi("bilibili", {
  danmakuEnabled: !0,
  danmakuHalfScreen: !1,
  preferredQn: 80,
  watchHistory: []
});
function di(e) {
  Ze.set((i) => {
    const g = (Array.isArray(i.watchHistory) ? i.watchHistory : []).filter((v) => v.id !== e.id);
    return {
      ...i,
      watchHistory: [e, ...g].slice(0, 48)
    };
  });
}
function qi(e) {
  const l = (Ze.get().watchHistory || []).find((g) => g.id === e || g.bvid === e || g.epId === e);
  return !l || l.progressSec <= 5 || l.durationSec > 0 && l.progressSec >= l.durationSec - 12 ? 0 : Math.floor(l.progressSec);
}
function Ke(e) {
  const i = String(e || "").trim();
  if (!i) return {};
  let l, g;
  try {
    if (i.includes("?")) {
      const S = new URL(i.startsWith("http") ? i : `https://www.bilibili.com${i.startsWith("/") ? "" : "/"}${i}`), w = Number(S.searchParams.get("p") || 0);
      w > 1 && (l = w);
      const o = Number(S.searchParams.get("t") || 0);
      o > 0 && (g = Math.floor(o));
    }
  } catch {
  }
  const v = i.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || i.match(/^(ep|ss)(\d+)$/i);
  if (v)
    return v[1].toLowerCase() === "ep" ? { epId: v[2], t: g } : { seasonId: v[2], t: g };
  const u = i.match(/(BV[0-9A-Za-z]+)/i);
  return u ? { bvid: u[1], page: l, t: g } : {};
}
function ye(e) {
  return e ? fi(e) : "";
}
function ui(e) {
  return e ? Ge() ? e : Ei(e) : "";
}
function ge(e) {
  const i = Number(e || 0);
  return !Number.isFinite(i) || i <= 0 ? "0" : i >= 1e8 ? `${(i / 1e8).toFixed(1)}亿` : i >= 1e4 ? `${(i / 1e4).toFixed(1)}万` : String(Math.floor(i));
}
function ji(e) {
  const i = Number(e || 0);
  if (!i) return "";
  const l = new Date(i * 1e3);
  return `${l.getFullYear()}-${String(l.getMonth() + 1).padStart(2, "0")}-${String(l.getDate()).padStart(2, "0")}`;
}
function zi(e) {
  const i = Math.max(0, Math.floor(Number(e || 0))), l = Math.floor(i / 3600), g = Math.floor(i % 3600 / 60), v = i % 60, u = (S) => String(S).padStart(2, "0");
  return l > 0 ? `${l}:${u(g)}:${u(v)}` : `${u(g)}:${u(v)}`;
}
function Oi(e = ne, i = 1e4) {
  let l = 0, g = "", v = -1;
  return {
    async report(u, S, w, o = !1) {
      if (!u || !S) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(w) || 0)), p = `${u}:${S}`, a = Date.now();
      if (!o) {
        if (p === g && Math.abs(n - v) < 3) return { skipped: !0 };
        if (p === g && a - l < i) return { skipped: !0 };
      }
      return g = p, v = n, l = a, e("reportProgress", { aid: u, cid: S, progressSec: n });
    },
    reset() {
      l = 0, g = "", v = -1;
    }
  };
}
function hi(e) {
  if (!(e != null && e.video)) return [];
  if (Array.isArray(e.episodes) && e.episodes.length > 0)
    return e.episodes;
  const i = e.video, l = i.parts;
  return !Array.isArray(l) || l.length === 0 ? [] : l.map((g, v) => {
    const u = g.page ?? v + 1;
    return {
      id: `p${u}-${g.cid ?? v}`,
      bvid: i.bvid,
      aid: i.aid,
      cid: g.cid,
      page: u,
      title: g.title || `P${u}`,
      duration: g.duration,
      durationSec: g.durationSec,
      url: i.bvid ? `https://www.bilibili.com/video/${i.bvid}?p=${u}` : i.url
    };
  });
}
const z = {
  userProfile: () => ne("userProfile"),
  qrGenerate: () => ne("qrGenerate"),
  qrPoll: (e) => ne("qrPoll", { qrcodeKey: e }),
  logout: () => ne("logout"),
  homeFeed: (e = 1) => ne("homeFeed", { page: e }),
  popularFeed: (e = 1, i = 24) => ne("popularFeed", { page: e, pageSize: i }),
  bangumiFeed: (e = 1) => ne("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => ne("dynamicFeed", { page: e }),
  historyFeed: () => ne("historyFeed", {}),
  searchVideos: (e, i = 1, l = "totalrank") => ne("searchVideos", { keyword: e, page: i, order: l }),
  videoDetail: (e) => ne("videoDetail", e),
  videoComments: (e) => ne("videoComments", e),
  commentReplies: (e) => ne("commentReplies", e),
  playUrl: (e) => ne("playUrl", e),
  danmaku: (e) => ne("danmaku", e),
  reportProgress: (e) => ne("reportProgress", e),
  likeVideo: (e, i) => ne("likeVideo", { bvid: e, like: i }),
  coinVideo: (e, i = 1) => ne("coinVideo", { bvid: e, multiply: i }),
  favVideo: (e, i) => ne("favVideo", { aid: e, fav: i }),
  tripleVideo: (e) => ne(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, i) => ne("followUser", { mid: e, follow: i }),
  upSpace: (e) => ne("upSpace", e)
}, _n = [
  "get_feed",
  "open_up_space",
  "follow_up",
  "switch_tab",
  "search_videos",
  "open_video",
  "open_login_qr",
  "go_back",
  "player_control"
], xn = {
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
      { src: _i, depth: 0 },
      { src: xi, depth: 1 }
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
  topShelf: () => Promise.resolve().then(() => Yi).then((e) => e.provider),
  entry: () => Promise.resolve().then(() => Mt),
  ai: {
    summary: "哔哩哔哩 TV 原生大屏客户端：支持推荐/热门/番剧/动态/历史频道浏览、搜索、影视级详情页（一键三连/点赞/投币/收藏/评论/楼中楼/相关推荐）、UP 主空间、扫码登录以及系统播放器 DASH 4K/HDR/杜比硬解与实时弹幕控制。",
    getState: () => {
      const e = Ze.get();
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
          const l = String(e.tabId || "home");
          return i.launch({ route: "browse", params: { tabId: l } }), { ok: !0, tabId: l };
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
          const l = String(e.keyword || "").trim();
          return i.launch({ route: "search", params: { keyword: l } }), { ok: !0, keyword: l };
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
}, bi = "coraos.bili.topshelf.v1";
function Qi(e) {
  if (!e) return "";
  const i = e.trim();
  return i.startsWith("//") ? `https:${i}` : i.startsWith("http://") ? i.replace("http://", "https://") : i;
}
function Gi(e) {
  const i = Number(e || 0);
  return !Number.isFinite(i) || i <= 0 ? "" : i >= 1e8 ? `${(i / 1e8).toFixed(1)}亿播放` : i >= 1e4 ? `${(i / 1e4).toFixed(1)}万播放` : `${i}播放`;
}
function Wi() {
  try {
    const e = localStorage.getItem(bi);
    if (!e) return [];
    const i = JSON.parse(e);
    if (Array.isArray(i.items) && i.items.length > 0 && Date.now() - (i.ts || 0) < 900 * 1e3)
      return i.items;
  } catch {
  }
  return [];
}
function Ji(e) {
  try {
    localStorage.setItem(bi, JSON.stringify({ ts: Date.now(), items: e }));
  } catch {
  }
}
const Zi = {
  async load() {
    var i;
    const e = Wi();
    if (e.length > 0)
      return { style: "carousel", items: e };
    try {
      const l = await pi.proxyFetch({
        url: "https://api.bilibili.com/x/web-interface/popular?ps=8&pn=1",
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://www.bilibili.com/"
        }
      });
      if (!l.ok || !l.body) return null;
      const g = JSON.parse(l.body);
      if (g.code !== 0 || !Array.isArray((i = g.data) == null ? void 0 : i.list)) return null;
      const v = g.data.list.filter((u) => u.bvid && u.title && u.pic).slice(0, 5).map((u) => {
        var n, p, a;
        const S = Qi(u.pic).replace(/@.*$/, ""), w = fi(S), o = `https://www.bilibili.com/video/${u.bvid}`;
        return {
          id: u.bvid,
          title: u.title,
          meta: [
            (n = u.owner) != null && n.name ? `UP · ${u.owner.name}` : "",
            Gi((p = u.stat) == null ? void 0 : p.view),
            ((a = u.rcmd_reason) == null ? void 0 : a.content) || ""
          ].filter(Boolean),
          overview: u.desc || "哔哩哔哩全站热门精选",
          image: w,
          actionLabel: "立即观看",
          action: { appId: "bilibili", route: "play", params: { bvid: u.bvid, url: o, title: u.title } }
        };
      });
      return v.length === 0 ? null : (Ji(v), { style: "carousel", items: v });
    } catch {
      return null;
    }
  }
}, Yi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: Zi
}, Symbol.toStringTag, { value: "Module" })), Di = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: Ve, jsx: t, jsxs: h } = Di, Xi = globalThis.__CORA_RUNTIME__.React, {
  Children: An,
  Component: Pn,
  Fragment: $n,
  PureComponent: Fn,
  StrictMode: Ln,
  Suspense: Tn,
  cloneElement: Bn,
  createContext: Rn,
  createElement: ei,
  createRef: Vn,
  forwardRef: gi,
  isValidElement: Un,
  lazy: Hn,
  memo: En,
  startTransition: Kn,
  useCallback: H,
  useContext: qn,
  useDebugValue: jn,
  useDeferredValue: zn,
  useEffect: fe,
  useId: On,
  useImperativeHandle: Qn,
  useInsertionEffect: Gn,
  useLayoutEffect: Wn,
  useMemo: Ne,
  useReducer: Jn,
  useRef: re,
  useState: P,
  useSyncExternalStore: Zn,
  useTransition: Yn,
  version: Dn
} = Xi;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const et = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), vi = (...e) => e.filter((i, l, g) => !!i && i.trim() !== "" && g.indexOf(i) === l).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var it = {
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
const tt = gi(
  ({
    color: e = "currentColor",
    size: i = 24,
    strokeWidth: l = 2,
    absoluteStrokeWidth: g,
    className: v = "",
    children: u,
    iconNode: S,
    ...w
  }, o) => ei(
    "svg",
    {
      ref: o,
      ...it,
      width: i,
      height: i,
      stroke: e,
      strokeWidth: g ? Number(l) * 24 / Number(i) : l,
      className: vi("lucide", v),
      ...w
    },
    [
      ...S.map(([n, p]) => ei(n, p)),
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
const le = (e, i) => {
  const l = gi(
    ({ className: g, ...v }, u) => ei(tt, {
      ref: u,
      iconNode: i,
      className: vi(`lucide-${et(e)}`, g),
      ...v
    })
  );
  return l.displayName = `${e}`, l;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qe = le("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yi = le("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ki = le("Coins", [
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
const nt = le("Eye", [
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
const st = le("Flame", [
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
const rt = le("Info", [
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
const at = le("LogOut", [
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
const ot = le("MessageSquareOff", [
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
const Si = le("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wi = le("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ii = le("RefreshCw", [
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
const Ni = le("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lt = le("ShieldCheck", [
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
const ct = le("SquareSplitVertical", [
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
const ii = le("ThumbsUp", [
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
const ai = le("UserCheck", [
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
const oi = le("UserPlus", [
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
const dt = le("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ti = le("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), ut = [
  { id: "home", label: "精选推荐" },
  { id: "popular", label: "热门" },
  { id: "bangumi", label: "番剧影视" },
  { id: "dynamic", label: "关注动态" },
  { id: "history", label: "观看历史" }
], mt = ({
  activeTab: e,
  onTabChange: i,
  user: l,
  heroItems: g,
  shelves: v,
  gridItems: u,
  loading: S,
  needLogin: w,
  hasMorePopular: o,
  onRefresh: n,
  onLoadMorePopular: p,
  onOpenSearch: a,
  onOpenLogin: F,
  onOpenDetail: G,
  onPlayDirectly: C
}) => {
  var R;
  const [E, K] = P(0), [r, J] = P("");
  fe(() => {
    K(0), J("");
  }, [e]);
  const B = g.length > 0 ? g : [], V = B[E % Math.max(1, B.length)] || null, ce = Ne(() => {
    var Q;
    const _ = r || (V == null ? void 0 : V.backdrop) || (V == null ? void 0 : V.cover) || ((Q = u[0]) == null ? void 0 : Q.backdrop) || "";
    return ye(_);
  }, [r, V, u]), $ = (e === "home" || e === "bangumi") && V !== null;
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-browse-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      ce && /* @__PURE__ */ t("img", { className: "bili-backdrop-img", src: ce, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim" }),
      /* @__PURE__ */ t("div", { className: "bili-pink-glow" })
    ] }),
    /* @__PURE__ */ h("header", { className: "bili-header", children: [
      /* @__PURE__ */ h("div", { className: "bili-brand", children: [
        /* @__PURE__ */ t("span", { className: "bili-brand-badge", children: "B" }),
        /* @__PURE__ */ t("span", { className: "t-callout bili-brand-name", children: "哔哩哔哩" })
      ] }),
      /* @__PURE__ */ t("div", { className: "bili-nav-pill glass-thin", children: /* @__PURE__ */ t(Je, { id: "bili-main-tabs", items: ut, value: e, onChange: i, variant: "pill" }) }),
      /* @__PURE__ */ h(ke, { id: "bili-header-tools", className: "bili-header-tools", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(Ii, {}), aiLabel: "刷新频道", onSelect: n }),
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(Ni, {}), aiLabel: "搜索视频", onSelect: a, children: "搜索" }),
        /* @__PURE__ */ t(
          W,
          {
            variant: l.loggedIn ? "glass" : "solid",
            icon: l.loggedIn && l.avatar ? /* @__PURE__ */ t("img", { className: "bili-mini-avatar", src: ye(l.avatar), alt: "" }) : /* @__PURE__ */ t(dt, {}),
            aiLabel: l.loggedIn ? l.name || "账号" : "扫码登录",
            onSelect: F,
            children: l.loggedIn ? l.name || "已登录" : "登录"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ h(ni, { className: "bili-browse-scroll", maskTop: !0, children: [
      $ && V && /* @__PURE__ */ t("section", { className: "bili-hero-stage", children: /* @__PURE__ */ h("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ h("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ t("span", { className: "bili-pill is-pink", children: V.eyebrow || "哔哩哔哩精选" }),
          (R = V.badges) == null ? void 0 : R.map((_) => /* @__PURE__ */ t("span", { className: "bili-pill", children: _ }, _))
        ] }),
        /* @__PURE__ */ t("h1", { className: "t-title2 bili-hero-title", children: V.title }),
        /* @__PURE__ */ t("p", { className: "t-body bili-hero-desc", children: [V.author ? `UP · ${V.author}` : "", V.stat, V.duration, V.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ h(ke, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ t(W, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(wi, {}), autoFocus: !0, onSelect: () => C(V), children: "立即播放" }),
          /* @__PURE__ */ t(W, { variant: "glass", size: "lg", icon: /* @__PURE__ */ t(rt, {}), onSelect: () => G(V), children: "视频详情" }),
          B.length > 1 && /* @__PURE__ */ h(
            W,
            {
              variant: "glass",
              size: "md",
              onSelect: () => K((_) => (_ + 1) % B.length),
              children: [
                "下一条 (",
                E % B.length + 1,
                "/",
                B.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ t("div", { className: `bili-content-body ${$ ? "has-hero" : "no-hero"}`, children: S && v.length === 0 && u.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : w ? /* @__PURE__ */ h("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ t("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ t("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ t(ke, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "solid", size: "lg", autoFocus: !0, onSelect: F, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ t("div", { className: "bili-shelves-stack", children: v.map((_, Q) => /* @__PURE__ */ t(Xe, { id: `bili-shelf-${e}-${_.id}`, title: _.title, children: _.items.map((q, Y) => /* @__PURE__ */ t(
        je,
        {
          aspect: _.cardAspect === "2:3" || q.cardAspect === "2:3" ? "poster" : "landscape",
          image: ye(q.cover),
          title: q.title,
          subtitle: [q.subtitle, q.stat].filter(Boolean).join(" · "),
          badge: q.topBadge || q.duration,
          autoFocus: !$ && Q === 0 && Y === 0,
          onFocus: () => J(q.backdrop || q.cover),
          onSelect: () => G(q)
        },
        q.id || `${_.id}-${Y}`
      )) }, _.id)) }) : u.length > 0 ? /* @__PURE__ */ h(Ve, { children: [
        /* @__PURE__ */ t("div", { className: "bili-grid-head", children: /* @__PURE__ */ t("h2", { className: "t-headline", children: e === "popular" ? "全站热门综合" : e === "dynamic" ? "关注动态更新" : "继续观看 · 历史记录" }) }),
        /* @__PURE__ */ t(si, { id: `bili-grid-${e}`, columns: 4, children: u.map((_, Q) => /* @__PURE__ */ t(
          je,
          {
            aspect: "landscape",
            image: ye(_.cover),
            title: _.title,
            subtitle: [_.author, _.stat].filter(Boolean).join(" · "),
            badge: _.topBadge || _.duration,
            progress: _.progressSec && _.durationSec ? Math.min(1, _.progressSec / Math.max(1, _.durationSec)) : void 0,
            autoFocus: Q === 0,
            onFocus: () => J(_.backdrop || _.cover),
            onSelect: () => G(_)
          },
          _.id || `grid-${Q}`
        )) }),
        e === "popular" && o && /* @__PURE__ */ t(ke, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: p, children: S ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, pt = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], ft = ({ open: e, initialKeyword: i = "", onClose: l, onSelectVideo: g }) => {
  const [v, u] = P(i), [S, w] = P("totalrank"), [o, n] = P([]), [p, a] = P(!1), [F, G] = P(""), [C, E] = P(1), [K, r] = P(!1), J = re(""), B = re(S);
  B.current = S;
  const V = H(
    async ($, R, _ = 1, Q = !1) => {
      const q = $.trim();
      if (q) {
        a(!0);
        try {
          const Y = await z.searchVideos(q, _, R), U = Y.items || [];
          G(q), E(_), r(_ < Number(Y.numPages || 1) && U.length > 0), n((ae) => {
            if (!Q) return U;
            const he = new Set(ae.map((Se) => Se.id));
            return [...ae, ...U.filter((Se) => !he.has(Se.id))];
          });
        } finally {
          a(!1);
        }
      }
    },
    []
  );
  return fe(() => {
    if (!e) {
      J.current = "";
      return;
    }
    const $ = i.trim();
    $ && $ !== J.current && (J.current = $, u($), V($, B.current, 1, !1));
  }, [e, i, V]), /* @__PURE__ */ h(
    ri,
    {
      id: "bili-search",
      open: e,
      onClose: l,
      title: "搜索哔哩哔哩",
      subtitle: "选中输入框后可用手机遥控器直接输入，或使用外接键盘搜索",
      size: "tall",
      children: [
        /* @__PURE__ */ h("div", { className: "bili-search-bar-row", children: [
          /* @__PURE__ */ t(
            Ti,
            {
              id: "bili-search-input",
              value: v,
              onChange: u,
              onSubmit: ($) => void V($, S, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ t(Ni, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ t(W, { variant: "solid", onSelect: () => void V(v, S, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ t("div", { className: "bili-search-orders", children: /* @__PURE__ */ t(Je, { id: "bili-search-order", items: pt, value: S, onChange: ($) => {
          w($), v.trim() && V(v, $, 1, !1);
        }, variant: "pill" }) }),
        p && o.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : o.length > 0 ? /* @__PURE__ */ h(Ve, { children: [
          /* @__PURE__ */ t(si, { id: "bili-search-grid", columns: 4, children: o.map(($) => /* @__PURE__ */ t(
            je,
            {
              aspect: "landscape",
              image: ye($.cover),
              title: $.title,
              subtitle: [$.author, $.stat, $.duration].filter(Boolean).join(" · "),
              badge: $.duration || $.topBadge,
              onSelect: () => {
                l(), g($);
              }
            },
            $.id
          )) }),
          K && /* @__PURE__ */ t(ke, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void V(F, S, C + 1, !0), children: p ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : F ? /* @__PURE__ */ h("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          F,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, ht = ({ open: e, user: i, onClose: l, onAuthChanged: g }) => {
  const { toast: v } = ze(), [u, S] = P(""), [w, o] = P(""), [n, p] = P("请使用哔哩哔哩手机客户端扫描二维码"), [a, F] = P(!1), G = re(null), C = H(() => {
    G.current !== null && (clearInterval(G.current), G.current = null);
  }, []), E = H(async () => {
    C(), F(!0), p("正在生成登录二维码…");
    try {
      const r = await z.qrGenerate();
      if (!r.ok || !r.url || !r.qrcodeKey) {
        p(r.error || "生成二维码失败，请重试"), S(""), o("");
        return;
      }
      S(r.url), o(r.qrcodeKey), p("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      F(!1);
    }
  }, [C]);
  fe(() => {
    if (!e) {
      C();
      return;
    }
    return i.loggedIn || E(), C;
  }, [e, i.loggedIn, E, C]), fe(() => {
    if (!(!e || i.loggedIn || !w))
      return C(), G.current = setInterval(async () => {
        const r = await z.qrPoll(w);
        if (!(!r.ok && r.code === -1))
          if (r.code === 0) {
            C();
            const J = r.profile || await z.userProfile();
            g(J.loggedIn ? J : { loggedIn: !0, name: "B站用户" }), v("哔哩哔哩账号登录成功"), l();
          } else r.code === 86090 ? p("已扫码，请在手机上点击确认登录") : r.code === 86038 && (p("二维码已过期，请点击刷新二维码"), C());
      }, 2e3), C;
  }, [e, i.loggedIn, w, C, g, l, v]);
  const K = H(async () => {
    await z.logout(), g({ loggedIn: !1 }), v("已退出哔哩哔哩登录");
  }, [g, v]);
  return /* @__PURE__ */ t(
    ri,
    {
      id: "bili-login",
      open: e,
      onClose: l,
      title: i.loggedIn ? "哔哩哔哩账号" : "扫码登录哔哩哔哩",
      subtitle: i.loggedIn ? "已同步登录态与高画质权限" : "解锁 4K / HDR / 杜比视界、关注动态与一键三连",
      size: "auto",
      children: i.loggedIn ? /* @__PURE__ */ h("div", { className: "bili-login-logged", children: [
        /* @__PURE__ */ h("div", { className: "bili-login-profile", children: [
          i.avatar ? /* @__PURE__ */ t("img", { className: "bili-login-avatar", src: ye(i.avatar), alt: i.name || "用户" }) : /* @__PURE__ */ t("div", { className: "bili-login-avatar is-placeholder" }),
          /* @__PURE__ */ h("div", { className: "bili-login-meta", children: [
            /* @__PURE__ */ t("div", { className: "t-title3", children: i.name || "哔哩哔哩用户" }),
            /* @__PURE__ */ h("div", { className: "bili-login-badges", children: [
              i.vipLabel && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: i.vipLabel }),
              /* @__PURE__ */ h("span", { className: "bili-pill t-footnote", children: [
                /* @__PURE__ */ t(lt, { className: "bili-inline-icon" }),
                " UID ",
                i.mid || "已验证"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ h(ke, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(at, {}), onSelect: () => void K(), children: "退出当前账号" }),
          /* @__PURE__ */ t(W, { variant: "solid", autoFocus: !0, onSelect: l, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ h("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ t("div", { className: "bili-qr-box", children: u ? /* @__PURE__ */ t(Ki, { value: u, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ t("div", { className: "bili-qr-placeholder t-caption", children: a ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ h("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ t("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ t("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ h(ke, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ t(W, { variant: "solid", icon: /* @__PURE__ */ t(Ii, {}), autoFocus: !0, onSelect: () => void E(), children: "刷新二维码" }),
            /* @__PURE__ */ t(W, { variant: "glass", onSelect: l, children: "稍后再说" })
          ] })
        ] })
      ] })
    }
  );
}, bt = [
  { id: "3", label: "热门评论" },
  { id: "2", label: "最新评论" }
], gt = ({
  detailRecord: e,
  onBack: i,
  onPlay: l,
  onOpenRelated: g,
  onOpenUpSpace: v,
  onRequireLogin: u,
  onPatchDetail: S
}) => {
  var we, pe, D;
  const { toast: w } = ze(), o = e.detail, n = o == null ? void 0 : o.video, p = o == null ? void 0 : o.owner, a = o == null ? void 0 : o.relation, [F, G] = P("3"), [C, E] = P(!1), [K, r] = P(null), [J, B] = P([]), [V, ce] = P(1), [$, R] = P(!1), [_, Q] = P(!1);
  fe(() => {
    var d;
    (d = o == null ? void 0 : o.commentCursor) != null && d.mode && G(o.commentCursor.mode === 2 ? "2" : "3");
  }, [(we = o == null ? void 0 : o.video) == null ? void 0 : we.bvid, (pe = o == null ? void 0 : o.commentCursor) == null ? void 0 : pe.mode]);
  const q = H(async () => {
    if (!(n != null && n.bvid)) return;
    const d = !(a != null && a.liked), N = await z.likeVideo(n.bvid, d);
    if (N.needLogin) {
      u();
      return;
    }
    N.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: d }
    })), w(d ? "已点赞支持 UP 主" : "已取消点赞")) : w(N.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, a == null ? void 0 : a.liked, u, S, w]), Y = H(async () => {
    if (!(n != null && n.bvid)) return;
    const d = await z.coinVideo(n.bvid, 1);
    if (d.needLogin) {
      u();
      return;
    }
    d.ok ? (S((N) => {
      var I;
      return {
        ...N,
        relation: {
          ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((I = N.relation) == null ? void 0 : I.coinCount) || 0) + 1)
        }
      };
    }), w("投币成功 +1")) : w(d.error || "投币失败");
  }, [n == null ? void 0 : n.bvid, u, S, w]), U = H(async () => {
    if (!(n != null && n.aid)) return;
    const d = !(a != null && a.favorited), N = await z.favVideo(n.aid, d);
    if (N.needLogin) {
      u();
      return;
    }
    N.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: d }
    })), w(d ? "已加入默认收藏夹" : "已取消收藏")) : w(N.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, a == null ? void 0 : a.favorited, u, S, w]), ae = H(async () => {
    if (!(n != null && n.bvid)) return;
    const d = await z.tripleVideo(n.bvid);
    if (d.needLogin) {
      u();
      return;
    }
    d.ok ? (S((N) => {
      var I;
      return {
        ...N,
        relation: {
          ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((I = N.relation) == null ? void 0 : I.coinCount) || 0),
          favorited: !0
        }
      };
    }), w("⚡ 一键三连成功！")) : w(d.error || "一键三连失败");
  }, [n == null ? void 0 : n.bvid, u, S, w]), he = H(async () => {
    if (!(p != null && p.mid)) return;
    const d = !(a != null && a.following), N = await z.followUser(p.mid, d);
    if (N.needLogin) {
      u();
      return;
    }
    N.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: d },
      owner: I.owner ? { ...I.owner, following: d } : I.owner
    })), w(d ? `已关注 ${p.name}` : `已取消关注 ${p.name}`)) : w(N.error || "操作失败");
  }, [p == null ? void 0 : p.mid, p == null ? void 0 : p.name, a == null ? void 0 : a.following, u, S, w]), Se = H(
    async (d) => {
      if (!(n != null && n.aid)) return;
      const N = d === "2" ? 2 : 3;
      G(d), E(!0);
      try {
        const I = await z.videoComments({ oid: n.aid, mode: N, page: 1 });
        I.ok && S((Ie) => ({
          ...Ie,
          comments: I.comments,
          totalComments: I.totalCount,
          commentCursor: {
            hasMore: I.hasMore,
            nextOffset: I.nextOffset,
            nextPage: I.nextPage,
            sessionId: I.sessionId,
            mode: N
          }
        }));
      } finally {
        E(!1);
      }
    },
    [n == null ? void 0 : n.aid, S]
  ), _e = H(async () => {
    var d;
    if (!(!(n != null && n.aid) || !((d = o == null ? void 0 : o.commentCursor) != null && d.hasMore) || C)) {
      E(!0);
      try {
        const N = o.commentCursor, I = await z.videoComments({
          oid: n.aid,
          mode: N.mode,
          page: N.nextPage,
          nextOffset: N.nextOffset,
          sessionId: N.sessionId
        });
        I.ok && S((Ie) => {
          const be = Ie.comments || [], Le = new Set(be.map((Z) => Z.id));
          return {
            ...Ie,
            comments: [...be, ...I.comments.filter((Z) => !Le.has(Z.id))],
            totalComments: I.totalCount || Ie.totalComments,
            commentCursor: {
              hasMore: I.hasMore,
              nextOffset: I.nextOffset,
              nextPage: I.nextPage,
              sessionId: I.sessionId,
              mode: N.mode
            }
          };
        });
      } finally {
        E(!1);
      }
    }
  }, [n == null ? void 0 : n.aid, o == null ? void 0 : o.commentCursor, C, S]), y = H(
    async (d) => {
      var N;
      if (r(d), B(d.subReplies || []), ce(1), R(d.subCount > (((N = d.subReplies) == null ? void 0 : N.length) || 0)), !(!(n != null && n.aid) || !d.id)) {
        Q(!0);
        try {
          const I = await z.commentReplies({ oid: n.aid, rpid: d.id, page: 1 });
          I.ok && (B(I.replies), R(I.hasMore));
        } finally {
          Q(!1);
        }
      }
    },
    [n == null ? void 0 : n.aid]
  ), T = H(async () => {
    if (!(n != null && n.aid) || !(K != null && K.id) || !$ || _) return;
    const d = V + 1;
    Q(!0);
    try {
      const N = await z.commentReplies({ oid: n.aid, rpid: K.id, page: d });
      N.ok && (ce(d), R(N.hasMore), B((I) => {
        const Ie = new Set(I.map((be) => be.id));
        return [...I, ...N.replies.filter((be) => !Ie.has(be.id))];
      }));
    } finally {
      Q(!1);
    }
  }, [n == null ? void 0 : n.aid, K == null ? void 0 : K.id, $, _, V]);
  if (e.loading && !n)
    return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!o || !o.ok || !n)
    return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-empty-state t-callout", children: e.error || (o == null ? void 0 : o.error) || "获取视频详情失败" })
    ] });
  const f = ye(n.backdrop || n.cover), ie = hi(o), xe = Array.isArray(o.related) ? o.related : [], ve = Array.isArray(o.comments) ? o.comments : [], me = n.stat, oe = Array.isArray(n.tags) ? n.tags : [];
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      f && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: f, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ h(ni, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ h("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), onSelect: i, children: "返回" }),
        /* @__PURE__ */ h("div", { className: "bili-detail-pills", children: [
          n.tname && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: n.tname }),
          n.rating && /* @__PURE__ */ t("span", { className: "bili-pill is-gold t-footnote", children: n.rating }),
          n.onlineTotal && /* @__PURE__ */ h("span", { className: "bili-pill t-footnote", children: [
            /* @__PURE__ */ t(nt, { className: "bili-inline-icon" }),
            " ",
            n.onlineTotal,
            " 人正在看"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("section", { className: "bili-detail-hero", children: /* @__PURE__ */ h("div", { className: "bili-detail-info", children: [
        /* @__PURE__ */ t("h1", { className: "t-title2 bili-detail-title", children: n.title }),
        /* @__PURE__ */ h("div", { className: "bili-stat-strip t-caption", children: [
          me && /* @__PURE__ */ h(Ve, { children: [
            /* @__PURE__ */ h("span", { children: [
              ge(me.view ?? 0),
              " 播放"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              ge(me.danmaku ?? 0),
              " 弹幕"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              ge(me.like ?? 0),
              " 点赞"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              ge(me.coin ?? 0),
              " 投币"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              ge(me.favorite ?? 0),
              " 收藏"
            ] })
          ] }),
          n.duration && /* @__PURE__ */ h("span", { children: [
            "时长 ",
            n.duration
          ] }),
          (n.pubdate ?? 0) > 0 && /* @__PURE__ */ t("span", { children: ji(n.pubdate) })
        ] }),
        n.desc && /* @__PURE__ */ t("p", { className: "t-body bili-detail-desc", children: n.desc }),
        oe.length > 0 && /* @__PURE__ */ t("div", { className: "bili-tag-row", children: oe.map((d) => /* @__PURE__ */ h("span", { className: "bili-tag-chip t-footnote", children: [
          "#",
          d
        ] }, d)) }),
        p && /* @__PURE__ */ h("div", { className: "bili-up-row", children: [
          /* @__PURE__ */ t(
            De,
            {
              variant: "glass",
              padding: "sm",
              className: "bili-up-card",
              aiLabel: `进入 ${p.name} 的主页`,
              onSelect: () => p.mid > 0 && v(p.mid, p.name),
              children: /* @__PURE__ */ h("div", { className: "bili-up-card-inner", children: [
                p.avatar ? /* @__PURE__ */ t("img", { className: "bili-up-avatar", src: ye(p.avatar), alt: p.name }) : /* @__PURE__ */ t("div", { className: "bili-up-avatar is-placeholder" }),
                /* @__PURE__ */ h("div", { className: "bili-up-text", children: [
                  /* @__PURE__ */ h("div", { className: "t-callout bili-up-name", children: [
                    p.name,
                    p.level ? /* @__PURE__ */ h("span", { className: "bili-lv-badge t-footnote", children: [
                      "LV",
                      p.level
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ t("div", { className: "t-footnote bili-secondary", children: [
                    p.fans ? `${ge(p.fans)} 粉丝` : "",
                    p.archiveCount ? `${p.archiveCount} 投稿` : "",
                    p.officialTitle || ""
                  ].filter(Boolean).join(" · ") })
                ] })
              ] })
            }
          ),
          p.mid > 0 && /* @__PURE__ */ t(
            W,
            {
              variant: a != null && a.following ? "glass" : "solid",
              icon: a != null && a.following ? /* @__PURE__ */ t(ai, {}) : /* @__PURE__ */ t(oi, {}),
              onSelect: () => void he(),
              children: a != null && a.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ h(ke, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ t(W, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(wi, {}), autoFocus: !0, onSelect: () => l(o), children: "立即播放" }),
          o.kind === "ugc" && /* @__PURE__ */ h(Ve, { children: [
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                size: "lg",
                active: !!(a != null && a.liked && ((a == null ? void 0 : a.coinCount) || 0) > 0 && (a != null && a.favorited)),
                icon: /* @__PURE__ */ t(ti, {}),
                onSelect: () => void ae(),
                children: "一键三连"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: !!(a != null && a.liked),
                icon: /* @__PURE__ */ t(ii, {}),
                onSelect: () => void q(),
                children: a != null && a.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: ((a == null ? void 0 : a.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ t(ki, {}),
                onSelect: () => void Y(),
                children: ((a == null ? void 0 : a.coinCount) || 0) > 0 ? `已投 ${a == null ? void 0 : a.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: !!(a != null && a.favorited),
                icon: /* @__PURE__ */ t(yi, {}),
                onSelect: () => void U(),
                children: a != null && a.favorited ? "已收藏" : "收藏"
              }
            )
          ] })
        ] })
      ] }) }),
      ie.length > 0 && /* @__PURE__ */ t(Xe, { id: "bili-detail-episodes", title: `选集 / 分P（共 ${ie.length} 集）`, children: ie.map((d) => /* @__PURE__ */ h(
        De,
        {
          variant: "surface",
          active: !!d.active,
          className: "bili-ep-card",
          aiLabel: d.title,
          onSelect: () => l(o, d),
          children: [
            /* @__PURE__ */ t("div", { className: "bili-ep-badge t-footnote", children: d.badge || d.duration }),
            /* @__PURE__ */ t("div", { className: "t-caption bili-ep-title", children: d.title })
          ]
        },
        d.id
      )) }),
      xe.length > 0 && /* @__PURE__ */ t(Xe, { id: "bili-detail-related", title: "相关推荐", children: xe.map((d) => /* @__PURE__ */ t(
        je,
        {
          aspect: "landscape",
          image: ye(d.cover),
          title: d.title,
          subtitle: [d.author, d.view ? `${ge(d.view)}播放` : ""].filter(Boolean).join(" · "),
          badge: d.duration,
          onSelect: () => g(d)
        },
        d.id
      )) }),
      /* @__PURE__ */ h("section", { className: "bili-comments-section", children: [
        /* @__PURE__ */ h("div", { className: "bili-comments-head", children: [
          /* @__PURE__ */ h("h2", { className: "t-headline", children: [
            /* @__PURE__ */ t(Si, { className: "bili-inline-icon" }),
            " 评论区（",
            ge(o.totalComments || ve.length),
            "）"
          ] }),
          /* @__PURE__ */ t(
            Je,
            {
              id: "bili-comment-sort",
              items: bt,
              value: F,
              onChange: (d) => void Se(d),
              variant: "pill"
            }
          )
        ] }),
        ve.length > 0 ? /* @__PURE__ */ h(Ve, { children: [
          /* @__PURE__ */ t(ke, { id: "bili-comments-grid", className: "bili-comments-grid", children: ve.map((d) => /* @__PURE__ */ h(
            De,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${d.user}: ${d.message}`,
              onSelect: () => void y(d),
              children: [
                /* @__PURE__ */ h("div", { className: "bili-comment-top", children: [
                  d.avatar ? /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: ye(d.avatar), alt: d.user }) : /* @__PURE__ */ t("div", { className: "bili-comment-avatar is-placeholder" }),
                  /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: d.user }),
                  d.isTop && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: "置顶" }),
                  d.upLiked && /* @__PURE__ */ t("span", { className: "bili-pill is-gold t-footnote", children: "UP觉得很赞" }),
                  /* @__PURE__ */ h("span", { className: "t-footnote bili-secondary bili-comment-likes", children: [
                    /* @__PURE__ */ t(st, { className: "bili-inline-icon" }),
                    " ",
                    ge(d.likeCount)
                  ] })
                ] }),
                /* @__PURE__ */ t("p", { className: "t-body bili-comment-msg", children: d.message }),
                /* @__PURE__ */ h("div", { className: "t-footnote bili-secondary bili-comment-foot", children: [
                  /* @__PURE__ */ t("span", { children: d.subCount > 0 ? `查看 ${d.subCount} 条回复` : "查看完整评论" }),
                  d.location && /* @__PURE__ */ h("span", { children: [
                    "IP属地：",
                    d.location
                  ] })
                ] })
              ]
            },
            d.id
          )) }),
          ((D = o.commentCursor) == null ? void 0 : D.hasMore) && /* @__PURE__ */ t(ke, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void _e(), children: C ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: o.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ t(
      ri,
      {
        id: "bili-comment-replies",
        open: K !== null,
        onClose: () => r(null),
        title: K ? `${K.user} 的评论` : "评论详情",
        subtitle: K ? `${ge(K.likeCount)} 赞 · ${K.subCount} 条回复` : void 0,
        size: "tall",
        children: K && /* @__PURE__ */ h("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ t("div", { className: "bili-reply-root", children: /* @__PURE__ */ t("p", { className: "t-callout", children: K.message }) }),
          /* @__PURE__ */ t("div", { className: "bili-reply-list", children: J.map((d, N) => /* @__PURE__ */ h("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ h("div", { className: "bili-reply-head", children: [
              d.avatar && /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: ye(d.avatar), alt: d.user }),
              /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: d.user }),
              /* @__PURE__ */ h("span", { className: "t-footnote bili-secondary", children: [
                ge(d.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ t("p", { className: "t-body bili-reply-msg", children: d.message })
          ] }, d.id || `sr-${N}`)) }),
          $ && /* @__PURE__ */ t(ke, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", autoFocus: !0, onSelect: () => void T(), children: _ ? "加载回复中…" : "加载更多楼中楼回复" }) })
        ] })
      }
    )
  ] });
}, vt = [
  { id: "pubdate", label: "最新发布" },
  { id: "click", label: "最多播放" }
], yt = ({
  mid: e,
  name: i,
  onBack: l,
  onSelectVideo: g,
  onFollowSynced: v,
  onRequireLogin: u
}) => {
  var $;
  const { toast: S } = ze(), [w, o] = P("pubdate"), [n, p] = P(null), [a, F] = P([]), [G, C] = P(1), [E, K] = P(!1), [r, J] = P(!0), B = H(
    async (R, _, Q) => {
      J(!0);
      try {
        const q = await z.upSpace({ mid: e, name: i, order: R, page: _ });
        if (q.ok) {
          q.profile && p(q.profile);
          const Y = q.videos || [];
          C(_), K(!!q.hasMore), F((U) => {
            if (!Q) return Y;
            const ae = new Set(U.map((he) => he.id));
            return [...U, ...Y.filter((he) => !ae.has(he.id))];
          });
        }
      } finally {
        J(!1);
      }
    },
    [e, i]
  );
  fe(() => {
    B(w, 1, !1);
  }, [w, B]);
  const V = H(async () => {
    const R = !((n == null ? void 0 : n.following) ?? !1), _ = await z.followUser(e, R);
    if (_.needLogin) {
      u();
      return;
    }
    _.ok ? (p((Q) => Q && { ...Q, following: R }), v(e, R), S(R ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : S(_.error || "操作失败");
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, v, u, S]), ce = ye((n == null ? void 0 : n.banner) || (($ = a[0]) == null ? void 0 : $.backdrop) || "");
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      ce && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: ce, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ h(ni, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ h("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), onSelect: l, children: "返回" }),
        /* @__PURE__ */ t(
          Je,
          {
            id: "bili-space-sort",
            items: vt,
            value: w,
            onChange: (R) => o(R),
            variant: "pill"
          }
        )
      ] }),
      /* @__PURE__ */ h("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ h("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ t("img", { className: "bili-space-avatar", src: ye(n.avatar), alt: n.name }) : /* @__PURE__ */ t("div", { className: "bili-space-avatar is-placeholder" }),
          /* @__PURE__ */ h("div", { className: "bili-space-meta", children: [
            /* @__PURE__ */ h("h1", { className: "t-title2", children: [
              (n == null ? void 0 : n.name) || i || "UP主空间",
              n != null && n.level ? /* @__PURE__ */ h("span", { className: "bili-lv-badge t-footnote", children: [
                "LV",
                n.level
              ] }) : null
            ] }),
            (n == null ? void 0 : n.officialTitle) && /* @__PURE__ */ t("div", { className: "t-caption bili-pink", children: n.officialTitle }),
            /* @__PURE__ */ t("p", { className: "t-body bili-secondary", children: (n == null ? void 0 : n.sign) || "这个人很懒，什么都没有写~" }),
            /* @__PURE__ */ h("div", { className: "bili-stat-strip t-caption", children: [
              /* @__PURE__ */ h("span", { children: [
                ge(n == null ? void 0 : n.fans),
                " 粉丝"
              ] }),
              /* @__PURE__ */ h("span", { children: [
                ge(n == null ? void 0 : n.likeNum),
                " 获赞"
              ] }),
              /* @__PURE__ */ h("span", { children: [
                (n == null ? void 0 : n.archiveCount) || a.length,
                " 投稿"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(ke, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ t(
          W,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ t(ai, {}) : /* @__PURE__ */ t(oi, {}),
            autoFocus: !0,
            onSelect: () => void V(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      r && a.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : a.length > 0 ? /* @__PURE__ */ h(Ve, { children: [
        /* @__PURE__ */ t(si, { id: "bili-space-grid", columns: 4, children: a.map((R) => /* @__PURE__ */ t(
          je,
          {
            aspect: "landscape",
            image: ye(R.cover),
            title: R.title,
            subtitle: [R.view ? `${ge(R.view)}播放` : "", R.duration].filter(Boolean).join(" · "),
            badge: R.duration,
            onSelect: () => g(R)
          },
          R.id
        )) }),
        E && /* @__PURE__ */ t(ke, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void B(w, G + 1, !0), children: r ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function kt({
  items: e,
  currentTime: i,
  enabled: l,
  halfScreen: g,
  maxLanesFull: v = 10,
  maxLanesHalf: u = 5,
  scrollDurationSec: S = 7.8
}) {
  if (!l || !Array.isArray(e) || e.length === 0) return [];
  const w = Math.max(0, Number(i || 0)), o = g ? Math.max(1, u) : Math.max(1, v), n = 5, a = (g ? 40 : 74) / o, F = Math.max(0, w - S), G = w + 0.08, C = new Array(o).fill(-1), E = new Array(Math.max(2, Math.floor(o / 2))).fill(-1), K = [], r = Math.max(0, F - S);
  for (let J = 0; J < e.length; J += 1) {
    const B = e[J];
    if (B.timeSec < r) continue;
    if (B.timeSec > G) break;
    const V = B.mode === 4 || B.mode === 5, ce = V ? 4 : S, $ = B.timeSec <= w + 0.08 && B.timeSec + ce >= w;
    let R = 0;
    if (V) {
      let Y = 0;
      for (let U = 0; U < E.length; U += 1) {
        if (E[U] <= B.timeSec) {
          Y = U;
          break;
        }
        E[U] < E[Y] && (Y = U);
      }
      E[Y] = B.timeSec + 3.8, R = B.mode === 4 && !g ? Math.max(0, o - 1 - Y) : Y;
    } else {
      const Y = Math.min(2.6, Math.max(1.2, B.text.length * 0.14));
      let U = -1;
      for (let ae = 0; ae < o; ae += 1)
        if (C[ae] <= B.timeSec) {
          U = ae;
          break;
        }
      if (U === -1) {
        if ($)
          continue;
        U = J % o;
      }
      C[U] = B.timeSec + Y, R = U;
    }
    if (!$) continue;
    const _ = Math.max(0, w - B.timeSec), Q = Math.min(1, _ / ce), q = Number((n + R * a).toFixed(2));
    K.push({
      id: B.id,
      text: B.text,
      colorHex: B.colorHex || "#ffffff",
      mode: B.mode,
      lane: R,
      totalLanes: o,
      topPercent: q,
      progress: Q,
      durationSec: ce
    });
  }
  return K;
}
function St(e, i) {
  if (e.isActive === !1) return null;
  const l = typeof e.currentTime == "number" ? e.currentTime : e.position, g = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, v = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof l == "number" ? l : i,
    paused: g,
    rate: Math.max(0.25, v)
  };
}
const wt = ({
  items: e,
  currentTime: i,
  enabled: l,
  halfScreen: g,
  mediaKey: v
}) => {
  const [u, S] = P(i), w = re({
    mediaTime: i,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), o = re({ value: i, changedAt: Date.now() });
  fe(() => {
    const p = typeof performance < "u" ? performance.now() : Date.now();
    w.current = {
      mediaTime: i,
      perfMs: p,
      paused: !1,
      rate: 1
    }, o.current = { value: i, changedAt: Date.now() }, S(i);
  }, [v]), fe(() => {
    if (Ge())
      return pi.onPlayerTick((p) => {
        const a = St(p, w.current.mediaTime);
        if (!a) return;
        const F = typeof performance < "u" ? performance.now() : Date.now();
        w.current = {
          mediaTime: a.mediaTime,
          perfMs: F,
          paused: a.paused,
          rate: a.rate
        };
      });
  }, []), fe(() => {
    if (Ge()) return;
    const p = typeof performance < "u" ? performance.now() : Date.now(), a = Date.now(), F = o.current;
    Math.abs(i - F.value) > 0.02 && (o.current = { value: i, changedAt: a }, w.current = {
      mediaTime: i,
      perfMs: p,
      paused: !1,
      rate: w.current.rate
    });
  }, [i]), fe(() => {
    if (!l || e.length === 0) return;
    let p = 0;
    const a = () => {
      const F = typeof performance < "u" ? performance.now() : Date.now(), G = w.current;
      let C = G.paused;
      !Ge() && Date.now() - o.current.changedAt > 650 && (C = !0);
      const E = C ? 0 : Math.max(0, (F - G.perfMs) / 1e3) * G.rate;
      S(G.mediaTime + E), p = requestAnimationFrame(a);
    };
    return p = requestAnimationFrame(a), () => cancelAnimationFrame(p);
  }, [l, e.length]);
  const n = Ne(
    () => kt({
      items: e,
      currentTime: u,
      enabled: l,
      halfScreen: g
    }),
    [e, u, l, g]
  );
  return !l || n.length === 0 ? null : /* @__PURE__ */ t(
    "div",
    {
      className: `bili-dm-stage ${g ? "is-half" : "is-full"}`,
      "aria-hidden": "true",
      "data-danmaku-mode": g ? "half" : "full",
      children: n.map((p) => {
        if (p.mode === 4 || p.mode === 5)
          return /* @__PURE__ */ t(
            "span",
            {
              className: "bili-dm-item is-fixed",
              style: {
                top: `${p.topPercent}%`,
                color: p.colorHex,
                transform: "translate3d(-50%, 0, 0)"
              },
              children: p.text
            },
            p.id
          );
        const F = 102 - p.progress * 144;
        return /* @__PURE__ */ t(
          "span",
          {
            className: "bili-dm-item is-scroll",
            style: {
              top: `${p.topPercent}%`,
              color: p.colorHex,
              transform: `translate3d(${F.toFixed(3)}vw, 0, 0)`
            },
            children: p.text
          },
          p.id
        );
      })
    }
  );
};
function It(e) {
  return `${e.bvid || ""}:${e.epId || ""}:${e.seasonId || ""}:${e.page || 1}:${e.cid || 0}:${e.url || ""}`;
}
function Nt(e, i) {
  var l, g, v, u, S;
  return {
    bvid: e.bvid || ((l = i == null ? void 0 : i.video) == null ? void 0 : l.bvid) || "",
    aid: e.aid || ((g = i == null ? void 0 : i.video) == null ? void 0 : g.aid) || 0,
    cid: e.cid || ((v = i == null ? void 0 : i.video) == null ? void 0 : v.cid) || 0,
    epId: e.epId || ((u = i == null ? void 0 : i.video) == null ? void 0 : u.epId) || "",
    seasonId: e.seasonId || ((S = i == null ? void 0 : i.video) == null ? void 0 : S.seasonId) || ""
  };
}
const Ct = ({
  detail: e,
  target: i,
  onBack: l,
  onSwitchEpisodeOrVideo: g,
  onOpenUpSpace: v,
  onRequireLogin: u,
  onPatchDetail: S,
  actionHandleRef: w
}) => {
  const { toast: o } = ze(), [n, p] = Ui(Ze), a = n.danmakuEnabled, F = n.danmakuHalfScreen, G = n.preferredQn || 80, C = It(i), [E, K] = P({ key: C, data: null, loading: !0, error: null }), r = E.key === C ? E.data : null, J = E.key === C ? E.loading : !0, B = E.key === C ? E.error : null, [V, ce] = P([]), $ = H((c) => {
    if (c.startSeconds && c.startSeconds > 0) return Math.floor(c.startSeconds);
    const b = c.epId || c.bvid || c.seasonId || "";
    return b ? qi(b) : 0;
  }, []), [R, _] = P(() => ({
    key: C,
    sec: $(i)
  })), Q = R.key === C ? R.sec : $(i), [q, Y] = P(Q), U = re(Q), ae = re(0), he = re(0), Se = re(0), _e = re(Oi()), y = e == null ? void 0 : e.video, T = e == null ? void 0 : e.owner, f = e == null ? void 0 : e.relation, ie = Ne(() => hi(e), [e]), xe = (e == null ? void 0 : e.related) || [], ve = re({
    streamKey: "",
    title: "",
    hasRealTitle: !1
  }), me = re(0), oe = Ne(
    () => ({
      bvid: i.bvid || (r == null ? void 0 : r.bvid) || (y == null ? void 0 : y.bvid) || "",
      aid: i.aid || (r == null ? void 0 : r.aid) || (y == null ? void 0 : y.aid) || 0,
      cid: i.cid || (r == null ? void 0 : r.cid) || (y == null ? void 0 : y.cid) || 0,
      epId: i.epId || (r == null ? void 0 : r.epId) || (y == null ? void 0 : y.epId) || "",
      seasonId: i.seasonId || (y == null ? void 0 : y.seasonId) || ""
    }),
    [
      i.bvid,
      i.aid,
      i.cid,
      i.epId,
      i.seasonId,
      r == null ? void 0 : r.bvid,
      r == null ? void 0 : r.aid,
      r == null ? void 0 : r.cid,
      r == null ? void 0 : r.epId,
      y == null ? void 0 : y.bvid,
      y == null ? void 0 : y.aid,
      y == null ? void 0 : y.cid,
      y == null ? void 0 : y.epId,
      y == null ? void 0 : y.seasonId
    ]
  ), we = re(oe);
  we.current = oe;
  const pe = re({
    streamKey: C,
    ids: oe,
    video: y,
    ownerName: T == null ? void 0 : T.name,
    durationSec: (r == null ? void 0 : r.duration) || 0,
    timeSec: Q,
    actualDurationSec: 0,
    flushedAtSec: null
  });
  fe(() => {
    pe.current.streamKey === C && (pe.current.ids = oe, pe.current.video = y, pe.current.ownerName = T == null ? void 0 : T.name, pe.current.durationSec = (r == null ? void 0 : r.duration) || 0);
  }, [C, oe, y, T == null ? void 0 : T.name, r == null ? void 0 : r.duration]);
  const D = oe.bvid, d = oe.aid, N = oe.cid, I = oe.epId, Ie = i.page || 1, be = H(
    async (c, b) => {
      const A = ++me.current, ue = we.current;
      K((X) => ({
        key: C,
        data: X.key === C ? X.data : null,
        loading: !0,
        error: null
      }));
      try {
        const X = await z.playUrl({
          bvid: ue.bvid || void 0,
          aid: ue.aid || void 0,
          cid: ue.cid || void 0,
          epId: ue.epId || void 0,
          seasonId: ue.seasonId || void 0,
          url: i.url || void 0,
          page: i.page || 1,
          qn: c
        });
        if (A !== me.current) return;
        if (!X.ok || !X.videoUrl) {
          K({
            key: C,
            data: null,
            loading: !1,
            error: X.error || "无法解析该视频播放地址"
          });
          return;
        }
        if (typeof b == "number" && _({ key: C, sec: Math.max(0, Math.floor(b)) }), K({ key: C, data: X, loading: !1, error: null }), X.cid) {
          const He = await z.danmaku({ cid: X.cid });
          A === me.current && He.ok && Array.isArray(He.items) && ce(He.items);
        }
      } finally {
        A === me.current && K(
          (X) => X.key === C && X.loading ? { ...X, loading: !1 } : X
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [C]
  ), Le = H((c, b = !0) => {
    const { ids: A, video: ue, ownerName: X, durationSec: He, timeSec: Qe, actualDurationSec: Mi, flushedAtSec: li } = c, Ye = Math.floor(Number(Qe) || 0);
    b && li !== null && Ye === li || (A.aid && A.cid && Qe > 0 && (b && (c.flushedAtSec = Ye), _e.current.report(A.aid, A.cid, Qe, b)), ue && Qe > 2 && di({
      id: A.epId || A.bvid || String(A.aid),
      bvid: A.bvid || void 0,
      epId: A.epId || void 0,
      url: ue.url,
      title: ue.title,
      author: X,
      cover: ue.cover,
      progressSec: Ye,
      durationSec: Math.floor(Mi || He || 0),
      updatedAt: Date.now()
    }));
  }, []), Z = H(
    (c = !0) => {
      Le(pe.current, c);
    },
    [Le]
  );
  fe(() => {
    var b;
    const c = $(i);
    return _e.current.reset(), U.current = c, ae.current = 0, he.current = 0, Se.current = 0, pe.current = {
      streamKey: C,
      ids: Nt(i, e),
      video: e == null ? void 0 : e.video,
      ownerName: (b = e == null ? void 0 : e.owner) == null ? void 0 : b.name,
      durationSec: 0,
      timeSec: c,
      actualDurationSec: 0,
      flushedAtSec: null
    }, _({ key: C, sec: c }), Y(c), ce([]), be(G), () => {
      Le(pe.current, !0);
    };
  }, [C]);
  const Oe = H((c, b) => {
    U.current = c, b > 0 && (ae.current = b);
    const A = pe.current;
    A.timeSec = c, A.flushedAtSec = null, b > 0 && (A.actualDurationSec = b);
    const ue = Date.now();
    ue - Se.current >= 220 && (Se.current = ue, Y(c));
    const X = A.ids;
    X.aid && X.cid && _e.current.report(X.aid, X.cid, c, !1), A.video && ue - he.current >= 5e3 && c > 2 && (he.current = ue, di({
      id: X.epId || X.bvid || String(X.aid),
      bvid: X.bvid || void 0,
      epId: X.epId || void 0,
      url: A.video.url,
      title: A.video.title,
      author: A.ownerName,
      cover: A.video.cover,
      progressSec: Math.floor(c),
      durationSec: Math.floor(b || A.durationSec || 0),
      updatedAt: ue
    }));
  }, []), Ae = H(() => {
    const c = !a;
    return p((b) => ({ ...b, danmakuEnabled: c })), o(c ? "弹幕已开启" : "弹幕已关闭"), c;
  }, [a, p, o]), Pe = H(() => {
    const c = !F;
    return p((b) => ({ ...b, danmakuHalfScreen: c })), o(c ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), c;
  }, [F, p, o]), Re = H(
    async (c, b) => {
      p((A) => ({ ...A, preferredQn: c })), o(`正在切换至 ${b}…`), await be(c, U.current);
    },
    [p, o, be]
  ), $e = H(async () => {
    if (!D) return;
    const c = !(f != null && f.liked), b = await z.likeVideo(D, c);
    if (b.needLogin) {
      u();
      return;
    }
    b.ok ? (S((A) => ({
      ...A,
      relation: { ...A.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: c }
    })), o(c ? "已点赞支持 UP 主" : "已取消点赞")) : o(b.error || "点赞失败");
  }, [D, f == null ? void 0 : f.liked, u, S, o]), Ue = H(async () => {
    if (!D) return;
    const c = await z.coinVideo(D, 1);
    if (c.needLogin) {
      u();
      return;
    }
    c.ok ? (S((b) => {
      var A;
      return {
        ...b,
        relation: {
          ...b.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((A = b.relation) == null ? void 0 : A.coinCount) || 0) + 1)
        }
      };
    }), o("投币成功 +1")) : o(c.error || "投币失败");
  }, [D, u, S, o]), s = H(async () => {
    if (!d) return;
    const c = !(f != null && f.favorited), b = await z.favVideo(d, c);
    if (b.needLogin) {
      u();
      return;
    }
    b.ok ? (S((A) => ({
      ...A,
      relation: { ...A.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: c }
    })), o(c ? "已收藏" : "已取消收藏")) : o(b.error || "收藏失败");
  }, [d, f == null ? void 0 : f.favorited, u, S, o]), x = H(async () => {
    if (!D) return;
    const c = await z.tripleVideo(D);
    if (c.needLogin) {
      u();
      return;
    }
    c.ok ? (S((b) => {
      var A;
      return {
        ...b,
        relation: {
          ...b.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((A = b.relation) == null ? void 0 : A.coinCount) || 0),
          favorited: !0
        }
      };
    }), o("⚡ 一键三连成功！")) : o(c.error || "一键三连失败");
  }, [D, u, S, o]), m = H(async () => {
    if (!(T != null && T.mid)) return;
    const c = !(f != null && f.following), b = await z.followUser(T.mid, c);
    if (b.needLogin) {
      u();
      return;
    }
    b.ok ? (S((A) => ({
      ...A,
      relation: { ...A.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: c },
      owner: A.owner ? { ...A.owner, following: c } : A.owner
    })), o(c ? `已关注 ${T.name}` : `已取消关注 ${T.name}`)) : o(b.error || "操作失败");
  }, [T == null ? void 0 : T.mid, T == null ? void 0 : T.name, f == null ? void 0 : f.following, u, S, o]), M = Ne(() => {
    var b;
    const c = (b = r == null ? void 0 : r.qualities) == null ? void 0 : b.find((A) => A.qn === r.currentQn);
    return (c == null ? void 0 : c.label) || (r != null && r.currentQn ? `${r.currentQn}P` : "高清");
  }, [r]);
  fe(() => {
    if (w)
      return w.current = {
        toggleDanmaku: Ae,
        toggleHalfScreen: Pe,
        setQualityByLabel: async (c) => {
          const A = ((r == null ? void 0 : r.qualities) || []).find((ue) => ue.label.toLowerCase().includes(c.toLowerCase()));
          return A ? (await Re(A.qn, A.label), !0) : !1;
        },
        like: $e,
        triple: x,
        getSnapshot: () => ({
          title: (y == null ? void 0 : y.title) || i.title || "",
          bvid: D,
          cid: (r == null ? void 0 : r.cid) || N,
          currentQn: r == null ? void 0 : r.currentQn,
          qualities: ((r == null ? void 0 : r.qualities) || []).map((c) => c.label),
          danmakuEnabled: a,
          danmakuHalfScreen: F,
          currentTime: Math.floor(U.current)
        })
      }, () => {
        w.current = null;
      };
  }, [
    w,
    Ae,
    Pe,
    r,
    Re,
    $e,
    x,
    y == null ? void 0 : y.title,
    i.title,
    D,
    N,
    a,
    F
  ]);
  const k = Ne(() => {
    if (ie.length === 0) return -1;
    if (I) {
      const b = ie.findIndex((A) => A.epId === I || A.id === `ep${I}`);
      if (b >= 0) return b;
    }
    if (Ie > 1) {
      const b = ie.findIndex((A) => A.page === Ie);
      if (b >= 0) return b;
    }
    const c = ie.findIndex((b) => N && b.cid === N || D && b.bvid === D);
    return c >= 0 ? c : 0;
  }, [ie, I, Ie, N, D]), j = Ne(() => {
    if (ie.length !== 0)
      return ie.map((c, b) => ({
        id: c.id,
        title: c.title,
        subtitle: c.badge || c.duration,
        duration: c.durationSec,
        active: b === k,
        onSelect: () => {
          Z(!0), g({
            bvid: c.bvid || D,
            aid: c.aid || d,
            cid: c.cid,
            epId: c.epId,
            seasonId: i.seasonId || (y == null ? void 0 : y.seasonId),
            url: c.url,
            page: c.page,
            title: c.title
          });
        }
      }));
  }, [ie, k, Z, g, D, d, i.seasonId, y == null ? void 0 : y.seasonId]), ee = Ne(() => {
    if (k < 0 || k + 1 >= ie.length) return;
    const c = ie[k + 1];
    return {
      title: c.title,
      subtitle: c.badge || "下一集",
      onPlayNext: () => {
        Z(!0), g({
          bvid: c.bvid || D,
          aid: c.aid || d,
          cid: c.cid,
          epId: c.epId,
          seasonId: i.seasonId || (y == null ? void 0 : y.seasonId),
          url: c.url,
          page: c.page,
          title: c.title
        });
      }
    };
  }, [k, ie, Z, g, D, d, i.seasonId, y == null ? void 0 : y.seasonId]), te = Ne(
    () => [
      {
        id: "bili-danmaku",
        label: a ? "关闭弹幕" : "开启弹幕",
        icon: a ? /* @__PURE__ */ t(Si, {}) : /* @__PURE__ */ t(ot, {}),
        active: a,
        onSelect: () => {
          Ae();
        }
      },
      {
        id: "bili-danmaku-half",
        label: F ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ t(ct, {}),
        active: F,
        onSelect: () => {
          Pe();
        }
      },
      {
        id: "bili-like",
        label: f != null && f.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ t(ii, {}),
        active: !!(f != null && f.liked),
        onSelect: () => {
          $e();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ t(ti, {}),
        active: !!(f != null && f.liked && ((f == null ? void 0 : f.coinCount) || 0) > 0 && (f != null && f.favorited)),
        onSelect: () => {
          x();
        }
      }
    ],
    [
      a,
      F,
      f == null ? void 0 : f.liked,
      f == null ? void 0 : f.coinCount,
      f == null ? void 0 : f.favorited,
      Ae,
      Pe,
      $e,
      x
    ]
  ), de = Ne(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer: c }) => /* @__PURE__ */ h("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ t(Ee, { title: "清晰度与音画规格", footer: "高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）", children: ((r == null ? void 0 : r.qualities) || []).map((b) => /* @__PURE__ */ t(
            Be,
            {
              title: b.label,
              subtitle: [b.hdr ? "HDR" : "", b.dolby ? "杜比音效" : "", b.codecs || ""].filter(Boolean).join(" · ") || void 0,
              value: b.qn === (r == null ? void 0 : r.currentQn) ? "当前" : b.available === !1 ? "需登录/会员" : void 0,
              checked: b.qn === (r == null ? void 0 : r.currentQn),
              onSelect: () => {
                c(), Re(b.qn, b.label);
              }
            },
            b.qn
          )) }),
          /* @__PURE__ */ h(Ee, { title: "弹幕显示设置", children: [
            /* @__PURE__ */ t(ci, { title: "开启实时弹幕", checked: a, onToggle: () => Ae() }),
            /* @__PURE__ */ t(
              ci,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: F,
                onToggle: () => Pe()
              }
            )
          ] })
        ] })
      },
      {
        id: "interact",
        label: "互动三连",
        render: ({ closeDrawer: c }) => /* @__PURE__ */ h("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ h(Ee, { title: "互动支持", children: [
            /* @__PURE__ */ t(
              Be,
              {
                title: "一键三连（点赞 + 投币 + 收藏）",
                icon: /* @__PURE__ */ t(ti, {}),
                checked: !!(f != null && f.liked && ((f == null ? void 0 : f.coinCount) || 0) > 0 && (f != null && f.favorited)),
                onSelect: () => void x()
              }
            ),
            /* @__PURE__ */ t(
              Be,
              {
                title: f != null && f.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ t(ii, {}),
                checked: !!(f != null && f.liked),
                onSelect: () => void $e()
              }
            ),
            /* @__PURE__ */ t(
              Be,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ t(ki, {}),
                value: f != null && f.coinCount ? `已投 ${f.coinCount} 枚` : void 0,
                onSelect: () => void Ue()
              }
            ),
            /* @__PURE__ */ t(
              Be,
              {
                title: f != null && f.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ t(yi, {}),
                checked: !!(f != null && f.favorited),
                onSelect: () => void s()
              }
            )
          ] }),
          T && T.mid > 0 && /* @__PURE__ */ h(Ee, { title: "UP 主", children: [
            /* @__PURE__ */ t(
              Be,
              {
                title: f != null && f.following ? `已关注 ${T.name}` : `关注 ${T.name}`,
                subtitle: `${ge(T.fans)} 粉丝`,
                icon: f != null && f.following ? /* @__PURE__ */ t(ai, {}) : /* @__PURE__ */ t(oi, {}),
                checked: !!(f != null && f.following),
                onSelect: () => void m()
              }
            ),
            /* @__PURE__ */ t(
              Be,
              {
                title: `进入 ${T.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  c(), Z(!0), v(T.mid, T.name);
                }
              }
            )
          ] })
        ] })
      },
      ...xe.length > 0 ? [
        {
          id: "related",
          label: "相关推荐",
          render: ({ closeDrawer: c }) => /* @__PURE__ */ t("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ t(Ee, { title: "接下来播放推荐", children: xe.slice(0, 12).map((b) => /* @__PURE__ */ t(
            Be,
            {
              title: b.title,
              subtitle: [b.author, b.view ? `${ge(b.view)}播放` : "", b.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                c(), Z(!0), g({
                  bvid: b.bvid || b.id,
                  cid: b.cid,
                  aid: b.aid,
                  epId: b.epId,
                  seasonId: b.seasonId,
                  url: b.url,
                  title: b.title
                });
              }
            },
            b.id
          )) }) })
        }
      ] : []
    ],
    [
      r == null ? void 0 : r.qualities,
      r == null ? void 0 : r.currentQn,
      a,
      F,
      f,
      T,
      xe,
      Re,
      Ae,
      Pe,
      x,
      $e,
      Ue,
      s,
      m,
      Z,
      v,
      g
    ]
  ), Ce = J || !(r != null && r.videoUrl);
  if ($i(() => (Z(!0), l(), !0), Ce), Ce)
    return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ h("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ t("div", { className: "t-title3", children: J ? "正在准备硬解播放流…" : B || "播放准备失败" }),
      /* @__PURE__ */ h("p", { className: "t-body bili-secondary", children: [
        (y == null ? void 0 : y.title) || i.title || D || "哔哩哔哩视频",
        Q > 0 ? ` · 将从 ${zi(Q)} 续播` : ""
      ] }),
      /* @__PURE__ */ h(ke, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !J && /* @__PURE__ */ t(W, { variant: "solid", autoFocus: !0, onSelect: () => void be(G), children: "重试解析" }),
        /* @__PURE__ */ t(
          W,
          {
            variant: "glass",
            icon: /* @__PURE__ */ t(qe, {}),
            autoFocus: J,
            onSelect: () => {
              Z(!0), l();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const Te = k >= 0 ? ie[k] : null, L = (y == null ? void 0 : y.title) || i.title || "", O = !!L, se = Te && ie.length > 1 ? `${L || D || "哔哩哔哩"} · ${Te.title}` : L || D || "哔哩哔哩";
  (ve.current.streamKey !== C || !ve.current.title || !ve.current.hasRealTitle && O) && (ve.current = {
    streamKey: C,
    title: se,
    hasRealTitle: O
  });
  const Me = ve.current.title;
  return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ t(
    Hi,
    {
      src: ui(r.videoUrl),
      audioSrc: r.audioUrl ? ui(r.audioUrl) : void 0,
      headers: r.headers,
      preferNativeMpv: !0,
      title: Me,
      subtitle: T != null && T.name ? `UP · ${T.name}` : (y == null ? void 0 : y.tname) || "哔哩哔哩",
      description: y == null ? void 0 : y.desc,
      metadataBadges: [
        M,
        r.mode === "dash" ? "DASH 硬解" : "MP4",
        a ? F ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: ye((y == null ? void 0 : y.backdrop) || (y == null ? void 0 : y.cover)),
      startSeconds: Q,
      episodes: j,
      nextEpisode: ee,
      onTimeUpdate: Oe,
      onEnded: () => {
        Z(!0), ee && ee.onPlayNext();
      },
      onBack: () => {
        Z(!0), l();
      },
      overlaySlot: /* @__PURE__ */ t(
        wt,
        {
          items: V,
          currentTime: q,
          enabled: a,
          halfScreen: F,
          mediaKey: C
        }
      ),
      quickActions: te,
      extraTabs: de
    }
  ) });
};
function Ci(e) {
  if (!e || e.route !== "ai" && !e.command) return null;
  const i = e.command || {}, l = typeof i.tool == "string" ? i.tool.trim() : "";
  if (!l) return null;
  const g = i.args && typeof i.args == "object" && !Array.isArray(i.args) ? i.args : {};
  return { tool: l, args: g };
}
function We(e) {
  if (e.detailKey) return e.detailKey;
  const i = e.url ? Ke(e.url) : {}, l = e.id ? Ke(e.id) : {}, g = e.bvid ? Ke(e.bvid) : {}, v = e.seasonId || i.seasonId || l.seasonId, u = e.epId || i.epId || l.epId, S = e.bvid || i.bvid || l.bvid || g.bvid;
  return v ? `ss${v}` : u ? `ep${u}` : S || String(e.id || e.url || "");
}
const mi = ({ launch: e }) => {
  var Oe, Ae, Pe, Re, $e, Ue;
  const { exit: i, toast: l } = ze(), g = Pi(), v = Ri({ key: "browse", kind: "browse" }), [u, S] = P({ loggedIn: !1 }), [w, o] = P("home"), [n, p] = P([]), [a, F] = P([]), [G, C] = P([]), [E, K] = P(!0), [r, J] = P(!1), [B, V] = P(1), [ce, $] = P(!1), [R, _] = P(!1), [Q, q] = P(""), [Y, U] = P(!1), [ae, he] = P({}), Se = re(ae);
  Se.current = ae;
  const _e = re(null), y = re(null), T = re(null), f = re(0), ie = re(w);
  ie.current = w;
  const xe = H(async () => {
    const s = await z.userProfile();
    s && typeof s.loggedIn == "boolean" && S(s);
  }, []);
  fe(() => {
    xe();
  }, [xe]);
  const ve = H(async (s, x = 1, m = !1) => {
    const M = ++f.current;
    m || (p([]), F([]), C([]), $(!1)), K(!0), J(!1);
    try {
      if (s === "home") {
        const k = await z.homeFeed(x);
        if (M !== f.current || ie.current !== "home") return;
        if (k.ok) {
          const j = k.shelves && k.shelves.length > 0 ? k.shelves : Array.isArray(k.items) && k.items.length > 0 ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9", items: k.items }] : [];
          p(k.heroItems || []), F(j), C([]);
        }
      } else if (s === "popular") {
        const k = await z.popularFeed(x, 24);
        if (M !== f.current || ie.current !== "popular") return;
        if (k.ok) {
          p([]), F([]), V(x), $(!!k.hasMore);
          const j = k.items || [];
          C((ee) => {
            if (!m) return j;
            const te = new Set(ee.map((de) => de.id));
            return [...ee, ...j.filter((de) => !te.has(de.id))];
          });
        }
      } else if (s === "bangumi") {
        const k = await z.bangumiFeed(x);
        if (M !== f.current || ie.current !== "bangumi") return;
        if (k.ok) {
          const j = k.shelves && k.shelves.length > 0 ? k.shelves : Array.isArray(k.items) && k.items.length > 0 ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9", items: k.items }] : [];
          p(k.heroItems || []), F(j), C([]);
        }
      } else if (s === "dynamic") {
        const k = await z.dynamicFeed(x);
        if (M !== f.current || ie.current !== "dynamic") return;
        p([]), F([]), k.needLogin ? (J(!0), C([])) : C(k.items || []);
      } else if (s === "history") {
        const k = await z.historyFeed();
        if (M !== f.current || ie.current !== "history") return;
        p([]), F([]), k.needLogin ? (J(!0), C([])) : C(k.items || []);
      }
    } finally {
      M === f.current && K(!1);
    }
  }, []);
  fe(() => {
    ve(w, 1, !1);
  }, [w, ve]);
  const me = H(
    async (s, x) => {
      he((M) => {
        var k;
        return {
          ...M,
          [s]: (k = M[s]) != null && k.detail ? M[s] : { detail: null, loading: !0, error: null }
        };
      });
      const m = await z.videoDetail(x);
      return he((M) => ({
        ...M,
        [s]: {
          detail: m.ok ? m : null,
          loading: !1,
          error: m.ok ? null : m.error || "获取视频详情失败"
        }
      })), m;
    },
    []
  ), oe = H(
    (s) => {
      const x = typeof s == "string" ? s : s.url || s.bvid || s.id, m = Ke(x), M = typeof s == "object" && s.bvid || m.bvid, k = typeof s == "object" && s.epId || m.epId, j = typeof s == "object" && s.seasonId || m.seasonId, ee = typeof s == "object" ? s.url : x.startsWith("http") ? x : void 0, te = We({
        seasonId: j,
        epId: k,
        bvid: M,
        id: typeof s == "object" ? s.id : x,
        url: ee
      });
      te && (v.push({
        key: `detail-${te}-${Date.now()}`,
        kind: "detail",
        mediaKey: te,
        bvid: M,
        epId: k,
        seasonId: j,
        url: ee,
        page: m.page
      }), me(te, { bvid: M, epId: k, seasonId: j, id: te, url: ee, page: m.page }));
    },
    [v, me]
  ), we = H(
    (s) => {
      var Ce;
      const x = s.url || s.bvid || s.id || "", m = Ke(x), M = s.bvid || m.bvid, k = s.epId || m.epId, j = s.seasonId || m.seasonId, ee = s.page || m.page || 1, te = s.startSeconds ?? m.t, de = We({
        detailKey: s.detailKey,
        seasonId: j,
        epId: k,
        bvid: M,
        id: s.id,
        url: s.url
      });
      de && (v.push({
        key: `play-${de}-${ee}-${Date.now()}`,
        kind: "play",
        mediaKey: de,
        bvid: M,
        aid: s.aid,
        cid: s.cid,
        epId: k,
        seasonId: j,
        url: s.url,
        page: ee,
        startSeconds: te,
        title: s.title
      }), (Ce = Se.current[de]) != null && Ce.detail || me(de, { bvid: M, epId: k, seasonId: j, id: de, url: s.url, page: ee }));
    },
    [v, me]
  ), pe = H(
    (s, x) => {
      s && v.push({
        key: `space-${s}-${Date.now()}`,
        kind: "space",
        mid: s,
        name: x
      });
    },
    [v]
  ), D = H(
    (s, x) => {
      he((m) => {
        const M = m[s];
        return M != null && M.detail ? {
          ...m,
          [s]: { ...M, detail: x(M.detail) }
        } : m;
      });
    },
    []
  ), d = H((s, x) => {
    he((m) => {
      var k, j;
      const M = { ...m };
      for (const [ee, te] of Object.entries(M))
        ((j = (k = te.detail) == null ? void 0 : k.owner) == null ? void 0 : j.mid) === s && (M[ee] = {
          ...te,
          detail: {
            ...te.detail,
            owner: { ...te.detail.owner, following: x },
            relation: {
              ...te.detail.relation || { liked: !1, coinCount: 0, favorited: !1, following: x },
              following: x
            }
          }
        });
      return M;
    });
  }, []), N = v.current, I = (N.kind === "detail" || N.kind === "play") && ((Oe = ae[N.mediaKey]) == null ? void 0 : Oe.detail) || null, Ie = Ne(() => {
    var s, x;
    return N.kind === "play" ? null : {
      scene: "nas.browse",
      title: N.kind === "detail" ? ((s = I == null ? void 0 : I.video) == null ? void 0 : s.title) || "视频详情" : N.kind === "space" ? N.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: N.kind === "detail" ? (x = I == null ? void 0 : I.owner) == null ? void 0 : x.name : void 0
    };
  }, [N, I]);
  Fi(Ie);
  const be = Ne(() => {
    if (G.length > 0) return G;
    const s = a.flatMap((x) => x.items);
    return [...n, ...s];
  }, [G, a, n]), Le = re({
    currentRoute: N,
    currentDetail: I,
    visibleFeedItems: be,
    feedLoading: E,
    activeTab: w,
    user: u,
    loginOpen: Y,
    searchOpen: R
  });
  Le.current = {
    currentRoute: N,
    currentDetail: I,
    visibleFeedItems: be,
    feedLoading: E,
    activeTab: w,
    user: u,
    loginOpen: Y,
    searchOpen: R
  };
  const Z = H(
    async (s, x = {}) => {
      var M, k, j, ee, te, de, Ce, Te;
      const m = Le.current;
      if (s === "get_feed")
        return {
          ok: !0,
          route: m.currentRoute.kind || "browse",
          activeTab: m.activeTab,
          loggedIn: m.user.loggedIn,
          itemCount: m.visibleFeedItems.length,
          items: m.visibleFeedItems.slice(0, 12).map((L, O) => ({
            index: O,
            bvid: L.bvid || L.id,
            title: L.title,
            author: L.author
          })),
          detail: (M = m.currentDetail) != null && M.video ? {
            bvid: m.currentDetail.video.bvid,
            title: m.currentDetail.video.title,
            owner: (k = m.currentDetail.owner) == null ? void 0 : k.name,
            episodes: ((j = m.currentDetail.episodes) == null ? void 0 : j.length) || 0
          } : null,
          player: ((ee = y.current) == null ? void 0 : ee.getSnapshot()) || null
        };
      if (s === "open_up_space")
        return (de = (te = m.currentDetail) == null ? void 0 : te.owner) != null && de.mid ? (pe(m.currentDetail.owner.mid, m.currentDetail.owner.name), { ok: !0, mid: m.currentDetail.owner.mid, name: m.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (s === "follow_up") {
        const L = ((Te = (Ce = m.currentDetail) == null ? void 0 : Ce.owner) == null ? void 0 : Te.mid) || (m.currentRoute.kind === "space" ? m.currentRoute.mid : 0);
        if (!L) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const O = x.follow !== !1, se = await z.followUser(L, O);
        return se.needLogin ? (U(!0), { ok: !1, needLogin: !0 }) : (se.ok && d(L, O), se);
      }
      if (s === "switch_tab") {
        const L = String(x.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(L) ? (v.reset({ key: "browse", kind: "browse" }), _(!1), q(""), U(!1), o(L), { ok: !0, tabId: L }) : { ok: !1, error: `未知标签: ${L}` };
      }
      if (s === "search_videos") {
        const L = String(x.keyword || "").trim();
        if (!L) return { ok: !1, error: "缺少搜索关键词" };
        q(L), _(!0);
        const O = await z.searchVideos(L, 1, "totalrank");
        return {
          ok: O.ok,
          keyword: L,
          items: (O.items || []).slice(0, 10).map((se, Me) => ({
            index: Me,
            bvid: se.bvid || se.id,
            title: se.title,
            author: se.author
          }))
        };
      }
      if (s === "open_video") {
        if (x.id) {
          const se = String(x.id).trim();
          return we({ id: se, url: se.startsWith("http") ? se : void 0 }), { ok: !0, id: se };
        }
        let L = m.visibleFeedItems;
        if (L.length === 0 && m.feedLoading)
          return T.current = { ...x }, { ok: !0, pending: !0 };
        if (L.length === 0) {
          const se = await z.homeFeed(1);
          if (se.ok) {
            const Me = (se.shelves || []).flatMap((c) => c.items);
            L = [...se.heroItems || [], ...Me];
          }
          if (L.length === 0) {
            const Me = await z.popularFeed(1, 12);
            Me.ok && Array.isArray(Me.items) && (L = Me.items);
          }
        }
        let O;
        if (typeof x.index == "number" && L[x.index])
          O = L[x.index];
        else if (typeof x.title == "string" && x.title.trim()) {
          const se = x.title.trim().toLowerCase();
          O = L.find((Me) => Me.title.toLowerCase().includes(se));
        }
        return O ? (we({
          url: O.url,
          bvid: O.bvid,
          epId: O.epId,
          seasonId: O.seasonId,
          cid: O.cid,
          aid: O.aid,
          title: O.title
        }), { ok: !0, bvid: O.bvid || O.id, title: O.title }) : { ok: !1, error: "未找到匹配的视频" };
      }
      if (s === "open_login_qr")
        return U(!0), { ok: !0 };
      if (s === "go_back")
        return m.loginOpen ? (U(!1), { ok: !0, action: "closed_login" }) : m.searchOpen ? (_(!1), q(""), { ok: !0, action: "closed_search" }) : v.canPop ? (v.pop(), { ok: !0, action: "popped_route" }) : (i(), { ok: !0, action: "exited_app" });
      if (s === "player_control") {
        const L = y.current;
        if (!L) return { ok: !1, error: "当前未处于播放界面" };
        const O = String(x.action || "");
        return O === "toggle_danmaku" ? { ok: !0, danmakuEnabled: L.toggleDanmaku() } : O === "half_danmaku" ? { ok: !0, danmakuHalfScreen: L.toggleHalfScreen() } : O === "set_quality" ? { ok: await L.setQualityByLabel(String(x.value || "1080P")) } : O === "like" ? (await L.like(), { ok: !0 }) : O === "triple_like" ? (await L.triple(), { ok: !0 }) : O === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${O}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${s}` };
    },
    [v, pe, d, we, i]
  );
  return fe(() => {
    const s = T.current;
    s && (be.length > 0 || !E) && (T.current = null, Z("open_video", s));
  }, [be, E, Z]), fe(() => {
    var x, m;
    if (!g) {
      _e.current = null;
      return;
    }
    if (!e || e === _e.current || !e.route && !e.command) return;
    _e.current = e;
    const s = Ci(e);
    if (s) {
      Z(s.tool, s.args);
      return;
    }
    if (e.route === "play" && e.params) {
      we({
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
      const M = typeof e.params.epId == "string" ? `ep${e.params.epId.replace(/^ep/i, "")}` : "", k = typeof e.params.seasonId == "string" ? `ss${e.params.seasonId.replace(/^ss/i, "")}` : "", j = String(
        e.params.bvid || M || k || e.params.url || e.params.id || ""
      );
      j && oe(j);
      return;
    }
    if (e.route === "search") {
      const M = String(((x = e.params) == null ? void 0 : x.keyword) || "");
      q(M), _(!0);
      return;
    }
    if (e.route === "login") {
      U(!0);
      return;
    }
    if (e.route === "browse" && (_(!1), q(""), U(!1), v.reset({ key: "browse", kind: "browse" }), (m = e.params) != null && m.tabId)) {
      const M = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(M) && o(M);
    }
  }, [g, e, we, oe, Z, v]), Li({
    route: N.kind === "play" ? "play" : N.kind === "detail" ? "detail" : N.kind === "space" ? "up_space" : "browse",
    activeTab: w,
    loggedIn: u.loggedIn,
    userName: u.name || null,
    searchOpen: R,
    loginOpen: Y,
    detailTitle: ((Ae = I == null ? void 0 : I.video) == null ? void 0 : Ae.title) || null,
    detailBvid: ((Pe = I == null ? void 0 : I.video) == null ? void 0 : Pe.bvid) || null,
    upName: ((Re = I == null ? void 0 : I.owner) == null ? void 0 : Re.name) || (N.kind === "space" ? N.name : null) || null,
    upMid: (($e = I == null ? void 0 : I.owner) == null ? void 0 : $e.mid) || (N.kind === "space" ? N.mid : null) || null,
    player: ((Ue = y.current) == null ? void 0 : Ue.getSnapshot()) || null
  }), Fe("get_feed", () => Z("get_feed")), Fe("open_up_space", () => Z("open_up_space")), Fe("follow_up", (s) => Z("follow_up", s)), Fe("switch_tab", (s) => Z("switch_tab", s)), Fe("search_videos", (s) => Z("search_videos", s)), Fe("open_video", (s) => Z("open_video", s)), Fe("open_login_qr", () => Z("open_login_qr")), Fe("go_back", () => Z("go_back")), Fe("player_control", (s) => Z("player_control", s)), /* @__PURE__ */ h("div", { className: "bili-root", children: [
    /* @__PURE__ */ t(
      Bi,
      {
        stack: v.stack,
        onPop: v.pop,
        renderScreen: (s) => {
          if (s.kind === "browse")
            return /* @__PURE__ */ t(
              mt,
              {
                activeTab: w,
                onTabChange: o,
                user: u,
                heroItems: n,
                shelves: a,
                gridItems: G,
                loading: E,
                needLogin: r,
                hasMorePopular: ce,
                onRefresh: () => void ve(w, 1, !1),
                onLoadMorePopular: () => void ve("popular", B + 1, !0),
                onOpenSearch: () => {
                  q(""), _(!0);
                },
                onOpenLogin: () => U(!0),
                onOpenDetail: oe,
                onPlayDirectly: (m) => we({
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
          if (s.kind === "detail") {
            const m = ae[s.mediaKey] || { detail: null, loading: !0, error: null };
            return /* @__PURE__ */ t(
              gt,
              {
                detailRecord: m,
                onBack: v.pop,
                onPlay: (M, k) => {
                  var j, ee, te, de, Ce, Te, L;
                  we({
                    detailKey: s.mediaKey,
                    url: (k == null ? void 0 : k.url) || ((j = M.video) == null ? void 0 : j.url),
                    bvid: (k == null ? void 0 : k.bvid) || ((ee = M.video) == null ? void 0 : ee.bvid),
                    aid: (k == null ? void 0 : k.aid) || ((te = M.video) == null ? void 0 : te.aid),
                    cid: (k == null ? void 0 : k.cid) || ((de = M.video) == null ? void 0 : de.cid),
                    epId: (k == null ? void 0 : k.epId) || ((Ce = M.video) == null ? void 0 : Ce.epId),
                    seasonId: (Te = M.video) == null ? void 0 : Te.seasonId,
                    page: k == null ? void 0 : k.page,
                    title: (L = M.video) == null ? void 0 : L.title
                  });
                },
                onOpenRelated: oe,
                onOpenUpSpace: pe,
                onRequireLogin: () => U(!0),
                onPatchDetail: (M) => D(s.mediaKey, M)
              }
            );
          }
          if (s.kind === "space")
            return /* @__PURE__ */ t(
              yt,
              {
                mid: s.mid,
                name: s.name,
                onBack: v.pop,
                onSelectVideo: oe,
                onFollowSynced: d,
                onRequireLogin: () => U(!0)
              }
            );
          const x = ae[s.mediaKey];
          return /* @__PURE__ */ t(
            Ct,
            {
              detail: (x == null ? void 0 : x.detail) || null,
              target: {
                bvid: s.bvid,
                aid: s.aid,
                cid: s.cid,
                epId: s.epId,
                seasonId: s.seasonId,
                url: s.url,
                page: s.page,
                startSeconds: s.startSeconds,
                title: s.title
              },
              onBack: v.pop,
              onSwitchEpisodeOrVideo: (m) => {
                var ee;
                const M = m.seasonId || (m.epId ? s.seasonId : void 0), k = !!(M && (m.epId || m.page)), j = We({
                  detailKey: k ? s.mediaKey : void 0,
                  seasonId: M,
                  epId: m.epId,
                  bvid: m.bvid,
                  url: m.url
                });
                v.replace({
                  key: `play-${j}-${m.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: j,
                  bvid: m.bvid,
                  aid: m.aid,
                  cid: m.cid,
                  epId: m.epId,
                  seasonId: M,
                  url: m.url,
                  page: m.page,
                  startSeconds: 0,
                  title: m.title
                }), j && !((ee = Se.current[j]) != null && ee.detail) && me(j, {
                  bvid: m.bvid,
                  epId: m.epId,
                  seasonId: M,
                  id: j,
                  url: m.url,
                  page: m.page
                });
              },
              onOpenUpSpace: pe,
              onRequireLogin: () => U(!0),
              onPatchDetail: (m) => D(s.mediaKey, m),
              actionHandleRef: y
            }
          );
        }
      }
    ),
    /* @__PURE__ */ t(
      ft,
      {
        open: R,
        initialKeyword: Q,
        onClose: () => {
          _(!1), q("");
        },
        onSelectVideo: (s) => oe(s)
      }
    ),
    /* @__PURE__ */ t(
      ht,
      {
        open: Y,
        user: u,
        onClose: () => U(!1),
        onAuthChanged: (s) => {
          S(s), s.loggedIn && (w === "dynamic" || w === "history") ? ve(w, 1, !1) : s.loggedIn && l(`欢迎回来，${s.name || "B站用户"}`);
        }
      }
    )
  ] });
}, Mt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BilibiliApp: mi,
  default: mi,
  extractAiLaunchCommand: Ci,
  resolveDetailKey: We
}, Symbol.toStringTag, { value: "Module" }));
export {
  _n as BILIBILI_AI_TOOL_NAMES,
  xn as manifest
};
