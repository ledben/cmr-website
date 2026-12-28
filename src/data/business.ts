export const SITE_URL = 'https://dressin-cestas.com';

export const BUSINESS = {
  name: "Dress'in",
  alternateName: "Dress'in - Comptoir de la Mode Responsable",
  tagline: "Boutique de Vêtements Femme & Dépôt-Vente à Cestas",
  description:
    "Découvrez Dress'in, votre boutique de mode femme à Cestas. Vêtements, chaussures et accessoires de marque en seconde main. Dépôt-vente chic pour une garde-robe durable.",
  shortDescription:
    "Boutique de mode et dépôt-vente à Cestas (Gironde) : vêtements femme, homme et enfant (+8 ans), chaussures, sacs et accessoires de marque en seconde main.",
  owner: 'Nathalie',
  email: 'nathalie@dressin-cestas.com',
  telephone: '+33748458848',
  telephoneDisplay: '07 48 45 88 48',
  appointmentNote: 'Par téléphone ou par SMS au 07 48 45 88 48 (pas de message vocal)',
  priceRange: '€€',
  address: {
    streetAddress: '22 place du Chanoine Patry',
    addressLocality: 'Cestas',
    postalCode: '33610',
    addressRegion: 'Gironde',
    addressCountry: 'FR',
    formatted: '22 place du Chanoine Patry, 33610 Cestas',
  },
  geo: {
    latitude: 44.7397,
    longitude: -0.6819,
  },
  mapsUrl: 'https://www.google.com/maps/place/22+Place+du+Chanoine+Patry,+33610+Cestas',
  social: {
    instagram: 'https://www.instagram.com/dressin_cestas/',
    facebook: 'https://www.facebook.com/dressin_cestas-104151251342418/',
  },
  areaServed: [
    'Cestas',
    'Canéjan',
    'Gradignan',
    'Pessac',
    'Léognan',
    'Marcheprime',
    'Mérignac',
    'Bordeaux Métropole',
    'Gironde',
  ],
  brands: [
    'Stella Forest',
    'Zadig & Voltaire',
    'Sézane',
    'Comptoir des Cotonniers',
    'American Vintage',
    'Tommy Hilfiger',
    'Promod',
    'Zara',
    'New Balance',
    'Adidas',
    'Bocage',
    'Tamaris',
  ],
  localCreators: [
    'Claire Berteau',
    'Maison Charlie',
    'Deba Creation',
    'Atelier Lilo',
    'Bouj&Co',
  ],
  consignmentPolicy: {
    appointmentRequired: true,
    dropOffDays: 'Du mardi au vendredi toute la journée et le samedi matin',
    durationMonths: 2,
    sellerCommissionPercent: 50,
    unsoldPolicy: 'Récupération par le déposant ou don gracieux à des associations caritatives',
    acceptedItems:
      'Vêtements femme, homme et enfant de plus de 8 ans, chaussures, sacs à main et accessoires de mode récents, en excellent état, propres, de saison, lavés, repassés et mis sur cintre.',
    returnPolicy:
      "Ventes finales : ni échange ni remboursement sur les articles achetés en dépôt-vente.",
  },
} as const;

export interface OpeningHourRow {
  day: string;
  schemaDay: string;
  time: string;
  closed: boolean;
  slots: { opens: string; closes: string }[];
}

export const OPENING_HOURS: OpeningHourRow[] = [
  { day: 'Lundi', schemaDay: 'Monday', time: 'Fermé', closed: true, slots: [] },
  {
    day: 'Mardi',
    schemaDay: 'Tuesday',
    time: '10:15 – 12:15, 14:45 – 19:00',
    closed: false,
    slots: [
      { opens: '10:15', closes: '12:15' },
      { opens: '14:45', closes: '19:00' },
    ],
  },
  {
    day: 'Mercredi',
    schemaDay: 'Wednesday',
    time: '10:15 – 12:15, 14:45 – 19:00',
    closed: false,
    slots: [
      { opens: '10:15', closes: '12:15' },
      { opens: '14:45', closes: '19:00' },
    ],
  },
  {
    day: 'Jeudi',
    schemaDay: 'Thursday',
    time: '10:15 – 12:15, 14:45 – 19:00',
    closed: false,
    slots: [
      { opens: '10:15', closes: '12:15' },
      { opens: '14:45', closes: '19:00' },
    ],
  },
  {
    day: 'Vendredi',
    schemaDay: 'Friday',
    time: '10:15 – 12:15, 14:45 – 19:00',
    closed: false,
    slots: [
      { opens: '10:15', closes: '12:15' },
      { opens: '14:45', closes: '19:00' },
    ],
  },
  {
    day: 'Samedi',
    schemaDay: 'Saturday',
    time: '10:15 – 12:15, 15:00 – 19:00',
    closed: false,
    slots: [
      { opens: '10:15', closes: '12:15' },
      { opens: '15:00', closes: '19:00' },
    ],
  },
  { day: 'Dimanche', schemaDay: 'Sunday', time: 'Fermé', closed: true, slots: [] },
];

export const DEPOT_STEPS = [
  {
    number: '01',
    title: 'Prenez rendez-vous',
    description:
      'Nous réceptionnons les dépôts du mardi au vendredi toute la journée et le samedi matin.',
  },
  {
    number: '02',
    title: 'Attendez',
    description: 'La durée du dépôt de votre vêtement est de 2 mois.',
  },
  {
    number: '03',
    title: 'Gagnez',
    description: 'Vous toucherez 50% du montant total des ventes.',
  },
  {
    number: '04',
    title: 'Récupérez',
    description:
      'Si vous décidez de ne pas récupérer vos articles invendus, ils seront remis gracieusement à des associations.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Quels types d'articles acceptez-vous en dépôt ?",
    answer:
      "Nous acceptons les vêtements pour femmes, hommes et enfants de plus de 8 ans, ainsi que les chaussures, sacs à main et accessoires de mode. Tous les articles doivent être récents, en excellent état, propres, de saison, lavés, repassés et mis sur cintre.",
  },
  {
    question: 'Comment fonctionne le processus de dépôt-vente ?',
    answer:
      'Il est impératif de prendre rendez-vous avant de présenter vos articles. Nous effectuons une sélection ensemble, puis nous fixons les prix. Vos articles sont mis en vente pour une durée de deux mois. Vous percevez 50% sur les ventes réalisées.',
  },
  {
    question: 'Comment prendre rendez-vous ?',
    answer: 'Par téléphone ou par SMS au 07 48 45 88 48 (pas de message vocal).',
  },
  {
    question: "Quels sont vos horaires d'ouverture ?",
    answer:
      'La boutique est ouverte du mardi au vendredi de 10h15 à 12h15 et de 14h45 à 19h00, et le samedi de 10h15 à 12h15 et de 15h00 à 19h00. Nous sommes fermés le dimanche et le lundi.',
  },
  {
    question: 'Puis-je retourner un article acheté en boutique ?',
    answer:
      "Les articles achetés en dépôt-vente sont des ventes finales. Nous ne proposons ni échange, ni remboursement. Nous vous encourageons à bien vérifier les articles avant l'achat.",
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Bénédicte',
    date: 'Décembre 2025',
    datePublished: '2025-12-01',
    text: 'Venue pour découvrir la boutique sur la commune et pas déçue. De très belles pièces, une boutique agréable et rangée et le personnel très agréable.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sophie',
    date: 'Octobre 2025',
    datePublished: '2025-10-01',
    text: 'C’est toujours un plaisir de venir chez Dress’in, boutique de vêtements seconde main de qualité. On y trouve de belles marques et les vêtements sont sélectionnés avec exigence.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Christèle',
    date: 'Mai 2025',
    datePublished: '2025-05-01',
    text: "Nathalie a le sens de la mode et sait dénicher pour ses clients de véritables petites pépites vendues à un prix très raisonnable. Toujours de bonne humeur et de bon conseil, Nathalie prête une attention personnalisée à toute personne qui franchit la porte de sa boutique pour la première comme pour la centième fois. De la couleur, de la qualité, des marques, de la diversité, des petits prix, de la bonne humeur sont autant de marques de fabrique de cette boutique. Je m'habille quasi exclusivement chez Dress'in et je recommande très vivement l'endroit !",
    rating: 5,
  },
  {
    id: 4,
    name: 'Michèle',
    date: 'Mars 2025',
    datePublished: '2025-03-01',
    text: "Joli magasin où l'on trouve de très beaux vêtements et le plus une super ambiance ! Il faut y aller, on passe un très bon moment et on ne repart jamais les mains vides ! 👍",
    rating: 5,
  },
] as const;
