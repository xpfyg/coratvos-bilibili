import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const navMocks = {
  designUnit: 1,
  backHandler: null as (() => boolean | void) | null,
  backEnabled: false,
  toolOnFocusMap: new Map<string, () => void>()
};

vi.mock("@cora/sdk", async () => {
  const ReactMod = await import("react");
  const actual = await vi.importActual<typeof import("../src/sdk-shim")>("../src/sdk-shim");

  return {
    ...actual,
    useDesignUnit: () => navMocks.designUnit,
    useBack: (handler: () => boolean | void, enabled = true) => {
      navMocks.backEnabled = enabled;
      navMocks.backHandler = enabled ? handler : null;
    },
    TVScrollView: ReactMod.forwardRef<
      HTMLDivElement,
      { children?: React.ReactNode; className?: string; onScroll?: React.UIEventHandler<HTMLDivElement> }
    >(({ children, className, onScroll }, ref) =>
      ReactMod.createElement("div", { ref, className, onScroll }, children)
    ),
    FocusGroup: ({ id, children, className }: { id?: string; children?: React.ReactNode; className?: string }) =>
      ReactMod.createElement("div", { "data-focus-group": id || "", className }, children),
    TVButton: ({
      children,
      className,
      aiLabel,
      active,
      onSelect,
      onFocus
    }: {
      children?: React.ReactNode;
      className?: string;
      aiLabel?: string;
      active?: boolean;
      onSelect?: () => void;
      onFocus?: () => void;
    }) => {
      if (aiLabel && onFocus) {
        navMocks.toolOnFocusMap.set(aiLabel, onFocus);
      }
      return ReactMod.createElement(
        "button",
        {
          type: "button",
          className: `tv-btn ${active ? "is-active" : ""} ${className || ""}`.trim(),
          "data-ai-label": aiLabel || "",
          onClick: () => onSelect?.(),
          onFocus: () => onFocus?.()
        },
        children
      );
    },
    TVTabs: ({
      id,
      items,
      value,
      onChange
    }: {
      id: string;
      items: ReadonlyArray<{ id: string; label: string }>;
      value: string;
      onChange: (id: string) => void;
    }) =>
      ReactMod.createElement(
        "div",
        { "data-focus-group": id, className: "tv-tabs is-pill", "data-active": value },
        items.map((it) =>
          ReactMod.createElement(
            "button",
            {
              key: it.id,
              type: "button",
              className: `tv-btn tv-btn-plain ${value === it.id ? "is-active" : ""}`.trim(),
              "data-tab-id": it.id,
              onClick: () => onChange(it.id)
            },
            it.label
          )
        )
      ),
    Shelf: ({ title, children }: { title?: string; children?: React.ReactNode }) =>
      ReactMod.createElement("section", { className: "mock-shelf" }, ReactMod.createElement("h3", null, title), children),
    Poster: ({ title }: { title: string }) => ReactMod.createElement("div", { className: "mock-poster" }, title),
    PosterGrid: ({ children }: { children?: React.ReactNode }) =>
      ReactMod.createElement("div", { className: "mock-grid" }, children)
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
  scrollTop = 0;
  scrollToCalls: Array<{ top: number; behavior?: string }> = [];
  focusCalls = 0;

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
  get className() {
    return this.attributes.get("class") || "";
  }
  scrollTo(opts: { top?: number; behavior?: string }) {
    const top = Number(opts?.top ?? 0);
    this.scrollToCalls.push({ top, behavior: opts?.behavior });
    this.scrollTop = top;
  }
  focus() {
    this.focusCalls++;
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
  matchesSimple(sel: string): boolean {
    const tokens = sel.trim().split(/\s+/);
    const leaf = tokens[tokens.length - 1];
    if (leaf.includes(".is-active")) {
      const classes = this.className.split(/\s+/);
      return classes.includes("tv-btn") && classes.includes("is-active");
    }
    if (leaf.startsWith(".")) {
      return this.className.split(/\s+/).includes(leaf.slice(1));
    }
    return this.tagName.toLowerCase() === leaf.toLowerCase();
  }
  querySelectorAll(sel: string): FakeElement[] {
    const out: FakeElement[] = [];
    const walk = (node: FakeNode) => {
      for (const ch of node.childNodes) {
        if (ch instanceof FakeElement) {
          if (ch.matchesSimple(sel)) out.push(ch);
          walk(ch);
        }
      }
    };
    walk(this);
    return out;
  }
  querySelector(sel: string): FakeElement | null {
    return this.querySelectorAll(sel)[0] || null;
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
    innerWidth: 1920,
    innerHeight: 1080,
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

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const cssPath = path.resolve(currentDir, "../src/bilibili.css");

describe("Bilibili tvOS 26 Frosted-Glass Navigation Bar", () => {
  let root: Root | null = null;

  beforeEach(() => {
    (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
    navMocks.designUnit = 1;
    navMocks.backHandler = null;
    navMocks.backEnabled = false;
    navMocks.toolOnFocusMap.clear();
  });

  afterEach(async () => {
    if (root) {
      await act(async () => {
        root!.unmount();
      });
      root = null;
    }
    vi.restoreAllMocks();
  });

  it("bilibili.css enforces tvOS 26 frosted-glass capsules, low-fx blur preservation, <= 3 blur layers, and zero hardcoded px", () => {
    const css = fs.readFileSync(cssPath, "utf8");

    expect(css).toContain("top: calc(30 * var(--u));");
    expect(css).toContain("justify-content: center;");
    expect(css).toContain(".bili-nav-pill.tv-glass-tabbar");
    expect(css).toContain(".bili-header-tools.tv-glass-tabbar");
    expect(css).toContain("backdrop-filter: blur(26px) saturate(190%) brightness(1.06);");
    expect(css).toContain("-webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.06);");
    expect(css).toContain("html.cora-low-fx .bili-nav-pill.tv-glass-tabbar");
    expect(css).toContain("backdrop-filter: blur(20px) saturate(180%) !important;");
    expect(css).toContain(".bili-nav-pill .tv-tabs.is-pill");
    expect(css).toContain("background: transparent;");
    expect(css).toContain("transform: translateY(-140%);");

    // Never override --c-focus / --c-on-focus
    expect(css).not.toMatch(/--c-focus\s*:/);
    expect(css).not.toMatch(/--c-on-focus\s*:/);

    // Zero hardcoded px except 1px hairline / 999px pill / blur(...) radius
    const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
    const pxMatches = [...withoutComments.matchAll(/(\d+(?:\.\d+)?)px/g)];
    for (const m of pxMatches) {
      const val = m[1];
      const idx = m.index ?? 0;
      const before = withoutComments.slice(Math.max(0, idx - 12), idx);
      const allowed = val === "1" || val === "999" || before.includes("blur(");
      expect(allowed, `Unexpected hardcoded px "${m[0]}" near "${before}${m[0]}"`).toBe(true);
    }

    // Simultaneous backdrop-filter rules stay <= 3
    const backdropProps = withoutComments.match(/(?<![-\w])backdrop-filter\s*:/g) || [];
    expect(backdropProps.length).toBeLessThanOrEqual(3);
  });

  it("HomeBrowse renders centered frosted-glass tab capsule + detached utility micro-capsule preserving Playwright selectors", async () => {
    const { container } = setupDom();
    const { HomeBrowse } = await import("../src/screens/HomeBrowse");

    root = createRoot(container as unknown as HTMLElement);
    await act(async () => {
      root!.render(
        React.createElement(HomeBrowse, {
          activeTab: "home",
          onTabChange: () => {},
          user: { loggedIn: false },
          heroItems: [],
          shelves: [],
          gridItems: [],
          loading: false,
          onRefresh: () => {},
          onLoadMorePopular: () => {},
          onOpenSearch: () => {},
          onOpenLogin: () => {},
          onOpenDetail: () => {},
          onPlayDirectly: () => {}
        })
      );
    });

    const header = container.querySelector(".bili-header");
    expect(header).not.toBeNull();
    expect(container.querySelector(".bili-brand")).toBeNull();

    const navPill = container.querySelector(".bili-nav-pill");
    expect(navPill?.className).toContain("tv-glass-tabbar");
    expect(container.querySelector(".bili-nav-emblem")).not.toBeNull();

    const tools = container.querySelector(".bili-header-tools");
    expect(tools?.className).toContain("tv-glass-tabbar");
    expect(tools?.textContent).toContain("搜索");
    expect(tools?.textContent).toContain("登录");

    const refreshBtn = container.querySelectorAll("button").find((b) => b.getAttribute("data-ai-label") === "刷新频道");
    expect(refreshBtn).toBeDefined();

    // Logged-in state preserves user name inside .bili-header-tools
    await act(async () => {
      root!.render(
        React.createElement(HomeBrowse, {
          activeTab: "home",
          onTabChange: () => {},
          user: { loggedIn: true, name: "测试大会员" },
          heroItems: [],
          shelves: [],
          gridItems: [],
          loading: false,
          onRefresh: () => {},
          onLoadMorePopular: () => {},
          onOpenSearch: () => {},
          onOpenLogin: () => {},
          onOpenDetail: () => {},
          onPlayDirectly: () => {}
        })
      );
    });
    expect(container.querySelector(".bili-header-tools")?.textContent).toContain("测试大会员");
  });

  it("HomeBrowse hides navbar past 40 * u scrollTop and summons + scrolls to top on Back or navbar focus", async () => {
    const { container } = setupDom();
    const { HomeBrowse } = await import("../src/screens/HomeBrowse");
    navMocks.designUnit = 0.75; // threshold = 30px

    root = createRoot(container as unknown as HTMLElement);
    await act(async () => {
      root!.render(
        React.createElement(HomeBrowse, {
          activeTab: "home",
          onTabChange: () => {},
          user: { loggedIn: false },
          heroItems: [],
          shelves: [],
          gridItems: [],
          loading: false,
          onRefresh: () => {},
          onLoadMorePopular: () => {},
          onOpenSearch: () => {},
          onOpenLogin: () => {},
          onOpenDetail: () => {},
          onPlayDirectly: () => {}
        })
      );
    });

    const header = container.querySelector(".bili-header")!;
    const scrollEl = container.querySelector(".bili-browse-scroll")!;
    expect(header.className).not.toContain("is-hidden");
    expect(navMocks.backEnabled).toBe(false);

    // Scroll below threshold (30px): stays visible
    await act(async () => {
      scrollEl.scrollTop = 28;
      scrollEl.dispatchEvent({ type: "scroll", bubbles: false });
    });
    expect(header.className).not.toContain("is-hidden");
    expect(navMocks.backEnabled).toBe(false);

    // Scroll past threshold (30px): hides navbar and enables useBack
    await act(async () => {
      scrollEl.scrollTop = 120;
      scrollEl.dispatchEvent({ type: "scroll", bubbles: false });
    });
    expect(header.className).toContain("is-hidden");
    expect(navMocks.backEnabled).toBe(true);
    expect(navMocks.backHandler).not.toBeNull();

    // Pressing Back summons navbar, smooth-scrolls to top: 0, and focuses active tab
    const activeTabBtn = header.querySelector(".tv-btn.is-active")!;
    await act(async () => {
      const consumed = navMocks.backHandler?.();
      expect(consumed).toBe(true);
    });
    expect(header.className).not.toContain("is-hidden");
    expect(scrollEl.scrollToCalls.at(-1)).toEqual({ top: 0, behavior: "smooth" });
    expect(activeTabBtn.focusCalls).toBeGreaterThanOrEqual(1);

    // Scroll back down (after reaching top), then summon via focusing a utility tool button
    await act(async () => {
      scrollEl.scrollTop = 0;
      scrollEl.dispatchEvent({ type: "scroll", bubbles: false });
    });
    await act(async () => {
      scrollEl.scrollTop = 180;
      scrollEl.dispatchEvent({ type: "scroll", bubbles: false });
    });
    expect(header.className).toContain("is-hidden");

    await act(async () => {
      navMocks.toolOnFocusMap.get("搜索视频")?.();
    });
    expect(header.className).not.toContain("is-hidden");
    expect(scrollEl.scrollToCalls.at(-1)).toEqual({ top: 0, behavior: "smooth" });
  });
});
