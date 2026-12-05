const _t = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", xt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", At = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: _i,
  FocusGroup: ke,
  FocusScope: xi,
  useFocusable: Ai,
  useIsFocused: Pi,
  useSystem: ze,
  useIsAppActive: Pt,
  useParallax: $i,
  useDesignUnit: Fi,
  spring: Li,
  ease: Ti,
  duration: Bi,
  fade: Ri,
  stagger: Vi,
  NativeBridge: pt,
  isNativeHost: Ge,
  CoraSpeech: Ui,
  useSystemPrefs: Hi,
  updateSystemPrefs: Ei,
  triggerScreensaverNow: Ki,
  getActiveProfile: qi,
  getSystemPrefs: ji,
  inferWallpaperKindFromUrl: zi,
  useI18n: Oi,
  t: Qi,
  translate: Gi,
  getActiveLocale: Wi,
  resolveSystemLocale: Ji,
  localizeAppManifest: Zi,
  localizeProfileName: Yi,
  registerAppI18n: Di,
  useAppI18n: Xi,
  LOCALE_DESCRIPTORS: en,
  LANGUAGE_CYCLE_ORDER: tn,
  useCommercialEntitlement: nn,
  getEntitlementSnapshot: sn,
  validateProLicenseKey: rn,
  generateProLicenseKey: an,
  hasProFeature: on,
  TRIAL_DAYS: ln,
  PinPadSheet: cn,
  useBack: $t,
  useRemoteCommand: dn,
  useRemoteProfile: Ft,
  useInputPassthrough: un,
  useRawKey: mn,
  useAIContext: Lt,
  useAIAction: Fe,
  TVScrollView: nt,
  TVButton: W,
  TVTabs: Je,
  Poster: je,
  Shelf: Xe,
  PosterGrid: st,
  TVCard: De,
  TVTextField: Tt,
  TVSection: Ee,
  TVListRow: Be,
  TVToggleRow: ct,
  TVCycleRow: pn,
  Sheet: rt,
  ProgressBar: fn,
  TVNavigationStack: Bt,
  useNavigationStack: Rt,
  createAppStore: Vt,
  useAppStore: Ut,
  shallowEqual: hn,
  TVVideoPlayer: bn,
  TVPlayerViewController: Ht,
  usePlaybackProgress: gn,
  createProgressTracker: vn,
  useDrmAuth: yn,
  acquireUnderlaySurface: kn,
  releaseUnderlaySurface: Sn,
  resolveCachedImageUrl: ft,
  resolveProxiedMediaUrl: Et,
  QRCodeSVG: Kt,
  encodeQRMatrix: wn,
  AudioSession: Nn,
  useAudioSession: In,
  useAudioTime: Cn,
  AppAIRegistry: Mn
} = At;
async function ne(e, t = {}) {
  try {
    return await (await fetch("/api/app-rpc/bilibili", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ operation: e, params: t })
    })).json();
  } catch (l) {
    return { ok: !1, error: (l == null ? void 0 : l.message) || "网络请求失败" };
  }
}
const Ze = Vt("bilibili", {
  danmakuEnabled: !0,
  danmakuHalfScreen: !1,
  preferredQn: 80,
  watchHistory: []
});
function dt(e) {
  Ze.set((t) => {
    const g = (Array.isArray(t.watchHistory) ? t.watchHistory : []).filter((v) => v.id !== e.id);
    return {
      ...t,
      watchHistory: [e, ...g].slice(0, 48)
    };
  });
}
function qt(e) {
  const l = (Ze.get().watchHistory || []).find((g) => g.id === e || g.bvid === e || g.epId === e);
  return !l || l.progressSec <= 5 || l.durationSec > 0 && l.progressSec >= l.durationSec - 12 ? 0 : Math.floor(l.progressSec);
}
function Ke(e) {
  const t = String(e || "").trim();
  if (!t) return {};
  let l, g;
  try {
    if (t.includes("?")) {
      const S = new URL(t.startsWith("http") ? t : `https://www.bilibili.com${t.startsWith("/") ? "" : "/"}${t}`), w = Number(S.searchParams.get("p") || 0);
      w > 1 && (l = w);
      const o = Number(S.searchParams.get("t") || 0);
      o > 0 && (g = Math.floor(o));
    }
  } catch {
  }
  const v = t.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || t.match(/^(ep|ss)(\d+)$/i);
  if (v)
    return v[1].toLowerCase() === "ep" ? { epId: v[2], t: g } : { seasonId: v[2], t: g };
  const u = t.match(/(BV[0-9A-Za-z]+)/i);
  return u ? { bvid: u[1], page: l, t: g } : {};
}
function ve(e) {
  return e ? ft(e) : "";
}
function ut(e) {
  return e ? Ge() ? e : Et(e) : "";
}
function be(e) {
  const t = Number(e || 0);
  return !Number.isFinite(t) || t <= 0 ? "0" : t >= 1e8 ? `${(t / 1e8).toFixed(1)}亿` : t >= 1e4 ? `${(t / 1e4).toFixed(1)}万` : String(Math.floor(t));
}
function jt(e) {
  const t = Number(e || 0);
  if (!t) return "";
  const l = new Date(t * 1e3);
  return `${l.getFullYear()}-${String(l.getMonth() + 1).padStart(2, "0")}-${String(l.getDate()).padStart(2, "0")}`;
}
function zt(e) {
  const t = Math.max(0, Math.floor(Number(e || 0))), l = Math.floor(t / 3600), g = Math.floor(t % 3600 / 60), v = t % 60, u = (S) => String(S).padStart(2, "0");
  return l > 0 ? `${l}:${u(g)}:${u(v)}` : `${u(g)}:${u(v)}`;
}
function Ot(e = ne, t = 1e4) {
  let l = 0, g = "", v = -1;
  return {
    async report(u, S, w, o = !1) {
      if (!u || !S) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(w) || 0)), p = `${u}:${S}`, a = Date.now();
      if (!o) {
        if (p === g && Math.abs(n - v) < 3) return { skipped: !0 };
        if (p === g && a - l < t) return { skipped: !0 };
      }
      return g = p, v = n, l = a, e("reportProgress", { aid: u, cid: S, progressSec: n });
    },
    reset() {
      l = 0, g = "", v = -1;
    }
  };
}
function ht(e) {
  if (!(e != null && e.video)) return [];
  if (Array.isArray(e.episodes) && e.episodes.length > 0)
    return e.episodes;
  const t = e.video, l = t.parts;
  return !Array.isArray(l) || l.length === 0 ? [] : l.map((g, v) => {
    const u = g.page ?? v + 1;
    return {
      id: `p${u}-${g.cid ?? v}`,
      bvid: t.bvid,
      aid: t.aid,
      cid: g.cid,
      page: u,
      title: g.title || `P${u}`,
      duration: g.duration,
      durationSec: g.durationSec,
      url: t.bvid ? `https://www.bilibili.com/video/${t.bvid}?p=${u}` : t.url
    };
  });
}
const q = {
  userProfile: () => ne("userProfile"),
  qrGenerate: () => ne("qrGenerate"),
  qrPoll: (e) => ne("qrPoll", { qrcodeKey: e }),
  logout: () => ne("logout"),
  homeFeed: (e = 1) => ne("homeFeed", { page: e }),
  popularFeed: (e = 1, t = 24) => ne("popularFeed", { page: e, pageSize: t }),
  bangumiFeed: (e = 1) => ne("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => ne("dynamicFeed", { page: e }),
  historyFeed: () => ne("historyFeed", {}),
  searchVideos: (e, t = 1, l = "totalrank") => ne("searchVideos", { keyword: e, page: t, order: l }),
  videoDetail: (e) => ne("videoDetail", e),
  videoComments: (e) => ne("videoComments", e),
  commentReplies: (e) => ne("commentReplies", e),
  playUrl: (e) => ne("playUrl", e),
  danmaku: (e) => ne("danmaku", e),
  reportProgress: (e) => ne("reportProgress", e),
  likeVideo: (e, t) => ne("likeVideo", { bvid: e, like: t }),
  coinVideo: (e, t = 1) => ne("coinVideo", { bvid: e, multiply: t }),
  favVideo: (e, t) => ne("favVideo", { aid: e, fav: t }),
  tripleVideo: (e) => ne(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, t) => ne("followUser", { mid: e, follow: t }),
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
      { src: _t, depth: 0 },
      { src: xt, depth: 1 }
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
  topShelf: () => Promise.resolve().then(() => Yt).then((e) => e.provider),
  entry: () => Promise.resolve().then(() => Mi),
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
          const l = String(e.tabId || "home");
          return t.launch({ route: "browse", params: { tabId: l } }), { ok: !0, tabId: l };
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
          const l = String(e.keyword || "").trim();
          return t.launch({ route: "search", params: { keyword: l } }), { ok: !0, keyword: l };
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
}, bt = "coraos.bili.topshelf.v1";
function Qt(e) {
  if (!e) return "";
  const t = e.trim();
  return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? t.replace("http://", "https://") : t;
}
function Gt(e) {
  const t = Number(e || 0);
  return !Number.isFinite(t) || t <= 0 ? "" : t >= 1e8 ? `${(t / 1e8).toFixed(1)}亿播放` : t >= 1e4 ? `${(t / 1e4).toFixed(1)}万播放` : `${t}播放`;
}
function Wt() {
  try {
    const e = localStorage.getItem(bt);
    if (!e) return [];
    const t = JSON.parse(e);
    if (Array.isArray(t.items) && t.items.length > 0 && Date.now() - (t.ts || 0) < 900 * 1e3)
      return t.items;
  } catch {
  }
  return [];
}
function Jt(e) {
  try {
    localStorage.setItem(bt, JSON.stringify({ ts: Date.now(), items: e }));
  } catch {
  }
}
const Zt = {
  async load() {
    var t;
    const e = Wt();
    if (e.length > 0)
      return { style: "carousel", items: e };
    try {
      const l = await pt.proxyFetch({
        url: "https://api.bilibili.com/x/web-interface/popular?ps=8&pn=1",
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://www.bilibili.com/"
        }
      });
      if (!l.ok || !l.body) return null;
      const g = JSON.parse(l.body);
      if (g.code !== 0 || !Array.isArray((t = g.data) == null ? void 0 : t.list)) return null;
      const v = g.data.list.filter((u) => u.bvid && u.title && u.pic).slice(0, 5).map((u) => {
        var n, p, a;
        const S = Qt(u.pic).replace(/@.*$/, ""), w = ft(S), o = `https://www.bilibili.com/video/${u.bvid}`;
        return {
          id: u.bvid,
          title: u.title,
          meta: [
            (n = u.owner) != null && n.name ? `UP · ${u.owner.name}` : "",
            Gt((p = u.stat) == null ? void 0 : p.view),
            ((a = u.rcmd_reason) == null ? void 0 : a.content) || ""
          ].filter(Boolean),
          overview: u.desc || "哔哩哔哩全站热门精选",
          image: w,
          actionLabel: "立即观看",
          action: { appId: "bilibili", route: "play", params: { bvid: u.bvid, url: o, title: u.title } }
        };
      });
      return v.length === 0 ? null : (Jt(v), { style: "carousel", items: v });
    } catch {
      return null;
    }
  }
}, Yt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: Zt
}, Symbol.toStringTag, { value: "Module" })), Dt = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: Ve, jsx: i, jsxs: h } = Dt, Xt = globalThis.__CORA_RUNTIME__.React, {
  Children: An,
  Component: Pn,
  Fragment: $n,
  PureComponent: Fn,
  StrictMode: Ln,
  Suspense: Tn,
  cloneElement: Bn,
  createContext: Rn,
  createElement: et,
  createRef: Vn,
  forwardRef: gt,
  isValidElement: Un,
  lazy: Hn,
  memo: En,
  startTransition: Kn,
  useCallback: V,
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
  useRef: le,
  useState: F,
  useSyncExternalStore: Zn,
  useTransition: Yn,
  version: Dn
} = Xt;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ei = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), vt = (...e) => e.filter((t, l, g) => !!t && t.trim() !== "" && g.indexOf(t) === l).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var ti = {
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
const ii = gt(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: l = 2,
    absoluteStrokeWidth: g,
    className: v = "",
    children: u,
    iconNode: S,
    ...w
  }, o) => et(
    "svg",
    {
      ref: o,
      ...ti,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: g ? Number(l) * 24 / Number(t) : l,
      className: vt("lucide", v),
      ...w
    },
    [
      ...S.map(([n, p]) => et(n, p)),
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
const ce = (e, t) => {
  const l = gt(
    ({ className: g, ...v }, u) => et(ii, {
      ref: u,
      iconNode: t,
      className: vt(`lucide-${ei(e)}`, g),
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
const qe = ce("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yt = ce("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kt = ce("Coins", [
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
const ni = ce("Eye", [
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
const si = ce("Flame", [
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
const ri = ce("Info", [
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
const ai = ce("LogOut", [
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
const oi = ce("MessageSquareOff", [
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
const St = ce("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wt = ce("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nt = ce("RefreshCw", [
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
const It = ce("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const li = ce("ShieldCheck", [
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
const ci = ce("SquareSplitVertical", [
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
const tt = ce("ThumbsUp", [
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
const at = ce("UserCheck", [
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
const ot = ce("UserPlus", [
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
const di = ce("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const it = ce("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), ui = [
  { id: "home", label: "精选推荐" },
  { id: "popular", label: "热门" },
  { id: "bangumi", label: "番剧影视" },
  { id: "dynamic", label: "关注动态" },
  { id: "history", label: "观看历史" }
], mi = ({
  activeTab: e,
  onTabChange: t,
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
  onOpenLogin: $,
  onOpenDetail: Q,
  onPlayDirectly: C
}) => {
  var B;
  const [U, E] = F(0), [r, j] = F("");
  fe(() => {
    E(0), j("");
  }, [e]);
  const R = g.length > 0 ? g : [], P = R[U % Math.max(1, R.length)] || null, ae = Ne(() => {
    var z;
    const _ = r || (P == null ? void 0 : P.backdrop) || (P == null ? void 0 : P.cover) || ((z = u[0]) == null ? void 0 : z.backdrop) || "";
    return ve(_);
  }, [r, P, u]), ee = (e === "home" || e === "bangumi") && P !== null;
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-browse-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      ae && /* @__PURE__ */ i("img", { className: "bili-backdrop-img", src: ae, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim" }),
      /* @__PURE__ */ i("div", { className: "bili-pink-glow" })
    ] }),
    /* @__PURE__ */ h("header", { className: "bili-header", children: [
      /* @__PURE__ */ h("div", { className: "bili-brand", children: [
        /* @__PURE__ */ i("span", { className: "bili-brand-badge", children: "B" }),
        /* @__PURE__ */ i("span", { className: "t-callout bili-brand-name", children: "哔哩哔哩" })
      ] }),
      /* @__PURE__ */ i("div", { className: "bili-nav-pill glass-thin", children: /* @__PURE__ */ i(Je, { id: "bili-main-tabs", items: ui, value: e, onChange: t, variant: "pill" }) }),
      /* @__PURE__ */ h(ke, { id: "bili-header-tools", className: "bili-header-tools", children: [
        /* @__PURE__ */ i(W, { variant: "glass", icon: /* @__PURE__ */ i(Nt, {}), aiLabel: "刷新频道", onSelect: n }),
        /* @__PURE__ */ i(W, { variant: "glass", icon: /* @__PURE__ */ i(It, {}), aiLabel: "搜索视频", onSelect: a, children: "搜索" }),
        /* @__PURE__ */ i(
          W,
          {
            variant: l.loggedIn ? "glass" : "solid",
            icon: l.loggedIn && l.avatar ? /* @__PURE__ */ i("img", { className: "bili-mini-avatar", src: ve(l.avatar), alt: "" }) : /* @__PURE__ */ i(di, {}),
            aiLabel: l.loggedIn ? l.name || "账号" : "扫码登录",
            onSelect: $,
            children: l.loggedIn ? l.name || "已登录" : "登录"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ h(nt, { className: "bili-browse-scroll", maskTop: !0, children: [
      ee && P && /* @__PURE__ */ i("section", { className: "bili-hero-stage", children: /* @__PURE__ */ h("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ h("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ i("span", { className: "bili-pill is-pink", children: P.eyebrow || "哔哩哔哩精选" }),
          (B = P.badges) == null ? void 0 : B.map((_) => /* @__PURE__ */ i("span", { className: "bili-pill", children: _ }, _))
        ] }),
        /* @__PURE__ */ i("h1", { className: "t-title2 bili-hero-title", children: P.title }),
        /* @__PURE__ */ i("p", { className: "t-body bili-hero-desc", children: [P.author ? `UP · ${P.author}` : "", P.stat, P.duration, P.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ h(ke, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ i(W, { variant: "solid", size: "lg", icon: /* @__PURE__ */ i(wt, {}), autoFocus: !0, onSelect: () => C(P), children: "立即播放" }),
          /* @__PURE__ */ i(W, { variant: "glass", size: "lg", icon: /* @__PURE__ */ i(ri, {}), onSelect: () => Q(P), children: "视频详情" }),
          R.length > 1 && /* @__PURE__ */ h(
            W,
            {
              variant: "glass",
              size: "md",
              onSelect: () => E((_) => (_ + 1) % R.length),
              children: [
                "下一条 (",
                U % R.length + 1,
                "/",
                R.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ i("div", { className: `bili-content-body ${ee ? "has-hero" : "no-hero"}`, children: S && v.length === 0 && u.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : w ? /* @__PURE__ */ h("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ i("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ i("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ i(ke, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ i(W, { variant: "solid", size: "lg", autoFocus: !0, onSelect: $, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ i("div", { className: "bili-shelves-stack", children: v.map((_, z) => /* @__PURE__ */ i(Xe, { id: `bili-shelf-${e}-${_.id}`, title: _.title, children: _.items.map((G, Z) => /* @__PURE__ */ i(
        je,
        {
          aspect: _.cardAspect === "2:3" || G.cardAspect === "2:3" ? "poster" : "landscape",
          image: ve(G.cover),
          title: G.title,
          subtitle: [G.subtitle, G.stat].filter(Boolean).join(" · "),
          badge: G.topBadge || G.duration,
          autoFocus: !ee && z === 0 && Z === 0,
          onFocus: () => j(G.backdrop || G.cover),
          onSelect: () => Q(G)
        },
        G.id || `${_.id}-${Z}`
      )) }, _.id)) }) : u.length > 0 ? /* @__PURE__ */ h(Ve, { children: [
        /* @__PURE__ */ i("div", { className: "bili-grid-head", children: /* @__PURE__ */ i("h2", { className: "t-headline", children: e === "popular" ? "全站热门综合" : e === "dynamic" ? "关注动态更新" : "继续观看 · 历史记录" }) }),
        /* @__PURE__ */ i(st, { id: `bili-grid-${e}`, columns: 4, children: u.map((_, z) => /* @__PURE__ */ i(
          je,
          {
            aspect: "landscape",
            image: ve(_.cover),
            title: _.title,
            subtitle: [_.author, _.stat].filter(Boolean).join(" · "),
            badge: _.topBadge || _.duration,
            progress: _.progressSec && _.durationSec ? Math.min(1, _.progressSec / Math.max(1, _.durationSec)) : void 0,
            autoFocus: z === 0,
            onFocus: () => j(_.backdrop || _.cover),
            onSelect: () => Q(_)
          },
          _.id || `grid-${z}`
        )) }),
        e === "popular" && o && /* @__PURE__ */ i(ke, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ i(W, { variant: "glass", onSelect: p, children: S ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, pi = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], fi = ({ open: e, initialKeyword: t = "", onClose: l, onSelectVideo: g }) => {
  const [v, u] = F(t), [S, w] = F("totalrank"), [o, n] = F([]), [p, a] = F(!1), [$, Q] = F(""), [C, U] = F(1), [E, r] = F(!1), j = V(
    async (P, ae, ee = 1, B = !1) => {
      const _ = P.trim();
      if (_) {
        a(!0);
        try {
          const z = await q.searchVideos(_, ee, ae), G = z.items || [];
          Q(_), U(ee), r(ee < Number(z.numPages || 1) && G.length > 0), n((Z) => {
            if (!B) return G;
            const H = new Set(Z.map((re) => re.id));
            return [...Z, ...G.filter((re) => !H.has(re.id))];
          });
        } finally {
          a(!1);
        }
      }
    },
    []
  );
  return fe(() => {
    e && t && t.trim() && t.trim() !== $ && (u(t.trim()), j(t.trim(), S, 1, !1));
  }, [e, t, S, j, $]), /* @__PURE__ */ h(
    rt,
    {
      id: "bili-search",
      open: e,
      onClose: l,
      title: "搜索哔哩哔哩",
      subtitle: "选中输入框后可用手机遥控器直接输入，或使用外接键盘搜索",
      size: "tall",
      children: [
        /* @__PURE__ */ h("div", { className: "bili-search-bar-row", children: [
          /* @__PURE__ */ i(
            Tt,
            {
              id: "bili-search-input",
              value: v,
              onChange: u,
              onSubmit: (P) => void j(P, S, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ i(It, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ i(W, { variant: "solid", onSelect: () => void j(v, S, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ i("div", { className: "bili-search-orders", children: /* @__PURE__ */ i(Je, { id: "bili-search-order", items: pi, value: S, onChange: (P) => {
          w(P), v.trim() && j(v, P, 1, !1);
        }, variant: "pill" }) }),
        p && o.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : o.length > 0 ? /* @__PURE__ */ h(Ve, { children: [
          /* @__PURE__ */ i(st, { id: "bili-search-grid", columns: 4, children: o.map((P) => /* @__PURE__ */ i(
            je,
            {
              aspect: "landscape",
              image: ve(P.cover),
              title: P.title,
              subtitle: [P.author, P.stat, P.duration].filter(Boolean).join(" · "),
              badge: P.duration || P.topBadge,
              onSelect: () => {
                l(), g(P);
              }
            },
            P.id
          )) }),
          E && /* @__PURE__ */ i(ke, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ i(W, { variant: "glass", onSelect: () => void j($, S, C + 1, !0), children: p ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : $ ? /* @__PURE__ */ h("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          $,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, hi = ({ open: e, user: t, onClose: l, onAuthChanged: g }) => {
  const { toast: v } = ze(), [u, S] = F(""), [w, o] = F(""), [n, p] = F("请使用哔哩哔哩手机客户端扫描二维码"), [a, $] = F(!1), Q = le(null), C = V(() => {
    Q.current !== null && (clearInterval(Q.current), Q.current = null);
  }, []), U = V(async () => {
    C(), $(!0), p("正在生成登录二维码…");
    try {
      const r = await q.qrGenerate();
      if (!r.ok || !r.url || !r.qrcodeKey) {
        p(r.error || "生成二维码失败，请重试"), S(""), o("");
        return;
      }
      S(r.url), o(r.qrcodeKey), p("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      $(!1);
    }
  }, [C]);
  fe(() => {
    if (!e) {
      C();
      return;
    }
    return t.loggedIn || U(), C;
  }, [e, t.loggedIn, U, C]), fe(() => {
    if (!(!e || t.loggedIn || !w))
      return C(), Q.current = setInterval(async () => {
        const r = await q.qrPoll(w);
        if (!(!r.ok && r.code === -1))
          if (r.code === 0) {
            C();
            const j = r.profile || await q.userProfile();
            g(j.loggedIn ? j : { loggedIn: !0, name: "B站用户" }), v("哔哩哔哩账号登录成功"), l();
          } else r.code === 86090 ? p("已扫码，请在手机上点击确认登录") : r.code === 86038 && (p("二维码已过期，请点击刷新二维码"), C());
      }, 2e3), C;
  }, [e, t.loggedIn, w, C, g, l, v]);
  const E = V(async () => {
    await q.logout(), g({ loggedIn: !1 }), v("已退出哔哩哔哩登录");
  }, [g, v]);
  return /* @__PURE__ */ i(
    rt,
    {
      id: "bili-login",
      open: e,
      onClose: l,
      title: t.loggedIn ? "哔哩哔哩账号" : "扫码登录哔哩哔哩",
      subtitle: t.loggedIn ? "已同步登录态与高画质权限" : "解锁 4K / HDR / 杜比视界、关注动态与一键三连",
      size: "auto",
      children: t.loggedIn ? /* @__PURE__ */ h("div", { className: "bili-login-logged", children: [
        /* @__PURE__ */ h("div", { className: "bili-login-profile", children: [
          t.avatar ? /* @__PURE__ */ i("img", { className: "bili-login-avatar", src: ve(t.avatar), alt: t.name || "用户" }) : /* @__PURE__ */ i("div", { className: "bili-login-avatar is-placeholder" }),
          /* @__PURE__ */ h("div", { className: "bili-login-meta", children: [
            /* @__PURE__ */ i("div", { className: "t-title3", children: t.name || "哔哩哔哩用户" }),
            /* @__PURE__ */ h("div", { className: "bili-login-badges", children: [
              t.vipLabel && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: t.vipLabel }),
              /* @__PURE__ */ h("span", { className: "bili-pill t-footnote", children: [
                /* @__PURE__ */ i(li, { className: "bili-inline-icon" }),
                " UID ",
                t.mid || "已验证"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ h(ke, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ i(W, { variant: "glass", icon: /* @__PURE__ */ i(ai, {}), onSelect: () => void E(), children: "退出当前账号" }),
          /* @__PURE__ */ i(W, { variant: "solid", autoFocus: !0, onSelect: l, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ h("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ i("div", { className: "bili-qr-box", children: u ? /* @__PURE__ */ i(Kt, { value: u, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ i("div", { className: "bili-qr-placeholder t-caption", children: a ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ h("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ i("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ i("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ h(ke, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ i(W, { variant: "solid", icon: /* @__PURE__ */ i(Nt, {}), autoFocus: !0, onSelect: () => void U(), children: "刷新二维码" }),
            /* @__PURE__ */ i(W, { variant: "glass", onSelect: l, children: "稍后再说" })
          ] })
        ] })
      ] })
    }
  );
}, bi = [
  { id: "3", label: "热门评论" },
  { id: "2", label: "最新评论" }
], gi = ({
  detailRecord: e,
  onBack: t,
  onPlay: l,
  onOpenRelated: g,
  onOpenUpSpace: v,
  onRequireLogin: u,
  onPatchDetail: S
}) => {
  var Se, pe, Y;
  const { toast: w } = ze(), o = e.detail, n = o == null ? void 0 : o.video, p = o == null ? void 0 : o.owner, a = o == null ? void 0 : o.relation, [$, Q] = F("3"), [C, U] = F(!1), [E, r] = F(null), [j, R] = F([]), [P, ae] = F(1), [ee, B] = F(!1), [_, z] = F(!1);
  fe(() => {
    var d;
    (d = o == null ? void 0 : o.commentCursor) != null && d.mode && Q(o.commentCursor.mode === 2 ? "2" : "3");
  }, [(Se = o == null ? void 0 : o.video) == null ? void 0 : Se.bvid, (pe = o == null ? void 0 : o.commentCursor) == null ? void 0 : pe.mode]);
  const G = V(async () => {
    if (!(n != null && n.bvid)) return;
    const d = !(a != null && a.liked), I = await q.likeVideo(n.bvid, d);
    if (I.needLogin) {
      u();
      return;
    }
    I.ok ? (S((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: d }
    })), w(d ? "已点赞支持 UP 主" : "已取消点赞")) : w(I.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, a == null ? void 0 : a.liked, u, S, w]), Z = V(async () => {
    if (!(n != null && n.bvid)) return;
    const d = await q.coinVideo(n.bvid, 1);
    if (d.needLogin) {
      u();
      return;
    }
    d.ok ? (S((I) => {
      var N;
      return {
        ...I,
        relation: {
          ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((N = I.relation) == null ? void 0 : N.coinCount) || 0) + 1)
        }
      };
    }), w("投币成功 +1")) : w(d.error || "投币失败");
  }, [n == null ? void 0 : n.bvid, u, S, w]), H = V(async () => {
    if (!(n != null && n.aid)) return;
    const d = !(a != null && a.favorited), I = await q.favVideo(n.aid, d);
    if (I.needLogin) {
      u();
      return;
    }
    I.ok ? (S((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: d }
    })), w(d ? "已加入默认收藏夹" : "已取消收藏")) : w(I.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, a == null ? void 0 : a.favorited, u, S, w]), re = V(async () => {
    if (!(n != null && n.bvid)) return;
    const d = await q.tripleVideo(n.bvid);
    if (d.needLogin) {
      u();
      return;
    }
    d.ok ? (S((I) => {
      var N;
      return {
        ...I,
        relation: {
          ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((N = I.relation) == null ? void 0 : N.coinCount) || 0),
          favorited: !0
        }
      };
    }), w("⚡ 一键三连成功！")) : w(d.error || "一键三连失败");
  }, [n == null ? void 0 : n.bvid, u, S, w]), ye = V(async () => {
    if (!(p != null && p.mid)) return;
    const d = !(a != null && a.following), I = await q.followUser(p.mid, d);
    if (I.needLogin) {
      u();
      return;
    }
    I.ok ? (S((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: d },
      owner: N.owner ? { ...N.owner, following: d } : N.owner
    })), w(d ? `已关注 ${p.name}` : `已取消关注 ${p.name}`)) : w(I.error || "操作失败");
  }, [p == null ? void 0 : p.mid, p == null ? void 0 : p.name, a == null ? void 0 : a.following, u, S, w]), Me = V(
    async (d) => {
      if (!(n != null && n.aid)) return;
      const I = d === "2" ? 2 : 3;
      Q(d), U(!0);
      try {
        const N = await q.videoComments({ oid: n.aid, mode: I, page: 1 });
        N.ok && S((we) => ({
          ...we,
          comments: N.comments,
          totalComments: N.totalCount,
          commentCursor: {
            hasMore: N.hasMore,
            nextOffset: N.nextOffset,
            nextPage: N.nextPage,
            sessionId: N.sessionId,
            mode: I
          }
        }));
      } finally {
        U(!1);
      }
    },
    [n == null ? void 0 : n.aid, S]
  ), _e = V(async () => {
    var d;
    if (!(!(n != null && n.aid) || !((d = o == null ? void 0 : o.commentCursor) != null && d.hasMore) || C)) {
      U(!0);
      try {
        const I = o.commentCursor, N = await q.videoComments({
          oid: n.aid,
          mode: I.mode,
          page: I.nextPage,
          nextOffset: I.nextOffset,
          sessionId: I.sessionId
        });
        N.ok && S((we) => {
          const he = we.comments || [], Le = new Set(he.map((J) => J.id));
          return {
            ...we,
            comments: [...he, ...N.comments.filter((J) => !Le.has(J.id))],
            totalComments: N.totalCount || we.totalComments,
            commentCursor: {
              hasMore: N.hasMore,
              nextOffset: N.nextOffset,
              nextPage: N.nextPage,
              sessionId: N.sessionId,
              mode: I.mode
            }
          };
        });
      } finally {
        U(!1);
      }
    }
  }, [n == null ? void 0 : n.aid, o == null ? void 0 : o.commentCursor, C, S]), y = V(
    async (d) => {
      var I;
      if (r(d), R(d.subReplies || []), ae(1), B(d.subCount > (((I = d.subReplies) == null ? void 0 : I.length) || 0)), !(!(n != null && n.aid) || !d.id)) {
        z(!0);
        try {
          const N = await q.commentReplies({ oid: n.aid, rpid: d.id, page: 1 });
          N.ok && (R(N.replies), B(N.hasMore));
        } finally {
          z(!1);
        }
      }
    },
    [n == null ? void 0 : n.aid]
  ), T = V(async () => {
    if (!(n != null && n.aid) || !(E != null && E.id) || !ee || _) return;
    const d = P + 1;
    z(!0);
    try {
      const I = await q.commentReplies({ oid: n.aid, rpid: E.id, page: d });
      I.ok && (ae(d), B(I.hasMore), R((N) => {
        const we = new Set(N.map((he) => he.id));
        return [...N, ...I.replies.filter((he) => !we.has(he.id))];
      }));
    } finally {
      z(!1);
    }
  }, [n == null ? void 0 : n.aid, E == null ? void 0 : E.id, ee, _, P]);
  if (e.loading && !n)
    return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ i("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ i(W, { variant: "glass", icon: /* @__PURE__ */ i(qe, {}), autoFocus: !0, onSelect: t, children: "返回" }) }),
      /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!o || !o.ok || !n)
    return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ i("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ i(W, { variant: "glass", icon: /* @__PURE__ */ i(qe, {}), autoFocus: !0, onSelect: t, children: "返回" }) }),
      /* @__PURE__ */ i("div", { className: "bili-empty-state t-callout", children: e.error || (o == null ? void 0 : o.error) || "获取视频详情失败" })
    ] });
  const f = ve(n.backdrop || n.cover), te = ht(o), xe = Array.isArray(o.related) ? o.related : [], ge = Array.isArray(o.comments) ? o.comments : [], me = n.stat, oe = Array.isArray(n.tags) ? n.tags : [];
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      f && /* @__PURE__ */ i("img", { className: "bili-backdrop-img is-detail", src: f, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ h(nt, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ h("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ i(W, { variant: "glass", icon: /* @__PURE__ */ i(qe, {}), onSelect: t, children: "返回" }),
        /* @__PURE__ */ h("div", { className: "bili-detail-pills", children: [
          n.tname && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: n.tname }),
          n.rating && /* @__PURE__ */ i("span", { className: "bili-pill is-gold t-footnote", children: n.rating }),
          n.onlineTotal && /* @__PURE__ */ h("span", { className: "bili-pill t-footnote", children: [
            /* @__PURE__ */ i(ni, { className: "bili-inline-icon" }),
            " ",
            n.onlineTotal,
            " 人正在看"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i("section", { className: "bili-detail-hero", children: /* @__PURE__ */ h("div", { className: "bili-detail-info", children: [
        /* @__PURE__ */ i("h1", { className: "t-title2 bili-detail-title", children: n.title }),
        /* @__PURE__ */ h("div", { className: "bili-stat-strip t-caption", children: [
          me && /* @__PURE__ */ h(Ve, { children: [
            /* @__PURE__ */ h("span", { children: [
              be(me.view ?? 0),
              " 播放"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              be(me.danmaku ?? 0),
              " 弹幕"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              be(me.like ?? 0),
              " 点赞"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              be(me.coin ?? 0),
              " 投币"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              be(me.favorite ?? 0),
              " 收藏"
            ] })
          ] }),
          n.duration && /* @__PURE__ */ h("span", { children: [
            "时长 ",
            n.duration
          ] }),
          (n.pubdate ?? 0) > 0 && /* @__PURE__ */ i("span", { children: jt(n.pubdate) })
        ] }),
        n.desc && /* @__PURE__ */ i("p", { className: "t-body bili-detail-desc", children: n.desc }),
        oe.length > 0 && /* @__PURE__ */ i("div", { className: "bili-tag-row", children: oe.map((d) => /* @__PURE__ */ h("span", { className: "bili-tag-chip t-footnote", children: [
          "#",
          d
        ] }, d)) }),
        p && /* @__PURE__ */ h("div", { className: "bili-up-row", children: [
          /* @__PURE__ */ i(
            De,
            {
              variant: "glass",
              padding: "sm",
              className: "bili-up-card",
              aiLabel: `进入 ${p.name} 的主页`,
              onSelect: () => p.mid > 0 && v(p.mid, p.name),
              children: /* @__PURE__ */ h("div", { className: "bili-up-card-inner", children: [
                p.avatar ? /* @__PURE__ */ i("img", { className: "bili-up-avatar", src: ve(p.avatar), alt: p.name }) : /* @__PURE__ */ i("div", { className: "bili-up-avatar is-placeholder" }),
                /* @__PURE__ */ h("div", { className: "bili-up-text", children: [
                  /* @__PURE__ */ h("div", { className: "t-callout bili-up-name", children: [
                    p.name,
                    p.level ? /* @__PURE__ */ h("span", { className: "bili-lv-badge t-footnote", children: [
                      "LV",
                      p.level
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ i("div", { className: "t-footnote bili-secondary", children: [
                    p.fans ? `${be(p.fans)} 粉丝` : "",
                    p.archiveCount ? `${p.archiveCount} 投稿` : "",
                    p.officialTitle || ""
                  ].filter(Boolean).join(" · ") })
                ] })
              ] })
            }
          ),
          p.mid > 0 && /* @__PURE__ */ i(
            W,
            {
              variant: a != null && a.following ? "glass" : "solid",
              icon: a != null && a.following ? /* @__PURE__ */ i(at, {}) : /* @__PURE__ */ i(ot, {}),
              onSelect: () => void ye(),
              children: a != null && a.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ h(ke, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ i(W, { variant: "solid", size: "lg", icon: /* @__PURE__ */ i(wt, {}), autoFocus: !0, onSelect: () => l(o), children: "立即播放" }),
          o.kind === "ugc" && /* @__PURE__ */ h(Ve, { children: [
            /* @__PURE__ */ i(
              W,
              {
                variant: "glass",
                size: "lg",
                active: !!(a != null && a.liked && ((a == null ? void 0 : a.coinCount) || 0) > 0 && (a != null && a.favorited)),
                icon: /* @__PURE__ */ i(it, {}),
                onSelect: () => void re(),
                children: "一键三连"
              }
            ),
            /* @__PURE__ */ i(
              W,
              {
                variant: "glass",
                active: !!(a != null && a.liked),
                icon: /* @__PURE__ */ i(tt, {}),
                onSelect: () => void G(),
                children: a != null && a.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ i(
              W,
              {
                variant: "glass",
                active: ((a == null ? void 0 : a.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ i(kt, {}),
                onSelect: () => void Z(),
                children: ((a == null ? void 0 : a.coinCount) || 0) > 0 ? `已投 ${a == null ? void 0 : a.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ i(
              W,
              {
                variant: "glass",
                active: !!(a != null && a.favorited),
                icon: /* @__PURE__ */ i(yt, {}),
                onSelect: () => void H(),
                children: a != null && a.favorited ? "已收藏" : "收藏"
              }
            )
          ] })
        ] })
      ] }) }),
      te.length > 0 && /* @__PURE__ */ i(Xe, { id: "bili-detail-episodes", title: `选集 / 分P（共 ${te.length} 集）`, children: te.map((d) => /* @__PURE__ */ h(
        De,
        {
          variant: "surface",
          active: !!d.active,
          className: "bili-ep-card",
          aiLabel: d.title,
          onSelect: () => l(o, d),
          children: [
            /* @__PURE__ */ i("div", { className: "bili-ep-badge t-footnote", children: d.badge || d.duration }),
            /* @__PURE__ */ i("div", { className: "t-caption bili-ep-title", children: d.title })
          ]
        },
        d.id
      )) }),
      xe.length > 0 && /* @__PURE__ */ i(Xe, { id: "bili-detail-related", title: "相关推荐", children: xe.map((d) => /* @__PURE__ */ i(
        je,
        {
          aspect: "landscape",
          image: ve(d.cover),
          title: d.title,
          subtitle: [d.author, d.view ? `${be(d.view)}播放` : ""].filter(Boolean).join(" · "),
          badge: d.duration,
          onSelect: () => g(d)
        },
        d.id
      )) }),
      /* @__PURE__ */ h("section", { className: "bili-comments-section", children: [
        /* @__PURE__ */ h("div", { className: "bili-comments-head", children: [
          /* @__PURE__ */ h("h2", { className: "t-headline", children: [
            /* @__PURE__ */ i(St, { className: "bili-inline-icon" }),
            " 评论区（",
            be(o.totalComments || ge.length),
            "）"
          ] }),
          /* @__PURE__ */ i(
            Je,
            {
              id: "bili-comment-sort",
              items: bi,
              value: $,
              onChange: (d) => void Me(d),
              variant: "pill"
            }
          )
        ] }),
        ge.length > 0 ? /* @__PURE__ */ h(Ve, { children: [
          /* @__PURE__ */ i(ke, { id: "bili-comments-grid", className: "bili-comments-grid", children: ge.map((d) => /* @__PURE__ */ h(
            De,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${d.user}: ${d.message}`,
              onSelect: () => void y(d),
              children: [
                /* @__PURE__ */ h("div", { className: "bili-comment-top", children: [
                  d.avatar ? /* @__PURE__ */ i("img", { className: "bili-comment-avatar", src: ve(d.avatar), alt: d.user }) : /* @__PURE__ */ i("div", { className: "bili-comment-avatar is-placeholder" }),
                  /* @__PURE__ */ i("span", { className: "t-caption bili-comment-user", children: d.user }),
                  d.isTop && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: "置顶" }),
                  d.upLiked && /* @__PURE__ */ i("span", { className: "bili-pill is-gold t-footnote", children: "UP觉得很赞" }),
                  /* @__PURE__ */ h("span", { className: "t-footnote bili-secondary bili-comment-likes", children: [
                    /* @__PURE__ */ i(si, { className: "bili-inline-icon" }),
                    " ",
                    be(d.likeCount)
                  ] })
                ] }),
                /* @__PURE__ */ i("p", { className: "t-body bili-comment-msg", children: d.message }),
                /* @__PURE__ */ h("div", { className: "t-footnote bili-secondary bili-comment-foot", children: [
                  /* @__PURE__ */ i("span", { children: d.subCount > 0 ? `查看 ${d.subCount} 条回复` : "查看完整评论" }),
                  d.location && /* @__PURE__ */ h("span", { children: [
                    "IP属地：",
                    d.location
                  ] })
                ] })
              ]
            },
            d.id
          )) }),
          ((Y = o.commentCursor) == null ? void 0 : Y.hasMore) && /* @__PURE__ */ i(ke, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ i(W, { variant: "glass", onSelect: () => void _e(), children: C ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-caption bili-secondary", children: o.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ i(
      rt,
      {
        id: "bili-comment-replies",
        open: E !== null,
        onClose: () => r(null),
        title: E ? `${E.user} 的评论` : "评论详情",
        subtitle: E ? `${be(E.likeCount)} 赞 · ${E.subCount} 条回复` : void 0,
        size: "tall",
        children: E && /* @__PURE__ */ h("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ i("div", { className: "bili-reply-root", children: /* @__PURE__ */ i("p", { className: "t-callout", children: E.message }) }),
          /* @__PURE__ */ i("div", { className: "bili-reply-list", children: j.map((d, I) => /* @__PURE__ */ h("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ h("div", { className: "bili-reply-head", children: [
              d.avatar && /* @__PURE__ */ i("img", { className: "bili-comment-avatar", src: ve(d.avatar), alt: d.user }),
              /* @__PURE__ */ i("span", { className: "t-caption bili-comment-user", children: d.user }),
              /* @__PURE__ */ h("span", { className: "t-footnote bili-secondary", children: [
                be(d.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ i("p", { className: "t-body bili-reply-msg", children: d.message })
          ] }, d.id || `sr-${I}`)) }),
          ee && /* @__PURE__ */ i(ke, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ i(W, { variant: "glass", autoFocus: !0, onSelect: () => void T(), children: _ ? "加载回复中…" : "加载更多楼中楼回复" }) })
        ] })
      }
    )
  ] });
}, vi = [
  { id: "pubdate", label: "最新发布" },
  { id: "click", label: "最多播放" }
], yi = ({
  mid: e,
  name: t,
  onBack: l,
  onSelectVideo: g,
  onFollowSynced: v,
  onRequireLogin: u
}) => {
  var ee;
  const { toast: S } = ze(), [w, o] = F("pubdate"), [n, p] = F(null), [a, $] = F([]), [Q, C] = F(1), [U, E] = F(!1), [r, j] = F(!0), R = V(
    async (B, _, z) => {
      j(!0);
      try {
        const G = await q.upSpace({ mid: e, name: t, order: B, page: _ });
        if (G.ok) {
          G.profile && p(G.profile);
          const Z = G.videos || [];
          C(_), E(!!G.hasMore), $((H) => {
            if (!z) return Z;
            const re = new Set(H.map((ye) => ye.id));
            return [...H, ...Z.filter((ye) => !re.has(ye.id))];
          });
        }
      } finally {
        j(!1);
      }
    },
    [e, t]
  );
  fe(() => {
    R(w, 1, !1);
  }, [w, R]);
  const P = V(async () => {
    const B = !((n == null ? void 0 : n.following) ?? !1), _ = await q.followUser(e, B);
    if (_.needLogin) {
      u();
      return;
    }
    _.ok ? (p((z) => z && { ...z, following: B }), v(e, B), S(B ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : S(_.error || "操作失败");
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, v, u, S]), ae = ve((n == null ? void 0 : n.banner) || ((ee = a[0]) == null ? void 0 : ee.backdrop) || "");
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      ae && /* @__PURE__ */ i("img", { className: "bili-backdrop-img is-detail", src: ae, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ h(nt, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ h("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ i(W, { variant: "glass", icon: /* @__PURE__ */ i(qe, {}), onSelect: l, children: "返回" }),
        /* @__PURE__ */ i(
          Je,
          {
            id: "bili-space-sort",
            items: vi,
            value: w,
            onChange: (B) => o(B),
            variant: "pill"
          }
        )
      ] }),
      /* @__PURE__ */ h("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ h("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ i("img", { className: "bili-space-avatar", src: ve(n.avatar), alt: n.name }) : /* @__PURE__ */ i("div", { className: "bili-space-avatar is-placeholder" }),
          /* @__PURE__ */ h("div", { className: "bili-space-meta", children: [
            /* @__PURE__ */ h("h1", { className: "t-title2", children: [
              (n == null ? void 0 : n.name) || t || "UP主空间",
              n != null && n.level ? /* @__PURE__ */ h("span", { className: "bili-lv-badge t-footnote", children: [
                "LV",
                n.level
              ] }) : null
            ] }),
            (n == null ? void 0 : n.officialTitle) && /* @__PURE__ */ i("div", { className: "t-caption bili-pink", children: n.officialTitle }),
            /* @__PURE__ */ i("p", { className: "t-body bili-secondary", children: (n == null ? void 0 : n.sign) || "这个人很懒，什么都没有写~" }),
            /* @__PURE__ */ h("div", { className: "bili-stat-strip t-caption", children: [
              /* @__PURE__ */ h("span", { children: [
                be(n == null ? void 0 : n.fans),
                " 粉丝"
              ] }),
              /* @__PURE__ */ h("span", { children: [
                be(n == null ? void 0 : n.likeNum),
                " 获赞"
              ] }),
              /* @__PURE__ */ h("span", { children: [
                (n == null ? void 0 : n.archiveCount) || a.length,
                " 投稿"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i(ke, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ i(
          W,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ i(at, {}) : /* @__PURE__ */ i(ot, {}),
            autoFocus: !0,
            onSelect: () => void P(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      r && a.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : a.length > 0 ? /* @__PURE__ */ h(Ve, { children: [
        /* @__PURE__ */ i(st, { id: "bili-space-grid", columns: 4, children: a.map((B) => /* @__PURE__ */ i(
          je,
          {
            aspect: "landscape",
            image: ve(B.cover),
            title: B.title,
            subtitle: [B.view ? `${be(B.view)}播放` : "", B.duration].filter(Boolean).join(" · "),
            badge: B.duration,
            onSelect: () => g(B)
          },
          B.id
        )) }),
        U && /* @__PURE__ */ i(ke, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ i(W, { variant: "glass", onSelect: () => void R(w, Q + 1, !0), children: r ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function ki({
  items: e,
  currentTime: t,
  enabled: l,
  halfScreen: g,
  maxLanesFull: v = 10,
  maxLanesHalf: u = 5,
  scrollDurationSec: S = 7.8
}) {
  if (!l || !Array.isArray(e) || e.length === 0) return [];
  const w = Math.max(0, Number(t || 0)), o = g ? Math.max(1, u) : Math.max(1, v), n = 5, a = (g ? 40 : 74) / o, $ = Math.max(0, w - S), Q = w + 0.08, C = new Array(o).fill(-1), U = new Array(Math.max(2, Math.floor(o / 2))).fill(-1), E = [], r = Math.max(0, $ - S);
  for (let j = 0; j < e.length; j += 1) {
    const R = e[j];
    if (R.timeSec < r) continue;
    if (R.timeSec > Q) break;
    const P = R.mode === 4 || R.mode === 5, ae = P ? 4 : S, ee = R.timeSec <= w + 0.08 && R.timeSec + ae >= w;
    let B = 0;
    if (P) {
      let Z = 0;
      for (let H = 0; H < U.length; H += 1) {
        if (U[H] <= R.timeSec) {
          Z = H;
          break;
        }
        U[H] < U[Z] && (Z = H);
      }
      U[Z] = R.timeSec + 3.8, B = R.mode === 4 && !g ? Math.max(0, o - 1 - Z) : Z;
    } else {
      const Z = Math.min(2.6, Math.max(1.2, R.text.length * 0.14));
      let H = -1;
      for (let re = 0; re < o; re += 1)
        if (C[re] <= R.timeSec) {
          H = re;
          break;
        }
      if (H === -1) {
        if (ee)
          continue;
        H = j % o;
      }
      C[H] = R.timeSec + Z, B = H;
    }
    if (!ee) continue;
    const _ = Math.max(0, w - R.timeSec), z = Math.min(1, _ / ae), G = Number((n + B * a).toFixed(2));
    E.push({
      id: R.id,
      text: R.text,
      colorHex: R.colorHex || "#ffffff",
      mode: R.mode,
      lane: B,
      totalLanes: o,
      topPercent: G,
      progress: z,
      durationSec: ae
    });
  }
  return E;
}
function Si(e, t) {
  if (e.isActive === !1) return null;
  const l = typeof e.currentTime == "number" ? e.currentTime : e.position, g = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, v = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof l == "number" ? l : t,
    paused: g,
    rate: Math.max(0.25, v)
  };
}
const wi = ({
  items: e,
  currentTime: t,
  enabled: l,
  halfScreen: g,
  mediaKey: v
}) => {
  const [u, S] = F(t), w = le({
    mediaTime: t,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), o = le({ value: t, changedAt: Date.now() });
  fe(() => {
    const p = typeof performance < "u" ? performance.now() : Date.now();
    w.current = {
      mediaTime: t,
      perfMs: p,
      paused: !1,
      rate: 1
    }, o.current = { value: t, changedAt: Date.now() }, S(t);
  }, [v]), fe(() => {
    if (Ge())
      return pt.onPlayerTick((p) => {
        const a = Si(p, w.current.mediaTime);
        if (!a) return;
        const $ = typeof performance < "u" ? performance.now() : Date.now();
        w.current = {
          mediaTime: a.mediaTime,
          perfMs: $,
          paused: a.paused,
          rate: a.rate
        };
      });
  }, []), fe(() => {
    if (Ge()) return;
    const p = typeof performance < "u" ? performance.now() : Date.now(), a = Date.now(), $ = o.current;
    Math.abs(t - $.value) > 0.02 && (o.current = { value: t, changedAt: a }, w.current = {
      mediaTime: t,
      perfMs: p,
      paused: !1,
      rate: w.current.rate
    });
  }, [t]), fe(() => {
    if (!l || e.length === 0) return;
    let p = 0;
    const a = () => {
      const $ = typeof performance < "u" ? performance.now() : Date.now(), Q = w.current;
      let C = Q.paused;
      !Ge() && Date.now() - o.current.changedAt > 650 && (C = !0);
      const U = C ? 0 : Math.max(0, ($ - Q.perfMs) / 1e3) * Q.rate;
      S(Q.mediaTime + U), p = requestAnimationFrame(a);
    };
    return p = requestAnimationFrame(a), () => cancelAnimationFrame(p);
  }, [l, e.length]);
  const n = Ne(
    () => ki({
      items: e,
      currentTime: u,
      enabled: l,
      halfScreen: g
    }),
    [e, u, l, g]
  );
  return !l || n.length === 0 ? null : /* @__PURE__ */ i(
    "div",
    {
      className: `bili-dm-stage ${g ? "is-half" : "is-full"}`,
      "aria-hidden": "true",
      "data-danmaku-mode": g ? "half" : "full",
      children: n.map((p) => {
        if (p.mode === 4 || p.mode === 5)
          return /* @__PURE__ */ i(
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
        const $ = 102 - p.progress * 144;
        return /* @__PURE__ */ i(
          "span",
          {
            className: "bili-dm-item is-scroll",
            style: {
              top: `${p.topPercent}%`,
              color: p.colorHex,
              transform: `translate3d(${$.toFixed(3)}vw, 0, 0)`
            },
            children: p.text
          },
          p.id
        );
      })
    }
  );
};
function Ni(e) {
  return `${e.bvid || ""}:${e.epId || ""}:${e.seasonId || ""}:${e.page || 1}:${e.cid || 0}:${e.url || ""}`;
}
function Ii(e, t) {
  var l, g, v, u, S;
  return {
    bvid: e.bvid || ((l = t == null ? void 0 : t.video) == null ? void 0 : l.bvid) || "",
    aid: e.aid || ((g = t == null ? void 0 : t.video) == null ? void 0 : g.aid) || 0,
    cid: e.cid || ((v = t == null ? void 0 : t.video) == null ? void 0 : v.cid) || 0,
    epId: e.epId || ((u = t == null ? void 0 : t.video) == null ? void 0 : u.epId) || "",
    seasonId: e.seasonId || ((S = t == null ? void 0 : t.video) == null ? void 0 : S.seasonId) || ""
  };
}
const Ci = ({
  detail: e,
  target: t,
  onBack: l,
  onSwitchEpisodeOrVideo: g,
  onOpenUpSpace: v,
  onRequireLogin: u,
  onPatchDetail: S,
  actionHandleRef: w
}) => {
  const { toast: o } = ze(), [n, p] = Ut(Ze), a = n.danmakuEnabled, $ = n.danmakuHalfScreen, Q = n.preferredQn || 80, C = Ni(t), [U, E] = F({ key: C, data: null, loading: !0, error: null }), r = U.key === C ? U.data : null, j = U.key === C ? U.loading : !0, R = U.key === C ? U.error : null, [P, ae] = F([]), ee = V((c) => {
    if (c.startSeconds && c.startSeconds > 0) return Math.floor(c.startSeconds);
    const b = c.epId || c.bvid || c.seasonId || "";
    return b ? qt(b) : 0;
  }, []), [B, _] = F(() => ({
    key: C,
    sec: ee(t)
  })), z = B.key === C ? B.sec : ee(t), [G, Z] = F(z), H = le(z), re = le(0), ye = le(0), Me = le(0), _e = le(Ot()), y = e == null ? void 0 : e.video, T = e == null ? void 0 : e.owner, f = e == null ? void 0 : e.relation, te = Ne(() => ht(e), [e]), xe = (e == null ? void 0 : e.related) || [], ge = le({
    streamKey: "",
    title: "",
    hasRealTitle: !1
  }), me = le(0), oe = Ne(
    () => ({
      bvid: t.bvid || (r == null ? void 0 : r.bvid) || (y == null ? void 0 : y.bvid) || "",
      aid: t.aid || (r == null ? void 0 : r.aid) || (y == null ? void 0 : y.aid) || 0,
      cid: t.cid || (r == null ? void 0 : r.cid) || (y == null ? void 0 : y.cid) || 0,
      epId: t.epId || (r == null ? void 0 : r.epId) || (y == null ? void 0 : y.epId) || "",
      seasonId: t.seasonId || (y == null ? void 0 : y.seasonId) || ""
    }),
    [
      t.bvid,
      t.aid,
      t.cid,
      t.epId,
      t.seasonId,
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
  ), Se = le(oe);
  Se.current = oe;
  const pe = le({
    streamKey: C,
    ids: oe,
    video: y,
    ownerName: T == null ? void 0 : T.name,
    durationSec: (r == null ? void 0 : r.duration) || 0,
    timeSec: z,
    actualDurationSec: 0,
    flushedAtSec: null
  });
  fe(() => {
    pe.current.streamKey === C && (pe.current.ids = oe, pe.current.video = y, pe.current.ownerName = T == null ? void 0 : T.name, pe.current.durationSec = (r == null ? void 0 : r.duration) || 0);
  }, [C, oe, y, T == null ? void 0 : T.name, r == null ? void 0 : r.duration]);
  const Y = oe.bvid, d = oe.aid, I = oe.cid, N = oe.epId, we = t.page || 1, he = V(
    async (c, b) => {
      const A = ++me.current, ue = Se.current;
      E((D) => ({
        key: C,
        data: D.key === C ? D.data : null,
        loading: !0,
        error: null
      }));
      try {
        const D = await q.playUrl({
          bvid: ue.bvid || void 0,
          aid: ue.aid || void 0,
          cid: ue.cid || void 0,
          epId: ue.epId || void 0,
          seasonId: ue.seasonId || void 0,
          url: t.url || void 0,
          page: t.page || 1,
          qn: c
        });
        if (A !== me.current) return;
        if (!D.ok || !D.videoUrl) {
          E({
            key: C,
            data: null,
            loading: !1,
            error: D.error || "无法解析该视频播放地址"
          });
          return;
        }
        if (typeof b == "number" && _({ key: C, sec: Math.max(0, Math.floor(b)) }), E({ key: C, data: D, loading: !1, error: null }), D.cid) {
          const He = await q.danmaku({ cid: D.cid });
          A === me.current && He.ok && Array.isArray(He.items) && ae(He.items);
        }
      } finally {
        A === me.current && E(
          (D) => D.key === C && D.loading ? { ...D, loading: !1 } : D
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [C]
  ), Le = V((c, b = !0) => {
    const { ids: A, video: ue, ownerName: D, durationSec: He, timeSec: Qe, actualDurationSec: Mt, flushedAtSec: lt } = c, Ye = Math.floor(Number(Qe) || 0);
    b && lt !== null && Ye === lt || (A.aid && A.cid && Qe > 0 && (b && (c.flushedAtSec = Ye), _e.current.report(A.aid, A.cid, Qe, b)), ue && Qe > 2 && dt({
      id: A.epId || A.bvid || String(A.aid),
      bvid: A.bvid || void 0,
      epId: A.epId || void 0,
      url: ue.url,
      title: ue.title,
      author: D,
      cover: ue.cover,
      progressSec: Ye,
      durationSec: Math.floor(Mt || He || 0),
      updatedAt: Date.now()
    }));
  }, []), J = V(
    (c = !0) => {
      Le(pe.current, c);
    },
    [Le]
  );
  fe(() => {
    var b;
    const c = ee(t);
    return _e.current.reset(), H.current = c, re.current = 0, ye.current = 0, Me.current = 0, pe.current = {
      streamKey: C,
      ids: Ii(t, e),
      video: e == null ? void 0 : e.video,
      ownerName: (b = e == null ? void 0 : e.owner) == null ? void 0 : b.name,
      durationSec: 0,
      timeSec: c,
      actualDurationSec: 0,
      flushedAtSec: null
    }, _({ key: C, sec: c }), Z(c), ae([]), he(Q), () => {
      Le(pe.current, !0);
    };
  }, [C]);
  const Oe = V((c, b) => {
    H.current = c, b > 0 && (re.current = b);
    const A = pe.current;
    A.timeSec = c, A.flushedAtSec = null, b > 0 && (A.actualDurationSec = b);
    const ue = Date.now();
    ue - Me.current >= 220 && (Me.current = ue, Z(c));
    const D = A.ids;
    D.aid && D.cid && _e.current.report(D.aid, D.cid, c, !1), A.video && ue - ye.current >= 5e3 && c > 2 && (ye.current = ue, dt({
      id: D.epId || D.bvid || String(D.aid),
      bvid: D.bvid || void 0,
      epId: D.epId || void 0,
      url: A.video.url,
      title: A.video.title,
      author: A.ownerName,
      cover: A.video.cover,
      progressSec: Math.floor(c),
      durationSec: Math.floor(b || A.durationSec || 0),
      updatedAt: ue
    }));
  }, []), Ae = V(() => {
    const c = !a;
    return p((b) => ({ ...b, danmakuEnabled: c })), o(c ? "弹幕已开启" : "弹幕已关闭"), c;
  }, [a, p, o]), Pe = V(() => {
    const c = !$;
    return p((b) => ({ ...b, danmakuHalfScreen: c })), o(c ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), c;
  }, [$, p, o]), Re = V(
    async (c, b) => {
      p((A) => ({ ...A, preferredQn: c })), o(`正在切换至 ${b}…`), await he(c, H.current);
    },
    [p, o, he]
  ), $e = V(async () => {
    if (!Y) return;
    const c = !(f != null && f.liked), b = await q.likeVideo(Y, c);
    if (b.needLogin) {
      u();
      return;
    }
    b.ok ? (S((A) => ({
      ...A,
      relation: { ...A.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: c }
    })), o(c ? "已点赞支持 UP 主" : "已取消点赞")) : o(b.error || "点赞失败");
  }, [Y, f == null ? void 0 : f.liked, u, S, o]), Ue = V(async () => {
    if (!Y) return;
    const c = await q.coinVideo(Y, 1);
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
  }, [Y, u, S, o]), s = V(async () => {
    if (!d) return;
    const c = !(f != null && f.favorited), b = await q.favVideo(d, c);
    if (b.needLogin) {
      u();
      return;
    }
    b.ok ? (S((A) => ({
      ...A,
      relation: { ...A.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: c }
    })), o(c ? "已收藏" : "已取消收藏")) : o(b.error || "收藏失败");
  }, [d, f == null ? void 0 : f.favorited, u, S, o]), x = V(async () => {
    if (!Y) return;
    const c = await q.tripleVideo(Y);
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
  }, [Y, u, S, o]), m = V(async () => {
    if (!(T != null && T.mid)) return;
    const c = !(f != null && f.following), b = await q.followUser(T.mid, c);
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
          title: (y == null ? void 0 : y.title) || t.title || "",
          bvid: Y,
          cid: (r == null ? void 0 : r.cid) || I,
          currentQn: r == null ? void 0 : r.currentQn,
          qualities: ((r == null ? void 0 : r.qualities) || []).map((c) => c.label),
          danmakuEnabled: a,
          danmakuHalfScreen: $,
          currentTime: Math.floor(H.current)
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
    t.title,
    Y,
    I,
    a,
    $
  ]);
  const k = Ne(() => {
    if (te.length === 0) return -1;
    if (N) {
      const b = te.findIndex((A) => A.epId === N || A.id === `ep${N}`);
      if (b >= 0) return b;
    }
    if (we > 1) {
      const b = te.findIndex((A) => A.page === we);
      if (b >= 0) return b;
    }
    const c = te.findIndex((b) => I && b.cid === I || Y && b.bvid === Y);
    return c >= 0 ? c : 0;
  }, [te, N, we, I, Y]), K = Ne(() => {
    if (te.length !== 0)
      return te.map((c, b) => ({
        id: c.id,
        title: c.title,
        subtitle: c.badge || c.duration,
        duration: c.durationSec,
        active: b === k,
        onSelect: () => {
          J(!0), g({
            bvid: c.bvid || Y,
            aid: c.aid || d,
            cid: c.cid,
            epId: c.epId,
            seasonId: t.seasonId || (y == null ? void 0 : y.seasonId),
            url: c.url,
            page: c.page,
            title: c.title
          });
        }
      }));
  }, [te, k, J, g, Y, d, t.seasonId, y == null ? void 0 : y.seasonId]), X = Ne(() => {
    if (k < 0 || k + 1 >= te.length) return;
    const c = te[k + 1];
    return {
      title: c.title,
      subtitle: c.badge || "下一集",
      onPlayNext: () => {
        J(!0), g({
          bvid: c.bvid || Y,
          aid: c.aid || d,
          cid: c.cid,
          epId: c.epId,
          seasonId: t.seasonId || (y == null ? void 0 : y.seasonId),
          url: c.url,
          page: c.page,
          title: c.title
        });
      }
    };
  }, [k, te, J, g, Y, d, t.seasonId, y == null ? void 0 : y.seasonId]), ie = Ne(
    () => [
      {
        id: "bili-danmaku",
        label: a ? "关闭弹幕" : "开启弹幕",
        icon: a ? /* @__PURE__ */ i(St, {}) : /* @__PURE__ */ i(oi, {}),
        active: a,
        onSelect: () => {
          Ae();
        }
      },
      {
        id: "bili-danmaku-half",
        label: $ ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ i(ci, {}),
        active: $,
        onSelect: () => {
          Pe();
        }
      },
      {
        id: "bili-like",
        label: f != null && f.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ i(tt, {}),
        active: !!(f != null && f.liked),
        onSelect: () => {
          $e();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ i(it, {}),
        active: !!(f != null && f.liked && ((f == null ? void 0 : f.coinCount) || 0) > 0 && (f != null && f.favorited)),
        onSelect: () => {
          x();
        }
      }
    ],
    [
      a,
      $,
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
          /* @__PURE__ */ i(Ee, { title: "清晰度与音画规格", footer: "高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）", children: ((r == null ? void 0 : r.qualities) || []).map((b) => /* @__PURE__ */ i(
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
            /* @__PURE__ */ i(ct, { title: "开启实时弹幕", checked: a, onToggle: () => Ae() }),
            /* @__PURE__ */ i(
              ct,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: $,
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
            /* @__PURE__ */ i(
              Be,
              {
                title: "一键三连（点赞 + 投币 + 收藏）",
                icon: /* @__PURE__ */ i(it, {}),
                checked: !!(f != null && f.liked && ((f == null ? void 0 : f.coinCount) || 0) > 0 && (f != null && f.favorited)),
                onSelect: () => void x()
              }
            ),
            /* @__PURE__ */ i(
              Be,
              {
                title: f != null && f.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ i(tt, {}),
                checked: !!(f != null && f.liked),
                onSelect: () => void $e()
              }
            ),
            /* @__PURE__ */ i(
              Be,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ i(kt, {}),
                value: f != null && f.coinCount ? `已投 ${f.coinCount} 枚` : void 0,
                onSelect: () => void Ue()
              }
            ),
            /* @__PURE__ */ i(
              Be,
              {
                title: f != null && f.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ i(yt, {}),
                checked: !!(f != null && f.favorited),
                onSelect: () => void s()
              }
            )
          ] }),
          T && T.mid > 0 && /* @__PURE__ */ h(Ee, { title: "UP 主", children: [
            /* @__PURE__ */ i(
              Be,
              {
                title: f != null && f.following ? `已关注 ${T.name}` : `关注 ${T.name}`,
                subtitle: `${be(T.fans)} 粉丝`,
                icon: f != null && f.following ? /* @__PURE__ */ i(at, {}) : /* @__PURE__ */ i(ot, {}),
                checked: !!(f != null && f.following),
                onSelect: () => void m()
              }
            ),
            /* @__PURE__ */ i(
              Be,
              {
                title: `进入 ${T.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  c(), J(!0), v(T.mid, T.name);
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
          render: ({ closeDrawer: c }) => /* @__PURE__ */ i("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ i(Ee, { title: "接下来播放推荐", children: xe.slice(0, 12).map((b) => /* @__PURE__ */ i(
            Be,
            {
              title: b.title,
              subtitle: [b.author, b.view ? `${be(b.view)}播放` : "", b.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                c(), J(!0), g({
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
      $,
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
      J,
      v,
      g
    ]
  ), Ie = j || !(r != null && r.videoUrl);
  if ($t(() => (J(!0), l(), !0), Ie), Ie)
    return /* @__PURE__ */ i("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ h("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ i("div", { className: "t-title3", children: j ? "正在准备硬解播放流…" : R || "播放准备失败" }),
      /* @__PURE__ */ h("p", { className: "t-body bili-secondary", children: [
        (y == null ? void 0 : y.title) || t.title || Y || "哔哩哔哩视频",
        z > 0 ? ` · 将从 ${zt(z)} 续播` : ""
      ] }),
      /* @__PURE__ */ h(ke, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !j && /* @__PURE__ */ i(W, { variant: "solid", autoFocus: !0, onSelect: () => void he(Q), children: "重试解析" }),
        /* @__PURE__ */ i(
          W,
          {
            variant: "glass",
            icon: /* @__PURE__ */ i(qe, {}),
            autoFocus: j,
            onSelect: () => {
              J(!0), l();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const Te = k >= 0 ? te[k] : null, L = (y == null ? void 0 : y.title) || t.title || "", O = !!L, se = Te && te.length > 1 ? `${L || Y || "哔哩哔哩"} · ${Te.title}` : L || Y || "哔哩哔哩";
  (ge.current.streamKey !== C || !ge.current.title || !ge.current.hasRealTitle && O) && (ge.current = {
    streamKey: C,
    title: se,
    hasRealTitle: O
  });
  const Ce = ge.current.title;
  return /* @__PURE__ */ i("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ i(
    Ht,
    {
      src: ut(r.videoUrl),
      audioSrc: r.audioUrl ? ut(r.audioUrl) : void 0,
      headers: r.headers,
      preferNativeMpv: !0,
      title: Ce,
      subtitle: T != null && T.name ? `UP · ${T.name}` : (y == null ? void 0 : y.tname) || "哔哩哔哩",
      description: y == null ? void 0 : y.desc,
      metadataBadges: [
        M,
        r.mode === "dash" ? "DASH 硬解" : "MP4",
        a ? $ ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: ve((y == null ? void 0 : y.backdrop) || (y == null ? void 0 : y.cover)),
      startSeconds: z,
      episodes: K,
      nextEpisode: X,
      onTimeUpdate: Oe,
      onEnded: () => {
        J(!0), X && X.onPlayNext();
      },
      onBack: () => {
        J(!0), l();
      },
      overlaySlot: /* @__PURE__ */ i(
        wi,
        {
          items: P,
          currentTime: G,
          enabled: a,
          halfScreen: $,
          mediaKey: C
        }
      ),
      quickActions: ie,
      extraTabs: de
    }
  ) });
};
function Ct(e) {
  if (!e || e.route !== "ai" && !e.command) return null;
  const t = e.command || {}, l = typeof t.tool == "string" ? t.tool.trim() : "";
  if (!l) return null;
  const g = t.args && typeof t.args == "object" && !Array.isArray(t.args) ? t.args : {};
  return { tool: l, args: g };
}
function We(e) {
  if (e.detailKey) return e.detailKey;
  const t = e.url ? Ke(e.url) : {}, l = e.id ? Ke(e.id) : {}, g = e.bvid ? Ke(e.bvid) : {}, v = e.seasonId || t.seasonId || l.seasonId, u = e.epId || t.epId || l.epId, S = e.bvid || t.bvid || l.bvid || g.bvid;
  return v ? `ss${v}` : u ? `ep${u}` : S || String(e.id || e.url || "");
}
const mt = ({ launch: e }) => {
  var Oe, Ae, Pe, Re, $e, Ue;
  const { exit: t, toast: l } = ze(), g = Pt(), v = Rt({ key: "browse", kind: "browse" }), [u, S] = F({ loggedIn: !1 }), [w, o] = F("home"), [n, p] = F([]), [a, $] = F([]), [Q, C] = F([]), [U, E] = F(!0), [r, j] = F(!1), [R, P] = F(1), [ae, ee] = F(!1), [B, _] = F(!1), [z, G] = F(""), [Z, H] = F(!1), [re, ye] = F({}), Me = le(re);
  Me.current = re;
  const _e = le(null), y = le(null), T = le(null), f = le(0), te = le(w);
  te.current = w;
  const xe = V(async () => {
    const s = await q.userProfile();
    s && typeof s.loggedIn == "boolean" && S(s);
  }, []);
  fe(() => {
    xe();
  }, [xe]);
  const ge = V(async (s, x = 1, m = !1) => {
    const M = ++f.current;
    m || (p([]), $([]), C([]), ee(!1)), E(!0), j(!1);
    try {
      if (s === "home") {
        const k = await q.homeFeed(x);
        if (M !== f.current || te.current !== "home") return;
        if (k.ok) {
          const K = k.shelves && k.shelves.length > 0 ? k.shelves : Array.isArray(k.items) && k.items.length > 0 ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9", items: k.items }] : [];
          p(k.heroItems || []), $(K), C([]);
        }
      } else if (s === "popular") {
        const k = await q.popularFeed(x, 24);
        if (M !== f.current || te.current !== "popular") return;
        if (k.ok) {
          p([]), $([]), P(x), ee(!!k.hasMore);
          const K = k.items || [];
          C((X) => {
            if (!m) return K;
            const ie = new Set(X.map((de) => de.id));
            return [...X, ...K.filter((de) => !ie.has(de.id))];
          });
        }
      } else if (s === "bangumi") {
        const k = await q.bangumiFeed(x);
        if (M !== f.current || te.current !== "bangumi") return;
        if (k.ok) {
          const K = k.shelves && k.shelves.length > 0 ? k.shelves : Array.isArray(k.items) && k.items.length > 0 ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9", items: k.items }] : [];
          p(k.heroItems || []), $(K), C([]);
        }
      } else if (s === "dynamic") {
        const k = await q.dynamicFeed(x);
        if (M !== f.current || te.current !== "dynamic") return;
        p([]), $([]), k.needLogin ? (j(!0), C([])) : C(k.items || []);
      } else if (s === "history") {
        const k = await q.historyFeed();
        if (M !== f.current || te.current !== "history") return;
        p([]), $([]), k.needLogin ? (j(!0), C([])) : C(k.items || []);
      }
    } finally {
      M === f.current && E(!1);
    }
  }, []);
  fe(() => {
    ge(w, 1, !1);
  }, [w, ge]);
  const me = V(
    async (s, x) => {
      ye((M) => {
        var k;
        return {
          ...M,
          [s]: (k = M[s]) != null && k.detail ? M[s] : { detail: null, loading: !0, error: null }
        };
      });
      const m = await q.videoDetail(x);
      return ye((M) => ({
        ...M,
        [s]: {
          detail: m.ok ? m : null,
          loading: !1,
          error: m.ok ? null : m.error || "获取视频详情失败"
        }
      })), m;
    },
    []
  ), oe = V(
    (s) => {
      const x = typeof s == "string" ? s : s.url || s.bvid || s.id, m = Ke(x), M = typeof s == "object" && s.bvid || m.bvid, k = typeof s == "object" && s.epId || m.epId, K = typeof s == "object" && s.seasonId || m.seasonId, X = typeof s == "object" ? s.url : x.startsWith("http") ? x : void 0, ie = We({
        seasonId: K,
        epId: k,
        bvid: M,
        id: typeof s == "object" ? s.id : x,
        url: X
      });
      ie && (v.push({
        key: `detail-${ie}-${Date.now()}`,
        kind: "detail",
        mediaKey: ie,
        bvid: M,
        epId: k,
        seasonId: K,
        url: X,
        page: m.page
      }), me(ie, { bvid: M, epId: k, seasonId: K, id: ie, url: X, page: m.page }));
    },
    [v, me]
  ), Se = V(
    (s) => {
      var Ie;
      const x = s.url || s.bvid || s.id || "", m = Ke(x), M = s.bvid || m.bvid, k = s.epId || m.epId, K = s.seasonId || m.seasonId, X = s.page || m.page || 1, ie = s.startSeconds ?? m.t, de = We({
        detailKey: s.detailKey,
        seasonId: K,
        epId: k,
        bvid: M,
        id: s.id,
        url: s.url
      });
      de && (v.push({
        key: `play-${de}-${X}-${Date.now()}`,
        kind: "play",
        mediaKey: de,
        bvid: M,
        aid: s.aid,
        cid: s.cid,
        epId: k,
        seasonId: K,
        url: s.url,
        page: X,
        startSeconds: ie,
        title: s.title
      }), (Ie = Me.current[de]) != null && Ie.detail || me(de, { bvid: M, epId: k, seasonId: K, id: de, url: s.url, page: X }));
    },
    [v, me]
  ), pe = V(
    (s, x) => {
      s && v.push({
        key: `space-${s}-${Date.now()}`,
        kind: "space",
        mid: s,
        name: x
      });
    },
    [v]
  ), Y = V(
    (s, x) => {
      ye((m) => {
        const M = m[s];
        return M != null && M.detail ? {
          ...m,
          [s]: { ...M, detail: x(M.detail) }
        } : m;
      });
    },
    []
  ), d = V((s, x) => {
    ye((m) => {
      var k, K;
      const M = { ...m };
      for (const [X, ie] of Object.entries(M))
        ((K = (k = ie.detail) == null ? void 0 : k.owner) == null ? void 0 : K.mid) === s && (M[X] = {
          ...ie,
          detail: {
            ...ie.detail,
            owner: { ...ie.detail.owner, following: x },
            relation: {
              ...ie.detail.relation || { liked: !1, coinCount: 0, favorited: !1, following: x },
              following: x
            }
          }
        });
      return M;
    });
  }, []), I = v.current, N = (I.kind === "detail" || I.kind === "play") && ((Oe = re[I.mediaKey]) == null ? void 0 : Oe.detail) || null, we = Ne(() => {
    var s, x;
    return I.kind === "play" ? null : {
      scene: "nas.browse",
      title: I.kind === "detail" ? ((s = N == null ? void 0 : N.video) == null ? void 0 : s.title) || "视频详情" : I.kind === "space" ? I.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: I.kind === "detail" ? (x = N == null ? void 0 : N.owner) == null ? void 0 : x.name : void 0
    };
  }, [I, N]);
  Ft(we);
  const he = Ne(() => {
    if (Q.length > 0) return Q;
    const s = a.flatMap((x) => x.items);
    return [...n, ...s];
  }, [Q, a, n]), Le = le({
    currentRoute: I,
    currentDetail: N,
    visibleFeedItems: he,
    feedLoading: U,
    activeTab: w,
    user: u,
    loginOpen: Z,
    searchOpen: B
  });
  Le.current = {
    currentRoute: I,
    currentDetail: N,
    visibleFeedItems: he,
    feedLoading: U,
    activeTab: w,
    user: u,
    loginOpen: Z,
    searchOpen: B
  };
  const J = V(
    async (s, x = {}) => {
      var M, k, K, X, ie, de, Ie, Te;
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
            episodes: ((K = m.currentDetail.episodes) == null ? void 0 : K.length) || 0
          } : null,
          player: ((X = y.current) == null ? void 0 : X.getSnapshot()) || null
        };
      if (s === "open_up_space")
        return (de = (ie = m.currentDetail) == null ? void 0 : ie.owner) != null && de.mid ? (pe(m.currentDetail.owner.mid, m.currentDetail.owner.name), { ok: !0, mid: m.currentDetail.owner.mid, name: m.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (s === "follow_up") {
        const L = ((Te = (Ie = m.currentDetail) == null ? void 0 : Ie.owner) == null ? void 0 : Te.mid) || (m.currentRoute.kind === "space" ? m.currentRoute.mid : 0);
        if (!L) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const O = x.follow !== !1, se = await q.followUser(L, O);
        return se.needLogin ? (H(!0), { ok: !1, needLogin: !0 }) : (se.ok && d(L, O), se);
      }
      if (s === "switch_tab") {
        const L = String(x.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(L) ? (v.reset({ key: "browse", kind: "browse" }), _(!1), H(!1), o(L), { ok: !0, tabId: L }) : { ok: !1, error: `未知标签: ${L}` };
      }
      if (s === "search_videos") {
        const L = String(x.keyword || "").trim();
        if (!L) return { ok: !1, error: "缺少搜索关键词" };
        G(L), _(!0);
        const O = await q.searchVideos(L, 1, "totalrank");
        return {
          ok: O.ok,
          keyword: L,
          items: (O.items || []).slice(0, 10).map((se, Ce) => ({
            index: Ce,
            bvid: se.bvid || se.id,
            title: se.title,
            author: se.author
          }))
        };
      }
      if (s === "open_video") {
        if (x.id) {
          const se = String(x.id).trim();
          return Se({ id: se, url: se.startsWith("http") ? se : void 0 }), { ok: !0, id: se };
        }
        let L = m.visibleFeedItems;
        if (L.length === 0 && m.feedLoading)
          return T.current = { ...x }, { ok: !0, pending: !0 };
        if (L.length === 0) {
          const se = await q.homeFeed(1);
          if (se.ok) {
            const Ce = (se.shelves || []).flatMap((c) => c.items);
            L = [...se.heroItems || [], ...Ce];
          }
          if (L.length === 0) {
            const Ce = await q.popularFeed(1, 12);
            Ce.ok && Array.isArray(Ce.items) && (L = Ce.items);
          }
        }
        let O;
        if (typeof x.index == "number" && L[x.index])
          O = L[x.index];
        else if (typeof x.title == "string" && x.title.trim()) {
          const se = x.title.trim().toLowerCase();
          O = L.find((Ce) => Ce.title.toLowerCase().includes(se));
        }
        return O ? (Se({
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
        return H(!0), { ok: !0 };
      if (s === "go_back")
        return m.loginOpen ? (H(!1), { ok: !0, action: "closed_login" }) : m.searchOpen ? (_(!1), { ok: !0, action: "closed_search" }) : v.canPop ? (v.pop(), { ok: !0, action: "popped_route" }) : (t(), { ok: !0, action: "exited_app" });
      if (s === "player_control") {
        const L = y.current;
        if (!L) return { ok: !1, error: "当前未处于播放界面" };
        const O = String(x.action || "");
        return O === "toggle_danmaku" ? { ok: !0, danmakuEnabled: L.toggleDanmaku() } : O === "half_danmaku" ? { ok: !0, danmakuHalfScreen: L.toggleHalfScreen() } : O === "set_quality" ? { ok: await L.setQualityByLabel(String(x.value || "1080P")) } : O === "like" ? (await L.like(), { ok: !0 }) : O === "triple_like" ? (await L.triple(), { ok: !0 }) : O === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${O}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${s}` };
    },
    [v, pe, d, Se, t]
  );
  return fe(() => {
    const s = T.current;
    s && (he.length > 0 || !U) && (T.current = null, J("open_video", s));
  }, [he, U, J]), fe(() => {
    var x, m;
    if (!g) {
      _e.current = null;
      return;
    }
    if (!e || e === _e.current || !e.route && !e.command) return;
    _e.current = e;
    const s = Ct(e);
    if (s) {
      J(s.tool, s.args);
      return;
    }
    if (e.route === "play" && e.params) {
      Se({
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
      const M = typeof e.params.epId == "string" ? `ep${e.params.epId.replace(/^ep/i, "")}` : "", k = typeof e.params.seasonId == "string" ? `ss${e.params.seasonId.replace(/^ss/i, "")}` : "", K = String(
        e.params.bvid || M || k || e.params.url || e.params.id || ""
      );
      K && oe(K);
      return;
    }
    if (e.route === "search") {
      const M = String(((x = e.params) == null ? void 0 : x.keyword) || "");
      G(M), _(!0);
      return;
    }
    if (e.route === "login") {
      H(!0);
      return;
    }
    if (e.route === "browse" && (_(!1), H(!1), v.reset({ key: "browse", kind: "browse" }), (m = e.params) != null && m.tabId)) {
      const M = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(M) && o(M);
    }
  }, [g, e, Se, oe, J, v]), Lt({
    route: I.kind === "play" ? "play" : I.kind === "detail" ? "detail" : I.kind === "space" ? "up_space" : "browse",
    activeTab: w,
    loggedIn: u.loggedIn,
    userName: u.name || null,
    searchOpen: B,
    loginOpen: Z,
    detailTitle: ((Ae = N == null ? void 0 : N.video) == null ? void 0 : Ae.title) || null,
    detailBvid: ((Pe = N == null ? void 0 : N.video) == null ? void 0 : Pe.bvid) || null,
    upName: ((Re = N == null ? void 0 : N.owner) == null ? void 0 : Re.name) || (I.kind === "space" ? I.name : null) || null,
    upMid: (($e = N == null ? void 0 : N.owner) == null ? void 0 : $e.mid) || (I.kind === "space" ? I.mid : null) || null,
    player: ((Ue = y.current) == null ? void 0 : Ue.getSnapshot()) || null
  }), Fe("get_feed", () => J("get_feed")), Fe("open_up_space", () => J("open_up_space")), Fe("follow_up", (s) => J("follow_up", s)), Fe("switch_tab", (s) => J("switch_tab", s)), Fe("search_videos", (s) => J("search_videos", s)), Fe("open_video", (s) => J("open_video", s)), Fe("open_login_qr", () => J("open_login_qr")), Fe("go_back", () => J("go_back")), Fe("player_control", (s) => J("player_control", s)), /* @__PURE__ */ h("div", { className: "bili-root", children: [
    /* @__PURE__ */ i(
      Bt,
      {
        stack: v.stack,
        onPop: v.pop,
        renderScreen: (s) => {
          if (s.kind === "browse")
            return /* @__PURE__ */ i(
              mi,
              {
                activeTab: w,
                onTabChange: o,
                user: u,
                heroItems: n,
                shelves: a,
                gridItems: Q,
                loading: U,
                needLogin: r,
                hasMorePopular: ae,
                onRefresh: () => void ge(w, 1, !1),
                onLoadMorePopular: () => void ge("popular", R + 1, !0),
                onOpenSearch: () => _(!0),
                onOpenLogin: () => H(!0),
                onOpenDetail: oe,
                onPlayDirectly: (m) => Se({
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
            const m = re[s.mediaKey] || { detail: null, loading: !0, error: null };
            return /* @__PURE__ */ i(
              gi,
              {
                detailRecord: m,
                onBack: v.pop,
                onPlay: (M, k) => {
                  var K, X, ie, de, Ie, Te, L;
                  Se({
                    detailKey: s.mediaKey,
                    url: (k == null ? void 0 : k.url) || ((K = M.video) == null ? void 0 : K.url),
                    bvid: (k == null ? void 0 : k.bvid) || ((X = M.video) == null ? void 0 : X.bvid),
                    aid: (k == null ? void 0 : k.aid) || ((ie = M.video) == null ? void 0 : ie.aid),
                    cid: (k == null ? void 0 : k.cid) || ((de = M.video) == null ? void 0 : de.cid),
                    epId: (k == null ? void 0 : k.epId) || ((Ie = M.video) == null ? void 0 : Ie.epId),
                    seasonId: (Te = M.video) == null ? void 0 : Te.seasonId,
                    page: k == null ? void 0 : k.page,
                    title: (L = M.video) == null ? void 0 : L.title
                  });
                },
                onOpenRelated: oe,
                onOpenUpSpace: pe,
                onRequireLogin: () => H(!0),
                onPatchDetail: (M) => Y(s.mediaKey, M)
              }
            );
          }
          if (s.kind === "space")
            return /* @__PURE__ */ i(
              yi,
              {
                mid: s.mid,
                name: s.name,
                onBack: v.pop,
                onSelectVideo: oe,
                onFollowSynced: d,
                onRequireLogin: () => H(!0)
              }
            );
          const x = re[s.mediaKey];
          return /* @__PURE__ */ i(
            Ci,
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
                var X;
                const M = m.seasonId || (m.epId ? s.seasonId : void 0), k = !!(M && (m.epId || m.page)), K = We({
                  detailKey: k ? s.mediaKey : void 0,
                  seasonId: M,
                  epId: m.epId,
                  bvid: m.bvid,
                  url: m.url
                });
                v.replace({
                  key: `play-${K}-${m.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: K,
                  bvid: m.bvid,
                  aid: m.aid,
                  cid: m.cid,
                  epId: m.epId,
                  seasonId: M,
                  url: m.url,
                  page: m.page,
                  startSeconds: 0,
                  title: m.title
                }), K && !((X = Me.current[K]) != null && X.detail) && me(K, {
                  bvid: m.bvid,
                  epId: m.epId,
                  seasonId: M,
                  id: K,
                  url: m.url,
                  page: m.page
                });
              },
              onOpenUpSpace: pe,
              onRequireLogin: () => H(!0),
              onPatchDetail: (m) => Y(s.mediaKey, m),
              actionHandleRef: y
            }
          );
        }
      }
    ),
    /* @__PURE__ */ i(
      fi,
      {
        open: B,
        initialKeyword: z,
        onClose: () => _(!1),
        onSelectVideo: (s) => oe(s)
      }
    ),
    /* @__PURE__ */ i(
      hi,
      {
        open: Z,
        user: u,
        onClose: () => H(!1),
        onAuthChanged: (s) => {
          S(s), s.loggedIn && (w === "dynamic" || w === "history") ? ge(w, 1, !1) : s.loggedIn && l(`欢迎回来，${s.name || "B站用户"}`);
        }
      }
    )
  ] });
}, Mi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BilibiliApp: mt,
  default: mt,
  extractAiLaunchCommand: Ct,
  resolveDetailKey: We
}, Symbol.toStringTag, { value: "Module" }));
export {
  _n as BILIBILI_AI_TOOL_NAMES,
  xn as manifest
};
