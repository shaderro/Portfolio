"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

let warming: Promise<void> | undefined;
function warmImages() {
  warming ??= fetch('/api/case-images').then(r => r.ok ? r.json() : []).then(async (urls: string[]) => {
    let index = 0;
    await Promise.all(Array.from({ length: 3 }, async () => {
      while (index < urls.length) {
        const src = urls[index++];
        await new Promise<void>(resolve => {
          const image = new Image();
          image.onload = image.onerror = () => resolve();
          image.decoding = 'async';
          image.fetchPriority = 'low';
          image.src = src;
        });
      }
    }));
  }).catch(() => {});
}

export function CaseImageLoading() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== '/') return;
    const timer = window.setTimeout(warmImages, 800);
    return () => window.clearTimeout(timer);
  }, [pathname]);
  useEffect(() => {
    if (!pathname.startsWith('/projects/') && !pathname.startsWith('/lab/')) return;
    const cleanups: (() => void)[] = [];
    const seen = new WeakSet<HTMLImageElement>();
    function scan() {
      document.querySelectorAll<HTMLImageElement>('main img').forEach(img => {
        if (seen.has(img)) return;
        seen.add(img);
        const update = () => { img.dataset.caseImageState = img.naturalWidth ? 'loaded' : 'error'; };
        img.dataset.caseImageState = img.complete ? (img.naturalWidth ? 'loaded' : 'pending') : 'pending';
        img.addEventListener('load', update);
        img.addEventListener('error', update);
        cleanups.push(() => { img.removeEventListener('load', update); img.removeEventListener('error', update); });
      });
    }
    scan();
    const observer = new MutationObserver(scan);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); cleanups.forEach(fn => fn()); };
  }, [pathname]);
  return null;
}
