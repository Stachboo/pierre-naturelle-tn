/* ============================================
   Données du blog — Articles guide pierre naturelle
   Contenu SEO en français, structuré en HTML
   ============================================ */

/** Interface d'un article de blog */
export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  /** Contenu de l'article en HTML (h2, h3, p, ul/li) */
  content: string;
  /** Date de publication ISO */
  publishedAt: string;
  /** Temps de lecture estimé en minutes */
  readingTime: number;
  /** Mots-clés pour le référencement */
  keywords: string[];
  /** Données SEO pour les balises meta */
  seo: {
    title: string;
    description: string;
  };
}

/** Liste complète des articles du guide */
export const blogArticles: BlogArticle[] = [
  /* ─────────────── Article 1 : Travertin Tunisien ─────────────── */
  {
    slug: "travertin-tunisien",
    title: "Le Travertin Tunisien : Guide Complet d'une Pierre Millénaire",
    excerpt:
      "Découvrez le travertin tunisien, pierre calcaire d'exception utilisée depuis l'Antiquité. Origines géologiques, variétés, avantages et comparaison avec le travertin turc.",
    publishedAt: "2025-11-15",
    readingTime: 9,
    keywords: ["travertin tunisie", "travertin tunisien", "pierre travertin"],
    seo: {
      title: "Le Travertin Tunisien : Guide Complet — Pierre Naturelle Tunisienne",
      description:
        "Guide complet du travertin tunisien : origines géologiques, variétés beige et gris, avantages techniques, comparaison avec le travertin turc. Tout savoir avant d'acheter.",
    },
    content: `
      <h2>Qu'est-ce que le travertin ?</h2>
      <p>Le travertin est une roche sédimentaire calcaire formée par le dépôt de carbonate de calcium issu de sources chaudes et de rivières souterraines. Cette pierre naturelle se distingue par sa texture unique, parsemée de petites cavités caractéristiques qui lui confèrent un aspect à la fois brut et élégant. Utilisé depuis l'Antiquité romaine — le Colisée en est l'exemple le plus célèbre — le travertin reste aujourd'hui l'un des matériaux les plus prisés en architecture et en décoration d'intérieur.</p>
      <p>Sa formation géologique s'étend sur des millions d'années. L'eau chargée en dioxyde de carbone dissout le calcaire des couches profondes, puis en remontant vers la surface, elle libère le CO₂ et dépose progressivement le carbonate de calcium. Ce processus naturel crée des strates successives qui donnent au travertin ses veines et ses nuances caractéristiques.</p>

      <h2>L'origine géologique du travertin en Tunisie</h2>
      <p>La Tunisie possède des gisements de travertin d'une qualité remarquable, principalement situés dans la dorsale tunisienne, une chaîne montagneuse qui traverse le pays du nord-est au sud-ouest. Les carrières les plus réputées se trouvent dans la région de Kadhel, au centre-ouest du pays, où les conditions géologiques ont favorisé la formation d'un travertin dense, homogène et aux teintes chaleureuses.</p>
      <p>Les gisements tunisiens bénéficient d'une géologie particulière. La présence de sources thermales riches en minéraux, combinée à un climat semi-aride, a créé des conditions optimales pour la formation de couches de travertin épaisses et régulières. Contrairement à certains gisements turcs ou italiens, le travertin tunisien présente une structure plus compacte, avec moins de cavités ouvertes, ce qui facilite son utilisation sans rebouchage systématique.</p>
      <p>Les réserves tunisiennes sont estimées à plusieurs millions de mètres cubes, garantissant un approvisionnement stable pour les décennies à venir. Les carrières sont exploitées selon des méthodes modernes qui respectent l'environnement tout en assurant une extraction efficace des blocs.</p>

      <h2>Les variétés de travertin tunisien</h2>
      <h3>Le travertin beige classique</h3>
      <p>C'est la variété la plus demandée. Sa teinte varie du beige clair au beige doré, avec des veines discrètes dans les tons crème et noisette. Ce travertin s'adapte à tous les styles d'intérieur, du classique au contemporain. Sa luminosité naturelle en fait un choix idéal pour les pièces de vie, les halls d'entrée et les espaces commerciaux haut de gamme.</p>
      <p>La palette de beige du travertin tunisien est particulièrement stable. Contrairement à certaines variétés importées qui présentent des écarts de teinte importants d'un lot à l'autre, le travertin de Kadhel offre une constance chromatique appréciée des architectes et des poseurs.</p>

      <h3>Le travertin gris argenté</h3>
      <p>Plus rare et plus recherché, le travertin gris tunisien présente des nuances allant du gris perle au gris anthracite. Ses veines plus marquées lui confèrent un caractère affirmé, idéal pour les projets d'architecture contemporaine. Cette variété est souvent utilisée en contraste avec le travertin beige pour créer des motifs géométriques au sol ou en parement mural.</p>

      <h3>Le travertin noce (noyer)</h3>
      <p>Cette variété se distingue par ses tons brun chaud, rappelant la couleur du bois de noyer. Son aspect chaleureux en fait un excellent choix pour les salons, les salles de bain et les espaces extérieurs protégés. Le travertin noce tunisien est apprécié pour sa capacité à réchauffer visuellement un espace sans l'assombrir.</p>

      <h2>Avantages techniques du travertin tunisien</h2>
      <p>Au-delà de son esthétique, le travertin tunisien offre des performances techniques remarquables qui en font un matériau de construction de premier choix.</p>
      <ul>
        <li><strong>Résistance mécanique</strong> — Avec une résistance à la compression comprise entre 60 et 80 MPa selon la variété, le travertin tunisien supporte aisément les charges d'un revêtement de sol résidentiel ou commercial.</li>
        <li><strong>Isolation thermique</strong> — Sa porosité naturelle lui confère d'excellentes propriétés isolantes. En été, un sol en travertin reste frais au toucher ; en hiver, il conserve la chaleur du chauffage au sol.</li>
        <li><strong>Résistance au gel</strong> — Les tests de gel-dégel réalisés selon les normes européennes EN 12371 confirment que le travertin tunisien résiste à plus de 50 cycles sans altération significative, ce qui le rend apte à une utilisation en extérieur sous nos latitudes.</li>
        <li><strong>Antidérapant naturel</strong> — En finition brossée ou vieillie, le travertin offre un coefficient de glissance R11, adapté aux plages de piscine, aux terrasses et aux salles de bain.</li>
        <li><strong>Durabilité</strong> — Correctement entretenu, un revêtement en travertin conserve sa beauté pendant des générations. De nombreux monuments historiques en témoignent.</li>
      </ul>

      <h2>Comparaison avec le travertin turc</h2>
      <p>La Turquie est le premier producteur mondial de travertin, avec des carrières immenses à Denizli et Afyon. Comment le travertin tunisien se positionne-t-il face à cette concurrence ?</p>
      <p>Sur le plan de la qualité, le travertin tunisien se distingue par sa densité supérieure. Là où certains travertins turcs présentent de nombreuses cavités ouvertes nécessitant un rebouchage à la résine, le travertin de Kadhel affiche une structure plus compacte qui simplifie la pose et réduit les coûts de préparation.</p>
      <p>En termes de palette chromatique, le travertin tunisien offre des teintes plus chaudes et plus homogènes. Le beige tunisien tire vers le doré, tandis que le beige turc tend davantage vers le blanc crème. C'est une question de goût, mais la constance des teintes tunisiennes est un avantage logistique indéniable pour les grands projets.</p>
      <p>Côté prix, le travertin tunisien se positionne de manière très compétitive. La proximité géographique avec l'Europe et le Maghreb, combinée à des coûts d'extraction maîtrisés, permet de proposer un excellent rapport qualité-prix, souvent 15 à 25 % inférieur au travertin turc de qualité équivalente.</p>

      <h2>Applications recommandées</h2>
      <p>Le travertin tunisien convient à de nombreuses applications, tant en intérieur qu'en extérieur :</p>
      <ul>
        <li><strong>Revêtement de sol intérieur</strong> — Salon, hall, cuisine, couloir. Privilégiez la finition adoucie ou polie pour un entretien facile.</li>
        <li><strong>Salle de bain</strong> — Murs et sol. Optez pour une finition brossée et appliquez un hydrofuge pour protéger la pierre de l'humidité.</li>
        <li><strong>Terrasse et plage de piscine</strong> — La finition vieillie ou brossée assure une adhérence optimale. Le travertin reste agréable pieds nus même en plein soleil.</li>
        <li><strong>Parement mural</strong> — En opus romain ou en dalles régulières, le travertin habille les façades et les murs intérieurs avec élégance.</li>
        <li><strong>Escaliers</strong> — Les marches en travertin apportent noblesse et durabilité. Prévoyez un nez de marche antidérapant.</li>
      </ul>

      <h2>Conseils d'achat</h2>
      <p>Avant de commander votre travertin tunisien, voici quelques recommandations essentielles. Demandez systématiquement des échantillons pour vérifier la teinte et la texture. Prévoyez une marge de 10 à 15 % de matière supplémentaire pour les coupes et les pertes. Assurez-vous que le fournisseur garantit la provenance et fournit les fiches techniques conformes aux normes européennes. Enfin, privilégiez un fournisseur qui propose un accompagnement technique, du choix de la finition jusqu'à la livraison sur chantier.</p>
    `,
  },

  /* ─────────────── Article 2 : Marbre de Thala ─────────────── */
  {
    slug: "marbre-thala-caracteristiques",
    title: "Marbre de Thala : Caractéristiques, Finitions et Usages",
    excerpt:
      "Tout savoir sur le marbre de Thala : histoire des carrières, propriétés techniques, variantes de couleur et conseils d'utilisation pour vos projets de revêtement.",
    publishedAt: "2025-12-02",
    readingTime: 10,
    keywords: ["marbre thala", "marbre tunisien", "marbre beige"],
    seo: {
      title: "Marbre de Thala : Caractéristiques et Usages — Pierre Naturelle Tunisienne",
      description:
        "Découvrez le marbre de Thala : histoire des carrières tunisiennes, propriétés techniques certifiées DIN, 3 variantes de couleur, finitions et conseils d'entretien.",
    },
    content: `
      <h2>Les carrières de Thala : un héritage millénaire</h2>
      <p>Thala est une ville du centre-ouest de la Tunisie, nichée dans les contreforts de la dorsale tunisienne à environ 250 kilomètres au sud-ouest de Tunis. Cette région est connue depuis l'époque romaine pour la qualité exceptionnelle de son marbre. Les vestiges archéologiques de Thuburbo Majus et de Dougga, classés au patrimoine mondial de l'UNESCO, témoignent de l'utilisation ancienne de cette pierre dans la construction de temples, de thermes et de villas patriciennes.</p>
      <p>Aujourd'hui, les carrières de Thala constituent l'un des gisements de marbre les plus importants du bassin méditerranéen. L'exploitation moderne a débuté dans les années 1970, avec l'introduction de techniques de sciage au fil diamanté qui permettent une extraction précise et respectueuse du gisement. Les carrières s'étendent sur plusieurs kilomètres et produisent annuellement des milliers de mètres cubes de blocs bruts destinés à l'exportation et à la transformation locale.</p>
      <p>Le marbre de Thala est reconnu internationalement. Il a été utilisé dans de nombreux projets prestigieux : hôtels cinq étoiles au Moyen-Orient, ambassades en Europe, centres commerciaux en Afrique du Nord et résidences privées de luxe à travers le monde.</p>

      <h2>Propriétés techniques du marbre de Thala</h2>
      <p>Le marbre de Thala est une roche métamorphique composée principalement de calcite recristallisée. Ses propriétés physiques et mécaniques ont été certifiées selon les normes DIN (Deutsches Institut für Normung), référence internationale en matière de pierre naturelle.</p>
      <ul>
        <li><strong>Masse volumique apparente</strong> — 2 680 à 2 720 kg/m³ (norme DIN 52102). Cette densité élevée garantit une résistance mécanique supérieure et une faible porosité.</li>
        <li><strong>Résistance à la compression</strong> — 90 à 130 MPa (norme DIN 52105). Le marbre de Thala se situe dans la tranche haute des marbres commerciaux, ce qui le rend adapté aux sols à fort trafic.</li>
        <li><strong>Porosité</strong> — 0,3 à 0,8 % (norme DIN 52103). Cette très faible porosité limite l'absorption d'eau et réduit considérablement les risques de taches.</li>
        <li><strong>Résistance à l'usure</strong> — Abrasion inférieure à 5 mm (norme DIN 52108, test Böhme). Un résultat excellent qui confirme l'aptitude du marbre de Thala au revêtement de sol.</li>
        <li><strong>Résistance à la flexion</strong> — 12 à 18 MPa (norme DIN 52112). Ce paramètre est crucial pour les escaliers, les plans de travail et les appuis de fenêtre.</li>
        <li><strong>Coefficient de dilatation thermique</strong> — 5 à 8 × 10⁻⁶ /°C. Compatible avec les systèmes de chauffage au sol.</li>
      </ul>

      <h2>Les trois variantes de couleur</h2>
      <h3>Thala Beige Royal</h3>
      <p>C'est la variante la plus emblématique et la plus demandée du marbre de Thala. Sa teinte beige crème, uniforme et lumineuse, est parcourue de fines veines dorées qui lui confèrent une noblesse naturelle. Le Thala Beige Royal est le choix privilégié pour les halls d'hôtels, les salons de réception et les espaces commerciaux qui recherchent une atmosphère à la fois chaleureuse et raffinée.</p>
      <p>En finition polie miroir, cette variante reflète la lumière de manière subtile et agrandit visuellement les espaces. En finition adoucie, elle offre un toucher satiné et une résistance accrue aux micro-rayures du quotidien.</p>

      <h3>Thala Gris Nacré</h3>
      <p>Cette variante se distingue par ses nuances gris perle à gris bleuté, traversées de veines blanches et beige clair. Le Thala Gris Nacré apporte une touche contemporaine aux intérieurs, en particulier lorsqu'il est associé à du mobilier en bois foncé ou en métal noir. Il est souvent utilisé pour les salles de bain, les cuisines et les espaces de travail où l'on recherche une ambiance sobre et élégante.</p>
      <p>Sa résistance à l'humidité et sa facilité d'entretien en font un excellent candidat pour les plans de travail de cuisine, à condition d'appliquer un traitement hydrofuge adapté.</p>

      <h3>Thala Doré Veiné</h3>
      <p>Variante la plus rare, le Thala Doré Veiné présente un fond beige doré intense, rehaussé de veines ocre et caramel qui dessinent des motifs naturels uniques. Chaque dalle est une pièce singulière, ce qui en fait un matériau de choix pour les projets d'exception où l'on recherche un effet visuel saisissant. Cette variante est particulièrement appréciée pour les cheminées habillées, les murs d'accent et les meubles de salle de bain sur mesure.</p>

      <h2>Finitions disponibles</h2>
      <p>Le marbre de Thala se décline en plusieurs finitions, chacune adaptée à un usage spécifique :</p>
      <ul>
        <li><strong>Poli miroir</strong> — Surface brillante qui révèle toute la profondeur des veines. Idéal pour les sols intérieurs et les plans de travail. Attention : cette finition peut être glissante en milieu humide.</li>
        <li><strong>Adouci mat</strong> — Surface satinée, douce au toucher. Un excellent compromis entre esthétique et praticité pour les sols résidentiels.</li>
        <li><strong>Brossé</strong> — Texture légèrement rugueuse obtenue par brossage mécanique. Convient aux salles de bain et aux pièces humides grâce à son coefficient antidérapant élevé.</li>
        <li><strong>Sablé</strong> — Surface grainée par projection de sable. Adapté aux revêtements extérieurs et aux façades.</li>
        <li><strong>Flammé</strong> — Traitement thermique qui éclate la surface. Résultat brut et contemporain, principalement utilisé en extérieur.</li>
      </ul>

      <h2>Usages recommandés</h2>
      <h3>Sols et revêtements</h3>
      <p>Le marbre de Thala excelle en revêtement de sol, tant dans les espaces résidentiels que commerciaux. Sa résistance à l'usure, certifiée par les tests DIN, lui permet de supporter un trafic intense sans perte de brillance significative. Pour les sols, les formats les plus courants sont le 60 × 60 cm, le 60 × 30 cm et le 40 × 40 cm, en épaisseur de 2 cm. Les dalles en opus romain (format libre) créent un effet visuel particulièrement saisissant.</p>

      <h3>Escaliers et marches</h3>
      <p>Les marches en marbre de Thala sont un classique de l'architecture méditerranéenne. La résistance à la flexion du marbre garantit la solidité des marches sur la durée. Prévoyez une finition adoucie ou brossée pour le nez de marche, afin d'assurer la sécurité des usagers.</p>

      <h3>Plans de travail et vasques</h3>
      <p>En épaisseur de 3 cm, le marbre de Thala se transforme en plans de travail élégants. Sa faible porosité limite l'absorption des liquides, mais un traitement hydrofuge reste recommandé dans les zones de préparation alimentaire. Les vasques sculptées dans la masse offrent un rendu incomparable.</p>

      <h2>Entretien du marbre de Thala</h2>
      <p>L'entretien courant est simple : un nettoyage à l'eau tiède additionnée d'un savon neutre (pH 7) suffit pour le quotidien. Évitez absolument les produits acides (vinaigre, citron, détartrant) qui attaquent la calcite et ternissent la surface. Pour les taches persistantes, utilisez un cataplasme de talc et de peroxyde d'hydrogène. Renouvelez le traitement hydrofuge tous les deux à trois ans pour maintenir la protection de la pierre.</p>
      <p>En cas de rayure légère sur une surface polie, un repolissage localisé avec une poudre de polissage à base d'oxyde de cérium permet de retrouver l'éclat d'origine. Pour les interventions plus importantes, faites appel à un marbrier professionnel.</p>
    `,
  },

  /* ─────────────── Article 3 : Choisir sa finition ─────────────── */
  {
    slug: "choisir-finition-marbre",
    title: "Comment Choisir la Finition de Votre Pierre Naturelle",
    excerpt:
      "Poli, adouci, brossé, flammé, sablé ou vieilli : chaque finition transforme l'aspect et les performances de votre pierre naturelle. Guide complet pour faire le bon choix.",
    publishedAt: "2026-01-10",
    readingTime: 8,
    keywords: ["finition marbre", "marbre poli", "marbre brossé"],
    seo: {
      title: "Choisir la Finition de Votre Pierre Naturelle — Guide Complet",
      description:
        "Poli, adouci, brossé, flammé, sablé, vieilli : découvrez quelle finition choisir pour votre pierre naturelle selon l'usage. Comparatif détaillé et conseils pratiques.",
    },
    content: `
      <h2>Pourquoi la finition est-elle si importante ?</h2>
      <p>La finition est l'étape finale de la transformation de la pierre naturelle, et elle détermine à la fois son apparence visuelle, sa texture au toucher et ses performances techniques. Une même pierre — travertin, marbre de Thala ou gris Foussana — peut prendre des aspects radicalement différents selon la finition choisie. Cette décision impacte également la résistance au glissement, la facilité d'entretien et la longévité du revêtement.</p>
      <p>Choisir la bonne finition, c'est donc trouver l'équilibre entre l'esthétique souhaitée, l'usage prévu et les contraintes du lieu d'installation. Un sol de salon n'a pas les mêmes exigences qu'une plage de piscine ou une façade extérieure. Ce guide vous aide à faire un choix éclairé.</p>

      <h2>Les finitions disponibles</h2>

      <h3>Poli miroir</h3>
      <p>Le polissage est obtenu par un passage successif de disques abrasifs de plus en plus fins, jusqu'à atteindre un grain de 3000 ou plus. Le résultat est une surface parfaitement lisse, brillante, qui reflète la lumière comme un miroir. Cette finition révèle toute la profondeur des veines et des nuances de la pierre, accentuant les contrastes et la richesse chromatique.</p>
      <p>Le poli miroir est le choix classique pour les sols intérieurs de prestige : halls d'entrée, salons, espaces commerciaux haut de gamme. Il magnifie le marbre de Thala Beige Royal et le gris Foussana en particulier. En revanche, cette finition est déconseillée pour les zones humides (salles de bain, piscines) en raison de son faible coefficient de glissement. Le poli nécessite un entretien régulier avec des produits adaptés pour conserver son éclat.</p>

      <h3>Adouci (mat satiné)</h3>
      <p>L'adoucissage consiste à polir la pierre jusqu'à un grain intermédiaire (environ 400 à 800), ce qui produit une surface lisse mais sans brillance. Le toucher est satiné, agréable sous les pieds. Les couleurs sont légèrement atténuées par rapport au poli, ce qui donne un aspect plus naturel et plus doux.</p>
      <p>C'est la finition la plus polyvalente. Elle convient à la quasi-totalité des usages intérieurs : sols résidentiels, escaliers, plans de travail, murs. L'adouci offre un bon compromis entre esthétique et praticité : il masque mieux les micro-rayures que le poli et offre une meilleure adhérence. C'est la finition que nous recommandons le plus souvent pour les projets résidentiels.</p>

      <h3>Brossé</h3>
      <p>Le brossage est réalisé avec des brosses rotatives en nylon chargées de carbure de silicium. Ce traitement creuse légèrement les parties tendres de la pierre tout en lissant les parties dures, ce qui crée une texture en léger relief, douce au toucher mais antidérapante. Les veines de la pierre sont mises en valeur par ce contraste de texture.</p>
      <p>La finition brossée est idéale pour les salles de bain, les cuisines, les entrées et toutes les zones où la résistance au glissement est importante. Sur le travertin, le brossage accentue les cavités naturelles et donne un aspect authentique très recherché. Cette finition est également un excellent choix pour les plans de travail, car elle masque naturellement les traces de doigts et les petites taches.</p>

      <h3>Flammé</h3>
      <p>Le flammage consiste à exposer la surface de la pierre à une flamme à très haute température (environ 2 500 °C) pendant une fraction de seconde. Le choc thermique fait éclater les cristaux en surface, créant une texture rugueuse et irrégulière. L'aspect obtenu est brut, minéral, résolument contemporain.</p>
      <p>Cette finition est principalement destinée aux usages extérieurs : terrasses, allées, parements de façade. Son coefficient antidérapant élevé (R12 à R13) en fait un choix sûr pour les espaces soumis aux intempéries. Le flammé est particulièrement spectaculaire sur le marbre gris Foussana, dont les contrastes de couleur sont amplifiés par le traitement thermique. À noter : le flammage éclaircit légèrement la teinte de la pierre.</p>

      <h3>Sablé</h3>
      <p>Le sablage est obtenu par projection de sable à haute pression sur la surface de la pierre. Le résultat est une texture finement grainée, uniforme, avec un aspect mat et minéral. Cette finition est moins rugueuse que le flammé mais offre une bonne adhérence.</p>
      <p>Le sablé convient aux revêtements extérieurs, aux façades ventilées et aux murs intérieurs. Il est souvent choisi pour les projets d'architecture moderne où l'on recherche une esthétique épurée et un toucher uniforme. Sur le travertin beige, le sablage crée un rendu particulièrement doux et lumineux.</p>

      <h3>Vieilli (tambouriné)</h3>
      <p>Le vieillissement est obtenu en tambourinant les dalles de pierre dans un tonneau rotatif contenant des galets et un abrasif. Ce procédé arrondit les arêtes, patine la surface et donne un aspect usé par le temps. Le résultat évoque les dalles centenaires des demeures méditerranéennes.</p>
      <p>La finition vieillie est très prisée pour les plages de piscine, les terrasses provençales, les allées de jardin et les intérieurs de style rustique ou méditerranéen. Le travertin vieilli est un grand classique qui séduit par son charme intemporel. Les arêtes arrondies rendent les dalles agréables sous les pieds nus, tandis que la surface patinée offre une bonne résistance au glissement.</p>

      <h2>Tableau comparatif par usage</h2>
      <p>Pour vous aider à choisir, voici un récapitulatif des finitions recommandées selon le lieu d'installation :</p>
      <ul>
        <li><strong>Sol intérieur résidentiel</strong> — Adouci (premier choix) ou Poli (pour un effet luxueux). Évitez le flammé et le sablé, trop rugueux pour l'intérieur.</li>
        <li><strong>Salle de bain</strong> — Brossé (premier choix) ou Adouci. Évitez absolument le poli miroir, glissant une fois mouillé.</li>
        <li><strong>Cuisine / plan de travail</strong> — Adouci ou Brossé. Le brossé masque mieux les traces d'usage quotidien.</li>
        <li><strong>Plage de piscine</strong> — Vieilli (premier choix) ou Brossé. La norme requiert un coefficient R11 minimum. Le poli et l'adouci sont interdits.</li>
        <li><strong>Terrasse extérieure</strong> — Flammé, Sablé ou Vieilli selon le style recherché. Tous trois offrent une adhérence suffisante.</li>
        <li><strong>Façade / parement mural extérieur</strong> — Sablé ou Flammé pour une bonne tenue aux intempéries.</li>
        <li><strong>Escalier</strong> — Adouci ou Brossé pour le plateau, avec un nez de marche brossé ou strié pour la sécurité.</li>
        <li><strong>Hall d'entrée / espace commercial</strong> — Poli (effet luxe) ou Adouci (plus pratique pour le trafic intense).</li>
      </ul>

      <h2>Impact de la finition sur l'entretien</h2>
      <p>La finition influence directement la facilité d'entretien de votre pierre. Une surface polie est plus facile à nettoyer au quotidien, car sa surface lisse n'accroche pas les salissures. En revanche, elle est plus sensible aux rayures et nécessite un repolissage périodique.</p>
      <p>Les finitions texturées (brossé, flammé, sablé, vieilli) sont plus tolérantes aux micro-rayures et au trafic quotidien, mais elles demandent un nettoyage plus appuyé car les salissures peuvent s'accumuler dans les aspérités de surface. Un nettoyage régulier au balai vapeur ou à l'eau tiède savonneuse suffit dans la plupart des cas.</p>
      <p>Quelle que soit la finition choisie, l'application d'un traitement hydrofuge après la pose est vivement recommandée. Ce traitement invisible pénètre dans la pierre et la protège des taches et de l'humidité sans altérer son aspect naturel.</p>

      <h2>Notre recommandation</h2>
      <p>Si vous hésitez encore, demandez des échantillons dans les différentes finitions qui vous intéressent. Rien ne remplace le test en conditions réelles : posez l'échantillon dans la pièce concernée, observez-le à différentes heures de la journée sous la lumière naturelle et artificielle, touchez-le pieds nus. La pierre naturelle est un matériau sensoriel qui se choisit autant avec les yeux qu'avec les mains. Notre équipe est à votre disposition pour vous conseiller et vous envoyer des échantillons gratuits.</p>
    `,
  },

  /* ─────────────── Article 4 : Entretien pierre naturelle ─────────────── */
  {
    slug: "entretien-pierre-naturelle",
    title: "Entretien de la Pierre Naturelle : Le Guide Pratique",
    excerpt:
      "Nettoyage quotidien, traitement hydrofuge, détachage, entretien saisonnier : toutes les bonnes pratiques pour préserver la beauté de votre pierre naturelle.",
    publishedAt: "2026-02-05",
    readingTime: 9,
    keywords: ["entretien pierre naturelle", "nettoyage marbre", "protection travertin"],
    seo: {
      title: "Entretien Pierre Naturelle : Le Guide Pratique — Nettoyage & Protection",
      description:
        "Guide complet d'entretien de la pierre naturelle : nettoyage quotidien, produits recommandés, traitement hydrofuge, détachage et conseils par type de pierre.",
    },
    content: `
      <h2>Pourquoi entretenir sa pierre naturelle ?</h2>
      <p>La pierre naturelle est un matériau vivant, formé au fil de millions d'années par les processus géologiques. Contrairement aux matériaux synthétiques, elle possède une structure poreuse — même minime — qui la rend sensible aux taches, à l'humidité et à certains produits chimiques. Un entretien adapté et régulier est la clé pour préserver sa beauté et sa durabilité sur le long terme.</p>
      <p>La bonne nouvelle, c'est que l'entretien de la pierre naturelle est bien plus simple qu'on ne le croit. Quelques gestes simples au quotidien et un traitement de protection appliqué périodiquement suffisent à conserver l'éclat de votre revêtement pendant des décennies. Ce guide vous accompagne pas à pas.</p>

      <h2>Le nettoyage quotidien</h2>
      <h3>La règle d'or : la simplicité</h3>
      <p>Pour le nettoyage courant de votre sol ou plan de travail en pierre naturelle, utilisez simplement de l'eau tiède et un savon neutre (pH 7). Le savon de Marseille authentique (sans additif) ou un savon noir liquide dilué conviennent parfaitement. Passez une serpillière bien essorée sur le sol, puis essuyez avec un chiffon propre pour éviter les traces de calcaire.</p>
      <p>Cette routine suffit pour maintenir votre pierre propre et lumineuse au quotidien. Inutile de chercher des produits sophistiqués : c'est la régularité qui compte, pas la puissance du détergent.</p>

      <h3>Les produits à éviter absolument</h3>
      <p>La pierre naturelle calcaire (travertin, marbre) est très sensible aux acides. Voici la liste des produits à proscrire de votre routine d'entretien :</p>
      <ul>
        <li><strong>Vinaigre blanc</strong> — Aussi efficace soit-il sur d'autres surfaces, le vinaigre est un acide qui attaque la calcite et provoque des taches mates irréversibles sur le marbre et le travertin.</li>
        <li><strong>Jus de citron</strong> — Même problème que le vinaigre. Une simple goutte de citron laisse une marque visible sur une surface polie.</li>
        <li><strong>Détartrants</strong> — Les produits anti-calcaire contiennent de l'acide chlorhydrique ou phosphorique, destructeurs pour la pierre calcaire.</li>
        <li><strong>Eau de Javel</strong> — En plus d'être agressive, elle peut décolorer certaines pierres et fragiliser les joints.</li>
        <li><strong>Produits abrasifs</strong> — Les crèmes à récurer et les éponges métalliques rayent la surface, surtout sur les finitions polies.</li>
        <li><strong>Nettoyants multi-usages</strong> — La plupart contiennent des tensioactifs acides ou des parfums synthétiques qui laissent un film résiduel sur la pierre.</li>
      </ul>

      <h2>Le traitement hydrofuge : une protection indispensable</h2>
      <h3>Qu'est-ce qu'un hydrofuge ?</h3>
      <p>Un hydrofuge (ou imprégnant) est un produit de protection qui pénètre dans les pores de la pierre et crée une barrière invisible contre l'eau et les corps gras. Contrairement à un vernis qui forme un film en surface, l'hydrofuge laisse la pierre respirer tout en la protégeant. L'aspect naturel de la pierre est préservé : pas de brillance artificielle, pas de modification de couleur.</p>

      <h3>Quand appliquer l'hydrofuge ?</h3>
      <p>La première application doit être réalisée après la pose et le séchage complet des joints, en général 48 à 72 heures après la fin du chantier. Assurez-vous que la pierre est parfaitement propre et sèche avant d'appliquer le produit. Renouvelez le traitement tous les deux à trois ans pour les sols intérieurs, et tous les ans pour les revêtements extérieurs ou les zones humides (salle de bain, cuisine).</p>

      <h3>Comment appliquer l'hydrofuge ?</h3>
      <p>L'application est simple et accessible à tous. Nettoyez soigneusement la surface et laissez sécher complètement pendant au moins 24 heures. Appliquez le produit au rouleau en mousse ou au pinceau large, en couches fines et régulières. Laissez pénétrer 15 à 20 minutes, puis essuyez le surplus avec un chiffon propre et sec. Appliquez une seconde couche si nécessaire, surtout sur les pierres très poreuses comme le travertin. Le séchage complet prend 24 heures, pendant lesquelles la surface ne doit pas être exposée à l'eau.</p>

      <h2>Détachage : solutions par type de tache</h2>
      <p>Malgré toutes les précautions, des taches peuvent survenir. Voici comment réagir selon la nature de la tache :</p>

      <h3>Taches de gras (huile, beurre, crème)</h3>
      <p>Saupoudrez immédiatement la tache de talc, de terre de Sommières ou de fécule de maïs. Laissez agir plusieurs heures (idéalement toute une nuit) pour que la poudre absorbe le corps gras. Brossez délicatement avec une brosse douce, puis nettoyez à l'eau savonneuse. Si la tache persiste, réalisez un cataplasme en mélangeant la poudre absorbante avec quelques gouttes de peroxyde d'hydrogène (eau oxygénée) à 12 volumes.</p>

      <h3>Taches de vin, café ou thé</h3>
      <p>Ces taches organiques répondent bien au peroxyde d'hydrogène. Imbibez un cataplasme de papier absorbant avec de l'eau oxygénée à 12 volumes, posez-le sur la tache, couvrez de film alimentaire et laissez agir 24 heures. Rincez abondamment à l'eau claire. Pour les taches très anciennes, plusieurs applications peuvent être nécessaires.</p>

      <h3>Taches de rouille</h3>
      <p>Les taches de rouille sont parmi les plus tenaces sur la pierre naturelle. Utilisez un produit spécifique antirouille pour pierre (disponible chez les fournisseurs de produits d'entretien pour pierre naturelle). Évitez les antirouilles classiques qui contiennent de l'acide phosphorique, incompatible avec le marbre et le travertin.</p>

      <h3>Traces de calcaire (eau séchée)</h3>
      <p>Les dépôts de calcaire laissés par l'eau du robinet sont fréquents dans les salles de bain. Frottez doucement avec un chiffon imbibé d'un nettoyant spécial pierre naturelle au pH neutre. Surtout, n'utilisez jamais de détartrant classique. La prévention reste la meilleure solution : essuyez les projections d'eau après chaque utilisation.</p>

      <h2>Entretien saisonnier</h2>
      <h3>Au printemps</h3>
      <p>Profitez du printemps pour réaliser un nettoyage approfondi de vos sols. Utilisez un nettoyant professionnel pour pierre naturelle, dilué selon les recommandations du fabricant. Passez la serpillière en effectuant des mouvements réguliers, sans laisser stagner l'eau. C'est le moment idéal pour évaluer l'état du traitement hydrofuge : versez quelques gouttes d'eau sur la pierre. Si l'eau perle en surface, la protection est encore efficace. Si elle s'absorbe rapidement, il est temps de renouveler le traitement.</p>

      <h3>En été</h3>
      <p>Pour les terrasses et plages de piscine, un nettoyage au jet d'eau basse pression suffit pour éliminer la poussière et les résidus organiques. Évitez le nettoyeur haute pression qui peut endommager la surface de la pierre et déloger les joints. Après la saison estivale, un nettoyage plus approfondi permettra d'éliminer les résidus de crème solaire, de chlore et de sel.</p>

      <h3>En automne</h3>
      <p>C'est la période idéale pour appliquer ou renouveler le traitement hydrofuge sur les revêtements extérieurs, avant l'arrivée des pluies et du gel hivernal. Nettoyez la surface, laissez sécher et appliquez l'hydrofuge selon les instructions évoquées plus haut.</p>

      <h3>En hiver</h3>
      <p>En intérieur, l'hiver est la saison où le chauffage assèche l'air. Pensez à maintenir un bon taux d'humidité dans votre intérieur pour éviter que la pierre ne se dessèche. Pour les sols extérieurs en zones soumises au gel, évitez l'usage de sel de déneigement qui peut tacher et endommager la pierre. Préférez un gravier fin ou un produit de déglaçage adapté à la pierre naturelle.</p>

      <h2>Conseils spécifiques par type de pierre</h2>
      <h3>Travertin</h3>
      <p>Le travertin est la pierre la plus poreuse des trois. Son entretien demande un peu plus d'attention, notamment en ce qui concerne le traitement hydrofuge. Appliquez deux couches d'imprégnant lors du premier traitement, et renouvelez tous les deux ans. Les cavités naturelles du travertin peuvent retenir la saleté : un nettoyage au balai vapeur est particulièrement efficace pour déloger les salissures incrustées.</p>

      <h3>Marbre de Thala</h3>
      <p>Le marbre de Thala est moins poreux que le travertin, ce qui facilite son entretien. En revanche, il est plus sensible aux rayures en finition polie. Utilisez des patins feutrés sous les pieds de meubles et évitez de faire glisser des objets lourds sur la surface. Un repolissage localisé peut rattraper les rayures légères.</p>

      <h3>Gris Foussana</h3>
      <p>Le gris Foussana combine une bonne densité et une faible porosité. Son entretien est similaire à celui du marbre de Thala. Sa teinte grise a l'avantage de masquer davantage les salissures du quotidien, ce qui en fait un choix pratique pour les zones à fort passage.</p>
    `,
  },

  /* ─────────────── Article 5 : Calcul de quantité ─────────────── */
  {
    slug: "calcul-quantite-revetement",
    title: "Calculer la Quantité de Pierre pour Votre Projet de Revêtement",
    excerpt:
      "Apprenez à calculer précisément la quantité de pierre naturelle nécessaire pour votre projet : surfaces, marges de coupe, formats et conseils de commande.",
    publishedAt: "2026-03-01",
    readingTime: 7,
    keywords: [
      "calcul quantité carrelage",
      "surface revêtement",
      "quantité pierre naturelle",
    ],
    seo: {
      title: "Calculer la Quantité de Pierre Naturelle — Guide de Calcul",
      description:
        "Comment calculer la quantité de pierre naturelle pour votre revêtement. Mesure des surfaces, marges de coupe (10-15 %), impact du format et conseils de commande.",
    },
    content: `
      <h2>Pourquoi un calcul précis est-il essentiel ?</h2>
      <p>Commander la bonne quantité de pierre naturelle est une étape cruciale de tout projet de revêtement. Une sous-estimation vous obligera à repasser commande, avec le risque de recevoir des dalles d'un lot différent présentant de légères variations de teinte. Une surestimation excessive représente un coût inutile, même s'il est toujours préférable d'avoir un peu trop que pas assez.</p>
      <p>Le calcul de la quantité nécessaire n'est pas compliqué, mais il doit prendre en compte plusieurs facteurs : la surface à couvrir, le format des dalles, le type de pose, le calepinage (disposition des dalles) et une marge pour les coupes et les casses éventuelles. Ce guide vous accompagne dans chaque étape du calcul.</p>

      <h2>Étape 1 : Mesurer la surface à couvrir</h2>
      <h3>Surfaces rectangulaires</h3>
      <p>Pour une pièce rectangulaire ou carrée, le calcul est simple : multipliez la longueur par la largeur. Par exemple, un salon de 5,20 m × 4,30 m représente une surface de 22,36 m². Mesurez toujours au point le plus large de la pièce, en incluant les renfoncements et les passages de porte.</p>

      <h3>Surfaces en L ou en T</h3>
      <p>Pour les pièces en forme de L, de T ou de U, décomposez la pièce en rectangles simples, calculez la surface de chaque rectangle, puis additionnez les résultats. Un croquis coté à l'échelle vous aidera à ne rien oublier.</p>

      <h3>Surfaces courbes ou irrégulières</h3>
      <p>Pour les pièces comportant des courbes (baie vitrée cintrée, mur arrondi), la méthode la plus fiable consiste à inscrire la courbe dans un rectangle et à calculer la surface de ce rectangle. La marge de coupe compensera la différence entre le rectangle et la courbe réelle. Pour les formes très irrégulières, demandez l'aide d'un géomètre ou d'un professionnel du carrelage.</p>

      <h3>Surfaces multiples</h3>
      <p>Si votre projet couvre plusieurs pièces, calculez la surface de chaque pièce séparément, puis additionnez le tout. N'oubliez pas les seuils de porte, les placards ouverts et les niches. Notez soigneusement chaque mesure sur un plan pour éviter les erreurs.</p>

      <h2>Étape 2 : Déduire les obstacles</h2>
      <p>Certains éléments fixes n'ont pas besoin d'être revêtus. Déduisez de votre surface brute les éléments suivants :</p>
      <ul>
        <li><strong>Baignoire encastrée</strong> — Déduisez la surface au sol de la baignoire si elle est posée avant le carrelage.</li>
        <li><strong>Bac de douche</strong> — Si le receveur est posé avant la pierre, déduisez sa surface.</li>
        <li><strong>Piliers et poteaux</strong> — Déduisez la surface au sol de chaque pilier.</li>
        <li><strong>Escalier</strong> — Si l'escalier est déjà en place, déduisez son emprise au sol.</li>
      </ul>
      <p>En revanche, ne déduisez pas les surfaces sous les meubles de cuisine ou de salle de bain qui ne sont pas encastrés, car ces meubles peuvent être déplacés dans le futur. La prudence recommande de carreler sous les meubles non intégrés.</p>

      <h2>Étape 3 : Ajouter la marge pour les coupes et les pertes</h2>
      <p>C'est l'étape la plus importante du calcul, et celle qui est le plus souvent sous-estimée par les particuliers. La pierre naturelle nécessite des coupes d'ajustement le long des murs, autour des obstacles et dans les angles. Certaines dalles peuvent également se casser lors de la manipulation ou de la coupe.</p>

      <h3>Marge recommandée selon le type de pose</h3>
      <ul>
        <li><strong>Pose droite (dalles parallèles aux murs)</strong> — Prévoyez une marge de 10 % de la surface nette. C'est le type de pose le plus économique en termes de matière.</li>
        <li><strong>Pose en diagonale (dalles à 45°)</strong> — Prévoyez une marge de 15 % minimum. La pose en diagonale génère davantage de coupes en bordure de pièce, et les chutes triangulaires sont rarement réutilisables.</li>
        <li><strong>Pose en opus romain (formats mélangés)</strong> — Prévoyez une marge de 10 à 12 %. L'opus romain utilise plusieurs formats de dalles selon un schéma de pose précis, ce qui réduit les coupes mais nécessite un calepinage rigoureux.</li>
        <li><strong>Pose de marches d'escalier</strong> — Prévoyez une marge de 20 %. Les coupes d'escalier sont exigeantes et le risque de casse lors de la découpe du nez de marche est plus élevé.</li>
      </ul>

      <h2>Étape 4 : L'impact du format sur la quantité</h2>
      <p>Le format des dalles influence la quantité de matière nécessaire et le rendu visuel final. Voici les formats les plus courants en pierre naturelle :</p>
      <ul>
        <li><strong>60 × 60 cm</strong> — Format standard, polyvalent. Convient aux grandes et moyennes pièces. Minimise le nombre de joints et de coupes.</li>
        <li><strong>60 × 30 cm</strong> — Format rectangulaire très répandu. Permet des poses variées (droite, décalée, en chevrons). Bon compromis entre esthétique et facilité de pose.</li>
        <li><strong>40 × 40 cm</strong> — Format intermédiaire adapté aux pièces de taille moyenne. Plus facile à manipuler que le 60 × 60.</li>
        <li><strong>30 × 30 cm</strong> — Petit format idéal pour les salles de bain et les petites pièces. Permet de suivre les courbes et les pentes (douche italienne).</li>
        <li><strong>Opus romain</strong> — Combinaison de 4 formats (par exemple 60 × 90, 60 × 60, 60 × 40 et 40 × 40 cm) disposés selon un motif répétitif. Effet visuel saisissant.</li>
      </ul>
      <p>En règle générale, un format plus grand couvre une surface plus vite et nécessite moins de coupes, mais les chutes sont plus volumineuses et le risque de casse est légèrement supérieur. Pour les petites pièces (moins de 6 m²), préférez des formats de 40 × 40 cm ou 30 × 30 cm pour un rendu proportionné.</p>

      <h2>Étape 5 : Le calcul final</h2>
      <p>Voici la formule complète pour déterminer la quantité de pierre à commander :</p>
      <p><strong>Quantité à commander = (Surface brute − Obstacles) × (1 + Marge en %)</strong></p>
      <p>Prenons un exemple concret. Vous souhaitez revêtir un salon de 28 m² en dalles de 60 × 60 cm posées droites, avec un pilier de 0,25 m² au centre de la pièce.</p>
      <ul>
        <li>Surface nette = 28 − 0,25 = 27,75 m²</li>
        <li>Marge de 10 % pour pose droite = 27,75 × 0,10 = 2,78 m²</li>
        <li>Quantité totale à commander = 27,75 + 2,78 = 30,53 m², arrondi à 31 m²</li>
      </ul>
      <p>En dalles de 60 × 60 cm (soit 0,36 m² par dalle), cela représente environ 86 dalles. Commandez par caisses complètes pour faciliter la logistique et bénéficier d'un meilleur tarif.</p>

      <h2>Conseils pour la commande</h2>
      <ul>
        <li><strong>Commandez en une seule fois</strong> — La pierre naturelle est extraite par lots. D'un lot à l'autre, de légères variations de teinte sont normales et inévitables. En commandant la totalité de votre besoin en une seule fois, vous garantissez l'homogénéité de la teinte sur l'ensemble de votre projet.</li>
        <li><strong>Conservez quelques dalles en réserve</strong> — Après la pose, stockez au moins 3 à 5 dalles du même lot dans un endroit sec et à l'abri de la lumière. Ces dalles vous seront précieuses si une réparation s'avère nécessaire dans quelques années. Elles seront parfaitement identiques au revêtement posé, ce qui ne serait pas le cas avec des dalles commandées ultérieurement.</li>
        <li><strong>Vérifiez les dimensions exactes</strong> — Les dalles de pierre naturelle sont calibrées, mais de légères tolérances dimensionnelles existent (généralement ± 1 mm). Confirmez les dimensions exactes avec votre fournisseur avant de finaliser votre calepinage.</li>
        <li><strong>Anticipez les délais</strong> — La pierre naturelle n'est pas un produit d'étagère. Prévoyez un délai de 3 à 6 semaines entre la commande et la livraison, davantage pour les formats spéciaux ou les grandes quantités. Commandez suffisamment tôt pour ne pas retarder votre chantier.</li>
      </ul>

      <h2>Faites-vous accompagner</h2>
      <p>Si vous avez le moindre doute sur le calcul de la quantité, n'hésitez pas à faire appel à un professionnel. Nos équipes techniques sont à votre disposition pour vous accompagner dans le dimensionnement de votre projet. Envoyez-nous votre plan coté et nous vous fournirons un calcul précis, un calepinage optimisé et un devis détaillé incluant la marge de sécurité adaptée à votre configuration.</p>
    `,
  },
];

/** Récupérer un article par son slug */
export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}

/** Récupérer tous les slugs (pour generateStaticParams) */
export function getAllSlugs(): string[] {
  return blogArticles.map((article) => article.slug);
}
