"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

const EXCLUDED_PATHS = new Set(["/", "/contact"]);

export default function GoogleAdSense() {
  const pathname = usePathname();

  if (EXCLUDED_PATHS.has(pathname)) {
    return null;
  }

  return (
    <Script
      id="google-adsense"
      async
      strategy="afterInteractive"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1475874554282017"
      crossOrigin="anonymous"
    />
  );
}
