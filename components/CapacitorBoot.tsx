"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Capacitor?: {
      isNativePlatform?: () => boolean;
      getPlatform?: () => string;
    };
  }
}

export default function CapacitorBoot() {
  useEffect(() => {
    const isNative = !!window.Capacitor?.isNativePlatform?.();

    if (isNative) {
      // ネイティブ起動時はステータスバー & スプラッシュを整える
      (async () => {
        try {
          const { StatusBar, Style } = await import("@capacitor/status-bar");
          await StatusBar.setStyle({ style: Style.Light });
          if (window.Capacitor?.getPlatform?.() === "android") {
            await StatusBar.setBackgroundColor({ color: "#FFF7EC" });
          }
        } catch {
          /* プラグイン未登録なら無視 */
        }
        try {
          const { SplashScreen } = await import("@capacitor/splash-screen");
          await SplashScreen.hide();
        } catch {
          /* 同上 */
        }
      })();
      return;
    }

    // Web (PWA) なら Service Worker を登録
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  return null;
}
