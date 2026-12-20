"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { ELFSIGHT_PLATFORM_SCRIPT } from "@/config/community-widgets";

function subscribe() {
  return () => {};
}

export default function ElfsightPlatformScript({ enabled }: { enabled: boolean }) {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);

  if (!ready || !enabled) return null;

  return (
    <Script
      id="elfsight-platform"
      src={ELFSIGHT_PLATFORM_SCRIPT}
      strategy="lazyOnload"
    />
  );
}
