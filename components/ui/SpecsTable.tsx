/* ============================================
   SpecsTable — Tableau des caractéristiques
   Affiche les spécifications techniques d'un produit
   ============================================ */

import type { ProductSpec } from "@/data/products";

interface SpecsTableProps {
  specs: ProductSpec[];
}

export default function SpecsTable({ specs }: SpecsTableProps) {
  return (
    <div className="overflow-hidden rounded-sm border border-[var(--border)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--border)] bg-stone-mid">
            <th className="px-5 py-3 text-left font-mono text-[10px] uppercase tracking-[0.2em] text-travertin">
              Caractéristique
            </th>
            <th className="px-5 py-3 text-left font-mono text-[10px] uppercase tracking-[0.2em] text-travertin">
              Valeur
            </th>
          </tr>
        </thead>
        <tbody>
          {specs.map((spec, index) => (
            <tr
              key={index}
              className={`border-b border-[var(--border)] last:border-b-0 ${
                index % 2 === 0 ? "bg-stone-dark" : "bg-stone-mid/50"
              }`}
            >
              <td className="px-5 py-3 font-medium text-[var(--text-main)]">
                {spec.label}
              </td>
              <td className="px-5 py-3 text-[var(--text-muted)]">
                {spec.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
