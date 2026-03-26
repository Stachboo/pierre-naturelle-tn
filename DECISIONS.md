# Journal des Decisions Techniques

Ce document trace les choix techniques majeurs du projet Pierre Naturelle TN, avec le contexte et la justification de chaque decision.

---

## Decision 1 : Next.js 14 avec App Router

**Contexte** : Le site vitrine necessite un excellent referencement naturel (SEO) et des performances optimales pour convertir les visiteurs en prospects.

**Choix** : Next.js 14 avec App Router, utilisant le SSR et le SSG selon les pages.

**Raison** : Next.js 14 avec App Router est recommande dans le rapport initial. Le rendu cote serveur (SSR) et la generation statique (SSG) offrent un SEO optimal avec des pages pre-rendues, des meta tags dynamiques et un temps de chargement minimal. L'App Router permet egalement l'utilisation des Server Components pour reduire le JavaScript envoye au client.

---

## Decision 2 : TypeScript strict

**Contexte** : Le projet doit etre maintenable et fiable, meme lorsqu'il sera repris par d'autres developpeurs.

**Choix** : TypeScript en mode strict active dans `tsconfig.json`.

**Raison** : Le mode strict detecte les erreurs a la compilation plutot qu'a l'execution. Cela ameliore la fiabilite du code, facilite le refactoring et sert de documentation vivante grace au typage explicite des props, des donnees produits et des reponses API.

---

## Decision 3 : Tailwind CSS avec design tokens custom

**Contexte** : Le site doit refleter une identite visuelle haut de gamme coherente avec le positionnement "pierre naturelle de luxe".

**Choix** : Tailwind CSS avec une palette de design tokens personnalisee "Mineral Luxe" definie dans le rapport.

**Raison** : Tailwind CSS permet un developpement rapide avec des classes utilitaires tout en garantissant la coherence visuelle via les tokens custom (couleurs, espacements, typographies). La palette "Mineral Luxe" est configuree directement dans `tailwind.config.ts`, ce qui centralise l'identite visuelle en un seul fichier.

---

## Decision 4 : Google Fonts via next/font

**Contexte** : La typographie est essentielle pour l'image de marque, mais les appels externes aux serveurs de polices penalisent les performances.

**Choix** : Chargement des polices Google via le module `next/font/google`.

**Raison** : `next/font` telecharge les polices au moment du build et les sert localement, eliminant les appels reseau bloquants vers Google Fonts. Cela ameliore le Core Web Vital LCP (Largest Contentful Paint) et garantit la conformite RGPD en evitant les requetes vers des serveurs tiers.

---

## Decision 5 : Resend pour l'envoi d'emails

**Contexte** : Le formulaire de devis doit envoyer des emails de notification au proprietaire du site.

**Choix** : Resend comme service d'envoi d'emails, plutot que Nodemailer.

**Raison** : Resend est une alternative moderne, API-first, parfaitement compatible avec les fonctions serverless de Vercel. Contrairement a Nodemailer qui necessite une connexion SMTP persistante (problematique en serverless), Resend fonctionne via de simples appels HTTP. L'integration est minimale et la fiabilite excellente.

---

## Decision 6 : Blog en donnees TypeScript plutot que MDX

**Contexte** : Le site inclut un blog pour le SEO et le content marketing. Il faut choisir le format de stockage des articles.

**Choix** : Articles de blog stockes comme objets TypeScript dans des fichiers `.ts`, plutot qu'en MDX.

**Raison** : Cette approche evite la dependance `@next/mdx` et sa configuration complexe. Les donnees TypeScript sont plus simples a deployer, le contenu SEO (meta descriptions, titres) est integre directement dans les objets, et le typage garantit la coherence de la structure des articles. Le compromis est l'absence de formatage riche dans le contenu, acceptable pour un site vitrine.

---

## Decision 7 : Placeholders CSS pour les images

**Contexte** : Le client n'a pas encore fourni les photos de ses pierres naturelles. Le site doit etre fonctionnel en attendant.

**Choix** : Utilisation de gradients CSS representant la couleur dominante de chaque type de pierre comme placeholders.

**Raison** : Les gradients CSS ne necessitent aucun fichier image, se chargent instantanement et donnent un apercu visuel coherent du rendu final. Le client pourra remplacer ces placeholders par ses propres photos sans modifier la structure du code. Cette approche evite d'utiliser des photos generiques qui pourraient induire en erreur.

---

## Decision 8 : Composant ProductPage partage

**Contexte** : Le site presente trois produits principaux (travertin, marbre, gres) avec des fiches produits de structure identique.

**Choix** : Un seul composant `ProductPage` partage entre les trois fiches produits, alimente par des donnees differentes.

**Raison** : Cela evite la duplication de code entre les trois pages produits. Un seul point de maintenance signifie que toute amelioration du design ou correction de bug s'applique automatiquement aux trois fiches. Les donnees specifiques a chaque pierre sont separees dans des fichiers de donnees dedies.

---

## Decision 9 : Formulaire de devis multi-etapes

**Contexte** : Le formulaire de demande de devis est le principal point de conversion du site. Son taux de completion est critique.

**Choix** : Formulaire divise en plusieurs etapes (type de pierre, surface, coordonnees) plutot qu'un formulaire unique long.

**Raison** : Les formulaires multi-etapes ont un taux de conversion plus eleve que les formulaires longs. Chaque etape est courte et non intimidante, l'utilisateur s'engage progressivement (effet de commitment), et une barre de progression donne une visibilite sur l'avancement. L'UX est nettement meilleure, surtout sur mobile.

---

## Decision 10 : API routes avec fallback console.log

**Contexte** : Les developpeurs doivent pouvoir travailler sur le formulaire de devis sans configurer un service d'email.

**Choix** : Les routes API verifient la presence de `RESEND_API_KEY`. Si absente, les donnees du formulaire sont affichees dans `console.log` au lieu d'envoyer un email.

**Raison** : Cela permet le developpement local sans aucune configuration email. Le formulaire reste entierement fonctionnel et testable. En production, il suffit d'ajouter la variable d'environnement pour activer l'envoi reel. Aucun code conditionnel complexe n'est necessaire.

---

## Decision 11 : Open Graph image dynamique via next/og

**Contexte** : Le partage sur les reseaux sociaux necessite des images Open Graph pour un rendu attractif.

**Choix** : Generation dynamique des images OG via `next/og` (ImageResponse) plutot que des images statiques.

**Raison** : `next/og` genere les images a la volee avec le titre et la description de chaque page. Cela evite de creer et maintenir des images statiques pour chaque page. Les images sont automatiquement coherentes avec l'identite visuelle et se mettent a jour si le contenu change.

---

## Decision 12 : Pas de page /realisations pour l'instant

**Contexte** : Une page de realisations (portfolio) est prevue dans l'architecture du site.

**Choix** : La page n'est pas implementee avec du contenu. Un placeholder est cree mais sans contenu fictif.

**Raison** : Une page de realisations necessite de vraies photos des projets du client. Utiliser des photos fictives ou generiques nuirait a la credibilite du site. Le placeholder permet au client de voir ou la page s'integre dans la navigation, et le contenu sera ajoute lorsque les photos seront disponibles.

---

## Decision 13 : Pas de page /mentions-legales ni /politique-confidentialite

**Contexte** : Les pages legales sont obligatoires pour un site commercial en Tunisie et pour la conformite RGPD si le site cible l'Europe.

**Choix** : Ces pages ne sont pas creees dans cette version du site.

**Raison** : Le contenu juridique (raison sociale, numero de registre de commerce, politique de traitement des donnees) doit etre fourni par le client ou redige par un professionnel du droit. Creer ces pages avec du contenu fictif serait trompeur et potentiellement illegal. Des liens en footer sont prevus pour les integrer des que le contenu sera disponible.
