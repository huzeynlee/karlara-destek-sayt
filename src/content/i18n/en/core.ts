import type { ContentOverlay } from '../types';

/** English text for everything except news (see ../types.ts). Media: photos in M (content/media.ts). */
export const core: ContentOverlay = {
  site: {
    legalName: '“Karlara Dəstək” Public Union',
    mission: 'Supporting the social and cultural inclusion of deaf and hard of hearing people',
    focusAreas: ['Sign language', 'Training', 'Social projects', 'Awareness'],
    socialLine: 'Together we hear, together we are strong!',
    message: 'Different ways of communicating. Equal opportunities to belong.',
    narrative:
      'We do not see deaf and hard of hearing people as people waiting for help. They are our fellow citizens, with their own language, talents and plans. Our job is to remove the barriers to communication: by building a dictionary, opening up the stage, speaking out on screen.',
    vision:
      'A society where deaf and hard of hearing people take an equal part in education, culture, sport and working life, and where Azerbaijani Sign Language is recognised and understood everywhere.',
    values: [
      { title: 'Human dignity', text: 'Deaf and hard of hearing people are not objects of pity. We present them as the authors of their own lives.' },
      { title: 'Equal opportunity', text: 'Access to education, work, culture and sport should not depend on whether a person can hear.' },
      { title: 'Communication without barriers', text: 'Sign language is a language in its own right. Learning and using it should be open to everyone.' },
      { title: 'Education and growth', text: 'Dictionaries, video materials and training help people widen their own opportunities.' },
      { title: 'Social inclusion', text: 'The voices of deaf and hard of hearing people should be seen on stage, on screen and in public life.' },
    ],
    socials: [{ label: 'Instagram' }, { label: 'Jestdili.az Instagram' }],
  },

  team: [
    { name: 'Kamran Abasov', role: 'Chair of the Public Union', note: 'Head of the Jestdili.az project' },
    { name: 'Heydar Rahimli', role: 'Deputy Chair', note: 'Coordinator of the Jestdili.az project' },
  ],

  contactChannels: [
    { label: 'Instagram' },
    { label: 'Jestdili.az platform' },
    { label: 'Phone' },
    { label: 'WhatsApp' },
    { label: 'Email' },
  ],

  activities: {
    'isaret-dili': {
      title: 'Sign language',
      summary: 'Studying and documenting Azerbaijani Sign Language, and making it better known in society.',
      body: [
        'The association sees Azerbaijani Sign Language as a full language of communication for deaf and hard of hearing people, and works to make it something anyone can learn.',
        'The main result of this work is the Jestdili.az platform. The association came up with the idea for the project and is its lead implementer. Choosing words and phrases, preparing video materials, organising filming and expanding the dictionary are all led and coordinated by the association.',
        'In 2026, with funding from Nar, new videos were filmed for the third stage of the project.',
      ],
      offers: [
        'The Jestdili.az online dictionary: video translations of words and sentences into sign language',
        'Learning the fingerspelling alphabet (dactylology) and words by topic',
        'A comparison of Azerbaijani Sign Language and International Sign',
        'New educational videos made for the dictionary',
      ],
      audience: [
        'People with hearing and speech impairments',
        'Their families and loved ones',
        'Sign language interpreters, teachers, audiologists and speech therapists',
        'Anyone who wants to learn sign language',
      ],
      cta: { label: 'Open the dictionary' },
    },
    telim: {
      title: 'Training',
      summary: 'Vocational training and job preparation for deaf and hard of hearing people.',
      body: [
        'The association helps deaf and hard of hearing people learn a trade and find work.',
        'In the “Təlim Məktəbi” (Training School) project run with Nar, 45 participants spent 4 months learning to work as cooks, pastry chefs and car mechanics, and several of them have since found jobs.',
        'In 2024 the association signed a cooperation agreement with the Vocational Rehabilitation Centre of the State Social Services Agency: deaf and hard of hearing people join its “Fashion designer” vocational programmes.',
      ],
      offers: [
        'Vocational courses: cook, pastry chef, car mechanic',
        '“Fashion designer” vocational training',
        'Help finding a job',
      ],
      audience: [
        'Deaf and hard of hearing young people and adults',
        'Companies that want to hire them',
        'Organisations that want to partner in vocational training',
      ],
      cta: { label: 'Sign up for training' },
    },
    'sosial-layiheler': {
      title: 'Social projects',
      summary: 'From the dictionary to the stage: projects that widen the part deaf and hard of hearing people play in public life.',
      body: [
        'The association’s longest-running social project is “Doğma Jest Dili” (Native Sign Language), which won the “Social Projects” competition of the Heydar Aliyev Foundation’s Regional Development Public Union in 2019. The project aims to give people with hearing and speech impairments more opportunities to find work and to make it easier for them to communicate with those around them.',
        'The association also takes part in cultural inclusion initiatives: at the 2nd Culture Festival of People with Hearing Impairments, held in June 2026, children and young people with hearing and speech impairments performed music, dance and stage acts.',
      ],
      offers: [
        'Long-term digital projects (Doğma Jest Dili, Jestdili.az)',
        'Taking part in and supporting cultural and creative events',
        'Cooperation with sports bodies and other organisations',
      ],
      audience: [
        'Deaf and hard of hearing children, young people and adults',
        'Organisations and companies that want to run a joint project',
        'Volunteers',
      ],
      cta: { label: 'Become a partner' },
    },
    maariflendirme: {
      title: 'Awareness',
      summary: 'Public discussion of sign language and of the rights and opportunities of deaf and hard of hearing people.',
      body: [
        'On television and through news agencies, the association talks about the barriers deaf and hard of hearing people face in accessing information and culture, and about ways to overcome them.',
        'In 2026, the association’s deputy chair Heydar Rahimli spoke on Ictimai TV’s “Sabahın xeyir, Azərbaycan” (Good Morning, Azerbaijan) programme and in an interview with AZERTAC about why the recognition of sign language matters and why opportunities in education, sport, culture and work need to grow.',
      ],
      offers: [
        'Media appearances and interviews',
        'Information materials on sign language and inclusion',
        'Articles about Azerbaijani Sign Language on Jestdili.az',
      ],
      audience: [
        'Journalists and media organisations',
        'State and public institutions',
        'The general public',
      ],
      cta: { label: 'Get in touch with us' },
    },
  },

  projects: {
    'dogma-jest-dili': {
      title: 'Doğma Jest Dili',
      subtitle: 'Jestdili.az: the online dictionary of Azerbaijani Sign Language',
      summary:
        'The first online sign language dictionary in the Azerbaijani language. Free for people with hearing and speech impairments, their loved ones and anyone who wants to learn sign language.',
      body: [
        'In 2019, the “Doğma Jest Dili” (Native Sign Language) project was named a winner of the “Social Projects” competition of the Heydar Aliyev Foundation’s Regional Development Public Union. Submitted by the “Karlara Dəstək” Public Union, the project set out to give people with hearing and speech impairments better chances of finding work, and to create a sign language dictionary that makes it easier for them to communicate with those around them.',
        'To make sure the dictionary was scientifically and methodologically sound, a working group of specialists from several institutions was set up. On the website, built with funding from Nar, the sign for each word is shown with video, pictures and explanatory text.',
        'In 2024, students of the Faculty of Information Technology at ADA University redesigned the site and rebuilt its search. The new version offered video translations of 4,000 words and 500 example sentences used in everyday life.',
        'The association originated the project, is its lead implementer and sets the direction of its development: choosing words and phrases, organising filming and expanding the content are all coordinated by the association.',
      ],
      period: '2019 – present',
      role: 'Originator and lead implementer',
      facts: [
        { label: 'words in the dictionary' },
        { label: 'topic categories' },
        { label: 'letters in the fingerspelling alphabet' },
        { label: 'everyday example sentences (2024 update)' },
      ],
      milestones: [
        {
          dateLabel: 'December 2019',
          title: 'The project begins',
          text: '“Doğma Jest Dili” got under way as a winner of the Regional Development Public Union’s “Social Projects” competition.',
        },
        {
          dateLabel: 'March 2021',
          title: 'Nar comes on board',
          text: 'With funding from Nar, work began on a website that would show translations of about 3,000 words into sign language.',
        },
        {
          dateLabel: 'June 2021',
          title: 'More than 3,000 words',
          text: 'In three months, explanatory texts, pictures and videos for more than 3,000 words and phrases were added to the site.',
        },
        {
          dateLabel: 'December 2022',
          title: 'Two awards',
          text: 'Jestdili.az received the NETTY 2022 national internet award (in the “Science, Education and Innovation” category) and IPRA’s Golden World Award.',
        },
        {
          dateLabel: 'February 2024',
          title: 'A complete renewal',
          text: 'Renewed together with ADA University, the site was launched with video translations of 4,000 words and 500 example sentences.',
        },
        {
          dateLabel: 'June 2026',
          title: 'Filming for stage III',
          text: 'With funding from Nar, new educational videos were filmed for the third stage of the project.',
        },
      ],
    },
    'ii-medeniyyet-festivali': {
      title: '2nd Culture Festival',
      subtitle: 'The 2nd Culture Festival of People with Hearing Impairments',
      summary:
        'Nearly 100 deaf and hard of hearing children and young people presented music, dance and stage art at the Academic Russian Drama Theatre.',
      body: [
        'The festival took place on 4 June 2026 at the Academic Russian Drama Theatre. Its organisers included the “Ümid Var” Inclusive Creative Union, and it was held with the official support of the Ministry of Culture and the Ministry of Science and Education.',
        'Deaf and hard of hearing performers shared the stage with well-known artists. For the first time, an excerpt from the show “Tribute to Notre-Dame de Paris” was performed with sign language accompaniment.',
        'The “Karlara Dəstək” Public Union took part in the festival. Its deputy chair Heydar Rahimli spoke about the festival’s aims on Ictimai TV, and on the day of the festival he gave an interview to AZERTAC.',
      ],
      period: '4 June 2026',
      role: 'Participating organisation',
      facts: [{ value: 'Nearly 100', label: 'deaf and hard of hearing children and young performers' }],
      milestones: [],
    },
  },

  partners: {
    nar: {
      name: 'Nar',
      short: 'Jestdili.az and vocational training',
      summary:
        'The association’s longest-standing supporter: from creating the Jestdili.az dictionary to its international stage, and from vocational training to help during the pandemic.',
      highlights: [
        { dateLabel: '2020', text: 'Protective equipment for up to 1,500 people with hearing and speech impairments' },
        { dateLabel: '2021', text: 'Building and launching the Jestdili.az online dictionary' },
        { dateLabel: '2024', text: 'Fashion design vocational courses' },
        { dateLabel: '2025', text: 'A new season of the “Training School”' },
        { dateLabel: '2026', text: 'The international development stage of Jestdili.az' },
      ],
    },
    bp: {
      name: 'bp',
      short: 'The JestPlus mobile app',
      summary:
        'Together with its partners, bp funded JestPlus, a mobile app that teaches sign language. The association prepared the app’s content and teaching method.',
      highlights: [{ dateLabel: '2025', text: 'Launch of the JestPlus app' }],
    },
    riib: {
      name: 'Regional Development Public Union',
      short: '“Doğma Jest Dili” grant, 2019',
      summary:
        'By choosing “Doğma Jest Dili” (Native Sign Language) as a winner of its “Social Projects” competition, the Heydar Aliyev Foundation’s Regional Development Public Union made the project’s first step possible.',
      highlights: [{ dateLabel: '2019', text: 'Grant for the “Doğma Jest Dili” project' }],
    },
    ada: {
      name: 'ADA University',
      summary: 'The university’s IT students built the new version of Jestdili.az, and the JestPlus app was launched there too.',
      highlights: [
        { dateLabel: '2021', text: 'Support for a sign language software project' },
        { dateLabel: '2024', text: 'The updated version of Jestdili.az' },
        { dateLabel: '2025', text: 'Launch of the JestPlus app' },
      ],
    },
    'ada-fondu': {
      name: 'ADA University Foundation',
      summary: 'Organiser of the JestPlus mobile app project.',
      highlights: [{ dateLabel: '2024', text: 'Start of the JestPlus project' }],
    },
    perm: {
      name: 'Vocational Rehabilitation Centre for Persons with Disabilities',
      summary:
        'Cooperation with this centre of the Social Services Agency on vocational training for people with hearing and speech impairments; the Centre issues certificates to course participants.',
      highlights: [
        { dateLabel: '2024', text: 'Cooperation agreement' },
        { dateLabel: '2026', text: 'Awareness meeting on JestPlus' },
      ],
    },
    'milli-observatoriya': {
      name: 'National Observatory on Labour Market and Social Protection Affairs',
      summary: 'A project on software that recognises sign language and a “Telegram bot” for learning it; the association gave expert support.',
      highlights: [{ dateLabel: '2021', text: 'Software and “Telegram bot” project' }],
    },
    deflimpiya: {
      name: 'Azerbaijan Deaflympic Committee',
      summary: 'A memorandum on creating an accessible sports environment for deaf and hard of hearing athletes.',
      highlights: [{ dateLabel: '2024', text: 'Memorandum of cooperation' }],
    },
    karate: {
      name: 'Azerbaijan National Karate Federation',
      summary: 'A tripartite memorandum, together with the “Səssiz Dünya” Public Union, to involve deaf and hard of hearing young people in karate.',
      highlights: [{ dateLabel: '2020', text: 'Tripartite memorandum' }],
    },
    'sessiz-dunya': {
      name: '“Səssiz Dünya” Public Union',
      summary: 'An association that supports athletes who communicate in sign language; a party to the tripartite karate memorandum.',
      highlights: [{ dateLabel: '2020', text: 'Tripartite memorandum' }],
    },
    'umid-var': {
      name: '“Ümid Var” Inclusive Creative Union',
      summary: 'One of the organisers of the 2nd Culture Festival of People with Hearing Impairments.',
      highlights: [{ dateLabel: '2026', text: '2nd Culture Festival' }],
    },
    'xosbext-gelecek': {
      name: '“Happy Future of Children” Public Union',
      summary: 'A co-organiser of the 2nd Culture Festival.',
      highlights: [{ dateLabel: '2026', text: '2nd Culture Festival' }],
    },
    'sosial-yardim': {
      name: '“Social Assistance to Persons with Hearing and Speech Impairments” Public Union',
      summary: 'A co-organiser of the 2nd Culture Festival.',
      highlights: [{ dateLabel: '2026', text: '2nd Culture Festival' }],
    },
  },

  platforms: {
    jestdili: {
      tagline: 'The online dictionary of Azerbaijani Sign Language',
      linkLabel: 'Open the dictionary',
      summary:
        'A free dictionary that shows the sign language equivalent of words with video, pictures and explanations. For deaf and hard of hearing people, their loved ones and anyone who wants to learn the language.',
      relation:
        'The association originated the dictionary and is its lead implementer: choosing words, filming and expanding the content are all coordinated by the association.',
      features: [
        'Video translations of 4,000 words',
        '500 example sentences from everyday life',
        'In its international development stage since 2026',
      ],
    },
    chevir: {
      tagline: 'A translator that lets sign language be heard',
      linkLabel: 'Try Chevir',
      summary:
        'A web app that uses artificial intelligence to turn Azerbaijani Sign Language into text. The camera recognises movements of the hands, body and face; work is under way on giving replies back in sign language through an avatar.',
      relation:
        'The association is the project’s community partner: the system is tested together with deaf and hard of hearing people. The models were trained on Jestdili.az data, with permission.',
      features: [
        'Works in the browser, nothing to install',
        'Recognition happens on the user’s own device',
        'A mobile app and an API are planned for the next stages',
      ],
    },
    jestplus: {
      tagline: 'Learn sign language on your phone',
      linkLabel: 'App Store',
      summary:
        'A mobile app that teaches Azerbaijani Sign Language step by step. It is a project of the ADA University Foundation, supported by bp and its partners, and by Nar.',
      relation: 'The association prepared the app’s content and teaching method.',
      features: [
        'Launched in October 2025',
        'For iPhone and Android',
        'Teaches sign language and the fingerspelling alphabet, and tests your knowledge',
      ],
      secondaryLink: { label: 'Google Play' },
    },
  },

  history: [
    {
      dateLabel: 'December 2019',
      title: '“Doğma Jest Dili” (Native Sign Language) wins',
      text: 'The project prepared by the association won the “Social Projects” competition of the Heydar Aliyev Foundation’s Regional Development Public Union and got under way.',
    },
    {
      dateLabel: 'August 2020',
      title: 'At people’s side in the pandemic',
      text: 'Together with Nar, protective equipment was delivered to up to 1,500 people with hearing and speech impairments.',
    },
    {
      dateLabel: 'June 2021',
      title: 'A contribution to research',
      text: 'In a project on software that recognises sign language and a “Telegram bot” for learning it, the association gave expert support in getting the letters right.',
    },
    {
      dateLabel: 'September 2021',
      title: 'The first online dictionary opens',
      text: 'Jestdili.az, the first online dictionary of Azerbaijani Sign Language, opened for everyone to use free of charge.',
    },
    {
      dateLabel: 'March 2024',
      title: 'Working together in sport',
      text: 'A memorandum was signed with the Azerbaijan Deaflympic Committee on creating an accessible environment for deaf and hard of hearing athletes.',
    },
    {
      dateLabel: 'August 2024',
      title: 'For the recognition of sign language',
      text: 'At a meeting with the Deputy Minister of Labour and Social Protection of the Population, the association’s chair proposed a legislative initiative to recognise sign language as an official language.',
    },
    {
      dateLabel: 'September 2024',
      title: 'A path to a profession',
      text: 'An agreement was signed with the Vocational Rehabilitation Centre for Persons with Disabilities; a month later, fashion design courses began together with Nar.',
    },
    {
      dateLabel: 'June 2026',
      title: 'On stage and on screen',
      text: 'The association took part in the 2nd Culture Festival; its deputy chair Heydar Rahimli spoke to AZERTAC and on Ictimai TV about the recognition of sign language.',
    },
  ],

  historyIntro: {
    title: 'Moments from our journey',
    lead: 'Our work as documented in public sources, from 2019 to today. Every step comes with its source.',
    note: 'The year the association was founded has not been published in public sources.',
    allNews: 'All news',
  },

  jestdiliCategories: [
    { label: 'Everyday expressions and etiquette' },
    { label: 'Feelings and emotions' },
    { label: 'Parts of the body' },
    { label: 'Clothing and accessories' },
    { label: 'Household items' },
    { label: 'Nature and ecology' },
    { label: 'Arts and culture' },
    { label: 'Plants and flora' },
  ],

  involvementFaq: [
    {
      q: 'Do I need to know sign language to volunteer?',
      a: 'In the form, tell us how well you know sign language and which skills you can help with. The association will look at your application and let you know whether there is work that suits you.',
    },
    {
      q: 'When will I get a reply?',
      a: 'Messages are passed on to the association, and once yours has been reviewed you will get a reply through the contact details you gave. For urgent matters, write to us on Instagram.',
    },
    {
      q: 'How can our company become a partner?',
      a: 'Fill in the partnership form and tell us which project or area of work you would like to support. Nar’s support for the Jestdili.az project is an example of a long-term partnership.',
    },
    {
      q: 'Can I donate through the website?',
      a: 'Donations cannot be made through the website at the moment. This option may be added once the association has confirmed its official payment details. If you would like to help, write to us through the partnership form.',
    },
  ],

  media: {
    '/media/festival-alqis.jpg': {
      alt: 'Young performers on stage raise their hands in greeting; the raised hands of the audience are in the foreground',
      context: '2nd Culture Festival, 4 June 2026',
    },
    '/media/festival-ansambl.jpg': {
      alt: 'Performers in national dress and stage costumes on stage, holding Azerbaijani flags',
      context: '2nd Culture Festival, 4 June 2026',
    },
    '/media/festival-reqs-mavi.jpg': {
      alt: 'Dancers in blue national costume dance on stage with their arms raised wide',
      context: '2nd Culture Festival, 4 June 2026',
    },
    '/media/festival-reqs.jpg': {
      alt: 'A dance group of young people dressed in white performs a contemporary dance on stage',
      context: '2nd Culture Festival, 4 June 2026',
    },
    '/media/festival-truppa.jpg': {
      alt: 'Young actors in stage costume and their group leaders stand side by side on stage after the performance',
      context: '2nd Culture Festival, 4 June 2026',
    },
    '/media/festival-sehne.jpg': {
      alt: 'The festival finale: all the performers greet the audience from the wide stage',
      context: '2nd Culture Festival, 4 June 2026',
    },
    '/media/itv-musahibe.jpg': {
      alt: 'Heydar Rahimli in the studio of Ictimai TV’s “Sabahın xeyir, Azərbaycan” (Good Morning, Azerbaijan) programme',
    },
    '/media/dost-tv-idman.jpg': {
      alt: 'A still from DOST TV’s “İdmançının dostu” (The Athlete’s Friend) programme: a guest speaks in front of the Azerbaijani flag',
    },
    '/media/azertag-musahibe.jpg': {
      alt: 'Heydar Rahimli gives an interview in front of an AZERTAC microphone',
    },
    '/media/jestdili-nar-loqolar.jpg': {
      alt: 'The logos of the Karlara Dəstək Public Union and Nar side by side',
    },
  },
};
