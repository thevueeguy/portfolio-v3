"use client";

import { useEffect } from "react";
import { collect, found, fx, GEM_INFO, GEMS, loadGems, showToast, type GemId } from "@/worlds/hanabi/lib/fx";
import { useSignal } from "@/worlds/hanabi/lib/store";
import { sfx } from "@/worlds/hanabi/lib/sound";

/**
 * One of the seven hidden treasures. Small, half-hidden in the artwork, with
 * a glint every few seconds for anyone looking closely. Click to collect;
 * finding all seven sets off a fireworks finale.
 */
export default function Gem({ id, className = "", size = 18 }: { id: GemId; className?: string; size?: number }) {
  const list = useSignal(found);
  const have = list.includes(id);
  const g = GEM_INFO[id];

  useEffect(() => {
    if (id === GEMS[0]) loadGems();
  }, [id]);

  const take = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (have) {
      showToast({ jp: g.jp, text: `${g.name}: already in your pouch`, sub: `${list.length} of 7 found`, color: g.color });
      return;
    }
    const n = collect(id);
    const r = e.currentTarget.getBoundingClientRect();
    fx.emit({ type: "hanabi", x: r.left + r.width / 2, y: r.top + r.height / 2, count: 34 });
    sfx.gem();
    if (n === GEMS.length) {
      showToast({ jp: "七宝", text: "All seven treasures found!", sub: "You have a sharp eye. Enjoy the show.", color: "#ffd84a" });
      setTimeout(() => {
        fx.emit({ type: "hanabi", finale: true });
        sfx.taiko();
      }, 500);
    } else {
      showToast({ jp: g.jp, text: `${g.name} found`, sub: `${n} of 7 treasures · keep looking`, color: g.color });
    }
  };

  return (
    <button
      type="button"
      onClick={take}
      data-no-hanabi
      aria-label={have ? `${g.name}, a treasure you've found` : "A hidden treasure. Collect it"}
      className={`gem ${have ? "gem-have" : ""} ${className}`}
      style={{ ["--gem" as string]: g.color, ["--gem-deep" as string]: g.deep, width: size, height: size }}
    >
      <svg viewBox="0 0 24 24" className="h-full w-full overflow-visible" aria-hidden>
        <path d="M6 3h12l5 6-11 13L1 9z" fill="var(--gem)" stroke="var(--gem-outline)" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M1 9h22M6 3l3 6 3-6 3 6 3-6M9 9l3 13 3-13" fill="none" stroke="var(--gem-deep)" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M6.5 4 9 9H2.2z" fill="#fff" opacity=".55" />
        <path d="M15 9h7.8L12 21.6z" fill="var(--gem-deep)" opacity=".45" />
      </svg>
      <span className="gem-glint" aria-hidden />
    </button>
  );
}
