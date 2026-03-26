/* ===========================================
   Stats — Chiffres clés en ligne
   =========================================== */

import { stats } from "@/data/products";

export default function Stats() {
  return (
    <section className="section-border py-section-mobile lg:py-section" aria-label="Chiffres clés">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              {/* Valeur numérique */}
              <span className="font-display text-display-lg font-light text-travertin">
                {stat.value}
              </span>

              {/* Libellé en mono */}
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--text-muted)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
