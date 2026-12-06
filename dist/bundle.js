const Ft = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", Rt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", Tt = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: Fi,
  FocusGroup: Ae,
  FocusScope: Ri,
  useFocusable: Ti,
  useIsFocused: Li,
  useSystem: Oe,
  useIsAppActive: Lt,
  useParallax: Bi,
  useDesignUnit: Bt,
  spring: Vi,
  ease: Ui,
  duration: qi,
  fade: Hi,
  stagger: Ei,
  NativeBridge: gt,
  isNativeHost: We,
  CoraSpeech: Ki,
  useSystemPrefs: ji,
  updateSystemPrefs: zi,
  triggerScreensaverNow: Oi,
  getActiveProfile: Qi,
  getSystemPrefs: Wi,
  inferWallpaperKindFromUrl: Gi,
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
  useBack: vt,
  useRemoteCommand: pn,
  useRemoteProfile: Vt,
  useInputPassthrough: hn,
  useRawKey: bn,
  useAIContext: Ut,
  useAIAction: Be,
  TVScrollView: st,
  TVButton: te,
  TVTabs: Ze,
  Poster: ze,
  Shelf: tt,
  PosterGrid: ot,
  TVCard: et,
  TVTextField: qt,
  TVSection: Ee,
  TVListRow: qe,
  TVToggleRow: mt,
  TVCycleRow: gn,
  Sheet: at,
  ProgressBar: vn,
  TVNavigationStack: Ht,
  useNavigationStack: Et,
  createAppStore: Kt,
  useAppStore: jt,
  shallowEqual: yn,
  TVVideoPlayer: kn,
  TVPlayerViewController: zt,
  usePlaybackProgress: Sn,
  createProgressTracker: wn,
  useDrmAuth: In,
  acquireUnderlaySurface: Nn,
  releaseUnderlaySurface: Cn,
  resolveCachedImageUrl: yt,
  resolveProxiedMediaUrl: Ot,
  QRCodeSVG: Qt,
  encodeQRMatrix: Mn,
  AudioSession: An,
  useAudioSession: xn,
  useAudioTime: _n,
  AppAIRegistry: Pn
} = Tt;
async function pe(e, t = {}) {
  try {
    return await (await fetch("/api/app-rpc/bilibili", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ operation: e, params: t })
    })).json();
  } catch (c) {
    return { ok: !1, error: (c == null ? void 0 : c.message) || "网络请求失败" };
  }
}
const Ye = Kt("bilibili", {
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
    const g = (Array.isArray(t.watchHistory) ? t.watchHistory : []).filter((y) => y.id !== e.id);
    return {
      ...t,
      watchHistory: [e, ...g].slice(0, 48)
    };
  });
}
function Wt(e) {
  const t = Ye.get().watchHistory || [];
  let c;
  if (typeof e == "string")
    c = t.find((g) => g.id === e || g.epId === e) || t.find((g) => g.bvid === e && (!g.page || g.page <= 1)) || t.find((g) => g.bvid === e);
  else {
    const { bvid: g, aid: y, cid: f, epId: k, seasonId: S, page: s } = e;
    if (k)
      c = t.find((n) => n.id === k || n.epId === k);
    else if (f && f > 0) {
      const n = Je({ bvid: g, aid: y, cid: f });
      c = t.find((l) => l.id === n || l.cid === f);
    } else if (s && s > 1) {
      const n = Je({ bvid: g, aid: y, page: s });
      c = t.find((l) => l.id === n || g && l.bvid === g && l.page === s);
    } else {
      const n = g || (y ? String(y) : "") || S || "";
      n && (c = t.find((l) => l.id === n) || t.find((l) => l.bvid === n && (!l.page || l.page <= 1)) || t.find((l) => l.bvid === n));
    }
  }
  return !c || c.progressSec <= 5 || c.durationSec > 0 && c.progressSec >= c.durationSec - 12 ? 0 : Math.floor(c.progressSec);
}
function Ke(e) {
  const t = String(e || "").trim();
  if (!t) return {};
  let c, g;
  try {
    if (t.includes("?")) {
      const k = new URL(t.startsWith("http") ? t : `https://www.bilibili.com${t.startsWith("/") ? "" : "/"}${t}`), S = Number(k.searchParams.get("p") || 0);
      S > 1 && (c = S);
      const s = Number(k.searchParams.get("t") || 0);
      s > 0 && (g = Math.floor(s));
    }
  } catch {
  }
  const y = t.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || t.match(/^(ep|ss)(\d+)$/i);
  if (y)
    return y[1].toLowerCase() === "ep" ? { epId: y[2], t: g } : { seasonId: y[2], t: g };
  const f = t.match(/(BV[0-9A-Za-z]+)/i);
  return f ? { bvid: f[1], page: c, t: g } : {};
}
function Me(e) {
  return e ? yt(e) : "";
}
function ht(e) {
  return e ? We() ? e : Ot(e) : "";
}
function Ce(e) {
  const t = Number(e || 0);
  return !Number.isFinite(t) || t <= 0 ? "0" : t >= 1e8 ? `${(t / 1e8).toFixed(1)}亿` : t >= 1e4 ? `${(t / 1e4).toFixed(1)}万` : String(Math.floor(t));
}
function Gt(e) {
  const t = Number(e || 0);
  if (!t) return "";
  const c = new Date(t * 1e3);
  return `${c.getFullYear()}-${String(c.getMonth() + 1).padStart(2, "0")}-${String(c.getDate()).padStart(2, "0")}`;
}
function Jt(e) {
  const t = Math.max(0, Math.floor(Number(e || 0))), c = Math.floor(t / 3600), g = Math.floor(t % 3600 / 60), y = t % 60, f = (k) => String(k).padStart(2, "0");
  return c > 0 ? `${c}:${f(g)}:${f(y)}` : `${f(g)}:${f(y)}`;
}
function Zt(e = pe, t = 1e4) {
  let c = 0, g = "", y = -1;
  return {
    async report(f, k, S, s = !1) {
      if (!f || !k) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(S) || 0)), l = `${f}:${k}`, o = Date.now();
      if (!s) {
        if (l === g && Math.abs(n - y) < 3) return { skipped: !0 };
        if (l === g && o - c < t) return { skipped: !0 };
      }
      return g = l, y = n, c = o, e("reportProgress", { aid: f, cid: k, progressSec: n });
    },
    reset() {
      c = 0, g = "", y = -1;
    }
  };
}
function lt(e) {
  if (!(e != null && e.video)) return [];
  if (Array.isArray(e.episodes) && e.episodes.length > 0)
    return e.episodes;
  const t = e.video, c = t.parts;
  return !Array.isArray(c) || c.length === 0 ? [] : c.map((g, y) => {
    const f = g.page ?? y + 1;
    return {
      id: `p${f}-${g.cid ?? y}`,
      bvid: t.bvid,
      aid: t.aid,
      cid: g.cid,
      page: f,
      title: g.title || `P${f}`,
      duration: g.duration,
      durationSec: g.durationSec,
      url: t.bvid ? `https://www.bilibili.com/video/${t.bvid}?p=${f}` : t.url
    };
  });
}
const G = {
  userProfile: () => pe("userProfile"),
  qrGenerate: () => pe("qrGenerate"),
  qrPoll: (e) => pe("qrPoll", { qrcodeKey: e }),
  logout: () => pe("logout"),
  homeFeed: (e = 1) => pe("homeFeed", { page: e }),
  popularFeed: (e = 1, t = 24) => pe("popularFeed", { page: e, pageSize: t }),
  bangumiFeed: (e = 1) => pe("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => pe("dynamicFeed", { page: e }),
  historyFeed: () => pe("historyFeed", {}),
  searchVideos: (e, t = 1, c = "totalrank") => pe("searchVideos", { keyword: e, page: t, order: c }),
  videoDetail: (e) => pe("videoDetail", e),
  videoComments: (e) => pe("videoComments", e),
  commentReplies: (e) => pe("commentReplies", e),
  playUrl: (e) => pe("playUrl", e),
  danmaku: (e) => pe("danmaku", e),
  reportProgress: (e) => pe("reportProgress", e),
  likeVideo: (e, t) => pe("likeVideo", { bvid: e, like: t }),
  coinVideo: (e, t = 1) => pe("coinVideo", { bvid: e, multiply: t }),
  favVideo: (e, t) => pe("favVideo", { aid: e, fav: t }),
  tripleVideo: (e) => pe(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, t) => pe("followUser", { mid: e, follow: t }),
  upSpace: (e) => pe("upSpace", e)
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
      { src: Ft, depth: 0 },
      { src: Rt, depth: 1 }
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
  topShelf: () => Promise.resolve().then(() => ii).then((e) => e.provider),
  entry: () => Promise.resolve().then(() => $i),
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
          const c = String(e.tabId || "home");
          return t.launch({ route: "browse", params: { tabId: c } }), { ok: !0, tabId: c };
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
          const c = String(e.keyword || "").trim();
          return t.launch({ route: "search", params: { keyword: c } }), { ok: !0, keyword: c };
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
}, kt = "coraos.bili.topshelf.v1";
function Yt(e) {
  if (!e) return "";
  const t = e.trim();
  return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? t.replace("http://", "https://") : t;
}
function Dt(e) {
  const t = Number(e || 0);
  return !Number.isFinite(t) || t <= 0 ? "" : t >= 1e8 ? `${(t / 1e8).toFixed(1)}亿播放` : t >= 1e4 ? `${(t / 1e4).toFixed(1)}万播放` : `${t}播放`;
}
function Xt() {
  try {
    const e = localStorage.getItem(kt);
    if (!e) return [];
    const t = JSON.parse(e);
    if (Array.isArray(t.items) && t.items.length > 0 && Date.now() - (t.ts || 0) < 900 * 1e3)
      return t.items;
  } catch {
  }
  return [];
}
function ei(e) {
  try {
    localStorage.setItem(kt, JSON.stringify({ ts: Date.now(), items: e }));
  } catch {
  }
}
const ti = {
  async load() {
    var t;
    const e = Xt();
    if (e.length > 0)
      return { style: "carousel", items: e };
    try {
      const c = await gt.proxyFetch({
        url: "https://api.bilibili.com/x/web-interface/popular?ps=8&pn=1",
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://www.bilibili.com/"
        }
      });
      if (!c.ok || !c.body) return null;
      const g = JSON.parse(c.body);
      if (g.code !== 0 || !Array.isArray((t = g.data) == null ? void 0 : t.list)) return null;
      const y = g.data.list.filter((f) => f.bvid && f.title && f.pic).slice(0, 5).map((f) => {
        var n, l, o;
        const k = Yt(f.pic).replace(/@.*$/, ""), S = yt(k), s = `https://www.bilibili.com/video/${f.bvid}`;
        return {
          id: f.bvid,
          title: f.title,
          meta: [
            (n = f.owner) != null && n.name ? `UP · ${f.owner.name}` : "",
            Dt((l = f.stat) == null ? void 0 : l.view),
            ((o = f.rcmd_reason) == null ? void 0 : o.content) || ""
          ].filter(Boolean),
          overview: f.desc || "哔哩哔哩全站热门精选",
          image: S,
          actionLabel: "立即观看",
          action: { appId: "bilibili", route: "play", params: { bvid: f.bvid, url: s, title: f.title } }
        };
      });
      return y.length === 0 ? null : (ei(y), { style: "carousel", items: y });
    } catch {
      return null;
    }
  }
}, ii = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: ti
}, Symbol.toStringTag, { value: "Module" })), ni = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: He, jsx: i, jsxs: b } = ni, ri = globalThis.__CORA_RUNTIME__.React, {
  Children: Rn,
  Component: Tn,
  Fragment: Ln,
  PureComponent: Bn,
  StrictMode: Vn,
  Suspense: Un,
  cloneElement: qn,
  createContext: Hn,
  createElement: it,
  createRef: En,
  forwardRef: St,
  isValidElement: Kn,
  lazy: jn,
  memo: zn,
  startTransition: On,
  useCallback: L,
  useContext: Qn,
  useDebugValue: Wn,
  useDeferredValue: Gn,
  useEffect: he,
  useId: Jn,
  useImperativeHandle: Zn,
  useInsertionEffect: Yn,
  useLayoutEffect: Dn,
  useMemo: Pe,
  useReducer: Xn,
  useRef: J,
  useState: F,
  useSyncExternalStore: er,
  useTransition: tr,
  version: ir
} = ri;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const si = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), wt = (...e) => e.filter((t, c, g) => !!t && t.trim() !== "" && g.indexOf(t) === c).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var oi = {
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
const ai = St(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: g,
    className: y = "",
    children: f,
    iconNode: k,
    ...S
  }, s) => it(
    "svg",
    {
      ref: s,
      ...oi,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: g ? Number(c) * 24 / Number(t) : c,
      className: wt("lucide", y),
      ...S
    },
    [
      ...k.map(([n, l]) => it(n, l)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ye = (e, t) => {
  const c = St(
    ({ className: g, ...y }, f) => it(ai, {
      ref: f,
      iconNode: t,
      className: wt(`lucide-${si(e)}`, g),
      ...y
    })
  );
  return c.displayName = `${e}`, c;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const je = ye("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const It = ye("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nt = ye("Coins", [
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
const li = ye("Eye", [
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
const ci = ye("Flame", [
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
const di = ye("Info", [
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
const ui = ye("LogOut", [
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
const fi = ye("MessageSquareOff", [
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
const Ct = ye("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mt = ye("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const At = ye("RefreshCw", [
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
const xt = ye("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mi = ye("ShieldCheck", [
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
const pi = ye("SquareSplitVertical", [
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
const nt = ye("ThumbsUp", [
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
const ct = ye("UserCheck", [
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
const dt = ye("UserPlus", [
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
const hi = ye("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rt = ye("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), bi = [
  { id: "home", label: "精选推荐" },
  { id: "popular", label: "热门" },
  { id: "bangumi", label: "番剧影视" },
  { id: "dynamic", label: "关注动态" },
  { id: "history", label: "观看历史" }
], gi = ({
  activeTab: e,
  onTabChange: t,
  user: c,
  heroItems: g,
  shelves: y,
  gridItems: f,
  loading: k,
  needLogin: S,
  hasMorePopular: s,
  onRefresh: n,
  onLoadMorePopular: l,
  onOpenSearch: o,
  onOpenLogin: B,
  onOpenDetail: D,
  onPlayDirectly: A
}) => {
  var oe;
  const Q = Bt(), [K, d] = F(0), [ie, R] = F(""), [j, W] = F(!1), ce = J(null), P = J(null), ae = J(!1), _ = J(null), z = L(() => {
    ae.current = !1, _.current !== null && (clearTimeout(_.current), _.current = null);
  }, []);
  he(() => z, [z]);
  const H = L((M) => {
    const O = P.current;
    O && (typeof O.scrollTo == "function" ? O.scrollTo({ top: 0, behavior: M ? "smooth" : "auto" }) : O.scrollTop = 0);
  }, []), x = L(() => {
    var ee;
    const M = ce.current;
    if (!M || typeof M.querySelector != "function") return;
    const O = M.querySelector("[data-focus-group='bili-main-tabs'] .tv-btn.is-active") || M.querySelector(".bili-nav-pill .tv-btn.is-active") || M.querySelector(".bili-nav-pill button");
    O && (typeof MouseEvent == "function" && typeof O.dispatchEvent == "function" && O.dispatchEvent(new MouseEvent("mousemove", { bubbles: !0 })), (ee = O.focus) == null || ee.call(O, { preventScroll: !0 }));
  }, []), X = L(
    (M) => {
      ae.current = !0, _.current !== null && clearTimeout(_.current), _.current = setTimeout(() => {
        ae.current = !1, _.current = null;
      }, 650), W(!1), H(!0), M && (typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => x()) : x());
    },
    [H, x]
  ), ve = L(
    (M) => {
      const O = M.currentTarget.scrollTop, ee = 40 * Q;
      O <= ee ? (z(), W((ne) => ne && !1)) : ae.current || W((ne) => ne || !0);
    },
    [Q, z]
  );
  vt(() => j ? (X(!0), !0) : !1, j), he(() => {
    const M = ce.current;
    if (!M || typeof MutationObserver > "u") return;
    const O = new MutationObserver(() => {
      j && M.querySelector("[data-focused='true'], .is-focused") && X(!1);
    });
    return O.observe(M, {
      attributes: !0,
      subtree: !0,
      attributeFilter: ["data-focused", "class"]
    }), () => O.disconnect();
  }, [j, X]);
  const be = L(() => {
    j && X(!1);
  }, [j, X]);
  he(() => {
    d(0), R(""), z(), W(!1), H(!1);
  }, [e, z, H]);
  const ge = g.length > 0 ? g : [], u = ge[K % Math.max(1, ge.length)] || null, V = Pe(() => {
    var O;
    const M = ie || (u == null ? void 0 : u.backdrop) || (u == null ? void 0 : u.cover) || ((O = f[0]) == null ? void 0 : O.backdrop) || "";
    return Me(M);
  }, [ie, u, f]), h = (e === "home" || e === "bangumi") && u !== null;
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-browse-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      V && /* @__PURE__ */ i("img", { className: "bili-backdrop-img", src: V, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim" }),
      /* @__PURE__ */ i("div", { className: "bili-pink-glow" })
    ] }),
    /* @__PURE__ */ b(
      "header",
      {
        ref: ce,
        className: `bili-header ${j ? "is-hidden" : ""}`,
        onFocusCapture: be,
        children: [
          /* @__PURE__ */ b("div", { className: "bili-nav-pill tv-glass-tabbar", children: [
            /* @__PURE__ */ i("span", { className: "bili-nav-emblem", "aria-hidden": "true", children: /* @__PURE__ */ b("svg", { className: "bili-nav-emblem-svg", viewBox: "0 0 24 24", fill: "none", children: [
              /* @__PURE__ */ i(
                "path",
                {
                  d: "M7.5 4.2L10.2 6.9M16.5 4.2L13.8 6.9",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ i(
                "rect",
                {
                  x: "4",
                  y: "7.2",
                  width: "16",
                  height: "12.2",
                  rx: "3.4",
                  stroke: "currentColor",
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ i(
                "path",
                {
                  d: "M9.4 11.8V14.4M14.6 11.8V14.4",
                  stroke: "currentColor",
                  strokeWidth: "2.1",
                  strokeLinecap: "round"
                }
              )
            ] }) }),
            /* @__PURE__ */ i("span", { className: "bili-nav-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ i(Ze, { id: "bili-main-tabs", items: bi, value: e, onChange: t, variant: "pill" })
          ] }),
          /* @__PURE__ */ b(Ae, { id: "bili-header-tools", className: "bili-header-tools tv-glass-tabbar", children: [
            /* @__PURE__ */ i(
              te,
              {
                variant: "plain",
                className: "bili-tool-btn",
                icon: /* @__PURE__ */ i(xt, {}),
                aiLabel: "搜索视频",
                onFocus: be,
                onSelect: o,
                children: "搜索"
              }
            ),
            /* @__PURE__ */ i(
              te,
              {
                variant: "plain",
                className: "bili-tool-btn bili-tool-icon-btn",
                icon: /* @__PURE__ */ i(At, {}),
                aiLabel: "刷新频道",
                onFocus: be,
                onSelect: n
              }
            ),
            /* @__PURE__ */ i(
              te,
              {
                variant: "plain",
                className: `bili-tool-btn ${c.loggedIn ? "bili-tool-avatar-btn" : "bili-tool-login-btn"}`,
                icon: c.loggedIn && c.avatar ? /* @__PURE__ */ i("img", { className: "bili-mini-avatar", src: Me(c.avatar), alt: "" }) : /* @__PURE__ */ i(hi, {}),
                aiLabel: c.loggedIn ? c.name || "账号" : "扫码登录",
                onFocus: be,
                onSelect: B,
                children: c.loggedIn ? c.name || "已登录" : "登录"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ b(st, { ref: P, className: "bili-browse-scroll", maskTop: !0, onScroll: ve, children: [
      h && u && /* @__PURE__ */ i("section", { className: "bili-hero-stage", children: /* @__PURE__ */ b("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ b("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ i("span", { className: "bili-pill is-pink", children: u.eyebrow || "哔哩哔哩精选" }),
          (oe = u.badges) == null ? void 0 : oe.map((M) => /* @__PURE__ */ i("span", { className: "bili-pill", children: M }, M))
        ] }),
        /* @__PURE__ */ i("h1", { className: "t-title2 bili-hero-title", children: u.title }),
        /* @__PURE__ */ i("p", { className: "t-body bili-hero-desc", children: [u.author ? `UP · ${u.author}` : "", u.stat, u.duration, u.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ b(Ae, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ i(te, { variant: "solid", size: "lg", icon: /* @__PURE__ */ i(Mt, {}), autoFocus: !0, onSelect: () => A(u), children: "立即播放" }),
          /* @__PURE__ */ i(te, { variant: "glass", size: "lg", icon: /* @__PURE__ */ i(di, {}), onSelect: () => D(u), children: "视频详情" }),
          ge.length > 1 && /* @__PURE__ */ b(
            te,
            {
              variant: "glass",
              size: "md",
              onSelect: () => d((M) => (M + 1) % ge.length),
              children: [
                "下一条 (",
                K % ge.length + 1,
                "/",
                ge.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ i("div", { className: `bili-content-body ${h ? "has-hero" : "no-hero"}`, children: k && y.length === 0 && f.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : S ? /* @__PURE__ */ b("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ i("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ i("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ i(Ae, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ i(te, { variant: "solid", size: "lg", autoFocus: !0, onSelect: B, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ i("div", { className: "bili-shelves-stack", children: y.map((M, O) => /* @__PURE__ */ i(tt, { id: `bili-shelf-${e}-${M.id}`, title: M.title, children: M.items.map((ee, ne) => /* @__PURE__ */ i(
        ze,
        {
          aspect: M.cardAspect === "2:3" || ee.cardAspect === "2:3" ? "poster" : "landscape",
          image: Me(ee.cover),
          title: ee.title,
          subtitle: [ee.subtitle, ee.stat].filter(Boolean).join(" · "),
          badge: ee.topBadge || ee.duration,
          autoFocus: !h && O === 0 && ne === 0,
          onFocus: () => R(ee.backdrop || ee.cover),
          onSelect: () => D(ee)
        },
        ee.id || `${M.id}-${ne}`
      )) }, M.id)) }) : f.length > 0 ? /* @__PURE__ */ b(He, { children: [
        /* @__PURE__ */ i("div", { className: "bili-grid-head", children: /* @__PURE__ */ i("h2", { className: "t-headline", children: e === "popular" ? "全站热门综合" : e === "dynamic" ? "关注动态更新" : "继续观看 · 历史记录" }) }),
        /* @__PURE__ */ i(ot, { id: `bili-grid-${e}`, columns: 4, children: f.map((M, O) => /* @__PURE__ */ i(
          ze,
          {
            aspect: "landscape",
            image: Me(M.cover),
            title: M.title,
            subtitle: [M.author, M.stat].filter(Boolean).join(" · "),
            badge: M.topBadge || M.duration,
            progress: M.progressSec && M.durationSec ? Math.min(1, M.progressSec / Math.max(1, M.durationSec)) : void 0,
            autoFocus: O === 0,
            onFocus: () => R(M.backdrop || M.cover),
            onSelect: () => D(M)
          },
          M.id || `grid-${O}`
        )) }),
        e === "popular" && s && /* @__PURE__ */ i(Ae, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ i(te, { variant: "glass", onSelect: l, children: k ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, vi = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], yi = ({ open: e, initialKeyword: t = "", onClose: c, onSelectVideo: g }) => {
  const [y, f] = F(t), [k, S] = F("totalrank"), [s, n] = F([]), [l, o] = F(!1), [B, D] = F(""), [A, Q] = F(1), [K, d] = F(!1), ie = J(""), R = J(0), j = J(k);
  j.current = k;
  const W = L(
    async (P, ae, _ = 1, z = !1) => {
      const H = P.trim();
      if (!H) return;
      const x = ++R.current;
      o(!0);
      try {
        const X = await G.searchVideos(H, _, ae);
        if (x !== R.current) return;
        const ve = X.items || [];
        D(H), Q(_), d(_ < Number(X.numPages || 1) && ve.length > 0), n((be) => {
          if (!z) return ve;
          const ge = new Set(be.map((u) => u.id));
          return [...be, ...ve.filter((u) => !ge.has(u.id))];
        });
      } finally {
        x === R.current && o(!1);
      }
    },
    []
  );
  return he(() => {
    if (!e) {
      ie.current = "", R.current += 1, o(!1);
      return;
    }
    const P = t.trim();
    P && P !== ie.current && (ie.current = P, f(P), W(P, j.current, 1, !1));
  }, [e, t, W]), /* @__PURE__ */ b(
    at,
    {
      id: "bili-search",
      open: e,
      onClose: c,
      title: "搜索哔哩哔哩",
      subtitle: "选中输入框后可用手机遥控器直接输入，或使用外接键盘搜索",
      size: "tall",
      children: [
        /* @__PURE__ */ b("div", { className: "bili-search-bar-row", children: [
          /* @__PURE__ */ i(
            qt,
            {
              id: "bili-search-input",
              value: y,
              onChange: f,
              onSubmit: (P) => void W(P, k, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ i(xt, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ i(te, { variant: "solid", onSelect: () => void W(y, k, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ i("div", { className: "bili-search-orders", children: /* @__PURE__ */ i(Ze, { id: "bili-search-order", items: vi, value: k, onChange: (P) => {
          S(P), y.trim() && W(y, P, 1, !1);
        }, variant: "pill" }) }),
        l && s.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : s.length > 0 ? /* @__PURE__ */ b(He, { children: [
          /* @__PURE__ */ i(ot, { id: "bili-search-grid", columns: 4, children: s.map((P) => /* @__PURE__ */ i(
            ze,
            {
              aspect: "landscape",
              image: Me(P.cover),
              title: P.title,
              subtitle: [P.author, P.stat, P.duration].filter(Boolean).join(" · "),
              badge: P.duration || P.topBadge,
              onSelect: () => {
                c(), g(P);
              }
            },
            P.id
          )) }),
          K && /* @__PURE__ */ i(Ae, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ i(te, { variant: "glass", onSelect: () => void W(B, k, A + 1, !0), children: l ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : B ? /* @__PURE__ */ b("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          B,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, ki = ({ open: e, user: t, onClose: c, onAuthChanged: g }) => {
  const { toast: y } = Oe(), [f, k] = F(""), [S, s] = F(""), [n, l] = F("请使用哔哩哔哩手机客户端扫描二维码"), [o, B] = F(!1), D = J(null), A = J(g);
  A.current = g;
  const Q = J(c);
  Q.current = c;
  const K = J(y);
  K.current = y;
  const d = L(() => {
    D.current !== null && (clearInterval(D.current), D.current = null);
  }, []), ie = L(async () => {
    d(), B(!0), l("正在生成登录二维码…");
    try {
      const j = await G.qrGenerate();
      if (!j.ok || !j.url || !j.qrcodeKey) {
        l(j.error || "生成二维码失败，请重试"), k(""), s("");
        return;
      }
      k(j.url), s(j.qrcodeKey), l("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      B(!1);
    }
  }, [d]);
  he(() => {
    if (!e) {
      d();
      return;
    }
    return t.loggedIn || ie(), d;
  }, [e, t.loggedIn, ie, d]), he(() => {
    if (!e || t.loggedIn || !S) return;
    let j = !1;
    return d(), D.current = setInterval(async () => {
      const W = await G.qrPoll(S);
      if (!j && !(!W.ok && W.code === -1))
        if (W.code === 0) {
          d();
          const ce = W.profile || await G.userProfile();
          if (j) return;
          A.current(ce.loggedIn ? ce : { loggedIn: !0, name: "B站用户" }), K.current("哔哩哔哩账号登录成功"), Q.current();
        } else W.code === 86090 ? l("已扫码，请在手机上点击确认登录") : W.code === 86038 && (l("二维码已过期，请点击刷新二维码"), d());
    }, 2e3), () => {
      j = !0, d();
    };
  }, [e, t.loggedIn, S, d]);
  const R = L(async () => {
    await G.logout(), A.current({ loggedIn: !1 }), K.current("已退出哔哩哔哩登录");
  }, []);
  return /* @__PURE__ */ i(
    at,
    {
      id: "bili-login",
      open: e,
      onClose: c,
      title: t.loggedIn ? "哔哩哔哩账号" : "扫码登录哔哩哔哩",
      subtitle: t.loggedIn ? "已同步登录态与高画质权限" : "解锁 4K / HDR / 杜比视界、关注动态与一键三连",
      size: "auto",
      children: t.loggedIn ? /* @__PURE__ */ b("div", { className: "bili-login-logged", children: [
        /* @__PURE__ */ b("div", { className: "bili-login-profile", children: [
          t.avatar ? /* @__PURE__ */ i("img", { className: "bili-login-avatar", src: Me(t.avatar), alt: t.name || "用户" }) : /* @__PURE__ */ i("div", { className: "bili-login-avatar is-placeholder" }),
          /* @__PURE__ */ b("div", { className: "bili-login-meta", children: [
            /* @__PURE__ */ i("div", { className: "t-title3", children: t.name || "哔哩哔哩用户" }),
            /* @__PURE__ */ b("div", { className: "bili-login-badges", children: [
              t.vipLabel && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: t.vipLabel }),
              /* @__PURE__ */ b("span", { className: "bili-pill t-footnote", children: [
                /* @__PURE__ */ i(mi, { className: "bili-inline-icon" }),
                " UID ",
                t.mid || "已验证"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ b(Ae, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ i(te, { variant: "glass", icon: /* @__PURE__ */ i(ui, {}), onSelect: () => void R(), children: "退出当前账号" }),
          /* @__PURE__ */ i(te, { variant: "solid", autoFocus: !0, onSelect: c, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ b("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ i("div", { className: "bili-qr-box", children: f ? /* @__PURE__ */ i(Qt, { value: f, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ i("div", { className: "bili-qr-placeholder t-caption", children: o ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ b("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ i("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ i("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ b(Ae, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ i(te, { variant: "solid", icon: /* @__PURE__ */ i(At, {}), autoFocus: !0, onSelect: () => void ie(), children: "刷新二维码" }),
            /* @__PURE__ */ i(te, { variant: "glass", onSelect: c, children: "稍后再说" })
          ] })
        ] })
      ] })
    }
  );
}, Si = [
  { id: "3", label: "热门评论" },
  { id: "2", label: "最新评论" }
], wi = ({
  detailRecord: e,
  onBack: t,
  onPlay: c,
  onOpenRelated: g,
  onOpenUpSpace: y,
  onRequireLogin: f,
  onPatchDetail: k
}) => {
  var U, Y, Te;
  const { toast: S } = Oe(), s = e.detail, n = s == null ? void 0 : s.video, l = s == null ? void 0 : s.owner, o = s == null ? void 0 : s.relation, [B, D] = F("3"), [A, Q] = F(!1), [K, d] = F(null), [ie, R] = F([]), [j, W] = F(1), [ce, P] = F(!1), [ae, _] = F(!1), z = J(!0), H = J(0), x = J(0);
  he(() => (z.current = !0, () => {
    z.current = !1;
  }), []), he(() => {
    H.current += 1, x.current += 1, Q(!1), d(null), R([]), W(1), P(!1), _(!1);
  }, [n == null ? void 0 : n.aid]), he(() => {
    var m;
    (m = s == null ? void 0 : s.commentCursor) != null && m.mode && D(s.commentCursor.mode === 2 ? "2" : "3");
  }, [(U = s == null ? void 0 : s.video) == null ? void 0 : U.bvid, (Y = s == null ? void 0 : s.commentCursor) == null ? void 0 : Y.mode]);
  const X = L(async () => {
    if (!(n != null && n.bvid)) return;
    const m = !(o != null && o.liked), T = await G.likeVideo(n.bvid, m);
    if (T.needLogin) {
      f();
      return;
    }
    T.ok ? (k(($) => ({
      ...$,
      relation: { ...$.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: m }
    })), S(m ? "已点赞支持 UP 主" : "已取消点赞")) : S(T.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, o == null ? void 0 : o.liked, f, k, S]), ve = L(async () => {
    if (!(n != null && n.bvid)) return;
    const m = await G.coinVideo(n.bvid, 1);
    if (m.needLogin) {
      f();
      return;
    }
    m.ok ? (k((T) => {
      var $;
      return {
        ...T,
        relation: {
          ...T.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, ((($ = T.relation) == null ? void 0 : $.coinCount) || 0) + 1)
        }
      };
    }), S("投币成功 +1")) : S(m.error || "投币失败");
  }, [n == null ? void 0 : n.bvid, f, k, S]), be = L(async () => {
    if (!(n != null && n.aid)) return;
    const m = !(o != null && o.favorited), T = await G.favVideo(n.aid, m);
    if (T.needLogin) {
      f();
      return;
    }
    T.ok ? (k(($) => ({
      ...$,
      relation: { ...$.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: m }
    })), S(m ? "已加入默认收藏夹" : "已取消收藏")) : S(T.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, o == null ? void 0 : o.favorited, f, k, S]), ge = L(async () => {
    if (!(n != null && n.bvid)) return;
    const m = await G.tripleVideo(n.bvid);
    if (m.needLogin) {
      f();
      return;
    }
    m.ok ? (k((T) => {
      var $;
      return {
        ...T,
        relation: {
          ...T.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, (($ = T.relation) == null ? void 0 : $.coinCount) || 0),
          favorited: !0
        }
      };
    }), S("⚡ 一键三连成功！")) : S(m.error || "一键三连失败");
  }, [n == null ? void 0 : n.bvid, f, k, S]), u = L(async () => {
    if (!(l != null && l.mid)) return;
    const m = !(o != null && o.following), T = await G.followUser(l.mid, m);
    if (T.needLogin) {
      f();
      return;
    }
    T.ok ? (k(($) => ({
      ...$,
      relation: { ...$.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: m },
      owner: $.owner ? { ...$.owner, following: m } : $.owner
    })), S(m ? `已关注 ${l.name}` : `已取消关注 ${l.name}`)) : S(T.error || "操作失败");
  }, [l == null ? void 0 : l.mid, l == null ? void 0 : l.name, o == null ? void 0 : o.following, f, k, S]), V = L(
    async (m) => {
      if (!(n != null && n.aid)) return;
      const T = n.aid, $ = m === "2" ? 2 : 3, le = ++H.current;
      D(m), Q(!0);
      try {
        const re = await G.videoComments({ oid: T, mode: $, page: 1 });
        if (!z.current || le !== H.current) return;
        re.ok && k((de) => {
          var we;
          return ((we = de.video) == null ? void 0 : we.aid) !== T ? de : {
            ...de,
            comments: re.comments,
            totalComments: re.totalCount,
            commentCursor: {
              hasMore: re.hasMore,
              nextOffset: re.nextOffset,
              nextPage: re.nextPage,
              sessionId: re.sessionId,
              mode: $
            }
          };
        });
      } finally {
        z.current && le === H.current && Q(!1);
      }
    },
    [n == null ? void 0 : n.aid, k]
  ), h = L(async () => {
    var le;
    if (!(n != null && n.aid) || !((le = s == null ? void 0 : s.commentCursor) != null && le.hasMore) || A) return;
    const m = n.aid, T = s.commentCursor, $ = ++H.current;
    Q(!0);
    try {
      const re = await G.videoComments({
        oid: m,
        mode: T.mode,
        page: T.nextPage,
        nextOffset: T.nextOffset,
        sessionId: T.sessionId
      });
      if (!z.current || $ !== H.current) return;
      re.ok && k((de) => {
        var Fe, r;
        if (((Fe = de.video) == null ? void 0 : Fe.aid) !== m || ((r = de.commentCursor) == null ? void 0 : r.mode) !== T.mode) return de;
        const we = de.comments || [], _e = new Set(we.map((C) => C.id));
        return {
          ...de,
          comments: [...we, ...re.comments.filter((C) => !_e.has(C.id))],
          totalComments: re.totalCount || de.totalComments,
          commentCursor: {
            hasMore: re.hasMore,
            nextOffset: re.nextOffset,
            nextPage: re.nextPage,
            sessionId: re.sessionId,
            mode: T.mode
          }
        };
      });
    } finally {
      z.current && $ === H.current && Q(!1);
    }
  }, [n == null ? void 0 : n.aid, s == null ? void 0 : s.commentCursor, A, k]), oe = L(() => {
    x.current += 1, d(null), R([]), W(1), P(!1), _(!1);
  }, []), M = L(
    async (m) => {
      var le;
      const T = ++x.current, $ = n == null ? void 0 : n.aid;
      if (d(m), R(m.subReplies || []), W(1), P(m.subCount > (((le = m.subReplies) == null ? void 0 : le.length) || 0)), !$ || !m.id) {
        _(!1);
        return;
      }
      _(!0);
      try {
        const re = await G.commentReplies({ oid: $, rpid: m.id, page: 1 });
        if (!z.current || T !== x.current) return;
        re.ok && (R(re.replies), P(re.hasMore));
      } finally {
        z.current && T === x.current && _(!1);
      }
    },
    [n == null ? void 0 : n.aid]
  ), O = L(async () => {
    if (!(n != null && n.aid) || !(K != null && K.id) || !ce || ae) return;
    const m = ++x.current, T = n.aid, $ = K.id, le = j + 1;
    _(!0);
    try {
      const re = await G.commentReplies({ oid: T, rpid: $, page: le });
      if (!z.current || m !== x.current) return;
      re.ok && (W(le), P(re.hasMore), R((de) => {
        const we = new Set(de.map((_e) => _e.id));
        return [...de, ...re.replies.filter((_e) => !we.has(_e.id))];
      }));
    } finally {
      z.current && m === x.current && _(!1);
    }
  }, [n == null ? void 0 : n.aid, K == null ? void 0 : K.id, ce, ae, j]);
  if (e.loading && !n)
    return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ i("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ i(te, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), autoFocus: !0, onSelect: t, children: "返回" }) }),
      /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!s || !s.ok || !n)
    return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ i("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ i(te, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), autoFocus: !0, onSelect: t, children: "返回" }) }),
      /* @__PURE__ */ i("div", { className: "bili-empty-state t-callout", children: e.error || (s == null ? void 0 : s.error) || "获取视频详情失败" })
    ] });
  const ee = Me(n.backdrop || n.cover), ne = lt(s), xe = Array.isArray(s.related) ? s.related : [], ke = Array.isArray(s.comments) ? s.comments : [], $e = n.stat, Ne = Array.isArray(n.tags) ? n.tags : [];
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      ee && /* @__PURE__ */ i("img", { className: "bili-backdrop-img is-detail", src: ee, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ b(st, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ b("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ i(te, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), onSelect: t, children: "返回" }),
        /* @__PURE__ */ b("div", { className: "bili-detail-pills", children: [
          n.tname && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: n.tname }),
          n.rating && /* @__PURE__ */ i("span", { className: "bili-pill is-gold t-footnote", children: n.rating }),
          n.onlineTotal && /* @__PURE__ */ b("span", { className: "bili-pill t-footnote", children: [
            /* @__PURE__ */ i(li, { className: "bili-inline-icon" }),
            " ",
            n.onlineTotal,
            " 人正在看"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i("section", { className: "bili-detail-hero", children: /* @__PURE__ */ b("div", { className: "bili-detail-info", children: [
        /* @__PURE__ */ i("h1", { className: "t-title2 bili-detail-title", children: n.title }),
        /* @__PURE__ */ b("div", { className: "bili-stat-strip t-caption", children: [
          $e && /* @__PURE__ */ b(He, { children: [
            /* @__PURE__ */ b("span", { children: [
              Ce($e.view ?? 0),
              " 播放"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              Ce($e.danmaku ?? 0),
              " 弹幕"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              Ce($e.like ?? 0),
              " 点赞"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              Ce($e.coin ?? 0),
              " 投币"
            ] }),
            /* @__PURE__ */ b("span", { children: [
              Ce($e.favorite ?? 0),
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
        Ne.length > 0 && /* @__PURE__ */ i("div", { className: "bili-tag-row", children: Ne.map((m) => /* @__PURE__ */ b("span", { className: "bili-tag-chip t-footnote", children: [
          "#",
          m
        ] }, m)) }),
        l && /* @__PURE__ */ b("div", { className: "bili-up-row", children: [
          /* @__PURE__ */ i(
            et,
            {
              variant: "glass",
              padding: "sm",
              className: "bili-up-card",
              aiLabel: `进入 ${l.name} 的主页`,
              onSelect: () => l.mid > 0 && y(l.mid, l.name),
              children: /* @__PURE__ */ b("div", { className: "bili-up-card-inner", children: [
                l.avatar ? /* @__PURE__ */ i("img", { className: "bili-up-avatar", src: Me(l.avatar), alt: l.name }) : /* @__PURE__ */ i("div", { className: "bili-up-avatar is-placeholder" }),
                /* @__PURE__ */ b("div", { className: "bili-up-text", children: [
                  /* @__PURE__ */ b("div", { className: "t-callout bili-up-name", children: [
                    l.name,
                    l.level ? /* @__PURE__ */ b("span", { className: "bili-lv-badge t-footnote", children: [
                      "LV",
                      l.level
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ i("div", { className: "t-footnote bili-secondary", children: [
                    l.fans ? `${Ce(l.fans)} 粉丝` : "",
                    l.archiveCount ? `${l.archiveCount} 投稿` : "",
                    l.officialTitle || ""
                  ].filter(Boolean).join(" · ") })
                ] })
              ] })
            }
          ),
          l.mid > 0 && /* @__PURE__ */ i(
            te,
            {
              variant: o != null && o.following ? "glass" : "solid",
              icon: o != null && o.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
              onSelect: () => void u(),
              children: o != null && o.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ b(Ae, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ i(te, { variant: "solid", size: "lg", icon: /* @__PURE__ */ i(Mt, {}), autoFocus: !0, onSelect: () => c(s), children: "立即播放" }),
          s.kind === "ugc" && /* @__PURE__ */ b(He, { children: [
            /* @__PURE__ */ i(
              te,
              {
                variant: "glass",
                size: "lg",
                active: !!(o != null && o.liked && ((o == null ? void 0 : o.coinCount) || 0) > 0 && (o != null && o.favorited)),
                icon: /* @__PURE__ */ i(rt, {}),
                onSelect: () => void ge(),
                children: "一键三连"
              }
            ),
            /* @__PURE__ */ i(
              te,
              {
                variant: "glass",
                active: !!(o != null && o.liked),
                icon: /* @__PURE__ */ i(nt, {}),
                onSelect: () => void X(),
                children: o != null && o.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ i(
              te,
              {
                variant: "glass",
                active: ((o == null ? void 0 : o.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ i(Nt, {}),
                onSelect: () => void ve(),
                children: ((o == null ? void 0 : o.coinCount) || 0) > 0 ? `已投 ${o == null ? void 0 : o.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ i(
              te,
              {
                variant: "glass",
                active: !!(o != null && o.favorited),
                icon: /* @__PURE__ */ i(It, {}),
                onSelect: () => void be(),
                children: o != null && o.favorited ? "已收藏" : "收藏"
              }
            )
          ] })
        ] })
      ] }) }),
      ne.length > 0 && /* @__PURE__ */ i(tt, { id: "bili-detail-episodes", title: `选集 / 分P（共 ${ne.length} 集）`, children: ne.map((m) => /* @__PURE__ */ b(
        et,
        {
          variant: "surface",
          active: !!m.active,
          className: "bili-ep-card",
          aiLabel: m.title,
          onSelect: () => c(s, m),
          children: [
            /* @__PURE__ */ i("div", { className: "bili-ep-badge t-footnote", children: m.badge || m.duration }),
            /* @__PURE__ */ i("div", { className: "t-caption bili-ep-title", children: m.title })
          ]
        },
        m.id
      )) }),
      xe.length > 0 && /* @__PURE__ */ i(tt, { id: "bili-detail-related", title: "相关推荐", children: xe.map((m) => /* @__PURE__ */ i(
        ze,
        {
          aspect: "landscape",
          image: Me(m.cover),
          title: m.title,
          subtitle: [m.author, m.view ? `${Ce(m.view)}播放` : ""].filter(Boolean).join(" · "),
          badge: m.duration,
          onSelect: () => g(m)
        },
        m.id
      )) }),
      /* @__PURE__ */ b("section", { className: "bili-comments-section", children: [
        /* @__PURE__ */ b("div", { className: "bili-comments-head", children: [
          /* @__PURE__ */ b("h2", { className: "t-headline", children: [
            /* @__PURE__ */ i(Ct, { className: "bili-inline-icon" }),
            " 评论区（",
            Ce(s.totalComments || ke.length),
            "）"
          ] }),
          /* @__PURE__ */ i(
            Ze,
            {
              id: "bili-comment-sort",
              items: Si,
              value: B,
              onChange: (m) => void V(m),
              variant: "pill"
            }
          )
        ] }),
        ke.length > 0 ? /* @__PURE__ */ b(He, { children: [
          /* @__PURE__ */ i(Ae, { id: "bili-comments-grid", className: "bili-comments-grid", children: ke.map((m) => /* @__PURE__ */ b(
            et,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${m.user}: ${m.message}`,
              onSelect: () => void M(m),
              children: [
                /* @__PURE__ */ b("div", { className: "bili-comment-top", children: [
                  m.avatar ? /* @__PURE__ */ i("img", { className: "bili-comment-avatar", src: Me(m.avatar), alt: m.user }) : /* @__PURE__ */ i("div", { className: "bili-comment-avatar is-placeholder" }),
                  /* @__PURE__ */ i("span", { className: "t-caption bili-comment-user", children: m.user }),
                  m.isTop && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: "置顶" }),
                  m.upLiked && /* @__PURE__ */ i("span", { className: "bili-pill is-gold t-footnote", children: "UP觉得很赞" }),
                  /* @__PURE__ */ b("span", { className: "t-footnote bili-secondary bili-comment-likes", children: [
                    /* @__PURE__ */ i(ci, { className: "bili-inline-icon" }),
                    " ",
                    Ce(m.likeCount)
                  ] })
                ] }),
                /* @__PURE__ */ i("p", { className: "t-body bili-comment-msg", children: m.message }),
                /* @__PURE__ */ b("div", { className: "t-footnote bili-secondary bili-comment-foot", children: [
                  /* @__PURE__ */ i("span", { children: m.subCount > 0 ? `查看 ${m.subCount} 条回复` : "查看完整评论" }),
                  m.location && /* @__PURE__ */ b("span", { children: [
                    "IP属地：",
                    m.location
                  ] })
                ] })
              ]
            },
            m.id
          )) }),
          ((Te = s.commentCursor) == null ? void 0 : Te.hasMore) && /* @__PURE__ */ i(Ae, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ i(te, { variant: "glass", onSelect: () => void h(), children: A ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-caption bili-secondary", children: s.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ i(
      at,
      {
        id: "bili-comment-replies",
        open: K !== null,
        onClose: oe,
        title: K ? `${K.user} 的评论` : "评论详情",
        subtitle: K ? `${Ce(K.likeCount)} 赞 · ${K.subCount} 条回复` : void 0,
        size: "tall",
        children: K && /* @__PURE__ */ b("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ i("div", { className: "bili-reply-root", children: /* @__PURE__ */ i("p", { className: "t-callout", children: K.message }) }),
          /* @__PURE__ */ i("div", { className: "bili-reply-list", children: ie.map((m, T) => /* @__PURE__ */ b("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ b("div", { className: "bili-reply-head", children: [
              m.avatar && /* @__PURE__ */ i("img", { className: "bili-comment-avatar", src: Me(m.avatar), alt: m.user }),
              /* @__PURE__ */ i("span", { className: "t-caption bili-comment-user", children: m.user }),
              /* @__PURE__ */ b("span", { className: "t-footnote bili-secondary", children: [
                Ce(m.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ i("p", { className: "t-body bili-reply-msg", children: m.message })
          ] }, m.id || `sr-${T}`)) }),
          ce && /* @__PURE__ */ i(Ae, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ i(te, { variant: "glass", autoFocus: !0, onSelect: () => void O(), children: ae ? "加载回复中…" : "加载更多楼中楼回复" }) })
        ] })
      }
    )
  ] });
}, Ii = [
  { id: "pubdate", label: "最新发布" },
  { id: "click", label: "最多播放" }
], Ni = ({
  mid: e,
  name: t,
  onBack: c,
  onSelectVideo: g,
  onFollowSynced: y,
  onRequireLogin: f
}) => {
  var ae;
  const { toast: k } = Oe(), [S, s] = F("pubdate"), [n, l] = F(null), [o, B] = F([]), [D, A] = F(1), [Q, K] = F(!1), [d, ie] = F(!0), R = J(0), j = J(!0);
  he(() => (j.current = !0, () => {
    j.current = !1, R.current += 1;
  }), []);
  const W = L(
    async (_, z, H) => {
      const x = ++R.current;
      H || (B([]), A(1), K(!1)), ie(!0);
      try {
        const X = await G.upSpace({ mid: e, name: t, order: _, page: z });
        if (!j.current || x !== R.current) return;
        if (X.ok) {
          X.profile && l(X.profile);
          const ve = X.videos || [];
          A(z), K(!!X.hasMore), B((be) => {
            if (!H) return ve;
            const ge = new Set(be.map((u) => u.id));
            return [...be, ...ve.filter((u) => !ge.has(u.id))];
          });
        }
      } catch {
        if (!j.current || x !== R.current) return;
      } finally {
        j.current && x === R.current && ie(!1);
      }
    },
    [e, t]
  );
  he(() => {
    W(S, 1, !1);
  }, [S, W]);
  const ce = L(async () => {
    const _ = !((n == null ? void 0 : n.following) ?? !1), z = await G.followUser(e, _);
    if (j.current) {
      if (z.needLogin) {
        f();
        return;
      }
      z.ok ? (l((H) => H && { ...H, following: _ }), y(e, _), k(_ ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : k(z.error || "操作失败");
    }
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, y, f, k]), P = Me((n == null ? void 0 : n.banner) || ((ae = o[0]) == null ? void 0 : ae.backdrop) || "");
  return /* @__PURE__ */ b("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ b("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      P && /* @__PURE__ */ i("img", { className: "bili-backdrop-img is-detail", src: P, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ b(st, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ b("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ i(te, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), onSelect: c, children: "返回" }),
        /* @__PURE__ */ i(
          Ze,
          {
            id: "bili-space-sort",
            items: Ii,
            value: S,
            onChange: (_) => s(_),
            variant: "pill"
          }
        )
      ] }),
      /* @__PURE__ */ b("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ b("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ i("img", { className: "bili-space-avatar", src: Me(n.avatar), alt: n.name }) : /* @__PURE__ */ i("div", { className: "bili-space-avatar is-placeholder" }),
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
                Ce(n == null ? void 0 : n.fans),
                " 粉丝"
              ] }),
              /* @__PURE__ */ b("span", { children: [
                Ce(n == null ? void 0 : n.likeNum),
                " 获赞"
              ] }),
              /* @__PURE__ */ b("span", { children: [
                (n == null ? void 0 : n.archiveCount) || o.length,
                " 投稿"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i(Ae, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ i(
          te,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
            autoFocus: !0,
            onSelect: () => void ce(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      d && o.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : o.length > 0 ? /* @__PURE__ */ b(He, { children: [
        /* @__PURE__ */ i(ot, { id: "bili-space-grid", columns: 4, children: o.map((_) => /* @__PURE__ */ i(
          ze,
          {
            aspect: "landscape",
            image: Me(_.cover),
            title: _.title,
            subtitle: [_.view ? `${Ce(_.view)}播放` : "", _.duration].filter(Boolean).join(" · "),
            badge: _.duration,
            onSelect: () => g(_)
          },
          _.id
        )) }),
        Q && /* @__PURE__ */ i(Ae, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ i(te, { variant: "glass", onSelect: () => void W(S, D + 1, !0), children: d ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function Ci({
  items: e,
  currentTime: t,
  enabled: c,
  halfScreen: g,
  maxLanesFull: y = 10,
  maxLanesHalf: f = 5,
  scrollDurationSec: k = 7.8
}) {
  if (!c || !Array.isArray(e) || e.length === 0) return [];
  const S = Math.max(0, Number(t || 0)), s = g ? Math.max(1, f) : Math.max(1, y), n = 5, o = (g ? 40 : 74) / s, B = Math.max(0, S - k), D = S + 0.08, A = new Array(s).fill(-1), Q = new Array(Math.max(2, Math.floor(s / 2))).fill(-1), K = [], d = Math.max(0, B - k);
  for (let ie = 0; ie < e.length; ie += 1) {
    const R = e[ie];
    if (R.timeSec < d) continue;
    if (R.timeSec > D) break;
    const j = R.mode === 4 || R.mode === 5, W = j ? 4 : k, ce = R.timeSec <= S + 0.08 && R.timeSec + W >= S;
    let P = 0;
    if (j) {
      let H = 0;
      for (let x = 0; x < Q.length; x += 1) {
        if (Q[x] <= R.timeSec) {
          H = x;
          break;
        }
        Q[x] < Q[H] && (H = x);
      }
      Q[H] = R.timeSec + 3.8, P = R.mode === 4 && !g ? Math.max(0, s - 1 - H) : H;
    } else {
      const H = Math.min(2.6, Math.max(1.2, R.text.length * 0.14));
      let x = -1;
      for (let X = 0; X < s; X += 1)
        if (A[X] <= R.timeSec) {
          x = X;
          break;
        }
      if (x === -1) {
        if (ce)
          continue;
        x = ie % s;
      }
      A[x] = R.timeSec + H, P = x;
    }
    if (!ce) continue;
    const ae = Math.max(0, S - R.timeSec), _ = Math.min(1, ae / W), z = Number((n + P * o).toFixed(2));
    K.push({
      id: R.id,
      text: R.text,
      colorHex: R.colorHex || "#ffffff",
      mode: R.mode,
      lane: P,
      totalLanes: s,
      topPercent: z,
      progress: _,
      durationSec: W
    });
  }
  return K;
}
function Mi(e, t) {
  if (e.isActive === !1) return null;
  const c = typeof e.currentTime == "number" ? e.currentTime : e.position, g = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, y = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof c == "number" ? c : t,
    paused: g,
    rate: Math.max(0.25, y)
  };
}
const Ai = ({
  items: e,
  currentTime: t,
  enabled: c,
  halfScreen: g,
  mediaKey: y
}) => {
  const [f, k] = F(t), S = J({
    mediaTime: t,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), s = J({ value: t, changedAt: Date.now() });
  he(() => {
    const l = typeof performance < "u" ? performance.now() : Date.now();
    S.current = {
      mediaTime: t,
      perfMs: l,
      paused: !1,
      rate: 1
    }, s.current = { value: t, changedAt: Date.now() }, k(t);
  }, [y]), he(() => {
    if (We())
      return gt.onPlayerTick((l) => {
        const o = Mi(l, S.current.mediaTime);
        if (!o) return;
        const B = typeof performance < "u" ? performance.now() : Date.now();
        S.current = {
          mediaTime: o.mediaTime,
          perfMs: B,
          paused: o.paused,
          rate: o.rate
        };
      });
  }, []), he(() => {
    if (We()) return;
    const l = typeof performance < "u" ? performance.now() : Date.now(), o = Date.now(), B = s.current;
    Math.abs(t - B.value) > 0.02 && (s.current = { value: t, changedAt: o }, S.current = {
      mediaTime: t,
      perfMs: l,
      paused: !1,
      rate: S.current.rate
    });
  }, [t]), he(() => {
    if (!c || e.length === 0) return;
    let l = 0;
    const o = () => {
      const B = typeof performance < "u" ? performance.now() : Date.now(), D = S.current;
      let A = D.paused;
      !We() && Date.now() - s.current.changedAt > 650 && (A = !0);
      const Q = A ? 0 : Math.max(0, (B - D.perfMs) / 1e3) * D.rate;
      k(D.mediaTime + Q), l = requestAnimationFrame(o);
    };
    return l = requestAnimationFrame(o), () => cancelAnimationFrame(l);
  }, [c, e.length]);
  const n = Pe(
    () => Ci({
      items: e,
      currentTime: f,
      enabled: c,
      halfScreen: g
    }),
    [e, f, c, g]
  );
  return !c || n.length === 0 ? null : /* @__PURE__ */ i(
    "div",
    {
      className: `bili-dm-stage ${g ? "is-half" : "is-full"}`,
      "aria-hidden": "true",
      "data-danmaku-mode": g ? "half" : "full",
      children: n.map((l) => {
        if (l.mode === 4 || l.mode === 5)
          return /* @__PURE__ */ i(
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
        const B = 102 - l.progress * 144;
        return /* @__PURE__ */ i(
          "span",
          {
            className: "bili-dm-item is-scroll",
            style: {
              top: `${l.topPercent}%`,
              color: l.colorHex,
              transform: `translate3d(${B.toFixed(3)}vw, 0, 0)`
            },
            children: l.text
          },
          l.id
        );
      })
    }
  );
};
function xi(e) {
  return `${e.bvid || ""}:${e.epId || ""}:${e.seasonId || ""}:${e.page || 1}:${e.cid || 0}:${e.url || ""}`;
}
function _i(e, t) {
  var f, k, S, s, n, l;
  const c = e.page || 1, g = lt(t), y = c > 1 ? (f = g.find((o) => o.page === c)) == null ? void 0 : f.cid : void 0;
  return {
    bvid: e.bvid || ((k = t == null ? void 0 : t.video) == null ? void 0 : k.bvid) || "",
    aid: e.aid || ((S = t == null ? void 0 : t.video) == null ? void 0 : S.aid) || 0,
    cid: e.cid || y || (c <= 1 ? (s = t == null ? void 0 : t.video) == null ? void 0 : s.cid : 0) || 0,
    epId: e.epId || ((n = t == null ? void 0 : t.video) == null ? void 0 : n.epId) || "",
    seasonId: e.seasonId || ((l = t == null ? void 0 : t.video) == null ? void 0 : l.seasonId) || ""
  };
}
const Pi = ({
  detail: e,
  target: t,
  onBack: c,
  onSwitchEpisodeOrVideo: g,
  onOpenUpSpace: y,
  onRequireLogin: f,
  onPatchDetail: k,
  actionHandleRef: S
}) => {
  const { toast: s } = Oe(), [n, l] = jt(Ye), o = n.danmakuEnabled, B = n.danmakuHalfScreen, D = n.preferredQn || 80, A = xi(t), [Q, K] = F({ key: A, data: null, loading: !0, error: null }), d = Q.key === A ? Q.data : null, ie = Q.key === A ? Q.loading : !0, R = Q.key === A ? Q.error : null, [j, W] = F([]), ce = L((a) => a.startSeconds && a.startSeconds > 0 ? Math.floor(a.startSeconds) : !a.epId && !a.bvid && !a.seasonId && !a.aid && !a.cid ? 0 : Wt({
    bvid: a.bvid,
    aid: a.aid,
    cid: a.cid,
    epId: a.epId,
    seasonId: a.seasonId,
    page: a.page
  }), []), [P, ae] = F(() => ({
    key: A,
    sec: ce(t)
  })), _ = P.key === A ? P.sec : ce(t), [z, H] = F(_), x = J(_), X = J(0), ve = J(0), be = J(0), ge = J(Zt()), u = e == null ? void 0 : e.video, V = e == null ? void 0 : e.owner, h = e == null ? void 0 : e.relation, oe = Pe(() => lt(e), [e]), M = (e == null ? void 0 : e.related) || [], O = J({
    streamKey: "",
    title: "",
    hasRealTitle: !1
  }), ee = J(0), ne = t.page || 1, xe = Pe(
    () => {
      var a;
      return ne > 1 ? (a = oe.find((v) => v.page === ne)) == null ? void 0 : a.cid : void 0;
    },
    [ne, oe]
  ), ke = Pe(
    () => ({
      bvid: t.bvid || (d == null ? void 0 : d.bvid) || (u == null ? void 0 : u.bvid) || "",
      aid: t.aid || (d == null ? void 0 : d.aid) || (u == null ? void 0 : u.aid) || 0,
      cid: t.cid || (d == null ? void 0 : d.cid) || xe || (ne <= 1 ? u == null ? void 0 : u.cid : 0) || 0,
      epId: t.epId || (d == null ? void 0 : d.epId) || (u == null ? void 0 : u.epId) || "",
      seasonId: t.seasonId || (u == null ? void 0 : u.seasonId) || ""
    }),
    [
      t.bvid,
      t.aid,
      t.cid,
      t.epId,
      t.seasonId,
      ne,
      xe,
      d == null ? void 0 : d.bvid,
      d == null ? void 0 : d.aid,
      d == null ? void 0 : d.cid,
      d == null ? void 0 : d.epId,
      u == null ? void 0 : u.bvid,
      u == null ? void 0 : u.aid,
      u == null ? void 0 : u.cid,
      u == null ? void 0 : u.epId,
      u == null ? void 0 : u.seasonId
    ]
  ), $e = J(ke);
  $e.current = ke;
  const Ne = J({
    streamKey: A,
    page: ne,
    ids: ke,
    video: u,
    ownerName: V == null ? void 0 : V.name,
    durationSec: (d == null ? void 0 : d.duration) || 0,
    timeSec: _,
    actualDurationSec: 0,
    flushedAtSec: null
  });
  he(() => {
    Ne.current.streamKey === A && (Ne.current.ids = ke, Ne.current.video = u, Ne.current.ownerName = V == null ? void 0 : V.name, Ne.current.durationSec = (d == null ? void 0 : d.duration) || 0);
  }, [A, ke, u, V == null ? void 0 : V.name, d == null ? void 0 : d.duration]);
  const U = ke.bvid, Y = ke.aid, Te = ke.cid, m = ke.epId, T = L(
    async (a, v) => {
      const N = ++ee.current, Ie = $e.current;
      K((se) => ({
        key: A,
        data: se.key === A ? se.data : null,
        loading: !0,
        error: null
      }));
      try {
        const se = await G.playUrl({
          bvid: Ie.bvid || void 0,
          aid: Ie.aid || void 0,
          cid: Ie.cid || void 0,
          epId: Ie.epId || void 0,
          seasonId: Ie.seasonId || void 0,
          url: t.url || void 0,
          page: t.page || 1,
          qn: a
        });
        if (N !== ee.current) return;
        if (!se.ok || !se.videoUrl) {
          K({
            key: A,
            data: null,
            loading: !1,
            error: se.error || "无法解析该视频播放地址"
          });
          return;
        }
        if (typeof v == "number" && ae({ key: A, sec: Math.max(0, Math.floor(v)) }), K({ key: A, data: se, loading: !1, error: null }), se.cid) {
          const Ue = await G.danmaku({ cid: se.cid });
          N === ee.current && Ue.ok && Array.isArray(Ue.items) && W(Ue.items);
        }
      } finally {
        N === ee.current && K(
          (se) => se.key === A && se.loading ? { ...se, loading: !1 } : se
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [A]
  ), $ = L((a, v = !0) => {
    const { ids: N, page: Ie, video: se, ownerName: Ue, durationSec: Pt, timeSec: Qe, actualDurationSec: $t, flushedAtSec: ut } = a, Xe = Math.floor(Number(Qe) || 0);
    if (!(v && ut !== null && Xe === ut) && (N.aid && N.cid && Qe > 0 && (v && (a.flushedAtSec = Xe), ge.current.report(N.aid, N.cid, Qe, v)), se && Qe > 2)) {
      const ft = Je({ ...N, page: Ie });
      ft && pt({
        id: ft,
        bvid: N.bvid || void 0,
        cid: N.cid || void 0,
        page: Ie > 1 ? Ie : void 0,
        epId: N.epId || void 0,
        url: se.url,
        title: se.title,
        author: Ue,
        cover: se.cover,
        progressSec: Xe,
        durationSec: Math.floor($t || Pt || 0),
        updatedAt: Date.now()
      });
    }
  }, []), le = L(
    (a = !0) => {
      $(Ne.current, a);
    },
    [$]
  );
  he(() => {
    var v;
    const a = ce(t);
    return ge.current.reset(), x.current = a, X.current = 0, ve.current = 0, be.current = 0, Ne.current = {
      streamKey: A,
      page: t.page || 1,
      ids: _i(t, e),
      video: e == null ? void 0 : e.video,
      ownerName: (v = e == null ? void 0 : e.owner) == null ? void 0 : v.name,
      durationSec: 0,
      timeSec: a,
      actualDurationSec: 0,
      flushedAtSec: null
    }, ae({ key: A, sec: a }), H(a), W([]), T(D), () => {
      $(Ne.current, !0);
    };
  }, [A]);
  const re = L((a, v) => {
    x.current = a, v > 0 && (X.current = v);
    const N = Ne.current;
    N.timeSec = a, N.flushedAtSec = null, v > 0 && (N.actualDurationSec = v);
    const Ie = Date.now();
    Ie - be.current >= 220 && (be.current = Ie, H(a));
    const se = N.ids;
    if (se.aid && se.cid && ge.current.report(se.aid, se.cid, a, !1), N.video && Ie - ve.current >= 5e3 && a > 2) {
      ve.current = Ie;
      const Ue = Je({ ...se, page: N.page });
      Ue && pt({
        id: Ue,
        bvid: se.bvid || void 0,
        cid: se.cid || void 0,
        page: N.page > 1 ? N.page : void 0,
        epId: se.epId || void 0,
        url: N.video.url,
        title: N.video.title,
        author: N.ownerName,
        cover: N.video.cover,
        progressSec: Math.floor(a),
        durationSec: Math.floor(v || N.durationSec || 0),
        updatedAt: Ie
      });
    }
  }, []), de = L(() => {
    const a = !o;
    return l((v) => ({ ...v, danmakuEnabled: a })), s(a ? "弹幕已开启" : "弹幕已关闭"), a;
  }, [o, l, s]), we = L(() => {
    const a = !B;
    return l((v) => ({ ...v, danmakuHalfScreen: a })), s(a ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), a;
  }, [B, l, s]), _e = L(
    async (a, v) => {
      l((N) => ({ ...N, preferredQn: a })), s(`正在切换至 ${v}…`), await T(a, x.current);
    },
    [l, s, T]
  ), Fe = L(async () => {
    if (!U) return;
    const a = !(h != null && h.liked), v = await G.likeVideo(U, a);
    if (v.needLogin) {
      f();
      return;
    }
    v.ok ? (k((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: a }
    })), s(a ? "已点赞支持 UP 主" : "已取消点赞")) : s(v.error || "点赞失败");
  }, [U, h == null ? void 0 : h.liked, f, k, s]), r = L(async () => {
    if (!U) return;
    const a = await G.coinVideo(U, 1);
    if (a.needLogin) {
      f();
      return;
    }
    a.ok ? (k((v) => {
      var N;
      return {
        ...v,
        relation: {
          ...v.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((N = v.relation) == null ? void 0 : N.coinCount) || 0) + 1)
        }
      };
    }), s("投币成功 +1")) : s(a.error || "投币失败");
  }, [U, f, k, s]), C = L(async () => {
    if (!Y) return;
    const a = !(h != null && h.favorited), v = await G.favVideo(Y, a);
    if (v.needLogin) {
      f();
      return;
    }
    v.ok ? (k((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: a }
    })), s(a ? "已收藏" : "已取消收藏")) : s(v.error || "收藏失败");
  }, [Y, h == null ? void 0 : h.favorited, f, k, s]), p = L(async () => {
    if (!U) return;
    const a = await G.tripleVideo(U);
    if (a.needLogin) {
      f();
      return;
    }
    a.ok ? (k((v) => {
      var N;
      return {
        ...v,
        relation: {
          ...v.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((N = v.relation) == null ? void 0 : N.coinCount) || 0),
          favorited: !0
        }
      };
    }), s("⚡ 一键三连成功！")) : s(a.error || "一键三连失败");
  }, [U, f, k, s]), I = L(async () => {
    if (!(V != null && V.mid)) return;
    const a = !(h != null && h.following), v = await G.followUser(V.mid, a);
    if (v.needLogin) {
      f();
      return;
    }
    v.ok ? (k((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: a },
      owner: N.owner ? { ...N.owner, following: a } : N.owner
    })), s(a ? `已关注 ${V.name}` : `已取消关注 ${V.name}`)) : s(v.error || "操作失败");
  }, [V == null ? void 0 : V.mid, V == null ? void 0 : V.name, h == null ? void 0 : h.following, f, k, s]), w = Pe(() => {
    var v;
    const a = (v = d == null ? void 0 : d.qualities) == null ? void 0 : v.find((N) => N.qn === d.currentQn);
    return (a == null ? void 0 : a.label) || (d != null && d.currentQn ? `${d.currentQn}P` : "高清");
  }, [d]);
  he(() => {
    if (S)
      return S.current = {
        toggleDanmaku: de,
        toggleHalfScreen: we,
        setQualityByLabel: async (a) => {
          const N = ((d == null ? void 0 : d.qualities) || []).find((Ie) => Ie.label.toLowerCase().includes(a.toLowerCase()));
          return N ? (await _e(N.qn, N.label), !0) : !1;
        },
        like: Fe,
        triple: p,
        getSnapshot: () => ({
          title: (u == null ? void 0 : u.title) || t.title || "",
          bvid: U,
          cid: (d == null ? void 0 : d.cid) || Te,
          currentQn: d == null ? void 0 : d.currentQn,
          qualities: ((d == null ? void 0 : d.qualities) || []).map((a) => a.label),
          danmakuEnabled: o,
          danmakuHalfScreen: B,
          currentTime: Math.floor(x.current)
        })
      }, () => {
        S.current = null;
      };
  }, [
    S,
    de,
    we,
    d,
    _e,
    Fe,
    p,
    u == null ? void 0 : u.title,
    t.title,
    U,
    Te,
    o,
    B
  ]);
  const q = Pe(() => {
    if (oe.length === 0) return -1;
    if (m) {
      const v = oe.findIndex((N) => N.epId === m || N.id === `ep${m}`);
      if (v >= 0) return v;
    }
    if (ne > 1) {
      const v = oe.findIndex((N) => N.page === ne);
      if (v >= 0) return v;
    }
    const a = oe.findIndex((v) => Te && v.cid === Te || U && v.bvid === U);
    return a >= 0 ? a : 0;
  }, [oe, m, ne, Te, U]), ue = Pe(() => {
    if (oe.length !== 0)
      return oe.map((a, v) => ({
        id: a.id,
        title: a.title,
        subtitle: a.badge || a.duration,
        duration: a.durationSec,
        active: v === q,
        onSelect: () => {
          le(!0), g({
            bvid: a.bvid || U,
            aid: a.aid || Y,
            cid: a.cid,
            epId: a.epId,
            seasonId: t.seasonId || (u == null ? void 0 : u.seasonId),
            url: a.url,
            page: a.page,
            title: a.title
          });
        }
      }));
  }, [oe, q, le, g, U, Y, t.seasonId, u == null ? void 0 : u.seasonId]), fe = Pe(() => {
    if (q < 0 || q + 1 >= oe.length) return;
    const a = oe[q + 1];
    return {
      title: a.title,
      subtitle: a.badge || "下一集",
      onPlayNext: () => {
        le(!0), g({
          bvid: a.bvid || U,
          aid: a.aid || Y,
          cid: a.cid,
          epId: a.epId,
          seasonId: t.seasonId || (u == null ? void 0 : u.seasonId),
          url: a.url,
          page: a.page,
          title: a.title
        });
      }
    };
  }, [q, oe, le, g, U, Y, t.seasonId, u == null ? void 0 : u.seasonId]), Se = Pe(
    () => [
      {
        id: "bili-danmaku",
        label: o ? "关闭弹幕" : "开启弹幕",
        icon: o ? /* @__PURE__ */ i(Ct, {}) : /* @__PURE__ */ i(fi, {}),
        active: o,
        onSelect: () => {
          de();
        }
      },
      {
        id: "bili-danmaku-half",
        label: B ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ i(pi, {}),
        active: B,
        onSelect: () => {
          we();
        }
      },
      {
        id: "bili-like",
        label: h != null && h.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ i(nt, {}),
        active: !!(h != null && h.liked),
        onSelect: () => {
          Fe();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ i(rt, {}),
        active: !!(h != null && h.liked && ((h == null ? void 0 : h.coinCount) || 0) > 0 && (h != null && h.favorited)),
        onSelect: () => {
          p();
        }
      }
    ],
    [
      o,
      B,
      h == null ? void 0 : h.liked,
      h == null ? void 0 : h.coinCount,
      h == null ? void 0 : h.favorited,
      de,
      we,
      Fe,
      p
    ]
  ), Le = Pe(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer: a }) => /* @__PURE__ */ b("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ i(Ee, { title: "清晰度与音画规格", footer: "高码率 4K / HDR / 杜比视界需登录哔哩哔哩账号（或大会员）", children: ((d == null ? void 0 : d.qualities) || []).map((v) => /* @__PURE__ */ i(
            qe,
            {
              title: v.label,
              subtitle: [v.hdr ? "HDR" : "", v.dolby ? "杜比音效" : "", v.codecs || ""].filter(Boolean).join(" · ") || void 0,
              value: v.qn === (d == null ? void 0 : d.currentQn) ? "当前" : v.available === !1 ? "需登录/会员" : void 0,
              checked: v.qn === (d == null ? void 0 : d.currentQn),
              onSelect: () => {
                a(), _e(v.qn, v.label);
              }
            },
            v.qn
          )) }),
          /* @__PURE__ */ b(Ee, { title: "弹幕显示设置", children: [
            /* @__PURE__ */ i(mt, { title: "开启实时弹幕", checked: o, onToggle: () => de() }),
            /* @__PURE__ */ i(
              mt,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: B,
                onToggle: () => we()
              }
            )
          ] })
        ] })
      },
      {
        id: "interact",
        label: "互动三连",
        render: ({ closeDrawer: a }) => /* @__PURE__ */ b("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ b(Ee, { title: "互动支持", children: [
            /* @__PURE__ */ i(
              qe,
              {
                title: "一键三连（点赞 + 投币 + 收藏）",
                icon: /* @__PURE__ */ i(rt, {}),
                checked: !!(h != null && h.liked && ((h == null ? void 0 : h.coinCount) || 0) > 0 && (h != null && h.favorited)),
                onSelect: () => void p()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: h != null && h.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ i(nt, {}),
                checked: !!(h != null && h.liked),
                onSelect: () => void Fe()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ i(Nt, {}),
                value: h != null && h.coinCount ? `已投 ${h.coinCount} 枚` : void 0,
                onSelect: () => void r()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: h != null && h.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ i(It, {}),
                checked: !!(h != null && h.favorited),
                onSelect: () => void C()
              }
            )
          ] }),
          V && V.mid > 0 && /* @__PURE__ */ b(Ee, { title: "UP 主", children: [
            /* @__PURE__ */ i(
              qe,
              {
                title: h != null && h.following ? `已关注 ${V.name}` : `关注 ${V.name}`,
                subtitle: `${Ce(V.fans)} 粉丝`,
                icon: h != null && h.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
                checked: !!(h != null && h.following),
                onSelect: () => void I()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: `进入 ${V.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  a(), le(!0), y(V.mid, V.name);
                }
              }
            )
          ] })
        ] })
      },
      ...M.length > 0 ? [
        {
          id: "related",
          label: "相关推荐",
          render: ({ closeDrawer: a }) => /* @__PURE__ */ i("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ i(Ee, { title: "接下来播放推荐", children: M.slice(0, 12).map((v) => /* @__PURE__ */ i(
            qe,
            {
              title: v.title,
              subtitle: [v.author, v.view ? `${Ce(v.view)}播放` : "", v.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                a(), le(!0), g({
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
      d == null ? void 0 : d.qualities,
      d == null ? void 0 : d.currentQn,
      o,
      B,
      h,
      V,
      M,
      _e,
      de,
      we,
      p,
      Fe,
      r,
      C,
      I,
      le,
      y,
      g
    ]
  ), Ve = ie || !(d != null && d.videoUrl);
  if (vt(() => (le(!0), c(), !0), Ve), Ve)
    return /* @__PURE__ */ i("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ b("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ i("div", { className: "t-title3", children: ie ? "正在准备硬解播放流…" : R || "播放准备失败" }),
      /* @__PURE__ */ b("p", { className: "t-body bili-secondary", children: [
        (u == null ? void 0 : u.title) || t.title || U || "哔哩哔哩视频",
        _ > 0 ? ` · 将从 ${Jt(_)} 续播` : ""
      ] }),
      /* @__PURE__ */ b(Ae, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !ie && /* @__PURE__ */ i(te, { variant: "solid", autoFocus: !0, onSelect: () => void T(D), children: "重试解析" }),
        /* @__PURE__ */ i(
          te,
          {
            variant: "glass",
            icon: /* @__PURE__ */ i(je, {}),
            autoFocus: ie,
            onSelect: () => {
              le(!0), c();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const E = q >= 0 ? oe[q] : null, Z = (u == null ? void 0 : u.title) || t.title || "", me = !!Z, Re = E && oe.length > 1 ? `${Z || U || "哔哩哔哩"} · ${E.title}` : Z || U || "哔哩哔哩";
  (O.current.streamKey !== A || !O.current.title || !O.current.hasRealTitle && me) && (O.current = {
    streamKey: A,
    title: Re,
    hasRealTitle: me
  });
  const De = O.current.title;
  return /* @__PURE__ */ i("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ i(
    zt,
    {
      src: ht(d.videoUrl),
      audioSrc: d.audioUrl ? ht(d.audioUrl) : void 0,
      headers: d.headers,
      preferNativeMpv: !0,
      title: De,
      subtitle: V != null && V.name ? `UP · ${V.name}` : (u == null ? void 0 : u.tname) || "哔哩哔哩",
      description: u == null ? void 0 : u.desc,
      metadataBadges: [
        w,
        d.mode === "dash" ? "DASH 硬解" : "MP4",
        o ? B ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: Me((u == null ? void 0 : u.backdrop) || (u == null ? void 0 : u.cover)),
      startSeconds: _,
      episodes: ue,
      nextEpisode: fe,
      onTimeUpdate: re,
      onEnded: () => {
        le(!0);
      },
      onBack: () => {
        le(!0), c();
      },
      overlaySlot: /* @__PURE__ */ i(
        Ai,
        {
          items: j,
          currentTime: z,
          enabled: o,
          halfScreen: B,
          mediaKey: A
        }
      ),
      quickActions: Se,
      extraTabs: Le
    }
  ) });
};
function _t(e) {
  if (!e || e.route !== "ai" && !e.command) return null;
  const t = e.command || {}, c = typeof t.tool == "string" ? t.tool.trim() : "";
  if (!c) return null;
  const g = t.args && typeof t.args == "object" && !Array.isArray(t.args) ? t.args : {};
  return { tool: c, args: g };
}
function Ge(e) {
  if (e.detailKey) return e.detailKey;
  const t = e.url ? Ke(e.url) : {}, c = e.id ? Ke(e.id) : {}, g = e.bvid ? Ke(e.bvid) : {}, y = e.seasonId || t.seasonId || c.seasonId, f = e.epId || t.epId || c.epId, k = e.bvid || t.bvid || c.bvid || g.bvid;
  return y ? `ss${y}` : f ? `ep${f}` : k || String(e.id || e.url || "");
}
const bt = ({ launch: e }) => {
  var le, re, de, we, _e, Fe;
  const { exit: t, toast: c } = Oe(), g = Lt(), y = Et({ key: "browse", kind: "browse" }), [f, k] = F({ loggedIn: !1 }), [S, s] = F("home"), [n, l] = F([]), [o, B] = F([]), [D, A] = F([]), [Q, K] = F(!0), [d, ie] = F(!1), [R, j] = F(1), [W, ce] = F(!1), [P, ae] = F(!1), [_, z] = F(""), [H, x] = F(!1), [X, ve] = F({}), be = J(X);
  be.current = X;
  const ge = J(null), u = J(null), V = J(null), h = J(0), oe = J(S);
  oe.current = S;
  const M = L(async () => {
    const r = await G.userProfile();
    r && typeof r.loggedIn == "boolean" && k(r);
  }, []);
  he(() => {
    M();
  }, [M]);
  const O = L(async (r, C = 1, p = !1) => {
    const I = ++h.current;
    p || (l([]), B([]), A([]), ce(!1)), K(!0), ie(!1);
    try {
      if (r === "home") {
        const w = await G.homeFeed(C);
        if (I !== h.current || oe.current !== "home") return;
        if (w.ok) {
          const q = w.shelves && w.shelves.length > 0 ? w.shelves : Array.isArray(w.items) && w.items.length > 0 ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9", items: w.items }] : [];
          l(w.heroItems || []), B(q), A([]);
        }
      } else if (r === "popular") {
        const w = await G.popularFeed(C, 24);
        if (I !== h.current || oe.current !== "popular") return;
        if (w.ok) {
          l([]), B([]), j(C), ce(!!w.hasMore);
          const q = w.items || [];
          A((ue) => {
            if (!p) return q;
            const fe = new Set(ue.map((Se) => Se.id));
            return [...ue, ...q.filter((Se) => !fe.has(Se.id))];
          });
        }
      } else if (r === "bangumi") {
        const w = await G.bangumiFeed(C);
        if (I !== h.current || oe.current !== "bangumi") return;
        if (w.ok) {
          const q = w.shelves && w.shelves.length > 0 ? w.shelves : Array.isArray(w.items) && w.items.length > 0 ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9", items: w.items }] : [];
          l(w.heroItems || []), B(q), A([]);
        }
      } else if (r === "dynamic") {
        const w = await G.dynamicFeed(C);
        if (I !== h.current || oe.current !== "dynamic") return;
        l([]), B([]), w.needLogin ? (ie(!0), A([])) : A(w.items || []);
      } else if (r === "history") {
        const w = await G.historyFeed();
        if (I !== h.current || oe.current !== "history") return;
        l([]), B([]), w.needLogin ? (ie(!0), A([])) : A(w.items || []);
      }
    } finally {
      I === h.current && K(!1);
    }
  }, []);
  he(() => {
    O(S, 1, !1);
  }, [S, O]);
  const ee = L(
    async (r, C) => {
      ve((I) => {
        var w;
        return {
          ...I,
          [r]: (w = I[r]) != null && w.detail ? I[r] : { detail: null, loading: !0, error: null }
        };
      });
      const p = await G.videoDetail(C);
      return ve((I) => ({
        ...I,
        [r]: {
          detail: p.ok ? p : null,
          loading: !1,
          error: p.ok ? null : p.error || "获取视频详情失败"
        }
      })), p;
    },
    []
  ), ne = L(
    (r) => {
      const C = typeof r == "string" ? r : r.url || r.bvid || r.id, p = Ke(C), I = typeof r == "object" && r.bvid || p.bvid, w = typeof r == "object" && r.epId || p.epId, q = typeof r == "object" && r.seasonId || p.seasonId, ue = typeof r == "object" ? r.url : C.startsWith("http") ? C : void 0, fe = Ge({
        seasonId: q,
        epId: w,
        bvid: I,
        id: typeof r == "object" ? r.id : C,
        url: ue
      });
      fe && (y.push({
        key: `detail-${fe}-${Date.now()}`,
        kind: "detail",
        mediaKey: fe,
        bvid: I,
        epId: w,
        seasonId: q,
        url: ue,
        page: p.page
      }), ee(fe, { bvid: I, epId: w, seasonId: q, id: fe, url: ue, page: p.page }));
    },
    [y, ee]
  ), xe = L(
    (r) => {
      var Le;
      const C = r.url || r.bvid || r.id || "", p = Ke(C), I = r.bvid || p.bvid, w = r.epId || p.epId, q = r.seasonId || p.seasonId, ue = r.page || p.page || 1, fe = r.startSeconds ?? p.t, Se = Ge({
        detailKey: r.detailKey,
        seasonId: q,
        epId: w,
        bvid: I,
        id: r.id,
        url: r.url
      });
      Se && (y.push({
        key: `play-${Se}-${ue}-${Date.now()}`,
        kind: "play",
        mediaKey: Se,
        bvid: I,
        aid: r.aid,
        cid: r.cid,
        epId: w,
        seasonId: q,
        url: r.url,
        page: ue,
        startSeconds: fe,
        title: r.title
      }), (Le = be.current[Se]) != null && Le.detail || ee(Se, { bvid: I, epId: w, seasonId: q, id: Se, url: r.url, page: ue }));
    },
    [y, ee]
  ), ke = L(
    (r, C) => {
      r && y.push({
        key: `space-${r}-${Date.now()}`,
        kind: "space",
        mid: r,
        name: C
      });
    },
    [y]
  ), $e = L(
    (r, C) => {
      ve((p) => {
        const I = p[r];
        return I != null && I.detail ? {
          ...p,
          [r]: { ...I, detail: C(I.detail) }
        } : p;
      });
    },
    []
  ), Ne = L((r, C) => {
    ve((p) => {
      var w, q;
      const I = { ...p };
      for (const [ue, fe] of Object.entries(I))
        ((q = (w = fe.detail) == null ? void 0 : w.owner) == null ? void 0 : q.mid) === r && (I[ue] = {
          ...fe,
          detail: {
            ...fe.detail,
            owner: { ...fe.detail.owner, following: C },
            relation: {
              ...fe.detail.relation || { liked: !1, coinCount: 0, favorited: !1, following: C },
              following: C
            }
          }
        });
      return I;
    });
  }, []), U = y.current, Y = (U.kind === "detail" || U.kind === "play") && ((le = X[U.mediaKey]) == null ? void 0 : le.detail) || null, Te = Pe(() => {
    var r, C;
    return U.kind === "play" ? null : {
      scene: "nas.browse",
      title: U.kind === "detail" ? ((r = Y == null ? void 0 : Y.video) == null ? void 0 : r.title) || "视频详情" : U.kind === "space" ? U.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: U.kind === "detail" ? (C = Y == null ? void 0 : Y.owner) == null ? void 0 : C.name : void 0
    };
  }, [U, Y]);
  Vt(Te);
  const m = Pe(() => {
    if (D.length > 0) return D;
    const r = o.flatMap((C) => C.items);
    return [...n, ...r];
  }, [D, o, n]), T = J({
    currentRoute: U,
    currentDetail: Y,
    visibleFeedItems: m,
    feedLoading: Q,
    activeTab: S,
    user: f,
    loginOpen: H,
    searchOpen: P
  });
  T.current = {
    currentRoute: U,
    currentDetail: Y,
    visibleFeedItems: m,
    feedLoading: Q,
    activeTab: S,
    user: f,
    loginOpen: H,
    searchOpen: P
  };
  const $ = L(
    async (r, C = {}) => {
      var I, w, q, ue, fe, Se, Le, Ve;
      const p = T.current;
      if (r === "get_feed")
        return {
          ok: !0,
          route: p.currentRoute.kind || "browse",
          activeTab: p.activeTab,
          loggedIn: p.user.loggedIn,
          itemCount: p.visibleFeedItems.length,
          items: p.visibleFeedItems.slice(0, 12).map((E, Z) => ({
            index: Z,
            bvid: E.bvid || E.id,
            title: E.title,
            author: E.author
          })),
          detail: (I = p.currentDetail) != null && I.video ? {
            bvid: p.currentDetail.video.bvid,
            title: p.currentDetail.video.title,
            owner: (w = p.currentDetail.owner) == null ? void 0 : w.name,
            episodes: ((q = p.currentDetail.episodes) == null ? void 0 : q.length) || 0
          } : null,
          player: ((ue = u.current) == null ? void 0 : ue.getSnapshot()) || null
        };
      if (r === "open_up_space")
        return (Se = (fe = p.currentDetail) == null ? void 0 : fe.owner) != null && Se.mid ? (ke(p.currentDetail.owner.mid, p.currentDetail.owner.name), { ok: !0, mid: p.currentDetail.owner.mid, name: p.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (r === "follow_up") {
        const E = ((Ve = (Le = p.currentDetail) == null ? void 0 : Le.owner) == null ? void 0 : Ve.mid) || (p.currentRoute.kind === "space" ? p.currentRoute.mid : 0);
        if (!E) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const Z = C.follow !== !1, me = await G.followUser(E, Z);
        return me.needLogin ? (x(!0), { ok: !1, needLogin: !0 }) : (me.ok && Ne(E, Z), me);
      }
      if (r === "switch_tab") {
        const E = String(C.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(E) ? (y.reset({ key: "browse", kind: "browse" }), ae(!1), z(""), x(!1), s(E), { ok: !0, tabId: E }) : { ok: !1, error: `未知标签: ${E}` };
      }
      if (r === "search_videos") {
        const E = String(C.keyword || "").trim();
        if (!E) return { ok: !1, error: "缺少搜索关键词" };
        z(E), ae(!0);
        const Z = await G.searchVideos(E, 1, "totalrank");
        return {
          ok: Z.ok,
          keyword: E,
          items: (Z.items || []).slice(0, 10).map((me, Re) => ({
            index: Re,
            bvid: me.bvid || me.id,
            title: me.title,
            author: me.author
          }))
        };
      }
      if (r === "open_video") {
        if (C.id) {
          const me = String(C.id).trim();
          return xe({ id: me, url: me.startsWith("http") ? me : void 0 }), { ok: !0, id: me };
        }
        let E = p.visibleFeedItems;
        if (E.length === 0 && p.feedLoading)
          return V.current = { ...C }, { ok: !0, pending: !0 };
        if (E.length === 0) {
          const me = await G.homeFeed(1);
          if (me.ok) {
            const Re = (me.shelves || []).flatMap((De) => De.items);
            E = [...me.heroItems || [], ...Re];
          }
          if (E.length === 0) {
            const Re = await G.popularFeed(1, 12);
            Re.ok && Array.isArray(Re.items) && (E = Re.items);
          }
        }
        let Z;
        if (typeof C.index == "number" && E[C.index])
          Z = E[C.index];
        else if (typeof C.title == "string" && C.title.trim()) {
          const me = C.title.trim().toLowerCase();
          Z = E.find((Re) => Re.title.toLowerCase().includes(me));
        }
        return Z ? (xe({
          url: Z.url,
          bvid: Z.bvid,
          epId: Z.epId,
          seasonId: Z.seasonId,
          cid: Z.cid,
          aid: Z.aid,
          title: Z.title
        }), { ok: !0, bvid: Z.bvid || Z.id, title: Z.title }) : { ok: !1, error: "未找到匹配的视频" };
      }
      if (r === "open_login_qr")
        return x(!0), { ok: !0 };
      if (r === "go_back")
        return p.loginOpen ? (x(!1), { ok: !0, action: "closed_login" }) : p.searchOpen ? (ae(!1), z(""), { ok: !0, action: "closed_search" }) : y.canPop ? (y.pop(), { ok: !0, action: "popped_route" }) : (t(), { ok: !0, action: "exited_app" });
      if (r === "player_control") {
        const E = u.current;
        if (!E) return { ok: !1, error: "当前未处于播放界面" };
        const Z = String(C.action || "");
        return Z === "toggle_danmaku" ? { ok: !0, danmakuEnabled: E.toggleDanmaku() } : Z === "half_danmaku" ? { ok: !0, danmakuHalfScreen: E.toggleHalfScreen() } : Z === "set_quality" ? { ok: await E.setQualityByLabel(String(C.value || "1080P")) } : Z === "like" ? (await E.like(), { ok: !0 }) : Z === "triple_like" ? (await E.triple(), { ok: !0 }) : Z === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${Z}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${r}` };
    },
    [y, ke, Ne, xe, t]
  );
  return he(() => {
    const r = V.current;
    r && (m.length > 0 || !Q) && (V.current = null, $("open_video", r));
  }, [m, Q, $]), he(() => {
    var C, p;
    if (!g) {
      ge.current = null;
      return;
    }
    if (!e || e === ge.current || !e.route && !e.command) return;
    ge.current = e;
    const r = _t(e);
    if (r) {
      $(r.tool, r.args);
      return;
    }
    if (e.route === "play" && e.params) {
      xe({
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
      const I = typeof e.params.epId == "string" ? `ep${e.params.epId.replace(/^ep/i, "")}` : "", w = typeof e.params.seasonId == "string" ? `ss${e.params.seasonId.replace(/^ss/i, "")}` : "", q = String(
        e.params.bvid || I || w || e.params.url || e.params.id || ""
      );
      q && ne(q);
      return;
    }
    if (e.route === "search") {
      const I = String(((C = e.params) == null ? void 0 : C.keyword) || "");
      z(I), ae(!0);
      return;
    }
    if (e.route === "login") {
      x(!0);
      return;
    }
    if (e.route === "browse" && (ae(!1), z(""), x(!1), y.reset({ key: "browse", kind: "browse" }), (p = e.params) != null && p.tabId)) {
      const I = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(I) && s(I);
    }
  }, [g, e, xe, ne, $, y]), Ut({
    route: U.kind === "play" ? "play" : U.kind === "detail" ? "detail" : U.kind === "space" ? "up_space" : "browse",
    activeTab: S,
    loggedIn: f.loggedIn,
    userName: f.name || null,
    searchOpen: P,
    loginOpen: H,
    detailTitle: ((re = Y == null ? void 0 : Y.video) == null ? void 0 : re.title) || null,
    detailBvid: ((de = Y == null ? void 0 : Y.video) == null ? void 0 : de.bvid) || null,
    upName: ((we = Y == null ? void 0 : Y.owner) == null ? void 0 : we.name) || (U.kind === "space" ? U.name : null) || null,
    upMid: ((_e = Y == null ? void 0 : Y.owner) == null ? void 0 : _e.mid) || (U.kind === "space" ? U.mid : null) || null,
    player: ((Fe = u.current) == null ? void 0 : Fe.getSnapshot()) || null
  }), Be("get_feed", () => $("get_feed")), Be("open_up_space", () => $("open_up_space")), Be("follow_up", (r) => $("follow_up", r)), Be("switch_tab", (r) => $("switch_tab", r)), Be("search_videos", (r) => $("search_videos", r)), Be("open_video", (r) => $("open_video", r)), Be("open_login_qr", () => $("open_login_qr")), Be("go_back", () => $("go_back")), Be("player_control", (r) => $("player_control", r)), /* @__PURE__ */ b("div", { className: "bili-root", children: [
    /* @__PURE__ */ i(
      Ht,
      {
        stack: y.stack,
        onPop: y.pop,
        renderScreen: (r) => {
          if (r.kind === "browse")
            return /* @__PURE__ */ i(
              gi,
              {
                activeTab: S,
                onTabChange: s,
                user: f,
                heroItems: n,
                shelves: o,
                gridItems: D,
                loading: Q,
                needLogin: d,
                hasMorePopular: W,
                onRefresh: () => void O(S, 1, !1),
                onLoadMorePopular: () => void O("popular", R + 1, !0),
                onOpenSearch: () => {
                  z(""), ae(!0);
                },
                onOpenLogin: () => x(!0),
                onOpenDetail: ne,
                onPlayDirectly: (p) => xe({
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
          if (r.kind === "detail") {
            const p = X[r.mediaKey] || { detail: null, loading: !0, error: null };
            return /* @__PURE__ */ i(
              wi,
              {
                detailRecord: p,
                onBack: y.pop,
                onPlay: (I, w) => {
                  var q, ue, fe, Se, Le, Ve, E;
                  xe({
                    detailKey: r.mediaKey,
                    url: (w == null ? void 0 : w.url) || ((q = I.video) == null ? void 0 : q.url),
                    bvid: (w == null ? void 0 : w.bvid) || ((ue = I.video) == null ? void 0 : ue.bvid),
                    aid: (w == null ? void 0 : w.aid) || ((fe = I.video) == null ? void 0 : fe.aid),
                    cid: (w == null ? void 0 : w.cid) || ((Se = I.video) == null ? void 0 : Se.cid),
                    epId: (w == null ? void 0 : w.epId) || ((Le = I.video) == null ? void 0 : Le.epId),
                    seasonId: (Ve = I.video) == null ? void 0 : Ve.seasonId,
                    page: w == null ? void 0 : w.page,
                    title: (E = I.video) == null ? void 0 : E.title
                  });
                },
                onOpenRelated: ne,
                onOpenUpSpace: ke,
                onRequireLogin: () => x(!0),
                onPatchDetail: (I) => $e(r.mediaKey, I)
              }
            );
          }
          if (r.kind === "space")
            return /* @__PURE__ */ i(
              Ni,
              {
                mid: r.mid,
                name: r.name,
                onBack: y.pop,
                onSelectVideo: ne,
                onFollowSynced: Ne,
                onRequireLogin: () => x(!0)
              }
            );
          const C = X[r.mediaKey];
          return /* @__PURE__ */ i(
            Pi,
            {
              detail: (C == null ? void 0 : C.detail) || null,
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
              onSwitchEpisodeOrVideo: (p) => {
                var ue;
                const I = p.seasonId || (p.epId ? r.seasonId : void 0), w = !!(I && (p.epId || p.page)), q = Ge({
                  detailKey: w ? r.mediaKey : void 0,
                  seasonId: I,
                  epId: p.epId,
                  bvid: p.bvid,
                  url: p.url
                });
                y.replace({
                  key: `play-${q}-${p.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: q,
                  bvid: p.bvid,
                  aid: p.aid,
                  cid: p.cid,
                  epId: p.epId,
                  seasonId: I,
                  url: p.url,
                  page: p.page,
                  startSeconds: 0,
                  title: p.title
                }), q && !((ue = be.current[q]) != null && ue.detail) && ee(q, {
                  bvid: p.bvid,
                  epId: p.epId,
                  seasonId: I,
                  id: q,
                  url: p.url,
                  page: p.page
                });
              },
              onOpenUpSpace: ke,
              onRequireLogin: () => x(!0),
              onPatchDetail: (p) => $e(r.mediaKey, p),
              actionHandleRef: u
            }
          );
        }
      }
    ),
    /* @__PURE__ */ i(
      yi,
      {
        open: P,
        initialKeyword: _,
        onClose: () => {
          ae(!1), z("");
        },
        onSelectVideo: (r) => ne(r)
      }
    ),
    /* @__PURE__ */ i(
      ki,
      {
        open: H,
        user: f,
        onClose: () => x(!1),
        onAuthChanged: (r) => {
          k(r), r.loggedIn && (S === "dynamic" || S === "history") ? O(S, 1, !1) : r.loggedIn && c(`欢迎回来，${r.name || "B站用户"}`);
        }
      }
    )
  ] });
}, $i = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BilibiliApp: bt,
  default: bt,
  extractAiLaunchCommand: _t,
  resolveDetailKey: Ge
}, Symbol.toStringTag, { value: "Module" }));
export {
  $n as BILIBILI_AI_TOOL_NAMES,
  Fn as manifest
};
