// =====================================================================
// CONTENU DU SITE ARMANDEV
// Modifiez ici tous les textes, projets, prix et FAQ sans toucher aux composants.
// Les valeurs marquées « À COMPLÉTER » doivent être renseignées par vous.
// =====================================================================

export const site = {
  brand: "Armandev",
  owner: "Armand Koffi",
  slogan: "Développement web & logiciels sur mesure",
  tagline: "Construisons ensemble vos solutions numériques.",
  city: "San Pedro, Côte d'Ivoire",
  whatsappNumber: "2250151178319",
  whatsappDisplay: "+225 01 51 17 83 19",
  email: "armandkoffikoffi9@gmail.com", // À REMPLACER plus tard par contact@armandev.com
  github: "https://github.com/ArmandoKoffi",
  linkedin: "https://www.linkedin.com/in/armando-koffi-koffi/",
  avatar: "https://armando0151.github.io/Mon-Portfolio/assets/images/avatar.jpg",
  url: "https://armandev.com",
};

/** Construit un lien WhatsApp avec un message pré-rempli */
export const waLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const defaultWaMessage =
  "Bonjour Armand, je souhaite obtenir un devis gratuit pour un projet.";

export const nav = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Processus", href: "#processus" },
  { label: "À propos", href: "#a-propos" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "Disponible pour de nouveaux projets",
  titleBefore: "Votre activité mérite un",
  titleHighlight: "outil numérique",
  titleAfter: "qui travaille pour vous.",
  subtitle:
    "Armandev conçoit des sites professionnels, des applications web et des logiciels de gestion sur mesure pour les entreprises de Côte d'Ivoire et d'ailleurs.",
  typingPrefix: "Je crée…",
  typing: [
    "un site qui attire des clients",
    "une application qui simplifie votre gestion",
    "un logiciel qui fait gagner du temps",
  ],
  reassurance: ["Devis gratuit", "Réponse sous 24 h", "Suivi après livraison"],
};

// Uniquement des chiffres vrais
export const stats = [
  { value: 7, suffix: "", label: "projets réalisés" },
  { value: 100, suffix: " %", label: "sur mesure" },
  { value: 24, suffix: " h", label: "délai de réponse" },
  { value: 2, suffix: "", label: "marchés : Côte d'Ivoire & international" },
];

export const techs = ["React", "TypeScript", "Node.js", "Express", "MongoDB", "MySQL", "Tailwind", "Stripe", "Socket.io"];

export const services = [
  {
    icon: "Globe",
    title: "Site professionnel",
    text: "Une vitrine moderne qui inspire confiance et vous apporte des clients.",
    points: ["Design sur mesure", "Adapté au mobile", "Bouton WhatsApp", "Formulaire de contact"],
  },
  {
    icon: "AppWindow",
    title: "Application web",
    text: "Digitalisez votre service : réservations, vente en ligne, espace client.",
    points: ["Conçue selon votre besoin", "Pas un modèle générique"],
  },
  {
    icon: "LayoutDashboard",
    title: "Application de gestion",
    text: "Stock, ventes, factures, clients et tableaux de bord au même endroit, pour remplacer les cahiers et les fichiers Excel.",
    points: ["Stock & ventes", "Factures & clients", "Tableaux de bord"],
  },
  {
    icon: "Wrench",
    title: "Prestations informatiques",
    text: "Maintenance et mise à jour de votre site, nom de domaine et hébergement, formation de votre équipe aux outils numériques et à la bureautique.",
    points: ["Maintenance", "Domaine & hébergement", "Formation"],
  },
] as const;

export const benefits = ["Gagnez du temps", "Moins d'erreurs", "Pilotez votre activité d'un coup d'œil"];

export type Project = {
  title: string;
  subtitle: string;
  category: "Gestion" | "E-commerce/Billetterie" | "Éducation" | "Collaboration" | "Expérimentation";
  image?: string;
  problem: string;
  solution: string;
  tags: string[];
  projectUrl: string;
  codeUrl: string;
  demoUrl?: string; // Démo en ligne : À COMPLÉTER si disponible
  experimental?: boolean;
};

const P = "https://armando0151.github.io/Mon-Portfolio";
export const projects: Project[] = [
  {
    title: "DocuShare",
    subtitle: "GED sécurisée",
    category: "Gestion",
    image: `${P}/assets/images/DocuShare.png`,
    problem: "Des documents dispersés, difficiles à retrouver et à partager en sécurité.",
    solution: "Une plateforme de gestion documentaire avec droits d'accès, recherche et partage contrôlé.",
    tags: ["React", "Node.js", "MongoDB"],
    projectUrl: `${P}/projects/docushare.html`,
    codeUrl: site.github,
  },
  {
    title: "EventHub",
    subtitle: "Billetterie & réservations",
    category: "E-commerce/Billetterie",
    image: `${P}/assets/images/EventHub.png`,
    problem: "Vendre des billets et contrôler les entrées sans outil adapté.",
    solution: "Billetterie en ligne avec paiements, réservations et billets à QR code.",
    tags: ["React", "Express", "Stripe"],
    projectUrl: `${P}/projects/eventhub.html`,
    codeUrl: site.github,
  },
  {
    title: "TaskFlow",
    subtitle: "Collaboration SaaS en temps réel",
    category: "Collaboration",
    image: `${P}/assets/images/TaskFlow.png`,
    problem: "Des équipes qui se coordonnent par messages éparpillés.",
    solution: "Un espace de tâches partagé, mis à jour en temps réel pour toute l'équipe.",
    tags: ["React", "Socket.io", "Node.js"],
    projectUrl: `${P}/projects/taskflow.html`,
    codeUrl: site.github,
  },
  {
    title: "EduConnect",
    subtitle: "Plateforme de formation (LMS)",
    category: "Éducation",
    image: `${P}/assets/images/EduConnect.png`,
    problem: "Diffuser des cours et suivre les apprenants à distance.",
    solution: "Une plateforme de cours en ligne avec suivi de progression.",
    tags: ["React", "Node.js", "MySQL"],
    projectUrl: `${P}/projects/educonnect.html`,
    codeUrl: site.github,
  },
  {
    title: "HealthTrack",
    subtitle: "Suivi santé & notifications",
    category: "Gestion",
    image: `${P}/assets/images/HealthTrack.png`,
    problem: "Suivre des indicateurs de santé et ne rien oublier.",
    solution: "Une application de suivi avec rappels et notifications.",
    tags: ["React", "Node.js", "MongoDB"],
    projectUrl: `${P}/projects/healthtrack.html`,
    codeUrl: site.github,
  },
  {
    title: "VocalExpress",
    subtitle: "Réseau social vocal",
    category: "Collaboration",
    problem: "Échanger plus naturellement qu'à l'écrit.",
    solution: "Un réseau social basé sur des messages vocaux.",
    tags: ["React", "Node.js", "Socket.io"],
    projectUrl: `${P}/projects/vocalexpress.html`,
    codeUrl: site.github,
  },
  {
    title: "Netflix Clone",
    subtitle: "Projet d'expérimentation",
    category: "Expérimentation",
    problem: "S'exercer à reproduire une interface de streaming exigeante.",
    solution: "Une reproduction de l'interface de navigation de catalogue.",
    tags: ["React", "Tailwind"],
    projectUrl: `${P}/`,
    codeUrl: site.github,
    experimental: true,
  },
];

export const projectFilters = ["Tous", "Gestion", "E-commerce/Billetterie", "Éducation", "Collaboration"] as const;

// Prix : laissez vide ("") pour afficher « Sur devis », sinon ex. "150 000 FCFA"
export const packs = [
  {
    name: "Essentiel",
    price: "", // À COMPLÉTER
    featured: false,
    items: ["Site vitrine de 1 à 3 pages", "Adapté au mobile", "Bouton WhatsApp"],
  },
  {
    name: "Professionnel",
    price: "", // À COMPLÉTER
    featured: true,
    items: ["Site complet ou application web", "Formulaire de contact", "Référencement de base", "Formation à la prise en main"],
  },
  {
    name: "Sur mesure",
    price: "", // À COMPLÉTER
    featured: false,
    items: ["Application de gestion ou projet complexe", "Analyse du besoin", "Suivi et maintenance"],
  },
];

export const process = [
  { title: "Échange", text: "On discute de votre besoin, gratuitement, par WhatsApp ou par appel." },
  { title: "Proposition", text: "Je vous envoie un devis clair, avec les délais et les tarifs." },
  { title: "Création", text: "Je développe votre projet et je vous montre l'avancement." },
  { title: "Livraison & suivi", text: "Mise en ligne, formation, et assistance après la livraison." },
];

export const about = {
  text: "Je suis Armand Koffi, développeur web fullstack basé à San Pedro. Je conçois des sites et des applications qui répondent à de vrais besoins : simples à utiliser, solides et pensés pour votre activité. Je travaille avec des clients en Côte d'Ivoire et à l'international, et je reste disponible après la livraison.",
  why: ["Sur mesure", "Communication claire", "Respect des délais", "Assistance après livraison"],
};

export const sectors = [
  { icon: "Store", label: "Commerces" },
  { icon: "GraduationCap", label: "Écoles & centres de formation" },
  { icon: "UtensilsCrossed", label: "Restaurants" },
  { icon: "Briefcase", label: "Cabinets & services" },
  { icon: "HeartHandshake", label: "Associations" },
  { icon: "Rocket", label: "Entrepreneurs" },
] as const;

// Ajoutez ici uniquement de VRAIS témoignages. La section reste masquée tant que la liste est vide.
export const testimonials: { name: string; role: string; text: string }[] = [];

export const faqDelay = "Comptez en général 1 à 3 semaines pour un site vitrine, et davantage pour une application. Le délai exact figure dans le devis."; // À AJUSTER

export const faq = [
  { q: "Combien de temps pour créer mon site ou mon application ?", a: faqDelay },
  { q: "Comment se passe le paiement ?", a: "Un acompte au démarrage, puis le solde à la livraison. Les modalités sont précisées dans le devis." }, // À AJUSTER
  { q: "Puis-je modifier mon site moi-même plus tard ?", a: "Oui. Selon le projet, je peux prévoir un espace simple pour modifier vos contenus, et je vous forme à son utilisation." },
  { q: "Est-ce que vous vous occupez du nom de domaine et de l'hébergement ?", a: "Oui, je peux m'en charger pour vous ou vous accompagner pour les prendre à votre nom." },
  { q: "Travaillez-vous avec des clients à distance ?", a: "Oui. Tout peut se faire par WhatsApp, appel ou visioconférence, en Côte d'Ivoire comme à l'international." },
  { q: "Que se passe-t-il après la livraison ?", a: "Je reste disponible pour vos questions. Une assistance et une maintenance régulières sont possibles selon vos besoins." },
];
