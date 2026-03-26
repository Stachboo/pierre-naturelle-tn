# Pierre Naturelle Tunisienne — Site E-Commerce Premium

Site vitrine et e-commerce pour un fournisseur direct de pierre naturelle tunisienne.
Trois produits phares : **Travertin Kadhel**, **Marbre de Thala**, **Gris Foussana**.

## Stack Technique

- **Next.js 14** — App Router, SSR/SSG, TypeScript strict
- **Tailwind CSS** — Design system "Minéral Luxe" personnalisé
- **Google Fonts** — Cormorant Garamond, DM Sans, DM Mono
- **Resend** — Envoi des formulaires (devis, échantillons, contact)
- **Vercel** — Hébergement production

## Installation locale

```bash
# Cloner le repo
git clone https://github.com/VOTRE-USERNAME/pierre-naturelle-tn.git
cd pierre-naturelle-tn

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

Le site est accessible sur [http://localhost:3000](http://localhost:3000).

## Variables d'environnement

Créer un fichier `.env.local` à la racine :

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Sans cette clé, les formulaires fonctionnent en mode dév (les données sont loguées en console).

## Structure du projet

```
pierre-naturelle-tn/
├── app/
│   ├── layout.tsx              # Layout global, nav, footer, meta
│   ├── page.tsx                # Page d'accueil
│   ├── globals.css             # Variables CSS, design tokens
│   ├── sitemap.ts              # Sitemap XML dynamique
│   ├── robots.ts               # Robots.txt
│   ├── og/route.tsx            # Images Open Graph dynamiques
│   ├── produits/
│   │   ├── page.tsx            # Catalogue général
│   │   ├── travertin-kadhel/   # Fiche Travertin
│   │   ├── marbre-thala/       # Fiche Marbre Thala
│   │   └── gris-foussana/      # Fiche Gris Foussana
│   ├── guide-pierre-naturelle/
│   │   ├── page.tsx            # Index blog SEO
│   │   └── [slug]/page.tsx     # Articles dynamiques
│   ├── devis/                  # Formulaire multi-étapes
│   ├── echantillons/           # Commande d'échantillons
│   ├── a-propos/               # Histoire & carrières
│   ├── contact/                # Formulaire contact
│   └── api/                    # Routes API (devis, échantillons, contact)
├── components/
│   ├── ui/                     # Button, Badge, SpecsTable, Breadcrumb
│   ├── layout/                 # Header, Footer, WhatsAppButton
│   ├── home/                   # Hero, ProductsShowcase, WhyUs, Stats, CTA
│   └── product/                # ProductGallery, FinishSelector, ProductPage
├── data/
│   ├── products.ts             # Données des 3 pierres
│   └── blog.ts                 # Contenu des 5 articles SEO
├── DECISIONS.md                # Journal des décisions techniques
└── README.md
```

## Déploiement sur Vercel

### 1. Push sur GitHub

```bash
git init
git add .
git commit -m "feat: site pierre naturelle tunisienne — version initiale"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/pierre-naturelle-tn.git
git push -u origin main
```

### 2. Déployer sur Vercel

1. Aller sur [vercel.com](https://vercel.com)
2. Cliquer "New Project"
3. Importer le repo GitHub `pierre-naturelle-tn`
4. Framework Preset : **Next.js** (détecté automatiquement)
5. Ajouter la variable d'environnement `RESEND_API_KEY`
6. Cliquer "Deploy"

Le site sera live en 2-3 minutes.

### 3. Domaine personnalisé (optionnel)

Dans les settings Vercel du projet > Domains > Ajouter votre domaine.

## Personnalisation

### Remplacer les images placeholder

Les images sont des placeholders CSS (gradients). Pour les remplacer :

1. Ajouter vos photos dans `/public/images/`
2. Utiliser le composant `next/image` dans les composants produits
3. Les gradients sont définis dans `data/products.ts` (champ `placeholderGradient`)

### Modifier le numéro WhatsApp

Dans `components/layout/WhatsAppButton.tsx`, remplacer `+216XXXXXXXX` par votre numéro.

### Modifier l'email de réception

Dans les fichiers `app/api/*/route.ts`, remplacer `contact@pierre-naturelle-tn.com`.

## SEO — URLs prioritaires pour Google Search Console

1. `https://pierre-naturelle-tn.com/` — Page d'accueil
2. `https://pierre-naturelle-tn.com/produits/travertin-kadhel/` — Fiche Travertin
3. `https://pierre-naturelle-tn.com/produits/marbre-thala/` — Fiche Marbre Thala
4. `https://pierre-naturelle-tn.com/produits/gris-foussana/` — Fiche Gris Foussana
5. `https://pierre-naturelle-tn.com/guide-pierre-naturelle/` — Index du guide
