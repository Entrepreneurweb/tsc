export const site = {
  name: "TSC",
  fullName: "Terre Sure Conseils",
  tagline: "Pour une propriété sûre et légalement protégée.",
  baseline: "Expertise, Conseil Foncier, Domanial et Suivi des Documents Cadastraux",
  location: "N'Djamena, Quartier Gassi — Tchad",
  phones: ["+235 68 82 97 82", "+235 66 30 10 26"],
  email: "terresure90@gmail.com",
};

export const nav = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Annonces", href: "/annonces" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "10+", label: "Années d'expérience" },
  { value: "500+", label: "Clients satisfaits" },
  { value: "9", label: "Domaines d'expertise" },
  { value: "100%", label: "Engagement" },
];

export type Service = {
  slug: string;
  icon: string;
  title: string;
  desc: string;
  long: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "securite-fonciere",
    icon: "ShieldCheck",
    title: "Sécurité Foncière",
    desc: "Sécurisation juridique de vos biens et prévention des litiges fonciers.",
    long: "Nous vérifions et consolidons le statut juridique de vos biens : audit des titres, levée des ambiguïtés, prévention et résolution des litiges. Chaque opération est documentée pour écarter durablement le risque.",
    image: "/img/net/justice.jpg",
  },
  {
    slug: "valorisation-patrimoine",
    icon: "TrendingUp",
    title: "Valorisation du Patrimoine",
    desc: "Optimisation et mise en valeur de votre patrimoine immobilier.",
    long: "De l'évaluation vénale à la stratégie de mise en valeur, nous aidons particuliers et institutions à tirer le meilleur parti de leur patrimoine foncier et immobilier, en vue d'un investissement ou d'une transmission.",
    image: "/img/net/villa-pool.jpg",
  },
  {
    slug: "conseil-orientation-mediation",
    icon: "Handshake",
    title: "Conseil, Orientation & Médiation",
    desc: "Conseils, orientations et médiation à chaque étape de vos projets fonciers.",
    long: "Un interlocuteur unique vous conseille et vous oriente à chaque étape : constitution du dossier, interface avec les administrations, arbitrages juridiques. En cas de désaccord entre parties — héritiers, voisins, vendeurs et acquéreurs — nous conduisons la médiation jusqu'à un accord écrit, avant toute procédure contentieuse.",
    image: "/img/net/handshake.jpg",
  },
  {
    slug: "suivi-cadastral",
    icon: "Map",
    title: "Suivi Cadastral",
    desc: "Gestion et suivi de vos dossiers cadastraux auprès des administrations.",
    long: "Nous assurons la gestion et le suivi de vos dossiers cadastraux auprès des services domaniaux : immatriculation, bornage, mise à jour documentaire. Vos démarches avancent, vous êtes tenu informé.",
    image: "/img/net/land-aerial.jpg",
  },
  {
    slug: "formation-encadrement",
    icon: "GraduationCap",
    title: "Formation & Encadrement",
    desc: "Formations, sensibilisation et encadrement des acteurs du foncier.",
    long: "Nous formons et sensibilisons particuliers, collectivités et organisations aux droits fonciers et aux bonnes pratiques, et assurons l'encadrement des équipes et porteurs de projets dans la durée : modules sur mesure, ateliers pratiques et suivi post-formation.",
    image: "/img/net/library.jpg",
  },
  {
    slug: "amenagement-habitat-social",
    icon: "Building2",
    title: "Aménagement & Logements Sociaux",
    desc: "Aménagement des sites et programmes de logements sociaux.",
    long: "Nous conduisons l'aménagement des sites — lotissements, bornage, viabilisation, planification — et accompagnons les programmes de logements sociaux, de l'identification du site à l'attribution des parcelles, dans le respect des règles domaniales et urbanistiques.",
    image: "/img/net/construction.jpg",
  },
  {
    slug: "achat-vente-location",
    icon: "KeyRound",
    title: "Achat, Vente & Location",
    desc: "Transactions immobilières sécurisées : achat, vente et location.",
    long: "Nous accompagnons acquéreurs, vendeurs et locataires de la recherche du bien à la signature : vérification des titres et de la qualité du vendeur, négociation, rédaction et enregistrement des actes. Chaque transaction est sécurisée avant tout versement de fonds.",
    image: "/img/net/signing.jpg",
  },
  {
    slug: "financement-projets",
    icon: "Landmark",
    title: "Financement de Projets",
    desc: "Intermédiation entre porteurs de projets et sources de financement.",
    long: "Nous orientons les porteurs de projets de développement vers les financements adaptés et assurons l'intermédiation avec banques, bailleurs et partenaires : structuration du dossier, mise en relation, négociation et suivi jusqu'au déblocage des fonds.",
    image: "/img/net/office.jpg",
  },
  {
    slug: "projets-sociaux-environnementaux",
    icon: "Leaf",
    title: "Projets Sociaux & Environnementaux",
    desc: "Montage de projets de développement social et environnemental.",
    long: "Du diagnostic au dossier bancable : étude du besoin, montage technique et financier, cadre juridique et foncier, indicateurs de suivi. Nous montons et encadrons les projets de développement social et environnemental portés par collectivités, associations et investisseurs privés.",
    image: "/img/net/fields.jpg",
  },
];

export type Listing = {
  img: string;
  tag: string;
  area: string;
  date: string;
  title: string;
  district: string;
  desc: string;
};

export const listings: Listing[] = [
  {
    img: "/img/hero-diaspora.avif",
    tag: "500 m²",
    area: "Sabangali",
    date: "20 mai 2022",
    title: "Terrain à vendre, Quartier Sabangali",
    district: "Sabangali",
    desc: "Terrain de 500 m² idéalement situé, titre vérifié.",
  },
  {
    img: "/img/ad2.avif",
    tag: "500 m²",
    area: "Gassi",
    date: "19 mai 2022",
    title: "Terrain à vendre, Quartier Gassi",
    district: "Gassi",
    desc: "Terrain de 500 m² dans un quartier en plein essor.",
  },
  {
    img: "/img/ad3.avif",
    tag: "400 m²",
    area: "Moursal",
    date: "19 mai 2022",
    title: "Terrain à vendre, Quartier Moursal",
    district: "Moursal",
    desc: "Terrain de 400 m² avec accès facile et documents en règle.",
  },
  // Add new listings here — only real, verified properties.
];

export const expertisePoints = [
  "Vérification et audit des titres fonciers",
  "Appui à l'immatriculation foncière",
  "Évaluation vénale des biens",
  "Conseil juridique spécialisé",
];

export const approach = [
  {
    n: "01",
    title: "Analyse initiale",
    desc: "Étude approfondie de votre dossier et de votre situation foncière.",
  },
  {
    n: "02",
    title: "Suivi personnalisé",
    desc: "Un accompagnement sur mesure adapté à vos objectifs et contraintes.",
  },
  {
    n: "03",
    title: "Confidentialité & délais",
    desc: "Respect strict de la confidentialité et des délais convenus.",
  },
];

export const sectors = [
  "Particuliers",
  "Entreprises",
  "Collectivités locales",
  "Autorités publiques",
  "ONG & Associations",
];

export const partners = [
  { src: "/img/partner-chad.avif", name: "République du Tchad" },
  { src: "/img/partner-ue.jpg", name: "Union européenne" },
  { src: "/img/partner-staroil.jpg", name: "Star Oil Group Tchad" },
  { src: "/img/partner-anvolt.jpg", name: "ANVOL-T" },
  { src: "/img/partner-thumb.avif", name: "UNICEF" },
  { src: "/img/extra.avif", name: "PAM" },
];

export const founder = {
  photo: "/img/fondateur.jpg",
  role: "Fondateur",
  // TODO: renseigner le nom et le titre exacts du fondateur
  name: "",
};
