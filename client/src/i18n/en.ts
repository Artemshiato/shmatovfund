import type { Dictionary } from "./types";

const en: Dictionary = {
  lang: "en",
  nav: {
    opening: "Shmatov Family Fund",
    family: "The Family",
    work: "The Work",
    books: "Books",
    arc: "ARC Methodology",
    press: "Press and Archive",
    contact: "Contact",
  },
  metaTitle: {
    opening: "Shmatov Family Fund",
    family: "The Family — Shmatov Family Fund",
    work: "The Work — Shmatov Family Fund",
    books: "Books — Shmatov Family Fund",
    arc: "ARC Methodology — Shmatov Family Fund",
    press: "Press and Archive — Shmatov Family Fund",
    contact: "Contact — Shmatov Family Fund",
  },
  description: {
    opening: "The official website of Shmatov Family Fund. Beira. Quelimane. Nairobi. Dubai. France.",
    family: "Marina, Artem, Elena and Anita Shmatova. Funded solely by the family.",
    work: "Mungassa School, Vila Massane, the Shmatov Library, education and the hospital in Quelimane.",
    books: "Books by Marina Shmatova. One book is purchased on Amazon; the other four are distributed by the family.",
    arc: "Architecture of Responsible Cognition. ARC. Institutional Standard for Quality of Information.",
    press: "Diário de Moçambique. Mungassa School, 4 March 2023; the first house in Vila Massane.",
    contact: "For partnerships, press and the ARC course, write to the Fund.",
  },
  header: {
    home: "Shmatov Family Fund — opening",
    menu: "Menu",
    close: "Close",
    language: "Language",
  },
  geo: [
    { region: "Mozambique", places: "Beira · Quelimane · Chimoio" },
    { region: "East Africa", places: "Nairobi · Tanzania" },
    {
      region: "Southern Africa",
      places: "Zambia · Zimbabwe · Malawi · Botswana · South Africa (Mpumalanga)",
    },
    { region: "West and Central Africa", places: "Niger · Democratic Republic of the Congo" },
    { region: "Indian Ocean", places: "Seychelles · Mauritius · Maldives" },
    { region: "Asia", places: "Indonesia · Malaysia · Philippines" },
    { region: "Europe and the Gulf", places: "France · Dubai" },
    { region: "Americas", places: "Venezuela" },
  ],
  opening: {
    title: "SHMATOV FAMILY FUND",
    places: "Beira. Quelimane. Nairobi. Dubai. France.",
    caption: "Beira. Marina Shmatova.",
  },
  family: {
    heading: "The Family",
    members: [
      {
        number: "01",
        name: "MARINA SHMATOVA",
        role: "Founder",
        bio: [
          "Geologist. Investor. Writer.",
          "Russian State Geological Prospecting University, Moscow.",
          "Strategic Investment Management, Cambridge.",
          "More than one hundred countries.",
          "Founder of Nia Safi Charity Foundation and Shmatov Family Fund.",
          "Author of five books.",
          "YouTube: @marinatheelephant",
          "In 2019, after Cyclone Idai, she came to Beira.",
          "She remained.",
        ],
      },
      {
        number: "02",
        name: "ARTEM SHMATOV",
        role: "Co-founder",
        bio: [
          "Aviation. International logistics. Industrial operations between Russia and Africa.",
          "Production, certification, import and export.",
          "He enters with a direction prepared, not with a request.",
        ],
      },
      {
        number: "03",
        name: "ELENA SHMATOVA",
        role: "Co-founder",
        bio: [
          "Candidate of Psychological Sciences. Clinical psychologist. Psychotherapist. Lecturer in psychology.",
          "More than 5,000 consultations. Ten years of practice.",
          "Author of scientific work on psychology.",
          "Her field within the Fund: education, psychological resilience, the stability of the person and the family.",
        ],
      },
      {
        number: "04",
        name: "ANITA SHMATOVA",
        role: "Co-founder, France",
        bio: [
          "Actress. Professor of yoga.",
          "Her field within the Fund: art, the body, culture, the restoration of the person through movement.",
        ],
      },
    ],
    closing: ["Four names. One family. One standard. Funded solely by the family."],
  },
  work: {
    heading: "The Work",
    mungassa: {
      number: "01",
      title: "BEIRA, MOZAMBIQUE — 2019 / 2023",
      paragraphs: [
        "Escola Primária Completa de Mungassa.",
        "Destroyed by Cyclone Idai, March 2019.",
        "Rehabilitated through Nia Safi Charity Foundation.",
        "First stone laid with the Administrator of Beira, José Mutoroma.",
        "Diário de Moçambique, 4 March 2023.",
        "Four classrooms and the administrative block restored.",
        "3,843 pupils, grades one to six.",
        "The plaque on the school reads: NIA SAFI ESCOLA.",
        "Founded in 2023 by Marina Shmatova, with the support of her family.",
      ],
      figures: [
        { photo: "p07", caption: "Beira, 2019. Mungassa School before rehabilitation." },
        { photo: "p08", caption: "Beira, 2019 / 2023. Mungassa School, first stone." },
        { photo: "p09", caption: "Beira, 2023. Mungassa School after rehabilitation." },
        { photo: "p10", caption: "Beira, 2023. Plaque, NIA SAFI ESCOLA." },
      ],
    },
    vila: {
      number: "02",
      title: "VILA MASSANE, BEIRA",
      paragraphs: [
        "First house built and delivered to a family of nine who had lost their home after Cyclone Idai.",
        "Documented in Diário de Moçambique.",
        "The press recorded the family's undertaking: further houses for vulnerable families would follow.",
      ],
      figure: { photo: "p11", caption: "Vila Massane, Beira. House, delivery of the keys." },
    },
    library: {
      number: "03",
      title: "SHMATOV LIBRARY",
      paragraphs: ["Books. Children's books. Libraries.", "In development."],
      figure: {
        photo: "library",
        caption: "Beira. Colouring pages for children.",
      },
    },
    education: {
      number: "04",
      title: "EDUCATION",
      paragraphs: [
        "Schools as buildings are not sufficient.",
        "The Fund's educational work concerns how a person learns to think, to decide, and to bear responsibility.",
      ],
    },
    hospital: {
      number: "05",
      title: "QUELIMANE, MOZAMBIQUE — 2020",
      lead: "Hospital. 1,000 beds.",
      line: "A completed chapter in the family's work in Mozambique.",
      figure: { photo: "p06", caption: "Quelimane, 2020. Hospital." },
    },
  },
  books: {
    heading: "Books by Marina Shmatova.",
    items: [
      {
        number: "01",
        photo: "p14",
        titles: ["Trees Think in Blossom"],
        buyLabel: "Buy on Amazon",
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
        titles: ["Методология ARC. Архитектура ответственного познания", "ARC Methodology. Architecture of Responsible Cognition"],
      },
    ],
    statement: [
      "One book is purchased on Amazon. Revenue from its sales is directed by the Fund to replenish libraries and build schools.",
      "The other four books are distributed by the family in schools and hospitals.",
      "This is not donation collection.",
    ],
    youtubeLabel: "YouTube: @marinatheelephant",
  },
  arc: {
    title: "Architecture of Responsible Cognition. ARC.",
    subtitle: "Institutional Standard for Quality of Information.",
    support: "Developed with the support of Shmatov Fund.",
    intro: [
      "ARC is a systemic methodology for working with information, for people of any age, teams, schools and organisations.",
      "Any incoming signal, a message, a conversation, news, an image, a natural phenomenon, is translated from emotional and cognitive response into verification, choice of action, and responsibility for consequences.",
    ],
    statusesHeading: "1. Three Statuses",
    statuses: [
      {
        code: "BD",
        name: "Baseline Data",
        text: "The signal is recorded, the reaction noticed. Without verification, information equals a conscious zero: no reliance, no transmission, a safe step until review.",
      },
      {
        code: "VC",
        name: "Verified Context",
        text: "Facts separated from opinions, emotions and values. Source and grounds verified. Meaning transmitted without distortion, with the degree of certainty and consequences.",
      },
      {
        code: "RA",
        name: "Responsible Action",
        text: "Verified knowledge translated into constructive joint action, with sufficient verification and consideration of consequences.",
      },
    ],
    contoursHeading: "2. Three Contours",
    contours: [
      {
        code: "IC",
        name: "Individual Contour",
        text: "Body, emotions, language, memory, personal experience, values. Verified through self-observation.",
      },
      {
        code: "CC",
        name: "Contact Contour",
        text: "Family, close circle, school, work, team, local community. Verified through direct dialogue and joint practice.",
      },
      {
        code: "EC",
        name: "Extended Contour",
        text: "Media, institutions, markets, the state, natural processes, long-term consequences. Verified through independent sources and original data.",
      },
    ],
    cycleHeading: "3. The Seven-Step Cycle",
    steps: [
      "Notice the signal and the reaction.",
      "Name the type of statement.",
      "Pause before transmission.",
      "Verify the source and the grounds.",
      "Separate facts from opinions and emotions.",
      "Assess the consequences.",
      "Choose BD, VC or RA.",
    ],
    centred: "Notice. Verify. Choose. Act constructively together.",
    researchHeading: "4. Research and Ethics",
    research: [
      "Field research with JSTM and Signal Daily.",
      "Voluntary participation. Informed consent for minors.",
      "Anonymised diaries.",
      "No evaluation of a person by a first reaction.",
    ],
    course: "New course on Architecture of Responsible Cognition. Coming soon.",
  },
  press: {
    heading: "Press and Archive",
    items: [
      {
        number: "01",
        photo: "p12",
        headline: "Nia Safi Charity Foundation reabilita Escola de Mungassa",
        translation: "Nia Safi Charity Foundation rehabilitates Mungassa School.",
        caption: "Diário de Moçambique, 4 March 2023. The rehabilitation of Mungassa School.",
      },
      {
        number: "02",
        photo: "p13",
        headline: "Diário de Moçambique",
        translation: null,
        caption: "Diário de Moçambique. The first house in Vila Massane.",
      },
    ],
    youtubeLabel: "YouTube: @marinatheelephant",
  },
  contact: {
    heading: "Contact",
    line: "For partnerships, press and the ARC course, write to the Fund.",
    finalPlaces: "Beira. Quelimane. Nairobi.",
  },
  footer: {
    fundingStatement:
      "All building, educational work, libraries and publications of the Fund are funded exclusively by the Shmatov family's own capital. No payments, carts or donation collection take place on this site.",
    copyright: "© 2026 Shmatov Family Fund",
    links: "Links",
    videoArchiveLabel: "Video archive",
    youtubeChannelLabel: "YouTube channel",
    videoLabel: "Video",
  },
};

export default en;
