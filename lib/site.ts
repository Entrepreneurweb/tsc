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
  { value: "6", label: "Domaines d'expertise" },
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
    slug: "conseil-accompagnement",
    icon: "Handshake",
    title: "Conseil & Accompagnement",
    desc: "Un accompagnement personnalisé tout au long de vos projets fonciers.",
    long: "Un interlocuteur unique vous guide à chaque étape : constitution du dossier, interface avec les administrations, arbitrages juridiques. Un accompagnement sur mesure, adapté à vos objectifs et contraintes.",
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
    slug: "formation-sensibilisation",
    icon: "GraduationCap",
    title: "Formation & Sensibilisation",
    desc: "Sensibilisation aux bonnes pratiques et aux droits fonciers.",
    long: "Nous formons et sensibilisons particuliers, collectivités et organisations aux droits fonciers et aux bonnes pratiques, pour une culture de la propriété sûre et de la prévention des conflits.",
    image: "/img/net/library.jpg",
  },
  {
    slug: "amenagement-urbain",
    icon: "Building2",
    title: "Aménagement Urbain",
    desc: "Conseil en aménagement et développement urbain durable.",
    long: "Nous conseillons sur l'aménagement et le développement urbain durable : lotissements, viabilisation, planification. Une approche qui concilie valorisation économique et équilibre du territoire.",
    image: "/img/net/construction.jpg",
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
  { src: "/img/partner-totalenergies.png", name: "TotalEnergies" },
  { src: "/img/partner-thumb.avif", name: "UNICEF" },
  { src: "/img/extra.avif", name: "PAM" },
];

export const founder = {
  photo: "/img/fondateur.jpg",
  role: "Fondateur",
  // TODO: renseigner le nom et le titre exacts du fondateur
  name: "",
};
