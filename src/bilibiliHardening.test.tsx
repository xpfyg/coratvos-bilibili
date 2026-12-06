import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sdkCaptured = {
  playerProps: null as Record<string, unknown> | null,
  onTabChange: null as ((id: string) => void) | null,
  textFieldProps: null as { value?: string; onChange?: (v: string) => void; onSubmit?: (v: string) => void } | null,
  sheetOnClose: null as (() => void) | null
};

vi.mock("@cora/sdk", async () => {
  const ReactMod = await import("react");
  const actual = await vi.importActual<typeof import("./sdk-shim")>("./sdk-shim");

  return {
    ...actual,
    TVNavigationStack: ({
      stack,
      renderScreen
    }: {
      stack: Array<{ key: string }>;
      renderScreen: (route: unknown, idx: number, meta: { isTop: boolean; pop: () => void }) => React.ReactNode;
    }) => {
      const top = stack[stack.length - 1];
      return ReactMod.createElement("div", { className: "mock-nav-stack" }, renderScreen(top, stack.length - 1, { isTop: true, pop: () => {} }));
    },
    TVScrollView: ReactMod.forwardRef<HTMLDivElement, { children?: React.ReactNode; className?: string; onScroll?: React.UIEventHandler<HTMLDivElement> }>(
      ({ children, className, onScroll }, ref) =>
        ReactMod.createElement("div", { ref, className, onScroll }, children)
    ),
    FocusGroup: ({ children, className }: { children?: React.ReactNode; className?: string }) =>
      ReactMod.createElement("div", { className }, children),
    TVButton: ({ children, aiLabel, onSelect }: { children?: React.ReactNode; aiLabel?: string; onSelect?: () => void }) =>
      ReactMod.createElement(
        "button",
        { type: "button", "data-ai-label": aiLabel || "", onClick: () => onSelect?.() },
        children
      ),
    TVCard: ({
      children,
      className,
      aiLabel,
      onSelect
    }: {
      children?: React.ReactNode;
      className?: string;
      aiLabel?: string;
      onSelect?: () => void;
    }) =>
      ReactMod.createElement(
        "button",
        { type: "button", className: className || "mock-card", "data-ai-label": aiLabel || "", onClick: () => onSelect?.() },
        children
      ),
    TVTextField: (props: { value?: string; onChange?: (v: string) => void; onSubmit?: (v: string) => void }) => {
      sdkCaptured.textFieldProps = props;
      return ReactMod.createElement("input", {
        type: "text",
        value: props.value || "",
        onChange: () => {}
      });
    },
    Sheet: ({
      open,
      onClose,
      title,
      children
    }: {
      open: boolean;
      onClose: () => void;
      title?: React.ReactNode;
      children?: React.ReactNode;
    }) => {
      sdkCaptured.sheetOnClose = onClose;
      if (!open) return null;
      return ReactMod.createElement(
        "div",
        { className: "mock-sheet" },
        ReactMod.createElement("div", { className: "mock-sheet-title" }, title),
        ReactMod.createElement(
          "button",
          { type: "button", className: "mock-sheet-close", onClick: () => onClose() },
          "关闭"
        ),
        children
      );
    },
    TVTabs: ({
      items,
      value,
      onChange
    }: {
      items: ReadonlyArray<{ id: string; label: string }>;
      value: string;
      onChange: (id: string) => void;
    }) => {
      sdkCaptured.onTabChange = onChange;
      return ReactMod.createElement(
        "div",
        { className: "mock-tabs", "data-active": value },
        items.map((it) =>
          ReactMod.createElement(
            "button",
            {
              key: it.id,
              type: "button",
              "data-tab-id": it.id,
              onClick: () => onChange(it.id)
            },
            it.label
          )
        )
      );
    },
    Shelf: ({ title, children }: { title?: string; children?: React.ReactNode }) =>
      ReactMod.createElement("section", { className: "mock-shelf" }, ReactMod.createElement("h3", null, title), children),
    Poster: ({ title }: { title: string }) => ReactMod.createElement("div", { className: "mock-poster" }, title),
    PosterGrid: ({ children }: { children?: React.ReactNode }) =>
      ReactMod.createElement("div", { className: "mock-grid" }, children),
    TVPlayerViewController: (props: Record<string, unknown>) => {
      sdkCaptured.playerProps = props;
      const eps = Array.isArray(props.episodes) ? (props.episodes as Array<{ id: string; title: string }>) : [];
      const nextEp = props.nextEpisode as { title?: string } | undefined;
      return ReactMod.createElement(
        "div",
        { className: "mock-player-controller" },
        ReactMod.createElement("div", { className: "mock-player-title" }, String(props.title || "")),
        eps.length > 0 &&
          ReactMod.createElement(
            "div",
            { className: "mock-player-episodes" },
            ReactMod.createElement("span", null, "选集"),
            eps.map((ep) => ReactMod.createElement("span", { key: ep.id }, ep.title))
          ),
        nextEp?.title && ReactMod.createElement("div", { className: "mock-player-next" }, nextEp.title)
      );
    }
  };
});

class FakeNode {
  parentNode: FakeNode | null = null;
  childNodes: FakeNode[] = [];
  ownerDocument: unknown = null;
  appendChild(child: FakeNode) {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    this.childNodes.push(child);
    return child;
  }
  insertBefore(child: FakeNode, ref: FakeNode | null) {
    if (!ref) return this.appendChild(child);
    if (child.parentNode) child.parentNode.removeChild(child);
    const idx = this.childNodes.indexOf(ref);
    if (idx < 0) return this.appendChild(child);
    child.parentNode = this;
    this.childNodes.splice(idx, 0, child);
    return child;
  }
  removeChild(child: FakeNode) {
    const idx = this.childNodes.indexOf(child);
    if (idx >= 0) {
      this.childNodes.splice(idx, 1);
      child.parentNode = null;
    }
    return child;
  }
  get textContent(): string {
    return this.childNodes.map((c) => c.textContent).join("");
  }
  set textContent(v: string) {
    this.childNodes = v ? [new FakeText(v)] : [];
  }
}

class FakeFragment extends FakeNode {}

class FakeText extends FakeNode {
  nodeType = 3;
  nodeValue: string;
  constructor(text: string) {
    super();
    this.nodeValue = text;
  }
  override get textContent(): string {
    return this.nodeValue;
  }
  override set textContent(v: string) {
    this.nodeValue = v;
  }
}

class FakeComment extends FakeNode {
  nodeType = 8;
  nodeValue: string;
  constructor(v: string) {
    super();
    this.nodeValue = v;
  }
  override get textContent(): string {
    return "";
  }
}

class FakeElement extends FakeNode {
  nodeType = 1;
  tagName: string;
  namespaceURI = "http://www.w3.org/1999/xhtml";
  attributes = new Map<string, string>();
  style: Record<string, string> = {};
  listeners = new Map<string, Set<(ev: unknown) => void>>();
  constructor(tag: string) {
    super();
    this.tagName = tag.toUpperCase();
  }
  override appendChild(child: FakeNode) {
    if (child instanceof FakeFragment) {
      for (const c of [...child.childNodes]) this.appendChild(c);
      child.childNodes = [];
      return child;
    }
    return super.appendChild(child);
  }
  override insertBefore(child: FakeNode, ref: FakeNode | null) {
    if (!ref) return this.appendChild(child);
    if (child instanceof FakeFragment) {
      for (const c of [...child.childNodes]) this.insertBefore(c, ref);
      child.childNodes = [];
      return child;
    }
    return super.insertBefore(child, ref);
  }
  setAttribute(name: string, val: string) {
    this.attributes.set(name, String(val));
  }
  getAttribute(name: string) {
    return this.attributes.get(name) ?? null;
  }
  removeAttribute(name: string) {
    this.attributes.delete(name);
  }
  addEventListener(type: string, fn: (ev: unknown) => void) {
    let set = this.listeners.get(type);
    if (!set) {
      set = new Set();
      this.listeners.set(type, set);
    }
    set.add(fn);
  }
  removeEventListener(type: string, fn: (ev: unknown) => void) {
    this.listeners.get(type)?.delete(fn);
  }
  dispatchEvent(ev: Record<string, unknown>) {
    if (!ev.target) ev.target = this;
    ev.stopPropagation = () => {};
    ev.preventDefault = () => {};
    let cur: FakeNode | null = this;
    while (cur) {
      if (cur instanceof FakeElement) {
        ev.currentTarget = cur;
        for (const fn of cur.listeners.get(String(ev.type)) || []) fn(ev);
      }
      cur = cur.parentNode;
    }
    return true;
  }
  querySelectorAll(sel: string): FakeElement[] {
    const out: FakeElement[] = [];
    const walk = (node: FakeNode) => {
      for (const ch of node.childNodes) {
        if (ch instanceof FakeElement) {
          if (sel.startsWith(".") && String(ch.getAttribute("class") || "").split(/\s+/).includes(sel.slice(1))) {
            out.push(ch);
          } else if (ch.tagName.toLowerCase() === sel.toLowerCase()) {
            out.push(ch);
          }
          walk(ch);
        }
      }
    };
    walk(this);
    return out;
  }
}

class FakeHTMLIFrameElement extends FakeElement {}

function setupDom() {
  const documentElement = new FakeElement("html");
  const head = new FakeElement("head");
  const body = new FakeElement("body");
  const container = new FakeElement("div");
  body.appendChild(container);
  const doc: Record<string, unknown> = {
    nodeType: 9,
    documentElement,
    head,
    body,
    activeElement: body,
    createElement: (tag: string) => {
      const el = new FakeElement(tag);
      el.ownerDocument = doc;
      return el;
    },
    createElementNS: (_ns: string, tag: string) => {
      const el = new FakeElement(tag);
      el.ownerDocument = doc;
      return el;
    },
    createTextNode: (t: string) => {
      const tn = new FakeText(t);
      tn.ownerDocument = doc;
      return tn;
    },
    createComment: (t: string) => {
      const cm = new FakeComment(t);
      cm.ownerDocument = doc;
      return cm;
    },
    createDocumentFragment: () => {
      const fr = new FakeFragment();
      fr.ownerDocument = doc;
      return fr;
    },
    addEventListener: () => {},
    removeEventListener: () => {}
  };
  documentElement.ownerDocument = doc;
  head.ownerDocument = doc;
  body.ownerDocument = doc;
  container.ownerDocument = doc;
  const win = {
    document: doc,
    HTMLIFrameElement: FakeHTMLIFrameElement,
    navigator: { userAgent: "vitest" },
    setTimeout: globalThis.setTimeout.bind(globalThis),
    clearTimeout: globalThis.clearTimeout.bind(globalThis),
    setInterval: globalThis.setInterval.bind(globalThis),
    clearInterval: globalThis.clearInterval.bind(globalThis),
    addEventListener: () => {},
    removeEventListener: () => {}
  };
  Object.assign(globalThis, {
    window: win,
    document: doc,
    Element: FakeElement,
    HTMLElement: FakeElement,
    HTMLIFrameElement: FakeHTMLIFrameElement,
    Node: FakeNode
  });
  return { container };
}

function deferred<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe("Tier 5 Adversarial Hardening: Bilibili App & PlayerStage (Findings 2, 3, 4, 5)", () => {
  let root: Root | null = null;
  const origFetch = globalThis.fetch;

  beforeEach(() => {
    (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
    sdkCaptured.playerProps = null;
    sdkCaptured.onTabChange = null;
  });

  afterEach(async () => {
    if (root) {
      await act(async () => {
        root!.unmount();
      });
      root = null;
    }
    globalThis.fetch = origFetch;
    vi.restoreAllMocks();
  });

  it("Finding 2: home <-> bangumi async tab race clears stale shelves while loading and discards stale home response", async () => {
    const { container } = setupDom();
    const { BilibiliApp } = await import("./App");

    const home1 = deferred<Record<string, unknown>>();
    const bangumi1 = deferred<Record<string, unknown>>();
    const home2 = deferred<Record<string, unknown>>();
    let homeCall = 0;

    globalThis.fetch = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const payload = JSON.parse(String(init?.body || "{}")) as { operation?: string };
      let data: unknown = { ok: true };
      if (payload.operation === "userProfile") {
        data = { ok: true, loggedIn: false };
      } else if (payload.operation === "homeFeed") {
        homeCall++;
        data = homeCall === 1 ? await home1.promise : await home2.promise;
      } else if (payload.operation === "bangumiFeed") {
        data = await bangumi1.promise;
      }
      return new Response(JSON.stringify(data), { status: 200, headers: { "Content-Type": "application/json" } });
    }) as typeof fetch;

    root = createRoot(container as unknown as HTMLElement);
    await act(async () => {
      root!.render(React.createElement(BilibiliApp, { launch: {} }));
      await new Promise((r) => setTimeout(r, 10));
    });

    // Resolve home1 so home shelves are populated
    await act(async () => {
      home1.resolve({
        ok: true,
        heroItems: [],
        shelves: [{ id: "h1", title: "STALE_HOME_SHELF", items: [{ id: "v1", url: "https://www.bilibili.com/video/BV1x", title: "HomeVid", cover: "", backdrop: "" }] }]
      });
      await new Promise((r) => setTimeout(r, 15));
    });
    expect(container.textContent).toContain("STALE_HOME_SHELF");

    // Switch to bangumi while bangumi1 is still pending -> stale home shelf must vanish immediately
    await act(async () => {
      sdkCaptured.onTabChange?.("bangumi");
      await new Promise((r) => setTimeout(r, 10));
    });
    expect(container.textContent).not.toContain("STALE_HOME_SHELF");
    expect(container.textContent).toContain("正在加载");

    // Switch home -> bangumi rapidly and resolve bangumi1 first, then late home2
    await act(async () => {
      sdkCaptured.onTabChange?.("home");
      await new Promise((r) => setTimeout(r, 5));
      sdkCaptured.onTabChange?.("bangumi");
      await new Promise((r) => setTimeout(r, 5));
    });

    await act(async () => {
      bangumi1.resolve({
        ok: true,
        heroItems: [],
        shelves: [{ id: "b1", title: "CORRECT_BANGUMI_SHELF", items: [{ id: "ep1", url: "https://www.bilibili.com/bangumi/play/ep1", title: "Anime1", cover: "", backdrop: "" }] }]
      });
      await new Promise((r) => setTimeout(r, 15));
    });
    expect(container.textContent).toContain("CORRECT_BANGUMI_SHELF");

    await act(async () => {
      home2.resolve({
        ok: true,
        heroItems: [],
        shelves: [{ id: "h2", title: "HIJACKED_BY_LATE_HOME", items: [{ id: "v2", url: "https://www.bilibili.com/video/BV2x", title: "LateVid", cover: "", backdrop: "" }] }]
      });
      await new Promise((r) => setTimeout(r, 15));
    });
    expect(container.textContent).toContain("CORRECT_BANGUMI_SHELF");
    expect(container.textContent).not.toContain("HIJACKED_BY_LATE_HOME");
  });

  it("Finding 3, 4, 5: PlayerStage handles video.parts fallback, safe cross-episode progress flush, and deferred title hydration", async () => {
    const { container } = setupDom();
    const { PlayerStage } = await import("./screens/PlayerStage");

    const reportCalls: Array<Record<string, unknown>> = [];
    globalThis.fetch = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const payload = JSON.parse(String(init?.body || "{}")) as { operation?: string; params?: Record<string, unknown> };
      if (payload.operation === "playUrl") {
        const cid = Number(payload.params?.cid || 222);
        return new Response(
          JSON.stringify({
            ok: true,
            mode: "mp4",
            videoUrl: `https://upos.bilivideo.com/${cid}.mp4`,
            cid,
            aid: 111,
            bvid: String(payload.params?.bvid || "BV1MULTI"),
            qualities: [{ qn: 80, label: "1080P" }],
            currentQn: 80,
            duration: 300
          }),
          { status: 200 }
        );
      }
      if (payload.operation === "danmaku") {
        return new Response(JSON.stringify({ ok: true, items: [] }), { status: 200 });
      }
      if (payload.operation === "reportProgress") {
        reportCalls.push(payload.params || {});
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }) as typeof fetch;

    root = createRoot(container as unknown as HTMLElement);

    // Finding 5: playUrl resolves BEFORE videoDetail when target has only bvid (no target.title)
    await act(async () => {
      root!.render(
        React.createElement(PlayerStage, {
          detail: null,
          target: { bvid: "BV1NOINIT", cid: 222, aid: 111, page: 1 },
          onBack: () => {},
          onSwitchEpisodeOrVideo: () => {},
          onOpenUpSpace: () => {},
          onRequireLogin: () => {},
          onPatchDetail: () => {}
        })
      );
      await new Promise((r) => setTimeout(r, 25));
    });
    expect(sdkCaptured.playerProps?.title).toBe("BV1NOINIT");

    // Now videoDetail arrives with video.title AND video.parts (Finding 3 & Finding 5)
    const multiPartDetail = {
      ok: true,
      kind: "ugc" as const,
      video: {
        bvid: "BV1NOINIT",
        aid: 111,
        cid: 222,
        url: "https://www.bilibili.com/video/BV1NOINIT",
        title: "真正的视频标题",
        desc: "简介",
        cover: "",
        backdrop: "",
        pubdate: 0,
        duration: "10:00",
        tname: "科技",
        tags: [],
        parts: [
          { cid: 222, page: 1, title: "第1讲 导论", duration: "05:00" },
          { cid: 333, page: 2, title: "第2讲 进阶", duration: "05:00" }
        ],
        stat: { view: 1, danmaku: 1, reply: 1, favorite: 1, coin: 1, share: 1, like: 1 }
      }
    };

    await act(async () => {
      root!.render(
        React.createElement(PlayerStage, {
          detail: multiPartDetail,
          target: { bvid: "BV1NOINIT", cid: 222, aid: 111, page: 1 },
          onBack: () => {},
          onSwitchEpisodeOrVideo: () => {},
          onOpenUpSpace: () => {},
          onRequireLogin: () => {},
          onPatchDetail: () => {}
        })
      );
      await new Promise((r) => setTimeout(r, 20));
    });

    expect(String(sdkCaptured.playerProps?.title)).toContain("真正的视频标题");
    expect(String(sdkCaptured.playerProps?.title)).not.toContain("BV1NOINIT");
    const eps = sdkCaptured.playerProps?.episodes as Array<{ title: string }>;
    expect(eps?.map((e) => e.title)).toEqual(["第1讲 导论", "第2讲 进阶"]);
    expect((sdkCaptured.playerProps?.nextEpisode as { title: string })?.title).toBe("第2讲 进阶");

    // Finding 4: simulate playing EP1 (cid: 222) to 42s, then switch target prop to EP2 (cid: 333)
    reportCalls.length = 0;
    const onTimeUpdate = sdkCaptured.playerProps?.onTimeUpdate as (t: number, d: number) => void;
    await act(async () => {
      onTimeUpdate(42, 300);
      await new Promise((r) => setTimeout(r, 10));
    });

    await act(async () => {
      root!.render(
        React.createElement(PlayerStage, {
          detail: multiPartDetail,
          target: { bvid: "BV1NOINIT", cid: 333, aid: 111, page: 2 },
          onBack: () => {},
          onSwitchEpisodeOrVideo: () => {},
          onOpenUpSpace: () => {},
          onRequireLogin: () => {},
          onPatchDetail: () => {}
        })
      );
      await new Promise((r) => setTimeout(r, 25));
    });

    expect(reportCalls.some((c) => c.cid === 222 && c.progressSec === 42)).toBe(true);
    expect(reportCalls.some((c) => c.cid === 333 && c.progressSec === 42)).toBe(false);
  });

  it("Tier 5 Finding 2 (Iter2): SearchSheet does not hijack manual searches back to initialKeyword and App clears searchKeyword on close/manual open", async () => {
    const { container } = setupDom();
    const { SearchSheet } = await import("./screens/SearchSheet");
    const { BilibiliApp } = await import("./App");

    const searchedTerms: string[] = [];
    globalThis.fetch = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body || "{}")) as { operation?: string; params?: Record<string, unknown> };
      if (body.operation === "searchVideos") {
        searchedTerms.push(String(body.params?.keyword || ""));
        return new Response(JSON.stringify({ ok: true, numPages: 1, items: [] }), { status: 200 });
      }
      if (body.operation === "userProfile") {
        return new Response(JSON.stringify({ ok: true, loggedIn: false }), { status: 200 });
      }
      return new Response(JSON.stringify({ ok: true, heroItems: [], shelves: [], items: [] }), { status: 200 });
    }) as typeof fetch;

    root = createRoot(container as unknown as HTMLElement);
    await act(async () => {
      root!.render(
        React.createElement(SearchSheet, {
          open: true,
          initialKeyword: "原神",
          onClose: () => {},
          onSelectVideo: () => {}
        })
      );
      await new Promise((r) => setTimeout(r, 25));
    });
    expect(searchedTerms).toEqual(["原神"]);

    // Simulate user typing & submitting manual search "鬼畜" -> must NOT revert to "原神"
    await act(async () => {
      sdkCaptured.textFieldProps?.onChange?.("鬼畜");
      sdkCaptured.textFieldProps?.onSubmit?.("鬼畜");
      await new Promise((r) => setTimeout(r, 25));
    });
    expect(searchedTerms).toEqual(["原神", "鬼畜"]);

    // Switching sort order after manual search must search "鬼畜", NOT revert to "原神"
    const mostPlayedTab = container.querySelectorAll("button").find((b) => b.getAttribute("data-tab-id") === "click");
    expect(mostPlayedTab).toBeDefined();
    await act(async () => {
      mostPlayedTab!.dispatchEvent({ type: "click", bubbles: true });
      await new Promise((r) => setTimeout(r, 25));
    });
    expect(searchedTerms).toEqual(["原神", "鬼畜", "鬼畜"]);

    // Verify App clears searchKeyword when closing AI search and reopening manually
    searchedTerms.length = 0;
    await act(async () => {
      root!.render(React.createElement(BilibiliApp, { launch: { route: "search", params: { keyword: "黑神话" } } }));
      await new Promise((r) => setTimeout(r, 30));
    });
    expect(searchedTerms).toEqual(["黑神话"]);

    const closeBtn = container.querySelectorAll("button").find((b) => b.textContent.trim() === "关闭");
    expect(closeBtn).toBeDefined();
    await act(async () => {
      closeBtn!.dispatchEvent({ type: "click", bubbles: true });
      await new Promise((r) => setTimeout(r, 20));
    });

    const openSearchBtn = container
      .querySelectorAll("button")
      .find((b) => b.getAttribute("data-ai-label") === "搜索视频");
    expect(openSearchBtn).toBeDefined();
    await act(async () => {
      openSearchBtn!.dispatchEvent({ type: "click", bubbles: true });
      await new Promise((r) => setTimeout(r, 25));
    });
    expect(searchedTerms).toEqual(["黑神话"]);
  });

  it("Tier 5 Findings 2, 3 & 6 (Iter3): SearchSheet discards stale async results, PlayerStage respects Cancel Next Episode on EOF, and multi-part UGC watchHistory keys by cid", async () => {
    const { container } = setupDom();
    const { SearchSheet } = await import("./screens/SearchSheet");
    const { PlayerStage } = await import("./screens/PlayerStage");
    const { biliStore, getLocalResumeSeconds } = await import("./services/biliRpc");
    const { NativeBridge } = await import("@cora/sdk");

    // Finding 6: SearchSheet out-of-order async race
    const dFirst = deferred<Response>();
    const dSecond = deferred<Response>();
    globalThis.fetch = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body || "{}")) as { operation?: string; params?: Record<string, unknown> };
      if (body.operation === "searchVideos") {
        const kw = String(body.params?.keyword || "");
        if (kw === "first") return dFirst.promise;
        if (kw === "second") return dSecond.promise;
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }) as typeof fetch;

    root = createRoot(container as unknown as HTMLElement);
    await act(async () => {
      root!.render(
        React.createElement(SearchSheet, {
          open: true,
          initialKeyword: "first",
          onClose: () => {},
          onSelectVideo: () => {}
        })
      );
      await new Promise((r) => setTimeout(r, 15));
    });

    await act(async () => {
      sdkCaptured.textFieldProps?.onChange?.("second");
      sdkCaptured.textFieldProps?.onSubmit?.("second");
      await new Promise((r) => setTimeout(r, 15));
    });

    await act(async () => {
      dSecond.resolve(
        new Response(
          JSON.stringify({
            ok: true,
            numPages: 1,
            items: [{ id: "s2", bvid: "BV2", url: "", title: "SECOND_RESULT", cover: "", backdrop: "" }]
          }),
          { status: 200 }
        )
      );
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(container.textContent).toContain("SECOND_RESULT");

    await act(async () => {
      dFirst.resolve(
        new Response(
          JSON.stringify({
            ok: true,
            numPages: 1,
            items: [{ id: "s1", bvid: "BV1", url: "", title: "STALE_FIRST_RESULT", cover: "", backdrop: "" }]
          }),
          { status: 200 }
        )
      );
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(container.textContent).toContain("SECOND_RESULT");
    expect(container.textContent).not.toContain("STALE_FIRST_RESULT");

    // Finding 2 & 3: PlayerStage onEnded must NOT force nextEpisode.onPlayNext() & watchHistory keys by cid
    biliStore.set({ danmakuEnabled: true, danmakuHalfScreen: false, preferredQn: 80, watchHistory: [] });
    let tickCb: ((t: Record<string, unknown>) => void) | null = null;
    vi.spyOn(NativeBridge, "onPlayerTick").mockImplementation((cb: (t: Record<string, unknown>) => void) => {
      tickCb = cb;
      return () => {
        tickCb = null;
      };
    });

    globalThis.fetch = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body || "{}")) as { operation?: string; params?: Record<string, unknown> };
      if (body.operation === "playUrl") {
        const cid = Number(body.params?.cid || 101);
        return new Response(
          JSON.stringify({
            ok: true,
            mode: "mp4",
            videoUrl: `https://cdn.example.com/${cid}.mp4`,
            cid,
            aid: 100,
            bvid: "BV1MULTI",
            duration: 1000,
            qualities: [{ qn: 80, label: "1080P" }],
            currentQn: 80
          }),
          { status: 200 }
        );
      }
      if (body.operation === "danmaku") {
        return new Response(JSON.stringify({ ok: true, items: [] }), { status: 200 });
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }) as typeof fetch;

    const switched: Array<Record<string, unknown>> = [];
    const detail = {
      ok: true,
      kind: "ugc" as const,
      video: {
        bvid: "BV1MULTI",
        aid: 100,
        cid: 101,
        url: "https://www.bilibili.com/video/BV1MULTI",
        title: "Multi Part Lecture",
        desc: "",
        cover: "",
        backdrop: "",
        pubdate: 1700000000,
        duration: "16:40",
        tname: "科技",
        tags: [],
        parts: [
          { cid: 101, page: 1, title: "P1", durationSec: 1000 },
          { cid: 102, page: 2, title: "P2", durationSec: 1000 }
        ],
        stat: { view: 1, danmaku: 1, reply: 1, favorite: 1, coin: 1, share: 1, like: 1 }
      }
    };

    await act(async () => {
      root!.render(
        React.createElement(PlayerStage, {
          detail,
          target: { bvid: "BV1MULTI", aid: 100, cid: 101, page: 1 },
          onBack: () => {},
          onSwitchEpisodeOrVideo: (n) => switched.push(n),
          onOpenUpSpace: () => {},
          onRequireLogin: () => {},
          onPatchDetail: () => {}
        })
      );
      await new Promise((r) => setTimeout(r, 30));
    });

    // Calling onEnded directly (simulating TVPlayerViewController EOF after Cancel) must NOT switch episode
    await act(async () => {
      (sdkCaptured.playerProps?.onTimeUpdate as (c: number, d: number) => void)?.(420, 1000);
      (sdkCaptured.playerProps?.onEnded as () => void)?.();
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(switched).toHaveLength(0);

    // Switch to P2 (cid: 102) without startSeconds -> must start at 0, NOT 420
    await act(async () => {
      root!.render(
        React.createElement(PlayerStage, {
          detail,
          target: { bvid: "BV1MULTI", aid: 100, cid: 102, page: 2 },
          onBack: () => {},
          onSwitchEpisodeOrVideo: (n) => switched.push(n),
          onOpenUpSpace: () => {},
          onRequireLogin: () => {},
          onPatchDetail: () => {}
        })
      );
      await new Promise((r) => setTimeout(r, 30));
    });
    expect(sdkCaptured.playerProps?.startSeconds).toBe(0);
    expect(getLocalResumeSeconds({ bvid: "BV1MULTI", cid: 101 })).toBe(420);
    expect(getLocalResumeSeconds({ bvid: "BV1MULTI", cid: 102 })).toBe(0);
    expect(tickCb === null || typeof tickCb === "function").toBe(true);
  });

  it("[T5-ADV-36] Finding 3 (Iter13): UpSpace sort toggle (pubdate -> click) clears stale videos and discards late pubdate response", async () => {
    const { container } = setupDom();
    const { UpSpace } = await import("./screens/UpSpace");

    const dPubdate = deferred<Response>();
    const dClick = deferred<Response>();

    globalThis.fetch = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body || "{}")) as { operation?: string; params?: Record<string, unknown> };
      if (body.operation === "upSpace") {
        const order = String(body.params?.order || "pubdate");
        if (order === "click") return dClick.promise;
        return dPubdate.promise;
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }) as typeof fetch;

    root = createRoot(container as unknown as HTMLElement);
    await act(async () => {
      root!.render(
        React.createElement(UpSpace, {
          mid: 9527,
          name: "TestUP",
          onBack: () => {},
          onSelectVideo: () => {},
          onFollowSynced: () => {},
          onRequireLogin: () => {}
        })
      );
      await new Promise((r) => setTimeout(r, 15));
    });

    // Switch sort order to "最多播放" (click) while initial pubdate request is still pending
    await act(async () => {
      sdkCaptured.onTabChange?.("click");
      await new Promise((r) => setTimeout(r, 15));
    });

    // Resolve click first
    await act(async () => {
      dClick.resolve(
        new Response(
          JSON.stringify({
            ok: true,
            profile: { mid: 9527, name: "TestUP", fans: 100, likeNum: 10, archiveCount: 1 },
            videos: [{ id: "v-click", bvid: "BV1CLICK", url: "", title: "MostPlayedVideo", cover: "", backdrop: "", duration: "01:00" }],
            hasMore: false
          }),
          { status: 200 }
        )
      );
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(container.textContent).toContain("MostPlayedVideo");

    // Now resolve stale pubdate response late -> must be discarded
    await act(async () => {
      dPubdate.resolve(
        new Response(
          JSON.stringify({
            ok: true,
            profile: { mid: 9527, name: "TestUP", fans: 100, likeNum: 10, archiveCount: 1 },
            videos: [{ id: "v-pub", bvid: "BV1PUB", url: "", title: "StalePubdateVideo", cover: "", backdrop: "", duration: "01:00" }],
            hasMore: false
          }),
          { status: 200 }
        )
      );
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(container.textContent).toContain("MostPlayedVideo");
    expect(container.textContent).not.toContain("StalePubdateVideo");
  });

  it("[T5-ADV-38] VideoDetail fences out-of-order videoComments mode switches and commentReplies sheet switches", async () => {
    const { container } = setupDom();
    const { VideoDetail } = await import("./screens/VideoDetail");
    type BiliDetail = import("./types").BiliVideoDetailResponse;

    const dMode2 = deferred<Response>();
    const dMode3 = deferred<Response>();
    const dReplyA = deferred<Response>();
    const dReplyB = deferred<Response>();

    globalThis.fetch = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body || "{}")) as { operation?: string; params?: Record<string, unknown> };
      if (body.operation === "videoComments") {
        const mode = Number(body.params?.mode || 3);
        if (mode === 2) return dMode2.promise;
        return dMode3.promise;
      }
      if (body.operation === "commentReplies") {
        const rpid = Number(body.params?.rpid || 0);
        if (rpid === 1001) return dReplyA.promise;
        return dReplyB.promise;
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }) as typeof fetch;

    let latestDetail: Record<string, unknown> | null = null;
    const Harness: React.FC = () => {
      const [detail, setDetail] = React.useState<BiliDetail>({
        ok: true,
        kind: "ugc",
        loggedIn: true,
        video: {
          bvid: "BV1RACE",
          aid: 555,
          cid: 666,
          url: "https://www.bilibili.com/video/BV1RACE",
          title: "Comment Race Video",
          desc: "",
          cover: "",
          backdrop: "",
          pubdate: 1700000000,
          duration: "05:00",
          tname: "科技",
          tags: [],
          stat: { view: 100, danmaku: 10, reply: 2, favorite: 5, coin: 3, share: 1, like: 8 }
        },
        totalComments: 2,
        commentCursor: { hasMore: false, nextOffset: "", nextPage: 2, sessionId: "", mode: 3 },
        comments: [
          { id: "1001", user: "UserA", mid: 1, avatar: "", level: 5, message: "CommentA", likeCount: 10, ctime: 1, subCount: 3, subReplies: [] },
          { id: "2002", user: "UserB", mid: 2, avatar: "", level: 6, message: "CommentB", likeCount: 5, ctime: 2, subCount: 2, subReplies: [] }
        ]
      });
      latestDetail = detail as unknown as Record<string, unknown>;
      return React.createElement(VideoDetail, {
        detailRecord: { detail, loading: false, error: null },
        onBack: () => {},
        onPlay: () => {},
        onOpenRelated: () => {},
        onOpenUpSpace: () => {},
        onRequireLogin: () => {},
        onPatchDetail: (updater) => setDetail((prev) => updater(prev))
      });
    };

    root = createRoot(container as unknown as HTMLElement);
    await act(async () => {
      root!.render(React.createElement(Harness));
      await new Promise((r) => setTimeout(r, 15));
    });

    // 1) Out-of-order videoComments: switch to mode=2 (slow), then immediately back to mode=3 (fast)
    await act(async () => {
      sdkCaptured.onTabChange?.("2");
      await new Promise((r) => setTimeout(r, 5));
      sdkCaptured.onTabChange?.("3");
      await new Promise((r) => setTimeout(r, 5));
    });

    await act(async () => {
      dMode3.resolve(
        new Response(
          JSON.stringify({
            ok: true,
            totalCount: 1,
            hasMore: false,
            nextPage: 2,
            comments: [{ id: 3003, user: "UserHot", avatar: "", message: "FRESH_MODE_3", likeCount: 99, subCount: 0, time: 3, subReplies: [] }]
          }),
          { status: 200 }
        )
      );
      await new Promise((r) => setTimeout(r, 15));
    });
    expect(container.textContent).toContain("FRESH_MODE_3");

    await act(async () => {
      dMode2.resolve(
        new Response(
          JSON.stringify({
            ok: true,
            totalCount: 1,
            hasMore: false,
            nextPage: 2,
            comments: [{ id: 2009, user: "UserNew", avatar: "", message: "STALE_MODE_2", likeCount: 1, subCount: 0, time: 4, subReplies: [] }]
          }),
          { status: 200 }
        )
      );
      await new Promise((r) => setTimeout(r, 15));
    });
    expect(container.textContent).toContain("FRESH_MODE_3");
    expect(container.textContent).not.toContain("STALE_MODE_2");
    expect((latestDetail?.commentCursor as { mode?: number } | undefined)?.mode).toBe(3);

    // 2) Out-of-order commentReplies across sheet switch (need original comments back or click via fresh render)
    // Switch mode=2 cleanly? No, let's test openCommentSheet directly on UserA then UserB!
    // Reset with UserA & UserB visible via fresh Harness instance
    await act(async () => {
      root!.unmount();
      root = createRoot(container as unknown as HTMLElement);
      root.render(React.createElement(Harness));
      await new Promise((r) => setTimeout(r, 15));
    });

    const cards = container.querySelectorAll(".bili-comment-card");
    expect(cards.length).toBeGreaterThanOrEqual(2);
    const cardA = cards.find((c) => c.textContent.includes("CommentA"));
    const cardB = cards.find((c) => c.textContent.includes("CommentB"));
    expect(cardA).toBeTruthy();
    expect(cardB).toBeTruthy();

    await act(async () => {
      cardA!.dispatchEvent({ type: "click" });
      await new Promise((r) => setTimeout(r, 5));
      sdkCaptured.sheetOnClose?.();
      await new Promise((r) => setTimeout(r, 5));
      cardB!.dispatchEvent({ type: "click" });
      await new Promise((r) => setTimeout(r, 5));
    });

    await act(async () => {
      dReplyB.resolve(
        new Response(
          JSON.stringify({
            ok: true,
            hasMore: false,
            replies: [{ id: 9002, user: "ReplierB", avatar: "", message: "CORRECT_REPLY_FOR_B", likeCount: 5, time: 10 }]
          }),
          { status: 200 }
        )
      );
      await new Promise((r) => setTimeout(r, 15));
    });
    expect(container.textContent).toContain("UserB 的评论");
    expect(container.textContent).toContain("CORRECT_REPLY_FOR_B");

    await act(async () => {
      dReplyA.resolve(
        new Response(
          JSON.stringify({
            ok: true,
            hasMore: false,
            replies: [{ id: 9001, user: "ReplierA", avatar: "", message: "STALE_REPLY_FROM_A", likeCount: 1, time: 9 }]
          }),
          { status: 200 }
        )
      );
      await new Promise((r) => setTimeout(r, 15));
    });
    expect(container.textContent).toContain("UserB 的评论");
    expect(container.textContent).toContain("CORRECT_REPLY_FOR_B");
    expect(container.textContent).not.toContain("STALE_REPLY_FROM_A");
  });

  it("LoginModal keeps 2000ms QR poll interval stable across parent re-renders with new onAuthChanged/onClose references", async () => {
    setupDom();
    const { LoginModal } = await import("./screens/LoginModal");

    let pollCount = 0;
    globalThis.fetch = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body || "{}")) as { operation?: string };
      if (body.operation === "qrGenerate") {
        return new Response(
          JSON.stringify({ ok: true, url: "https://passport.bilibili.com/qr/test", qrcodeKey: "qr-key-1" }),
          { status: 200 }
        );
      }
      if (body.operation === "qrPoll") {
        pollCount++;
        return new Response(
          JSON.stringify(
            pollCount >= 2
              ? { ok: true, code: 0, profile: { loggedIn: true, name: "LatestUser", mid: 42 } }
              : { ok: true, code: 86101 }
          ),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }) as typeof fetch;

    vi.useFakeTimers();
    const setIntervalSpy = vi.spyOn(globalThis, "setInterval");
    const clearIntervalSpy = vi.spyOn(globalThis, "clearInterval");

    try {
      const authCalls: Array<{ tag: number; name?: string }> = [];
      const closeCalls: number[] = [];

      const Parent: React.FC<{ rev: number }> = ({ rev }) =>
        React.createElement(LoginModal, {
          open: true,
          user: { loggedIn: false },
          onClose: () => closeCalls.push(rev),
          onAuthChanged: (nextUser) => authCalls.push({ tag: rev, name: nextUser.name })
        });

      const container = document.createElement("div") as unknown as FakeNode;
      document.body.appendChild(container as unknown as Node);
      root = createRoot(container as unknown as HTMLElement);

      await act(async () => {
        root!.render(React.createElement(Parent, { rev: 1 }));
        await vi.advanceTimersByTimeAsync(10);
      });

      const intervalCallsAfterOpen = setIntervalSpy.mock.calls.filter((c) => c[1] === 2000).length;
      const clearCallsAfterOpen = clearIntervalSpy.mock.calls.length;
      expect(intervalCallsAfterOpen).toBe(1);

      // Re-render parent multiple times with new inline callback identities before 2000ms elapses
      await act(async () => {
        root!.render(React.createElement(Parent, { rev: 2 }));
        await vi.advanceTimersByTimeAsync(500);
        root!.render(React.createElement(Parent, { rev: 3 }));
        await vi.advanceTimersByTimeAsync(500);
      });

      expect(setIntervalSpy.mock.calls.filter((c) => c[1] === 2000).length).toBe(1);
      expect(clearIntervalSpy.mock.calls.length).toBe(clearCallsAfterOpen);

      // Advance past 1st and 2nd 2000ms tick -> login succeeds and calls latest rev=3 callbacks
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1100);
        await vi.advanceTimersByTimeAsync(2000);
      });

      expect(pollCount).toBe(2);
      expect(authCalls).toEqual([{ tag: 3, name: "LatestUser" }]);
      expect(closeCalls).toEqual([3]);
    } finally {
      vi.useRealTimers();
    }
  });
});
