import React, { useCallback, useEffect, useRef, useState } from "react";
import { FocusGroup, QRCodeSVG, Sheet, TVButton, useSystem } from "@cora/sdk";
import { LogOut, RefreshCw, ShieldCheck } from "lucide-react";
import { biliApi, imgUrl } from "../services/biliRpc";
import type { BiliUserProfile } from "../types";

interface LoginModalProps {
  open: boolean;
  user: BiliUserProfile;
  onClose: () => void;
  onAuthChanged: (nextUser: BiliUserProfile) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ open, user, onClose, onAuthChanged }) => {
  const { toast } = useSystem();
  const [qrUrl, setQrUrl] = useState("");
  const [qrcodeKey, setQrcodeKey] = useState("");
  const [statusText, setStatusText] = useState("请使用哔哩哔哩手机客户端扫描二维码");
  const [loading, setLoading] = useState(false);
  const pollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onAuthChangedRef = useRef(onAuthChanged);
  onAuthChangedRef.current = onAuthChanged;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const toastRef = useRef(toast);
  toastRef.current = toast;

  const stopPolling = useCallback(() => {
    if (pollTimerRef.current !== null) {
      clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  const generateQr = useCallback(async () => {
    stopPolling();
    setLoading(true);
    setStatusText("正在生成登录二维码…");
    try {
      const res = await biliApi.qrGenerate();
      if (!res.ok || !res.url || !res.qrcodeKey) {
        setStatusText(res.error || "生成二维码失败，请重试");
        setQrUrl("");
        setQrcodeKey("");
        return;
      }
      setQrUrl(res.url);
      setQrcodeKey(res.qrcodeKey);
      setStatusText("等待手机哔哩哔哩 App 扫码确认…");
    } finally {
      setLoading(false);
    }
  }, [stopPolling]);

  useEffect(() => {
    if (!open) {
      stopPolling();
      return;
    }
    if (!user.loggedIn) {
      void generateQr();
    }
    return stopPolling;
  }, [open, user.loggedIn, generateQr, stopPolling]);

  useEffect(() => {
    if (!open || user.loggedIn || !qrcodeKey) return undefined;
    let cancelled = false;
    stopPolling();
    pollTimerRef.current = setInterval(async () => {
      const poll = await biliApi.qrPoll(qrcodeKey);
      if (cancelled) return;
      if (!poll.ok && poll.code === -1) return;
      if (poll.code === 0) {
        stopPolling();
        const profile = poll.profile || (await biliApi.userProfile());
        if (cancelled) return;
        onAuthChangedRef.current(profile.loggedIn ? profile : { loggedIn: true, name: "B站用户" });
        toastRef.current("哔哩哔哩账号登录成功");
        onCloseRef.current();
      } else if (poll.code === 86090) {
        setStatusText("已扫码，请在手机上点击确认登录");
      } else if (poll.code === 86038) {
        setStatusText("二维码已过期，请点击刷新二维码");
        stopPolling();
      }
    }, 2000);
    return () => {
      cancelled = true;
      stopPolling();
    };
  }, [open, user.loggedIn, qrcodeKey, stopPolling]);

  const handleLogout = useCallback(async () => {
    await biliApi.logout();
    onAuthChangedRef.current({ loggedIn: false });
    toastRef.current("已退出哔哩哔哩登录");
  }, []);

  return (
    <Sheet
      id="bili-login"
      open={open}
      onClose={onClose}
      title={user.loggedIn ? "哔哩哔哩账号" : "扫码登录哔哩哔哩"}
      subtitle={user.loggedIn ? "已同步登录态与高画质权限" : "解锁 4K / HDR / 杜比视界、关注动态与一键三连"}
      size="auto"
    >
      {user.loggedIn ? (
        <div className="bili-login-logged">
          <div className="bili-login-profile">
            {user.avatar ? (
              <img className="bili-login-avatar" src={imgUrl(user.avatar)} alt={user.name || "用户"} />
            ) : (
              <div className="bili-login-avatar is-placeholder" />
            )}
            <div className="bili-login-meta">
              <div className="t-title3">{user.name || "哔哩哔哩用户"}</div>
              <div className="bili-login-badges">
                {user.vipLabel && <span className="bili-pill is-pink t-footnote">{user.vipLabel}</span>}
                <span className="bili-pill t-footnote">
                  <ShieldCheck className="bili-inline-icon" /> UID {user.mid || "已验证"}
                </span>
              </div>
            </div>
          </div>
          <FocusGroup id="bili-login-actions" className="bili-sheet-actions">
            <TVButton variant="glass" icon={<LogOut />} onSelect={() => void handleLogout()}>
              退出当前账号
            </TVButton>
            <TVButton variant="solid" autoFocus onSelect={onClose}>
              完成
            </TVButton>
          </FocusGroup>
        </div>
      ) : (
        <div className="bili-qr-stage">
          <div className="bili-qr-box">
            {qrUrl ? (
              <QRCodeSVG value={qrUrl} size={240} bgColor="#ffffff" fgColor="#0b0b0f" />
            ) : (
              <div className="bili-qr-placeholder t-caption">{loading ? "生成中…" : "暂无二维码"}</div>
            )}
          </div>
          <div className="bili-qr-copy">
            <div className="t-callout">{statusText}</div>
            <p className="t-caption bili-secondary">
              打开手机「哔哩哔哩」App，点击右上角扫一扫即可完成大屏安全授权。
            </p>
            <FocusGroup id="bili-qr-actions" className="bili-sheet-actions">
              <TVButton variant="solid" icon={<RefreshCw />} autoFocus onSelect={() => void generateQr()}>
                刷新二维码
              </TVButton>
              <TVButton variant="glass" onSelect={onClose}>
                稍后再说
              </TVButton>
            </FocusGroup>
          </div>
        </div>
      )}
    </Sheet>
  );
};
