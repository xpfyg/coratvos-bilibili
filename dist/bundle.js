const $i = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", Fi = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", Li = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: $t,
  FocusGroup: we,
  FocusScope: Ft,
  useFocusable: Lt,
  useIsFocused: Rt,
  useSystem: ze,
  useIsAppActive: Ri,
  useParallax: Tt,
  useDesignUnit: Bt,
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
  useAppI18n: rn,
  LOCALE_DESCRIPTORS: sn,
  LANGUAGE_CYCLE_ORDER: an,
  useCommercialEntitlement: on,
  getEntitlementSnapshot: ln,
  validateProLicenseKey: cn,
  generateProLicenseKey: dn,
  hasProFeature: un,
  TRIAL_DAYS: pn,
  PinPadSheet: fn,
  useBack: Ti,
  useRemoteCommand: mn,
  useRemoteProfile: Bi,
  useInputPassthrough: hn,
  useRawKey: bn,
  useAIContext: Vi,
  useAIAction: Le,
  TVScrollView: si,
  TVButton: W,
  TVTabs: Ze,
  Poster: je,
  Shelf: ii,
  PosterGrid: ai,
  TVCard: ei,
  TVTextField: Ui,
  TVSection: Ee,
  TVListRow: Ve,
  TVToggleRow: fi,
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
async function re(e, i = {}) {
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
function mi(e) {
  Ye.set((i) => {
    const h = (Array.isArray(i.watchHistory) ? i.watchHistory : []).filter((y) => y.id !== e.id);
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
    const { bvid: h, aid: y, cid: p, epId: S, seasonId: w, page: s } = e;
    if (S)
      d = i.find((n) => n.id === S || n.epId === S);
    else if (p && p > 0) {
      const n = Je({ bvid: h, aid: y, cid: p });
      d = i.find((l) => l.id === n || l.cid === p);
    } else if (s && s > 1) {
      const n = Je({ bvid: h, aid: y, page: s });
      d = i.find((l) => l.id === n || h && l.bvid === h && l.page === s);
    } else {
      const n = h || (y ? String(y) : "") || w || "";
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
      const s = Number(S.searchParams.get("t") || 0);
      s > 0 && (h = Math.floor(s));
    }
  } catch {
  }
  const y = i.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || i.match(/^(ep|ss)(\d+)$/i);
  if (y)
    return y[1].toLowerCase() === "ep" ? { epId: y[2], t: h } : { seasonId: y[2], t: h };
  const p = i.match(/(BV[0-9A-Za-z]+)/i);
  return p ? { bvid: p[1], page: d, t: h } : {};
}
function ke(e) {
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
  const i = Math.max(0, Math.floor(Number(e || 0))), d = Math.floor(i / 3600), h = Math.floor(i % 3600 / 60), y = i % 60, p = (S) => String(S).padStart(2, "0");
  return d > 0 ? `${d}:${p(h)}:${p(y)}` : `${p(h)}:${p(y)}`;
}
function Ji(e = re, i = 1e4) {
  let d = 0, h = "", y = -1;
  return {
    async report(p, S, w, s = !1) {
      if (!p || !S) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(w) || 0)), l = `${p}:${S}`, a = Date.now();
      if (!s) {
        if (l === h && Math.abs(n - y) < 3) return { skipped: !0 };
        if (l === h && a - d < i) return { skipped: !0 };
      }
      return h = l, y = n, d = a, e("reportProgress", { aid: p, cid: S, progressSec: n });
    },
    reset() {
      d = 0, h = "", y = -1;
    }
  };
}
function li(e) {
  if (!(e != null && e.video)) return [];
  if (Array.isArray(e.episodes) && e.episodes.length > 0)
    return e.episodes;
  const i = e.video, d = i.parts;
  return !Array.isArray(d) || d.length === 0 ? [] : d.map((h, y) => {
    const p = h.page ?? y + 1;
    return {
      id: `p${p}-${h.cid ?? y}`,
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
const z = {
  userProfile: () => re("userProfile"),
  qrGenerate: () => re("qrGenerate"),
  qrPoll: (e) => re("qrPoll", { qrcodeKey: e }),
  logout: () => re("logout"),
  homeFeed: (e = 1) => re("homeFeed", { page: e }),
  popularFeed: (e = 1, i = 24) => re("popularFeed", { page: e, pageSize: i }),
  bangumiFeed: (e = 1) => re("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => re("dynamicFeed", { page: e }),
  historyFeed: () => re("historyFeed", {}),
  searchVideos: (e, i = 1, d = "totalrank") => re("searchVideos", { keyword: e, page: i, order: d }),
  videoDetail: (e) => re("videoDetail", e),
  videoComments: (e) => re("videoComments", e),
  commentReplies: (e) => re("commentReplies", e),
  playUrl: (e) => re("playUrl", e),
  danmaku: (e) => re("danmaku", e),
  reportProgress: (e) => re("reportProgress", e),
  likeVideo: (e, i) => re("likeVideo", { bvid: e, like: i }),
  coinVideo: (e, i = 1) => re("coinVideo", { bvid: e, multiply: i }),
  favVideo: (e, i) => re("favVideo", { aid: e, fav: i }),
  tripleVideo: (e) => re(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, i) => re("followUser", { mid: e, follow: i }),
  upSpace: (e) => re("upSpace", e)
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
      const y = h.data.list.filter((p) => p.bvid && p.title && p.pic).slice(0, 5).map((p) => {
        var n, l, a;
        const S = Zi(p.pic).replace(/@.*$/, ""), w = vi(S), s = `https://www.bilibili.com/video/${p.bvid}`;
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
          action: { appId: "bilibili", route: "play", params: { bvid: p.bvid, url: s, title: p.title } }
        };
      });
      return y.length === 0 ? null : (Xi(y), { style: "carousel", items: y });
    } catch {
      return null;
    }
  }
}, it = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: et
}, Symbol.toStringTag, { value: "Module" })), tt = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: He, jsx: t, jsxs: b } = tt, nt = globalThis.__CORA_RUNTIME__.React, {
  Children: Ln,
  Component: Rn,
  Fragment: Tn,
  PureComponent: Bn,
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
  useCallback: E,
  useContext: Qn,
  useDebugValue: Gn,
  useDeferredValue: Wn,
  useEffect: de,
  useId: Jn,
  useImperativeHandle: Zn,
  useInsertionEffect: Yn,
  useLayoutEffect: Dn,
  useMemo: Ce,
  useReducer: Xn,
  useRef: ee,
  useState: F,
  useSyncExternalStore: er,
  useTransition: ir,
  version: tr
} = nt;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rt = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Si = (...e) => e.filter((i, d, h) => !!i && i.trim() !== "" && h.indexOf(i) === d).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var st = {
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
    className: y = "",
    children: p,
    iconNode: S,
    ...w
  }, s) => ti(
    "svg",
    {
      ref: s,
      ...st,
      width: i,
      height: i,
      stroke: e,
      strokeWidth: h ? Number(d) * 24 / Number(i) : d,
      className: Si("lucide", y),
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
    ({ className: h, ...y }, p) => ti(at, {
      ref: p,
      iconNode: i,
      className: Si(`lucide-${rt(e)}`, h),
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
const ft = le("SquareSplitVertical", [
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
const mt = le("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ri = le("Zap", [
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
  shelves: y,
  gridItems: p,
  loading: S,
  needLogin: w,
  hasMorePopular: s,
  onRefresh: n,
  onLoadMorePopular: l,
  onOpenSearch: a,
  onOpenLogin: L,
  onOpenDetail: G,
  onPlayDirectly: C
}) => {
  var P;
  const [K, q] = F(0), [c, J] = F("");
  de(() => {
    q(0), J("");
  }, [e]);
  const R = h.length > 0 ? h : [], U = R[K % Math.max(1, R.length)] || null, D = Ce(() => {
    var $;
    const A = c || (U == null ? void 0 : U.backdrop) || (U == null ? void 0 : U.cover) || (($ = p[0]) == null ? void 0 : $.backdrop) || "";
    return ke(A);
  }, [c, U, p]), ae = (e === "home" || e === "bangumi") && U !== null;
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
      /* @__PURE__ */ b(we, { id: "bili-header-tools", className: "bili-header-tools", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(Mi, {}), aiLabel: "刷新频道", onSelect: n }),
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(_i, {}), aiLabel: "搜索视频", onSelect: a, children: "搜索" }),
        /* @__PURE__ */ t(
          W,
          {
            variant: d.loggedIn ? "glass" : "solid",
            icon: d.loggedIn && d.avatar ? /* @__PURE__ */ t("img", { className: "bili-mini-avatar", src: ke(d.avatar), alt: "" }) : /* @__PURE__ */ t(mt, {}),
            aiLabel: d.loggedIn ? d.name || "账号" : "扫码登录",
            onSelect: L,
            children: d.loggedIn ? d.name || "已登录" : "登录"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ b(si, { className: "bili-browse-scroll", maskTop: !0, children: [
      ae && U && /* @__PURE__ */ t("section", { className: "bili-hero-stage", children: /* @__PURE__ */ b("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ b("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ t("span", { className: "bili-pill is-pink", children: U.eyebrow || "哔哩哔哩精选" }),
          (P = U.badges) == null ? void 0 : P.map((A) => /* @__PURE__ */ t("span", { className: "bili-pill", children: A }, A))
        ] }),
        /* @__PURE__ */ t("h1", { className: "t-title2 bili-hero-title", children: U.title }),
        /* @__PURE__ */ t("p", { className: "t-body bili-hero-desc", children: [U.author ? `UP · ${U.author}` : "", U.stat, U.duration, U.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ b(we, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ t(W, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(Ci, {}), autoFocus: !0, onSelect: () => C(U), children: "立即播放" }),
          /* @__PURE__ */ t(W, { variant: "glass", size: "lg", icon: /* @__PURE__ */ t(ct, {}), onSelect: () => G(U), children: "视频详情" }),
          R.length > 1 && /* @__PURE__ */ b(
            W,
            {
              variant: "glass",
              size: "md",
              onSelect: () => q((A) => (A + 1) % R.length),
              children: [
                "下一条 (",
                K % R.length + 1,
                "/",
                R.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ t("div", { className: `bili-content-body ${ae ? "has-hero" : "no-hero"}`, children: S && y.length === 0 && p.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : w ? /* @__PURE__ */ b("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ t("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ t("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ t(we, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "solid", size: "lg", autoFocus: !0, onSelect: L, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ t("div", { className: "bili-shelves-stack", children: y.map((A, $) => /* @__PURE__ */ t(ii, { id: `bili-shelf-${e}-${A.id}`, title: A.title, children: A.items.map((j, Q) => /* @__PURE__ */ t(
        je,
        {
          aspect: A.cardAspect === "2:3" || j.cardAspect === "2:3" ? "poster" : "landscape",
          image: ke(j.cover),
          title: j.title,
          subtitle: [j.subtitle, j.stat].filter(Boolean).join(" · "),
          badge: j.topBadge || j.duration,
          autoFocus: !ae && $ === 0 && Q === 0,
          onFocus: () => J(j.backdrop || j.cover),
          onSelect: () => G(j)
        },
        j.id || `${A.id}-${Q}`
      )) }, A.id)) }) : p.length > 0 ? /* @__PURE__ */ b(He, { children: [
        /* @__PURE__ */ t("div", { className: "bili-grid-head", children: /* @__PURE__ */ t("h2", { className: "t-headline", children: e === "popular" ? "全站热门综合" : e === "dynamic" ? "关注动态更新" : "继续观看 · 历史记录" }) }),
        /* @__PURE__ */ t(ai, { id: `bili-grid-${e}`, columns: 4, children: p.map((A, $) => /* @__PURE__ */ t(
          je,
          {
            aspect: "landscape",
            image: ke(A.cover),
            title: A.title,
            subtitle: [A.author, A.stat].filter(Boolean).join(" · "),
            badge: A.topBadge || A.duration,
            progress: A.progressSec && A.durationSec ? Math.min(1, A.progressSec / Math.max(1, A.durationSec)) : void 0,
            autoFocus: $ === 0,
            onFocus: () => J(A.backdrop || A.cover),
            onSelect: () => G(A)
          },
          A.id || `grid-${$}`
        )) }),
        e === "popular" && s && /* @__PURE__ */ t(we, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: l, children: S ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, gt = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], vt = ({ open: e, initialKeyword: i = "", onClose: d, onSelectVideo: h }) => {
  const [y, p] = F(i), [S, w] = F("totalrank"), [s, n] = F([]), [l, a] = F(!1), [L, G] = F(""), [C, K] = F(1), [q, c] = F(!1), J = ee(""), R = ee(0), U = ee(S);
  U.current = S;
  const D = E(
    async (P, A, $ = 1, j = !1) => {
      const Q = P.trim();
      if (!Q) return;
      const H = ++R.current;
      a(!0);
      try {
        const X = await z.searchVideos(Q, $, A);
        if (H !== R.current) return;
        const ue = X.items || [];
        G(Q), K($), c($ < Number(X.numPages || 1) && ue.length > 0), n((ge) => {
          if (!j) return ue;
          const Ie = new Set(ge.map((g) => g.id));
          return [...ge, ...ue.filter((g) => !Ie.has(g.id))];
        });
      } finally {
        H === R.current && a(!1);
      }
    },
    []
  );
  return de(() => {
    if (!e) {
      J.current = "", R.current += 1, a(!1);
      return;
    }
    const P = i.trim();
    P && P !== J.current && (J.current = P, p(P), D(P, U.current, 1, !1));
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
              value: y,
              onChange: p,
              onSubmit: (P) => void D(P, S, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ t(_i, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ t(W, { variant: "solid", onSelect: () => void D(y, S, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ t("div", { className: "bili-search-orders", children: /* @__PURE__ */ t(Ze, { id: "bili-search-order", items: gt, value: S, onChange: (P) => {
          w(P), y.trim() && D(y, P, 1, !1);
        }, variant: "pill" }) }),
        l && s.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : s.length > 0 ? /* @__PURE__ */ b(He, { children: [
          /* @__PURE__ */ t(ai, { id: "bili-search-grid", columns: 4, children: s.map((P) => /* @__PURE__ */ t(
            je,
            {
              aspect: "landscape",
              image: ke(P.cover),
              title: P.title,
              subtitle: [P.author, P.stat, P.duration].filter(Boolean).join(" · "),
              badge: P.duration || P.topBadge,
              onSelect: () => {
                d(), h(P);
              }
            },
            P.id
          )) }),
          q && /* @__PURE__ */ t(we, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void D(L, S, C + 1, !0), children: l ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : L ? /* @__PURE__ */ b("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          L,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, yt = ({ open: e, user: i, onClose: d, onAuthChanged: h }) => {
  const { toast: y } = ze(), [p, S] = F(""), [w, s] = F(""), [n, l] = F("请使用哔哩哔哩手机客户端扫描二维码"), [a, L] = F(!1), G = ee(null), C = E(() => {
    G.current !== null && (clearInterval(G.current), G.current = null);
  }, []), K = E(async () => {
    C(), L(!0), l("正在生成登录二维码…");
    try {
      const c = await z.qrGenerate();
      if (!c.ok || !c.url || !c.qrcodeKey) {
        l(c.error || "生成二维码失败，请重试"), S(""), s("");
        return;
      }
      S(c.url), s(c.qrcodeKey), l("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      L(!1);
    }
  }, [C]);
  de(() => {
    if (!e) {
      C();
      return;
    }
    return i.loggedIn || K(), C;
  }, [e, i.loggedIn, K, C]), de(() => {
    if (!(!e || i.loggedIn || !w))
      return C(), G.current = setInterval(async () => {
        const c = await z.qrPoll(w);
        if (!(!c.ok && c.code === -1))
          if (c.code === 0) {
            C();
            const J = c.profile || await z.userProfile();
            h(J.loggedIn ? J : { loggedIn: !0, name: "B站用户" }), y("哔哩哔哩账号登录成功"), d();
          } else c.code === 86090 ? l("已扫码，请在手机上点击确认登录") : c.code === 86038 && (l("二维码已过期，请点击刷新二维码"), C());
      }, 2e3), C;
  }, [e, i.loggedIn, w, C, h, d, y]);
  const q = E(async () => {
    await z.logout(), h({ loggedIn: !1 }), y("已退出哔哩哔哩登录");
  }, [h, y]);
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
          i.avatar ? /* @__PURE__ */ t("img", { className: "bili-login-avatar", src: ke(i.avatar), alt: i.name || "用户" }) : /* @__PURE__ */ t("div", { className: "bili-login-avatar is-placeholder" }),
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
        /* @__PURE__ */ b(we, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(dt, {}), onSelect: () => void q(), children: "退出当前账号" }),
          /* @__PURE__ */ t(W, { variant: "solid", autoFocus: !0, onSelect: d, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ b("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ t("div", { className: "bili-qr-box", children: p ? /* @__PURE__ */ t(Oi, { value: p, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ t("div", { className: "bili-qr-placeholder t-caption", children: a ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ b("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ t("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ t("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ b(we, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ t(W, { variant: "solid", icon: /* @__PURE__ */ t(Mi, {}), autoFocus: !0, onSelect: () => void K(), children: "刷新二维码" }),
            /* @__PURE__ */ t(W, { variant: "glass", onSelect: d, children: "稍后再说" })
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
  onOpenUpSpace: y,
  onRequireLogin: p,
  onPatchDetail: S
}) => {
  var Ne, fe, Re;
  const { toast: w } = ze(), s = e.detail, n = s == null ? void 0 : s.video, l = s == null ? void 0 : s.owner, a = s == null ? void 0 : s.relation, [L, G] = F("3"), [C, K] = F(!1), [q, c] = F(null), [J, R] = F([]), [U, D] = F(1), [ae, P] = F(!1), [A, $] = F(!1);
  de(() => {
    var u;
    (u = s == null ? void 0 : s.commentCursor) != null && u.mode && G(s.commentCursor.mode === 2 ? "2" : "3");
  }, [(Ne = s == null ? void 0 : s.video) == null ? void 0 : Ne.bvid, (fe = s == null ? void 0 : s.commentCursor) == null ? void 0 : fe.mode]);
  const j = E(async () => {
    if (!(n != null && n.bvid)) return;
    const u = !(a != null && a.liked), k = await z.likeVideo(n.bvid, u);
    if (k.needLogin) {
      p();
      return;
    }
    k.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: u }
    })), w(u ? "已点赞支持 UP 主" : "已取消点赞")) : w(k.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, a == null ? void 0 : a.liked, p, S, w]), Q = E(async () => {
    if (!(n != null && n.bvid)) return;
    const u = await z.coinVideo(n.bvid, 1);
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
  }, [n == null ? void 0 : n.bvid, p, S, w]), H = E(async () => {
    if (!(n != null && n.aid)) return;
    const u = !(a != null && a.favorited), k = await z.favVideo(n.aid, u);
    if (k.needLogin) {
      p();
      return;
    }
    k.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: u }
    })), w(u ? "已加入默认收藏夹" : "已取消收藏")) : w(k.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, a == null ? void 0 : a.favorited, p, S, w]), X = E(async () => {
    if (!(n != null && n.bvid)) return;
    const u = await z.tripleVideo(n.bvid);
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
  }, [n == null ? void 0 : n.bvid, p, S, w]), ue = E(async () => {
    if (!(l != null && l.mid)) return;
    const u = !(a != null && a.following), k = await z.followUser(l.mid, u);
    if (k.needLogin) {
      p();
      return;
    }
    k.ok ? (S((I) => ({
      ...I,
      relation: { ...I.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: u },
      owner: I.owner ? { ...I.owner, following: u } : I.owner
    })), w(u ? `已关注 ${l.name}` : `已取消关注 ${l.name}`)) : w(k.error || "操作失败");
  }, [l == null ? void 0 : l.mid, l == null ? void 0 : l.name, a == null ? void 0 : a.following, p, S, w]), ge = E(
    async (u) => {
      if (!(n != null && n.aid)) return;
      const k = u === "2" ? 2 : 3;
      G(u), K(!0);
      try {
        const I = await z.videoComments({ oid: n.aid, mode: k, page: 1 });
        I.ok && S((ye) => ({
          ...ye,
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
        K(!1);
      }
    },
    [n == null ? void 0 : n.aid, S]
  ), Ie = E(async () => {
    var u;
    if (!(!(n != null && n.aid) || !((u = s == null ? void 0 : s.commentCursor) != null && u.hasMore) || C)) {
      K(!0);
      try {
        const k = s.commentCursor, I = await z.videoComments({
          oid: n.aid,
          mode: k.mode,
          page: k.nextPage,
          nextOffset: k.nextOffset,
          sessionId: k.sessionId
        });
        I.ok && S((ye) => {
          const he = ye.comments || [], Ae = new Set(he.map((se) => se.id));
          return {
            ...ye,
            comments: [...he, ...I.comments.filter((se) => !Ae.has(se.id))],
            totalComments: I.totalCount || ye.totalComments,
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
        K(!1);
      }
    }
  }, [n == null ? void 0 : n.aid, s == null ? void 0 : s.commentCursor, C, S]), g = E(
    async (u) => {
      var k;
      if (c(u), R(u.subReplies || []), D(1), P(u.subCount > (((k = u.subReplies) == null ? void 0 : k.length) || 0)), !(!(n != null && n.aid) || !u.id)) {
        $(!0);
        try {
          const I = await z.commentReplies({ oid: n.aid, rpid: u.id, page: 1 });
          I.ok && (R(I.replies), P(I.hasMore));
        } finally {
          $(!1);
        }
      }
    },
    [n == null ? void 0 : n.aid]
  ), B = E(async () => {
    if (!(n != null && n.aid) || !(q != null && q.id) || !ae || A) return;
    const u = U + 1;
    $(!0);
    try {
      const k = await z.commentReplies({ oid: n.aid, rpid: q.id, page: u });
      k.ok && (D(u), P(k.hasMore), R((I) => {
        const ye = new Set(I.map((he) => he.id));
        return [...I, ...k.replies.filter((he) => !ye.has(he.id))];
      }));
    } finally {
      $(!1);
    }
  }, [n == null ? void 0 : n.aid, q == null ? void 0 : q.id, ae, A, U]);
  if (e.loading && !n)
    return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!s || !s.ok || !n)
    return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ t("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), autoFocus: !0, onSelect: i, children: "返回" }) }),
      /* @__PURE__ */ t("div", { className: "bili-empty-state t-callout", children: e.error || (s == null ? void 0 : s.error) || "获取视频详情失败" })
    ] });
  const m = ke(n.backdrop || n.cover), Y = li(s), xe = Array.isArray(s.related) ? s.related : [], ve = Array.isArray(s.comments) ? s.comments : [], pe = n.stat, oe = Array.isArray(n.tags) ? n.tags : [];
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      m && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: m, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ b(si, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ b("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), onSelect: i, children: "返回" }),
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
          pe && /* @__PURE__ */ b(He, { children: [
            /* @__PURE__ */ b("span", { children: [
              be(pe.view ?? 0),
              " 播放"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              be(pe.danmaku ?? 0),
              " 弹幕"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              be(pe.like ?? 0),
              " 点赞"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              be(pe.coin ?? 0),
              " 投币"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              be(pe.favorite ?? 0),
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
              onSelect: () => l.mid > 0 && y(l.mid, l.name),
              children: /* @__PURE__ */ b("div", { className: "bili-up-card-inner", children: [
                l.avatar ? /* @__PURE__ */ t("img", { className: "bili-up-avatar", src: ke(l.avatar), alt: l.name }) : /* @__PURE__ */ t("div", { className: "bili-up-avatar is-placeholder" }),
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
            W,
            {
              variant: a != null && a.following ? "glass" : "solid",
              icon: a != null && a.following ? /* @__PURE__ */ t(ci, {}) : /* @__PURE__ */ t(di, {}),
              onSelect: () => void ue(),
              children: a != null && a.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ b(we, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ t(W, { variant: "solid", size: "lg", icon: /* @__PURE__ */ t(Ci, {}), autoFocus: !0, onSelect: () => d(s), children: "立即播放" }),
          s.kind === "ugc" && /* @__PURE__ */ b(He, { children: [
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                size: "lg",
                active: !!(a != null && a.liked && ((a == null ? void 0 : a.coinCount) || 0) > 0 && (a != null && a.favorited)),
                icon: /* @__PURE__ */ t(ri, {}),
                onSelect: () => void X(),
                children: "一键三连"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: !!(a != null && a.liked),
                icon: /* @__PURE__ */ t(ni, {}),
                onSelect: () => void j(),
                children: a != null && a.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: ((a == null ? void 0 : a.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ t(Ii, {}),
                onSelect: () => void Q(),
                children: ((a == null ? void 0 : a.coinCount) || 0) > 0 ? `已投 ${a == null ? void 0 : a.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ t(
              W,
              {
                variant: "glass",
                active: !!(a != null && a.favorited),
                icon: /* @__PURE__ */ t(wi, {}),
                onSelect: () => void H(),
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
          onSelect: () => d(s, u),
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
          image: ke(u.cover),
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
            be(s.totalComments || ve.length),
            "）"
          ] }),
          /* @__PURE__ */ t(
            Ze,
            {
              id: "bili-comment-sort",
              items: kt,
              value: L,
              onChange: (u) => void ge(u),
              variant: "pill"
            }
          )
        ] }),
        ve.length > 0 ? /* @__PURE__ */ b(He, { children: [
          /* @__PURE__ */ t(we, { id: "bili-comments-grid", className: "bili-comments-grid", children: ve.map((u) => /* @__PURE__ */ b(
            ei,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${u.user}: ${u.message}`,
              onSelect: () => void g(u),
              children: [
                /* @__PURE__ */ b("div", { className: "bili-comment-top", children: [
                  u.avatar ? /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: ke(u.avatar), alt: u.user }) : /* @__PURE__ */ t("div", { className: "bili-comment-avatar is-placeholder" }),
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
          ((Re = s.commentCursor) == null ? void 0 : Re.hasMore) && /* @__PURE__ */ t(we, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void Ie(), children: C ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-caption bili-secondary", children: s.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ t(
      oi,
      {
        id: "bili-comment-replies",
        open: q !== null,
        onClose: () => c(null),
        title: q ? `${q.user} 的评论` : "评论详情",
        subtitle: q ? `${be(q.likeCount)} 赞 · ${q.subCount} 条回复` : void 0,
        size: "tall",
        children: q && /* @__PURE__ */ b("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ t("div", { className: "bili-reply-root", children: /* @__PURE__ */ t("p", { className: "t-callout", children: q.message }) }),
          /* @__PURE__ */ t("div", { className: "bili-reply-list", children: J.map((u, k) => /* @__PURE__ */ b("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ b("div", { className: "bili-reply-head", children: [
              u.avatar && /* @__PURE__ */ t("img", { className: "bili-comment-avatar", src: ke(u.avatar), alt: u.user }),
              /* @__PURE__ */ t("span", { className: "t-caption bili-comment-user", children: u.user }),
              /* @__PURE__ */ b("span", { className: "t-footnote bili-secondary", children: [
                be(u.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ t("p", { className: "t-body bili-reply-msg", children: u.message })
          ] }, u.id || `sr-${k}`)) }),
          ae && /* @__PURE__ */ t(we, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", autoFocus: !0, onSelect: () => void B(), children: A ? "加载回复中…" : "加载更多楼中楼回复" }) })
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
  onFollowSynced: y,
  onRequireLogin: p
}) => {
  var A;
  const { toast: S } = ze(), [w, s] = F("pubdate"), [n, l] = F(null), [a, L] = F([]), [G, C] = F(1), [K, q] = F(!1), [c, J] = F(!0), R = ee(0), U = ee(!0);
  de(() => (U.current = !0, () => {
    U.current = !1, R.current += 1;
  }), []);
  const D = E(
    async ($, j, Q) => {
      const H = ++R.current;
      Q || (L([]), C(1), q(!1)), J(!0);
      try {
        const X = await z.upSpace({ mid: e, name: i, order: $, page: j });
        if (!U.current || H !== R.current) return;
        if (X.ok) {
          X.profile && l(X.profile);
          const ue = X.videos || [];
          C(j), q(!!X.hasMore), L((ge) => {
            if (!Q) return ue;
            const Ie = new Set(ge.map((g) => g.id));
            return [...ge, ...ue.filter((g) => !Ie.has(g.id))];
          });
        }
      } catch {
        if (!U.current || H !== R.current) return;
      } finally {
        U.current && H === R.current && J(!1);
      }
    },
    [e, i]
  );
  de(() => {
    D(w, 1, !1);
  }, [w, D]);
  const ae = E(async () => {
    const $ = !((n == null ? void 0 : n.following) ?? !1), j = await z.followUser(e, $);
    if (U.current) {
      if (j.needLogin) {
        p();
        return;
      }
      j.ok ? (l((Q) => Q && { ...Q, following: $ }), y(e, $), S($ ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : S(j.error || "操作失败");
    }
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, y, p, S]), P = ke((n == null ? void 0 : n.banner) || ((A = a[0]) == null ? void 0 : A.backdrop) || "");
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      P && /* @__PURE__ */ t("img", { className: "bili-backdrop-img is-detail", src: P, alt: "" }),
      /* @__PURE__ */ t("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ b(si, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ b("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ t(W, { variant: "glass", icon: /* @__PURE__ */ t(qe, {}), onSelect: d, children: "返回" }),
        /* @__PURE__ */ t(
          Ze,
          {
            id: "bili-space-sort",
            items: wt,
            value: w,
            onChange: ($) => s($),
            variant: "pill"
          }
        )
      ] }),
      /* @__PURE__ */ b("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ b("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ t("img", { className: "bili-space-avatar", src: ke(n.avatar), alt: n.name }) : /* @__PURE__ */ t("div", { className: "bili-space-avatar is-placeholder" }),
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
        /* @__PURE__ */ t(we, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ t(
          W,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ t(ci, {}) : /* @__PURE__ */ t(di, {}),
            autoFocus: !0,
            onSelect: () => void ae(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      c && a.length === 0 ? /* @__PURE__ */ t("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : a.length > 0 ? /* @__PURE__ */ b(He, { children: [
        /* @__PURE__ */ t(ai, { id: "bili-space-grid", columns: 4, children: a.map(($) => /* @__PURE__ */ t(
          je,
          {
            aspect: "landscape",
            image: ke($.cover),
            title: $.title,
            subtitle: [$.view ? `${be($.view)}播放` : "", $.duration].filter(Boolean).join(" · "),
            badge: $.duration,
            onSelect: () => h($)
          },
          $.id
        )) }),
        K && /* @__PURE__ */ t(we, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ t(W, { variant: "glass", onSelect: () => void D(w, G + 1, !0), children: c ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ t("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function Nt({
  items: e,
  currentTime: i,
  enabled: d,
  halfScreen: h,
  maxLanesFull: y = 10,
  maxLanesHalf: p = 5,
  scrollDurationSec: S = 7.8
}) {
  if (!d || !Array.isArray(e) || e.length === 0) return [];
  const w = Math.max(0, Number(i || 0)), s = h ? Math.max(1, p) : Math.max(1, y), n = 5, a = (h ? 40 : 74) / s, L = Math.max(0, w - S), G = w + 0.08, C = new Array(s).fill(-1), K = new Array(Math.max(2, Math.floor(s / 2))).fill(-1), q = [], c = Math.max(0, L - S);
  for (let J = 0; J < e.length; J += 1) {
    const R = e[J];
    if (R.timeSec < c) continue;
    if (R.timeSec > G) break;
    const U = R.mode === 4 || R.mode === 5, D = U ? 4 : S, ae = R.timeSec <= w + 0.08 && R.timeSec + D >= w;
    let P = 0;
    if (U) {
      let Q = 0;
      for (let H = 0; H < K.length; H += 1) {
        if (K[H] <= R.timeSec) {
          Q = H;
          break;
        }
        K[H] < K[Q] && (Q = H);
      }
      K[Q] = R.timeSec + 3.8, P = R.mode === 4 && !h ? Math.max(0, s - 1 - Q) : Q;
    } else {
      const Q = Math.min(2.6, Math.max(1.2, R.text.length * 0.14));
      let H = -1;
      for (let X = 0; X < s; X += 1)
        if (C[X] <= R.timeSec) {
          H = X;
          break;
        }
      if (H === -1) {
        if (ae)
          continue;
        H = J % s;
      }
      C[H] = R.timeSec + Q, P = H;
    }
    if (!ae) continue;
    const A = Math.max(0, w - R.timeSec), $ = Math.min(1, A / D), j = Number((n + P * a).toFixed(2));
    q.push({
      id: R.id,
      text: R.text,
      colorHex: R.colorHex || "#ffffff",
      mode: R.mode,
      lane: P,
      totalLanes: s,
      topPercent: j,
      progress: $,
      durationSec: D
    });
  }
  return q;
}
function Ct(e, i) {
  if (e.isActive === !1) return null;
  const d = typeof e.currentTime == "number" ? e.currentTime : e.position, h = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, y = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof d == "number" ? d : i,
    paused: h,
    rate: Math.max(0.25, y)
  };
}
const Mt = ({
  items: e,
  currentTime: i,
  enabled: d,
  halfScreen: h,
  mediaKey: y
}) => {
  const [p, S] = F(i), w = ee({
    mediaTime: i,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), s = ee({ value: i, changedAt: Date.now() });
  de(() => {
    const l = typeof performance < "u" ? performance.now() : Date.now();
    w.current = {
      mediaTime: i,
      perfMs: l,
      paused: !1,
      rate: 1
    }, s.current = { value: i, changedAt: Date.now() }, S(i);
  }, [y]), de(() => {
    if (Ge())
      return gi.onPlayerTick((l) => {
        const a = Ct(l, w.current.mediaTime);
        if (!a) return;
        const L = typeof performance < "u" ? performance.now() : Date.now();
        w.current = {
          mediaTime: a.mediaTime,
          perfMs: L,
          paused: a.paused,
          rate: a.rate
        };
      });
  }, []), de(() => {
    if (Ge()) return;
    const l = typeof performance < "u" ? performance.now() : Date.now(), a = Date.now(), L = s.current;
    Math.abs(i - L.value) > 0.02 && (s.current = { value: i, changedAt: a }, w.current = {
      mediaTime: i,
      perfMs: l,
      paused: !1,
      rate: w.current.rate
    });
  }, [i]), de(() => {
    if (!d || e.length === 0) return;
    let l = 0;
    const a = () => {
      const L = typeof performance < "u" ? performance.now() : Date.now(), G = w.current;
      let C = G.paused;
      !Ge() && Date.now() - s.current.changedAt > 650 && (C = !0);
      const K = C ? 0 : Math.max(0, (L - G.perfMs) / 1e3) * G.rate;
      S(G.mediaTime + K), l = requestAnimationFrame(a);
    };
    return l = requestAnimationFrame(a), () => cancelAnimationFrame(l);
  }, [d, e.length]);
  const n = Ce(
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
        const L = 102 - l.progress * 144;
        return /* @__PURE__ */ t(
          "span",
          {
            className: "bili-dm-item is-scroll",
            style: {
              top: `${l.topPercent}%`,
              color: l.colorHex,
              transform: `translate3d(${L.toFixed(3)}vw, 0, 0)`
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
  var p, S, w, s, n, l;
  const d = e.page || 1, h = li(i), y = d > 1 ? (p = h.find((a) => a.page === d)) == null ? void 0 : p.cid : void 0;
  return {
    bvid: e.bvid || ((S = i == null ? void 0 : i.video) == null ? void 0 : S.bvid) || "",
    aid: e.aid || ((w = i == null ? void 0 : i.video) == null ? void 0 : w.aid) || 0,
    cid: e.cid || y || (d <= 1 ? (s = i == null ? void 0 : i.video) == null ? void 0 : s.cid : 0) || 0,
    epId: e.epId || ((n = i == null ? void 0 : i.video) == null ? void 0 : n.epId) || "",
    seasonId: e.seasonId || ((l = i == null ? void 0 : i.video) == null ? void 0 : l.seasonId) || ""
  };
}
const At = ({
  detail: e,
  target: i,
  onBack: d,
  onSwitchEpisodeOrVideo: h,
  onOpenUpSpace: y,
  onRequireLogin: p,
  onPatchDetail: S,
  actionHandleRef: w
}) => {
  const { toast: s } = ze(), [n, l] = qi(Ye), a = n.danmakuEnabled, L = n.danmakuHalfScreen, G = n.preferredQn || 80, C = _t(i), [K, q] = F({ key: C, data: null, loading: !0, error: null }), c = K.key === C ? K.data : null, J = K.key === C ? K.loading : !0, R = K.key === C ? K.error : null, [U, D] = F([]), ae = E((o) => o.startSeconds && o.startSeconds > 0 ? Math.floor(o.startSeconds) : !o.epId && !o.bvid && !o.seasonId && !o.aid && !o.cid ? 0 : Qi({
    bvid: o.bvid,
    aid: o.aid,
    cid: o.cid,
    epId: o.epId,
    seasonId: o.seasonId,
    page: o.page
  }), []), [P, A] = F(() => ({
    key: C,
    sec: ae(i)
  })), $ = P.key === C ? P.sec : ae(i), [j, Q] = F($), H = ee($), X = ee(0), ue = ee(0), ge = ee(0), Ie = ee(Ji()), g = e == null ? void 0 : e.video, B = e == null ? void 0 : e.owner, m = e == null ? void 0 : e.relation, Y = Ce(() => li(e), [e]), xe = (e == null ? void 0 : e.related) || [], ve = ee({
    streamKey: "",
    title: "",
    hasRealTitle: !1
  }), pe = ee(0), oe = i.page || 1, Ne = Ce(
    () => {
      var o;
      return oe > 1 ? (o = Y.find((v) => v.page === oe)) == null ? void 0 : o.cid : void 0;
    },
    [oe, Y]
  ), fe = Ce(
    () => ({
      bvid: i.bvid || (c == null ? void 0 : c.bvid) || (g == null ? void 0 : g.bvid) || "",
      aid: i.aid || (c == null ? void 0 : c.aid) || (g == null ? void 0 : g.aid) || 0,
      cid: i.cid || (c == null ? void 0 : c.cid) || Ne || (oe <= 1 ? g == null ? void 0 : g.cid : 0) || 0,
      epId: i.epId || (c == null ? void 0 : c.epId) || (g == null ? void 0 : g.epId) || "",
      seasonId: i.seasonId || (g == null ? void 0 : g.seasonId) || ""
    }),
    [
      i.bvid,
      i.aid,
      i.cid,
      i.epId,
      i.seasonId,
      oe,
      Ne,
      c == null ? void 0 : c.bvid,
      c == null ? void 0 : c.aid,
      c == null ? void 0 : c.cid,
      c == null ? void 0 : c.epId,
      g == null ? void 0 : g.bvid,
      g == null ? void 0 : g.aid,
      g == null ? void 0 : g.cid,
      g == null ? void 0 : g.epId,
      g == null ? void 0 : g.seasonId
    ]
  ), Re = ee(fe);
  Re.current = fe;
  const u = ee({
    streamKey: C,
    page: oe,
    ids: fe,
    video: g,
    ownerName: B == null ? void 0 : B.name,
    durationSec: (c == null ? void 0 : c.duration) || 0,
    timeSec: $,
    actualDurationSec: 0,
    flushedAtSec: null
  });
  de(() => {
    u.current.streamKey === C && (u.current.ids = fe, u.current.video = g, u.current.ownerName = B == null ? void 0 : B.name, u.current.durationSec = (c == null ? void 0 : c.duration) || 0);
  }, [C, fe, g, B == null ? void 0 : B.name, c == null ? void 0 : c.duration]);
  const k = fe.bvid, I = fe.aid, ye = fe.cid, he = fe.epId, Ae = E(
    async (o, v) => {
      const _ = ++pe.current, me = Re.current;
      q((Z) => ({
        key: C,
        data: Z.key === C ? Z.data : null,
        loading: !0,
        error: null
      }));
      try {
        const Z = await z.playUrl({
          bvid: me.bvid || void 0,
          aid: me.aid || void 0,
          cid: me.cid || void 0,
          epId: me.epId || void 0,
          seasonId: me.seasonId || void 0,
          url: i.url || void 0,
          page: i.page || 1,
          qn: o
        });
        if (_ !== pe.current) return;
        if (!Z.ok || !Z.videoUrl) {
          q({
            key: C,
            data: null,
            loading: !1,
            error: Z.error || "无法解析该视频播放地址"
          });
          return;
        }
        if (typeof v == "number" && A({ key: C, sec: Math.max(0, Math.floor(v)) }), q({ key: C, data: Z, loading: !1, error: null }), Z.cid) {
          const Be = await z.danmaku({ cid: Z.cid });
          _ === pe.current && Be.ok && Array.isArray(Be.items) && D(Be.items);
        }
      } finally {
        _ === pe.current && q(
          (Z) => Z.key === C && Z.loading ? { ...Z, loading: !1 } : Z
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [C]
  ), se = E((o, v = !0) => {
    const { ids: _, page: me, video: Z, ownerName: Be, durationSec: Ai, timeSec: Qe, actualDurationSec: Pi, flushedAtSec: ui } = o, Xe = Math.floor(Number(Qe) || 0);
    if (!(v && ui !== null && Xe === ui) && (_.aid && _.cid && Qe > 0 && (v && (o.flushedAtSec = Xe), Ie.current.report(_.aid, _.cid, Qe, v)), Z && Qe > 2)) {
      const pi = Je({ ..._, page: me });
      pi && mi({
        id: pi,
        bvid: _.bvid || void 0,
        cid: _.cid || void 0,
        page: me > 1 ? me : void 0,
        epId: _.epId || void 0,
        url: Z.url,
        title: Z.title,
        author: Be,
        cover: Z.cover,
        progressSec: Xe,
        durationSec: Math.floor(Pi || Ai || 0),
        updatedAt: Date.now()
      });
    }
  }, []), Se = E(
    (o = !0) => {
      se(u.current, o);
    },
    [se]
  );
  de(() => {
    var v;
    const o = ae(i);
    return Ie.current.reset(), H.current = o, X.current = 0, ue.current = 0, ge.current = 0, u.current = {
      streamKey: C,
      page: i.page || 1,
      ids: xt(i, e),
      video: e == null ? void 0 : e.video,
      ownerName: (v = e == null ? void 0 : e.owner) == null ? void 0 : v.name,
      durationSec: 0,
      timeSec: o,
      actualDurationSec: 0,
      flushedAtSec: null
    }, A({ key: C, sec: o }), Q(o), D([]), Ae(G), () => {
      se(u.current, !0);
    };
  }, [C]);
  const Oe = E((o, v) => {
    H.current = o, v > 0 && (X.current = v);
    const _ = u.current;
    _.timeSec = o, _.flushedAtSec = null, v > 0 && (_.actualDurationSec = v);
    const me = Date.now();
    me - ge.current >= 220 && (ge.current = me, Q(o));
    const Z = _.ids;
    if (Z.aid && Z.cid && Ie.current.report(Z.aid, Z.cid, o, !1), _.video && me - ue.current >= 5e3 && o > 2) {
      ue.current = me;
      const Be = Je({ ...Z, page: _.page });
      Be && mi({
        id: Be,
        bvid: Z.bvid || void 0,
        cid: Z.cid || void 0,
        page: _.page > 1 ? _.page : void 0,
        epId: Z.epId || void 0,
        url: _.video.url,
        title: _.video.title,
        author: _.ownerName,
        cover: _.video.cover,
        progressSec: Math.floor(o),
        durationSec: Math.floor(v || _.durationSec || 0),
        updatedAt: me
      });
    }
  }, []), Pe = E(() => {
    const o = !a;
    return l((v) => ({ ...v, danmakuEnabled: o })), s(o ? "弹幕已开启" : "弹幕已关闭"), o;
  }, [a, l, s]), $e = E(() => {
    const o = !L;
    return l((v) => ({ ...v, danmakuHalfScreen: o })), s(o ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), o;
  }, [L, l, s]), Ue = E(
    async (o, v) => {
      l((_) => ({ ..._, preferredQn: o })), s(`正在切换至 ${v}…`), await Ae(o, H.current);
    },
    [l, s, Ae]
  ), Fe = E(async () => {
    if (!k) return;
    const o = !(m != null && m.liked), v = await z.likeVideo(k, o);
    if (v.needLogin) {
      p();
      return;
    }
    v.ok ? (S((_) => ({
      ..._,
      relation: { ..._.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: o }
    })), s(o ? "已点赞支持 UP 主" : "已取消点赞")) : s(v.error || "点赞失败");
  }, [k, m == null ? void 0 : m.liked, p, S, s]), r = E(async () => {
    if (!k) return;
    const o = await z.coinVideo(k, 1);
    if (o.needLogin) {
      p();
      return;
    }
    o.ok ? (S((v) => {
      var _;
      return {
        ...v,
        relation: {
          ...v.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((_ = v.relation) == null ? void 0 : _.coinCount) || 0) + 1)
        }
      };
    }), s("投币成功 +1")) : s(o.error || "投币失败");
  }, [k, p, S, s]), x = E(async () => {
    if (!I) return;
    const o = !(m != null && m.favorited), v = await z.favVideo(I, o);
    if (v.needLogin) {
      p();
      return;
    }
    v.ok ? (S((_) => ({
      ..._,
      relation: { ..._.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: o }
    })), s(o ? "已收藏" : "已取消收藏")) : s(v.error || "收藏失败");
  }, [I, m == null ? void 0 : m.favorited, p, S, s]), f = E(async () => {
    if (!k) return;
    const o = await z.tripleVideo(k);
    if (o.needLogin) {
      p();
      return;
    }
    o.ok ? (S((v) => {
      var _;
      return {
        ...v,
        relation: {
          ...v.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((_ = v.relation) == null ? void 0 : _.coinCount) || 0),
          favorited: !0
        }
      };
    }), s("⚡ 一键三连成功！")) : s(o.error || "一键三连失败");
  }, [k, p, S, s]), M = E(async () => {
    if (!(B != null && B.mid)) return;
    const o = !(m != null && m.following), v = await z.followUser(B.mid, o);
    if (v.needLogin) {
      p();
      return;
    }
    v.ok ? (S((_) => ({
      ..._,
      relation: { ..._.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: o },
      owner: _.owner ? { ..._.owner, following: o } : _.owner
    })), s(o ? `已关注 ${B.name}` : `已取消关注 ${B.name}`)) : s(v.error || "操作失败");
  }, [B == null ? void 0 : B.mid, B == null ? void 0 : B.name, m == null ? void 0 : m.following, p, S, s]), N = Ce(() => {
    var v;
    const o = (v = c == null ? void 0 : c.qualities) == null ? void 0 : v.find((_) => _.qn === c.currentQn);
    return (o == null ? void 0 : o.label) || (c != null && c.currentQn ? `${c.currentQn}P` : "高清");
  }, [c]);
  de(() => {
    if (w)
      return w.current = {
        toggleDanmaku: Pe,
        toggleHalfScreen: $e,
        setQualityByLabel: async (o) => {
          const _ = ((c == null ? void 0 : c.qualities) || []).find((me) => me.label.toLowerCase().includes(o.toLowerCase()));
          return _ ? (await Ue(_.qn, _.label), !0) : !1;
        },
        like: Fe,
        triple: f,
        getSnapshot: () => ({
          title: (g == null ? void 0 : g.title) || i.title || "",
          bvid: k,
          cid: (c == null ? void 0 : c.cid) || ye,
          currentQn: c == null ? void 0 : c.currentQn,
          qualities: ((c == null ? void 0 : c.qualities) || []).map((o) => o.label),
          danmakuEnabled: a,
          danmakuHalfScreen: L,
          currentTime: Math.floor(H.current)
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
    f,
    g == null ? void 0 : g.title,
    i.title,
    k,
    ye,
    a,
    L
  ]);
  const T = Ce(() => {
    if (Y.length === 0) return -1;
    if (he) {
      const v = Y.findIndex((_) => _.epId === he || _.id === `ep${he}`);
      if (v >= 0) return v;
    }
    if (oe > 1) {
      const v = Y.findIndex((_) => _.page === oe);
      if (v >= 0) return v;
    }
    const o = Y.findIndex((v) => ye && v.cid === ye || k && v.bvid === k);
    return o >= 0 ? o : 0;
  }, [Y, he, oe, ye, k]), ie = Ce(() => {
    if (Y.length !== 0)
      return Y.map((o, v) => ({
        id: o.id,
        title: o.title,
        subtitle: o.badge || o.duration,
        duration: o.durationSec,
        active: v === T,
        onSelect: () => {
          Se(!0), h({
            bvid: o.bvid || k,
            aid: o.aid || I,
            cid: o.cid,
            epId: o.epId,
            seasonId: i.seasonId || (g == null ? void 0 : g.seasonId),
            url: o.url,
            page: o.page,
            title: o.title
          });
        }
      }));
  }, [Y, T, Se, h, k, I, i.seasonId, g == null ? void 0 : g.seasonId]), te = Ce(() => {
    if (T < 0 || T + 1 >= Y.length) return;
    const o = Y[T + 1];
    return {
      title: o.title,
      subtitle: o.badge || "下一集",
      onPlayNext: () => {
        Se(!0), h({
          bvid: o.bvid || k,
          aid: o.aid || I,
          cid: o.cid,
          epId: o.epId,
          seasonId: i.seasonId || (g == null ? void 0 : g.seasonId),
          url: o.url,
          page: o.page,
          title: o.title
        });
      }
    };
  }, [T, Y, Se, h, k, I, i.seasonId, g == null ? void 0 : g.seasonId]), ce = Ce(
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
        label: L ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ t(ft, {}),
        active: L,
        onSelect: () => {
          $e();
        }
      },
      {
        id: "bili-like",
        label: m != null && m.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ t(ni, {}),
        active: !!(m != null && m.liked),
        onSelect: () => {
          Fe();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ t(ri, {}),
        active: !!(m != null && m.liked && ((m == null ? void 0 : m.coinCount) || 0) > 0 && (m != null && m.favorited)),
        onSelect: () => {
          f();
        }
      }
    ],
    [
      a,
      L,
      m == null ? void 0 : m.liked,
      m == null ? void 0 : m.coinCount,
      m == null ? void 0 : m.favorited,
      Pe,
      $e,
      Fe,
      f
    ]
  ), _e = Ce(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer: o }) => /* @__PURE__ */ b("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ t(Ee, { title: "清晰度与音画规格", footer: "高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）", children: ((c == null ? void 0 : c.qualities) || []).map((v) => /* @__PURE__ */ t(
            Ve,
            {
              title: v.label,
              subtitle: [v.hdr ? "HDR" : "", v.dolby ? "杜比音效" : "", v.codecs || ""].filter(Boolean).join(" · ") || void 0,
              value: v.qn === (c == null ? void 0 : c.currentQn) ? "当前" : v.available === !1 ? "需登录/会员" : void 0,
              checked: v.qn === (c == null ? void 0 : c.currentQn),
              onSelect: () => {
                o(), Ue(v.qn, v.label);
              }
            },
            v.qn
          )) }),
          /* @__PURE__ */ b(Ee, { title: "弹幕显示设置", children: [
            /* @__PURE__ */ t(fi, { title: "开启实时弹幕", checked: a, onToggle: () => Pe() }),
            /* @__PURE__ */ t(
              fi,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: L,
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
                icon: /* @__PURE__ */ t(ri, {}),
                checked: !!(m != null && m.liked && ((m == null ? void 0 : m.coinCount) || 0) > 0 && (m != null && m.favorited)),
                onSelect: () => void f()
              }
            ),
            /* @__PURE__ */ t(
              Ve,
              {
                title: m != null && m.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ t(ni, {}),
                checked: !!(m != null && m.liked),
                onSelect: () => void Fe()
              }
            ),
            /* @__PURE__ */ t(
              Ve,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ t(Ii, {}),
                value: m != null && m.coinCount ? `已投 ${m.coinCount} 枚` : void 0,
                onSelect: () => void r()
              }
            ),
            /* @__PURE__ */ t(
              Ve,
              {
                title: m != null && m.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ t(wi, {}),
                checked: !!(m != null && m.favorited),
                onSelect: () => void x()
              }
            )
          ] }),
          B && B.mid > 0 && /* @__PURE__ */ b(Ee, { title: "UP 主", children: [
            /* @__PURE__ */ t(
              Ve,
              {
                title: m != null && m.following ? `已关注 ${B.name}` : `关注 ${B.name}`,
                subtitle: `${be(B.fans)} 粉丝`,
                icon: m != null && m.following ? /* @__PURE__ */ t(ci, {}) : /* @__PURE__ */ t(di, {}),
                checked: !!(m != null && m.following),
                onSelect: () => void M()
              }
            ),
            /* @__PURE__ */ t(
              Ve,
              {
                title: `进入 ${B.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  o(), Se(!0), y(B.mid, B.name);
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
          render: ({ closeDrawer: o }) => /* @__PURE__ */ t("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ t(Ee, { title: "接下来播放推荐", children: xe.slice(0, 12).map((v) => /* @__PURE__ */ t(
            Ve,
            {
              title: v.title,
              subtitle: [v.author, v.view ? `${be(v.view)}播放` : "", v.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                o(), Se(!0), h({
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
      c == null ? void 0 : c.qualities,
      c == null ? void 0 : c.currentQn,
      a,
      L,
      m,
      B,
      xe,
      Ue,
      Pe,
      $e,
      f,
      Fe,
      r,
      x,
      M,
      Se,
      y,
      h
    ]
  ), Te = J || !(c != null && c.videoUrl);
  if (Ti(() => (Se(!0), d(), !0), Te), Te)
    return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ b("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ t("div", { className: "t-title3", children: J ? "正在准备硬解播放流…" : R || "播放准备失败" }),
      /* @__PURE__ */ b("p", { className: "t-body bili-secondary", children: [
        (g == null ? void 0 : g.title) || i.title || k || "哔哩哔哩视频",
        $ > 0 ? ` · 将从 ${Wi($)} 续播` : ""
      ] }),
      /* @__PURE__ */ b(we, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !J && /* @__PURE__ */ t(W, { variant: "solid", autoFocus: !0, onSelect: () => void Ae(G), children: "重试解析" }),
        /* @__PURE__ */ t(
          W,
          {
            variant: "glass",
            icon: /* @__PURE__ */ t(qe, {}),
            autoFocus: J,
            onSelect: () => {
              Se(!0), d();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const V = T >= 0 ? Y[T] : null, O = (g == null ? void 0 : g.title) || i.title || "", ne = !!O, Me = V && Y.length > 1 ? `${O || k || "哔哩哔哩"} · ${V.title}` : O || k || "哔哩哔哩";
  (ve.current.streamKey !== C || !ve.current.title || !ve.current.hasRealTitle && ne) && (ve.current = {
    streamKey: C,
    title: Me,
    hasRealTitle: ne
  });
  const De = ve.current.title;
  return /* @__PURE__ */ t("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ t(
    ji,
    {
      src: hi(c.videoUrl),
      audioSrc: c.audioUrl ? hi(c.audioUrl) : void 0,
      headers: c.headers,
      preferNativeMpv: !0,
      title: De,
      subtitle: B != null && B.name ? `UP · ${B.name}` : (g == null ? void 0 : g.tname) || "哔哩哔哩",
      description: g == null ? void 0 : g.desc,
      metadataBadges: [
        N,
        c.mode === "dash" ? "DASH 硬解" : "MP4",
        a ? L ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: ke((g == null ? void 0 : g.backdrop) || (g == null ? void 0 : g.cover)),
      startSeconds: $,
      episodes: ie,
      nextEpisode: te,
      onTimeUpdate: Oe,
      onEnded: () => {
        Se(!0);
      },
      onBack: () => {
        Se(!0), d();
      },
      overlaySlot: /* @__PURE__ */ t(
        Mt,
        {
          items: U,
          currentTime: j,
          enabled: a,
          halfScreen: L,
          mediaKey: C
        }
      ),
      quickActions: ce,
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
  const i = e.url ? Ke(e.url) : {}, d = e.id ? Ke(e.id) : {}, h = e.bvid ? Ke(e.bvid) : {}, y = e.seasonId || i.seasonId || d.seasonId, p = e.epId || i.epId || d.epId, S = e.bvid || i.bvid || d.bvid || h.bvid;
  return y ? `ss${y}` : p ? `ep${p}` : S || String(e.id || e.url || "");
}
const bi = ({ launch: e }) => {
  var Se, Oe, Pe, $e, Ue, Fe;
  const { exit: i, toast: d } = ze(), h = Ri(), y = Ei({ key: "browse", kind: "browse" }), [p, S] = F({ loggedIn: !1 }), [w, s] = F("home"), [n, l] = F([]), [a, L] = F([]), [G, C] = F([]), [K, q] = F(!0), [c, J] = F(!1), [R, U] = F(1), [D, ae] = F(!1), [P, A] = F(!1), [$, j] = F(""), [Q, H] = F(!1), [X, ue] = F({}), ge = ee(X);
  ge.current = X;
  const Ie = ee(null), g = ee(null), B = ee(null), m = ee(0), Y = ee(w);
  Y.current = w;
  const xe = E(async () => {
    const r = await z.userProfile();
    r && typeof r.loggedIn == "boolean" && S(r);
  }, []);
  de(() => {
    xe();
  }, [xe]);
  const ve = E(async (r, x = 1, f = !1) => {
    const M = ++m.current;
    f || (l([]), L([]), C([]), ae(!1)), q(!0), J(!1);
    try {
      if (r === "home") {
        const N = await z.homeFeed(x);
        if (M !== m.current || Y.current !== "home") return;
        if (N.ok) {
          const T = N.shelves && N.shelves.length > 0 ? N.shelves : Array.isArray(N.items) && N.items.length > 0 ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9", items: N.items }] : [];
          l(N.heroItems || []), L(T), C([]);
        }
      } else if (r === "popular") {
        const N = await z.popularFeed(x, 24);
        if (M !== m.current || Y.current !== "popular") return;
        if (N.ok) {
          l([]), L([]), U(x), ae(!!N.hasMore);
          const T = N.items || [];
          C((ie) => {
            if (!f) return T;
            const te = new Set(ie.map((ce) => ce.id));
            return [...ie, ...T.filter((ce) => !te.has(ce.id))];
          });
        }
      } else if (r === "bangumi") {
        const N = await z.bangumiFeed(x);
        if (M !== m.current || Y.current !== "bangumi") return;
        if (N.ok) {
          const T = N.shelves && N.shelves.length > 0 ? N.shelves : Array.isArray(N.items) && N.items.length > 0 ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9", items: N.items }] : [];
          l(N.heroItems || []), L(T), C([]);
        }
      } else if (r === "dynamic") {
        const N = await z.dynamicFeed(x);
        if (M !== m.current || Y.current !== "dynamic") return;
        l([]), L([]), N.needLogin ? (J(!0), C([])) : C(N.items || []);
      } else if (r === "history") {
        const N = await z.historyFeed();
        if (M !== m.current || Y.current !== "history") return;
        l([]), L([]), N.needLogin ? (J(!0), C([])) : C(N.items || []);
      }
    } finally {
      M === m.current && q(!1);
    }
  }, []);
  de(() => {
    ve(w, 1, !1);
  }, [w, ve]);
  const pe = E(
    async (r, x) => {
      ue((M) => {
        var N;
        return {
          ...M,
          [r]: (N = M[r]) != null && N.detail ? M[r] : { detail: null, loading: !0, error: null }
        };
      });
      const f = await z.videoDetail(x);
      return ue((M) => ({
        ...M,
        [r]: {
          detail: f.ok ? f : null,
          loading: !1,
          error: f.ok ? null : f.error || "获取视频详情失败"
        }
      })), f;
    },
    []
  ), oe = E(
    (r) => {
      const x = typeof r == "string" ? r : r.url || r.bvid || r.id, f = Ke(x), M = typeof r == "object" && r.bvid || f.bvid, N = typeof r == "object" && r.epId || f.epId, T = typeof r == "object" && r.seasonId || f.seasonId, ie = typeof r == "object" ? r.url : x.startsWith("http") ? x : void 0, te = We({
        seasonId: T,
        epId: N,
        bvid: M,
        id: typeof r == "object" ? r.id : x,
        url: ie
      });
      te && (y.push({
        key: `detail-${te}-${Date.now()}`,
        kind: "detail",
        mediaKey: te,
        bvid: M,
        epId: N,
        seasonId: T,
        url: ie,
        page: f.page
      }), pe(te, { bvid: M, epId: N, seasonId: T, id: te, url: ie, page: f.page }));
    },
    [y, pe]
  ), Ne = E(
    (r) => {
      var _e;
      const x = r.url || r.bvid || r.id || "", f = Ke(x), M = r.bvid || f.bvid, N = r.epId || f.epId, T = r.seasonId || f.seasonId, ie = r.page || f.page || 1, te = r.startSeconds ?? f.t, ce = We({
        detailKey: r.detailKey,
        seasonId: T,
        epId: N,
        bvid: M,
        id: r.id,
        url: r.url
      });
      ce && (y.push({
        key: `play-${ce}-${ie}-${Date.now()}`,
        kind: "play",
        mediaKey: ce,
        bvid: M,
        aid: r.aid,
        cid: r.cid,
        epId: N,
        seasonId: T,
        url: r.url,
        page: ie,
        startSeconds: te,
        title: r.title
      }), (_e = ge.current[ce]) != null && _e.detail || pe(ce, { bvid: M, epId: N, seasonId: T, id: ce, url: r.url, page: ie }));
    },
    [y, pe]
  ), fe = E(
    (r, x) => {
      r && y.push({
        key: `space-${r}-${Date.now()}`,
        kind: "space",
        mid: r,
        name: x
      });
    },
    [y]
  ), Re = E(
    (r, x) => {
      ue((f) => {
        const M = f[r];
        return M != null && M.detail ? {
          ...f,
          [r]: { ...M, detail: x(M.detail) }
        } : f;
      });
    },
    []
  ), u = E((r, x) => {
    ue((f) => {
      var N, T;
      const M = { ...f };
      for (const [ie, te] of Object.entries(M))
        ((T = (N = te.detail) == null ? void 0 : N.owner) == null ? void 0 : T.mid) === r && (M[ie] = {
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
  }, []), k = y.current, I = (k.kind === "detail" || k.kind === "play") && ((Se = X[k.mediaKey]) == null ? void 0 : Se.detail) || null, ye = Ce(() => {
    var r, x;
    return k.kind === "play" ? null : {
      scene: "nas.browse",
      title: k.kind === "detail" ? ((r = I == null ? void 0 : I.video) == null ? void 0 : r.title) || "视频详情" : k.kind === "space" ? k.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: k.kind === "detail" ? (x = I == null ? void 0 : I.owner) == null ? void 0 : x.name : void 0
    };
  }, [k, I]);
  Bi(ye);
  const he = Ce(() => {
    if (G.length > 0) return G;
    const r = a.flatMap((x) => x.items);
    return [...n, ...r];
  }, [G, a, n]), Ae = ee({
    currentRoute: k,
    currentDetail: I,
    visibleFeedItems: he,
    feedLoading: K,
    activeTab: w,
    user: p,
    loginOpen: Q,
    searchOpen: P
  });
  Ae.current = {
    currentRoute: k,
    currentDetail: I,
    visibleFeedItems: he,
    feedLoading: K,
    activeTab: w,
    user: p,
    loginOpen: Q,
    searchOpen: P
  };
  const se = E(
    async (r, x = {}) => {
      var M, N, T, ie, te, ce, _e, Te;
      const f = Ae.current;
      if (r === "get_feed")
        return {
          ok: !0,
          route: f.currentRoute.kind || "browse",
          activeTab: f.activeTab,
          loggedIn: f.user.loggedIn,
          itemCount: f.visibleFeedItems.length,
          items: f.visibleFeedItems.slice(0, 12).map((V, O) => ({
            index: O,
            bvid: V.bvid || V.id,
            title: V.title,
            author: V.author
          })),
          detail: (M = f.currentDetail) != null && M.video ? {
            bvid: f.currentDetail.video.bvid,
            title: f.currentDetail.video.title,
            owner: (N = f.currentDetail.owner) == null ? void 0 : N.name,
            episodes: ((T = f.currentDetail.episodes) == null ? void 0 : T.length) || 0
          } : null,
          player: ((ie = g.current) == null ? void 0 : ie.getSnapshot()) || null
        };
      if (r === "open_up_space")
        return (ce = (te = f.currentDetail) == null ? void 0 : te.owner) != null && ce.mid ? (fe(f.currentDetail.owner.mid, f.currentDetail.owner.name), { ok: !0, mid: f.currentDetail.owner.mid, name: f.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (r === "follow_up") {
        const V = ((Te = (_e = f.currentDetail) == null ? void 0 : _e.owner) == null ? void 0 : Te.mid) || (f.currentRoute.kind === "space" ? f.currentRoute.mid : 0);
        if (!V) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const O = x.follow !== !1, ne = await z.followUser(V, O);
        return ne.needLogin ? (H(!0), { ok: !1, needLogin: !0 }) : (ne.ok && u(V, O), ne);
      }
      if (r === "switch_tab") {
        const V = String(x.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(V) ? (y.reset({ key: "browse", kind: "browse" }), A(!1), j(""), H(!1), s(V), { ok: !0, tabId: V }) : { ok: !1, error: `未知标签: ${V}` };
      }
      if (r === "search_videos") {
        const V = String(x.keyword || "").trim();
        if (!V) return { ok: !1, error: "缺少搜索关键词" };
        j(V), A(!0);
        const O = await z.searchVideos(V, 1, "totalrank");
        return {
          ok: O.ok,
          keyword: V,
          items: (O.items || []).slice(0, 10).map((ne, Me) => ({
            index: Me,
            bvid: ne.bvid || ne.id,
            title: ne.title,
            author: ne.author
          }))
        };
      }
      if (r === "open_video") {
        if (x.id) {
          const ne = String(x.id).trim();
          return Ne({ id: ne, url: ne.startsWith("http") ? ne : void 0 }), { ok: !0, id: ne };
        }
        let V = f.visibleFeedItems;
        if (V.length === 0 && f.feedLoading)
          return B.current = { ...x }, { ok: !0, pending: !0 };
        if (V.length === 0) {
          const ne = await z.homeFeed(1);
          if (ne.ok) {
            const Me = (ne.shelves || []).flatMap((De) => De.items);
            V = [...ne.heroItems || [], ...Me];
          }
          if (V.length === 0) {
            const Me = await z.popularFeed(1, 12);
            Me.ok && Array.isArray(Me.items) && (V = Me.items);
          }
        }
        let O;
        if (typeof x.index == "number" && V[x.index])
          O = V[x.index];
        else if (typeof x.title == "string" && x.title.trim()) {
          const ne = x.title.trim().toLowerCase();
          O = V.find((Me) => Me.title.toLowerCase().includes(ne));
        }
        return O ? (Ne({
          url: O.url,
          bvid: O.bvid,
          epId: O.epId,
          seasonId: O.seasonId,
          cid: O.cid,
          aid: O.aid,
          title: O.title
        }), { ok: !0, bvid: O.bvid || O.id, title: O.title }) : { ok: !1, error: "未找到匹配的视频" };
      }
      if (r === "open_login_qr")
        return H(!0), { ok: !0 };
      if (r === "go_back")
        return f.loginOpen ? (H(!1), { ok: !0, action: "closed_login" }) : f.searchOpen ? (A(!1), j(""), { ok: !0, action: "closed_search" }) : y.canPop ? (y.pop(), { ok: !0, action: "popped_route" }) : (i(), { ok: !0, action: "exited_app" });
      if (r === "player_control") {
        const V = g.current;
        if (!V) return { ok: !1, error: "当前未处于播放界面" };
        const O = String(x.action || "");
        return O === "toggle_danmaku" ? { ok: !0, danmakuEnabled: V.toggleDanmaku() } : O === "half_danmaku" ? { ok: !0, danmakuHalfScreen: V.toggleHalfScreen() } : O === "set_quality" ? { ok: await V.setQualityByLabel(String(x.value || "1080P")) } : O === "like" ? (await V.like(), { ok: !0 }) : O === "triple_like" ? (await V.triple(), { ok: !0 }) : O === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${O}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${r}` };
    },
    [y, fe, u, Ne, i]
  );
  return de(() => {
    const r = B.current;
    r && (he.length > 0 || !K) && (B.current = null, se("open_video", r));
  }, [he, K, se]), de(() => {
    var x, f;
    if (!h) {
      Ie.current = null;
      return;
    }
    if (!e || e === Ie.current || !e.route && !e.command) return;
    Ie.current = e;
    const r = xi(e);
    if (r) {
      se(r.tool, r.args);
      return;
    }
    if (e.route === "play" && e.params) {
      Ne({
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
      const M = typeof e.params.epId == "string" ? `ep${e.params.epId.replace(/^ep/i, "")}` : "", N = typeof e.params.seasonId == "string" ? `ss${e.params.seasonId.replace(/^ss/i, "")}` : "", T = String(
        e.params.bvid || M || N || e.params.url || e.params.id || ""
      );
      T && oe(T);
      return;
    }
    if (e.route === "search") {
      const M = String(((x = e.params) == null ? void 0 : x.keyword) || "");
      j(M), A(!0);
      return;
    }
    if (e.route === "login") {
      H(!0);
      return;
    }
    if (e.route === "browse" && (A(!1), j(""), H(!1), y.reset({ key: "browse", kind: "browse" }), (f = e.params) != null && f.tabId)) {
      const M = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(M) && s(M);
    }
  }, [h, e, Ne, oe, se, y]), Vi({
    route: k.kind === "play" ? "play" : k.kind === "detail" ? "detail" : k.kind === "space" ? "up_space" : "browse",
    activeTab: w,
    loggedIn: p.loggedIn,
    userName: p.name || null,
    searchOpen: P,
    loginOpen: Q,
    detailTitle: ((Oe = I == null ? void 0 : I.video) == null ? void 0 : Oe.title) || null,
    detailBvid: ((Pe = I == null ? void 0 : I.video) == null ? void 0 : Pe.bvid) || null,
    upName: (($e = I == null ? void 0 : I.owner) == null ? void 0 : $e.name) || (k.kind === "space" ? k.name : null) || null,
    upMid: ((Ue = I == null ? void 0 : I.owner) == null ? void 0 : Ue.mid) || (k.kind === "space" ? k.mid : null) || null,
    player: ((Fe = g.current) == null ? void 0 : Fe.getSnapshot()) || null
  }), Le("get_feed", () => se("get_feed")), Le("open_up_space", () => se("open_up_space")), Le("follow_up", (r) => se("follow_up", r)), Le("switch_tab", (r) => se("switch_tab", r)), Le("search_videos", (r) => se("search_videos", r)), Le("open_video", (r) => se("open_video", r)), Le("open_login_qr", () => se("open_login_qr")), Le("go_back", () => se("go_back")), Le("player_control", (r) => se("player_control", r)), /* @__PURE__ */ b("div", { className: "bili-root", children: [
    /* @__PURE__ */ t(
      Hi,
      {
        stack: y.stack,
        onPop: y.pop,
        renderScreen: (r) => {
          if (r.kind === "browse")
            return /* @__PURE__ */ t(
              bt,
              {
                activeTab: w,
                onTabChange: s,
                user: p,
                heroItems: n,
                shelves: a,
                gridItems: G,
                loading: K,
                needLogin: c,
                hasMorePopular: D,
                onRefresh: () => void ve(w, 1, !1),
                onLoadMorePopular: () => void ve("popular", R + 1, !0),
                onOpenSearch: () => {
                  j(""), A(!0);
                },
                onOpenLogin: () => H(!0),
                onOpenDetail: oe,
                onPlayDirectly: (f) => Ne({
                  url: f.url,
                  bvid: f.bvid,
                  epId: f.epId,
                  seasonId: f.seasonId,
                  cid: f.cid,
                  aid: f.aid,
                  title: f.title
                })
              }
            );
          if (r.kind === "detail") {
            const f = X[r.mediaKey] || { detail: null, loading: !0, error: null };
            return /* @__PURE__ */ t(
              St,
              {
                detailRecord: f,
                onBack: y.pop,
                onPlay: (M, N) => {
                  var T, ie, te, ce, _e, Te, V;
                  Ne({
                    detailKey: r.mediaKey,
                    url: (N == null ? void 0 : N.url) || ((T = M.video) == null ? void 0 : T.url),
                    bvid: (N == null ? void 0 : N.bvid) || ((ie = M.video) == null ? void 0 : ie.bvid),
                    aid: (N == null ? void 0 : N.aid) || ((te = M.video) == null ? void 0 : te.aid),
                    cid: (N == null ? void 0 : N.cid) || ((ce = M.video) == null ? void 0 : ce.cid),
                    epId: (N == null ? void 0 : N.epId) || ((_e = M.video) == null ? void 0 : _e.epId),
                    seasonId: (Te = M.video) == null ? void 0 : Te.seasonId,
                    page: N == null ? void 0 : N.page,
                    title: (V = M.video) == null ? void 0 : V.title
                  });
                },
                onOpenRelated: oe,
                onOpenUpSpace: fe,
                onRequireLogin: () => H(!0),
                onPatchDetail: (M) => Re(r.mediaKey, M)
              }
            );
          }
          if (r.kind === "space")
            return /* @__PURE__ */ t(
              It,
              {
                mid: r.mid,
                name: r.name,
                onBack: y.pop,
                onSelectVideo: oe,
                onFollowSynced: u,
                onRequireLogin: () => H(!0)
              }
            );
          const x = X[r.mediaKey];
          return /* @__PURE__ */ t(
            At,
            {
              detail: (x == null ? void 0 : x.detail) || null,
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
              onSwitchEpisodeOrVideo: (f) => {
                var ie;
                const M = f.seasonId || (f.epId ? r.seasonId : void 0), N = !!(M && (f.epId || f.page)), T = We({
                  detailKey: N ? r.mediaKey : void 0,
                  seasonId: M,
                  epId: f.epId,
                  bvid: f.bvid,
                  url: f.url
                });
                y.replace({
                  key: `play-${T}-${f.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: T,
                  bvid: f.bvid,
                  aid: f.aid,
                  cid: f.cid,
                  epId: f.epId,
                  seasonId: M,
                  url: f.url,
                  page: f.page,
                  startSeconds: 0,
                  title: f.title
                }), T && !((ie = ge.current[T]) != null && ie.detail) && pe(T, {
                  bvid: f.bvid,
                  epId: f.epId,
                  seasonId: M,
                  id: T,
                  url: f.url,
                  page: f.page
                });
              },
              onOpenUpSpace: fe,
              onRequireLogin: () => H(!0),
              onPatchDetail: (f) => Re(r.mediaKey, f),
              actionHandleRef: g
            }
          );
        }
      }
    ),
    /* @__PURE__ */ t(
      vt,
      {
        open: P,
        initialKeyword: $,
        onClose: () => {
          A(!1), j("");
        },
        onSelectVideo: (r) => oe(r)
      }
    ),
    /* @__PURE__ */ t(
      yt,
      {
        open: Q,
        user: p,
        onClose: () => H(!1),
        onAuthChanged: (r) => {
          S(r), r.loggedIn && (w === "dynamic" || w === "history") ? ve(w, 1, !1) : r.loggedIn && d(`欢迎回来，${r.name || "B站用户"}`);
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
