import React, { useEffect, useMemo, useRef, useState } from "react";
import { isNativeHost, NativeBridge, type NativePlayerTick } from "@cora/sdk";
import { computeActiveDanmaku } from "../services/danmakuEngine";
import type { DanmakuItem } from "../types";

export function resolveNativePlayerTickState(
  tick: NativePlayerTick,
  fallbackMediaTime: number
): { mediaTime: number; paused: boolean; rate: number } | null {
  if (tick.isActive === false) return null;
  const pos = typeof tick.currentTime === "number" ? tick.currentTime : tick.position;
  const paused =
    typeof tick.paused === "boolean"
      ? tick.paused
      : typeof tick.isPlaying === "boolean"
        ? tick.isPlaying === false
        : tick.playing === false;
  const rate =
    typeof tick.playbackRate === "number" ? tick.playbackRate : typeof tick.rate === "number" ? tick.rate : 1;
  return {
    mediaTime: typeof pos === "number" ? pos : fallbackMediaTime,
    paused,
    rate: Math.max(0.25, rate)
  };
}

interface DanmakuOverlayProps {
  items: DanmakuItem[];
  /** Fallback clock updated from TVPlayerViewController onTimeUpdate */
  currentTime: number;
  enabled: boolean;
  halfScreen: boolean;
  /** Key changing when video/episode changes to reset interpolation state */
  mediaKey: string;
}

export const DanmakuOverlay: React.FC<DanmakuOverlayProps> = ({
  items,
  currentTime,
  enabled,
  halfScreen,
  mediaKey
}) => {
  const [clock, setClock] = useState(currentTime);
  const anchorRef = useRef({
    mediaTime: currentTime,
    perfMs: typeof performance !== "undefined" ? performance.now() : Date.now(),
    paused: false,
    rate: 1
  });
  const lastPropTimeRef = useRef({ value: currentTime, changedAt: Date.now() });

  useEffect(() => {
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    anchorRef.current = {
      mediaTime: currentTime,
      perfMs: now,
      paused: false,
      rate: 1
    };
    lastPropTimeRef.current = { value: currentTime, changedAt: Date.now() };
    setClock(currentTime);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mediaKey]);

  // Sync from NativeBridge.onPlayerTick when running on native mpv host
  useEffect(() => {
    if (!isNativeHost()) return undefined;
    return NativeBridge.onPlayerTick((tick) => {
      const next = resolveNativePlayerTickState(tick, anchorRef.current.mediaTime);
      if (!next) return;
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      anchorRef.current = {
        mediaTime: next.mediaTime,
        perfMs: now,
        paused: next.paused,
        rate: next.rate
      };
    });
  }, []);

  // Browser fallback sync from onTimeUpdate prop
  useEffect(() => {
    if (isNativeHost()) return;
    const nowPerf = typeof performance !== "undefined" ? performance.now() : Date.now();
    const nowDate = Date.now();
    const prev = lastPropTimeRef.current;
    if (Math.abs(currentTime - prev.value) > 0.02) {
      lastPropTimeRef.current = { value: currentTime, changedAt: nowDate };
      anchorRef.current = {
        mediaTime: currentTime,
        perfMs: nowPerf,
        paused: false,
        rate: anchorRef.current.rate
      };
    }
  }, [currentTime]);

  // 60fps smooth clock interpolation (freezes cleanly when paused)
  useEffect(() => {
    if (!enabled || items.length === 0) return undefined;
    let rafId = 0;
    const step = () => {
      const nowPerf = typeof performance !== "undefined" ? performance.now() : Date.now();
      const a = anchorRef.current;
      let paused = a.paused;
      if (!isNativeHost() && Date.now() - lastPropTimeRef.current.changedAt > 650) {
        paused = true;
      }
      const elapsedSec = paused ? 0 : Math.max(0, (nowPerf - a.perfMs) / 1000) * a.rate;
      setClock(a.mediaTime + elapsedSec);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [enabled, items.length]);

  const activeItems = useMemo(
    () =>
      computeActiveDanmaku({
        items,
        currentTime: clock,
        enabled,
        halfScreen
      }),
    [items, clock, enabled, halfScreen]
  );

  if (!enabled || activeItems.length === 0) {
    return null;
  }

  return (
    <div
      className={`bili-dm-stage ${halfScreen ? "is-half" : "is-full"}`}
      aria-hidden="true"
      data-danmaku-mode={halfScreen ? "half" : "full"}
    >
      {activeItems.map((dm) => {
        const isFixed = dm.mode === 4 || dm.mode === 5;
        if (isFixed) {
          return (
            <span
              key={dm.id}
              className="bili-dm-item is-fixed"
              style={{
                top: `${dm.topPercent}%`,
                color: dm.colorHex,
                transform: "translate3d(-50%, 0, 0)"
              }}
            >
              {dm.text}
            </span>
          );
        }
        // Scroll from +102vw to -42vw using pure GPU translate3d
        const xVw = 102 - dm.progress * 144;
        return (
          <span
            key={dm.id}
            className="bili-dm-item is-scroll"
            style={{
              top: `${dm.topPercent}%`,
              color: dm.colorHex,
              transform: `translate3d(${xVw.toFixed(3)}vw, 0, 0)`
            }}
          >
            {dm.text}
          </span>
        );
      })}
    </div>
  );
};
