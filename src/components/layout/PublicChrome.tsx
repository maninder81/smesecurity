"use client";

import { usePathname } from "next/navigation";

/**
 * Renders the public site header/footer everywhere except inside the TrustGRC
 * app (/grc/*), which is full-screen and has its own top bar and sidebar.
 * The /grc landing page is a normal public page and keeps them.
 */
export function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/grc/")) return null;
  return <>{children}</>;
}
