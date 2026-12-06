const $t = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%23FF9DBD'/%3e%3cstop%20offset='.5'%20stop-color='%23FB7299'/%3e%3cstop%20offset='1'%20stop-color='%23E04A80'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='.2'%20cy='0'%20r='.9'%3e%3cstop%20offset='0'%20stop-color='%23fff'%20stop-opacity='.35'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23h)'/%3e%3c/svg%3e", Ft = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3cfilter%20id='s'%20x='-30%25'%20y='-30%25'%20width='160%25'%20height='160%25'%3e%3cfeDropShadow%20dx='0'%20dy='8'%20stdDeviation='12'%20flood-color='%238A1240'%20flood-opacity='.35'/%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23s)'%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M340%20120l40%2040M460%20120l-40%2040'%20stroke-width='22'/%3e%3crect%20x='250'%20y='160'%20width='300'%20height='200'%20rx='46'%20stroke-width='24'/%3e%3cpath%20d='M335%20245l28-12M465%20245l-28-12'%20stroke-width='22'/%3e%3c/g%3e%3c/svg%3e", Rt = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: $i,
  FocusGroup: Ie,
  FocusScope: Fi,
  useFocusable: Ri,
  useIsFocused: Li,
  useSystem: Oe,
  useIsAppActive: Lt,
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
  TVButton: D,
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
  AudioSession: An,
  useAudioSession: _n,
  useAudioTime: xn,
  AppAIRegistry: Pn
} = Rt;
async function de(e, t = {}) {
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
    const b = (Array.isArray(t.watchHistory) ? t.watchHistory : []).filter((y) => y.id !== e.id);
    return {
      ...t,
      watchHistory: [e, ...b].slice(0, 48)
    };
  });
}
function Qt(e) {
  const t = Ye.get().watchHistory || [];
  let c;
  if (typeof e == "string")
    c = t.find((b) => b.id === e || b.epId === e) || t.find((b) => b.bvid === e && (!b.page || b.page <= 1)) || t.find((b) => b.bvid === e);
  else {
    const { bvid: b, aid: y, cid: u, epId: k, seasonId: S, page: s } = e;
    if (k)
      c = t.find((n) => n.id === k || n.epId === k);
    else if (u && u > 0) {
      const n = Je({ bvid: b, aid: y, cid: u });
      c = t.find((l) => l.id === n || l.cid === u);
    } else if (s && s > 1) {
      const n = Je({ bvid: b, aid: y, page: s });
      c = t.find((l) => l.id === n || b && l.bvid === b && l.page === s);
    } else {
      const n = b || (y ? String(y) : "") || S || "";
      n && (c = t.find((l) => l.id === n) || t.find((l) => l.bvid === n && (!l.page || l.page <= 1)) || t.find((l) => l.bvid === n));
    }
  }
  return !c || c.progressSec <= 5 || c.durationSec > 0 && c.progressSec >= c.durationSec - 12 ? 0 : Math.floor(c.progressSec);
}
function Ke(e) {
  const t = String(e || "").trim();
  if (!t) return {};
  let c, b;
  try {
    if (t.includes("?")) {
      const k = new URL(t.startsWith("http") ? t : `https://www.bilibili.com${t.startsWith("/") ? "" : "/"}${t}`), S = Number(k.searchParams.get("p") || 0);
      S > 1 && (c = S);
      const s = Number(k.searchParams.get("t") || 0);
      s > 0 && (b = Math.floor(s));
    }
  } catch {
  }
  const y = t.match(/\/bangumi\/play\/(ep|ss)(\d+)/i) || t.match(/^(ep|ss)(\d+)$/i);
  if (y)
    return y[1].toLowerCase() === "ep" ? { epId: y[2], t: b } : { seasonId: y[2], t: b };
  const u = t.match(/(BV[0-9A-Za-z]+)/i);
  return u ? { bvid: u[1], page: c, t: b } : {};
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
  const c = new Date(t * 1e3);
  return `${c.getFullYear()}-${String(c.getMonth() + 1).padStart(2, "0")}-${String(c.getDate()).padStart(2, "0")}`;
}
function Wt(e) {
  const t = Math.max(0, Math.floor(Number(e || 0))), c = Math.floor(t / 3600), b = Math.floor(t % 3600 / 60), y = t % 60, u = (k) => String(k).padStart(2, "0");
  return c > 0 ? `${c}:${u(b)}:${u(y)}` : `${u(b)}:${u(y)}`;
}
function Jt(e = de, t = 1e4) {
  let c = 0, b = "", y = -1;
  return {
    async report(u, k, S, s = !1) {
      if (!u || !k) return { skipped: !0 };
      const n = Math.max(0, Math.floor(Number(S) || 0)), l = `${u}:${k}`, o = Date.now();
      if (!s) {
        if (l === b && Math.abs(n - y) < 3) return { skipped: !0 };
        if (l === b && o - c < t) return { skipped: !0 };
      }
      return b = l, y = n, c = o, e("reportProgress", { aid: u, cid: k, progressSec: n });
    },
    reset() {
      c = 0, b = "", y = -1;
    }
  };
}
function lt(e) {
  if (!(e != null && e.video)) return [];
  if (Array.isArray(e.episodes) && e.episodes.length > 0)
    return e.episodes;
  const t = e.video, c = t.parts;
  return !Array.isArray(c) || c.length === 0 ? [] : c.map((b, y) => {
    const u = b.page ?? y + 1;
    return {
      id: `p${u}-${b.cid ?? y}`,
      bvid: t.bvid,
      aid: t.aid,
      cid: b.cid,
      page: u,
      title: b.title || `P${u}`,
      duration: b.duration,
      durationSec: b.durationSec,
      url: t.bvid ? `https://www.bilibili.com/video/${t.bvid}?p=${u}` : t.url
    };
  });
}
const G = {
  userProfile: () => de("userProfile"),
  qrGenerate: () => de("qrGenerate"),
  qrPoll: (e) => de("qrPoll", { qrcodeKey: e }),
  logout: () => de("logout"),
  homeFeed: (e = 1) => de("homeFeed", { page: e }),
  popularFeed: (e = 1, t = 24) => de("popularFeed", { page: e, pageSize: t }),
  bangumiFeed: (e = 1) => de("bangumiFeed", { page: e }),
  dynamicFeed: (e = 1) => de("dynamicFeed", { page: e }),
  historyFeed: () => de("historyFeed", {}),
  searchVideos: (e, t = 1, c = "totalrank") => de("searchVideos", { keyword: e, page: t, order: c }),
  videoDetail: (e) => de("videoDetail", e),
  videoComments: (e) => de("videoComments", e),
  commentReplies: (e) => de("commentReplies", e),
  playUrl: (e) => de("playUrl", e),
  danmaku: (e) => de("danmaku", e),
  reportProgress: (e) => de("reportProgress", e),
  likeVideo: (e, t) => de("likeVideo", { bvid: e, like: t }),
  coinVideo: (e, t = 1) => de("coinVideo", { bvid: e, multiply: t }),
  favVideo: (e, t) => de("favVideo", { aid: e, fav: t }),
  tripleVideo: (e) => de(
    "tripleVideo",
    { bvid: e }
  ),
  followUser: (e, t) => de("followUser", { mid: e, follow: t }),
  upSpace: (e) => de("upSpace", e)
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
      const c = await gt.proxyFetch({
        url: "https://api.bilibili.com/x/web-interface/popular?ps=8&pn=1",
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://www.bilibili.com/"
        }
      });
      if (!c.ok || !c.body) return null;
      const b = JSON.parse(c.body);
      if (b.code !== 0 || !Array.isArray((t = b.data) == null ? void 0 : t.list)) return null;
      const y = b.data.list.filter((u) => u.bvid && u.title && u.pic).slice(0, 5).map((u) => {
        var n, l, o;
        const k = Zt(u.pic).replace(/@.*$/, ""), S = vt(k), s = `https://www.bilibili.com/video/${u.bvid}`;
        return {
          id: u.bvid,
          title: u.title,
          meta: [
            (n = u.owner) != null && n.name ? `UP · ${u.owner.name}` : "",
            Yt((l = u.stat) == null ? void 0 : l.view),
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
}, Symbol.toStringTag, { value: "Module" })), ii = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: He, jsx: i, jsxs: h } = ii, ni = globalThis.__CORA_RUNTIME__.React, {
  Children: Rn,
  Component: Ln,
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
  useCallback: z,
  useContext: Qn,
  useDebugValue: Gn,
  useDeferredValue: Wn,
  useEffect: fe,
  useId: Jn,
  useImperativeHandle: Zn,
  useInsertionEffect: Yn,
  useLayoutEffect: Dn,
  useMemo: xe,
  useReducer: Xn,
  useRef: X,
  useState: T,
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
const ri = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), St = (...e) => e.filter((t, c, b) => !!t && t.trim() !== "" && b.indexOf(t) === c).join(" ").trim();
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
    strokeWidth: c = 2,
    absoluteStrokeWidth: b,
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
      strokeWidth: b ? Number(c) * 24 / Number(t) : c,
      className: St("lucide", y),
      ...S
    },
    [
      ...k.map(([n, l]) => it(n, l)),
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
  const c = kt(
    ({ className: b, ...y }, u) => it(oi, {
      ref: u,
      iconNode: t,
      className: St(`lucide-${ri(e)}`, b),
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
const At = me("Search", [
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
  user: c,
  heroItems: b,
  shelves: y,
  gridItems: u,
  loading: k,
  needLogin: S,
  hasMorePopular: s,
  onRefresh: n,
  onLoadMorePopular: l,
  onOpenSearch: o,
  onOpenLogin: B,
  onOpenDetail: Z,
  onPlayDirectly: M
}) => {
  var $;
  const [O, K] = T(0), [d, Y] = T("");
  fe(() => {
    K(0), Y("");
  }, [e]);
  const P = b.length > 0 ? b : [], A = P[O % Math.max(1, P.length)] || null, Q = xe(() => {
    var x;
    const _ = d || (A == null ? void 0 : A.backdrop) || (A == null ? void 0 : A.cover) || ((x = u[0]) == null ? void 0 : x.backdrop) || "";
    return we(_);
  }, [d, A, u]), se = (e === "home" || e === "bangumi") && A !== null;
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-browse-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      Q && /* @__PURE__ */ i("img", { className: "bili-backdrop-img", src: Q, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim" }),
      /* @__PURE__ */ i("div", { className: "bili-pink-glow" })
    ] }),
    /* @__PURE__ */ h("header", { className: "bili-header", children: [
      /* @__PURE__ */ h("div", { className: "bili-brand", children: [
        /* @__PURE__ */ i("span", { className: "bili-brand-badge", children: "B" }),
        /* @__PURE__ */ i("span", { className: "t-callout bili-brand-name", children: "哔哩哔哩" })
      ] }),
      /* @__PURE__ */ i("div", { className: "bili-nav-pill glass-thin", children: /* @__PURE__ */ i(Ze, { id: "bili-main-tabs", items: hi, value: e, onChange: t, variant: "pill" }) }),
      /* @__PURE__ */ h(Ie, { id: "bili-header-tools", className: "bili-header-tools", children: [
        /* @__PURE__ */ i(D, { variant: "glass", icon: /* @__PURE__ */ i(Mt, {}), aiLabel: "刷新频道", onSelect: n }),
        /* @__PURE__ */ i(D, { variant: "glass", icon: /* @__PURE__ */ i(At, {}), aiLabel: "搜索视频", onSelect: o, children: "搜索" }),
        /* @__PURE__ */ i(
          D,
          {
            variant: c.loggedIn ? "glass" : "solid",
            icon: c.loggedIn && c.avatar ? /* @__PURE__ */ i("img", { className: "bili-mini-avatar", src: we(c.avatar), alt: "" }) : /* @__PURE__ */ i(pi, {}),
            aiLabel: c.loggedIn ? c.name || "账号" : "扫码登录",
            onSelect: B,
            children: c.loggedIn ? c.name || "已登录" : "登录"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ h(st, { className: "bili-browse-scroll", maskTop: !0, children: [
      se && A && /* @__PURE__ */ i("section", { className: "bili-hero-stage", children: /* @__PURE__ */ h("div", { className: "bili-hero-content", children: [
        /* @__PURE__ */ h("div", { className: "bili-hero-eyebrow t-footnote", children: [
          /* @__PURE__ */ i("span", { className: "bili-pill is-pink", children: A.eyebrow || "哔哩哔哩精选" }),
          ($ = A.badges) == null ? void 0 : $.map((_) => /* @__PURE__ */ i("span", { className: "bili-pill", children: _ }, _))
        ] }),
        /* @__PURE__ */ i("h1", { className: "t-title2 bili-hero-title", children: A.title }),
        /* @__PURE__ */ i("p", { className: "t-body bili-hero-desc", children: [A.author ? `UP · ${A.author}` : "", A.stat, A.duration, A.desc].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ h(Ie, { id: "bili-hero-actions", className: "bili-hero-actions", children: [
          /* @__PURE__ */ i(D, { variant: "solid", size: "lg", icon: /* @__PURE__ */ i(Ct, {}), autoFocus: !0, onSelect: () => M(A), children: "立即播放" }),
          /* @__PURE__ */ i(D, { variant: "glass", size: "lg", icon: /* @__PURE__ */ i(ci, {}), onSelect: () => Z(A), children: "视频详情" }),
          P.length > 1 && /* @__PURE__ */ h(
            D,
            {
              variant: "glass",
              size: "md",
              onSelect: () => K((_) => (_ + 1) % P.length),
              children: [
                "下一条 (",
                O % P.length + 1,
                "/",
                P.length,
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ i("div", { className: `bili-content-body ${se ? "has-hero" : "no-hero"}`, children: k && y.length === 0 && u.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载哔哩哔哩精选内容…" }) : S ? /* @__PURE__ */ h("div", { className: "bili-login-prompt", children: [
        /* @__PURE__ */ i("div", { className: "t-title3", children: e === "dynamic" ? "登录后同步 UP 主更新动态" : "登录后同步多端观看历史" }),
        /* @__PURE__ */ i("p", { className: "t-body bili-secondary", children: "使用手机哔哩哔哩 App 扫码授权，即可同步个人关注动态、历史断点续播与 4K 高码率视频流。" }),
        /* @__PURE__ */ i(Ie, { id: "bili-empty-login", className: "bili-center-actions", children: /* @__PURE__ */ i(D, { variant: "solid", size: "lg", autoFocus: !0, onSelect: B, children: "扫码登录哔哩哔哩" }) })
      ] }) : e === "home" || e === "bangumi" ? /* @__PURE__ */ i("div", { className: "bili-shelves-stack", children: y.map((_, x) => /* @__PURE__ */ i(tt, { id: `bili-shelf-${e}-${_.id}`, title: _.title, children: _.items.map((V, j) => /* @__PURE__ */ i(
        ze,
        {
          aspect: _.cardAspect === "2:3" || V.cardAspect === "2:3" ? "poster" : "landscape",
          image: we(V.cover),
          title: V.title,
          subtitle: [V.subtitle, V.stat].filter(Boolean).join(" · "),
          badge: V.topBadge || V.duration,
          autoFocus: !se && x === 0 && j === 0,
          onFocus: () => Y(V.backdrop || V.cover),
          onSelect: () => Z(V)
        },
        V.id || `${_.id}-${j}`
      )) }, _.id)) }) : u.length > 0 ? /* @__PURE__ */ h(He, { children: [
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
            onSelect: () => Z(_)
          },
          _.id || `grid-${x}`
        )) }),
        e === "popular" && s && /* @__PURE__ */ i(Ie, { id: "bili-popular-more", className: "bili-center-actions", children: /* @__PURE__ */ i(D, { variant: "glass", onSelect: l, children: k ? "加载中…" : "加载更多热门视频" }) })
      ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "暂无内容，按刷新重试" }) })
    ] })
  ] });
}, gi = [
  { id: "totalrank", label: "综合排序" },
  { id: "click", label: "最多播放" },
  { id: "pubdate", label: "最新发布" },
  { id: "dm", label: "最多弹幕" }
], vi = ({ open: e, initialKeyword: t = "", onClose: c, onSelectVideo: b }) => {
  const [y, u] = T(t), [k, S] = T("totalrank"), [s, n] = T([]), [l, o] = T(!1), [B, Z] = T(""), [M, O] = T(1), [K, d] = T(!1), Y = X(""), P = X(0), A = X(k);
  A.current = k;
  const Q = z(
    async ($, _, x = 1, V = !1) => {
      const j = $.trim();
      if (!j) return;
      const R = ++P.current;
      o(!0);
      try {
        const ne = await G.searchVideos(j, x, _);
        if (R !== P.current) return;
        const be = ne.items || [];
        Z(j), O(x), d(x < Number(ne.numPages || 1) && be.length > 0), n((Se) => {
          if (!V) return be;
          const Ne = new Set(Se.map((g) => g.id));
          return [...Se, ...be.filter((g) => !Ne.has(g.id))];
        });
      } finally {
        R === P.current && o(!1);
      }
    },
    []
  );
  return fe(() => {
    if (!e) {
      Y.current = "", P.current += 1, o(!1);
      return;
    }
    const $ = t.trim();
    $ && $ !== Y.current && (Y.current = $, u($), Q($, A.current, 1, !1));
  }, [e, t, Q]), /* @__PURE__ */ h(
    at,
    {
      id: "bili-search",
      open: e,
      onClose: c,
      title: "搜索哔哩哔哩",
      subtitle: "选中输入框后可用手机遥控器直接输入，或使用外接键盘搜索",
      size: "tall",
      children: [
        /* @__PURE__ */ h("div", { className: "bili-search-bar-row", children: [
          /* @__PURE__ */ i(
            Ut,
            {
              id: "bili-search-input",
              value: y,
              onChange: u,
              onSubmit: ($) => void Q($, k, 1, !1),
              placeholder: "搜索视频标题、BV 号或 UP 主…",
              icon: /* @__PURE__ */ i(At, {}),
              wide: !0,
              autoFocus: !0,
              aiLabel: "搜索 B 站视频"
            }
          ),
          /* @__PURE__ */ i(D, { variant: "solid", onSelect: () => void Q(y, k, 1, !1), children: "搜索" })
        ] }),
        /* @__PURE__ */ i("div", { className: "bili-search-orders", children: /* @__PURE__ */ i(Ze, { id: "bili-search-order", items: gi, value: k, onChange: ($) => {
          S($), y.trim() && Q(y, $, 1, !1);
        }, variant: "pill" }) }),
        l && s.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "正在检索全站视频…" }) : s.length > 0 ? /* @__PURE__ */ h(He, { children: [
          /* @__PURE__ */ i(ot, { id: "bili-search-grid", columns: 4, children: s.map(($) => /* @__PURE__ */ i(
            ze,
            {
              aspect: "landscape",
              image: we($.cover),
              title: $.title,
              subtitle: [$.author, $.stat, $.duration].filter(Boolean).join(" · "),
              badge: $.duration || $.topBadge,
              onSelect: () => {
                c(), b($);
              }
            },
            $.id
          )) }),
          K && /* @__PURE__ */ i(Ie, { id: "bili-search-more", className: "bili-center-actions", children: /* @__PURE__ */ i(D, { variant: "glass", onSelect: () => void Q(B, k, M + 1, !0), children: l ? "加载中…" : "加载更多搜索结果" }) })
        ] }) : B ? /* @__PURE__ */ h("div", { className: "bili-empty-state t-body", children: [
          "未找到与 “",
          B,
          "” 相关的视频"
        ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-caption bili-secondary", children: "试试搜索 “黑神话”、“4K HDR 演示”、“纪录片” 或你喜欢的 UP 主名称" })
      ]
    }
  );
}, yi = ({ open: e, user: t, onClose: c, onAuthChanged: b }) => {
  const { toast: y } = Oe(), [u, k] = T(""), [S, s] = T(""), [n, l] = T("请使用哔哩哔哩手机客户端扫描二维码"), [o, B] = T(!1), Z = X(null), M = X(b);
  M.current = b;
  const O = X(c);
  O.current = c;
  const K = X(y);
  K.current = y;
  const d = z(() => {
    Z.current !== null && (clearInterval(Z.current), Z.current = null);
  }, []), Y = z(async () => {
    d(), B(!0), l("正在生成登录二维码…");
    try {
      const A = await G.qrGenerate();
      if (!A.ok || !A.url || !A.qrcodeKey) {
        l(A.error || "生成二维码失败，请重试"), k(""), s("");
        return;
      }
      k(A.url), s(A.qrcodeKey), l("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      B(!1);
    }
  }, [d]);
  fe(() => {
    if (!e) {
      d();
      return;
    }
    return t.loggedIn || Y(), d;
  }, [e, t.loggedIn, Y, d]), fe(() => {
    if (!e || t.loggedIn || !S) return;
    let A = !1;
    return d(), Z.current = setInterval(async () => {
      const Q = await G.qrPoll(S);
      if (!A && !(!Q.ok && Q.code === -1))
        if (Q.code === 0) {
          d();
          const se = Q.profile || await G.userProfile();
          if (A) return;
          M.current(se.loggedIn ? se : { loggedIn: !0, name: "B站用户" }), K.current("哔哩哔哩账号登录成功"), O.current();
        } else Q.code === 86090 ? l("已扫码，请在手机上点击确认登录") : Q.code === 86038 && (l("二维码已过期，请点击刷新二维码"), d());
    }, 2e3), () => {
      A = !0, d();
    };
  }, [e, t.loggedIn, S, d]);
  const P = z(async () => {
    await G.logout(), M.current({ loggedIn: !1 }), K.current("已退出哔哩哔哩登录");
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
      children: t.loggedIn ? /* @__PURE__ */ h("div", { className: "bili-login-logged", children: [
        /* @__PURE__ */ h("div", { className: "bili-login-profile", children: [
          t.avatar ? /* @__PURE__ */ i("img", { className: "bili-login-avatar", src: we(t.avatar), alt: t.name || "用户" }) : /* @__PURE__ */ i("div", { className: "bili-login-avatar is-placeholder" }),
          /* @__PURE__ */ h("div", { className: "bili-login-meta", children: [
            /* @__PURE__ */ i("div", { className: "t-title3", children: t.name || "哔哩哔哩用户" }),
            /* @__PURE__ */ h("div", { className: "bili-login-badges", children: [
              t.vipLabel && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: t.vipLabel }),
              /* @__PURE__ */ h("span", { className: "bili-pill t-footnote", children: [
                /* @__PURE__ */ i(fi, { className: "bili-inline-icon" }),
                " UID ",
                t.mid || "已验证"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ h(Ie, { id: "bili-login-actions", className: "bili-sheet-actions", children: [
          /* @__PURE__ */ i(D, { variant: "glass", icon: /* @__PURE__ */ i(di, {}), onSelect: () => void P(), children: "退出当前账号" }),
          /* @__PURE__ */ i(D, { variant: "solid", autoFocus: !0, onSelect: c, children: "完成" })
        ] })
      ] }) : /* @__PURE__ */ h("div", { className: "bili-qr-stage", children: [
        /* @__PURE__ */ i("div", { className: "bili-qr-box", children: u ? /* @__PURE__ */ i(Ot, { value: u, size: 240, bgColor: "#ffffff", fgColor: "#0b0b0f" }) : /* @__PURE__ */ i("div", { className: "bili-qr-placeholder t-caption", children: o ? "生成中…" : "暂无二维码" }) }),
        /* @__PURE__ */ h("div", { className: "bili-qr-copy", children: [
          /* @__PURE__ */ i("div", { className: "t-callout", children: n }),
          /* @__PURE__ */ i("p", { className: "t-caption bili-secondary", children: "打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。" }),
          /* @__PURE__ */ h(Ie, { id: "bili-qr-actions", className: "bili-sheet-actions", children: [
            /* @__PURE__ */ i(D, { variant: "solid", icon: /* @__PURE__ */ i(Mt, {}), autoFocus: !0, onSelect: () => void Y(), children: "刷新二维码" }),
            /* @__PURE__ */ i(D, { variant: "glass", onSelect: c, children: "稍后再说" })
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
  onPlay: c,
  onOpenRelated: b,
  onOpenUpSpace: y,
  onRequireLogin: u,
  onPatchDetail: k
}) => {
  var U, J, Re;
  const { toast: S } = Oe(), s = e.detail, n = s == null ? void 0 : s.video, l = s == null ? void 0 : s.owner, o = s == null ? void 0 : s.relation, [B, Z] = T("3"), [M, O] = T(!1), [K, d] = T(null), [Y, P] = T([]), [A, Q] = T(1), [se, $] = T(!1), [_, x] = T(!1), V = X(!0), j = X(0), R = X(0);
  fe(() => (V.current = !0, () => {
    V.current = !1;
  }), []), fe(() => {
    j.current += 1, R.current += 1, O(!1), d(null), P([]), Q(1), $(!1), x(!1);
  }, [n == null ? void 0 : n.aid]), fe(() => {
    var f;
    (f = s == null ? void 0 : s.commentCursor) != null && f.mode && Z(s.commentCursor.mode === 2 ? "2" : "3");
  }, [(U = s == null ? void 0 : s.video) == null ? void 0 : U.bvid, (J = s == null ? void 0 : s.commentCursor) == null ? void 0 : J.mode]);
  const ne = z(async () => {
    if (!(n != null && n.bvid)) return;
    const f = !(o != null && o.liked), L = await G.likeVideo(n.bvid, f);
    if (L.needLogin) {
      u();
      return;
    }
    L.ok ? (k((F) => ({
      ...F,
      relation: { ...F.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: f }
    })), S(f ? "已点赞支持 UP 主" : "已取消点赞")) : S(L.error || "点赞失败");
  }, [n == null ? void 0 : n.bvid, o == null ? void 0 : o.liked, u, k, S]), be = z(async () => {
    if (!(n != null && n.bvid)) return;
    const f = await G.coinVideo(n.bvid, 1);
    if (f.needLogin) {
      u();
      return;
    }
    f.ok ? (k((L) => {
      var F;
      return {
        ...L,
        relation: {
          ...L.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          coinCount: Math.min(2, (((F = L.relation) == null ? void 0 : F.coinCount) || 0) + 1)
        }
      };
    }), S("投币成功 +1")) : S(f.error || "投币失败");
  }, [n == null ? void 0 : n.bvid, u, k, S]), Se = z(async () => {
    if (!(n != null && n.aid)) return;
    const f = !(o != null && o.favorited), L = await G.favVideo(n.aid, f);
    if (L.needLogin) {
      u();
      return;
    }
    L.ok ? (k((F) => ({
      ...F,
      relation: { ...F.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: f }
    })), S(f ? "已加入默认收藏夹" : "已取消收藏")) : S(L.error || "收藏失败");
  }, [n == null ? void 0 : n.aid, o == null ? void 0 : o.favorited, u, k, S]), Ne = z(async () => {
    if (!(n != null && n.bvid)) return;
    const f = await G.tripleVideo(n.bvid);
    if (f.needLogin) {
      u();
      return;
    }
    f.ok ? (k((L) => {
      var F;
      return {
        ...L,
        relation: {
          ...L.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 },
          liked: !0,
          coinCount: Math.max(2, ((F = L.relation) == null ? void 0 : F.coinCount) || 0),
          favorited: !0
        }
      };
    }), S("⚡ 一键三连成功！")) : S(f.error || "一键三连失败");
  }, [n == null ? void 0 : n.bvid, u, k, S]), g = z(async () => {
    if (!(l != null && l.mid)) return;
    const f = !(o != null && o.following), L = await G.followUser(l.mid, f);
    if (L.needLogin) {
      u();
      return;
    }
    L.ok ? (k((F) => ({
      ...F,
      relation: { ...F.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: f },
      owner: F.owner ? { ...F.owner, following: f } : F.owner
    })), S(f ? `已关注 ${l.name}` : `已取消关注 ${l.name}`)) : S(L.error || "操作失败");
  }, [l == null ? void 0 : l.mid, l == null ? void 0 : l.name, o == null ? void 0 : o.following, u, k, S]), H = z(
    async (f) => {
      if (!(n != null && n.aid)) return;
      const L = n.aid, F = f === "2" ? 2 : 3, ie = ++j.current;
      Z(f), O(!0);
      try {
        const ee = await G.videoComments({ oid: L, mode: F, page: 1 });
        if (!V.current || ie !== j.current) return;
        ee.ok && k((oe) => {
          var ge;
          return ((ge = oe.video) == null ? void 0 : ge.aid) !== L ? oe : {
            ...oe,
            comments: ee.comments,
            totalComments: ee.totalCount,
            commentCursor: {
              hasMore: ee.hasMore,
              nextOffset: ee.nextOffset,
              nextPage: ee.nextPage,
              sessionId: ee.sessionId,
              mode: F
            }
          };
        });
      } finally {
        V.current && ie === j.current && O(!1);
      }
    },
    [n == null ? void 0 : n.aid, k]
  ), p = z(async () => {
    var ie;
    if (!(n != null && n.aid) || !((ie = s == null ? void 0 : s.commentCursor) != null && ie.hasMore) || M) return;
    const f = n.aid, L = s.commentCursor, F = ++j.current;
    O(!0);
    try {
      const ee = await G.videoComments({
        oid: f,
        mode: L.mode,
        page: L.nextPage,
        nextOffset: L.nextOffset,
        sessionId: L.sessionId
      });
      if (!V.current || F !== j.current) return;
      ee.ok && k((oe) => {
        var $e, r;
        if ((($e = oe.video) == null ? void 0 : $e.aid) !== f || ((r = oe.commentCursor) == null ? void 0 : r.mode) !== L.mode) return oe;
        const ge = oe.comments || [], _e = new Set(ge.map((C) => C.id));
        return {
          ...oe,
          comments: [...ge, ...ee.comments.filter((C) => !_e.has(C.id))],
          totalComments: ee.totalCount || oe.totalComments,
          commentCursor: {
            hasMore: ee.hasMore,
            nextOffset: ee.nextOffset,
            nextPage: ee.nextPage,
            sessionId: ee.sessionId,
            mode: L.mode
          }
        };
      });
    } finally {
      V.current && F === j.current && O(!1);
    }
  }, [n == null ? void 0 : n.aid, s == null ? void 0 : s.commentCursor, M, k]), re = z(() => {
    R.current += 1, d(null), P([]), Q(1), $(!1), x(!1);
  }, []), Be = z(
    async (f) => {
      var ie;
      const L = ++R.current, F = n == null ? void 0 : n.aid;
      if (d(f), P(f.subReplies || []), Q(1), $(f.subCount > (((ie = f.subReplies) == null ? void 0 : ie.length) || 0)), !F || !f.id) {
        x(!1);
        return;
      }
      x(!0);
      try {
        const ee = await G.commentReplies({ oid: F, rpid: f.id, page: 1 });
        if (!V.current || L !== R.current) return;
        ee.ok && (P(ee.replies), $(ee.hasMore));
      } finally {
        V.current && L === R.current && x(!1);
      }
    },
    [n == null ? void 0 : n.aid]
  ), Ce = z(async () => {
    if (!(n != null && n.aid) || !(K != null && K.id) || !se || _) return;
    const f = ++R.current, L = n.aid, F = K.id, ie = A + 1;
    x(!0);
    try {
      const ee = await G.commentReplies({ oid: L, rpid: F, page: ie });
      if (!V.current || f !== R.current) return;
      ee.ok && (Q(ie), $(ee.hasMore), P((oe) => {
        const ge = new Set(oe.map((_e) => _e.id));
        return [...oe, ...ee.replies.filter((_e) => !ge.has(_e.id))];
      }));
    } finally {
      V.current && f === R.current && x(!1);
    }
  }, [n == null ? void 0 : n.aid, K == null ? void 0 : K.id, se, _, A]);
  if (e.loading && !n)
    return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ i("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ i(D, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), autoFocus: !0, onSelect: t, children: "返回" }) }),
      /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载视频详情…" })
    ] });
  if (!s || !s.ok || !n)
    return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
      /* @__PURE__ */ i("div", { className: "bili-detail-topbar", children: /* @__PURE__ */ i(D, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), autoFocus: !0, onSelect: t, children: "返回" }) }),
      /* @__PURE__ */ i("div", { className: "bili-empty-state t-callout", children: e.error || (s == null ? void 0 : s.error) || "获取视频详情失败" })
    ] });
  const Me = we(n.backdrop || n.cover), ue = lt(s), Ae = Array.isArray(s.related) ? s.related : [], pe = Array.isArray(s.comments) ? s.comments : [], Pe = n.stat, ye = Array.isArray(n.tags) ? n.tags : [];
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-detail-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      Me && /* @__PURE__ */ i("img", { className: "bili-backdrop-img is-detail", src: Me, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ h(st, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ h("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ i(D, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), onSelect: t, children: "返回" }),
        /* @__PURE__ */ h("div", { className: "bili-detail-pills", children: [
          n.tname && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: n.tname }),
          n.rating && /* @__PURE__ */ i("span", { className: "bili-pill is-gold t-footnote", children: n.rating }),
          n.onlineTotal && /* @__PURE__ */ h("span", { className: "bili-pill t-footnote", children: [
            /* @__PURE__ */ i(ai, { className: "bili-inline-icon" }),
            " ",
            n.onlineTotal,
            " 人正在看"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i("section", { className: "bili-detail-hero", children: /* @__PURE__ */ h("div", { className: "bili-detail-info", children: [
        /* @__PURE__ */ i("h1", { className: "t-title2 bili-detail-title", children: n.title }),
        /* @__PURE__ */ h("div", { className: "bili-stat-strip t-caption", children: [
          Pe && /* @__PURE__ */ h(He, { children: [
            /* @__PURE__ */ h("span", { children: [
              ke(Pe.view ?? 0),
              " 播放"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              ke(Pe.danmaku ?? 0),
              " 弹幕"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              ke(Pe.like ?? 0),
              " 点赞"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              ke(Pe.coin ?? 0),
              " 投币"
            ] }),
            /* @__PURE__ */ h("span", { children: [
              ke(Pe.favorite ?? 0),
              " 收藏"
            ] })
          ] }),
          n.duration && /* @__PURE__ */ h("span", { children: [
            "时长 ",
            n.duration
          ] }),
          (n.pubdate ?? 0) > 0 && /* @__PURE__ */ i("span", { children: Gt(n.pubdate) })
        ] }),
        n.desc && /* @__PURE__ */ i("p", { className: "t-body bili-detail-desc", children: n.desc }),
        ye.length > 0 && /* @__PURE__ */ i("div", { className: "bili-tag-row", children: ye.map((f) => /* @__PURE__ */ h("span", { className: "bili-tag-chip t-footnote", children: [
          "#",
          f
        ] }, f)) }),
        l && /* @__PURE__ */ h("div", { className: "bili-up-row", children: [
          /* @__PURE__ */ i(
            et,
            {
              variant: "glass",
              padding: "sm",
              className: "bili-up-card",
              aiLabel: `进入 ${l.name} 的主页`,
              onSelect: () => l.mid > 0 && y(l.mid, l.name),
              children: /* @__PURE__ */ h("div", { className: "bili-up-card-inner", children: [
                l.avatar ? /* @__PURE__ */ i("img", { className: "bili-up-avatar", src: we(l.avatar), alt: l.name }) : /* @__PURE__ */ i("div", { className: "bili-up-avatar is-placeholder" }),
                /* @__PURE__ */ h("div", { className: "bili-up-text", children: [
                  /* @__PURE__ */ h("div", { className: "t-callout bili-up-name", children: [
                    l.name,
                    l.level ? /* @__PURE__ */ h("span", { className: "bili-lv-badge t-footnote", children: [
                      "LV",
                      l.level
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ i("div", { className: "t-footnote bili-secondary", children: [
                    l.fans ? `${ke(l.fans)} 粉丝` : "",
                    l.archiveCount ? `${l.archiveCount} 投稿` : "",
                    l.officialTitle || ""
                  ].filter(Boolean).join(" · ") })
                ] })
              ] })
            }
          ),
          l.mid > 0 && /* @__PURE__ */ i(
            D,
            {
              variant: o != null && o.following ? "glass" : "solid",
              icon: o != null && o.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
              onSelect: () => void g(),
              children: o != null && o.following ? "已关注" : "关注 UP 主"
            }
          )
        ] }),
        /* @__PURE__ */ h(Ie, { id: "bili-detail-cta", className: "bili-detail-cta", children: [
          /* @__PURE__ */ i(D, { variant: "solid", size: "lg", icon: /* @__PURE__ */ i(Ct, {}), autoFocus: !0, onSelect: () => c(s), children: "立即播放" }),
          s.kind === "ugc" && /* @__PURE__ */ h(He, { children: [
            /* @__PURE__ */ i(
              D,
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
              D,
              {
                variant: "glass",
                active: !!(o != null && o.liked),
                icon: /* @__PURE__ */ i(nt, {}),
                onSelect: () => void ne(),
                children: o != null && o.liked ? "已点赞" : "点赞"
              }
            ),
            /* @__PURE__ */ i(
              D,
              {
                variant: "glass",
                active: ((o == null ? void 0 : o.coinCount) || 0) > 0,
                icon: /* @__PURE__ */ i(It, {}),
                onSelect: () => void be(),
                children: ((o == null ? void 0 : o.coinCount) || 0) > 0 ? `已投 ${o == null ? void 0 : o.coinCount} 币` : "投币"
              }
            ),
            /* @__PURE__ */ i(
              D,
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
      ue.length > 0 && /* @__PURE__ */ i(tt, { id: "bili-detail-episodes", title: `选集 / 分P（共 ${ue.length} 集）`, children: ue.map((f) => /* @__PURE__ */ h(
        et,
        {
          variant: "surface",
          active: !!f.active,
          className: "bili-ep-card",
          aiLabel: f.title,
          onSelect: () => c(s, f),
          children: [
            /* @__PURE__ */ i("div", { className: "bili-ep-badge t-footnote", children: f.badge || f.duration }),
            /* @__PURE__ */ i("div", { className: "t-caption bili-ep-title", children: f.title })
          ]
        },
        f.id
      )) }),
      Ae.length > 0 && /* @__PURE__ */ i(tt, { id: "bili-detail-related", title: "相关推荐", children: Ae.map((f) => /* @__PURE__ */ i(
        ze,
        {
          aspect: "landscape",
          image: we(f.cover),
          title: f.title,
          subtitle: [f.author, f.view ? `${ke(f.view)}播放` : ""].filter(Boolean).join(" · "),
          badge: f.duration,
          onSelect: () => b(f)
        },
        f.id
      )) }),
      /* @__PURE__ */ h("section", { className: "bili-comments-section", children: [
        /* @__PURE__ */ h("div", { className: "bili-comments-head", children: [
          /* @__PURE__ */ h("h2", { className: "t-headline", children: [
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
              value: B,
              onChange: (f) => void H(f),
              variant: "pill"
            }
          )
        ] }),
        pe.length > 0 ? /* @__PURE__ */ h(He, { children: [
          /* @__PURE__ */ i(Ie, { id: "bili-comments-grid", className: "bili-comments-grid", children: pe.map((f) => /* @__PURE__ */ h(
            et,
            {
              variant: "surface",
              className: "bili-comment-card",
              aiLabel: `${f.user}: ${f.message}`,
              onSelect: () => void Be(f),
              children: [
                /* @__PURE__ */ h("div", { className: "bili-comment-top", children: [
                  f.avatar ? /* @__PURE__ */ i("img", { className: "bili-comment-avatar", src: we(f.avatar), alt: f.user }) : /* @__PURE__ */ i("div", { className: "bili-comment-avatar is-placeholder" }),
                  /* @__PURE__ */ i("span", { className: "t-caption bili-comment-user", children: f.user }),
                  f.isTop && /* @__PURE__ */ i("span", { className: "bili-pill is-pink t-footnote", children: "置顶" }),
                  f.upLiked && /* @__PURE__ */ i("span", { className: "bili-pill is-gold t-footnote", children: "UP觉得很赞" }),
                  /* @__PURE__ */ h("span", { className: "t-footnote bili-secondary bili-comment-likes", children: [
                    /* @__PURE__ */ i(li, { className: "bili-inline-icon" }),
                    " ",
                    ke(f.likeCount)
                  ] })
                ] }),
                /* @__PURE__ */ i("p", { className: "t-body bili-comment-msg", children: f.message }),
                /* @__PURE__ */ h("div", { className: "t-footnote bili-secondary bili-comment-foot", children: [
                  /* @__PURE__ */ i("span", { children: f.subCount > 0 ? `查看 ${f.subCount} 条回复` : "查看完整评论" }),
                  f.location && /* @__PURE__ */ h("span", { children: [
                    "IP属地：",
                    f.location
                  ] })
                ] })
              ]
            },
            f.id
          )) }),
          ((Re = s.commentCursor) == null ? void 0 : Re.hasMore) && /* @__PURE__ */ i(Ie, { id: "bili-comments-more", className: "bili-center-actions", children: /* @__PURE__ */ i(D, { variant: "glass", onSelect: () => void p(), children: M ? "加载评论中…" : "加载更多评论" }) })
        ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-caption bili-secondary", children: s.loggedIn ? "暂无评论" : "扫码登录后可查看更多精彩评论与楼中楼" })
      ] })
    ] }),
    /* @__PURE__ */ i(
      at,
      {
        id: "bili-comment-replies",
        open: K !== null,
        onClose: re,
        title: K ? `${K.user} 的评论` : "评论详情",
        subtitle: K ? `${ke(K.likeCount)} 赞 · ${K.subCount} 条回复` : void 0,
        size: "tall",
        children: K && /* @__PURE__ */ h("div", { className: "bili-reply-sheet", children: [
          /* @__PURE__ */ i("div", { className: "bili-reply-root", children: /* @__PURE__ */ i("p", { className: "t-callout", children: K.message }) }),
          /* @__PURE__ */ i("div", { className: "bili-reply-list", children: Y.map((f, L) => /* @__PURE__ */ h("div", { className: "bili-reply-item", children: [
            /* @__PURE__ */ h("div", { className: "bili-reply-head", children: [
              f.avatar && /* @__PURE__ */ i("img", { className: "bili-comment-avatar", src: we(f.avatar), alt: f.user }),
              /* @__PURE__ */ i("span", { className: "t-caption bili-comment-user", children: f.user }),
              /* @__PURE__ */ h("span", { className: "t-footnote bili-secondary", children: [
                ke(f.likeCount),
                " 赞"
              ] })
            ] }),
            /* @__PURE__ */ i("p", { className: "t-body bili-reply-msg", children: f.message })
          ] }, f.id || `sr-${L}`)) }),
          se && /* @__PURE__ */ i(Ie, { id: "bili-subreply-more", className: "bili-center-actions", children: /* @__PURE__ */ i(D, { variant: "glass", autoFocus: !0, onSelect: () => void Ce(), children: _ ? "加载回复中…" : "加载更多楼中楼回复" }) })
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
  onBack: c,
  onSelectVideo: b,
  onFollowSynced: y,
  onRequireLogin: u
}) => {
  var _;
  const { toast: k } = Oe(), [S, s] = T("pubdate"), [n, l] = T(null), [o, B] = T([]), [Z, M] = T(1), [O, K] = T(!1), [d, Y] = T(!0), P = X(0), A = X(!0);
  fe(() => (A.current = !0, () => {
    A.current = !1, P.current += 1;
  }), []);
  const Q = z(
    async (x, V, j) => {
      const R = ++P.current;
      j || (B([]), M(1), K(!1)), Y(!0);
      try {
        const ne = await G.upSpace({ mid: e, name: t, order: x, page: V });
        if (!A.current || R !== P.current) return;
        if (ne.ok) {
          ne.profile && l(ne.profile);
          const be = ne.videos || [];
          M(V), K(!!ne.hasMore), B((Se) => {
            if (!j) return be;
            const Ne = new Set(Se.map((g) => g.id));
            return [...Se, ...be.filter((g) => !Ne.has(g.id))];
          });
        }
      } catch {
        if (!A.current || R !== P.current) return;
      } finally {
        A.current && R === P.current && Y(!1);
      }
    },
    [e, t]
  );
  fe(() => {
    Q(S, 1, !1);
  }, [S, Q]);
  const se = z(async () => {
    const x = !((n == null ? void 0 : n.following) ?? !1), V = await G.followUser(e, x);
    if (A.current) {
      if (V.needLogin) {
        u();
        return;
      }
      V.ok ? (l((j) => j && { ...j, following: x }), y(e, x), k(x ? `已关注 ${(n == null ? void 0 : n.name) || "UP主"}` : "已取消关注")) : k(V.error || "操作失败");
    }
  }, [e, n == null ? void 0 : n.following, n == null ? void 0 : n.name, y, u, k]), $ = we((n == null ? void 0 : n.banner) || ((_ = o[0]) == null ? void 0 : _.backdrop) || "");
  return /* @__PURE__ */ h("div", { className: "bili-screen bili-space-screen", children: [
    /* @__PURE__ */ h("div", { className: "bili-backdrop-stage", "aria-hidden": "true", children: [
      $ && /* @__PURE__ */ i("img", { className: "bili-backdrop-img is-detail", src: $, alt: "" }),
      /* @__PURE__ */ i("div", { className: "bili-backdrop-scrim is-detail" })
    ] }),
    /* @__PURE__ */ h(st, { className: "bili-detail-scroll", maskTop: !0, children: [
      /* @__PURE__ */ h("div", { className: "bili-detail-topbar", children: [
        /* @__PURE__ */ i(D, { variant: "glass", icon: /* @__PURE__ */ i(je, {}), onSelect: c, children: "返回" }),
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
      /* @__PURE__ */ h("section", { className: "bili-space-banner", children: [
        /* @__PURE__ */ h("div", { className: "bili-space-profile", children: [
          n != null && n.avatar ? /* @__PURE__ */ i("img", { className: "bili-space-avatar", src: we(n.avatar), alt: n.name }) : /* @__PURE__ */ i("div", { className: "bili-space-avatar is-placeholder" }),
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
                ke(n == null ? void 0 : n.fans),
                " 粉丝"
              ] }),
              /* @__PURE__ */ h("span", { children: [
                ke(n == null ? void 0 : n.likeNum),
                " 获赞"
              ] }),
              /* @__PURE__ */ h("span", { children: [
                (n == null ? void 0 : n.archiveCount) || o.length,
                " 投稿"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i(Ie, { id: "bili-space-actions", className: "bili-space-actions", children: /* @__PURE__ */ i(
          D,
          {
            variant: n != null && n.following ? "glass" : "solid",
            size: "lg",
            icon: n != null && n.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
            autoFocus: !0,
            onSelect: () => void se(),
            children: n != null && n.following ? "已关注" : "关注 UP 主"
          }
        ) })
      ] }),
      d && o.length === 0 ? /* @__PURE__ */ i("div", { className: "bili-loading-box t-callout", children: "正在加载投稿列表…" }) : o.length > 0 ? /* @__PURE__ */ h(He, { children: [
        /* @__PURE__ */ i(ot, { id: "bili-space-grid", columns: 4, children: o.map((x) => /* @__PURE__ */ i(
          ze,
          {
            aspect: "landscape",
            image: we(x.cover),
            title: x.title,
            subtitle: [x.view ? `${ke(x.view)}播放` : "", x.duration].filter(Boolean).join(" · "),
            badge: x.duration,
            onSelect: () => b(x)
          },
          x.id
        )) }),
        O && /* @__PURE__ */ i(Ie, { id: "bili-space-more", className: "bili-center-actions", children: /* @__PURE__ */ i(D, { variant: "glass", onSelect: () => void Q(S, Z + 1, !0), children: d ? "加载中…" : "加载更多投稿" }) })
      ] }) : /* @__PURE__ */ i("div", { className: "bili-empty-state t-body", children: "暂无投稿视频" })
    ] })
  ] });
};
function Ni({
  items: e,
  currentTime: t,
  enabled: c,
  halfScreen: b,
  maxLanesFull: y = 10,
  maxLanesHalf: u = 5,
  scrollDurationSec: k = 7.8
}) {
  if (!c || !Array.isArray(e) || e.length === 0) return [];
  const S = Math.max(0, Number(t || 0)), s = b ? Math.max(1, u) : Math.max(1, y), n = 5, o = (b ? 40 : 74) / s, B = Math.max(0, S - k), Z = S + 0.08, M = new Array(s).fill(-1), O = new Array(Math.max(2, Math.floor(s / 2))).fill(-1), K = [], d = Math.max(0, B - k);
  for (let Y = 0; Y < e.length; Y += 1) {
    const P = e[Y];
    if (P.timeSec < d) continue;
    if (P.timeSec > Z) break;
    const A = P.mode === 4 || P.mode === 5, Q = A ? 4 : k, se = P.timeSec <= S + 0.08 && P.timeSec + Q >= S;
    let $ = 0;
    if (A) {
      let j = 0;
      for (let R = 0; R < O.length; R += 1) {
        if (O[R] <= P.timeSec) {
          j = R;
          break;
        }
        O[R] < O[j] && (j = R);
      }
      O[j] = P.timeSec + 3.8, $ = P.mode === 4 && !b ? Math.max(0, s - 1 - j) : j;
    } else {
      const j = Math.min(2.6, Math.max(1.2, P.text.length * 0.14));
      let R = -1;
      for (let ne = 0; ne < s; ne += 1)
        if (M[ne] <= P.timeSec) {
          R = ne;
          break;
        }
      if (R === -1) {
        if (se)
          continue;
        R = Y % s;
      }
      M[R] = P.timeSec + j, $ = R;
    }
    if (!se) continue;
    const _ = Math.max(0, S - P.timeSec), x = Math.min(1, _ / Q), V = Number((n + $ * o).toFixed(2));
    K.push({
      id: P.id,
      text: P.text,
      colorHex: P.colorHex || "#ffffff",
      mode: P.mode,
      lane: $,
      totalLanes: s,
      topPercent: V,
      progress: x,
      durationSec: Q
    });
  }
  return K;
}
function Ci(e, t) {
  if (e.isActive === !1) return null;
  const c = typeof e.currentTime == "number" ? e.currentTime : e.position, b = typeof e.paused == "boolean" ? e.paused : typeof e.isPlaying == "boolean" ? e.isPlaying === !1 : e.playing === !1, y = typeof e.playbackRate == "number" ? e.playbackRate : typeof e.rate == "number" ? e.rate : 1;
  return {
    mediaTime: typeof c == "number" ? c : t,
    paused: b,
    rate: Math.max(0.25, y)
  };
}
const Mi = ({
  items: e,
  currentTime: t,
  enabled: c,
  halfScreen: b,
  mediaKey: y
}) => {
  const [u, k] = T(t), S = X({
    mediaTime: t,
    perfMs: typeof performance < "u" ? performance.now() : Date.now(),
    paused: !1,
    rate: 1
  }), s = X({ value: t, changedAt: Date.now() });
  fe(() => {
    const l = typeof performance < "u" ? performance.now() : Date.now();
    S.current = {
      mediaTime: t,
      perfMs: l,
      paused: !1,
      rate: 1
    }, s.current = { value: t, changedAt: Date.now() }, k(t);
  }, [y]), fe(() => {
    if (Ge())
      return gt.onPlayerTick((l) => {
        const o = Ci(l, S.current.mediaTime);
        if (!o) return;
        const B = typeof performance < "u" ? performance.now() : Date.now();
        S.current = {
          mediaTime: o.mediaTime,
          perfMs: B,
          paused: o.paused,
          rate: o.rate
        };
      });
  }, []), fe(() => {
    if (Ge()) return;
    const l = typeof performance < "u" ? performance.now() : Date.now(), o = Date.now(), B = s.current;
    Math.abs(t - B.value) > 0.02 && (s.current = { value: t, changedAt: o }, S.current = {
      mediaTime: t,
      perfMs: l,
      paused: !1,
      rate: S.current.rate
    });
  }, [t]), fe(() => {
    if (!c || e.length === 0) return;
    let l = 0;
    const o = () => {
      const B = typeof performance < "u" ? performance.now() : Date.now(), Z = S.current;
      let M = Z.paused;
      !Ge() && Date.now() - s.current.changedAt > 650 && (M = !0);
      const O = M ? 0 : Math.max(0, (B - Z.perfMs) / 1e3) * Z.rate;
      k(Z.mediaTime + O), l = requestAnimationFrame(o);
    };
    return l = requestAnimationFrame(o), () => cancelAnimationFrame(l);
  }, [c, e.length]);
  const n = xe(
    () => Ni({
      items: e,
      currentTime: u,
      enabled: c,
      halfScreen: b
    }),
    [e, u, c, b]
  );
  return !c || n.length === 0 ? null : /* @__PURE__ */ i(
    "div",
    {
      className: `bili-dm-stage ${b ? "is-half" : "is-full"}`,
      "aria-hidden": "true",
      "data-danmaku-mode": b ? "half" : "full",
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
function Ai(e) {
  return `${e.bvid || ""}:${e.epId || ""}:${e.seasonId || ""}:${e.page || 1}:${e.cid || 0}:${e.url || ""}`;
}
function _i(e, t) {
  var u, k, S, s, n, l;
  const c = e.page || 1, b = lt(t), y = c > 1 ? (u = b.find((o) => o.page === c)) == null ? void 0 : u.cid : void 0;
  return {
    bvid: e.bvid || ((k = t == null ? void 0 : t.video) == null ? void 0 : k.bvid) || "",
    aid: e.aid || ((S = t == null ? void 0 : t.video) == null ? void 0 : S.aid) || 0,
    cid: e.cid || y || (c <= 1 ? (s = t == null ? void 0 : t.video) == null ? void 0 : s.cid : 0) || 0,
    epId: e.epId || ((n = t == null ? void 0 : t.video) == null ? void 0 : n.epId) || "",
    seasonId: e.seasonId || ((l = t == null ? void 0 : t.video) == null ? void 0 : l.seasonId) || ""
  };
}
const xi = ({
  detail: e,
  target: t,
  onBack: c,
  onSwitchEpisodeOrVideo: b,
  onOpenUpSpace: y,
  onRequireLogin: u,
  onPatchDetail: k,
  actionHandleRef: S
}) => {
  const { toast: s } = Oe(), [n, l] = Kt(Ye), o = n.danmakuEnabled, B = n.danmakuHalfScreen, Z = n.preferredQn || 80, M = Ai(t), [O, K] = T({ key: M, data: null, loading: !0, error: null }), d = O.key === M ? O.data : null, Y = O.key === M ? O.loading : !0, P = O.key === M ? O.error : null, [A, Q] = T([]), se = z((a) => a.startSeconds && a.startSeconds > 0 ? Math.floor(a.startSeconds) : !a.epId && !a.bvid && !a.seasonId && !a.aid && !a.cid ? 0 : Qt({
    bvid: a.bvid,
    aid: a.aid,
    cid: a.cid,
    epId: a.epId,
    seasonId: a.seasonId,
    page: a.page
  }), []), [$, _] = T(() => ({
    key: M,
    sec: se(t)
  })), x = $.key === M ? $.sec : se(t), [V, j] = T(x), R = X(x), ne = X(0), be = X(0), Se = X(0), Ne = X(Jt()), g = e == null ? void 0 : e.video, H = e == null ? void 0 : e.owner, p = e == null ? void 0 : e.relation, re = xe(() => lt(e), [e]), Be = (e == null ? void 0 : e.related) || [], Ce = X({
    streamKey: "",
    title: "",
    hasRealTitle: !1
  }), Me = X(0), ue = t.page || 1, Ae = xe(
    () => {
      var a;
      return ue > 1 ? (a = re.find((v) => v.page === ue)) == null ? void 0 : a.cid : void 0;
    },
    [ue, re]
  ), pe = xe(
    () => ({
      bvid: t.bvid || (d == null ? void 0 : d.bvid) || (g == null ? void 0 : g.bvid) || "",
      aid: t.aid || (d == null ? void 0 : d.aid) || (g == null ? void 0 : g.aid) || 0,
      cid: t.cid || (d == null ? void 0 : d.cid) || Ae || (ue <= 1 ? g == null ? void 0 : g.cid : 0) || 0,
      epId: t.epId || (d == null ? void 0 : d.epId) || (g == null ? void 0 : g.epId) || "",
      seasonId: t.seasonId || (g == null ? void 0 : g.seasonId) || ""
    }),
    [
      t.bvid,
      t.aid,
      t.cid,
      t.epId,
      t.seasonId,
      ue,
      Ae,
      d == null ? void 0 : d.bvid,
      d == null ? void 0 : d.aid,
      d == null ? void 0 : d.cid,
      d == null ? void 0 : d.epId,
      g == null ? void 0 : g.bvid,
      g == null ? void 0 : g.aid,
      g == null ? void 0 : g.cid,
      g == null ? void 0 : g.epId,
      g == null ? void 0 : g.seasonId
    ]
  ), Pe = X(pe);
  Pe.current = pe;
  const ye = X({
    streamKey: M,
    page: ue,
    ids: pe,
    video: g,
    ownerName: H == null ? void 0 : H.name,
    durationSec: (d == null ? void 0 : d.duration) || 0,
    timeSec: x,
    actualDurationSec: 0,
    flushedAtSec: null
  });
  fe(() => {
    ye.current.streamKey === M && (ye.current.ids = pe, ye.current.video = g, ye.current.ownerName = H == null ? void 0 : H.name, ye.current.durationSec = (d == null ? void 0 : d.duration) || 0);
  }, [M, pe, g, H == null ? void 0 : H.name, d == null ? void 0 : d.duration]);
  const U = pe.bvid, J = pe.aid, Re = pe.cid, f = pe.epId, L = z(
    async (a, v) => {
      const N = ++Me.current, ve = Pe.current;
      K((te) => ({
        key: M,
        data: te.key === M ? te.data : null,
        loading: !0,
        error: null
      }));
      try {
        const te = await G.playUrl({
          bvid: ve.bvid || void 0,
          aid: ve.aid || void 0,
          cid: ve.cid || void 0,
          epId: ve.epId || void 0,
          seasonId: ve.seasonId || void 0,
          url: t.url || void 0,
          page: t.page || 1,
          qn: a
        });
        if (N !== Me.current) return;
        if (!te.ok || !te.videoUrl) {
          K({
            key: M,
            data: null,
            loading: !1,
            error: te.error || "无法解析该视频播放地址"
          });
          return;
        }
        if (typeof v == "number" && _({ key: M, sec: Math.max(0, Math.floor(v)) }), K({ key: M, data: te, loading: !1, error: null }), te.cid) {
          const Ue = await G.danmaku({ cid: te.cid });
          N === Me.current && Ue.ok && Array.isArray(Ue.items) && Q(Ue.items);
        }
      } finally {
        N === Me.current && K(
          (te) => te.key === M && te.loading ? { ...te, loading: !1 } : te
        );
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [M]
  ), F = z((a, v = !0) => {
    const { ids: N, page: ve, video: te, ownerName: Ue, durationSec: xt, timeSec: Qe, actualDurationSec: Pt, flushedAtSec: ut } = a, Xe = Math.floor(Number(Qe) || 0);
    if (!(v && ut !== null && Xe === ut) && (N.aid && N.cid && Qe > 0 && (v && (a.flushedAtSec = Xe), Ne.current.report(N.aid, N.cid, Qe, v)), te && Qe > 2)) {
      const ft = Je({ ...N, page: ve });
      ft && pt({
        id: ft,
        bvid: N.bvid || void 0,
        cid: N.cid || void 0,
        page: ve > 1 ? ve : void 0,
        epId: N.epId || void 0,
        url: te.url,
        title: te.title,
        author: Ue,
        cover: te.cover,
        progressSec: Xe,
        durationSec: Math.floor(Pt || xt || 0),
        updatedAt: Date.now()
      });
    }
  }, []), ie = z(
    (a = !0) => {
      F(ye.current, a);
    },
    [F]
  );
  fe(() => {
    var v;
    const a = se(t);
    return Ne.current.reset(), R.current = a, ne.current = 0, be.current = 0, Se.current = 0, ye.current = {
      streamKey: M,
      page: t.page || 1,
      ids: _i(t, e),
      video: e == null ? void 0 : e.video,
      ownerName: (v = e == null ? void 0 : e.owner) == null ? void 0 : v.name,
      durationSec: 0,
      timeSec: a,
      actualDurationSec: 0,
      flushedAtSec: null
    }, _({ key: M, sec: a }), j(a), Q([]), L(Z), () => {
      F(ye.current, !0);
    };
  }, [M]);
  const ee = z((a, v) => {
    R.current = a, v > 0 && (ne.current = v);
    const N = ye.current;
    N.timeSec = a, N.flushedAtSec = null, v > 0 && (N.actualDurationSec = v);
    const ve = Date.now();
    ve - Se.current >= 220 && (Se.current = ve, j(a));
    const te = N.ids;
    if (te.aid && te.cid && Ne.current.report(te.aid, te.cid, a, !1), N.video && ve - be.current >= 5e3 && a > 2) {
      be.current = ve;
      const Ue = Je({ ...te, page: N.page });
      Ue && pt({
        id: Ue,
        bvid: te.bvid || void 0,
        cid: te.cid || void 0,
        page: N.page > 1 ? N.page : void 0,
        epId: te.epId || void 0,
        url: N.video.url,
        title: N.video.title,
        author: N.ownerName,
        cover: N.video.cover,
        progressSec: Math.floor(a),
        durationSec: Math.floor(v || N.durationSec || 0),
        updatedAt: ve
      });
    }
  }, []), oe = z(() => {
    const a = !o;
    return l((v) => ({ ...v, danmakuEnabled: a })), s(a ? "弹幕已开启" : "弹幕已关闭"), a;
  }, [o, l, s]), ge = z(() => {
    const a = !B;
    return l((v) => ({ ...v, danmakuHalfScreen: a })), s(a ? "已开启半屏防挡弹幕" : "已恢复全屏弹幕"), a;
  }, [B, l, s]), _e = z(
    async (a, v) => {
      l((N) => ({ ...N, preferredQn: a })), s(`正在切换至 ${v}…`), await L(a, R.current);
    },
    [l, s, L]
  ), $e = z(async () => {
    if (!U) return;
    const a = !(p != null && p.liked), v = await G.likeVideo(U, a);
    if (v.needLogin) {
      u();
      return;
    }
    v.ok ? (k((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, liked: a }
    })), s(a ? "已点赞支持 UP 主" : "已取消点赞")) : s(v.error || "点赞失败");
  }, [U, p == null ? void 0 : p.liked, u, k, s]), r = z(async () => {
    if (!U) return;
    const a = await G.coinVideo(U, 1);
    if (a.needLogin) {
      u();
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
  }, [U, u, k, s]), C = z(async () => {
    if (!J) return;
    const a = !(p != null && p.favorited), v = await G.favVideo(J, a);
    if (v.needLogin) {
      u();
      return;
    }
    v.ok ? (k((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, favorited: a }
    })), s(a ? "已收藏" : "已取消收藏")) : s(v.error || "收藏失败");
  }, [J, p == null ? void 0 : p.favorited, u, k, s]), m = z(async () => {
    if (!U) return;
    const a = await G.tripleVideo(U);
    if (a.needLogin) {
      u();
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
  }, [U, u, k, s]), I = z(async () => {
    if (!(H != null && H.mid)) return;
    const a = !(p != null && p.following), v = await G.followUser(H.mid, a);
    if (v.needLogin) {
      u();
      return;
    }
    v.ok ? (k((N) => ({
      ...N,
      relation: { ...N.relation || { liked: !1, coinCount: 0, favorited: !1, following: !1 }, following: a },
      owner: N.owner ? { ...N.owner, following: a } : N.owner
    })), s(a ? `已关注 ${H.name}` : `已取消关注 ${H.name}`)) : s(v.error || "操作失败");
  }, [H == null ? void 0 : H.mid, H == null ? void 0 : H.name, p == null ? void 0 : p.following, u, k, s]), w = xe(() => {
    var v;
    const a = (v = d == null ? void 0 : d.qualities) == null ? void 0 : v.find((N) => N.qn === d.currentQn);
    return (a == null ? void 0 : a.label) || (d != null && d.currentQn ? `${d.currentQn}P` : "高清");
  }, [d]);
  fe(() => {
    if (S)
      return S.current = {
        toggleDanmaku: oe,
        toggleHalfScreen: ge,
        setQualityByLabel: async (a) => {
          const N = ((d == null ? void 0 : d.qualities) || []).find((ve) => ve.label.toLowerCase().includes(a.toLowerCase()));
          return N ? (await _e(N.qn, N.label), !0) : !1;
        },
        like: $e,
        triple: m,
        getSnapshot: () => ({
          title: (g == null ? void 0 : g.title) || t.title || "",
          bvid: U,
          cid: (d == null ? void 0 : d.cid) || Re,
          currentQn: d == null ? void 0 : d.currentQn,
          qualities: ((d == null ? void 0 : d.qualities) || []).map((a) => a.label),
          danmakuEnabled: o,
          danmakuHalfScreen: B,
          currentTime: Math.floor(R.current)
        })
      }, () => {
        S.current = null;
      };
  }, [
    S,
    oe,
    ge,
    d,
    _e,
    $e,
    m,
    g == null ? void 0 : g.title,
    t.title,
    U,
    Re,
    o,
    B
  ]);
  const q = xe(() => {
    if (re.length === 0) return -1;
    if (f) {
      const v = re.findIndex((N) => N.epId === f || N.id === `ep${f}`);
      if (v >= 0) return v;
    }
    if (ue > 1) {
      const v = re.findIndex((N) => N.page === ue);
      if (v >= 0) return v;
    }
    const a = re.findIndex((v) => Re && v.cid === Re || U && v.bvid === U);
    return a >= 0 ? a : 0;
  }, [re, f, ue, Re, U]), ae = xe(() => {
    if (re.length !== 0)
      return re.map((a, v) => ({
        id: a.id,
        title: a.title,
        subtitle: a.badge || a.duration,
        duration: a.durationSec,
        active: v === q,
        onSelect: () => {
          ie(!0), b({
            bvid: a.bvid || U,
            aid: a.aid || J,
            cid: a.cid,
            epId: a.epId,
            seasonId: t.seasonId || (g == null ? void 0 : g.seasonId),
            url: a.url,
            page: a.page,
            title: a.title
          });
        }
      }));
  }, [re, q, ie, b, U, J, t.seasonId, g == null ? void 0 : g.seasonId]), le = xe(() => {
    if (q < 0 || q + 1 >= re.length) return;
    const a = re[q + 1];
    return {
      title: a.title,
      subtitle: a.badge || "下一集",
      onPlayNext: () => {
        ie(!0), b({
          bvid: a.bvid || U,
          aid: a.aid || J,
          cid: a.cid,
          epId: a.epId,
          seasonId: t.seasonId || (g == null ? void 0 : g.seasonId),
          url: a.url,
          page: a.page,
          title: a.title
        });
      }
    };
  }, [q, re, ie, b, U, J, t.seasonId, g == null ? void 0 : g.seasonId]), he = xe(
    () => [
      {
        id: "bili-danmaku",
        label: o ? "关闭弹幕" : "开启弹幕",
        icon: o ? /* @__PURE__ */ i(Nt, {}) : /* @__PURE__ */ i(ui, {}),
        active: o,
        onSelect: () => {
          oe();
        }
      },
      {
        id: "bili-danmaku-half",
        label: B ? "全屏弹幕" : "半屏防挡弹幕",
        icon: /* @__PURE__ */ i(mi, {}),
        active: B,
        onSelect: () => {
          ge();
        }
      },
      {
        id: "bili-like",
        label: p != null && p.liked ? "已点赞" : "点赞",
        icon: /* @__PURE__ */ i(nt, {}),
        active: !!(p != null && p.liked),
        onSelect: () => {
          $e();
        }
      },
      {
        id: "bili-triple",
        label: "一键三连",
        icon: /* @__PURE__ */ i(rt, {}),
        active: !!(p != null && p.liked && ((p == null ? void 0 : p.coinCount) || 0) > 0 && (p != null && p.favorited)),
        onSelect: () => {
          m();
        }
      }
    ],
    [
      o,
      B,
      p == null ? void 0 : p.liked,
      p == null ? void 0 : p.coinCount,
      p == null ? void 0 : p.favorited,
      oe,
      ge,
      $e,
      m
    ]
  ), Le = xe(
    () => [
      {
        id: "quality",
        label: "画质",
        render: ({ closeDrawer: a }) => /* @__PURE__ */ h("div", { className: "bili-drawer-tab", children: [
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
          /* @__PURE__ */ h(Ee, { title: "弹幕显示设置", children: [
            /* @__PURE__ */ i(mt, { title: "开启实时弹幕", checked: o, onToggle: () => oe() }),
            /* @__PURE__ */ i(
              mt,
              {
                title: "半屏防挡弹幕",
                subtitle: "仅在屏幕上方 50% 区域展示弹幕，避免遮挡字幕与主体",
                checked: B,
                onToggle: () => ge()
              }
            )
          ] })
        ] })
      },
      {
        id: "interact",
        label: "互动三连",
        render: ({ closeDrawer: a }) => /* @__PURE__ */ h("div", { className: "bili-drawer-tab", children: [
          /* @__PURE__ */ h(Ee, { title: "互动支持", children: [
            /* @__PURE__ */ i(
              qe,
              {
                title: "一键三连（点赞 + 投币 + 收藏）",
                icon: /* @__PURE__ */ i(rt, {}),
                checked: !!(p != null && p.liked && ((p == null ? void 0 : p.coinCount) || 0) > 0 && (p != null && p.favorited)),
                onSelect: () => void m()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: p != null && p.liked ? "取消点赞" : "点赞视频",
                icon: /* @__PURE__ */ i(nt, {}),
                checked: !!(p != null && p.liked),
                onSelect: () => void $e()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: "投币支持 (+1)",
                icon: /* @__PURE__ */ i(It, {}),
                value: p != null && p.coinCount ? `已投 ${p.coinCount} 枚` : void 0,
                onSelect: () => void r()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: p != null && p.favorited ? "已加入收藏" : "收藏视频",
                icon: /* @__PURE__ */ i(wt, {}),
                checked: !!(p != null && p.favorited),
                onSelect: () => void C()
              }
            )
          ] }),
          H && H.mid > 0 && /* @__PURE__ */ h(Ee, { title: "UP 主", children: [
            /* @__PURE__ */ i(
              qe,
              {
                title: p != null && p.following ? `已关注 ${H.name}` : `关注 ${H.name}`,
                subtitle: `${ke(H.fans)} 粉丝`,
                icon: p != null && p.following ? /* @__PURE__ */ i(ct, {}) : /* @__PURE__ */ i(dt, {}),
                checked: !!(p != null && p.following),
                onSelect: () => void I()
              }
            ),
            /* @__PURE__ */ i(
              qe,
              {
                title: `进入 ${H.name} 的个人空间`,
                chevron: !0,
                onSelect: () => {
                  a(), ie(!0), y(H.mid, H.name);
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
          render: ({ closeDrawer: a }) => /* @__PURE__ */ i("div", { className: "bili-drawer-tab", children: /* @__PURE__ */ i(Ee, { title: "接下来播放推荐", children: Be.slice(0, 12).map((v) => /* @__PURE__ */ i(
            qe,
            {
              title: v.title,
              subtitle: [v.author, v.view ? `${ke(v.view)}播放` : "", v.duration].filter(Boolean).join(" · "),
              chevron: !0,
              onSelect: () => {
                a(), ie(!0), b({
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
      p,
      H,
      Be,
      _e,
      oe,
      ge,
      m,
      $e,
      r,
      C,
      I,
      ie,
      y,
      b
    ]
  ), Ve = Y || !(d != null && d.videoUrl);
  if (Tt(() => (ie(!0), c(), !0), Ve), Ve)
    return /* @__PURE__ */ i("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ h("div", { className: "bili-player-loading", children: [
      /* @__PURE__ */ i("div", { className: "t-title3", children: Y ? "正在准备硬解播放流…" : P || "播放准备失败" }),
      /* @__PURE__ */ h("p", { className: "t-body bili-secondary", children: [
        (g == null ? void 0 : g.title) || t.title || U || "哔哩哔哩视频",
        x > 0 ? ` · 将从 ${Wt(x)} 续播` : ""
      ] }),
      /* @__PURE__ */ h(Ie, { id: "bili-player-fallback-actions", className: "bili-center-actions", children: [
        !Y && /* @__PURE__ */ i(D, { variant: "solid", autoFocus: !0, onSelect: () => void L(Z), children: "重试解析" }),
        /* @__PURE__ */ i(
          D,
          {
            variant: "glass",
            icon: /* @__PURE__ */ i(je, {}),
            autoFocus: Y,
            onSelect: () => {
              ie(!0), c();
            },
            children: "返回"
          }
        )
      ] })
    ] }) });
  const E = q >= 0 ? re[q] : null, W = (g == null ? void 0 : g.title) || t.title || "", ce = !!W, Fe = E && re.length > 1 ? `${W || U || "哔哩哔哩"} · ${E.title}` : W || U || "哔哩哔哩";
  (Ce.current.streamKey !== M || !Ce.current.title || !Ce.current.hasRealTitle && ce) && (Ce.current = {
    streamKey: M,
    title: Fe,
    hasRealTitle: ce
  });
  const De = Ce.current.title;
  return /* @__PURE__ */ i("div", { className: "bili-screen bili-player-screen", children: /* @__PURE__ */ i(
    jt,
    {
      src: ht(d.videoUrl),
      audioSrc: d.audioUrl ? ht(d.audioUrl) : void 0,
      headers: d.headers,
      preferNativeMpv: !0,
      title: De,
      subtitle: H != null && H.name ? `UP · ${H.name}` : (g == null ? void 0 : g.tname) || "哔哩哔哩",
      description: g == null ? void 0 : g.desc,
      metadataBadges: [
        w,
        d.mode === "dash" ? "DASH 硬解" : "MP4",
        o ? B ? "半屏弹幕" : "弹幕开" : "弹幕关"
      ],
      posterUrl: we((g == null ? void 0 : g.backdrop) || (g == null ? void 0 : g.cover)),
      startSeconds: x,
      episodes: ae,
      nextEpisode: le,
      onTimeUpdate: ee,
      onEnded: () => {
        ie(!0);
      },
      onBack: () => {
        ie(!0), c();
      },
      overlaySlot: /* @__PURE__ */ i(
        Mi,
        {
          items: A,
          currentTime: V,
          enabled: o,
          halfScreen: B,
          mediaKey: M
        }
      ),
      quickActions: he,
      extraTabs: Le
    }
  ) });
};
function _t(e) {
  if (!e || e.route !== "ai" && !e.command) return null;
  const t = e.command || {}, c = typeof t.tool == "string" ? t.tool.trim() : "";
  if (!c) return null;
  const b = t.args && typeof t.args == "object" && !Array.isArray(t.args) ? t.args : {};
  return { tool: c, args: b };
}
function We(e) {
  if (e.detailKey) return e.detailKey;
  const t = e.url ? Ke(e.url) : {}, c = e.id ? Ke(e.id) : {}, b = e.bvid ? Ke(e.bvid) : {}, y = e.seasonId || t.seasonId || c.seasonId, u = e.epId || t.epId || c.epId, k = e.bvid || t.bvid || c.bvid || b.bvid;
  return y ? `ss${y}` : u ? `ep${u}` : k || String(e.id || e.url || "");
}
const bt = ({ launch: e }) => {
  var ie, ee, oe, ge, _e, $e;
  const { exit: t, toast: c } = Oe(), b = Lt(), y = Ht({ key: "browse", kind: "browse" }), [u, k] = T({ loggedIn: !1 }), [S, s] = T("home"), [n, l] = T([]), [o, B] = T([]), [Z, M] = T([]), [O, K] = T(!0), [d, Y] = T(!1), [P, A] = T(1), [Q, se] = T(!1), [$, _] = T(!1), [x, V] = T(""), [j, R] = T(!1), [ne, be] = T({}), Se = X(ne);
  Se.current = ne;
  const Ne = X(null), g = X(null), H = X(null), p = X(0), re = X(S);
  re.current = S;
  const Be = z(async () => {
    const r = await G.userProfile();
    r && typeof r.loggedIn == "boolean" && k(r);
  }, []);
  fe(() => {
    Be();
  }, [Be]);
  const Ce = z(async (r, C = 1, m = !1) => {
    const I = ++p.current;
    m || (l([]), B([]), M([]), se(!1)), K(!0), Y(!1);
    try {
      if (r === "home") {
        const w = await G.homeFeed(C);
        if (I !== p.current || re.current !== "home") return;
        if (w.ok) {
          const q = w.shelves && w.shelves.length > 0 ? w.shelves : Array.isArray(w.items) && w.items.length > 0 ? [{ id: "rcmd", title: "为你推荐", cardAspect: "16:9", items: w.items }] : [];
          l(w.heroItems || []), B(q), M([]);
        }
      } else if (r === "popular") {
        const w = await G.popularFeed(C, 24);
        if (I !== p.current || re.current !== "popular") return;
        if (w.ok) {
          l([]), B([]), A(C), se(!!w.hasMore);
          const q = w.items || [];
          M((ae) => {
            if (!m) return q;
            const le = new Set(ae.map((he) => he.id));
            return [...ae, ...q.filter((he) => !le.has(he.id))];
          });
        }
      } else if (r === "bangumi") {
        const w = await G.bangumiFeed(C);
        if (I !== p.current || re.current !== "bangumi") return;
        if (w.ok) {
          const q = w.shelves && w.shelves.length > 0 ? w.shelves : Array.isArray(w.items) && w.items.length > 0 ? [{ id: "rcmd", title: "番剧推荐", cardAspect: "16:9", items: w.items }] : [];
          l(w.heroItems || []), B(q), M([]);
        }
      } else if (r === "dynamic") {
        const w = await G.dynamicFeed(C);
        if (I !== p.current || re.current !== "dynamic") return;
        l([]), B([]), w.needLogin ? (Y(!0), M([])) : M(w.items || []);
      } else if (r === "history") {
        const w = await G.historyFeed();
        if (I !== p.current || re.current !== "history") return;
        l([]), B([]), w.needLogin ? (Y(!0), M([])) : M(w.items || []);
      }
    } finally {
      I === p.current && K(!1);
    }
  }, []);
  fe(() => {
    Ce(S, 1, !1);
  }, [S, Ce]);
  const Me = z(
    async (r, C) => {
      be((I) => {
        var w;
        return {
          ...I,
          [r]: (w = I[r]) != null && w.detail ? I[r] : { detail: null, loading: !0, error: null }
        };
      });
      const m = await G.videoDetail(C);
      return be((I) => ({
        ...I,
        [r]: {
          detail: m.ok ? m : null,
          loading: !1,
          error: m.ok ? null : m.error || "获取视频详情失败"
        }
      })), m;
    },
    []
  ), ue = z(
    (r) => {
      const C = typeof r == "string" ? r : r.url || r.bvid || r.id, m = Ke(C), I = typeof r == "object" && r.bvid || m.bvid, w = typeof r == "object" && r.epId || m.epId, q = typeof r == "object" && r.seasonId || m.seasonId, ae = typeof r == "object" ? r.url : C.startsWith("http") ? C : void 0, le = We({
        seasonId: q,
        epId: w,
        bvid: I,
        id: typeof r == "object" ? r.id : C,
        url: ae
      });
      le && (y.push({
        key: `detail-${le}-${Date.now()}`,
        kind: "detail",
        mediaKey: le,
        bvid: I,
        epId: w,
        seasonId: q,
        url: ae,
        page: m.page
      }), Me(le, { bvid: I, epId: w, seasonId: q, id: le, url: ae, page: m.page }));
    },
    [y, Me]
  ), Ae = z(
    (r) => {
      var Le;
      const C = r.url || r.bvid || r.id || "", m = Ke(C), I = r.bvid || m.bvid, w = r.epId || m.epId, q = r.seasonId || m.seasonId, ae = r.page || m.page || 1, le = r.startSeconds ?? m.t, he = We({
        detailKey: r.detailKey,
        seasonId: q,
        epId: w,
        bvid: I,
        id: r.id,
        url: r.url
      });
      he && (y.push({
        key: `play-${he}-${ae}-${Date.now()}`,
        kind: "play",
        mediaKey: he,
        bvid: I,
        aid: r.aid,
        cid: r.cid,
        epId: w,
        seasonId: q,
        url: r.url,
        page: ae,
        startSeconds: le,
        title: r.title
      }), (Le = Se.current[he]) != null && Le.detail || Me(he, { bvid: I, epId: w, seasonId: q, id: he, url: r.url, page: ae }));
    },
    [y, Me]
  ), pe = z(
    (r, C) => {
      r && y.push({
        key: `space-${r}-${Date.now()}`,
        kind: "space",
        mid: r,
        name: C
      });
    },
    [y]
  ), Pe = z(
    (r, C) => {
      be((m) => {
        const I = m[r];
        return I != null && I.detail ? {
          ...m,
          [r]: { ...I, detail: C(I.detail) }
        } : m;
      });
    },
    []
  ), ye = z((r, C) => {
    be((m) => {
      var w, q;
      const I = { ...m };
      for (const [ae, le] of Object.entries(I))
        ((q = (w = le.detail) == null ? void 0 : w.owner) == null ? void 0 : q.mid) === r && (I[ae] = {
          ...le,
          detail: {
            ...le.detail,
            owner: { ...le.detail.owner, following: C },
            relation: {
              ...le.detail.relation || { liked: !1, coinCount: 0, favorited: !1, following: C },
              following: C
            }
          }
        });
      return I;
    });
  }, []), U = y.current, J = (U.kind === "detail" || U.kind === "play") && ((ie = ne[U.mediaKey]) == null ? void 0 : ie.detail) || null, Re = xe(() => {
    var r, C;
    return U.kind === "play" ? null : {
      scene: "nas.browse",
      title: U.kind === "detail" ? ((r = J == null ? void 0 : J.video) == null ? void 0 : r.title) || "视频详情" : U.kind === "space" ? U.name || "UP主空间" : "哔哩哔哩 TV",
      subtitle: U.kind === "detail" ? (C = J == null ? void 0 : J.owner) == null ? void 0 : C.name : void 0
    };
  }, [U, J]);
  Bt(Re);
  const f = xe(() => {
    if (Z.length > 0) return Z;
    const r = o.flatMap((C) => C.items);
    return [...n, ...r];
  }, [Z, o, n]), L = X({
    currentRoute: U,
    currentDetail: J,
    visibleFeedItems: f,
    feedLoading: O,
    activeTab: S,
    user: u,
    loginOpen: j,
    searchOpen: $
  });
  L.current = {
    currentRoute: U,
    currentDetail: J,
    visibleFeedItems: f,
    feedLoading: O,
    activeTab: S,
    user: u,
    loginOpen: j,
    searchOpen: $
  };
  const F = z(
    async (r, C = {}) => {
      var I, w, q, ae, le, he, Le, Ve;
      const m = L.current;
      if (r === "get_feed")
        return {
          ok: !0,
          route: m.currentRoute.kind || "browse",
          activeTab: m.activeTab,
          loggedIn: m.user.loggedIn,
          itemCount: m.visibleFeedItems.length,
          items: m.visibleFeedItems.slice(0, 12).map((E, W) => ({
            index: W,
            bvid: E.bvid || E.id,
            title: E.title,
            author: E.author
          })),
          detail: (I = m.currentDetail) != null && I.video ? {
            bvid: m.currentDetail.video.bvid,
            title: m.currentDetail.video.title,
            owner: (w = m.currentDetail.owner) == null ? void 0 : w.name,
            episodes: ((q = m.currentDetail.episodes) == null ? void 0 : q.length) || 0
          } : null,
          player: ((ae = g.current) == null ? void 0 : ae.getSnapshot()) || null
        };
      if (r === "open_up_space")
        return (he = (le = m.currentDetail) == null ? void 0 : le.owner) != null && he.mid ? (pe(m.currentDetail.owner.mid, m.currentDetail.owner.name), { ok: !0, mid: m.currentDetail.owner.mid, name: m.currentDetail.owner.name }) : { ok: !1, error: "当前页面没有可进入的 UP 主主页" };
      if (r === "follow_up") {
        const E = ((Ve = (Le = m.currentDetail) == null ? void 0 : Le.owner) == null ? void 0 : Ve.mid) || (m.currentRoute.kind === "space" ? m.currentRoute.mid : 0);
        if (!E) return { ok: !1, error: "当前页面没有可关注的 UP 主" };
        const W = C.follow !== !1, ce = await G.followUser(E, W);
        return ce.needLogin ? (R(!0), { ok: !1, needLogin: !0 }) : (ce.ok && ye(E, W), ce);
      }
      if (r === "switch_tab") {
        const E = String(C.tabId || "home");
        return ["home", "popular", "bangumi", "dynamic", "history"].includes(E) ? (y.reset({ key: "browse", kind: "browse" }), _(!1), V(""), R(!1), s(E), { ok: !0, tabId: E }) : { ok: !1, error: `未知标签: ${E}` };
      }
      if (r === "search_videos") {
        const E = String(C.keyword || "").trim();
        if (!E) return { ok: !1, error: "缺少搜索关键词" };
        V(E), _(!0);
        const W = await G.searchVideos(E, 1, "totalrank");
        return {
          ok: W.ok,
          keyword: E,
          items: (W.items || []).slice(0, 10).map((ce, Fe) => ({
            index: Fe,
            bvid: ce.bvid || ce.id,
            title: ce.title,
            author: ce.author
          }))
        };
      }
      if (r === "open_video") {
        if (C.id) {
          const ce = String(C.id).trim();
          return Ae({ id: ce, url: ce.startsWith("http") ? ce : void 0 }), { ok: !0, id: ce };
        }
        let E = m.visibleFeedItems;
        if (E.length === 0 && m.feedLoading)
          return H.current = { ...C }, { ok: !0, pending: !0 };
        if (E.length === 0) {
          const ce = await G.homeFeed(1);
          if (ce.ok) {
            const Fe = (ce.shelves || []).flatMap((De) => De.items);
            E = [...ce.heroItems || [], ...Fe];
          }
          if (E.length === 0) {
            const Fe = await G.popularFeed(1, 12);
            Fe.ok && Array.isArray(Fe.items) && (E = Fe.items);
          }
        }
        let W;
        if (typeof C.index == "number" && E[C.index])
          W = E[C.index];
        else if (typeof C.title == "string" && C.title.trim()) {
          const ce = C.title.trim().toLowerCase();
          W = E.find((Fe) => Fe.title.toLowerCase().includes(ce));
        }
        return W ? (Ae({
          url: W.url,
          bvid: W.bvid,
          epId: W.epId,
          seasonId: W.seasonId,
          cid: W.cid,
          aid: W.aid,
          title: W.title
        }), { ok: !0, bvid: W.bvid || W.id, title: W.title }) : { ok: !1, error: "未找到匹配的视频" };
      }
      if (r === "open_login_qr")
        return R(!0), { ok: !0 };
      if (r === "go_back")
        return m.loginOpen ? (R(!1), { ok: !0, action: "closed_login" }) : m.searchOpen ? (_(!1), V(""), { ok: !0, action: "closed_search" }) : y.canPop ? (y.pop(), { ok: !0, action: "popped_route" }) : (t(), { ok: !0, action: "exited_app" });
      if (r === "player_control") {
        const E = g.current;
        if (!E) return { ok: !1, error: "当前未处于播放界面" };
        const W = String(C.action || "");
        return W === "toggle_danmaku" ? { ok: !0, danmakuEnabled: E.toggleDanmaku() } : W === "half_danmaku" ? { ok: !0, danmakuHalfScreen: E.toggleHalfScreen() } : W === "set_quality" ? { ok: await E.setQualityByLabel(String(C.value || "1080P")) } : W === "like" ? (await E.like(), { ok: !0 }) : W === "triple_like" ? (await E.triple(), { ok: !0 }) : W === "open_drawer" ? (typeof window < "u" && window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: !0 })), { ok: !0 }) : { ok: !1, error: `未知播放器动作: ${W}` };
      }
      return { ok: !1, error: `未知 AI 工具: ${r}` };
    },
    [y, pe, ye, Ae, t]
  );
  return fe(() => {
    const r = H.current;
    r && (f.length > 0 || !O) && (H.current = null, F("open_video", r));
  }, [f, O, F]), fe(() => {
    var C, m;
    if (!b) {
      Ne.current = null;
      return;
    }
    if (!e || e === Ne.current || !e.route && !e.command) return;
    Ne.current = e;
    const r = _t(e);
    if (r) {
      F(r.tool, r.args);
      return;
    }
    if (e.route === "play" && e.params) {
      Ae({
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
      q && ue(q);
      return;
    }
    if (e.route === "search") {
      const I = String(((C = e.params) == null ? void 0 : C.keyword) || "");
      V(I), _(!0);
      return;
    }
    if (e.route === "login") {
      R(!0);
      return;
    }
    if (e.route === "browse" && (_(!1), V(""), R(!1), y.reset({ key: "browse", kind: "browse" }), (m = e.params) != null && m.tabId)) {
      const I = String(e.params.tabId);
      ["home", "popular", "bangumi", "dynamic", "history"].includes(I) && s(I);
    }
  }, [b, e, Ae, ue, F, y]), Vt({
    route: U.kind === "play" ? "play" : U.kind === "detail" ? "detail" : U.kind === "space" ? "up_space" : "browse",
    activeTab: S,
    loggedIn: u.loggedIn,
    userName: u.name || null,
    searchOpen: $,
    loginOpen: j,
    detailTitle: ((ee = J == null ? void 0 : J.video) == null ? void 0 : ee.title) || null,
    detailBvid: ((oe = J == null ? void 0 : J.video) == null ? void 0 : oe.bvid) || null,
    upName: ((ge = J == null ? void 0 : J.owner) == null ? void 0 : ge.name) || (U.kind === "space" ? U.name : null) || null,
    upMid: ((_e = J == null ? void 0 : J.owner) == null ? void 0 : _e.mid) || (U.kind === "space" ? U.mid : null) || null,
    player: (($e = g.current) == null ? void 0 : $e.getSnapshot()) || null
  }), Te("get_feed", () => F("get_feed")), Te("open_up_space", () => F("open_up_space")), Te("follow_up", (r) => F("follow_up", r)), Te("switch_tab", (r) => F("switch_tab", r)), Te("search_videos", (r) => F("search_videos", r)), Te("open_video", (r) => F("open_video", r)), Te("open_login_qr", () => F("open_login_qr")), Te("go_back", () => F("go_back")), Te("player_control", (r) => F("player_control", r)), /* @__PURE__ */ h("div", { className: "bili-root", children: [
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
                gridItems: Z,
                loading: O,
                needLogin: d,
                hasMorePopular: Q,
                onRefresh: () => void Ce(S, 1, !1),
                onLoadMorePopular: () => void Ce("popular", P + 1, !0),
                onOpenSearch: () => {
                  V(""), _(!0);
                },
                onOpenLogin: () => R(!0),
                onOpenDetail: ue,
                onPlayDirectly: (m) => Ae({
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
                onPlay: (I, w) => {
                  var q, ae, le, he, Le, Ve, E;
                  Ae({
                    detailKey: r.mediaKey,
                    url: (w == null ? void 0 : w.url) || ((q = I.video) == null ? void 0 : q.url),
                    bvid: (w == null ? void 0 : w.bvid) || ((ae = I.video) == null ? void 0 : ae.bvid),
                    aid: (w == null ? void 0 : w.aid) || ((le = I.video) == null ? void 0 : le.aid),
                    cid: (w == null ? void 0 : w.cid) || ((he = I.video) == null ? void 0 : he.cid),
                    epId: (w == null ? void 0 : w.epId) || ((Le = I.video) == null ? void 0 : Le.epId),
                    seasonId: (Ve = I.video) == null ? void 0 : Ve.seasonId,
                    page: w == null ? void 0 : w.page,
                    title: (E = I.video) == null ? void 0 : E.title
                  });
                },
                onOpenRelated: ue,
                onOpenUpSpace: pe,
                onRequireLogin: () => R(!0),
                onPatchDetail: (I) => Pe(r.mediaKey, I)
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
                onRequireLogin: () => R(!0)
              }
            );
          const C = ne[r.mediaKey];
          return /* @__PURE__ */ i(
            xi,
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
              onSwitchEpisodeOrVideo: (m) => {
                var ae;
                const I = m.seasonId || (m.epId ? r.seasonId : void 0), w = !!(I && (m.epId || m.page)), q = We({
                  detailKey: w ? r.mediaKey : void 0,
                  seasonId: I,
                  epId: m.epId,
                  bvid: m.bvid,
                  url: m.url
                });
                y.replace({
                  key: `play-${q}-${m.page || 1}-${Date.now()}`,
                  kind: "play",
                  mediaKey: q,
                  bvid: m.bvid,
                  aid: m.aid,
                  cid: m.cid,
                  epId: m.epId,
                  seasonId: I,
                  url: m.url,
                  page: m.page,
                  startSeconds: 0,
                  title: m.title
                }), q && !((ae = Se.current[q]) != null && ae.detail) && Me(q, {
                  bvid: m.bvid,
                  epId: m.epId,
                  seasonId: I,
                  id: q,
                  url: m.url,
                  page: m.page
                });
              },
              onOpenUpSpace: pe,
              onRequireLogin: () => R(!0),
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
        open: $,
        initialKeyword: x,
        onClose: () => {
          _(!1), V("");
        },
        onSelectVideo: (r) => ue(r)
      }
    ),
    /* @__PURE__ */ i(
      yi,
      {
        open: j,
        user: u,
        onClose: () => R(!1),
        onAuthChanged: (r) => {
          k(r), r.loggedIn && (S === "dynamic" || S === "history") ? Ce(S, 1, !1) : r.loggedIn && c(`欢迎回来，${r.name || "B站用户"}`);
        }
      }
    )
  ] });
}, Pi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BilibiliApp: bt,
  default: bt,
  extractAiLaunchCommand: _t,
  resolveDetailKey: We
}, Symbol.toStringTag, { value: "Module" }));
export {
  $n as BILIBILI_AI_TOOL_NAMES,
  Fn as manifest
};
