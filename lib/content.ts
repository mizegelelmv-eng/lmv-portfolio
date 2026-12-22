export const profile = {
  name: 'LMV Mizegele',
  location: 'Kinshasa, RDC',
  email: 'mizegelelmv@gmail.com',
  whatsapp: '243985990399',
  github: 'https://github.com/mizegelelmv-eng',
  linkedin: 'https://www.linkedin.com/in/lmv-mizegele-014165445',
};
export const projects = [
  {
    slug: 'shopflow', name: 'ShopFlow', category: 'E-commerce', type: 'commerce',
    summary: 'Une boutique en ligne pensée pour une navigation fluide sur tous les écrans.',
    description: 'Concept de boutique responsive avec un catalogue structuré et une présentation claire des produits. Le travail explore la hiérarchie visuelle et les interactions du parcours d’achat.',
    stack: ['Astro', 'CSS', 'JavaScript'],
    focus: ['Catalogue et fiches produit', 'Mise en page responsive', 'Présentation du panier'],
  },
  {
    slug: 'dashcore', name: 'DashCore', category: 'Interface SaaS', type: 'dashboard',
    summary: 'Un tableau de bord qui rend les données faciles à parcourir.',
    description: 'Concept de tableau de bord d’administration avec navigation latérale, tableaux et visualisations. La conception privilégie la lisibilité des informations et la cohérence des composants.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    focus: ['Navigation latérale', 'Visualisation des données', 'Composants réutilisables'],
  },
  {
    slug: 'lumina', name: 'Lumina', category: 'Landing page', type: 'landing',
    summary: 'Une page de lancement pour présenter un produit numérique.',
    description: 'Concept de page de lancement pour une startup technologique. La structure met en valeur la proposition du produit, ses fonctionnalités et les points de contact.',
    stack: ['Astro', 'CSS', 'Animation'],
    focus: ['Structure éditoriale', 'Animations légères', 'Appels à l’action'],
  },
] as const;
export const services = [
  { title: 'Sites vitrines', text: 'Des sites adaptés à votre activité, avec une structure claire et une expérience mobile soignée.' },
  { title: 'Interfaces web', text: 'Des interfaces pour vos outils et tableaux de bord, conçues pour faciliter les tâches du quotidien.' },
  { title: 'Refonte & optimisation', text: 'Une amélioration de la présentation, de la lisibilité et des performances de votre site.' },
];
