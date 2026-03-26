/* ============================================
   Données centralisées des 3 pierres naturelles
   ============================================ */

export interface ProductFinish {
  id: string;
  name: string;
  description: string;
  /** Couleur CSS pour le placeholder de l'image */
  placeholderColor: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  origin: string;
  region: string;
  tagline: string;
  description: string;
  longDescription: string;
  /** Gradient CSS pour le placeholder d'image */
  placeholderGradient: string;
  /** Couleur dominante du produit */
  dominantColor: string;
  finishes: ProductFinish[];
  specs: ProductSpec[];
  formats: string[];
  usages: string[];
  usageDescription: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const products: Product[] = [
  {
    id: "travertin-kadhel",
    slug: "travertin-kadhel",
    name: "Travertin Kadhel",
    shortName: "Travertin",
    origin: "Carrières Kadhel — Tunisie",
    region: "Kadhel",
    tagline: "La chaleur de la Méditerranée en pierre",
    description:
      "Pierre calcaire sédimentaire aux cavités naturelles caractéristiques. Disponible en Beige (Ben Aissa) et Gris (Ben Sassi).",
    longDescription:
      "Le Travertin Kadhel est une pierre calcaire sédimentaire extraite des carrières de Kadhel en Tunisie. Ses cavités naturelles caractéristiques lui confèrent un aspect unique et authentique, prisé par les architectes du monde entier. Disponible en deux variantes — Beige (Ben Aissa) aux tonalités chaudes dorées et Gris (Ben Sassi) aux nuances plus sobres — cette pierre incarne l'élégance méditerranéenne. Chaque dalle raconte l'histoire géologique millénaire de la région tunisienne, offrant un revêtement vivant et intemporel pour les espaces les plus exigeants.",
    placeholderGradient: "linear-gradient(135deg, #c4a472 0%, #a8835a 50%, #d4b48a 100%)",
    dominantColor: "#c4a472",
    finishes: [
      {
        id: "poli",
        name: "Poli",
        description: "Surface lisse et brillante, révèle les veines et couleurs profondes de la pierre.",
        placeholderColor: "#d4b88a",
      },
      {
        id: "adouci",
        name: "Adouci",
        description: "Finition satinée douce au toucher, aspect naturel et élégant.",
        placeholderColor: "#c9a878",
      },
      {
        id: "brosse",
        name: "Brossé",
        description: "Texture légèrement rugueuse, antidérapante, idéale pour l'extérieur.",
        placeholderColor: "#b89868",
      },
      {
        id: "vieilli",
        name: "Vieilli",
        description: "Aspect patiné et authentique, évoque la pierre ancienne des monuments méditerranéens.",
        placeholderColor: "#a88858",
      },
    ],
    specs: [
      { label: "Norme de référence", value: "DIN 18516" },
      { label: "Porosité", value: "Élevée (cavités naturelles)" },
      { label: "Poids spécifique", value: "~2,55 g/cm³" },
      { label: "Résistance compression", value: "Bonne" },
      { label: "Résistance gel", value: "À traiter (hydrofuge recommandé)" },
      { label: "Type", value: "Pierre calcaire sédimentaire" },
    ],
    formats: ["30×60 cm", "40×60 cm", "Opus Romain", "Sur mesure"],
    usages: [
      "Plages de piscine",
      "Terrasses extérieures",
      "Salles de bain luxe",
      "Halls d'entrée",
      "Abords de cheminée",
      "Murs intérieurs",
      "Projets hôteliers méditerranéens",
    ],
    usageDescription: "Idéal pour les espaces intérieurs et extérieurs recherchant une ambiance chaleureuse et méditerranéenne. Particulièrement adapté aux plages de piscine et terrasses grâce à sa surface naturellement antidérapante en finition brossée.",
    seo: {
      title: "Travertin Kadhel Tunisie — Dalles Beige & Gris | Fournisseur Direct Carrière",
      description:
        "Travertin Kadhel tunisien, disponible en beige et gris. Finitions polies, brossées, vieillies. Formats 30×60, 40×60, Opus Romain. Échantillon gratuit.",
      keywords: ["travertin tunisie", "travertin kadhel", "travertin beige", "travertin piscine", "travertin terrasse"],
    },
  },
  {
    id: "marbre-thala",
    slug: "marbre-thala",
    name: "Marbre de Thala",
    shortName: "Marbre Thala",
    origin: "Carrières de Thala — Tunisie Centrale",
    region: "Thala",
    tagline: "La noblesse du marbre tunisien",
    description:
      "Pierre marbrière compacte et peu poreuse. Beige impérial, Beige royal, Gris Thala. Résistance DIN certifiée.",
    longDescription:
      "Le Marbre de Thala est une pierre marbrière d'exception extraite des carrières de Thala, au cœur de la Tunisie. Reconnue internationalement pour sa compacité remarquable et sa faible porosité, cette pierre se décline en trois variantes distinctes : Beige Impérial aux nuances chaudes et profondes, Beige Royal à la luminosité incomparable, et Gris Thala à l'élégance contemporaine. Conforme aux normes DIN les plus strictes, le Marbre de Thala offre une résistance exceptionnelle qui en fait le choix privilégié des architectes pour les sols, escaliers et plans de travail haut de gamme.",
    placeholderGradient: "linear-gradient(135deg, #d4c4a0 0%, #b8a882 50%, #c8b890 100%)",
    dominantColor: "#d4c4a0",
    finishes: [
      {
        id: "poli",
        name: "Poli",
        description: "Brillance miroir qui sublime les veinures naturelles du marbre.",
        placeholderColor: "#ddd0b0",
      },
      {
        id: "flamme",
        name: "Flammé",
        description: "Surface texturée par flamme, antidérapante et résistante.",
        placeholderColor: "#c8b898",
      },
      {
        id: "brosse",
        name: "Brossé",
        description: "Aspect satiné naturel, toucher doux et élégant.",
        placeholderColor: "#c0b090",
      },
      {
        id: "sable",
        name: "Sablé",
        description: "Finition mate et granuleuse, parfaite pour l'extérieur.",
        placeholderColor: "#b8a888",
      },
    ],
    specs: [
      { label: "Norme de référence", value: "DIN (pierre marbrière)" },
      { label: "Porosité", value: "4 – 4,5 %" },
      { label: "Poids spécifique", value: "2,67 g/cm³" },
      { label: "Résistance compression", value: "420–1100 kg/cm²" },
      { label: "Résistance gel", value: "Médiocre (RI DIN) — usage intérieur privilégié" },
      { label: "Type", value: "Pierre marbrière compacte" },
    ],
    formats: ["30×30 cm", "30×60 cm", "40×40 cm", "60×60 cm", "Sur mesure"],
    usages: [
      "Sols de séjour",
      "Escaliers habillés",
      "Plans de travail cuisine",
      "Salles de bain premium",
      "Revêtements muraux",
      "Colonnes décoratives",
      "Cheminées sculptées",
    ],
    usageDescription: "Le choix par excellence pour les espaces intérieurs nobles. Sa résistance à la compression exceptionnelle le destine aux escaliers et plans de travail. Usage extérieur déconseillé sans traitement spécifique en raison de sa sensibilité au gel.",
    seo: {
      title: "Marbre de Thala — Pierre Marbrière Beige & Gris | Prix Direct Carrière",
      description:
        "Marbre Thala beige impérial, royal et gris. Pierre tunisienne conforme normes DIN. Sol, mur, escalier, plan de travail. Devis gratuit, export international.",
      keywords: ["marbre thala", "marbre beige tunisie", "marbre tunisien", "marbre thala prix", "marbre thala caractéristiques"],
    },
  },
  {
    id: "gris-foussana",
    slug: "gris-foussana",
    name: "Gris Foussana",
    shortName: "Gris Foussana",
    origin: "Carrières de Foussana — Kasserine",
    region: "Foussana, Kasserine",
    tagline: "La force brute de la pierre tunisienne",
    description:
      "Marbre gris naturel homogène, extrêmement résistant aux intempéries. Idéal pour les façades, piscines, espaces extérieurs.",
    longDescription:
      "Le Gris Foussana est un marbre gris naturel d'une homogénéité remarquable, extrait des carrières de Foussana dans la région de Kasserine. Sa résistance exceptionnelle aux intempéries et sa densité élevée en font la pierre de prédilection pour les applications extérieures exigeantes : façades d'immeubles, abords de piscines, espaces commerciaux à fort passage. Son esthétique contemporaine — un gris sobre et élégant — séduit les architectes qui recherchent un matériau noble capable de résister au temps et aux éléments, sans jamais sacrifier l'élégance.",
    placeholderGradient: "linear-gradient(135deg, #8a8680 0%, #6a6660 50%, #9a9690 100%)",
    dominantColor: "#8a8680",
    finishes: [
      {
        id: "poli",
        name: "Poli",
        description: "Surface lisse et brillante aux reflets gris profonds.",
        placeholderColor: "#9a9690",
      },
      {
        id: "flamme",
        name: "Flammé",
        description: "Texture résistante et antidérapante, idéale pour les façades et sols extérieurs.",
        placeholderColor: "#7a7670",
      },
      {
        id: "brosse",
        name: "Brossé",
        description: "Aspect naturel et velouté, polyvalent en intérieur et extérieur.",
        placeholderColor: "#8a8680",
      },
      {
        id: "sable",
        name: "Sablé",
        description: "Finition mate et robuste, résistance maximale aux intempéries.",
        placeholderColor: "#7a7670",
      },
    ],
    specs: [
      { label: "Norme de référence", value: "DIN 18516" },
      { label: "Porosité", value: "Faible" },
      { label: "Poids spécifique", value: "2,65 g/cm³" },
      { label: "Résistance compression", value: "Très élevée" },
      { label: "Résistance gel", value: "Bonne" },
      { label: "Type", value: "Marbre gris naturel" },
    ],
    formats: ["30×60 cm", "40×40 cm", "60×60 cm", "Sur mesure"],
    usages: [
      "Façades d'immeuble",
      "Revêtements extérieurs",
      "Piscines & abords",
      "Cuisines modernes",
      "Salles de bain contemporaines",
      "Espaces commerciaux",
      "Hôtels & lobbies",
    ],
    usageDescription: "La pierre la plus polyvalente du catalogue. Sa résistance au gel et aux intempéries la rend parfaite pour toute application extérieure. En intérieur, son gris contemporain apporte une touche de modernité sobre et raffinée.",
    seo: {
      title: "Gris Foussana — Marbre Gris Tunisien | Revêtement Sol & Façade",
      description:
        "Marbre Gris Foussana de Kasserine, idéal pour sols, façades et espaces extérieurs. Résistance DIN certifiée. Finitions polies, flammées. Fournisseur direct.",
      keywords: ["gris foussana", "marbre gris tunisie", "marbre gris foussana prix", "pierre grise façade", "marbre foussana"],
    },
  },
];

/* Fonction utilitaire pour récupérer un produit par slug */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/* Données pour les statistiques de la page d'accueil */
export const stats = [
  { value: "25+", label: "Années d'expérience" },
  { value: "15", label: "Pays exportés" },
  { value: "500K+", label: "m² livrés" },
  { value: "3", label: "Carrières actives" },
];

/* Données pour la section "Pourquoi nous" */
export const whyUsReasons = [
  {
    title: "Direct Carrière",
    description: "Zéro intermédiaire. Nos pierres vont de la carrière à votre projet, sans surcoût ni délai inutile.",
    icon: "quarry",
  },
  {
    title: "Expertise Technique",
    description: "Données géotechniques conformes aux normes DIN. Conseils personnalisés sur les finitions et usages.",
    icon: "expertise",
  },
  {
    title: "Qualité Certifiée",
    description: "Chaque lot est contrôlé selon les normes DIN allemandes. Traçabilité complète de la carrière à la livraison.",
    icon: "quality",
  },
  {
    title: "Export International",
    description: "Livraison maîtrisée dans plus de 15 pays. Logistique maritime et terrestre optimisée.",
    icon: "export",
  },
];
