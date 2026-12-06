import type { ReactAppManifest } from "@cora/sdk";
import bg from "../assets/bg.svg";
import front from "../assets/front.svg";
import { biliStore } from "./services/biliRpc";

export const BILIBILI_AI_TOOL_NAMES = [
  "get_feed",
  "open_up_space",
  "follow_up",
  "switch_tab",
  "search_videos",
  "open_video",
  "open_login_qr",
  "go_back",
  "player_control"
] as const;

export const manifest: ReactAppManifest = {
  id: "bilibili",
  tier: "external",
  category: "流媒体",
  version: "2.0.1",
  author: "xpfyg",
  kind: "react",
  name: "哔哩哔哩 TV",
  description: "Apple TV+ 大屏重绘 · 弹幕与选集联动。",
  tint: "#FB7299",
  icon: {
    layers: [
      { src: bg, depth: 0 },
      { src: front, depth: 1 }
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
  topShelf: () => import("./topShelf").then((m) => m.provider),
  entry: () => import("./App"),
  ai: {
    summary:
      "哔哩哔哩 TV 原生大屏客户端：支持推荐/热门/番剧/动态/历史频道浏览、搜索、影视级详情页（一键三连/点赞/投币/收藏/评论/楼中楼/相关推荐）、UP 主空间、扫码登录以及系统播放器 DASH 4K/HDR/杜比硬解与实时弹幕控制。",
    getState: () => {
      const store = biliStore.get();
      return {
        route: "unmounted",
        danmakuEnabled: store.danmakuEnabled,
        danmakuHalfScreen: store.danmakuHalfScreen,
        preferredQn: store.preferredQn,
        recentHistoryCount: Array.isArray(store.watchHistory) ? store.watchHistory.length : 0
      };
    },
    tools: [
      {
        name: "get_feed",
        description: "读取当前 B 站界面路由（browse/detail/up_space/play）、登录状态、视频详情、评论或正在播放的选集信息",
        parameters: {},
        handler(_args, ctx) {
          ctx.launch({ route: "browse" });
          return { ok: true, launched: "browse" };
        }
      },
      {
        name: "open_up_space",
        description: "在视频详情页中进入当前 UP 主个人主页查看其投稿作品与粉丝数据",
        parameters: {},
        handler(_args, ctx) {
          ctx.launch({ route: "ai", command: { tool: "open_up_space" } });
          return { ok: true, dispatched: "open_up_space" };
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
        handler(args, ctx) {
          ctx.launch({ route: "ai", command: { tool: "follow_up", args } });
          return { ok: true, dispatched: "follow_up" };
        }
      },
      {
        name: "switch_tab",
        description: "切换 B 站顶部频道标签",
        parameters: {
          tabId: {
            type: "string",
            description: "目标标签：home(精选) | popular(热门) | bangumi(番剧) | dynamic(动态) | history(历史)",
            required: true,
            enum: ["home", "popular", "bangumi", "dynamic", "history"]
          }
        },
        handler(args, ctx) {
          const tabId = String(args.tabId || "home");
          ctx.launch({ route: "browse", params: { tabId } });
          return { ok: true, tabId };
        }
      },
      {
        name: "search_videos",
        description: "在 B 站搜索指定关键词的视频或 UP 主并返回搜索结果列表",
        parameters: {
          keyword: {
            type: "string",
            description: "搜索关键词",
            required: true
          }
        },
        handler(args, ctx) {
          const keyword = String(args.keyword || "").trim();
          ctx.launch({ route: "search", params: { keyword } });
          return { ok: true, keyword };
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
        handler(args, ctx) {
          if (args.id) {
            ctx.launch({ route: "play", params: { id: String(args.id) } });
            return { ok: true, id: String(args.id) };
          }
          ctx.launch({ route: "ai", command: { tool: "open_video", args } });
          return { ok: true, dispatched: "open_video" };
        }
      },
      {
        name: "open_login_qr",
        description: "直接在应用内打开 B 站扫码登录弹窗二维码",
        parameters: {},
        handler(_args, ctx) {
          ctx.launch({ route: "login" });
          return { ok: true, launched: "login" };
        }
      },
      {
        name: "go_back",
        description: "执行一次应用内返回（关闭弹窗/退出播放返回首页/回到桌面）",
        parameters: {},
        handler(_args, ctx) {
          ctx.exit();
          return { ok: true };
        }
      },
      {
        name: "player_control",
        description: "控制 B 站播放器（弹幕、半屏弹幕、清晰度、点赞、一键三连、打开选集抽屉）",
        parameters: {
          action: {
            type: "string",
            description: "操作名称",
            required: true,
            enum: ["toggle_danmaku", "half_danmaku", "set_quality", "like", "triple_like", "open_drawer"]
          },
          value: {
            type: "string",
            description: "当 action 为 set_quality 时的画质名称（如 1080P、4K）"
          }
        },
        handler(args, ctx) {
          ctx.launch({ route: "ai", command: { tool: "player_control", args } });
          return { ok: true, dispatched: "player_control" };
        }
      }
    ]
  }
};
