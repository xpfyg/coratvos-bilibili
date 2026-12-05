import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppAIRegistry, resolveCachedImageUrl, resolveProxiedMediaUrl } from "@cora/sdk";
import { manifest, BILIBILI_AI_TOOL_NAMES } from "./manifest";
import { provider as topShelfProvider } from "./topShelf";
import { computeActiveDanmaku } from "./services/danmakuEngine";
import { resolveNativePlayerTickState } from "./components/DanmakuOverlay";
import { extractAiLaunchCommand, resolveDetailKey } from "./App";
import { buildPlayerStreamKey } from "./screens/PlayerStage";
import {
  createProgressReporter,
  parseBiliTarget,
  resolveVideoStreamUrl
} from "./services/biliRpc";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const serverPkg = require("../server/index.cjs") as {
  createAppService: (ctx: {
    appId: string;
    appDir: string;
    userDataDir: string;
    sessionFetch: (url: string, init?: Record<string, unknown>) => Promise<Response>;
    cookies: {
      get: (filter?: Record<string, unknown>) => Promise<Array<Record<string, unknown>>>;
      set: (cookie: Record<string, unknown>) => Promise<void>;
      remove: (url: string, name: string) => Promise<void>;
      flushStore: () => Promise<void>;
    };
  }) => { handleRequest: (op: string, params?: Record<string, unknown>) => Promise<Record<string, unknown>> };
  pickBestCdnUrl: (item: Record<string, unknown>) => string;
  selectDashStreams: (
    dash: Record<string, unknown> | null,
    requestedQn: number,
    supportFormats?: Array<Record<string, unknown>>,
    acceptQuality?: number[],
    acceptDescription?: string[]
  ) => {
    videoUrl: string;
    audioUrl: string;
    currentQn: number;
    qualities: Array<{ qn: number; label: string; hdr: boolean; dolby: boolean; available: boolean }>;
  };
  parseDanmakuXml: (
    xmlText: string,
    segmentIndex?: number
  ) => Array<{ id: string; timeSec: number; mode: number; fontSize: number; colorHex: string; text: string }>;
  parseMediaTarget: (params?: Record<string, unknown>) => {
    kind: "ugc" | "pgc" | "unknown";
    bvid?: string;
    epId?: string;
    seasonId?: string;
    url: string;
  };
};

function makeJsonRes(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

function createMockService(fetchImpl: (url: string, init?: Record<string, unknown>) => Promise<Response>, initialCookies: Record<string, string> = {}) {
  const jar = new Map<string, string>(Object.entries({ buvid3: "TEST-B3", buvid4: "TEST-B4", ...initialCookies }));
  return serverPkg.createAppService({
    appId: "bilibili",
    appDir: process.cwd(),
    userDataDir: process.cwd(),
    sessionFetch: fetchImpl,
    cookies: {
      get: async () =>
        Array.from(jar, ([name, value]) => ({
          name,
          value,
          domain: ".bilibili.com",
          path: "/",
          secure: true
        })),
      set: async (c) => {
        jar.set(String(c.name), String(c.value));
      },
      remove: async (_u, name) => {
        jar.delete(name);
      },
      flushStore: async () => {}
    }
  });
}

describe("Bilibili Server Helpers & RPCs (F20)", () => {
  it("pickBestCdnUrl prefers official bilivideo.com CDN mirrors over PCDN hosts", () => {
    const url = serverPkg.pickBestCdnUrl({
      baseUrl: "https://xy123.edge.mountaintoys.cn:4483/upgcxcode/123.m4s",
      backupUrl: [
        "https://upos-sz-mcdn.mcdn.bilivideo.cn:8082/upgcxcode/123.m4s",
        "https://upos-sz-mirrorcoso1.bilivideo.com/upgcxcode/123.m4s"
      ]
    });
    expect(url).toBe("https://upos-sz-mirrorcoso1.bilivideo.com/upgcxcode/123.m4s");

    const pcdnOnly = serverPkg.pickBestCdnUrl({
      baseUrl: "https://xy123.edge.mountaintoys.cn:4483/upgcxcode/fallback.m4s"
    });
    expect(pcdnOnly).toBe("https://xy123.edge.mountaintoys.cn:4483/upgcxcode/fallback.m4s");
  });

  it("selectDashStreams parses 4K/HDR/Dolby qualities and prefers HEVC for >80 and AVC for <=80", () => {
    const dash = {
      duration: 245,
      video: [
        { id: 120, codecid: 7, bandwidth: 6000000, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/4k-avc.m4s" },
        { id: 120, codecid: 12, bandwidth: 5200000, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/4k-hevc.m4s" },
        { id: 80, codecid: 7, bandwidth: 2000000, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/1080-avc.m4s" },
        { id: 80, codecid: 12, bandwidth: 1600000, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/1080-hevc.m4s" }
      ],
      audio: [
        { id: 30216, bandwidth: 64000, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/a64.m4s" },
        { id: 30280, bandwidth: 192000, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/a192.m4s" }
      ],
      dolby: {
        type: 2,
        audio: [{ id: 30250, bandwidth: 320000, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/dolby.m4s" }]
      }
    };
    const formats = [
      { quality: 126, new_description: "杜比视界", codecs: "dvh1" },
      { quality: 125, new_description: "HDR 真彩", codecs: "hev1" },
      { quality: 120, new_description: "4K 超清", codecs: "hev1" },
      { quality: 80, new_description: "1080P 高清", codecs: "avc1" }
    ];

    const res4k = serverPkg.selectDashStreams(dash, 120, formats);
    expect(res4k.currentQn).toBe(120);
    expect(res4k.videoUrl).toContain("4k-hevc.m4s");
    expect(res4k.audioUrl).toContain("a192.m4s");
    expect(res4k.qualities.find((q) => q.qn === 125)?.hdr).toBe(true);
    expect(res4k.qualities.find((q) => q.qn === 126)?.dolby).toBe(true);
    expect(res4k.qualities.find((q) => q.qn === 120)?.available).toBe(true);

    const res1080 = serverPkg.selectDashStreams(dash, 80, formats);
    expect(res1080.currentQn).toBe(80);
    expect(res1080.videoUrl).toContain("1080-avc.m4s");

    const resDolby = serverPkg.selectDashStreams(dash, 126, formats);
    expect(resDolby.audioUrl).toContain("dolby.m4s");
  });

  it("parseDanmakuXml parses attributes, unescapes XML entities, sorts by timeSec, and filters segmentIndex", () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?><i>
      <d p="370.5,5,25,16738740,1700000002,0,abc,9002">第二段 &lt;高能&gt;</d>
      <d p="12.6,1,25,16777215,1700000001,0,abc,9001">第一条 &amp; 弹幕</d>
      <d p="4.2,1,25,255,1700000000,0,abc,9000">开场&#33;</d>
    </i>`;
    const all = serverPkg.parseDanmakuXml(xml);
    expect(all.map((d) => d.id)).toEqual(["9000", "9001", "9002"]);
    expect(all[0]).toMatchObject({ timeSec: 4.2, colorHex: "#0000ff", text: "开场!" });
    expect(all[1]).toMatchObject({ timeSec: 12.6, colorHex: "#ffffff", text: "第一条 & 弹幕" });
    expect(all[2]).toMatchObject({ timeSec: 370.5, mode: 5, colorHex: "#ff69b4", text: "第二段 <高能>" });

    const seg1 = serverPkg.parseDanmakuXml(xml, 1);
    expect(seg1.map((d) => d.id)).toEqual(["9000", "9001"]);
    const seg2 = serverPkg.parseDanmakuXml(xml, 2);
    expect(seg2.map((d) => d.id)).toEqual(["9002"]);
  });

  it("playUrl handles UGC WBI DASH, PGC video_info, and MP4 fallback", async () => {
    const svc = createMockService(async (url) => {
      if (url.includes("/x/web-interface/nav")) {
        return makeJsonRes({
          code: 0,
          data: {
            wbi_img: {
              img_url: "https://i0.hdslb.com/bfs/wbi/7cd084941338484aae1ad9425b84077c.png",
              sub_url: "https://i0.hdslb.com/bfs/wbi/4932caff0ff746eab6f01bf08b70ac45.png"
            }
          }
        });
      }
      if (url.includes("/x/player/wbi/playurl")) {
        expect(url).toContain("w_rid=");
        return makeJsonRes({
          code: 0,
          data: {
            quality: 80,
            timelength: 120000,
            support_formats: [{ quality: 80, new_description: "1080P 高清", codecs: "avc1" }],
            dash: {
              duration: 120,
              video: [
                {
                  id: 80,
                  codecid: 7,
                  baseUrl: "https://xy.edge.mountaintoys.cn/v.m4s",
                  backupUrl: ["https://upos-sz-mirrorhwo1.bilivideo.com/v.m4s"]
                }
              ],
              audio: [{ id: 30280, bandwidth: 192000, baseUrl: "https://upos-sz-mirrorhwo1.bilivideo.com/a.m4s" }]
            }
          }
        });
      }
      if (url.includes("/pgc/player/web/v2/playurl")) {
        return makeJsonRes({
          code: 0,
          result: {
            video_info: {
              quality: 80,
              timelength: 90000,
              is_preview: 1,
              support_formats: [{ quality: 80, new_description: "1080P 高清" }],
              durls: [{ durl: [{ url: "https://upos-sz-mirrorcoso1.bilivideo.com/pgc.mp4", length: 90000 }] }]
            }
          }
        });
      }
      return makeJsonRes({ code: -404 });
    });

    const ugcPlay = await svc.handleRequest("playUrl", { bvid: "BV1xx411c7mD", aid: 1001, cid: 2002, qn: 80 });
    expect(ugcPlay.ok).toBe(true);
    expect(ugcPlay.mode).toBe("dash");
    expect(ugcPlay.videoUrl).toBe("https://upos-sz-mirrorhwo1.bilivideo.com/v.m4s");
    expect(ugcPlay.audioUrl).toBe("https://upos-sz-mirrorhwo1.bilivideo.com/a.m4s");
    expect((ugcPlay.headers as Record<string, string>).Referer).toBe("https://www.bilibili.com/");

    const pgcPlay = await svc.handleRequest("playUrl", { epId: "323085", cid: 184593713, qn: 80 });
    expect(pgcPlay.ok).toBe(true);
    expect(pgcPlay.mode).toBe("mp4");
    expect(pgcPlay.videoUrl).toBe("https://upos-sz-mirrorcoso1.bilivideo.com/pgc.mp4");
    expect(pgcPlay.isPreview).toBe(true);
  });

  it("playUrl validates required params before calling ensureBuvids or upstream HTTP", async () => {
    let fetchCalls = 0;
    const svc = createMockService(
      async () => {
        fetchCalls++;
        return makeJsonRes({ code: 0 });
      },
      { buvid3: "", buvid4: "" }
    );
    const res = await svc.handleRequest("playUrl", {});
    expect(res.ok).toBe(false);
    expect(typeof res.error).toBe("string");
    expect(fetchCalls).toBe(0);
  });

  it("danmaku RPC supports raw-deflate fallback and reportProgress handles unauth + auth", async () => {
    const rawXml = `<?xml version="1.0" encoding="UTF-8"?><i><d p="3.5,1,25,16777215,1,0,u,101">测试压缩弹幕</d></i>`;
    const deflated = zlib.deflateRawSync(Buffer.from(rawXml, "utf8"));
    let capturedReportBody = "";

    const unauthSvc = createMockService(async (url) => {
      if (url.includes("comment.bilibili.com")) {
        return new Response(deflated, { status: 200 });
      }
      return makeJsonRes({ code: 0 });
    });

    const dmRes = await unauthSvc.handleRequest("danmaku", { cid: 5566 });
    expect(dmRes.ok).toBe(true);
    expect(dmRes.items).toEqual([
      { id: "101", timeSec: 3.5, mode: 1, fontSize: 25, colorHex: "#ffffff", text: "测试压缩弹幕" }
    ]);

    const rpUnauth = await unauthSvc.handleRequest("reportProgress", { aid: 11, cid: 22, progressSec: 45 });
    expect(rpUnauth.ok).toBe(false);
    expect(rpUnauth.needLogin).toBe(true);

    const authSvc = createMockService(
      async (url, init) => {
        if (url.includes("/x/v2/history/report")) {
          capturedReportBody = String(init?.body || "");
          return makeJsonRes({ code: 0, message: "0" });
        }
        return makeJsonRes({ code: 0 });
      },
      { SESSDATA: "mock-sess", bili_jct: "mock-csrf", DedeUserID: "999" }
    );
    const rpAuth = await authSvc.handleRequest("reportProgress", { aid: 11, cid: 22, progressSec: 45.8 });
    expect(rpAuth.ok).toBe(true);
    expect(capturedReportBody).toContain("aid=11");
    expect(capturedReportBody).toContain("cid=22");
    expect(capturedReportBody).toContain("progress=45");
    expect(capturedReportBody).toContain("csrf=mock-csrf");
  });

  it("videoDetail exposes cid/epId and dynamicFeed/historyFeed return normalized items", async () => {
    const svc = createMockService(
      async (url) => {
        if (url.includes("/x/web-interface/view/detail")) {
          return makeJsonRes({
            code: 0,
            data: {
              View: {
                bvid: "BV1test999",
                aid: 888,
                cid: 77701,
                title: "多分P视频",
                desc: "简介",
                pic: "http://i0.hdslb.com/bfs/archive/test.jpg",
                duration: 300,
                stat: { view: 12000, danmaku: 50, like: 300, coin: 40, favorite: 80, reply: 5, share: 10 },
                owner: { mid: 123, name: "测试UP", face: "//i0.hdslb.com/face.jpg" },
                pages: [
                  { page: 1, cid: 77701, part: "第一P", duration: 150 },
                  { page: 2, cid: 77702, part: "第二P", duration: 150 }
                ]
              },
              Card: { card: { mid: 123, name: "测试UP", fans: 5000 }, follower: 5000 },
              Related: [],
              Tags: []
            }
          });
        }
        if (url.includes("/x/polymer/web-dynamic/v1/feed/all")) {
          return makeJsonRes({
            code: 0,
            data: {
              items: [
                {
                  modules: {
                    module_author: { name: "关注UP", mid: 456 },
                    module_dynamic: {
                      major: {
                        archive: {
                          bvid: "BV1dyn001",
                          aid: 901,
                          title: "动态视频",
                          cover: "http://i0.hdslb.com/dyn.jpg",
                          duration_text: "04:20",
                          stat: { play: "1.2万" }
                        }
                      }
                    }
                  }
                }
              ]
            }
          });
        }
        return makeJsonRes({ code: 0, data: {} });
      },
      { SESSDATA: "s", bili_jct: "j", DedeUserID: "1" }
    );

    const det = await svc.handleRequest("videoDetail", { bvid: "BV1test999", page: 2 });
    expect(det.ok).toBe(true);
    expect((det.video as Record<string, unknown>).cid).toBe(77702);
    expect((det.episodes as Array<Record<string, unknown>>)[1]).toMatchObject({
      cid: 77702,
      page: 2,
      bvid: "BV1test999",
      active: true
    });

    const dyn = await svc.handleRequest("dynamicFeed", { page: 1 });
    expect(dyn.ok).toBe(true);
    expect((dyn.items as Array<Record<string, unknown>>)[0]).toMatchObject({
      bvid: "BV1dyn001",
      author: "关注UP",
      title: "动态视频"
    });
  });
});

describe("Bilibili Manifest, AI Tools & TopShelf (F19)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("manifest exports kind=react and matches all 9 AI tools declared in app.json", async () => {
    const appJson = JSON.parse(fs.readFileSync(path.resolve(currentDir, "../app.json"), "utf8")) as {
      version: string;
      runtime: string;
      ai: { tools: Array<{ name: string }> };
    };
    expect(appJson.runtime).toBe("cora-react");
    expect(manifest.kind).toBe("react");
    expect(manifest.id).toBe("bilibili");
    expect(manifest.version).toBe(appJson.version);

    const appJsonToolNames = appJson.ai.tools.map((t) => t.name);
    const manifestToolNames = (manifest.ai?.tools || []).map((t) => t.name);
    expect(manifestToolNames).toEqual(appJsonToolNames);
    expect(manifestToolNames).toEqual([...BILIBILI_AI_TOOL_NAMES]);

    const launched: unknown[] = [];
    AppAIRegistry.setApps([manifest]);
    AppAIRegistry.setController({
      launch: (appId, params) => launched.push({ appId, params }),
      exit: () => launched.push({ exit: true }),
      toast: () => {}
    });

    const res = await AppAIRegistry.executeAppTool("bilibili", "switch_tab", { tabId: "bangumi" });
    expect(res).toEqual({ ok: true, tabId: "bangumi" });
    expect(launched[0]).toEqual({ appId: "bilibili", params: { route: "browse", params: { tabId: "bangumi" } } });
  });

  it("topShelf provider normalizes popular videos and wraps cover URLs", async () => {
    const { NativeBridge } = await import("@cora/sdk");
    vi.spyOn(NativeBridge, "proxyFetch").mockResolvedValueOnce({
      ok: true,
      status: 200,
      body: JSON.stringify({
        code: 0,
        data: {
          list: [
            {
              bvid: "BV1top111",
              title: "热门封面视频",
              desc: "视频描述",
              pic: "http://i0.hdslb.com/bfs/archive/hero.jpg@640w",
              owner: { name: "大神UP" },
              stat: { view: 250000 },
              rcmd_reason: { content: "全站必看" }
            }
          ]
        }
      })
    });

    const content = await topShelfProvider.load();
    expect(content?.style).toBe("carousel");
    if (content?.style === "carousel") {
      expect(content.items[0]).toMatchObject({
        id: "BV1top111",
        title: "热门封面视频",
        image: resolveCachedImageUrl("https://i0.hdslb.com/bfs/archive/hero.jpg"),
        action: {
          appId: "bilibili",
          route: "play",
          params: { bvid: "BV1top111", url: "https://www.bilibili.com/video/BV1top111" }
        }
      });
    }
  });
});

describe("Danmaku Layout, Progress Throttling & Player Integration (F21)", () => {
  it("computeActiveDanmaku enforces top-50% anti-occlusion in halfScreen mode and disables when off", () => {
    const sample = Array.from({ length: 16 }, (_, i) => ({
      id: `d-${i}`,
      timeSec: 10 + i * 0.1,
      mode: 1,
      fontSize: 25,
      colorHex: "#ffffff",
      text: `弹幕测试 ${i}`
    }));

    expect(
      computeActiveDanmaku({ items: sample, currentTime: 12, enabled: false, halfScreen: false })
    ).toEqual([]);

    const full = computeActiveDanmaku({ items: sample, currentTime: 12, enabled: true, halfScreen: false });
    expect(full.length).toBeGreaterThan(0);
    expect(Math.max(...full.map((d) => d.topPercent))).toBeGreaterThan(50);

    const half = computeActiveDanmaku({ items: sample, currentTime: 12, enabled: true, halfScreen: true });
    expect(half.length).toBeGreaterThan(0);
    for (const dm of half) {
      expect(dm.totalLanes).toBe(5);
      expect(dm.lane).toBeLessThan(5);
      expect(dm.topPercent).toBeLessThan(46);
    }
  });

  it("createProgressReporter throttles rapid ticks and flushes on force=true", async () => {
    const calls: Array<Record<string, unknown>> = [];
    const reporter = createProgressReporter(async (op, params) => {
      calls.push({ op, ...params });
      return { ok: true } as never;
    }, 10000);

    await reporter.report(100, 200, 10, false);
    await reporter.report(100, 200, 11, false);
    await reporter.report(100, 200, 25, false); // within 10s throttle window
    expect(calls).toHaveLength(1);

    await reporter.report(100, 200, 28, true); // forced flush on exit/switch
    expect(calls).toHaveLength(2);
    expect(calls[1]).toMatchObject({ op: "reportProgress", aid: 100, cid: 200, progressSec: 28 });
  });

  it("parseBiliTarget & resolveVideoStreamUrl handle native mpv vs browser proxy", () => {
    expect(parseBiliTarget("https://www.bilibili.com/video/BV1abc123?p=3&t=88")).toEqual({
      bvid: "BV1abc123",
      page: 3,
      t: 88
    });
    expect(parseBiliTarget("https://www.bilibili.com/bangumi/play/ep323085")).toEqual({
      epId: "323085",
      t: undefined
    });

    const g = globalThis as Record<string, unknown>;
    g.__CORA_NATIVE_HOST__ = true;
    expect(resolveVideoStreamUrl("https://upos-sz-mirrorcoso1.bilivideo.com/v.m4s")).toBe(
      "https://upos-sz-mirrorcoso1.bilivideo.com/v.m4s"
    );
    g.__CORA_NATIVE_HOST__ = false;
    expect(resolveVideoStreamUrl("https://upos-sz-mirrorcoso1.bilivideo.com/v.m4s")).toBe(
      resolveProxiedMediaUrl("https://upos-sz-mirrorcoso1.bilivideo.com/v.m4s")
    );
  });

  it("PlayerStage isolates startSeconds from live ticks and bilibili.css preserves transparent underlay + zero danmaku blur", () => {
    const playerSrc = fs.readFileSync(path.resolve(currentDir, "screens/PlayerStage.tsx"), "utf8");
    const cssSrc = fs.readFileSync(path.resolve(currentDir, "bilibili.css"), "utf8");

    expect(playerSrc).toContain("<TVPlayerViewController");
    expect(playerSrc).toContain("startSeconds={playStartSec}");
    expect(playerSrc).not.toContain("startSeconds={danmakuClock}");
    expect(playerSrc).not.toContain("startSeconds={latestTimeRef");

    expect(cssSrc).toContain("html.native-video-playing .bili-root");
    expect(cssSrc).toContain("html.native-video-playing .bili-player-screen");
    expect(cssSrc).not.toMatch(/\.bili-dm-[^{]*\{[^}]*backdrop-filter/);
  });
});

describe("Iteration 2 Regression Fixes", () => {
  it("parseMediaTarget & videoDetail prioritize PGC (epId/seasonId/bangumi URL) over bvid and expose cid/aid on related", async () => {
    expect(serverPkg.parseMediaTarget({ bvid: "BV1wi4y1b7rM", epId: "323085" })).toMatchObject({
      kind: "pgc",
      epId: "323085"
    });
    expect(serverPkg.parseMediaTarget({ bvid: "BV1wi4y1b7rM", seasonId: "33415" })).toMatchObject({
      kind: "pgc",
      seasonId: "33415"
    });
    expect(
      serverPkg.parseMediaTarget({
        bvid: "BV1wi4y1b7rM",
        url: "https://www.bilibili.com/bangumi/play/ep323085"
      })
    ).toMatchObject({
      kind: "pgc",
      epId: "323085"
    });
    expect(serverPkg.parseMediaTarget({ bvid: "BV1xx411c7mD" })).toMatchObject({
      kind: "ugc",
      bvid: "BV1xx411c7mD"
    });

    const requestedUrls: string[] = [];
    const svc = createMockService(async (url) => {
      requestedUrls.push(url);
      if (url.includes("/pgc/view/web/season")) {
        return makeJsonRes({
          code: 0,
          result: {
            season_id: 33415,
            season_title: "测试番剧",
            cover: "https://i0.hdslb.com/pgc.jpg",
            episodes: [
              { id: 323085, aid: 540491915, cid: 184593713, bvid: "BV1wi4y1b7rM", title: "1", long_title: "第一话", duration: 1440000 },
              { id: 323086, aid: 540491916, cid: 184593714, bvid: "BV1wi4y1b7rN", title: "2", long_title: "第二话", duration: 1440000 }
            ]
          }
        });
      }
      if (url.includes("/x/web-interface/view/detail")) {
        return makeJsonRes({
          code: 0,
          data: {
            View: {
              bvid: "BV1relMain",
              aid: 111,
              cid: 222,
              title: "主视频",
              pic: "https://i0.hdslb.com/main.jpg",
              duration: 100,
              stat: {},
              owner: { mid: 1, name: "UP" }
            },
            Related: [
              {
                bvid: "BV1relSub",
                aid: 333,
                cid: 444,
                title: "相关视频",
                pic: "https://i0.hdslb.com/rel.jpg",
                duration: 60,
                owner: { mid: 2, name: "UP2" },
                stat: { view: 100 }
              }
            ],
            Tags: []
          }
        });
      }
      return makeJsonRes({ code: 0, data: {} });
    });

    const pgcDet = await svc.handleRequest("videoDetail", {
      bvid: "BV1wi4y1b7rM",
      epId: "323085",
      seasonId: "33415"
    });
    expect(pgcDet.ok).toBe(true);
    expect(pgcDet.kind).toBe("pgc");
    expect((pgcDet.episodes as Array<Record<string, unknown>>)).toHaveLength(2);
    expect(requestedUrls.some((u) => u.includes("/pgc/view/web/season"))).toBe(true);
    expect(requestedUrls.some((u) => u.includes("/x/web-interface/view/detail"))).toBe(false);

    const ugcDet = await svc.handleRequest("videoDetail", { bvid: "BV1relMain" });
    expect(ugcDet.ok).toBe(true);
    expect((ugcDet.related as Array<Record<string, unknown>>)[0]).toMatchObject({
      bvid: "BV1relSub",
      aid: 333,
      cid: 444
    });
  });

  it("parseDanmakuXml guards malformed color, mode, and fontSize values", () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?><i>
      <d p="10.5,badmode,badsize,notacolor,1,0,u,badcolor">Color check</d>
      <d p="12.0,,,,1,0,u,emptyattrs">Empty attrs</d>
      <d p="15.0,1,25,0,1,0,u,validblack">Explicit black</d>
    </i>`;
    const parsed = serverPkg.parseDanmakuXml(xml);
    expect(parsed).toEqual([
      { id: "badcolor", timeSec: 10.5, mode: 1, fontSize: 25, colorHex: "#ffffff", text: "Color check" },
      { id: "emptyattrs", timeSec: 12, mode: 1, fontSize: 25, colorHex: "#ffffff", text: "Empty attrs" },
      { id: "validblack", timeSec: 15, mode: 1, fontSize: 25, colorHex: "#000000", text: "Explicit black" }
    ]);
  });

  it("resolveDetailKey preserves PGC season/episode keys even when ep.bvid is present", () => {
    expect(resolveDetailKey({ seasonId: "33415", epId: "323085", bvid: "BV1wi4y1b7rM" })).toBe("ss33415");
    expect(resolveDetailKey({ epId: "323085", bvid: "BV1wi4y1b7rM" })).toBe("ep323085");
    expect(
      resolveDetailKey({
        detailKey: "ss33415",
        bvid: "BV1wi4y1b7rM",
        url: "https://www.bilibili.com/video/BV1wi4y1b7rM"
      })
    ).toBe("ss33415");
    expect(
      resolveDetailKey({
        bvid: "BV1wi4y1b7rM",
        url: "https://www.bilibili.com/bangumi/play/ep323085"
      })
    ).toBe("ep323085");
    expect(resolveDetailKey({ bvid: "BV1abc123" })).toBe("BV1abc123");
    expect(parseBiliTarget("https://www.bilibili.com/bangumi/play/ep323085")).toEqual({
      epId: "323085",
      t: undefined
    });
  });

  it("PlayerStage streamKey is strictly derived from immutable target props (immune to async 0 -> cid hydration)", () => {
    const initialTarget = { bvid: "BV1hero", page: 1 };
    const keyBeforeDetail = buildPlayerStreamKey(initialTarget);
    expect(keyBeforeDetail).toBe("BV1hero:::1:0:");
    // Simulates detail arriving later with cid/aid/epId — target props are unchanged so key stays identical
    expect(buildPlayerStreamKey({ ...initialTarget })).toBe(keyBeforeDetail);
    // Switching episode or page produces a new streamKey
    expect(buildPlayerStreamKey({ bvid: "BV1hero", page: 2 })).not.toBe(keyBeforeDetail);
    expect(buildPlayerStreamKey({ epId: "323085", seasonId: "33415" })).toBe(":323085:33415:1:0:");

    const playerSrc = fs.readFileSync(path.resolve(currentDir, "screens/PlayerStage.tsx"), "utf8");
    expect(playerSrc).toContain("const streamKey = buildPlayerStreamKey(target);");
    expect(playerSrc).toContain("[streamKey]");
    expect(playerSrc).not.toMatch(/const mediaKey = `\$\{activeBvid\}/);
    expect(playerSrc).toContain("mountedTitleRef");
    expect(playerSrc).toContain("resolvedIdsRef");
  });

  it("DanmakuOverlay & sdk-shim align NativePlayerTick (isActive === false guard & isPlaying fallback)", () => {
    expect(
      resolveNativePlayerTickState({ isActive: false, isPlaying: false, currentTime: 99, playbackRate: 1 }, 12)
    ).toBeNull();
    expect(
      resolveNativePlayerTickState({ isActive: true, isPlaying: false, currentTime: 18, playbackRate: 1 }, 0)
    ).toEqual({ mediaTime: 18, paused: true, rate: 1 });
    expect(
      resolveNativePlayerTickState({ isActive: true, isPlaying: true, paused: true, currentTime: 22, playbackRate: 2 }, 0)
    ).toEqual({ mediaTime: 22, paused: true, rate: 2 });
    expect(
      resolveNativePlayerTickState({ isActive: true, isPlaying: true, currentTime: 25, playbackRate: 2 }, 0)
    ).toEqual({ mediaTime: 25, paused: false, rate: 2 });

    const shimSrc = fs.readFileSync(path.resolve(currentDir, "sdk-shim.ts"), "utf8");
    expect(shimSrc).toContain("isActive?: boolean;");
    expect(shimSrc).toContain("isPlaying?: boolean;");
    expect(shimSrc).toContain("isBuffering?: boolean;");
  });

  it("App.tsx handles launch.route === 'ai' / command, browse stack reset, and inactive repeat-launch reset", () => {
    expect(
      extractAiLaunchCommand({
        route: "ai",
        command: { tool: "open_video", args: { index: 0 } }
      })
    ).toEqual({ tool: "open_video", args: { index: 0 } });
    expect(extractAiLaunchCommand({ route: "ai", command: { tool: "open_up_space" } })).toEqual({
      tool: "open_up_space",
      args: {}
    });
    expect(extractAiLaunchCommand({ route: "browse", params: { tabId: "home" } })).toBeNull();

    const appSrc = fs.readFileSync(path.resolve(currentDir, "App.tsx"), "utf8");
    expect(appSrc).toContain("extractAiLaunchCommand(launch)");
    expect(appSrc).toContain("pendingOpenVideoRef");
    expect(appSrc).toContain('if (launch.route === "browse")');
    expect(appSrc).toContain('nav.reset({ key: "browse", kind: "browse" })');
    expect(appSrc).toContain("if (!isAppActive)");
    expect(appSrc).toContain("handledLaunchRef.current = null;");
  });

  it("bangumiFeed({ type }) deduplicates duplicate season_id entries across items, heroItems, and shelves", async () => {
    const svc = createMockService(async (url) => {
      if (url.includes("/pgc/web/rank/list")) {
        return makeJsonRes({
          code: 0,
          result: {
            list: [
              { season_id: 101, title: "番剧A", cover: "https://i0.hdslb.com/a.jpg", new_ep: { id: 1001, index_show: "全12话" } },
              { season_id: 101, title: "番剧A重复", cover: "https://i0.hdslb.com/a2.jpg", new_ep: { id: 1001, index_show: "全12话" } },
              { season_id: 102, title: "番剧B", cover: "https://i0.hdslb.com/b.jpg", new_ep: { id: 1002, index_show: "全24话" } }
            ]
          }
        });
      }
      return makeJsonRes({ code: 0 });
    });

    const res = await svc.handleRequest("bangumiFeed", { type: 1 });
    expect(res.ok).toBe(true);
    const items = res.items as Array<{ id: string }>;
    const heroItems = res.heroItems as Array<{ id: string }>;
    const shelves = res.shelves as Array<{ items: Array<{ id: string }> }>;
    expect(items.map((x) => x.id)).toEqual(["101", "102"]);
    expect(heroItems.map((x) => x.id)).toEqual(["101", "102"]);
    expect(shelves[0].items.map((x) => x.id)).toEqual(["101", "102"]);
  });

  it("bangumiFeed({}) default branch deduplicates anime, guochuang, and docs across heroItems, shelves, and items", async () => {
    const svc = createMockService(async (url) => {
      if (url.includes("season_type=1")) {
        return makeJsonRes({
          code: 0,
          result: {
            list: [
              { season_id: 101, title: "番剧A", cover: "https://i0.hdslb.com/a.jpg", new_ep: { id: 1001, index_show: "全12话" } },
              { season_id: 101, title: "番剧A重复", cover: "https://i0.hdslb.com/a2.jpg", new_ep: { id: 1001, index_show: "全12话" } },
              { season_id: 102, title: "番剧B", cover: "https://i0.hdslb.com/b.jpg", new_ep: { id: 1002, index_show: "全24话" } }
            ]
          }
        });
      }
      if (url.includes("season_type=4")) {
        return makeJsonRes({
          code: 0,
          result: {
            list: [
              { season_id: 101, title: "跨榜重复番剧A", cover: "https://i0.hdslb.com/a3.jpg", new_ep: { id: 1001, index_show: "全12话" } },
              { season_id: 201, title: "国创C", cover: "https://i0.hdslb.com/c.jpg", new_ep: { id: 2001, index_show: "全16话" } },
              { season_id: 201, title: "国创C重复", cover: "https://i0.hdslb.com/c2.jpg", new_ep: { id: 2001, index_show: "全16话" } }
            ]
          }
        });
      }
      if (url.includes("season_type=3")) {
        return makeJsonRes({
          code: 0,
          result: {
            list: [
              { season_id: 301, title: "纪录片D", cover: "https://i0.hdslb.com/d.jpg", new_ep: { id: 3001, index_show: "全6集" } }
            ]
          }
        });
      }
      return makeJsonRes({ code: 0 });
    });

    const res = await svc.handleRequest("bangumiFeed", {});
    expect(res.ok).toBe(true);
    const heroItems = res.heroItems as Array<{ id: string }>;
    const shelves = res.shelves as Array<{ id: string; items: Array<{ id: string }> }>;
    const items = res.items as Array<{ id: string }>;

    expect(heroItems.map((x) => x.id)).toEqual(["101", "102"]);
    expect(shelves.find((s) => s.id === "anime")?.items.map((x) => x.id)).toEqual(["101", "102"]);
    expect(shelves.find((s) => s.id === "gc")?.items.map((x) => x.id)).toEqual(["201"]);
    expect(shelves.find((s) => s.id === "doc")?.items.map((x) => x.id)).toEqual(["301"]);
    expect(items.map((x) => x.id)).toEqual(["101", "102", "201", "301"]);
  });

  it("playUrl strictly rejects malformed cid/epId/seasonId/bvid and null params before ensureBuvids, while stripping ep/ss prefixes", async () => {
    let fetchCalls = 0;
    const requestedUrls: string[] = [];
    const svc = createMockService(
      async (url) => {
        fetchCalls++;
        requestedUrls.push(url);
        if (url.includes("/pgc/view/web/season")) {
          expect(url).toContain("ep_id=12345");
          expect(url).not.toContain("ep_id=ep12345");
          return makeJsonRes({
            code: 0,
            result: {
              episodes: [{ id: 12345, aid: 111, cid: 444, bvid: "BV1PgcValid" }]
            }
          });
        }
        if (url.includes("/pgc/player/web/v2/playurl")) {
          expect(url).toContain("ep_id=12345");
          return makeJsonRes({
            code: 0,
            result: {
              video_info: {
                quality: 80,
                timelength: 60000,
                support_formats: [{ quality: 80, new_description: "1080P" }],
                dash: {
                  duration: 60,
                  video: [{ id: 80, codecid: 7, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/v.m4s" }],
                  audio: [{ id: 30280, bandwidth: 192000, baseUrl: "https://upos-sz-mirrorcoso1.bilivideo.com/a.m4s" }]
                }
              }
            }
          });
        }
        return makeJsonRes({ code: 0 });
      },
      { buvid3: "", buvid4: "" }
    );

    const invalidInputs: Array<unknown> = [
      null,
      { cid: -5 },
      { bvid: "BV1Test", cid: -5 },
      { cid: true },
      { cid: 12.5 },
      { cid: Infinity },
      { epId: "ep" },
      { epId: "abc" },
      { seasonId: "ss" },
      { bvid: "invalid-id" }
    ];

    for (const input of invalidInputs) {
      const res = await svc.handleRequest("playUrl", input as Record<string, unknown>);
      expect(res.ok).toBe(false);
      expect(typeof res.error).toBe("string");
      expect(fetchCalls).toBe(0);
    }

    const pgcRes = await svc.handleRequest("playUrl", { epId: "ep12345" });
    expect(pgcRes.ok).toBe(true);
    expect(pgcRes.epId).toBe("12345");
    expect(requestedUrls.some((u) => u.includes("ep_id=12345"))).toBe(true);
    expect(requestedUrls.some((u) => u.includes("ep_id=ep12345"))).toBe(false);
  });
});
