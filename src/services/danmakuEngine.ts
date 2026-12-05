import type { DanmakuItem } from "../types";

export interface PositionedDanmaku {
  id: string;
  text: string;
  colorHex: string;
  mode: number;
  lane: number;
  totalLanes: number;
  topPercent: number;
  /** Normalized 0..1 progress across the horizontal stage */
  progress: number;
  /** Remaining duration in seconds for CSS animation or translate calc */
  durationSec: number;
}

export interface DanmakuLayoutOptions {
  items: DanmakuItem[];
  currentTime: number;
  enabled: boolean;
  halfScreen: boolean;
  maxLanesFull?: number;
  maxLanesHalf?: number;
  scrollDurationSec?: number;
}

/**
 * Pure deterministic danmaku lane scheduler supporting:
 * - Full-screen mode: 10 lanes within top 5%..80% (avoiding bottom OSD timeline)
 * - Half-screen anti-occlusion mode: 5 lanes strictly constrained within top 5%..46% (top half of viewport)
 */
export function computeActiveDanmaku({
  items,
  currentTime,
  enabled,
  halfScreen,
  maxLanesFull = 10,
  maxLanesHalf = 5,
  scrollDurationSec = 7.8
}: DanmakuLayoutOptions): PositionedDanmaku[] {
  if (!enabled || !Array.isArray(items) || items.length === 0) return [];
  const t = Math.max(0, Number(currentTime || 0));
  const totalLanes = halfScreen ? Math.max(1, maxLanesHalf) : Math.max(1, maxLanesFull);
  // Top 50% anti-occlusion keeps all lanes strictly under 46% height; full screen goes up to 80%
  const topStart = 5;
  const heightSpan = halfScreen ? 40 : 74;
  const laneStep = heightSpan / totalLanes;

  const winStart = Math.max(0, t - scrollDurationSec);
  const winEnd = t + 0.08;

  // Deterministic lane assignment across recent window so items don't jump lanes between ticks
  const laneNextFree = new Array<number>(totalLanes).fill(-1);
  const topLaneNextFree = new Array<number>(Math.max(2, Math.floor(totalLanes / 2))).fill(-1);
  const active: PositionedDanmaku[] = [];

  // Consider items slightly before winStart to keep lane assignment stable as items enter
  const scanStart = Math.max(0, winStart - scrollDurationSec);

  for (let i = 0; i < items.length; i += 1) {
    const dm = items[i];
    if (dm.timeSec < scanStart) continue;
    if (dm.timeSec > winEnd) break;

    const isFixed = dm.mode === 4 || dm.mode === 5;
    const itemDur = isFixed ? 4.0 : scrollDurationSec;
    const visible = dm.timeSec <= t + 0.08 && dm.timeSec + itemDur >= t;

    let lane = 0;
    if (isFixed) {
      let bestLane = 0;
      for (let l = 0; l < topLaneNextFree.length; l += 1) {
        if (topLaneNextFree[l] <= dm.timeSec) {
          bestLane = l;
          break;
        }
        if (topLaneNextFree[l] < topLaneNextFree[bestLane]) bestLane = l;
      }
      topLaneNextFree[bestLane] = dm.timeSec + 3.8;
      lane = dm.mode === 4 && !halfScreen ? Math.max(0, totalLanes - 1 - bestLane) : bestLane;
    } else {
      const charFactor = Math.min(2.6, Math.max(1.2, dm.text.length * 0.14));
      let picked = -1;
      for (let l = 0; l < totalLanes; l += 1) {
        if (laneNextFree[l] <= dm.timeSec) {
          picked = l;
          break;
        }
      }
      if (picked === -1) {
        if (visible) {
          // Drop excess overflow when all lanes are saturated to protect N100 4K60 frame budget
          continue;
        }
        picked = i % totalLanes;
      }
      laneNextFree[picked] = dm.timeSec + charFactor;
      lane = picked;
    }

    if (!visible) continue;

    const elapsed = Math.max(0, t - dm.timeSec);
    const progress = Math.min(1, elapsed / itemDur);
    const topPercent = Number((topStart + lane * laneStep).toFixed(2));

    active.push({
      id: dm.id,
      text: dm.text,
      colorHex: dm.colorHex || "#ffffff",
      mode: dm.mode,
      lane,
      totalLanes,
      topPercent,
      progress,
      durationSec: itemDur
    });
  }

  return active;
}
