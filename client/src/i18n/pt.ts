import type { Dictionary } from "./types";

const pt: Dictionary = {
  lang: "pt",
  nav: {
    opening: "Shmatov Family Fund",
    family: "A Família",
    work: "A Obra",
    books: "Livros",
    arc: "Metodologia ARC",
    press: "Imprensa e Arquivo",
    contact: "Contacto",
  },
  metaTitle: {
    opening: "Shmatov Family Fund",
    family: "A Família — Shmatov Family Fund",
    work: "A Obra — Shmatov Family Fund",
    books: "Livros — Shmatov Family Fund",
    arc: "Metodologia ARC — Shmatov Family Fund",
    press: "Imprensa e Arquivo — Shmatov Family Fund",
    contact: "Contacto — Shmatov Family Fund",
  },
  description: {
    opening: "O site oficial do Shmatov Family Fund. Beira. Quelimane. Nairobi. Dubai. França.",
    family: "Marina, Artem, Elena e Anita Shmatova. Financiado apenas pela família.",
    work: "A Escola de Mungassa, Vila Massane, a Biblioteca Shmatov, a educação e o hospital de Quelimane.",
    books: "Livros de Marina Shmatova. Um livro é adquirido na Amazon; os outros quatro são distribuídos pela família.",
    arc: "Arquitectura do Conhecimento Responsável. ARC. Norma institucional para a qualidade da informação.",
    press: "Diário de Moçambique. A Escola de Mungassa, 4 de Março de 2023; a primeira casa em Vila Massane.",
    contact: "Para parcerias, imprensa e o curso ARC, escreva ao Fundo.",
  },
  header: {
    home: "Shmatov Family Fund — abertura",
    menu: "Menu",
    close: "Fechar",
    language: "Língua",
  },
  geo: [
    { region: "Moçambique", places: "Beira · Quelimane · Chimoio" },
    { region: "África Oriental", places: "Nairobi · Tanzânia" },
    {
      region: "África Austral",
      places: "Zâmbia · Zimbabué · Malawi · Botswana · África do Sul (Mpumalanga)",
    },
    { region: "África Ocidental e Central", places: "Níger · República Democrática do Congo" },
    { region: "Oceano Índico", places: "Seicheles · Maurícias · Maldivas" },
    { region: "Ásia", places: "Indonésia · Malásia · Filipinas" },
    { region: "Europa e Golfo", places: "França · Dubai" },
    { region: "Américas", places: "Venezuela" },
  ],
  opening: {
    title: "SHMATOV FAMILY FUND",
    places: "Beira. Quelimane. Nairobi. Dubai. França.",
    caption: "Beira. Marina Shmatova.",
  },
  family: {
    heading: "A Família",
    members: [
      {
        number: "01",
        name: "MARINA SHMATOVA",
        role: "Fundadora",
        bio: [
          "Geóloga. Investidora. Escritora.",
          "Universidade Estatal Russa de Prospecção Geológica, Moscovo.",
          "Strategic Investment Management, Cambridge.",
          "Mais de cem países.",
          "Fundadora da Nia Safi Charity Foundation e do Shmatov Family Fund.",
          "Autora de cinco livros.",
          "YouTube: @marinatheelephant",
          "Em 2019, depois do ciclone Idai, veio para a Beira.",
          "Ficou.",
        ],
      },
      {
        number: "02",
        name: "ARTEM SHMATOV",
        role: "Cofundador",
        bio: [
          "Aviação. Logística internacional. Operações industriais entre a Rússia e África.",
          "Produção, certificação, importação e exportação.",
          "Entra com uma direcção preparada, não com um pedido.",
        ],
      },
      {
        number: "03",
        name: "ELENA SHMATOVA",
        role: "Cofundadora",
        bio: [
          "Candidata às Ciências Psicológicas. Psicóloga clínica. Psicoterapeuta. Docente de psicologia.",
          "Mais de 5 000 consultas. Dez anos de prática.",
          "Autora de trabalho científico em psicologia.",
          "O seu campo no Fundo: educação, resiliência psicológica, a estabilidade da pessoa e da família.",
        ],
      },
      {
        number: "04",
        name: "ANITA SHMATOVA",
        role: "Cofundadora, França",
        bio: [
          "Actriz. Professora de yoga.",
          "O seu campo no Fundo: a arte, o corpo, a cultura, a restauração da pessoa através do movimento.",
        ],
      },
    ],
    closing: ["Quatro nomes. Uma família. Um padrão. Financiado apenas pela família."],
  },
  work: {
    heading: "A Obra",
    mungassa: {
      number: "01",
      title: "BEIRA, MOÇAMBIQUE — 2019 / 2023",
      paragraphs: [
        "Escola Primária Completa de Mungassa.",
        "Destruída pelo ciclone Idai, em Março de 2019.",
        "Reabilitada através da Nia Safi Charity Foundation.",
        "Primeira pedra lançada com o Administrador da Beira, José Mutoroma.",
        "Diário de Moçambique, 4 de Março de 2023.",
        "Quatro salas de aula e o bloco administrativo recuperados.",
        "3 843 alunos, da primeira à sexta classe.",
        "A placa da escola diz: NIA SAFI ESCOLA.",
        "Fundada em 2023 por Marina Shmatova, com o apoio da sua família.",
      ],
      figures: [
        { photo: "p07", caption: "Beira, 2019. Escola de Mungassa antes da reabilitação." },
        { photo: "p08", caption: "Beira, 2019 / 2023. Escola de Mungassa, primeira pedra." },
        { photo: "p09", caption: "Beira, 2023. Escola de Mungassa depois da reabilitação." },
        { photo: "p10", caption: "Beira, 2023. Placa, NIA SAFI ESCOLA." },
      ],
    },
    vila: {
      number: "02",
      title: "VILA MASSANE, BEIRA",
      paragraphs: [
        "Primeira casa construída e entregue a uma família de nove pessoas que perdeu o seu lar depois do ciclone Idai.",
        "Documentado no Diário de Moçambique.",
        "A imprensa registou o compromisso da família: seguiriam-se outras casas para famílias vulneráveis.",
      ],
      figure: { photo: "p11", caption: "Vila Massane, Beira. Casa, entrega das chaves." },
    },
    library: {
      number: "03",
      title: "BIBLIOTECA SHMATOV",
      paragraphs: ["Livros. Livros infantis. Bibliotecas.", "Em desenvolvimento."],
      figure: { photo: "library", caption: "Beira. Páginas para colorir para crianças." },
    },
    education: {
      number: "04",
      title: "EDUCAÇÃO",
      paragraphs: [
        "Escolas enquanto edifícios não bastam.",
        "O trabalho educativo do Fundo diz respeito ao modo como uma pessoa aprende a pensar, a decidir e a assumir responsabilidade.",
      ],
    },
    hospital: {
      number: "05",
      title: "QUELIMANE, MOÇAMBIQUE — 2020",
      lead: "Hospital. 1 000 camas.",
      line: "Um capítulo concluído do trabalho da família em Moçambique.",
      figure: { photo: "p06", caption: "Quelimane, 2020. Hospital." },
    },
  },
  books: {
    heading: "Livros de Marina Shmatova.",
    items: [
      {
        number: "01",
        photo: "p14",
        titles: ["Trees Think in Blossom"],
        buyLabel: "Comprar na Amazon",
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
      "Um livro é adquirido na Amazon. As receitas das suas vendas são afectadas pelo Fundo para reabastecer bibliotecas e construir escolas.",
      "Os outros quatro livros são distribuídos pela família nas escolas e nos hospitais.",
      "Isto não constitui recolha de donativos.",
    ],
    youtubeLabel: "YouTube: @marinatheelephant",
  },
  arc: {
    title: "Arquitectura do Conhecimento Responsável. ARC.",
    subtitle: "Norma institucional para a qualidade da informação.",
    support: "Desenvolvida com o apoio do Shmatov Fund.",
    intro: [
      "ARC é uma metodologia sistémica de trabalho com a informação, para pessoas de todas as idades, equipas, escolas e organizações.",
      "Qualquer sinal recebido — uma mensagem, uma conversa, uma notícia, uma imagem, um fenómeno natural — é traduzido de uma resposta emocional e cognitiva em verificação, escolha de acção e responsabilidade pelas consequências.",
    ],
    statusesHeading: "1. Três estatutos",
    statuses: [
      {
        code: "BD",
        name: "Baseline Data",
        text: "O sinal é registado, a reacção é notada. Sem verificação, a informação equivale a um zero consciente: não se confia, não se transmite; é um passo seguro até à revisão.",
      },
      {
        code: "VC",
        name: "Verified Context",
        text: "Factos separados de opiniões, emoções e valores. Fonte e fundamentos verificados. Significado transmitido sem distorção, com o grau de certeza e as consequências.",
      },
      {
        code: "RA",
        name: "Responsible Action",
        text: "Conhecimento verificado traduzido em acção conjunta construtiva, com verificação suficiente e consideração das consequências.",
      },
    ],
    contoursHeading: "2. Três contornos",
    contours: [
      {
        code: "IC",
        name: "Individual Contour",
        text: "Corpo, emoções, linguagem, memória, experiência pessoal, valores. Verificado pela auto-observação.",
      },
      {
        code: "CC",
        name: "Contact Contour",
        text: "Família, círculo próximo, escola, trabalho, equipa, comunidade local. Verificado pelo diálogo directo e pela prática conjunta.",
      },
      {
        code: "EC",
        name: "Extended Contour",
        text: "Media, instituições, mercados, o Estado, processos naturais, consequências a longo prazo. Verificado por fontes independentes e dados originais.",
      },
    ],
    cycleHeading: "3. O ciclo de sete passos",
    steps: [
      "Notar o sinal e a reacção.",
      "Nomear o tipo de afirmação.",
      "Pausa antes da transmissão.",
      "Verificar a fonte e os fundamentos.",
      "Separar factos de opiniões e emoções.",
      "Avaliar as consequências.",
      "Escolher BD, VC ou RA.",
    ],
    centred: "Notar. Verificar. Escolher. Agir construtivamente em conjunto.",
    researchHeading: "4. Investigação e ética",
    research: [
      "Investigação de campo com a JSTM e a Signal Daily.",
      "Participação voluntária. Consentimento informado para menores.",
      "Diários anonimizados.",
      "Nenhuma avaliação de uma pessoa pela primeira reacção.",
    ],
    course: "Novo curso sobre a Arquitectura do Conhecimento Responsável. Brevemente.",
  },
  press: {
    heading: "Imprensa e Arquivo",
    items: [
      {
        number: "01",
        photo: "p12",
        headline: "Nia Safi Charity Foundation reabilita Escola de Mungassa",
        translation: null,
        caption: "Diário de Moçambique, 4 de Março de 2023. A reabilitação da Escola de Mungassa.",
      },
      {
        number: "02",
        photo: "p13",
        headline: "Diário de Moçambique",
        translation: null,
        caption: "Diário de Moçambique. A primeira casa em Vila Massane.",
      },
    ],
    youtubeLabel: "YouTube: @marinatheelephant",
  },
  contact: {
    heading: "Contacto",
    line: "Para parcerias, imprensa e o curso ARC, escreva ao Fundo.",
    finalPlaces: "Beira. Quelimane. Nairobi.",
  },
  footer: {
    fundingStatement:
      "Toda a construção, o trabalho educativo, as bibliotecas e as publicações do Fundo são financiados exclusivamente pelo capital próprio da família Shmatov. Não se efectuam pagamentos, compras nem recolha de donativos neste site.",
    copyright: "© 2026 Shmatov Family Fund",
    links: "Ligações",
    videoArchiveLabel: "Arquivo de vídeo",
    youtubeChannelLabel: "Canal do YouTube",
    videoLabel: "Vídeo",
  },
};

export default pt;
