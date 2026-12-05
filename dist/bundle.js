const $i = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", Fi = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", Li = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: $t,
  FocusGroup: Se,
  FocusScope: Ft,
  useFocusable: Lt,
  useIsFocused: Tt,
  useSystem: ze,
  useIsAppActive: Ti,
  useParallax: Bt,
  useDesignUnit: Rt,
  spring: Vt,
  ease: Ut,
  duration: Ht,
  fade: Et,
  stagger: Kt,
  NativeBridge: gi,
  isNativeHost: Ge,
  CoraSpeech: qt,
  useSystemPrefs: jt,
  updateSystemPrefs: zt,
  triggerScreensaverNow: Ot,
  getActiveProfile: Qt,
  getSystemPrefs: Gt,
  inferWallpaperKindFromUrl: Wt,
  useI18n: Jt,
  t: Zt,
  translate: Yt,
  getActiveLocale: Dt,
  resolveSystemLocale: Xt,
  localizeAppManifest: en,
  localizeProfileName: tn,
  registerAppI18n: nn,
  useAppI18n: sn,
  LOCALE_DESCRIPTORS: rn,
  LANGUAGE_CYCLE_ORDER: an,
  useCommercialEntitlement: on,
  getEntitlementSnapshot: ln,
  validateProLicenseKey: cn,
  generateProLicenseKey: dn,
  hasProFeature: un,
  TRIAL_DAYS: pn,
  PinPadSheet: mn,
  useBack: Bi,
  useRemoteCommand: fn,
  useRemoteProfile: Ri,
  useInputPassthrough: hn,
  useRawKey: bn,
  useAIContext: Vi,
  useAIAction: Le,
  TVScrollView: ri,
  TVButton: G,
  TVTabs: Ze,
  Poster: je,
  Shelf: ii,
  PosterGrid: ai,
  TVCard: ei,
  TVTextField: Ui,
  TVSection: Ee,
  TVListRow: Ve,
  TVToggleRow: mi,
  TVCycleRow: gn,
  Sheet: oi,
  ProgressBar: vn,
  TVNavigationStack: Hi,
  useNavigationStack: Ei,
  createAppStore: Ki,
  useAppStore: qi,
  shallowEqual: yn,
  TVVideoPlayer: kn,
  TVPlayerViewController: ji,
  usePlaybackProgress: Sn,
  createProgressTracker: wn,
  useDrmAuth: In,
  acquireUnderlaySurface: Nn,
  releaseUnderlaySurface: Cn,
  resolveCachedImageUrl: vi,
  resolveProxiedMediaUrl: zi,
  QRCodeSVG: Oi,
  encodeQRMatrix: Mn,
  AudioSession: _n,
  useAudioSession: xn,
  useAudioTime: An,
  AppAIRegistry: Pn
} = Li;
async function te(e, i = {}) {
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
const Ye = Ki("bilibili", {
  danmakuEnabled: !0,
  danmakuHalfScreen: !1,
  preferredQn: 80,
  watchHistory: []
});
function Je(e) {
  if (e.epId) return e.epId;
  const i = e.bvid || (e.aid ? String(e.aid) : "") || e.seasonId || "";
  return e.cid && e.cid > 0 ? i ? `${i}:${e.cid}` : String(e.cid) : e.page && e.page > 1 && i ? `${i}:p${e.page}` : i;
}
function fi(e) {
  Ye.set((i) => {
    const h = (Array.isArray(i.watchHistory) ? i.watchHistory : []).filter((v) => v.id !== e.id);
    return {
      ...i,
      watchHistory: [e, ...h].slice(0, 48)
    };
  });
}
function Qi(e) {
  const i = Ye.get().watchHistory || [];
  let d;
  if (typeof e == "string")
    d = i.find((h) => h.id === e || h.epId === e) || i.find((h) => h.bvid === e && (!h.page || h.page <= 1)) || i.find((h) => h.bvid === e);
  else {
    const { bvid: h, aid: v, cid: p, epId: S, seasonId: w, page: r } = e;
    if (S)
      d = i.find((n) => n.id === S || n.epId === S);
    else if (p && p > 0) {
      const n = Je({ bvid: h, aid: v, cid: p });
      d = i.find((l) => l.id === n || l.cid === p);
    } else if (r && r > 1) {
      const n = Je({ bvid: h, aid: v, page: r });
      d = i.find((l) => l.id === n || h && l.bvid === h && l.page === r);
    } else {
      const n = h || (v ? String(v) : "") || w || "";
      n && (d = i.find((l) => l.id === n) || i.find((l) => l.bvid === n && (!l.page || l.page <= 1)) || i.find((l) => l.bvid === n));
    }
  }
  return !d || d.progressSec <= 5 || d.durationSec > 0 && d.progressSec >= d.durationSec - 12 ? 0 : Math.floor(d.progressSec);
}
function Ke(e) {
  const i = String(e || "").trim();
  if (!i) return {};
  let d, h;
  try {
    if (i.includes("?")) {
      const S = new URL(i.startsWith("http") ? i : `https://www.bilibili.com${i.startsWith("/") ? "" : "/"}${i}`), w = Number(S.searchParams.get("p") || 0);
      w > 1 && (d = w);
      const r = Number(S.searchParams.get("t") || 0);
      r > 0 && (h = Math.floor(r));
    }
  } catch {
  }
  const v = i.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || i.match(/^(ep|ss)(\d+)$/i);
  if (v)
    return v[1].toLowerCase() === "ep" ? { epId: v[2], t: h } : { seasonId: v[2], t: h };
  const p = i.match(/(BV[0-9A-Za-z]+)/i);
  return p ? { bvid: p[1], page: d, t: h } : {};
}
function ye(e) {
  return e ? vi(e) : "";
}
function hi(e) {
  return e ? Ge() ? e : zi(e) : "";
}
function be(e) {
  const i = Number(e || 0);
  return !Number.isFinite(i) || i <= 0 ? "0" : i >= 1e8 ? `${(i / 1e8).toFixed(1)}亿` : i >= 1e4 ? `${(i / 1e4).toFixed(1)}万` : String(Math.floor(i));
}
function Gi(e) {
  const i = Number(e || 0);
  if (!i) return "";
  const d = new Date(i * 1e3);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function Wi(e) {
  const i = Math.max(0, Math.floor(Number(e || 0))), d = Math.floor(i / 3600), h = Math.floor(i % 3600 / 60), v = i % 60, p = (S) => String(S).padStart(2, "0");
  return d > 0 ? `${d}:${p(h)}:${p(v)}` : `${p(h)}:${p(v)}`;
}
function Ji(e = te, i = 1e4) {
  let d = 0, h = "", v = -1;
  return {
    async report(p, S, w, r = !1) {
      if (!p || !S) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(w) || 0)), l = `${p}:${S}`, a = Date.now();
      if (!r) {
        if (l === h && Math.abs(n - v) < 3) return { skipped: !0 };
        if (l === h && a - d < i) return { skipped: !0 };
      }
      return h = l, v = n, d = a, e("reportProgress", { aid: p, cid: S, progressSec: n });
    },
    reset() {
      d = 0, h = "", v = -1;
    }
  };
}
function li(e) {
  if (!(e != null && e.video)) return [];
  if (Array.isArray(e.episodes) && e.episodes.length > 0)
    return e.episodes;
  const i = e.video, d = i.parts;
  return !Array.isArray(d) || d.length === 0 ? [] : d.map((h, v) => {
    const p = h.page ?? v + 1;
    return {
      id: `p${p}-${h.cid ?? v}`,
      bvid: i.bvid,
      aid: i.aid,
      cid: h.cid,
      page: p,
      title: h.title || `P${p}`,
      duration: h.duration,
      durationSec: h.durationSec,
      url: i.bvid ? `https://www.bilibili.com/video/${i.bvid}?p=${p}` : i.url
    };
  });
}
const q = {
  userProfile: () => te("userProfile"),
  qrGenerate: () => te("qrGenerate"),
  qrPoll: (e) => te("qrPoll", { qrcodeKey: e }),
  logout: () => te("logout"),
  homeFeed: (e = 1) => te("homeFeed", { page: e }),
  popularFeed: (e = 1, i = 24) => te("popularFeed", { page: e, pageSize: i }),
  bangumiFeed: (e = 1) => te("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => te("dynamicFeed", { page: e }),
  historyFeed: () => te("historyFeed", {}),
  searchVideos: (e, i = 1, d = "totalrank") => te("searchVideos", { keyword: e, page: i, order: d }),
  videoDetail: (e) => te("videoDetail", e),
  videoComments: (e) => te("videoComments", e),
  commentReplies: (e) => te("commentReplies", e),
  playUrl: (e) => te("playUrl", e),
  danmaku: (e) => te("danmaku", e),
  reportProgress: (e) => te("reportProgress", e),
  likeVideo: (e, i) => te("likeVideo", { bvid: e, like: i }),
  coinVideo: (e, i = 1) => te("coinVideo", { bvid: e, multiply: i }),
  favVideo: (e, i) => te("favVideo", { aid: e, fav: i }),
  tripleVideo: (e) => te(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, i) => te("followUser", { mid: e, follow: i }),
  upSpace: (e) => te("upSpace", e)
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
      { src: $i, depth: 0 },
      { src: Fi, depth: 1 }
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
  topShelf: () => Promise.resolve().then(() => it).then((e) => e.provider),
  entry: () => Promise.resolve().then(() => Pt),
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
}, yi = "coraos.bili.topshelf.v1";
function Zi(e) {
  if (!e) return "";
  const i = e.trim();
  return i.startsWith("//") ? `https:${i}` : i.startsWith("http://") ? i.replace("http://", "https://") : i;
}
function Yi(e) {
  const i = Number(e || 0);
  return !Number.isFinite(i) || i <= 0 ? "" : i >= 1e8 ? `${(i / 1e8).toFixed(1)}亿播放` : i >= 1e4 ? `${(i / 1e4).toFixed(1)}万播放` : `${i}播放`;
}
function Di() {
  try {
    const e = localStorage.getItem(yi);
    if (!e) return [];
    const i = JSON.parse(e);
    if (Array.isArray(i.items) && i.items.length > 0 && Date.now() - (i.ts || 0) < 900 * 1e3)
      return i.items;
  } catch {
  }
  return [];
}
function Xi(e) {
  try {
    localStorage.setItem(yi, JSON.stringify({ ts: Date.now(), items: e }));
  } catch {
  }
}
const et = {
  async load() {
    var i;
    const e = Di();
    if (e.length > 0)
      return { style: "carousel", items: e };
    try {
      const d = await gi.proxyFetch({
        url: "https://api.bilibili.com/x/web-interface/popular?ps=8&pn=1",
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://www.bilibili.com/"
        }
      });
      if (!d.ok || !d.body) return null;
      const h = JSON.parse(d.body);
      if (h.code !== 0 || !Array.isArray((i = h.data) == null ? void 0 : i.list)) return null;
      const v = h.data.list.filter((p) => p.bvid && p.title && p.pic).slice(0, 5).map((p) => {
        var n, l, a;
        const S = Zi(p.pic).replace(/@.*$/, ""), w = vi(S), r = `https://www.bilibili.com/video/${p.bvid}`;
        return {
          id: p.bvid,
          title: p.title,
          meta: [
            (n = p.owner) != null && n.name ? `UP · ${p.owner.name}` : "",
            Yi((l = p.stat) == null ? void 0 : l.view),
            ((a = p.rcmd_reason) == null ? void 0 : a.content) || ""
          ].filter(Boolean),
          overview: p.desc || "哔哩哔哩全站热门精选",
          image: w,
          actionLabel: "立即观看",
          action: { appId: "bilibili", route: "play", params: { bvid: p.bvid, url: r, title: p.title } }
        };
      });
      return v.length === 0 ? null : (Xi(v), { style: "carousel", items: v });
    } catch {
      return null;
    }
  }
}, it = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: et
}, Symbol.toStringTag, { value: "Module" })), tt = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: He, jsx: t, jsxs: b } = tt, nt = globalThis.__CORA_RUNTIME__.React, {
  Children: Ln,
  Component: Tn,
  Fragment: Bn,
  PureComponent: Rn,
  StrictMode: Vn,
  Suspense: Un,
  cloneElement: Hn,
  createContext: En,
  createElement: ti,
  createRef: Kn,
  forwardRef: ki,
  isValidElement: qn,
  lazy: jn,
  memo: zn,
  startTransition: On,
  useCallback: U,
  useContext: Qn,
  useDebugValue: Gn,
  useDeferredValue: Wn,
  useEffect: fe,
  useId: Jn,
  useImperativeHandle: Zn,
  useInsertionEffect: Yn,
  useLayoutEffect: Dn,
  useMemo: Ie,
  useReducer: Xn,
  useRef: ne,
  useState: $,
  useSyncExternalStore: es,
  useTransition: is,
  version: ts
} = nt;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const st = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Si = (...e) => e.filter((i, d, h) => !!i && i.trim() !== "" && h.indexOf(i) === d).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var rt = {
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
const at = ki(
  ({
    color: e = "currentColor",
    size: i = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: h,
    className: v = "",
    children: p,
    iconNode: S,
    ...w
  }, r) => ti(
    "svg",
    {
      ref: r,
      ...rt,
      width: i,
      height: i,
      stroke: e,
      strokeWidth: h ? Number(d) * 24 / Number(i) : d,
      className: Si("lucide", v),
      ...w
    },
    [
      ...S.map(([n, l]) => ti(n, l)),
      ...Array.isArray(p) ? p : [p]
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
  const d = ki(
    ({ className: h, ...v }, p) => ti(at, {
      ref: p,
      iconNode: i,
      className: Si(`lucide-${st(e)}`, h),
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
const wi = le("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ii = le("Coins", [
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
const ot = le("Eye", [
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
const lt = le("Flame", [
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
const ct = le("Info", [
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
const dt = le("LogOut", [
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
const ut = le("MessageSquareOff", [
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
const Ni = le("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ci = le("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mi = le("RefreshCw", [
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
const _i = le("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pt = le("ShieldCheck", [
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
const mt = le("SquareSplitVertical", [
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
const ni = le("ThumbsUp", [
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
const ci = le("UserCheck", [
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
const di = le("UserPlus", [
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
const ft = le("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const si = le("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), ht = [
  { id: "home", label: "精选推荐" },
  { id: "popular", label: "热门" },
  { id: "bangumi", label: "番剧影视" },
  { id: "dynamic", label: "关注动态" },
  { id: "history", label: "观看历史" }
], bt = ({
  activeTab: e,
  onTabChange: i,
  user: d,
  heroItems: h,
  shelves: v,
  gridItems: p,
  loading: S,
  needLogin: w,
  hasMorePopular: r,
  onRefresh: n,
  onLoadMorePopular: l,
  onOpenSearch: a,
  onOpenLogin: F,
  onOpenDetail: Q,
  onPlayDirectly: M
}) => {
  var C;
  const [H, E] = $(0), [c, W] = $("");
  fe(() => {
    E(0), W("");
  }, [e]);
  const T = h.length > 0 ? h : [], K = T[H % Math.max(1, T.length)] || null, D = Ie(() => {
    var j;
    const A = c || (K == null ? void 0 : K.backdrop) || (K == null ? void 0 : K.cover) || ((j = p[0]) == null ? void 0 : j.backdrop) || "";
    return ye(A);
  }, [c, K, p]), se = (e === "home" || e === "bangumi") && K !== null;
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-browse-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      D && /* @__PURE__ */ t("img", { className: "bili-backdrop-img", src: D, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim" }),
      /* @__PURE__ */ t("div", { className: "bili-pink-glow" })
    ] }),
    /* @__PURE__ */ b("header", { className: "bili-header", children: [
      /* @__PURE__ */ b("div", { className: "bili-brand", children: [
        /* @__PURE__ */ t("span", { className: "bili-brand-badge", children: "B" }),
        /* @__PURE__ */ t("span", { className: "t-callout bili-brand-name", children: "哔哩哔哩" })
      ] }),
      /* @__PURE__ */ t("div", { className: "bili-nav-pill glass-thin", children: /* @__PURE__ */ t(Ze, { id: "bili-main-tabs", items: ht, value: e, onChange: i, variant: "pill" }) }),
      /* @__PURE__ */ b(Se, { id: "bili-header-tools", className: "bili-header-tools", children: [
        /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(Mi, {}), aiLabel: "刷新频道", onSelect: n }),
        /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(_i, {}), aiLabel: "搜索视频", onSelect: a, children: "搜索" }),
        /* @__PURE__ */ t(
          G,
          {
            variant: d.loggedIn ? "glass" : "solid",
            icon: d.loggedIn && d.avatar ? /* @__PURE__ */ t("img", { className: "bili-mini-avatar", src: ye(d.avatar), alt: "" }) : /* @__PURE__ */ t(ft, {}),
            aiLabel: d.loggedIn ? d.name || "账号" : "扫码登录",
            onSelect: F,
            children: d.loggedIn ? d.name || "已登录" : "登录"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ b(ri, { className: "bili-browse-scroll", maskTop: !0, children: [
      se && K && /* @__PURE__ */ t("section", { className: "bili-hero-stage", children: /* @__PURE__ */ b("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ b("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ t("span", { className: "bili-pill is-pink", children: K.eyebrow || "哔哩哔哩精选" }),
          (C = K.badges) == null ? void 0 : C.map((A) => /* @__PURE__ */ t("span", { className: "bili-pill", children: A }, A))
        ] }),
        /* @__PURE__ */ t("h1", { className: "t-title2 bili-hero-title", children: K.title }),
        /* @__PURE__ */ t("p", { className: "t-body bili-hero-desc", children: [K.author ? `UP · ${K.author}` : "", K.stat, K.duration, K.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ b(Se, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ t(G, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(Ci, {}), autoFocus: !0, onSelect: () => M(K), children: "立即播放" }),
          /* @__PURE__ */ t(G, { variant: "glass", size: "lg", icon: /* @__PURE__ */ t(ct, {}), onSelect: () => Q(K), children: "视频详情" }),
          T.length > 1 && /* @__PURE__ */ b(
            G,
            {
              variant: "glass",
              size: "md",
              onSelect: () => E((A) => (A + 1) % T.length),
              children: [
                "下一条 (",
                H % T.length + 1,
                "/",
                T.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ t("div", { className: `bili-content-body ${se ? "has-hero" : "no-hero"}`, children: S && v.length === 0 && p.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : w ? /* @__PURE__ */ b("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ t("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ t("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ t(Se, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "solid", size: "lg", autoFocus: !0, onSelect: F, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ t("div", { className: "bili-shelves-stack", children: v.map((A, j) => /* @__PURE__ */ t(ii, { id: `bili-shelf-${e}-${A.id}`, title: A.title, children: A.items.map((z, J) => /* @__PURE__ */ t(
        je,
        {
          aspect: A.cardAspect === "2:3" || z.cardAspect === "2:3" ? "poster" : "landscape",
          image: ye(z.cover),
          title: z.title,
          subtitle: [z.subtitle, z.stat].filter(Boolean).join(" · "),
          badge: z.topBadge || z.duration,
          autoFocus: !se && j === 0 && J === 0,
          onFocus: () => W(z.backdrop || z.cover),
          onSelect: () => Q(z)
        },
        z.id || `${A.id}-${J}`
      )) }, A.id)) }) : p.length > 0 ? /* @__PURE__ */ b(He, { children: [
        /* @__PURE__ */ t("div", { className: "bili-grid-head", children: /* @__PURE__ */ t("h2", { className: "t-headline", children: e === "popular" ? "全站热门综合" : e === "dynamic" ? "关注动态更新" : "继续观看 · 历史记录" }) }),
        /* @__PURE__ */ t(ai, { id: `bili-grid-${e}`, columns: 4, children: p.map((A, j) => /* @__PURE__ */ t(
          je,
          {
            aspect: "landscape",
            image: ye(A.cover),
            title: A.title,
            subtitle: [A.author, A.stat].filter(Boolean).join(" · "),
            badge: A.topBadge || A.duration,
            progress: A.progressSec && A.durationSec ? Math.min(1, A.progressSec / Math.max(1, A.durationSec)) : void 0,
            autoFocus: j === 0,
            onFocus: () => W(A.backdrop || A.cover),
            onSelect: () => Q(A)
          },
          A.id || `grid-${j}`
        )) }),
        e === "popular" && r && /* @__PURE__ */ t(Se, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", onSelect: l, children: S ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, gt = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], vt = ({ open: e, initialKeyword: i = "", onClose: d, onSelectVideo: h }) => {
  const [v, p] = $(i), [S, w] = $("totalrank"), [r, n] = $([]), [l, a] = $(!1), [F, Q] = $(""), [M, H] = $(1), [E, c] = $(!1), W = ne(""), T = ne(0), K = ne(S);
  K.current = S;
  const D = U(
    async (C, A, j = 1, z = !1) => {
      const J = C.trim();
      if (!J) return;
      const V = ++T.current;
      a(!0);
      try {
        const ae = await q.searchVideos(J, j, A);
        if (V !== T.current) return;
        const ce = ae.items || [];
        Q(J), H(j), c(j < Number(ae.numPages || 1) && ce.length > 0), n((Ne) => {
          if (!z) return ce;
          const Ce = new Set(Ne.map((y) => y.id));
          return [...Ne, ...ce.filter((y) => !Ce.has(y.id))];
        });
      } finally {
        V === T.current && a(!1);
      }
    },
    []
  );
  return fe(() => {
    if (!e) {
      W.current = "", T.current += 1, a(!1);
      return;
    }
    const C = i.trim();
    C && C !== W.current && (W.current = C, p(C), D(C, K.current, 1, !1));
  }, [e, i, D]), /* @__PURE__ */ b(
    oi,
    {
      id: "bili-search",
      open: e,
      onClose: d,
      title: "搜索哔哩哔哩",
      subtitle: "选中输入框后可用手机遥控器直接输入，或使用外接键盘搜索",
      size: "tall",
      children: [
        /* @__PURE__ */ b("div", { className: "bili-search-bar-row", children: [
          /* @__PURE__ */ t(
            Ui,
            {
              id: "bili-search-input",
              value: v,
              onChange: p,
              onSubmit: (C) => void D(C, S, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ t(_i, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ t(G, { variant: "solid", onSelect: () => void D(v, S, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ t("div", { className: "bili-search-orders", children: /* @__PURE__ */ t(Ze, { id: "bili-search-order", items: gt, value: S, onChange: (C) => {
          w(C), v.trim() && D(v, C, 1, !1);
        }, variant: "pill" }) }),
        l && r.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : r.length > 0 ? /* @__PURE__ */ b(He, { children: [
          /* @__PURE__ */ t(ai, { id: "bili-search-grid", columns: 4, children: r.map((C) => /* @__PURE__ */ t(
            je,
            {
              aspect: "landscape",
              image: ye(C.cover),
              title: C.title,
              subtitle: [C.author, C.stat, C.duration].filter(Boolean).join(" · "),
              badge: C.duration || C.topBadge,
              onSelect: () => {
                d(), h(C);
              }
            },
            C.id
          )) }),
          E && /* @__PURE__ */ t(Se, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", onSelect: () => void D(F, S, M + 1, !0), children: l ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : F ? /* @__PURE__ */ b("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          F,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, yt = ({ open: e, user: i, onClose: d, onAuthChanged: h }) => {
  const { toast: v } = ze(), [p, S] = $(""), [w, r] = $(""), [n, l] = $("请使用哔哩哔哩手机客户端扫描二维码"), [a, F] = $(!1), Q = ne(null), M = U(() => {
    Q.current !== null && (clearInterval(Q.current), Q.current = null);
  }, []), H = U(async () => {
    M(), F(!0), l("正在生成登录二维码…");
    try {
      const c = await q.qrGenerate();
      if (!c.ok || !c.url || !c.qrcodeKey) {
        l(c.error || "生成二维码失败，请重试"), S(""), r("");
        return;
      }
      S(c.url), r(c.qrcodeKey), l("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      F(!1);
    }
  }, [M]);
  fe(() => {
    if (!e) {
      M();
      return;
    }
    return i.loggedIn || H(), M;
  }, [e, i.loggedIn, H, M]), fe(() => {
    if (!(!e || i.loggedIn || !w))
      return M(), Q.current = setInterval(async () => {
        const c = await q.qrPoll(w);
        if (!(!c.ok && c.code === -1))
          if (c.code === 0) {
            M();
            const W = c.profile || await q.userProfile();
            h(W.loggedIn ? W : { loggedIn: !0, name: "B站用户" }), v("哔哩哔哩账号登录成功"), d();
          } else c.code === 86090 ? l("已扫码，请在手机上点击确认登录") : c.code === 86038 && (l("二维码已过期，请点击刷新二维码"), M());
      }, 2e3), M;
  }, [e, i.loggedIn, w, M, h, d, v]);
  const E = U(async () => {
    await q.logout(), h({ loggedIn: !1 }), v("已退出哔哩哔哩登录");
  }, [h, v]);
  return /* @__PURE__ */ t(
    oi,
    {
      id: "bili-login",
      open: e,
      onClose: d,
      title: i.loggedIn ? "哔哩哔哩账号" : "扫码登录哔哩哔哩",
      subtitle: i.loggedIn ? "已同步登录态与高画质权限" : "解锁 4K / HDR / 杜比视界、关注动态与一键三连",
      size: "auto",
      children: i.loggedIn ? /* @__PURE__ */ b("div", { className: "bili-login-logged", children: [
        /* @__PURE__ */ b("div", { className: "bili-login-profile", children: [
          i.avatar ? /* @__PURE__ */ t("img", { className: "bili-login-avatar", src: ye(i.avatar), alt: i.name || "用户" }) : /* @__PURE__ */ t("div", { className: "bili-login-avatar is-placeholder" }),
          /* @__PURE__ */ b("div", { className: "bili-login-meta", children: [
            /* @__PURE__ */ t("div", { className: "t-title3", children: i.name || "哔哩哔哩用户" }),
            /* @__PURE__ */ b("div", { className: "bili-login-badges", children: [
              i.vipLabel && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: i.vipLabel }),
              /* @__PURE__ */ b("span", { className: "bili-pill t-footnote", children: [
                /* @__PURE__ */ t(pt, { className: "bili-inline-icon" }),
                " UID ",
                i.mid || "已验证"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ b(Se, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(dt, {}), onSelect: () => void E(), children: "退出当前账号" }),
          /* @__PURE__ */ t(G, { variant: "solid", autoFocus: !0, onSelect: d, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ b("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ t("div", { className: "bili-qr-box", children: p ? /* @__PURE__ */ t(Oi, { value: p, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ t("div", { className: "bili-qr-placeholder t-caption", children: a ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ b("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ t("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ t("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ b(Se, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ t(G, { variant: "solid", icon: /* @__PURE__ */ t(Mi, {}), autoFocus: !0, onSelect: () => void H(), children: "刷新二维码" }),
            /* @__PURE__ */ t(G, { variant: "glass", onSelect: d, children: "稍后再说" })
          ] })
        ] })
      ] })
    }
  );
}, kt = [
  { id: "3", label: "热门评论" },
  { id: "2", label: "最新评论" }
], St = ({
  detailRecord: e,
  onBack: i,
  onPlay: d,
  onOpenRelated: h,
  onOpenUpSpace: v,
  onRequireLogin: p,
  onPatchDetail: S
}) => {
  var we, pe, Te;
  const { toast: w } = ze(), r = e.detail, n = r == null ? void 0 : r.video, l = r == null ? void 0 : r.owner, a = r == null ? void 0 : r.relation, [F, Q] = $("3"), [M, H] = $(!1), [E, c] = $(null), [W, T] = $([]), [K, D] = $(1), [se, C] = $(!1), [A, j] = $(!1);
  fe(() => {
    var u;
    (u = r == null ? void 0 : r.commentCursor) != null && u.mode && Q(r.commentCursor.mode === 2 ? "2" : "3");
  }, [(we = r == null ? void 0 : r.video) == null ? void 0 : we.bvid, (pe = r == null ? void 0 : r.commentCursor) == null ? void 0 : pe.mode]);
  const z = U(async () => {
    if (!(n != null && n.bvid)) return;
    const u = !(a != null && a.liked), k = await q.likeVideo(n.bvid, u);
    if (k.needLogin) {
      p();
      return;
    }
    k.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: u }
    })), w(u ? "已点赞支持 UP 主" : "已取消点赞")) : w(k.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, a == null ? void 0 : a.liked, p, S, w]), J = U(async () => {
    if (!(n != null && n.bvid)) return;
    const u = await q.coinVideo(n.bvid, 1);
    if (u.needLogin) {
      p();
      return;
    }
    u.ok ? (S((k) => {
      var I;
      return {
        ...k,
        relation: {
          ...k.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((I = k.relation) == null ? void 0 : I.coinCount) || 0) + 1)
        }
      };
    }), w("投币成功 +1")) : w(u.error || "投币失败");
  }, [n == null ? void 0 : n.bvid, p, S, w]), V = U(async () => {
    if (!(n != null && n.aid)) return;
    const u = !(a != null && a.favorited), k = await q.favVideo(n.aid, u);
    if (k.needLogin) {
      p();
      return;
    }
    k.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: u }
    })), w(u ? "已加入默认收藏夹" : "已取消收藏")) : w(k.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, a == null ? void 0 : a.favorited, p, S, w]), ae = U(async () => {
    if (!(n != null && n.bvid)) return;
    const u = await q.tripleVideo(n.bvid);
    if (u.needLogin) {
      p();
      return;
    }
    u.ok ? (S((k) => {
      var I;
      return {
        ...k,
        relation: {
          ...k.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((I = k.relation) == null ? void 0 : I.coinCount) || 0),
          favorited: !0
        }
      };
    }), w("⚡ 一键三连成功！")) : w(u.error || "一键三连失败");
  }, [n == null ? void 0 : n.bvid, p, S, w]), ce = U(async () => {
    if (!(l != null && l.mid)) return;
    const u = !(a != null && a.following), k = await q.followUser(l.mid, u);
    if (k.needLogin) {
      p();
      return;
    }
    k.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: u },
      owner: I.owner ? { ...I.owner, following: u } : I.owner
    })), w(u ? `已关注 ${l.name}` : `已取消关注 ${l.name}`)) : w(k.error || "操作失败");
  }, [l == null ? void 0 : l.mid, l == null ? void 0 : l.name, a == null ? void 0 : a.following, p, S, w]), Ne = U(
    async (u) => {
      if (!(n != null && n.aid)) return;
      const k = u === "2" ? 2 : 3;
      Q(u), H(!0);
      try {
        const I = await q.videoComments({ oid: n.aid, mode: k, page: 1 });
        I.ok && S((ve) => ({
          ...ve,
          comments: I.comments,
          totalComments: I.totalCount,
          commentCursor: {
            hasMore: I.hasMore,
            nextOffset: I.nextOffset,
            nextPage: I.nextPage,
            sessionId: I.sessionId,
            mode: k
          }
        }));
      } finally {
        H(!1);
      }
    },
    [n == null ? void 0 : n.aid, S]
  ), Ce = U(async () => {
    var u;
    if (!(!(n != null && n.aid) || !((u = r == null ? void 0 : r.commentCursor) != null && u.hasMore) || M)) {
      H(!0);
      try {
        const k = r.commentCursor, I = await q.videoComments({
          oid: n.aid,
          mode: k.mode,
          page: k.nextPage,
          nextOffset: k.nextOffset,
          sessionId: k.sessionId
        });
        I.ok && S((ve) => {
          const he = ve.comments || [], Ae = new Set(he.map((re) => re.id));
          return {
            ...ve,
            comments: [...he, ...I.comments.filter((re) => !Ae.has(re.id))],
            totalComments: I.totalCount || ve.totalComments,
            commentCursor: {
              hasMore: I.hasMore,
              nextOffset: I.nextOffset,
              nextPage: I.nextPage,
              sessionId: I.sessionId,
              mode: k.mode
            }
          };
        });
      } finally {
        H(!1);
      }
    }
  }, [n == null ? void 0 : n.aid, r == null ? void 0 : r.commentCursor, M, S]), y = U(
    async (u) => {
      var k;
      if (c(u), T(u.subReplies || []), D(1), C(u.subCount > (((k = u.subReplies) == null ? void 0 : k.length) || 0)), !(!(n != null && n.aid) || !u.id)) {
        j(!0);
        try {
          const I = await q.commentReplies({ oid: n.aid, rpid: u.id, page: 1 });
          I.ok && (T(I.replies), C(I.hasMore));
        } finally {
          j(!1);
        }
      }
    },
    [n == null ? void 0 : n.aid]
  ), B = U(async () => {
    if (!(n != null && n.aid) || !(E != null && E.id) || !se || A) return;
    const u = K + 1;
    j(!0);
    try {
      const k = await q.commentReplies({ oid: n.aid, rpid: E.id, page: u });
      k.ok && (D(u), C(k.hasMore), T((I) => {
        const ve = new Set(I.map((he) => he.id));
        return [...I, ...k.replies.filter((he) => !ve.has(he.id))];
      }));
    } finally {
      j(!1);
    }
  }, [n == null ? void 0 : n.aid, E == null ? void 0 : E.id, se, A, K]);
  if (e.loading && !n)
    return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!r || !r.ok || !n)
    return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-empty-state t-callout", children: e.error || (r == null ? void 0 : r.error) || "获取视频详情失败" })
    ] });
  const f = ye(n.backdrop || n.cover), Y = li(r), xe = Array.isArray(r.related) ? r.related : [], ge = Array.isArray(r.comments) ? r.comments : [], ue = n.stat, oe = Array.isArray(n.tags) ? n.tags : [];
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      f && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: f, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ b(ri, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ b("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), onSelect: i, children: "返回" }),
        /* @__PURE__ */ b("div", { className: "bili-detail-pills", children: [
          n.tname && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: n.tname }),
          n.rating && /* @__PURE__ */ t("span", { className: "bili-pill is-gold t-footnote", children: n.rating }),
          n.onlineTotal && /* @__PURE__ */ b("span", { className: "bili-pill t-footnote", children: [
            /* @__PURE__ */ t(ot, { className: "bili-inline-icon" }),
            " ",
            n.onlineTotal,
            " 人正在看"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t("section", { className: "bili-detail-hero", children: /* @__PURE__ */ b("div", { className: "bili-detail-info", children: [
        /* @__PURE__ */ t("h1", { className: "t-title2 bili-detail-title", children: n.title }),
        /* @__PURE__ */ b("div", { className: "bili-stat-strip t-caption", children: [
          ue && /* @__PURE__ */ b(He, { children: [
            /* @__PURE__ */ b("span", { children: [
              be(ue.view ?? 0),
              " 播放"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              be(ue.danmaku ?? 0),
              " 弹幕"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              be(ue.like ?? 0),
              " 点赞"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              be(ue.coin ?? 0),
              " 投币"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              be(ue.favorite ?? 0),
              " 收藏"
            ] })
          ] }),
          n.duration && /* @__PURE__ */ b("span", { children: [
            "时长 ",
            n.duration
          ] }),
          (n.pubdate ?? 0) > 0 && /* @__PURE__ */ t("span", { children: Gi(n.pubdate) })
        ] }),
        n.desc && /* @__PURE__ */ t("p", { className: "t-body bili-detail-desc", children: n.desc }),
        oe.length > 0 && /* @__PURE__ */ t("div", { className: "bili-tag-row", children: oe.map((u) => /* @__PURE__ */ b("span", { className: "bili-tag-chip t-footnote", children: [
          "#",
          u
        ] }, u)) }),
        l && /* @__PURE__ */ b("div", { className: "bili-up-row", children: [
          /* @__PURE__ */ t(
            ei,
            {
              variant: "glass",
              padding: "sm",
              className: "bili-up-card",
              aiLabel: `进入 ${l.name} 的主页`,
              onSelect: () => l.mid > 0 && v(l.mid, l.name),
              children: /* @__PURE__ */ b("div", { className: "bili-up-card-inner", children: [
                l.avatar ? /* @__PURE__ */ t("img", { className: "bili-up-avatar", src: ye(l.avatar), alt: l.name }) : /* @__PURE__ */ t("div", { className: "bili-up-avatar is-placeholder" }),
                /* @__PURE__ */ b("div", { className: "bili-up-text", children: [
                  /* @__PURE__ */ b("div", { className: "t-callout bili-up-name", children: [
                    l.name,
                    l.level ? /* @__PURE__ */ b("span", { className: "bili-lv-badge t-footnote", children: [
                      "LV",
                      l.level
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ t("div", { className: "t-footnote bili-secondary", children: [
                    l.fans ? `${be(l.fans)} 粉丝` : "",
                    l.archiveCount ? `${l.archiveCount} 投稿` : "",
                    l.officialTitle || ""
                  ].filter(Boolean).join(" · ") })
                ] })
              ] })
            }
          ),
          l.mid > 0 && /* @__PURE__ */ t(
            G,
            {
              variant: a != null && a.following ? "glass" : "solid",
              icon: a != null && a.following ? /* @__PURE__ */ t(ci, {}) : /* @__PURE__ */ t(di, {}),
              onSelect: () => void ce(),
              children: a != null && a.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ b(Se, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ t(G, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(Ci, {}), autoFocus: !0, onSelect: () => d(r), children: "立即播放" }),
          r.kind === "ugc" && /* @__PURE__ */ b(He, { children: [
            /* @__PURE__ */ t(
              G,
              {
                variant: "glass",
                size: "lg",
                active: !!(a != null && a.liked && ((a == null ? void 0 : a.coinCount) || 0) > 0 && (a != null && a.favorited)),
                icon: /* @__PURE__ */ t(si, {}),
                onSelect: () => void ae(),
                children: "一键三连"
              }
            ),
            /* @__PURE__ */ t(
              G,
              {
                variant: "glass",
                active: !!(a != null && a.liked),
                icon: /* @__PURE__ */ t(ni, {}),
                onSelect: () => void z(),
                children: a != null && a.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ t(
              G,
              {
                variant: "glass",
                active: ((a == null ? void 0 : a.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ t(Ii, {}),
                onSelect: () => void J(),
                children: ((a == null ? void 0 : a.coinCount) || 0) > 0 ? `已投 ${a == null ? void 0 : a.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ t(
              G,
              {
                variant: "glass",
                active: !!(a != null && a.favorited),
                icon: /* @__PURE__ */ t(wi, {}),
                onSelect: () => void V(),
                children: a != null && a.favorited ? "已收藏" : "收藏"
              }
            )
          ] })
        ] })
      ] }) }),
      Y.length > 0 && /* @__PURE__ */ t(ii, { id: "bili-detail-episodes", title: `选集 / 分P（共 ${Y.length} 集）`, children: Y.map((u) => /* @__PURE__ */ b(
        ei,
        {
          variant: "surface",
          active: !!u.active,
          className: "bili-ep-card",
          aiLabel: u.title,
          onSelect: () => d(r, u),
          children: [
            /* @__PURE__ */ t("div", { className: "bili-ep-badge t-footnote", children: u.badge || u.duration }),
            /* @__PURE__ */ t("div", { className: "t-caption bili-ep-title", children: u.title })
          ]
        },
        u.id
      )) }),
      xe.length > 0 && /* @__PURE__ */ t(ii, { id: "bili-detail-related", title: "相关推荐", children: xe.map((u) => /* @__PURE__ */ t(
        je,
        {
          aspect: "landscape",
          image: ye(u.cover),
          title: u.title,
          subtitle: [u.author, u.view ? `${be(u.view)}播放` : ""].filter(Boolean).join(" · "),
          badge: u.duration,
          onSelect: () => h(u)
        },
        u.id
      )) }),
      /* @__PURE__ */ b("section", { className: "bili-comments-section", children: [
        /* @__PURE__ */ b("div", { className: "bili-comments-head", children: [
          /* @__PURE__ */ b("h2", { className: "t-headline", children: [
            /* @__PURE__ */ t(Ni, { className: "bili-inline-icon" }),
            " 评论区（",
            be(r.totalComments || ge.length),
            "）"
          ] }),
          /* @__PURE__ */ t(
            Ze,
            {
              id: "bili-comment-sort",
              items: kt,
              value: F,
              onChange: (u) => void Ne(u),
              variant: "pill"
            }
          )
        ] }),
        ge.length > 0 ? /* @__PURE__ */ b(He, { children: [
          /* @__PURE__ */ t(Se, { id: "bili-comments-grid", className: "bili-comments-grid", children: ge.map((u) => /* @__PURE__ */ b(
            ei,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${u.user}: ${u.message}`,
              onSelect: () => void y(u),
              children: [
                /* @__PURE__ */ b("div", { className: "bili-comment-top", children: [
                  u.avatar ? /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: ye(u.avatar), alt: u.user }) : /* @__PURE__ */ t("div", { className: "bili-comment-avatar is-placeholder" }),
                  /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: u.user }),
                  u.isTop && /* @__PURE__ */ t("span", { className: "bili-pill is-pink t-footnote", children: "置顶" }),
                  u.upLiked && /* @__PURE__ */ t("span", { className: "bili-pill is-gold t-footnote", children: "UP觉得很赞" }),
                  /* @__PURE__ */ b("span", { className: "t-footnote bili-secondary bili-comment-likes", children: [
                    /* @__PURE__ */ t(lt, { className: "bili-inline-icon" }),
                    " ",
                    be(u.likeCount)
                  ] })
                ] }),
                /* @__PURE__ */ t("p", { className: "t-body bili-comment-msg", children: u.message }),
                /* @__PURE__ */ b("div", { className: "t-footnote bili-secondary bili-comment-foot", children: [
                  /* @__PURE__ */ t("span", { children: u.subCount > 0 ? `查看 ${u.subCount} 条回复` : "查看完整评论" }),
                  u.location && /* @__PURE__ */ b("span", { children: [
                    "IP属地：",
                    u.location
                  ] })
                ] })
              ]
            },
            u.id
          )) }),
          ((Te = r.commentCursor) == null ? void 0 : Te.hasMore) && /* @__PURE__ */ t(Se, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", onSelect: () => void Ce(), children: M ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: r.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ t(
      oi,
      {
        id: "bili-comment-replies",
        open: E !== null,
        onClose: () => c(null),
        title: E ? `${E.user} 的评论` : "评论详情",
        subtitle: E ? `${be(E.likeCount)} 赞 · ${E.subCount} 条回复` : void 0,
        size: "tall",
        children: E && /* @__PURE__ */ b("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ t("div", { className: "bili-reply-root", children: /* @__PURE__ */ t("p", { className: "t-callout", children: E.message }) }),
          /* @__PURE__ */ t("div", { className: "bili-reply-list", children: W.map((u, k) => /* @__PURE__ */ b("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ b("div", { className: "bili-reply-head", children: [
              u.avatar && /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: ye(u.avatar), alt: u.user }),
              /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: u.user }),
              /* @__PURE__ */ b("span", { className: "t-footnote bili-secondary", children: [
                be(u.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ t("p", { className: "t-body bili-reply-msg", children: u.message })
          ] }, u.id || `sr-${k}`)) }),
          se && /* @__PURE__ */ t(Se, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", autoFocus: !0, onSelect: () => void B(), children: A ? "加载回复中…" : "加载更多楼中楼回复" }) })
        ] })
      }
    )
  ] });
}, wt = [
  { id: "pubdate", label: "最新发布" },
  { id: "click", label: "最多播放" }
], It = ({
  mid: e,
  name: i,
  onBack: d,
  onSelectVideo: h,
  onFollowSynced: v,
  onRequireLogin: p
}) => {
  var se;
  const { toast: S } = ze(), [w, r] = $("pubdate"), [n, l] = $(null), [a, F] = $([]), [Q, M] = $(1), [H, E] = $(!1), [c, W] = $(!0), T = U(
    async (C, A, j) => {
      W(!0);
      try {
        const z = await q.upSpace({ mid: e, name: i, order: C, page: A });
        if (z.ok) {
          z.profile && l(z.profile);
          const J = z.videos || [];
          M(A), E(!!z.hasMore), F((V) => {
            if (!j) return J;
            const ae = new Set(V.map((ce) => ce.id));
            return [...V, ...J.filter((ce) => !ae.has(ce.id))];
          });
        }
      } finally {
        W(!1);
      }
    },
    [e, i]
  );
  fe(() => {
    T(w, 1, !1);
  }, [w, T]);
  const K = U(async () => {
    const C = !((n == null ? void 0 : n.following) ?? !1), A = await q.followUser(e, C);
    if (A.needLogin) {
      p();
      return;
    }
    A.ok ? (l((j) => j && { ...j, following: C }), v(e, C), S(C ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : S(A.error || "操作失败");
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, v, p, S]), D = ye((n == null ? void 0 : n.banner) || ((se = a[0]) == null ? void 0 : se.backdrop) || "");
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      D && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: D, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ b(ri, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ b("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(G, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), onSelect: d, children: "返回" }),
        /* @__PURE__ */ t(
          Ze,
          {
            id: "bili-space-sort",
            items: wt,
            value: w,
            onChange: (C) => r(C),
            variant: "pill"
          }
        )
      ] }),
      /* @__PURE__ */ b("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ b("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ t("img", { className: "bili-space-avatar", src: ye(n.avatar), alt: n.name }) : /* @__PURE__ */ t("div", { className: "bili-space-avatar is-placeholder" }),
          /* @__PURE__ */ b("div", { className: "bili-space-meta", children: [
            /* @__PURE__ */ b("h1", { className: "t-title2", children: [
              (n == null ? void 0 : n.name) || i || "UP主空间",
              n != null && n.level ? /* @__PURE__ */ b("span", { className: "bili-lv-badge t-footnote", children: [
                "LV",
                n.level
              ] }) : null
            ] }),
            (n == null ? void 0 : n.officialTitle) && /* @__PURE__ */ t("div", { className: "t-caption bili-pink", children: n.officialTitle }),
            /* @__PURE__ */ t("p", { className: "t-body bili-secondary", children: (n == null ? void 0 : n.sign) || "这个人很懒，什么都没有写~" }),
            /* @__PURE__ */ b("div", { className: "bili-stat-strip t-caption", children: [
              /* @__PURE__ */ b("span", { children: [
                be(n == null ? void 0 : n.fans),
                " 粉丝"
              ] }),
              /* @__PURE__ */ b("span", { children: [
                be(n == null ? void 0 : n.likeNum),
                " 获赞"
              ] }),
              /* @__PURE__ */ b("span", { children: [
                (n == null ? void 0 : n.archiveCount) || a.length,
                " 投稿"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(Se, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ t(
          G,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ t(ci, {}) : /* @__PURE__ */ t(di, {}),
            autoFocus: !0,
            onSelect: () => void K(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      c && a.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : a.length > 0 ? /* @__PURE__ */ b(He, { children: [
        /* @__PURE__ */ t(ai, { id: "bili-space-grid", columns: 4, children: a.map((C) => /* @__PURE__ */ t(
          je,
          {
            aspect: "landscape",
            image: ye(C.cover),
            title: C.title,
            subtitle: [C.view ? `${be(C.view)}播放` : "", C.duration].filter(Boolean).join(" · "),
            badge: C.duration,
            onSelect: () => h(C)
          },
          C.id
        )) }),
        H && /* @__PURE__ */ t(Se, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ t(G, { variant: "glass", onSelect: () => void T(w, Q + 1, !0), children: c ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function Nt({
  items: e,
  currentTime: i,
  enabled: d,
  halfScreen: h,
  maxLanesFull: v = 10,
  maxLanesHalf: p = 5,
  scrollDurationSec: S = 7.8
}) {
  if (!d || !Array.isArray(e) || e.length === 0) return [];
  const w = Math.max(0, Number(i || 0)), r = h ? Math.max(1, p) : Math.max(1, v), n = 5, a = (h ? 40 : 74) / r, F = Math.max(0, w - S), Q = w + 0.08, M = new Array(r).fill(-1), H = new Array(Math.max(2, Math.floor(r / 2))).fill(-1), E = [], c = Math.max(0, F - S);
  for (let W = 0; W < e.length; W += 1) {
    const T = e[W];
    if (T.timeSec < c) continue;
    if (T.timeSec > Q) break;
    const K = T.mode === 4 || T.mode === 5, D = K ? 4 : S, se = T.timeSec <= w + 0.08 && T.timeSec + D >= w;
    let C = 0;
    if (K) {
      let J = 0;
      for (let V = 0; V < H.length; V += 1) {
        if (H[V] <= T.timeSec) {
          J = V;
          break;
        }
        H[V] < H[J] && (J = V);
      }
      H[J] = T.timeSec + 3.8, C = T.mode === 4 && !h ? Math.max(0, r - 1 - J) : J;
    } else {
      const J = Math.min(2.6, Math.max(1.2, T.text.length * 0.14));
      let V = -1;
      for (let ae = 0; ae < r; ae += 1)
        if (M[ae] <= T.timeSec) {
          V = ae;
          break;
        }
      if (V === -1) {
        if (se)
          continue;
        V = W % r;
      }
      M[V] = T.timeSec + J, C = V;
    }
    if (!se) continue;
    const A = Math.max(0, w - T.timeSec), j = Math.min(1, A / D), z = Number((n + C * a).toFixed(2));
    E.push({
      id: T.id,
      text: T.text,
      colorHex: T.colorHex || "#ffffff",
      mode: T.mode,
      lane: C,
      totalLanes: r,
      topPercent: z,
      progress: j,
      durationSec: D
    });
  }
  return E;
}
function Ct(e, i) {
  if (e.isActive === !1) return null;
  const d = typeof e.currentTime == "number" ? e.currentTime : e.position, h = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, v = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof d == "number" ? d : i,
    paused: h,
    rate: Math.max(0.25, v)
  };
}
const Mt = ({
  items: e,
  currentTime: i,
  enabled: d,
  halfScreen: h,
  mediaKey: v
}) => {
  const [p, S] = $(i), w = ne({
    mediaTime: i,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), r = ne({ value: i, changedAt: Date.now() });
  fe(() => {
    const l = typeof performance < "u" ? performance.now() : Date.now();
    w.current = {
      mediaTime: i,
      perfMs: l,
      paused: !1,
      rate: 1
    }, r.current = { value: i, changedAt: Date.now() }, S(i);
  }, [v]), fe(() => {
    if (Ge())
      return gi.onPlayerTick((l) => {
        const a = Ct(l, w.current.mediaTime);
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
    const l = typeof performance < "u" ? performance.now() : Date.now(), a = Date.now(), F = r.current;
    Math.abs(i - F.value) > 0.02 && (r.current = { value: i, changedAt: a }, w.current = {
      mediaTime: i,
      perfMs: l,
      paused: !1,
      rate: w.current.rate
    });
  }, [i]), fe(() => {
    if (!d || e.length === 0) return;
    let l = 0;
    const a = () => {
      const F = typeof performance < "u" ? performance.now() : Date.now(), Q = w.current;
      let M = Q.paused;
      !Ge() && Date.now() - r.current.changedAt > 650 && (M = !0);
      const H = M ? 0 : Math.max(0, (F - Q.perfMs) / 1e3) * Q.rate;
      S(Q.mediaTime + H), l = requestAnimationFrame(a);
    };
    return l = requestAnimationFrame(a), () => cancelAnimationFrame(l);
  }, [d, e.length]);
  const n = Ie(
    () => Nt({
      items: e,
      currentTime: p,
      enabled: d,
      halfScreen: h
    }),
    [e, p, d, h]
  );
  return !d || n.length === 0 ? null : /* @__PURE__ */ t(
    "div",
    {
      className: `bili-dm-stage ${h ? "is-half" : "is-full"}`,
      "aria-hidden": "true",
      "data-danmaku-mode": h ? "half" : "full",
      children: n.map((l) => {
        if (l.mode === 4 || l.mode === 5)
          return /* @__PURE__ */ t(
            "span",
            {
              className: "bili-dm-item is-fixed",
              style: {
                top: `${l.topPercent}%`,
                color: l.colorHex,
                transform: "translate3d(-50%, 0, 0)"
              },
              children: l.text
            },
            l.id
          );
        const F = 102 - l.progress * 144;
        return /* @__PURE__ */ t(
          "span",
          {
            className: "bili-dm-item is-scroll",
            style: {
              top: `${l.topPercent}%`,
              color: l.colorHex,
              transform: `translate3d(${F.toFixed(3)}vw, 0, 0)`
            },
            children: l.text
          },
          l.id
        );
      })
    }
  );
};
function _t(e) {
  return `${e.bvid || ""}:${e.epId || ""}:${e.seasonId || ""}:${e.page || 1}:${e.cid || 0}:${e.url || ""}`;
}
function xt(e, i) {
  var p, S, w, r, n, l;
  const d = e.page || 1, h = li(i), v = d > 1 ? (p = h.find((a) => a.page === d)) == null ? void 0 : p.cid : void 0;
  return {
    bvid: e.bvid || ((S = i == null ? void 0 : i.video) == null ? void 0 : S.bvid) || "",
    aid: e.aid || ((w = i == null ? void 0 : i.video) == null ? void 0 : w.aid) || 0,
    cid: e.cid || v || (d <= 1 ? (r = i == null ? void 0 : i.video) == null ? void 0 : r.cid : 0) || 0,
    epId: e.epId || ((n = i == null ? void 0 : i.video) == null ? void 0 : n.epId) || "",
    seasonId: e.seasonId || ((l = i == null ? void 0 : i.video) == null ? void 0 : l.seasonId) || ""
  };
}
const At = ({
  detail: e,
  target: i,
  onBack: d,
  onSwitchEpisodeOrVideo: h,
  onOpenUpSpace: v,
  onRequireLogin: p,
  onPatchDetail: S,
  actionHandleRef: w
}) => {
  const { toast: r } = ze(), [n, l] = qi(Ye), a = n.danmakuEnabled, F = n.danmakuHalfScreen, Q = n.preferredQn || 80, M = _t(i), [H, E] = $({ key: M, data: null, loading: !0, error: null }), c = H.key === M ? H.data : null, W = H.key === M ? H.loading : !0, T = H.key === M ? H.error : null, [K, D] = $([]), se = U((o) => o.startSeconds && o.startSeconds > 0 ? Math.floor(o.startSeconds) : !o.epId && !o.bvid && !o.seasonId && !o.aid && !o.cid ? 0 : Qi({
    bvid: o.bvid,
    aid: o.aid,
    cid: o.cid,
    epId: o.epId,
    seasonId: o.seasonId,
    page: o.page
  }), []), [C, A] = $(() => ({
    key: M,
    sec: se(i)
  })), j = C.key === M ? C.sec : se(i), [z, J] = $(j), V = ne(j), ae = ne(0), ce = ne(0), Ne = ne(0), Ce = ne(Ji()), y = e == null ? void 0 : e.video, B = e == null ? void 0 : e.owner, f = e == null ? void 0 : e.relation, Y = Ie(() => li(e), [e]), xe = (e == null ? void 0 : e.related) || [], ge = ne({
    streamKey: "",
    title: "",
    hasRealTitle: !1
  }), ue = ne(0), oe = i.page || 1, we = Ie(
    () => {
      var o;
      return oe > 1 ? (o = Y.find((g) => g.page === oe)) == null ? void 0 : o.cid : void 0;
    },
    [oe, Y]
  ), pe = Ie(
    () => ({
      bvid: i.bvid || (c == null ? void 0 : c.bvid) || (y == null ? void 0 : y.bvid) || "",
      aid: i.aid || (c == null ? void 0 : c.aid) || (y == null ? void 0 : y.aid) || 0,
      cid: i.cid || (c == null ? void 0 : c.cid) || we || (oe <= 1 ? y == null ? void 0 : y.cid : 0) || 0,
      epId: i.epId || (c == null ? void 0 : c.epId) || (y == null ? void 0 : y.epId) || "",
      seasonId: i.seasonId || (y == null ? void 0 : y.seasonId) || ""
    }),
    [
      i.bvid,
      i.aid,
      i.cid,
      i.epId,
      i.seasonId,
      oe,
      we,
      c == null ? void 0 : c.bvid,
      c == null ? void 0 : c.aid,
      c == null ? void 0 : c.cid,
      c == null ? void 0 : c.epId,
      y == null ? void 0 : y.bvid,
      y == null ? void 0 : y.aid,
      y == null ? void 0 : y.cid,
      y == null ? void 0 : y.epId,
      y == null ? void 0 : y.seasonId
    ]
  ), Te = ne(pe);
  Te.current = pe;
  const u = ne({
    streamKey: M,
    page: oe,
    ids: pe,
    video: y,
    ownerName: B == null ? void 0 : B.name,
    durationSec: (c == null ? void 0 : c.duration) || 0,
    timeSec: j,
    actualDurationSec: 0,
    flushedAtSec: null
  });
  fe(() => {
    u.current.streamKey === M && (u.current.ids = pe, u.current.video = y, u.current.ownerName = B == null ? void 0 : B.name, u.current.durationSec = (c == null ? void 0 : c.duration) || 0);
  }, [M, pe, y, B == null ? void 0 : B.name, c == null ? void 0 : c.duration]);
  const k = pe.bvid, I = pe.aid, ve = pe.cid, he = pe.epId, Ae = U(
    async (o, g) => {
      const x = ++ue.current, me = Te.current;
      E((Z) => ({
        key: M,
        data: Z.key === M ? Z.data : null,
        loading: !0,
        error: null
      }));
      try {
        const Z = await q.playUrl({
          bvid: me.bvid || void 0,
          aid: me.aid || void 0,
          cid: me.cid || void 0,
          epId: me.epId || void 0,
          seasonId: me.seasonId || void 0,
          url: i.url || void 0,
          page: i.page || 1,
          qn: o
        });
        if (x !== ue.current) return;
        if (!Z.ok || !Z.videoUrl) {
          E({
            key: M,
            data: null,
            loading: !1,
            error: Z.error || "无法解析该视频播放地址"
          });
          return;
        }
        if (typeof g == "number" && A({ key: M, sec: Math.max(0, Math.floor(g)) }), E({ key: M, data: Z, loading: !1, error: null }), Z.cid) {
          const Re = await q.danmaku({ cid: Z.cid });
          x === ue.current && Re.ok && Array.isArray(Re.items) && D(Re.items);
        }
      } finally {
        x === ue.current && E(
          (Z) => Z.key === M && Z.loading ? { ...Z, loading: !1 } : Z
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [M]
  ), re = U((o, g = !0) => {
    const { ids: x, page: me, video: Z, ownerName: Re, durationSec: Ai, timeSec: Qe, actualDurationSec: Pi, flushedAtSec: ui } = o, Xe = Math.floor(Number(Qe) || 0);
    if (!(g && ui !== null && Xe === ui) && (x.aid && x.cid && Qe > 0 && (g && (o.flushedAtSec = Xe), Ce.current.report(x.aid, x.cid, Qe, g)), Z && Qe > 2)) {
      const pi = Je({ ...x, page: me });
      pi && fi({
        id: pi,
        bvid: x.bvid || void 0,
        cid: x.cid || void 0,
        page: me > 1 ? me : void 0,
        epId: x.epId || void 0,
        url: Z.url,
        title: Z.title,
        author: Re,
        cover: Z.cover,
        progressSec: Xe,
        durationSec: Math.floor(Pi || Ai || 0),
        updatedAt: Date.now()
      });
    }
  }, []), ke = U(
    (o = !0) => {
      re(u.current, o);
    },
    [re]
  );
  fe(() => {
    var g;
    const o = se(i);
    return Ce.current.reset(), V.current = o, ae.current = 0, ce.current = 0, Ne.current = 0, u.current = {
      streamKey: M,
      page: i.page || 1,
      ids: xt(i, e),
      video: e == null ? void 0 : e.video,
      ownerName: (g = e == null ? void 0 : e.owner) == null ? void 0 : g.name,
      durationSec: 0,
      timeSec: o,
      actualDurationSec: 0,
      flushedAtSec: null
    }, A({ key: M, sec: o }), J(o), D([]), Ae(Q), () => {
      re(u.current, !0);
    };
  }, [M]);
  const Oe = U((o, g) => {
    V.current = o, g > 0 && (ae.current = g);
    const x = u.current;
    x.timeSec = o, x.flushedAtSec = null, g > 0 && (x.actualDurationSec = g);
    const me = Date.now();
    me - Ne.current >= 220 && (Ne.current = me, J(o));
    const Z = x.ids;
    if (Z.aid && Z.cid && Ce.current.report(Z.aid, Z.cid, o, !1), x.video && me - ce.current >= 5e3 && o > 2) {
      ce.current = me;
      const Re = Je({ ...Z, page: x.page });
      Re && fi({
        id: Re,
        bvid: Z.bvid || void 0,
        cid: Z.cid || void 0,
        page: x.page > 1 ? x.page : void 0,
        epId: Z.epId || void 0,
        url: x.video.url,
        title: x.video.title,
        author: x.ownerName,
        cover: x.video.cover,
        progressSec: Math.floor(o),
        durationSec: Math.floor(g || x.durationSec || 0),
        updatedAt: me
      });
    }
  }, []), Pe = U(() => {
    const o = !a;
    return l((g) => ({ ...g, danmakuEnabled: o })), r(o ? "弹幕已开启" : "弹幕已关闭"), o;
  }, [a, l, r]), $e = U(() => {
    const o = !F;
    return l((g) => ({ ...g, danmakuHalfScreen: o })), r(o ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), o;
  }, [F, l, r]), Ue = U(
    async (o, g) => {
      l((x) => ({ ...x, preferredQn: o })), r(`正在切换至 ${g}…`), await Ae(o, V.current);
    },
    [l, r, Ae]
  ), Fe = U(async () => {
    if (!k) return;
    const o = !(f != null && f.liked), g = await q.likeVideo(k, o);
    if (g.needLogin) {
      p();
      return;
    }
    g.ok ? (S((x) => ({
      ...x,
      relation: { ...x.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: o }
    })), r(o ? "已点赞支持 UP 主" : "已取消点赞")) : r(g.error || "点赞失败");
  }, [k, f == null ? void 0 : f.liked, p, S, r]), s = U(async () => {
    if (!k) return;
    const o = await q.coinVideo(k, 1);
    if (o.needLogin) {
      p();
      return;
    }
    o.ok ? (S((g) => {
      var x;
      return {
        ...g,
        relation: {
          ...g.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((x = g.relation) == null ? void 0 : x.coinCount) || 0) + 1)
        }
      };
    }), r("投币成功 +1")) : r(o.error || "投币失败");
  }, [k, p, S, r]), P = U(async () => {
    if (!I) return;
    const o = !(f != null && f.favorited), g = await q.favVideo(I, o);
    if (g.needLogin) {
      p();
      return;
    }
    g.ok ? (S((x) => ({
      ...x,
      relation: { ...x.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: o }
    })), r(o ? "已收藏" : "已取消收藏")) : r(g.error || "收藏失败");
  }, [I, f == null ? void 0 : f.favorited, p, S, r]), m = U(async () => {
    if (!k) return;
    const o = await q.tripleVideo(k);
    if (o.needLogin) {
      p();
      return;
    }
    o.ok ? (S((g) => {
      var x;
      return {
        ...g,
        relation: {
          ...g.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((x = g.relation) == null ? void 0 : x.coinCount) || 0),
          favorited: !0
        }
      };
    }), r("⚡ 一键三连成功！")) : r(o.error || "一键三连失败");
  }, [k, p, S, r]), _ = U(async () => {
    if (!(B != null && B.mid)) return;
    const o = !(f != null && f.following), g = await q.followUser(B.mid, o);
    if (g.needLogin) {
      p();
      return;
    }
    g.ok ? (S((x) => ({
      ...x,
      relation: { ...x.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: o },
      owner: x.owner ? { ...x.owner, following: o } : x.owner
    })), r(o ? `已关注 ${B.name}` : `已取消关注 ${B.name}`)) : r(g.error || "操作失败");
  }, [B == null ? void 0 : B.mid, B == null ? void 0 : B.name, f == null ? void 0 : f.following, p, S, r]), N = Ie(() => {
    var g;
    const o = (g = c == null ? void 0 : c.qualities) == null ? void 0 : g.find((x) => x.qn === c.currentQn);
    return (o == null ? void 0 : o.label) || (c != null && c.currentQn ? `${c.currentQn}P` : "高清");
  }, [c]);
  fe(() => {
    if (w)
      return w.current = {
        toggleDanmaku: Pe,
        toggleHalfScreen: $e,
        setQualityByLabel: async (o) => {
          const x = ((c == null ? void 0 : c.qualities) || []).find((me) => me.label.toLowerCase().includes(o.toLowerCase()));
          return x ? (await Ue(x.qn, x.label), !0) : !1;
        },
        like: Fe,
        triple: m,
        getSnapshot: () => ({
          title: (y == null ? void 0 : y.title) || i.title || "",
          bvid: k,
          cid: (c == null ? void 0 : c.cid) || ve,
          currentQn: c == null ? void 0 : c.currentQn,
          qualities: ((c == null ? void 0 : c.qualities) || []).map((o) => o.label),
          danmakuEnabled: a,
          danmakuHalfScreen: F,
          currentTime: Math.floor(V.current)
        })
      }, () => {
        w.current = null;
      };
  }, [
    w,
    Pe,
    $e,
    c,
    Ue,
    Fe,
    m,
    y == null ? void 0 : y.title,
    i.title,
    k,
    ve,
    a,
    F
  ]);
  const L = Ie(() => {
    if (Y.length === 0) return -1;
    if (he) {
      const g = Y.findIndex((x) => x.epId === he || x.id === `ep${he}`);
      if (g >= 0) return g;
    }
    if (oe > 1) {
      const g = Y.findIndex((x) => x.page === oe);
      if (g >= 0) return g;
    }
    const o = Y.findIndex((g) => ve && g.cid === ve || k && g.bvid === k);
    return o >= 0 ? o : 0;
  }, [Y, he, oe, ve, k]), X = Ie(() => {
    if (Y.length !== 0)
      return Y.map((o, g) => ({
        id: o.id,
        title: o.title,
        subtitle: o.badge || o.duration,
        duration: o.durationSec,
        active: g === L,
        onSelect: () => {
          ke(!0), h({
            bvid: o.bvid || k,
            aid: o.aid || I,
            cid: o.cid,
            epId: o.epId,
            seasonId: i.seasonId || (y == null ? void 0 : y.seasonId),
            url: o.url,
            page: o.page,
            title: o.title
          });
        }
      }));
  }, [Y, L, ke, h, k, I, i.seasonId, y == null ? void 0 : y.seasonId]), ee = Ie(() => {
    if (L < 0 || L + 1 >= Y.length) return;
    const o = Y[L + 1];
    return {
      title: o.title,
      subtitle: o.badge || "下一集",
      onPlayNext: () => {
        ke(!0), h({
          bvid: o.bvid || k,
          aid: o.aid || I,
          cid: o.cid,
          epId: o.epId,
          seasonId: i.seasonId || (y == null ? void 0 : y.seasonId),
          url: o.url,
          page: o.page,
          title: o.title
        });
      }
    };
  }, [L, Y, ke, h, k, I, i.seasonId, y == null ? void 0 : y.seasonId]), de = Ie(
    () => [
      {
        id: "bili-danmaku",
        label: a ? "关闭弹幕" : "开启弹幕",
        icon: a ? /* @__PURE__ */ t(Ni, {}) : /* @__PURE__ */ t(ut, {}),
        active: a,
        onSelect: () => {
          Pe();
        }
      },
      {
        id: "bili-danmaku-half",
        label: F ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ t(mt, {}),
        active: F,
        onSelect: () => {
          $e();
        }
      },
      {
        id: "bili-like",
        label: f != null && f.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ t(ni, {}),
        active: !!(f != null && f.liked),
        onSelect: () => {
          Fe();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ t(si, {}),
        active: !!(f != null && f.liked && ((f == null ? void 0 : f.coinCount) || 0) > 0 && (f != null && f.favorited)),
        onSelect: () => {
          m();
        }
      }
    ],
    [
      a,
      F,
      f == null ? void 0 : f.liked,
      f == null ? void 0 : f.coinCount,
      f == null ? void 0 : f.favorited,
      Pe,
      $e,
      Fe,
      m
    ]
  ), _e = Ie(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer: o }) => /* @__PURE__ */ b("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ t(Ee, { title: "清晰度与音画规格", footer: "高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）", children: ((c == null ? void 0 : c.qualities) || []).map((g) => /* @__PURE__ */ t(
            Ve,
            {
              title: g.label,
              subtitle: [g.hdr ? "HDR" : "", g.dolby ? "杜比音效" : "", g.codecs || ""].filter(Boolean).join(" · ") || void 0,
              value: g.qn === (c == null ? void 0 : c.currentQn) ? "当前" : g.available === !1 ? "需登录/会员" : void 0,
              checked: g.qn === (c == null ? void 0 : c.currentQn),
              onSelect: () => {
                o(), Ue(g.qn, g.label);
              }
            },
            g.qn
          )) }),
          /* @__PURE__ */ b(Ee, { title: "弹幕显示设置", children: [
            /* @__PURE__ */ t(mi, { title: "开启实时弹幕", checked: a, onToggle: () => Pe() }),
            /* @__PURE__ */ t(
              mi,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: F,
                onToggle: () => $e()
              }
            )
          ] })
        ] })
      },
      {
        id: "interact",
        label: "互动三连",
        render: ({ closeDrawer: o }) => /* @__PURE__ */ b("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ b(Ee, { title: "互动支持", children: [
            /* @__PURE__ */ t(
              Ve,
              {
                title: "一键三连（点赞 + 投币 + 收藏）",
                icon: /* @__PURE__ */ t(si, {}),
                checked: !!(f != null && f.liked && ((f == null ? void 0 : f.coinCount) || 0) > 0 && (f != null && f.favorited)),
                onSelect: () => void m()
              }
            ),
            /* @__PURE__ */ t(
              Ve,
              {
                title: f != null && f.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ t(ni, {}),
                checked: !!(f != null && f.liked),
                onSelect: () => void Fe()
              }
            ),
            /* @__PURE__ */ t(
              Ve,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ t(Ii, {}),
                value: f != null && f.coinCount ? `已投 ${f.coinCount} 枚` : void 0,
                onSelect: () => void s()
              }
            ),
            /* @__PURE__ */ t(
              Ve,
              {
                title: f != null && f.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ t(wi, {}),
                checked: !!(f != null && f.favorited),
                onSelect: () => void P()
              }
            )
          ] }),
          B && B.mid > 0 && /* @__PURE__ */ b(Ee, { title: "UP 主", children: [
            /* @__PURE__ */ t(
              Ve,
              {
                title: f != null && f.following ? `已关注 ${B.name}` : `关注 ${B.name}`,
                subtitle: `${be(B.fans)} 粉丝`,
                icon: f != null && f.following ? /* @__PURE__ */ t(ci, {}) : /* @__PURE__ */ t(di, {}),
                checked: !!(f != null && f.following),
                onSelect: () => void _()
              }
            ),
            /* @__PURE__ */ t(
              Ve,
              {
                title: `进入 ${B.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  o(), ke(!0), v(B.mid, B.name);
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
          render: ({ closeDrawer: o }) => /* @__PURE__ */ t("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ t(Ee, { title: "接下来播放推荐", children: xe.slice(0, 12).map((g) => /* @__PURE__ */ t(
            Ve,
            {
              title: g.title,
              subtitle: [g.author, g.view ? `${be(g.view)}播放` : "", g.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                o(), ke(!0), h({
                  bvid: g.bvid || g.id,
                  cid: g.cid,
                  aid: g.aid,
                  epId: g.epId,
                  seasonId: g.seasonId,
                  url: g.url,
                  title: g.title
                });
              }
            },
            g.id
          )) }) })
        }
      ] : []
    ],
    [
      c == null ? void 0 : c.qualities,
      c == null ? void 0 : c.currentQn,
      a,
      F,
      f,
      B,
      xe,
      Ue,
      Pe,
      $e,
      m,
      Fe,
      s,
      P,
      _,
      ke,
      v,
      h
    ]
  ), Be = W || !(c != null && c.videoUrl);
  if (Bi(() => (ke(!0), d(), !0), Be), Be)
    return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ b("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ t("div", { className: "t-title3", children: W ? "正在准备硬解播放流…" : T || "播放准备失败" }),
      /* @__PURE__ */ b("p", { className: "t-body bili-secondary", children: [
        (y == null ? void 0 : y.title) || i.title || k || "哔哩哔哩视频",
        j > 0 ? ` · 将从 ${Wi(j)} 续播` : ""
      ] }),
      /* @__PURE__ */ b(Se, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !W && /* @__PURE__ */ t(G, { variant: "solid", autoFocus: !0, onSelect: () => void Ae(Q), children: "重试解析" }),
        /* @__PURE__ */ t(
          G,
          {
            variant: "glass",
            icon: /* @__PURE__ */ t(qe, {}),
            autoFocus: W,
            onSelect: () => {
              ke(!0), d();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const R = L >= 0 ? Y[L] : null, O = (y == null ? void 0 : y.title) || i.title || "", ie = !!O, Me = R && Y.length > 1 ? `${O || k || "哔哩哔哩"} · ${R.title}` : O || k || "哔哩哔哩";
  (ge.current.streamKey !== M || !ge.current.title || !ge.current.hasRealTitle && ie) && (ge.current = {
    streamKey: M,
    title: Me,
    hasRealTitle: ie
  });
  const De = ge.current.title;
  return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ t(
    ji,
    {
      src: hi(c.videoUrl),
      audioSrc: c.audioUrl ? hi(c.audioUrl) : void 0,
      headers: c.headers,
      preferNativeMpv: !0,
      title: De,
      subtitle: B != null && B.name ? `UP · ${B.name}` : (y == null ? void 0 : y.tname) || "哔哩哔哩",
      description: y == null ? void 0 : y.desc,
      metadataBadges: [
        N,
        c.mode === "dash" ? "DASH 硬解" : "MP4",
        a ? F ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: ye((y == null ? void 0 : y.backdrop) || (y == null ? void 0 : y.cover)),
      startSeconds: j,
      episodes: X,
      nextEpisode: ee,
      onTimeUpdate: Oe,
      onEnded: () => {
        ke(!0);
      },
      onBack: () => {
        ke(!0), d();
      },
      overlaySlot: /* @__PURE__ */ t(
        Mt,
        {
          items: K,
          currentTime: z,
          enabled: a,
          halfScreen: F,
          mediaKey: M
        }
      ),
      quickActions: de,
      extraTabs: _e
    }
  ) });
};
function xi(e) {
  if (!e || e.route !== "ai" && !e.command) return null;
  const i = e.command || {}, d = typeof i.tool == "string" ? i.tool.trim() : "";
  if (!d) return null;
  const h = i.args && typeof i.args == "object" && !Array.isArray(i.args) ? i.args : {};
  return { tool: d, args: h };
}
function We(e) {
  if (e.detailKey) return e.detailKey;
  const i = e.url ? Ke(e.url) : {}, d = e.id ? Ke(e.id) : {}, h = e.bvid ? Ke(e.bvid) : {}, v = e.seasonId || i.seasonId || d.seasonId, p = e.epId || i.epId || d.epId, S = e.bvid || i.bvid || d.bvid || h.bvid;
  return v ? `ss${v}` : p ? `ep${p}` : S || String(e.id || e.url || "");
}
const bi = ({ launch: e }) => {
  var ke, Oe, Pe, $e, Ue, Fe;
  const { exit: i, toast: d } = ze(), h = Ti(), v = Ei({ key: "browse", kind: "browse" }), [p, S] = $({ loggedIn: !1 }), [w, r] = $("home"), [n, l] = $([]), [a, F] = $([]), [Q, M] = $([]), [H, E] = $(!0), [c, W] = $(!1), [T, K] = $(1), [D, se] = $(!1), [C, A] = $(!1), [j, z] = $(""), [J, V] = $(!1), [ae, ce] = $({}), Ne = ne(ae);
  Ne.current = ae;
  const Ce = ne(null), y = ne(null), B = ne(null), f = ne(0), Y = ne(w);
  Y.current = w;
  const xe = U(async () => {
    const s = await q.userProfile();
    s && typeof s.loggedIn == "boolean" && S(s);
  }, []);
  fe(() => {
    xe();
  }, [xe]);
  const ge = U(async (s, P = 1, m = !1) => {
    const _ = ++f.current;
    m || (l([]), F([]), M([]), se(!1)), E(!0), W(!1);
    try {
      if (s === "home") {
        const N = await q.homeFeed(P);
        if (_ !== f.current || Y.current !== "home") return;
        if (N.ok) {
          const L = N.shelves && N.shelves.length > 0 ? N.shelves : Array.isArray(N.items) && N.items.length > 0 ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9", items: N.items }] : [];
          l(N.heroItems || []), F(L), M([]);
        }
      } else if (s === "popular") {
        const N = await q.popularFeed(P, 24);
        if (_ !== f.current || Y.current !== "popular") return;
        if (N.ok) {
          l([]), F([]), K(P), se(!!N.hasMore);
          const L = N.items || [];
          M((X) => {
            if (!m) return L;
            const ee = new Set(X.map((de) => de.id));
            return [...X, ...L.filter((de) => !ee.has(de.id))];
          });
        }
      } else if (s === "bangumi") {
        const N = await q.bangumiFeed(P);
        if (_ !== f.current || Y.current !== "bangumi") return;
        if (N.ok) {
          const L = N.shelves && N.shelves.length > 0 ? N.shelves : Array.isArray(N.items) && N.items.length > 0 ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9", items: N.items }] : [];
          l(N.heroItems || []), F(L), M([]);
        }
      } else if (s === "dynamic") {
        const N = await q.dynamicFeed(P);
        if (_ !== f.current || Y.current !== "dynamic") return;
        l([]), F([]), N.needLogin ? (W(!0), M([])) : M(N.items || []);
      } else if (s === "history") {
        const N = await q.historyFeed();
        if (_ !== f.current || Y.current !== "history") return;
        l([]), F([]), N.needLogin ? (W(!0), M([])) : M(N.items || []);
      }
    } finally {
      _ === f.current && E(!1);
    }
  }, []);
  fe(() => {
    ge(w, 1, !1);
  }, [w, ge]);
  const ue = U(
    async (s, P) => {
      ce((_) => {
        var N;
        return {
          ..._,
          [s]: (N = _[s]) != null && N.detail ? _[s] : { detail: null, loading: !0, error: null }
        };
      });
      const m = await q.videoDetail(P);
      return ce((_) => ({
        ..._,
        [s]: {
          detail: m.ok ? m : null,
          loading: !1,
          error: m.ok ? null : m.error || "获取视频详情失败"
        }
      })), m;
    },
    []
  ), oe = U(
    (s) => {
      const P = typeof s == "string" ? s : s.url || s.bvid || s.id, m = Ke(P), _ = typeof s == "object" && s.bvid || m.bvid, N = typeof s == "object" && s.epId || m.epId, L = typeof s == "object" && s.seasonId || m.seasonId, X = typeof s == "object" ? s.url : P.startsWith("http") ? P : void 0, ee = We({
        seasonId: L,
        epId: N,
        bvid: _,
        id: typeof s == "object" ? s.id : P,
        url: X
      });
      ee && (v.push({
        key: `detail-${ee}-${Date.now()}`,
        kind: "detail",
        mediaKey: ee,
        bvid: _,
        epId: N,
        seasonId: L,
        url: X,
        page: m.page
      }), ue(ee, { bvid: _, epId: N, seasonId: L, id: ee, url: X, page: m.page }));
    },
    [v, ue]
  ), we = U(
    (s) => {
      var _e;
      const P = s.url || s.bvid || s.id || "", m = Ke(P), _ = s.bvid || m.bvid, N = s.epId || m.epId, L = s.seasonId || m.seasonId, X = s.page || m.page || 1, ee = s.startSeconds ?? m.t, de = We({
        detailKey: s.detailKey,
        seasonId: L,
        epId: N,
        bvid: _,
        id: s.id,
        url: s.url
      });
      de && (v.push({
        key: `play-${de}-${X}-${Date.now()}`,
        kind: "play",
        mediaKey: de,
        bvid: _,
        aid: s.aid,
        cid: s.cid,
        epId: N,
        seasonId: L,
        url: s.url,
        page: X,
        startSeconds: ee,
        title: s.title
      }), (_e = Ne.current[de]) != null && _e.detail || ue(de, { bvid: _, epId: N, seasonId: L, id: de, url: s.url, page: X }));
    },
    [v, ue]
  ), pe = U(
    (s, P) => {
      s && v.push({
        key: `space-${s}-${Date.now()}`,
        kind: "space",
        mid: s,
        name: P
      });
    },
    [v]
  ), Te = U(
    (s, P) => {
      ce((m) => {
        const _ = m[s];
        return _ != null && _.detail ? {
          ...m,
          [s]: { ..._, detail: P(_.detail) }
        } : m;
      });
    },
    []
  ), u = U((s, P) => {
    ce((m) => {
      var N, L;
      const _ = { ...m };
      for (const [X, ee] of Object.entries(_))
        ((L = (N = ee.detail) == null ? void 0 : N.owner) == null ? void 0 : L.mid) === s && (_[X] = {
          ...ee,
          detail: {
            ...ee.detail,
            owner: { ...ee.detail.owner, following: P },
            relation: {
              ...ee.detail.relation || { liked: !1, coinCount: 0, favorited: !1, following: P },
              following: P
            }
          }
        });
      return _;
    });
  }, []), k = v.current, I = (k.kind === "detail" || k.kind === "play") && ((ke = ae[k.mediaKey]) == null ? void 0 : ke.detail) || null, ve = Ie(() => {
    var s, P;
    return k.kind === "play" ? null : {
      scene: "nas.browse",
      title: k.kind === "detail" ? ((s = I == null ? void 0 : I.video) == null ? void 0 : s.title) || "视频详情" : k.kind === "space" ? k.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: k.kind === "detail" ? (P = I == null ? void 0 : I.owner) == null ? void 0 : P.name : void 0
    };
  }, [k, I]);
  Ri(ve);
  const he = Ie(() => {
    if (Q.length > 0) return Q;
    const s = a.flatMap((P) => P.items);
    return [...n, ...s];
  }, [Q, a, n]), Ae = ne({
    currentRoute: k,
    currentDetail: I,
    visibleFeedItems: he,
    feedLoading: H,
    activeTab: w,
    user: p,
    loginOpen: J,
    searchOpen: C
  });
  Ae.current = {
    currentRoute: k,
    currentDetail: I,
    visibleFeedItems: he,
    feedLoading: H,
    activeTab: w,
    user: p,
    loginOpen: J,
    searchOpen: C
  };
  const re = U(
    async (s, P = {}) => {
      var _, N, L, X, ee, de, _e, Be;
      const m = Ae.current;
      if (s === "get_feed")
        return {
          ok: !0,
          route: m.currentRoute.kind || "browse",
          activeTab: m.activeTab,
          loggedIn: m.user.loggedIn,
          itemCount: m.visibleFeedItems.length,
          items: m.visibleFeedItems.slice(0, 12).map((R, O) => ({
            index: O,
            bvid: R.bvid || R.id,
            title: R.title,
            author: R.author
          })),
          detail: (_ = m.currentDetail) != null && _.video ? {
            bvid: m.currentDetail.video.bvid,
            title: m.currentDetail.video.title,
            owner: (N = m.currentDetail.owner) == null ? void 0 : N.name,
            episodes: ((L = m.currentDetail.episodes) == null ? void 0 : L.length) || 0
          } : null,
          player: ((X = y.current) == null ? void 0 : X.getSnapshot()) || null
        };
      if (s === "open_up_space")
        return (de = (ee = m.currentDetail) == null ? void 0 : ee.owner) != null && de.mid ? (pe(m.currentDetail.owner.mid, m.currentDetail.owner.name), { ok: !0, mid: m.currentDetail.owner.mid, name: m.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (s === "follow_up") {
        const R = ((Be = (_e = m.currentDetail) == null ? void 0 : _e.owner) == null ? void 0 : Be.mid) || (m.currentRoute.kind === "space" ? m.currentRoute.mid : 0);
        if (!R) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const O = P.follow !== !1, ie = await q.followUser(R, O);
        return ie.needLogin ? (V(!0), { ok: !1, needLogin: !0 }) : (ie.ok && u(R, O), ie);
      }
      if (s === "switch_tab") {
        const R = String(P.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(R) ? (v.reset({ key: "browse", kind: "browse" }), A(!1), z(""), V(!1), r(R), { ok: !0, tabId: R }) : { ok: !1, error: `未知标签: ${R}` };
      }
      if (s === "search_videos") {
        const R = String(P.keyword || "").trim();
        if (!R) return { ok: !1, error: "缺少搜索关键词" };
        z(R), A(!0);
        const O = await q.searchVideos(R, 1, "totalrank");
        return {
          ok: O.ok,
          keyword: R,
          items: (O.items || []).slice(0, 10).map((ie, Me) => ({
            index: Me,
            bvid: ie.bvid || ie.id,
            title: ie.title,
            author: ie.author
          }))
        };
      }
      if (s === "open_video") {
        if (P.id) {
          const ie = String(P.id).trim();
          return we({ id: ie, url: ie.startsWith("http") ? ie : void 0 }), { ok: !0, id: ie };
        }
        let R = m.visibleFeedItems;
        if (R.length === 0 && m.feedLoading)
          return B.current = { ...P }, { ok: !0, pending: !0 };
        if (R.length === 0) {
          const ie = await q.homeFeed(1);
          if (ie.ok) {
            const Me = (ie.shelves || []).flatMap((De) => De.items);
            R = [...ie.heroItems || [], ...Me];
          }
          if (R.length === 0) {
            const Me = await q.popularFeed(1, 12);
            Me.ok && Array.isArray(Me.items) && (R = Me.items);
          }
        }
        let O;
        if (typeof P.index == "number" && R[P.index])
          O = R[P.index];
        else if (typeof P.title == "string" && P.title.trim()) {
          const ie = P.title.trim().toLowerCase();
          O = R.find((Me) => Me.title.toLowerCase().includes(ie));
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
        return V(!0), { ok: !0 };
      if (s === "go_back")
        return m.loginOpen ? (V(!1), { ok: !0, action: "closed_login" }) : m.searchOpen ? (A(!1), z(""), { ok: !0, action: "closed_search" }) : v.canPop ? (v.pop(), { ok: !0, action: "popped_route" }) : (i(), { ok: !0, action: "exited_app" });
      if (s === "player_control") {
        const R = y.current;
        if (!R) return { ok: !1, error: "当前未处于播放界面" };
        const O = String(P.action || "");
        return O === "toggle_danmaku" ? { ok: !0, danmakuEnabled: R.toggleDanmaku() } : O === "half_danmaku" ? { ok: !0, danmakuHalfScreen: R.toggleHalfScreen() } : O === "set_quality" ? { ok: await R.setQualityByLabel(String(P.value || "1080P")) } : O === "like" ? (await R.like(), { ok: !0 }) : O === "triple_like" ? (await R.triple(), { ok: !0 }) : O === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${O}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${s}` };
    },
    [v, pe, u, we, i]
  );
  return fe(() => {
    const s = B.current;
    s && (he.length > 0 || !H) && (B.current = null, re("open_video", s));
  }, [he, H, re]), fe(() => {
    var P, m;
    if (!h) {
      Ce.current = null;
      return;
    }
    if (!e || e === Ce.current || !e.route && !e.command) return;
    Ce.current = e;
    const s = xi(e);
    if (s) {
      re(s.tool, s.args);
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
      const _ = typeof e.params.epId == "string" ? `ep${e.params.epId.replace(/^ep/i, "")}` : "", N = typeof e.params.seasonId == "string" ? `ss${e.params.seasonId.replace(/^ss/i, "")}` : "", L = String(
        e.params.bvid || _ || N || e.params.url || e.params.id || ""
      );
      L && oe(L);
      return;
    }
    if (e.route === "search") {
      const _ = String(((P = e.params) == null ? void 0 : P.keyword) || "");
      z(_), A(!0);
      return;
    }
    if (e.route === "login") {
      V(!0);
      return;
    }
    if (e.route === "browse" && (A(!1), z(""), V(!1), v.reset({ key: "browse", kind: "browse" }), (m = e.params) != null && m.tabId)) {
      const _ = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(_) && r(_);
    }
  }, [h, e, we, oe, re, v]), Vi({
    route: k.kind === "play" ? "play" : k.kind === "detail" ? "detail" : k.kind === "space" ? "up_space" : "browse",
    activeTab: w,
    loggedIn: p.loggedIn,
    userName: p.name || null,
    searchOpen: C,
    loginOpen: J,
    detailTitle: ((Oe = I == null ? void 0 : I.video) == null ? void 0 : Oe.title) || null,
    detailBvid: ((Pe = I == null ? void 0 : I.video) == null ? void 0 : Pe.bvid) || null,
    upName: (($e = I == null ? void 0 : I.owner) == null ? void 0 : $e.name) || (k.kind === "space" ? k.name : null) || null,
    upMid: ((Ue = I == null ? void 0 : I.owner) == null ? void 0 : Ue.mid) || (k.kind === "space" ? k.mid : null) || null,
    player: ((Fe = y.current) == null ? void 0 : Fe.getSnapshot()) || null
  }), Le("get_feed", () => re("get_feed")), Le("open_up_space", () => re("open_up_space")), Le("follow_up", (s) => re("follow_up", s)), Le("switch_tab", (s) => re("switch_tab", s)), Le("search_videos", (s) => re("search_videos", s)), Le("open_video", (s) => re("open_video", s)), Le("open_login_qr", () => re("open_login_qr")), Le("go_back", () => re("go_back")), Le("player_control", (s) => re("player_control", s)), /* @__PURE__ */ b("div", { className: "bili-root", children: [
    /* @__PURE__ */ t(
      Hi,
      {
        stack: v.stack,
        onPop: v.pop,
        renderScreen: (s) => {
          if (s.kind === "browse")
            return /* @__PURE__ */ t(
              bt,
              {
                activeTab: w,
                onTabChange: r,
                user: p,
                heroItems: n,
                shelves: a,
                gridItems: Q,
                loading: H,
                needLogin: c,
                hasMorePopular: D,
                onRefresh: () => void ge(w, 1, !1),
                onLoadMorePopular: () => void ge("popular", T + 1, !0),
                onOpenSearch: () => {
                  z(""), A(!0);
                },
                onOpenLogin: () => V(!0),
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
              St,
              {
                detailRecord: m,
                onBack: v.pop,
                onPlay: (_, N) => {
                  var L, X, ee, de, _e, Be, R;
                  we({
                    detailKey: s.mediaKey,
                    url: (N == null ? void 0 : N.url) || ((L = _.video) == null ? void 0 : L.url),
                    bvid: (N == null ? void 0 : N.bvid) || ((X = _.video) == null ? void 0 : X.bvid),
                    aid: (N == null ? void 0 : N.aid) || ((ee = _.video) == null ? void 0 : ee.aid),
                    cid: (N == null ? void 0 : N.cid) || ((de = _.video) == null ? void 0 : de.cid),
                    epId: (N == null ? void 0 : N.epId) || ((_e = _.video) == null ? void 0 : _e.epId),
                    seasonId: (Be = _.video) == null ? void 0 : Be.seasonId,
                    page: N == null ? void 0 : N.page,
                    title: (R = _.video) == null ? void 0 : R.title
                  });
                },
                onOpenRelated: oe,
                onOpenUpSpace: pe,
                onRequireLogin: () => V(!0),
                onPatchDetail: (_) => Te(s.mediaKey, _)
              }
            );
          }
          if (s.kind === "space")
            return /* @__PURE__ */ t(
              It,
              {
                mid: s.mid,
                name: s.name,
                onBack: v.pop,
                onSelectVideo: oe,
                onFollowSynced: u,
                onRequireLogin: () => V(!0)
              }
            );
          const P = ae[s.mediaKey];
          return /* @__PURE__ */ t(
            At,
            {
              detail: (P == null ? void 0 : P.detail) || null,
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
                const _ = m.seasonId || (m.epId ? s.seasonId : void 0), N = !!(_ && (m.epId || m.page)), L = We({
                  detailKey: N ? s.mediaKey : void 0,
                  seasonId: _,
                  epId: m.epId,
                  bvid: m.bvid,
                  url: m.url
                });
                v.replace({
                  key: `play-${L}-${m.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: L,
                  bvid: m.bvid,
                  aid: m.aid,
                  cid: m.cid,
                  epId: m.epId,
                  seasonId: _,
                  url: m.url,
                  page: m.page,
                  startSeconds: 0,
                  title: m.title
                }), L && !((X = Ne.current[L]) != null && X.detail) && ue(L, {
                  bvid: m.bvid,
                  epId: m.epId,
                  seasonId: _,
                  id: L,
                  url: m.url,
                  page: m.page
                });
              },
              onOpenUpSpace: pe,
              onRequireLogin: () => V(!0),
              onPatchDetail: (m) => Te(s.mediaKey, m),
              actionHandleRef: y
            }
          );
        }
      }
    ),
    /* @__PURE__ */ t(
      vt,
      {
        open: C,
        initialKeyword: j,
        onClose: () => {
          A(!1), z("");
        },
        onSelectVideo: (s) => oe(s)
      }
    ),
    /* @__PURE__ */ t(
      yt,
      {
        open: J,
        user: p,
        onClose: () => V(!1),
        onAuthChanged: (s) => {
          S(s), s.loggedIn && (w === "dynamic" || w === "history") ? ge(w, 1, !1) : s.loggedIn && d(`欢迎回来，${s.name || "B站用户"}`);
        }
      }
    )
  ] });
}, Pt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BilibiliApp: bi,
  default: bi,
  extractAiLaunchCommand: xi,
  resolveDetailKey: We
}, Symbol.toStringTag, { value: "Module" }));
export {
  $n as BILIBILI_AI_TOOL_NAMES,
  Fn as manifest
};
