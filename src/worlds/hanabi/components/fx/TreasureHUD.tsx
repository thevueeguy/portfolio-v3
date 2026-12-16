"use client";

import { useEffect, useState } from "react";
import { found, GEM_INFO, GEMS, toast, type Toast } from "@/worlds/hanabi/lib/fx";
import { useSignal } from "@/worlds/hanabi/lib/store";

/**
 * The pouch: seven slots in the corner that fill as treasures are found
 * (it appears after the first one), and a toast that slides in like an
 * item-get banner.
 */
export default function TreasureHUD() {
  const list = useSignal(found);
  const t = useSignal(toast);
  const [shown, setShown] = useState<Toast | null>(null);

  useEffect(() => {
    if (!t) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(t);
    const h = setTimeout(() => setShown((cur) => (cur?.id === t.id ? null : cur)), 3200);
    return () => clearTimeout(h);
  }, [t]);

  return (
    <>
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-[calc(var(--nav-h)+14px)] z-[65] flex justify-center px-4">
        {shown && (
          <div key={shown.id} className="toast" style={{ ["--gem" as string]: shown.color ?? "var(--gold)" }}>
            <span className="toast-jp">{shown.jp}</span>
            <span className="min-w-0">
              <span className="block font-[family-name:var(--font-display)] text-[19px] leading-none tracking-[0.04em] uppercase">{shown.text}</span>
              {shown.sub && <span className="mt-1 block text-tiny font-bold text-ink-soft">{shown.sub}</span>}
            </span>
          </div>
        )}
      </div>
      {list.length > 0 && (
        <div className="pouch" aria-label={`${list.length} of 7 treasures found`}>
          <span className="jp text-[12px] leading-none">七宝</span>
          <span className="flex gap-1">
            {GEMS.map((id) => (
              <span key={id} title={list.includes(id) ? GEM_INFO[id].name : "?"} className="pouch-slot" style={list.includes(id) ? { background: GEM_INFO[id].color } : undefined} />
            ))}
          </span>
          <span className="font-[family-name:var(--font-display)] text-[14px] leading-none tabular-nums">{list.length}/7</span>
        </div>
      )}
    </>
  );
}
