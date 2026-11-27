/* =========================================================
   CONTENU DU SITE — c'est ici que tu modifies tes infos.
   Pas besoin de toucher au HTML pour changer les textes.
   ========================================================= */

const SITE = {
  nom: "Soda Lo",
  initiales: "SL",
  roles: [                          // phrases de l'effet machine à écrire
    "Développeuse web freelance",
    "Je crée des sites vitrines",
    "Je code des boutiques en ligne",
    "Je simplifie la gestion de votre entreprise",
    "Je rends votre activité visible"
  ],
  accroche: "Je crée des sites web modernes et des applications de gestion, rapides et adaptés au mobile, pour les commerçants, entrepreneurs et petites entreprises au Sénégal.",
  bio: "Récemment formée en développement web, j'aide les commerçants et entrepreneurs à être visibles sur Internet. J'écoute vos besoins, je vous explique chaque étape simplement et je reste disponible après la mise en ligne.",
  ville: "Dakar, Sénégal — et à distance",
  whatsapp: "221783269093",         // format international, sans + ni espaces
  whatsappAffiche: "+221 78 326 90 93",
  whatsappMessage: "Bonjour, je souhaite un devis pour un site web.",
  email: "sodal7467@gmail.com",
  cv: "",                           // ← mets "assets/cv.pdf" quand le fichier est ajouté (vide = bouton caché)
  hebergeur: "GitHub, Inc. (GitHub Pages) — 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA",

  // Formulaires : crée un compte gratuit sur https://formspree.io
  // et colle l'adresse de ton formulaire ici. Si vide, les messages
  // sont envoyés via WhatsApp.
  formspreeContact: "",
  formspreeTemoignage: "",

  stats: { projets: 4, clients: 1, technos: 8 },

  socials: [                       // ajoute LinkedIn / Instagram ici quand tu as les liens
    { nom: "GitHub", url: "https://github.com/sodal7467-eng" }
  ]
};

const SERVICES = [
  { icone: "🏪", titre: "Site vitrine", texte: "Présentez votre activité, vos produits et vos coordonnées. Idéal pour être trouvé sur Google.", prix: "À partir de 75 000 FCFA", delai: "1 à 2 semaines" },
  { icone: "🛒", titre: "Boutique en ligne", texte: "Catalogue de produits, commandes par WhatsApp ou paiement en ligne.", prix: "À partir de 300 000 FCFA", delai: "2 à 4 semaines" },
  { icone: "📊", titre: "Gestion d'entreprise", texte: "Une application sur mesure pour suivre vos ventes, votre stock, vos clients, vos factures ou votre personnel. Fini les cahiers et les fichiers Excel éparpillés.", prix: "Sur devis", delai: "3 à 6 semaines" },
  { icone: "✨", titre: "Refonte de site", texte: "Votre site est ancien ou lent ? Je le modernise et l'adapte au mobile.", prix: "Sur devis", delai: "Selon le projet" },
  { icone: "🛠️", titre: "Maintenance", texte: "Mises à jour, sauvegardes, modifications de contenu : je m'occupe de tout.", prix: "À partir de 15 000 FCFA / mois", delai: "Continu" }
];

/* Projets réels. Quand un projet est en ligne, mets son adresse dans « lien »
   (le bouton « Voir le site » apparaît tout seul). Captures dans assets/projets/ */
const PROJETS = [
  {
    titre: "Quincaillerie NPM",
    categorie: "E-commerce",
    image: "assets/projets/plateforme-npm.jpg",
    resume: "Boutique en ligne + logiciel de gestion complet pour une quincaillerie.",
    contexte: "Une quincaillerie voulait vendre en ligne, mais aussi arrêter de tout noter dans des cahiers : ventes au comptoir, crédits des clients, dépenses, factures.",
    role: "Conception, développement complet (site client et espace d'administration), sécurité et mise en place de l'installation automatique.",
    technos: ["PHP", "MySQL", "JavaScript", "HTML / CSS"],
    resultat: "Les clients consultent le catalogue et commandent en ligne. Le gérant suit ses produits, ses ventes en magasin, ses factures, les crédits clients, ses dépenses et reçoit un rapport mensuel, le tout depuis son téléphone ou son ordinateur.",
    lien: "#", code: "https://github.com/sodal7467-eng/plateformeNPM"
  },
  {
    titre: "Gestion d'école primaire",
    categorie: "Gestion",
    image: "assets/projets/gestion-ecole.jpg",
    resume: "Notes, bulletins PDF, emplois du temps, absences et paiements pour une école.",
    contexte: "Une école élémentaire de Keur Massar calculait les moyennes et rédigeait les bulletins à la main chaque trimestre : beaucoup de temps perdu et des erreurs.",
    role: "Analyse des besoins avec l'école, conception de la base de données, développement complet et guide de mise en ligne.",
    technos: ["PHP", "MySQL", "PDF (dompdf)", "HTML / CSS"],
    resultat: "Les enseignants saisissent les notes, les moyennes et les rangs sont calculés automatiquement et les bulletins de toute une classe sont générés en PDF en un clic. L'école gère aussi les élèves (import depuis Excel), les emplois du temps, les absences, les paiements et un espace parents.",
    lien: "#", code: "#"
  },
  {
    titre: "ESSIM — École Supérieure de Santé",
    categorie: "Gestion",
    image: "assets/projets/essim.png",
    resume: "Site de l'école, pré-inscription en ligne et plateforme de gestion complète.",
    contexte: "Une école de santé de Dakar voulait un site vitrine pour présenter ses 7 filières, recevoir les pré-inscriptions en ligne et gérer étudiants, notes, paiements et emplois du temps au même endroit.",
    role: "Conception et développement complet : site public, pré-inscription avec pièces jointes, espaces étudiant et enseignant, back-office d'administration et mise en ligne.",
    technos: ["Laravel", "PHP", "MySQL", "HTML / CSS"],
    resultat: "Les candidats s'inscrivent en ligne et suivent leur dossier. Les étudiants consultent notes, bulletins, emploi du temps et paiements ; les enseignants saisissent notes et absences ; l'administration pilote candidatures, paiements, boutique et statistiques de visites.",
    lien: "https://essim-sante.com", code: "#"
  },
  {
    titre: "Satin Intime",
    categorie: "E-commerce",
    image: "assets/projets/satinintime.png",
    resume: "Boutique en ligne de lingerie et beauté, avec tontines et espace de gestion.",
    contexte: "Une boutique de lingerie, nuisettes et coffrets cadeaux à Dakar voulait vendre en ligne avec une livraison discrète, et proposer à ses clientes de payer leurs articles par tontine (versements échelonnés).",
    role: "Conception et développement complet : boutique et panier, commande, système de tontines avec suivi par la cliente, et espace d'administration. Mise en ligne incluse.",
    technos: ["Laravel", "PHP", "MySQL", "HTML / CSS"],
    resultat: "Les clientes parcourent le catalogue, commandent en ligne ou s'inscrivent à une tontine et suivent leurs versements. La gérante gère ses produits (avec photos), ses commandes, ses tontines, ses achats, ses finances et les statistiques de visites depuis un seul espace.",
    lien: "https://satinintime.com", code: "#"
  }
];

/* Témoignages APPROUVÉS (affichés sur le site).
   Quand tu reçois un nouvel avis, vérifie-le puis ajoute-le ici. */
const TEMOIGNAGES = [
  // Exemple de format :
  // { nom: "Awa D.", activite: "Commerçante", note: 5, texte: "Son avis ici.", projet: "Site vitrine" },
];

const COMPETENCES = [
  { nom: "HTML / CSS", niveau: 90 },
  { nom: "JavaScript", niveau: 75 },
  { nom: "PHP / MySQL", niveau: 80 },
  { nom: "Responsive design", niveau: 90 },
  { nom: "React", niveau: 60 },
  { nom: "Git / GitHub", niveau: 70 },
  { nom: "Figma", niveau: 65 }
];
