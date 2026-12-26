import type { Dictionary } from "./types";

const fr: Dictionary = {
  lang: "fr",
  nav: {
    opening: "Shmatov Family Fund",
    family: "La Famille",
    work: "L'Œuvre",
    books: "Livres",
    arc: "Méthodologie ARC",
    press: "Presse et Archives",
    contact: "Contact",
  },
  metaTitle: {
    opening: "Shmatov Family Fund",
    family: "La Famille — Shmatov Family Fund",
    work: "L'Œuvre — Shmatov Family Fund",
    books: "Livres — Shmatov Family Fund",
    arc: "Méthodologie ARC — Shmatov Family Fund",
    press: "Presse et Archives — Shmatov Family Fund",
    contact: "Contact — Shmatov Family Fund",
  },
  description: {
    opening: "Le site officiel du Shmatov Family Fund. Beira. Quelimane. Nairobi. Dubaï. France.",
    family: "Marina, Artem, Elena et Anita Shmatova. Financé par la seule famille.",
    work: "L'école de Mungassa, Vila Massane, la Bibliothèque Shmatov, l'éducation et l'hôpital de Quelimane.",
    books: "Livres de Marina Shmatova. Un livre s'achète sur Amazon ; les quatre autres sont distribués par la famille.",
    arc: "Architecture de la cognition responsable. ARC. Norme institutionnelle de la qualité de l'information.",
    press: "Diário de Moçambique. L'école de Mungassa, 4 mars 2023 ; la première maison à Vila Massane.",
    contact: "Pour les partenariats, la presse et le cours ARC, écrire au Fonds.",
  },
  header: {
    home: "Shmatov Family Fund — ouverture",
    menu: "Menu",
    close: "Fermer",
    language: "Langue",
  },
  geo: [
    { region: "Mozambique", places: "Beira · Quelimane · Chimoio" },
    { region: "Afrique de l'Est", places: "Nairobi · Tanzanie" },
    {
      region: "Afrique australe",
      places: "Zambie · Zimbabwe · Malawi · Botswana · Afrique du Sud (Mpumalanga)",
    },
    { region: "Afrique de l'Ouest et centrale", places: "Niger · République démocratique du Congo" },
    { region: "Océan Indien", places: "Seychelles · Maurice · Maldives" },
    { region: "Asie", places: "Indonésie · Malaisie · Philippines" },
    { region: "Europe et Golfe", places: "France · Dubaï" },
    { region: "Amériques", places: "Venezuela" },
  ],
  opening: {
    title: "SHMATOV FAMILY FUND",
    places: "Beira. Quelimane. Nairobi. Dubaï. France.",
    caption: "Beira. Marina Shmatova.",
  },
  family: {
    heading: "La Famille",
    members: [
      {
        number: "01",
        name: "MARINA SHMATOVA",
        role: "Fondatrice",
        bio: [
          "Géologue. Investisseuse. Écrivaine.",
          "Université russe d'État de prospection géologique, Moscou.",
          "Strategic Investment Management, Cambridge.",
          "Plus de cent pays.",
          "Fondatrice de la Nia Safi Charity Foundation et du Shmatov Family Fund.",
          "Auteure de cinq livres.",
          "YouTube : @marinatheelephant",
          "En 2019, après le cyclone Idai, elle est venue à Beira.",
          "Elle est restée.",
        ],
      },
      {
        number: "02",
        name: "ARTEM SHMATOV",
        role: "Cofondateur",
        bio: [
          "Aviation. Logistique internationale. Activités industrielles entre la Russie et l'Afrique.",
          "Production, certification, import et export.",
          "Il arrive avec une direction préparée, non avec une demande.",
        ],
      },
      {
        number: "03",
        name: "ELENA SHMATOVA",
        role: "Cofondatrice",
        bio: [
          "Candidate ès sciences psychologiques. Psychologue clinicienne. Psychothérapeute. Enseignante en psychologie.",
          "Plus de 5 000 consultations. Dix ans de pratique.",
          "Auteure de travaux scientifiques en psychologie.",
          "Son domaine au sein du Fonds : l'éducation, la résilience psychologique, la stabilité de la personne et de la famille.",
        ],
      },
      {
        number: "04",
        name: "ANITA SHMATOVA",
        role: "Cofondatrice, France",
        bio: [
          "Actrice. Professeure de yoga.",
          "Son domaine au sein du Fonds : l'art, le corps, la culture, la restauration de la personne par le mouvement.",
        ],
      },
    ],
    closing: ["Quatre noms. Une famille. Une exigence. Financé par la seule famille."],
  },
  work: {
    heading: "L'Œuvre",
    mungassa: {
      number: "01",
      title: "BEIRA, MOZAMBIQUE — 2019 / 2023",
      paragraphs: [
        "Escola Primária Completa de Mungassa.",
        "Détruite par le cyclone Idai en mars 2019.",
        "Réhabilitée par la Nia Safi Charity Foundation.",
        "Première pierre posée avec l'Administrateur de Beira, José Mutoroma.",
        "Diário de Moçambique, 4 mars 2023.",
        "Quatre salles de classe et le bloc administratif restaurés.",
        "3 843 élèves, de la première à la sixième année.",
        "La plaque de l'école porte l'inscription : NIA SAFI ESCOLA.",
        "Fondée en 2023 par Marina Shmatova, avec le soutien de sa famille.",
      ],
      figures: [
        { photo: "p07", caption: "Beira, 2019. École de Mungassa avant réhabilitation." },
        { photo: "p08", caption: "Beira, 2019 / 2023. École de Mungassa, première pierre." },
        { photo: "p09", caption: "Beira, 2023. École de Mungassa après réhabilitation." },
        { photo: "p10", caption: "Beira, 2023. Plaque, NIA SAFI ESCOLA." },
      ],
    },
    vila: {
      number: "02",
      title: "VILA MASSANE, BEIRA",
      paragraphs: [
        "Première maison construite et remise à une famille de neuf personnes qui avait perdu son foyer après le cyclone Idai.",
        "Documentée dans le Diário de Moçambique.",
        "La presse a consigné l'engagement de la famille : d'autres maisons pour les familles vulnérables suivraient.",
      ],
      figure: { photo: "p11", caption: "Vila Massane, Beira. Maison, remise des clés." },
    },
    library: {
      number: "03",
      title: "BIBLIOTHÈQUE SHMATOV",
      paragraphs: ["Des livres. Des livres pour enfants. Des bibliothèques.", "En cours de développement."],
      figure: { photo: "library", caption: "Beira. Pages à colorier pour enfants." },
    },
    education: {
      number: "04",
      title: "ÉDUCATION",
      paragraphs: [
        "L'école comme bâtiment ne suffit pas.",
        "Le travail éducatif du Fonds porte sur la manière dont une personne apprend à penser, à décider et à assumer la responsabilité.",
      ],
    },
    hospital: {
      number: "05",
      title: "QUELIMANE, MOZAMBIQUE — 2020",
      lead: "Hôpital. 1 000 lits.",
      line: "Un chapitre achevé de l'œuvre de la famille au Mozambique.",
      figure: { photo: "p06", caption: "Quelimane, 2020. Hôpital." },
    },
  },
  books: {
    heading: "Livres de Marina Shmatova.",
    items: [
      {
        number: "01",
        photo: "p14",
        titles: ["Trees Think in Blossom"],
        buyLabel: "Acheter sur Amazon",
      },
      {
        number: "02",
        photo: "p15",
        titles: ["Марина и Слон. Легенды Кении", "Marina and the Elephant. Legends of Kenya"],
      },
      {
        number: "03",
        photo: "p16",
        titles: ["Orações para Crianças"],
      },
      {
        number: "04",
        photo: "p17",
        titles: [
          "Индонезия, которую мне рассказала та, кто говорит с духами",
          "Indonesia, as Told to Me by the One Who Speaks with Spirits",
        ],
      },
      {
        number: "05",
        photo: "p18",
        titles: [
          "Методология ARC. Архитектура ответственного познания",
          "ARC Methodology. Architecture of Responsible Cognition",
        ],
      },
    ],
    statement: [
      "Un livre s'achète sur Amazon. Les recettes de ses ventes sont affectées par le Fonds à l'enrichissement des bibliothèques et à la construction d'écoles.",
      "Les quatre autres livres sont distribués par la famille dans les écoles et les hôpitaux.",
      "Il ne s'agit pas d'une collecte de dons.",
    ],
    youtubeLabel: "YouTube : @marinatheelephant",
  },
  arc: {
    title: "Architecture de la cognition responsable. ARC.",
    subtitle: "Norme institutionnelle de la qualité de l'information.",
    support: "Développée avec le soutien du Shmatov Fund.",
    intro: [
      "ARC est une méthodologie systémique de travail avec l'information, pour des personnes de tout âge, des équipes, des écoles et des organisations.",
      "Tout signal entrant — un message, une conversation, une actualité, une image, un phénomène naturel — est traduit d'une réponse émotionnelle et cognitive en vérification, en choix d'action et en responsabilité des conséquences.",
    ],
    statusesHeading: "1. Trois statuts",
    statuses: [
      {
        code: "BD",
        name: "Baseline Data",
        text: "Le signal est enregistré, la réaction est remarquée. Sans vérification, l'information vaut un zéro conscient : on ne s'y fie pas, on ne la transmet pas — une étape sûre avant vérification.",
      },
      {
        code: "VC",
        name: "Verified Context",
        text: "Les faits sont séparés des opinions, des émotions et des valeurs. La source et les fondements sont vérifiés. Le sens est transmis sans déformation, avec le degré de certitude et les conséquences.",
      },
      {
        code: "RA",
        name: "Responsible Action",
        text: "Le savoir vérifié est traduit en action conjointe constructive, avec une vérification suffisante et la prise en compte des conséquences.",
      },
    ],
    contoursHeading: "2. Trois contours",
    contours: [
      {
        code: "IC",
        name: "Individual Contour",
        text: "Le corps, les émotions, le langage, la mémoire, l'expérience personnelle, les valeurs. Vérifié par l'auto-observation.",
      },
      {
        code: "CC",
        name: "Contact Contour",
        text: "La famille, l'entourage proche, l'école, le travail, l'équipe, la communauté locale. Vérifié par le dialogue direct et la pratique commune.",
      },
      {
        code: "EC",
        name: "Extended Contour",
        text: "Les médias, les institutions, les marchés, l'État, les processus naturels, les conséquences à long terme. Vérifié par des sources indépendantes et des données d'origine.",
      },
    ],
    cycleHeading: "3. Le cycle en sept étapes",
    steps: [
      "Remarquer le signal et la réaction.",
      "Nommer le type d'énoncé.",
      "Marquer une pause avant toute transmission.",
      "Vérifier la source et les fondements.",
      "Séparer les faits des opinions et des émotions.",
      "Évaluer les conséquences.",
      "Choisir BD, VC ou RA.",
    ],
    centred: "Remarquer. Vérifier. Choisir. Agir ensemble de manière constructive.",
    researchHeading: "4. Recherche et éthique",
    research: [
      "Recherche de terrain avec JSTM et Signal Daily.",
      "Participation volontaire. Consentement éclairé pour les mineurs.",
      "Journaux anonymisés.",
      "Aucune évaluation d'une personne sur une première réaction.",
    ],
    course: "Nouveau cours sur l'architecture de la cognition responsable. Prochainement.",
  },
  press: {
    heading: "Presse et Archives",
    items: [
      {
        number: "01",
        photo: "p12",
        headline: "Nia Safi Charity Foundation reabilita Escola de Mungassa",
        translation: "La Nia Safi Charity Foundation réhabilite l'école de Mungassa.",
        caption: "Diário de Moçambique, 4 mars 2023. La réhabilitation de l'école de Mungassa.",
      },
      {
        number: "02",
        photo: "p13",
        headline: "Diário de Moçambique",
        translation: null,
        caption: "Diário de Moçambique. La première maison à Vila Massane.",
      },
    ],
    youtubeLabel: "YouTube : @marinatheelephant",
  },
  contact: {
    heading: "Contact",
    line: "Pour les partenariats, la presse et le cours ARC, écrire au Fonds.",
    finalPlaces: "Beira. Quelimane. Nairobi.",
  },
  footer: {
    fundingStatement:
      "L'ensemble des constructions, du travail éducatif, des bibliothèques et des publications du Fonds est financé exclusivement par les fonds propres de la famille Shmatov. Aucun paiement, aucun panier et aucune collecte de dons n'ont lieu sur ce site.",
    copyright: "© 2026 Shmatov Family Fund",
    links: "Liens",
    videoArchiveLabel: "Archives vidéo",
    youtubeChannelLabel: "Chaîne YouTube",
    videoLabel: "Vidéo",
  },
};

export default fr;
