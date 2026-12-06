// @cora/sdk TypeScript declarations & lightweight Node-testable runtime shim.
// At runtime inside CoraOS, '@cora/sdk' binds to globalThis.__CORA_RUNTIME__.CoraSDK.
import type React from "react";

export type AppTier = "system" | "external";
export type ResolvedLocale = "zh-CN" | "zh-TW" | "en" | "ja";
export type TVScrollMode = "auto" | "center" | "nearest" | "none";
export type Direction = "up" | "down" | "left" | "right";

export interface IconLayer {
  src: string;
  depth: number;
}
export interface AppIconSpec {
  layers: IconLayer[];
}
export interface DeepLink {
  appId: string;
  route?: string;
  params?: Record<string, unknown>;
}
export interface LaunchParams {
  route?: string;
  params?: Record<string, unknown>;
  command?: Record<string, unknown>;
}
export interface AppProps {
  launch: LaunchParams;
}
export interface TVRouteBase {
  key: string;
}

export interface ShelfHeroItem {
  id: string;
  title: string;
  logo?: string;
  meta?: string[];
  overview?: string;
  image: string;
  progress?: number;
  actionLabel?: string;
  action: DeepLink;
}

export interface ShelfPosterItem {
  id: string;
  title: string;
  image: string;
  aspect?: "poster" | "landscape";
  progress?: number;
  action: DeepLink;
}

export type TopShelfContent =
  | { style: "carousel"; items: ShelfHeroItem[] }
  | { style: "sectioned"; backdrop?: string; sections: { title: string; items: ShelfPosterItem[] }[] };

export interface TopShelfProvider {
  load(): Promise<TopShelfContent | null>;
}

export interface AIToolParamSpec {
  type: "string" | "number" | "boolean";
  description: string;
  required?: boolean;
  enum?: string[];
}

export interface AppAIToolContext {
  appId: string;
  isMounted: boolean;
  launch: (params?: LaunchParams) => void;
  exit: () => void;
  toast: (title: string) => void;
}

export interface AppAIToolSpec {
  name: string;
  description: string;
  parameters?: Record<string, AIToolParamSpec>;
  handler?: (args: Record<string, unknown>, ctx: AppAIToolContext) => Promise<unknown> | unknown;
}

export interface AppAISpec {
  summary: string;
  tools?: AppAIToolSpec[];
  getState?: () => Promise<Record<string, unknown>> | Record<string, unknown>;
}

export interface ReactAppManifest {
  id: string;
  tier?: AppTier;
  category?: string;
  version?: string;
  author?: string;
  kind: "react";
  name: string;
  description?: string;
  tint: string;
  icon: AppIconSpec;
  topShelf?: () => Promise<TopShelfProvider>;
  ai?: AppAISpec;
  i18n?: Partial<Record<ResolvedLocale, { name?: string; description?: string; category?: string }>>;
  entry: () => Promise<{ default: React.ComponentType<AppProps> }>;
}

export interface WebAppManifest {
  id: string;
  tier?: AppTier;
  category?: string;
  kind: "web";
  channelId: string;
  name: string;
  description?: string;
  tint: string;
  icon: AppIconSpec;
  topShelf?: () => Promise<TopShelfProvider>;
  ai?: AppAISpec;
  i18n?: Partial<Record<ResolvedLocale, { name?: string; description?: string; category?: string }>>;
}

export type AppManifest = ReactAppManifest | WebAppManifest;

export interface RemoteCommand {
  type: "nav" | "select" | "back" | "home" | "playpause" | "volume" | "media" | "text" | "longpress" | string;
  dir?: Direction;
  key?: string;
  action?: string;
  value?: string | number;
}

export interface RemoteSyncParams {
  scene: "launcher" | "nas.browse" | "nas.play" | "game.browse" | "game.play" | "app.installed" | "settings";
  title?: string;
  subtitle?: string;
  cover?: string;
  isPlaying?: boolean;
  currentTime?: number;
  duration?: number;
}

export interface NativePlayerTrack {
  id: number;
  type: "audio" | "sub" | "video";
  title?: string;
  lang?: string;
  selected?: boolean;
}

export interface NativePlayerTick {
  isActive?: boolean;
  isPlaying?: boolean;
  isBuffering?: boolean;
  playing?: boolean;
  paused?: boolean;
  buffering?: boolean;
  currentTime?: number;
  position?: number;
  duration?: number;
  playbackRate?: number;
  rate?: number;
  isBoosting2x?: boolean;
  tracks?: NativePlayerTrack[];
  subtitleTracks?: NativePlayerTrack[];
  selectedSubtitleTrack?: number | "no";
  subDelay?: number;
  audioFilter?: { nightMode?: boolean; dialogueEnhance?: boolean };
}

export interface OpenPlayerOptions {
  url: string;
  audioUrl?: string;
  authHeader?: string;
  headers?: Record<string, string>;
  startSeconds?: number;
  title?: string;
  subtitles?: Array<{ url?: string; path?: string; title?: string; lang?: string; headers?: Record<string, string> }>;
  audioFilter?: { nightMode?: boolean; dialogueEnhance?: boolean };
}

export interface TVPlayerQuickAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  onSelect: () => void;
}

export interface TVPlayerExtraTab {
  id: string;
  label: string;
  render: (ctx: { closeDrawer: () => void; isPaused: boolean; currentTime: number }) => React.ReactNode;
}

export interface TVPlayerEpisodeItem {
  id: string;
  title: string;
  subtitle?: string;
  duration?: number;
  thumbnailUrl?: string;
  active?: boolean;
  progressSeconds?: number;
  onSelect: () => void;
}

export interface TVPlayerSubtitleOption {
  id: string;
  label: string;
  lang?: string;
  selected?: boolean;
  onSelect: () => void;
}

export interface TVPlayerViewControllerProps {
  src: string;
  audioSrc?: string;
  headers?: Record<string, string>;
  authHeader?: string;
  preferNativeMpv?: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  metadataBadges?: string[];
  posterUrl?: string;
  startSeconds?: number;
  episodes?: TVPlayerEpisodeItem[];
  nextEpisode?: { title: string; subtitle?: string; onPlayNext: () => void };
  subtitles?: TVPlayerSubtitleOption[];
  subtitlePanelExtra?: React.ReactNode;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  onEnded?: () => void;
  onBack: () => void;
  overlaySlot?: React.ReactNode;
  quickActions?: TVPlayerQuickAction[];
  extraTabs?: TVPlayerExtraTab[];
}

export interface NavigationStackController<R extends TVRouteBase> {
  stack: R[];
  current: R;
  depth: number;
  canPop: boolean;
  push: (route: R) => void;
  pop: () => boolean;
  replace: (route: R) => void;
  reset: (route: R) => void;
}

export interface TVTabItem<T extends string = string> {
  id: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TVButtonProps {
  icon?: React.ReactNode;
  children?: React.ReactNode;
  variant?: "glass" | "plain" | "solid";
  size?: "md" | "lg";
  active?: boolean;
  autoFocus?: boolean;
  id?: string;
  disabled?: boolean;
  aiLabel?: string;
  scroll?: TVScrollMode;
  onSelect?: () => void;
  onFocus?: () => void;
  className?: string;
}

export interface PosterProps {
  id?: string;
  image?: string;
  title: string;
  subtitle?: string;
  aspect?: "poster" | "landscape" | "square";
  progress?: number;
  badge?: string;
  autoFocus?: boolean;
  showTitle?: boolean;
  scroll?: TVScrollMode;
  onSelect?: () => void;
  onFocus?: () => void;
}

export interface TVCardProps {
  id?: string;
  variant?: "surface" | "glass" | "media";
  padding?: "none" | "sm" | "md";
  aiLabel: string;
  autoFocus?: boolean;
  disabled?: boolean;
  active?: boolean;
  scroll?: TVScrollMode;
  onSelect?: () => void;
  onFocus?: () => void;
  className?: string;
  children: React.ReactNode | ((state: { focused: boolean }) => React.ReactNode);
}

export interface TVTextFieldProps {
  id?: string;
  label?: string;
  subtitle?: string;
  value: string;
  onChange: (v: string) => void;
  onSubmit?: (v: string) => void;
  placeholder?: string;
  type?: string;
  icon?: React.ReactNode;
  layout?: "stacked" | "inline";
  wide?: boolean;
  autoFocus?: boolean;
  scroll?: TVScrollMode;
  aiLabel?: string;
  className?: string;
}

export function resolveCachedImageUrl(url?: string): string {
  if (!url) return "";
  const trimmed = url.trim();
  const clean = trimmed.startsWith("//")
    ? `https:${trimmed}`
    : trimmed.replace(/^http:\/\//i, "https://");
  if (!/^https:\/\//i.test(clean)) return clean;
  return `/api/img-cache?url=${encodeURIComponent(clean)}`;
}

export function resolveProxiedMediaUrl(url?: string): string {
  if (!url) return "";
  const trimmed = url.trim();
  const clean = trimmed.startsWith("//")
    ? `https:${trimmed}`
    : trimmed.replace(/^http:\/\//i, "https://");
  if (!/^https:\/\//i.test(clean)) return clean;
  return `/api/media-proxy?url=${encodeURIComponent(clean)}`;
}

export function isNativeHost(): boolean {
  return Boolean((globalThis as Record<string, unknown>).__CORA_NATIVE_HOST__);
}

export function inferWallpaperKindFromUrl(url: string): "video" | "image" {
  return /\.(mp4|mov|webm|m3u8)(\?|$)/i.test(url) ? "video" : "image";
}

export function getSystemPrefs() {
  return { profiles: [{ id: "default", name: "主账号" }], activeProfileId: "default" };
}

export function getActiveProfile(prefs: { profiles?: Array<{ id: string; name: string }>; activeProfileId?: string }) {
  return prefs.profiles?.find((p) => p.id === prefs.activeProfileId) || { id: "default", name: "主账号" };
}

export function useSystemPrefs() {
  return [getSystemPrefs(), () => {}] as const;
}

export function shallowEqual<V>(a: V, b: V): boolean {
  return Object.is(a, b);
}

export interface AppStoreInstance<T extends Record<string, unknown>> {
  readonly appId: string;
  get: () => T;
  set: (updater: T | ((prev: T) => T)) => T;
  hydrate: () => Promise<T>;
  clear: () => Promise<void>;
  subscribe: (listener: () => void) => () => void;
}

export type AppStoreSetter<T> = (updater: T | ((prev: T) => T)) => void;

export function createAppStore<T extends Record<string, unknown>>(appId: string, initial: T): AppStoreInstance<T> {
  let state: T = { ...initial };
  try {
    const raw = globalThis.localStorage?.getItem(`coraos.appstore.v2.${appId}`);
    if (raw) state = { ...initial, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  const listeners = new Set<() => void>();
  return {
    appId,
    get: () => state,
    set: (updater: T | ((prev: T) => T)) => {
      const next = typeof updater === "function" ? updater(state) : updater;
      state = { ...initial, ...next };
      try {
        globalThis.localStorage?.setItem(`coraos.appstore.v2.${appId}`, JSON.stringify(state));
      } catch {
        /* ignore */
      }
      listeners.forEach((fn) => fn());
      return state;
    },
    hydrate: async () => state,
    clear: async () => {
      state = { ...initial };
      listeners.forEach((fn) => fn());
    },
    subscribe: (fn: () => void) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };
}

export function useAppStore<T extends Record<string, unknown>, S = T>(
  store: AppStoreInstance<T>,
  selector?: (state: T) => S
): [S, AppStoreSetter<T>] {
  const val = selector ? selector(store.get()) : (store.get() as unknown as S);
  return [val, (updater) => store.set(updater)];
}

export function useSystem() {
  return {
    launch: (_id: string, _params?: LaunchParams) => {},
    exit: () => {},
    toast: (_title: string, _opts?: Record<string, unknown>) => {}
  };
}

export function useIsAppActive(): boolean {
  return true;
}

export function useDesignUnit(): number {
  if (typeof window === "undefined") return 1;
  const w = Number(window.innerWidth || 1920);
  const h = Number(window.innerHeight || 1080);
  return Math.min(w / 1920, h / 1080);
}

export function useBack(_handler: () => boolean | void, _enabled = true) {}
export function useRemoteCommand(_handler: (cmd: RemoteCommand) => boolean, _enabled = true) {}
export function useRemoteProfile(_params: RemoteSyncParams | null) {}
export function useAIContext(_context: Record<string, unknown> | null, _appIdOverride?: string) {}
export function useAIAction(
  _toolName: string,
  _handler: (args: Record<string, unknown>) => Promise<unknown> | unknown,
  _appIdOverride?: string
) {}

export function useNavigationStack<R extends TVRouteBase>(initialRoute: R): NavigationStackController<R> {
  return {
    stack: [initialRoute],
    current: initialRoute,
    depth: 1,
    canPop: false,
    push: () => {},
    pop: () => false,
    replace: () => {},
    reset: () => {}
  };
}

export function useFocusable<T extends HTMLElement = HTMLElement>(_opts?: Record<string, unknown>) {
  return {
    id: "shim-focusable",
    ref: { current: null } as React.RefObject<T | null>,
    focused: false,
    focusSelf: () => {}
  };
}

export function useIsFocused(): boolean {
  return false;
}

export const Focusable: React.FC<Record<string, unknown>> = () => null;
export const FocusGroup: React.FC<Record<string, unknown>> = () => null;
export const FocusScope: React.FC<Record<string, unknown>> = () => null;
export const TVScrollView = (() => null) as unknown as React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLDivElement> & { direction?: "vertical" | "horizontal"; maskTop?: boolean } & React.RefAttributes<HTMLDivElement>
>;
export const TVButton: React.FC<TVButtonProps> = () => null;
export function TVTabs<T extends string>(_props: {
  id: string;
  items: ReadonlyArray<TVTabItem<T>>;
  value: T;
  onChange: (id: T) => void;
  variant?: "pill" | "glass";
  scroll?: TVScrollMode;
  className?: string;
}): React.ReactElement | null {
  return null;
}
export const Poster: React.FC<PosterProps> = () => null;
export const Shelf: React.FC<{ id: string; title?: string; children: React.ReactNode; className?: string }> = () => null;
export const PosterGrid: React.FC<{ id: string; columns?: 4 | 5 | 6; children: React.ReactNode; className?: string }> = () => null;
export const TVCard: React.FC<TVCardProps> = () => null;
export const TVTextField: React.FC<TVTextFieldProps> = () => null;
export const TVSection: React.FC<{ title?: string; footer?: string; children: React.ReactNode; className?: string }> = () => null;
export const TVListRow: React.FC<{
  title: string;
  subtitle?: string;
  value?: string;
  icon?: React.ReactNode;
  chevron?: boolean;
  checked?: boolean;
  tone?: "normal" | "primary" | "destructive";
  disabled?: boolean;
  autoFocus?: boolean;
  scroll?: TVScrollMode;
  aiLabel?: string;
  onSelect: () => void;
}> = () => null;
export const TVToggleRow: React.FC<{
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  checked: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  scroll?: TVScrollMode;
  onToggle: () => void;
}> = () => null;
export function TVCycleRow<T>(_props: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  autoFocus?: boolean;
  scroll?: TVScrollMode;
}): React.ReactElement | null {
  return null;
}
export const Sheet: React.FC<{
  id: string;
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  size?: "auto" | "tall";
}> = () => null;
export const ProgressBar: React.FC<{ value: number; className?: string }> = () => null;
export const QRCodeSVG: React.FC<{ value: string; size?: number; bgColor?: string; fgColor?: string; className?: string }> = () => null;
export const TVPlayerViewController: React.FC<TVPlayerViewControllerProps> = () => null;
export function TVNavigationStack<R extends TVRouteBase>(_props: {
  stack: R[];
  onPop: () => void;
  renderScreen: (route: R, index: number, meta: { isTop: boolean; pop: () => void }) => React.ReactNode;
  className?: string;
}): React.ReactElement | null {
  return null;
}

export const NativeBridge = {
  async proxyFetch(_req: { url: string; headers?: Record<string, string> }) {
    return { ok: false, status: 500, body: "" };
  },
  sound(_kind: string) {},
  syncRemoteState(_params: RemoteSyncParams) {},
  onPlayerTick(_cb: (tick: NativePlayerTick) => void): () => void {
    return () => {};
  },
  player: {
    async open(_opts: string | OpenPlayerOptions) {
      return { ok: false };
    },
    async close() {}
  },
  appStore: {
    async load(_appId: string) {
      return {};
    },
    async save(_appId: string, _data: Record<string, unknown>) {},
    async clear(_appId: string) {}
  }
};

let registeredApps: AppManifest[] = [];
let controller: {
  launch?: (id: string, params?: LaunchParams) => void;
  exit?: () => void;
  toast?: (msg: string) => void;
} = {};
const liveHandlers = new Map<string, Map<string, (args: Record<string, unknown>) => Promise<unknown> | unknown>>();

export const AppAIRegistry = {
  setApps(apps: AppManifest[]) {
    registeredApps = apps;
  },
  setController(ctrl: typeof controller) {
    controller = ctrl || {};
  },
  listApps() {
    return registeredApps;
  },
  registerLiveHandler(appId: string, toolName: string, handler: (args: Record<string, unknown>) => Promise<unknown> | unknown) {
    let m = liveHandlers.get(appId);
    if (!m) {
      m = new Map();
      liveHandlers.set(appId, m);
    }
    m.set(toolName, handler);
    return () => {
      m?.delete(toolName);
    };
  },
  async describeAllApps() {
    return registeredApps.map((app) => ({
      id: app.id,
      name: app.name,
      kind: app.kind,
      summary: app.ai?.summary || "",
      tools: (app.ai?.tools || []).map((t) => ({ name: t.name, description: t.description }))
    }));
  },
  async executeAppTool(appId: string, toolName: string, args: Record<string, unknown> = {}) {
    const live = liveHandlers.get(appId)?.get(toolName);
    if (live) {
      return await live(args);
    }
    const app = registeredApps.find((a) => a.id === appId);
    const tool = app?.ai?.tools?.find((t) => t.name === toolName);
    if (!tool?.handler) return { ok: false, error: `Unknown tool ${toolName}` };
    const ctx: AppAIToolContext = {
      appId,
      isMounted: false,
      launch: (params) => controller.launch?.(appId, params),
      exit: () => controller.exit?.(),
      toast: (msg) => controller.toast?.(msg)
    };
    return await tool.handler(args, ctx);
  }
};
