"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled):not([aria-disabled='true'])",
  "[role='button']:not([aria-disabled='true'])",
  "[role='menuitem']",
  "[role='option']",
  "[cmdk-item]",
].join(", ");

export default function GlobalClickSound() {
  const router = useRouter();

  useEffect(() => {
    let audioCtx: AudioContext | null = null;
    let lastPlayedAt = 0;
    let pointerDownPos: { x: number; y: number } | null = null;
    let hasUserGesture = false;

    const getAudioContext = (): AudioContext | null => {
      try {
        if (!audioCtx) {
          const Ctx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (!Ctx) return null;
          audioCtx = new Ctx();
        }
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      } catch {
        return null;
      }
    };

    const playSoftGlassTap = () => {
      const nowMs = Date.now();
      if (nowMs - lastPlayedAt < 60) return;
      lastPlayedAt = nowMs;

      const ctx = getAudioContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(760, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.022);

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.024);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.026);
      } catch {
        // Ignore audio playback errors in restricted environments
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      pointerDownPos = { x: event.clientX, y: event.clientY };
    };

    const handleClick = (event: MouseEvent) => {
      if (!event.isTrusted || event.button !== 0) return;
      hasUserGesture = true;

      if (pointerDownPos) {
        const dx = event.clientX - pointerDownPos.x;
        const dy = event.clientY - pointerDownPos.y;
        pointerDownPos = null;
        if (dx * dx + dy * dy > 36) return;
      }

      const target = event.target as HTMLElement | null;
      if (!target || typeof target.closest !== "function") return;
      if (target.closest("[data-no-sound='true']")) return;

      const interactive = target.closest(INTERACTIVE_SELECTOR);
      if (!interactive) return;

      playSoftGlassTap();
    };

    const handleRouteChangeStart = () => {
      if (!hasUserGesture) return;
      if (Date.now() - lastPlayedAt < 180) return;
      playSoftGlassTap();
    };

    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("click", handleClick, true);
    router.events.on("routeChangeStart", handleRouteChangeStart);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("click", handleClick, true);
      router.events.off("routeChangeStart", handleRouteChangeStart);
    };
  }, [router.events]);

  return null;
}
