const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
  Referer: "https://www.bilibili.com/",
  Origin: "https://www.bilibili.com"
};

const AUTH_COOKIE_NAMES = new Set(["SESSDATA", "bili_jct", "DedeUserID", "DedeUserID__ckMd5", "sid"]);

function createAppService(ctx) {
  return {
    async handleRequest(operation, params = {}) {
      if (operation === "qrGenerate") {
        const res = await ctx.sessionFetch("https://passport.bilibili.com/x/passport-login/web/qrcode/generate", {
          headers: HEADERS
        });
        const json = await res.json();
        if (json && json.code === 0 && json.data && json.data.url && json.data.qrcode_key) {
          return { ok: true, url: json.data.url, qrcodeKey: json.data.qrcode_key };
        }
        return { ok: false, error: (json && json.message) || "生成登录二维码失败" };
      }

      if (operation === "qrPoll") {
        const qrcodeKey = String(params.qrcodeKey || "").trim();
        if (!qrcodeKey) return { ok: false, error: "缺少 qrcodeKey" };
        const res = await ctx.sessionFetch(
          `https://passport.bilibili.com/x/passport-login/web/qrcode/poll?qrcode_key=${encodeURIComponent(qrcodeKey)}`,
          { headers: HEADERS }
        );
        const json = await res.json();
        const d = (json && json.data) || {};
        if (json && json.code === 0 && d.code === 0) {
          if (d.url) {
            try {
              const parsed = new URL(d.url);
              const expParam = Number(parsed.searchParams.get("Expires") || "0");
              const expirationDate =
                Number.isFinite(expParam) && expParam > Date.now() / 1000
                  ? expParam
                  : Math.floor(Date.now() / 1000) + 86400 * 150;
              for (const name of AUTH_COOKIE_NAMES) {
                const value = parsed.searchParams.get(name);
                if (!value) continue;
                await ctx.cookies.set({
                  url: "https://www.bilibili.com",
                  name,
                  value,
                  domain: ".bilibili.com",
                  path: "/",
                  secure: true,
                  httpOnly: name === "SESSDATA",
                  sameSite: "lax",
                  expirationDate
                });
              }
            } catch {
              /* rely on Chromium Set-Cookie jar */
            }
          }
          await ctx.cookies.flushStore();
        }
        return {
          ok: Boolean(json && json.code === 0),
          code: typeof d.code === "number" ? d.code : -1,
          message: String(d.message || (json && json.message) || "")
        };
      }

      if (operation === "userProfile") {
        const res = await ctx.sessionFetch("https://api.bilibili.com/x/web-interface/nav", {
          headers: HEADERS
        });
        const json = await res.json();
        if (json && json.code === 0 && json.data && json.data.isLogin) {
          const rawFace = String(json.data.face || "").trim();
          const avatar = rawFace.startsWith("//")
            ? `https:${rawFace}`
            : rawFace.replace(/^http:\/\//, "https://");
          return {
            ok: true,
            loggedIn: true,
            name: json.data.uname || "B站用户",
            avatar,
            vipLabel: json.data.vipStatus === 1 ? "大会员" : ""
          };
        }
        return { ok: true, loggedIn: false };
      }

      if (operation === "logout") {
        const cookies = await ctx.cookies.get({ domain: "bilibili.com" });
        for (const c of cookies) {
          if (!AUTH_COOKIE_NAMES.has(c.name)) continue;
          const proto = c.secure ? "https" : "http";
          const host = (c.domain || ".bilibili.com").replace(/^\./, "");
          await ctx.cookies.remove(`${proto}://${host}${c.path || "/"}`, c.name).catch(() => {});
        }
        await ctx.cookies.flushStore();
        return { ok: true };
      }

      return { ok: false, error: `未知 Bilibili 服务操作: ${operation}` };
    }
  };
}

module.exports = { createAppService };
