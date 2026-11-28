const d = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: A,
  FocusGroup: y,
  FocusScope: b,
  useFocusable: w,
  useIsFocused: P,
  useSystem: T,
  useIsAppActive: v,
  useParallax: C,
  useDesignUnit: R,
  spring: I,
  ease: V,
  duration: L,
  fade: N,
  stagger: x,
  NativeBridge: m,
  isNativeHost: _,
  CoraSpeech: E,
  useSystemPrefs: F,
  updateSystemPrefs: U,
  triggerScreensaverNow: k,
  getActiveProfile: D,
  getSystemPrefs: K,
  useI18n: O,
  t: $,
  translate: G,
  getActiveLocale: H,
  resolveSystemLocale: M,
  localizeAppManifest: B,
  localizeProfileName: z,
  registerAppI18n: J,
  useAppI18n: W,
  LOCALE_DESCRIPTORS: Y,
  LANGUAGE_CYCLE_ORDER: q,
  useCommercialEntitlement: Q,
  getEntitlementSnapshot: j,
  validateProLicenseKey: X,
  generateProLicenseKey: Z,
  hasProFeature: ee,
  TRIAL_DAYS: te,
  PinPadSheet: re,
  useBack: se,
  useRemoteCommand: ie,
  useRemoteProfile: oe,
  useInputPassthrough: ae,
  useRawKey: ne,
  useAIContext: le,
  useAIAction: ce,
  TVScrollView: ue,
  TVButton: pe,
  TVTabs: de,
  Poster: me,
  Shelf: fe,
  PosterGrid: he,
  TVCard: Se,
  TVTextField: ge,
  TVSection: Ae,
  TVListRow: ye,
  TVToggleRow: be,
  TVCycleRow: we,
  Sheet: Pe,
  ProgressBar: Te,
  TVNavigationStack: ve,
  useNavigationStack: Ce,
  createAppStore: Re,
  useAppStore: Ie,
  shallowEqual: Ve,
  TVVideoPlayer: Le,
  usePlaybackProgress: Ne,
  createProgressTracker: xe,
  useDrmAuth: _e,
  acquireUnderlaySurface: Ee,
  releaseUnderlaySurface: Fe,
  resolveCachedImageUrl: Ue,
  resolveProxiedMediaUrl: ke,
  QRCodeSVG: De,
  encodeQRMatrix: Ke,
  AudioSession: Oe,
  useAudioSession: $e,
  useAudioTime: Ge,
  AppAIRegistry: He
} = d, c = "coraos.bili.topshelf.v1";
function f(r) {
  if (!r) return "";
  const e = r.trim();
  return e.startsWith("//") ? `https:${e}` : e.startsWith("http://") ? e.replace("http://", "https://") : e;
}
function h(r) {
  const e = Number(r || 0);
  return !Number.isFinite(e) || e <= 0 ? "" : e >= 1e8 ? `${(e / 1e8).toFixed(1)}亿播放` : e >= 1e4 ? `${(e / 1e4).toFixed(1)}万播放` : `${e}播放`;
}
function S() {
  try {
    const r = localStorage.getItem(c);
    if (!r) return [];
    const e = JSON.parse(r);
    if (Array.isArray(e.items) && e.items.length > 0 && Date.now() - (e.ts || 0) < 900 * 1e3)
      return e.items;
  } catch {
  }
  return [];
}
function g(r) {
  try {
    localStorage.setItem(c, JSON.stringify({ ts: Date.now(), items: r }));
  } catch {
  }
}
const Me = {
  async load() {
    var e;
    const r = S();
    if (r.length > 0)
      return { style: "carousel", items: r };
    try {
      const s = await m.proxyFetch({
        url: "https://api.bilibili.com/x/web-interface/popular?ps=8&pn=1",
        headers: {
          "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
          Referer: "https://www.bilibili.com/"
        }
      });
      if (!s.ok || !s.body) return null;
      const i = JSON.parse(s.body);
      if (i.code !== 0 || !Array.isArray((e = i.data) == null ? void 0 : e.list)) return null;
      const o = i.data.list.filter((t) => t.bvid && t.title && t.pic).slice(0, 5).map((t) => {
        var a, n, l;
        const u = f(t.pic).replace(/@.*$/, ""), p = `https://www.bilibili.com/video/${t.bvid}`;
        return {
          id: t.bvid,
          title: t.title,
          meta: [(a = t.owner) != null && a.name ? `UP · ${t.owner.name}` : "", h((n = t.stat) == null ? void 0 : n.view), ((l = t.rcmd_reason) == null ? void 0 : l.content) || ""].filter(Boolean),
          overview: t.desc || "哔哩哔哩全站热门精选",
          image: u,
          actionLabel: "立即观看",
          action: { appId: "bilibili", route: "play", params: { url: p } }
        };
      });
      return o.length === 0 ? null : (g(o), { style: "carousel", items: o });
    } catch {
      return null;
    }
  }
};
export {
  Me as provider
};
