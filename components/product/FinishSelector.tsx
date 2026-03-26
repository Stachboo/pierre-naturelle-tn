/* ============================================
   FinishSelector — Sélecteur de finitions
   Permet de parcourir les finitions disponibles
   avec description et aperçu coloré
   ============================================ */

"use client";

import { useState } from "react";
import type { ProductFinish } from "@/data/products";

interface FinishSelectorProps {
  finishes: ProductFinish[];
}

export default function FinishSelector({ finishes }: FinishSelectorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = finishes[activeIndex];

  return (
    <div className="flex flex-col gap-6">
      {/* Grille de sélection */}
      <div className="flex flex-wrap gap-3">
        {finishes.map((finish, index) => (
          <button
            key={finish.id}
            onClick={() => setActiveIndex(index)}
            className={`
              flex items-center gap-3 rounded-sm border px-4 py-3
              transition-all duration-300
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-travertin
              ${
                index === activeIndex
                  ? "border-travertin bg-travertin/10 text-travertin-light"
                  : "border-[var(--border)] bg-stone-mid text-[var(--text-muted)] hover:border-travertin/40 hover:text-[var(--text-main)]"
              }
            `}
          >
            {/* Pastille de couleur */}
            <span
              className="inline-block h-4 w-4 rounded-full ring-1 ring-white/10"
              style={{ backgroundColor: finish.placeholderColor }}
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.15em]">
              {finish.name}
            </span>
          </button>
        ))}
      </div>

      {/* Détail de la finition sélectionnée */}
      <div className="rounded-sm border border-[var(--border)] bg-stone-mid p-6">
        <div className="flex items-start gap-5">
          {/* Aperçu couleur */}
          <div
            className="h-20 w-20 flex-shrink-0 rounded-sm"
            style={{ backgroundColor: active.placeholderColor }}
            aria-hidden="true"
          />
          <div>
            <h4 className="font-display text-display-sm font-light text-travertin-light">
              {active.name}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {active.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
