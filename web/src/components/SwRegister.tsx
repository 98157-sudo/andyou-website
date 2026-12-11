"use client";
import { useEffect } from "react";
import { asset } from "@/lib/util";

/** PWA: 서비스 워커 등록(오프라인 캐시, 홈 화면 설치) */
export default function SwRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(asset("/sw.js"), { scope: asset("/") }).catch(() => {});
  }, []);
  return null;
}
