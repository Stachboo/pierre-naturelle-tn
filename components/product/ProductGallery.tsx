"use client";

import { useState } from "react";
import type { ProductFinish } from "@/data/products";

interface ProductGalleryProps {
  finishes: ProductFinish[];
}

/**
 * Galerie interactive d'un produit.
 * Affiche une grande zone d'image principale (placeholder coloré)
 * et une rangée de miniatures pour chaque finition.
 */
export default function ProductGallery({ finishes }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = finishes[selectedIndex];

  return (
    <div className="flex flex-col gap-4">
      {/* Zone principale */}
      <div
        className="relative w-full h-[300px] md:h-[600px] rounded-lg overflow-hidden transition-colors duration-500 ease-in-out flex items-center justify-center"
        style={{ backgroundColor: selected.placeholderColor }}
      >
        <span className="font-mono text-sm md:text-base text-stone-dark/70 select-none pointer-events-none">
          [Photo — {selected.name}]
        </span>
      </div>

      {/* Miniatures */}
      <div className="flex gap-3 overflow-x-auto pb-1">
        {finishes.map((finish, index) => (
          <button
            key={finish.id}
            onClick={() => setSelectedIndex(index)}
            aria-label={`Voir la finition ${finish.name}`}
            className={`
              flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-md
              transition-all duration-300 ease-in-out
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-travertin
              ${
                index === selectedIndex
                  ? "ring-2 ring-travertin scale-105"
                  : "ring-1 ring-white/10 hover:ring-white/30"
              }
            `}
            style={{ backgroundColor: finish.placeholderColor }}
          />
        ))}
      </div>
    </div>
  );
}
