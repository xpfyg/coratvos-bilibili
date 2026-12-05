import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function coraRuntimeExternals(): Plugin {
  const virtualMap: Record<string, string> = {
    react: `const R = globalThis.__CORA_RUNTIME__.React;
export default R;
export const {
  Children, Component, Fragment, PureComponent, StrictMode, Suspense,
  cloneElement, createContext, createElement, createRef, forwardRef,
  isValidElement, lazy, memo, startTransition, useCallback, useContext,
  useDebugValue, useDeferredValue, useEffect, useId, useImperativeHandle,
  useInsertionEffect, useLayoutEffect, useMemo, useReducer, useRef,
  useState, useSyncExternalStore, useTransition, version
} = R;`,
    "react/jsx-runtime": `const J = globalThis.__CORA_RUNTIME__.jsxRuntime;
export const { Fragment, jsx, jsxs } = J;
export default J;`,
    "react/jsx-dev-runtime": `const J = globalThis.__CORA_RUNTIME__.jsxRuntime;
export const Fragment = J.Fragment;
export const jsxDEV = J.jsxDEV || J.jsx;
export default J;`,
    "react-dom": `const D = globalThis.__CORA_RUNTIME__.ReactDOM;
export default D;
export const { createPortal, flushSync, version } = D;`,
    "motion/react": `const M = globalThis.__CORA_RUNTIME__.MotionReact;
export default M;
export const { motion, AnimatePresence } = M;`,
    "@cora/sdk": `const S = globalThis.__CORA_RUNTIME__.CoraSDK;
export default S;
export const {
  Focusable, FocusGroup, FocusScope, useFocusable, useIsFocused,
  useSystem, useIsAppActive, useParallax, useDesignUnit,
  spring, ease, duration, fade, stagger,
  NativeBridge, isNativeHost, CoraSpeech,
  useSystemPrefs, updateSystemPrefs, triggerScreensaverNow, getActiveProfile, getSystemPrefs, inferWallpaperKindFromUrl,
  useI18n, t, translate, getActiveLocale, resolveSystemLocale, localizeAppManifest,
  localizeProfileName, registerAppI18n, useAppI18n, LOCALE_DESCRIPTORS, LANGUAGE_CYCLE_ORDER,
  useCommercialEntitlement, getEntitlementSnapshot, validateProLicenseKey, generateProLicenseKey, hasProFeature, TRIAL_DAYS,
  PinPadSheet, useBack, useRemoteCommand, useRemoteProfile, useInputPassthrough, useRawKey, useAIContext, useAIAction,
  TVScrollView, TVButton, TVTabs, Poster, Shelf, PosterGrid, TVCard, TVTextField, TVSection, TVListRow, TVToggleRow, TVCycleRow, Sheet, ProgressBar,
  TVNavigationStack, useNavigationStack, createAppStore, useAppStore, shallowEqual,
  TVVideoPlayer, TVPlayerViewController, usePlaybackProgress, createProgressTracker,
  useDrmAuth, acquireUnderlaySurface, releaseUnderlaySurface,
  resolveCachedImageUrl, resolveProxiedMediaUrl, QRCodeSVG, encodeQRMatrix,
  AudioSession, useAudioSession, useAudioTime, AppAIRegistry
} = S;`
  };

  return {
    name: "cora-runtime-externals",
    enforce: "pre",
    resolveId(source) {
      if (source in virtualMap) {
        return "\0cora-ext:" + source;
      }
      return null;
    },
    load(id) {
      if (id.startsWith("\0cora-ext:")) {
        const key = id.slice("\0cora-ext:".length);
        return virtualMap[key] || null;
      }
      return null;
    }
  };
}

export default defineConfig({
  plugins: [coraRuntimeExternals(), react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production")
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    assetsInlineLimit: 131072,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, "src/manifest.ts"),
      formats: ["es"],
      fileName: () => "bundle.js"
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        assetFileNames: (assetInfo) =>
          assetInfo.name && assetInfo.name.endsWith(".css") ? "style.css" : "assets/[name][extname]"
      }
    }
  }
});
